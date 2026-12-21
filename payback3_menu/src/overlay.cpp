#include "overlay.h"

#include <EGL/egl.h>
#include <GLES3/gl3.h>

#include <backends/imgui_impl_opengl3.h>
#include <imgui.h>

#include <atomic>
#include <cfloat>
#include <chrono>
#include <cmath>
#include <cstdlib>
#include <cstring>
#include <mutex>

#include "app.h"
#include "files.h"
#include "got_hook.h"
#include "input.h"
#include "log.h"

namespace p3::overlay {

namespace {

EGLBoolean HookSwapBuffers(EGLDisplay display, EGLSurface surface);

GotHook g_swapHook("eglSwapBuffers", reinterpret_cast<void*>(&HookSwapBuffers));
std::atomic<App*> g_app{nullptr};
std::mutex g_statsMutex;
Stats g_stats;
thread_local bool t_inHook = false;

constexpr float kBaseFontSize = 18.0f;
constexpr const char* kFontCandidates[] = {
    "/system/fonts/Roboto-Regular.ttf",
    "/system/fonts/NotoSans-Regular.ttf",
    "/system/fonts/DroidSans.ttf",
};

// Render-thread state.
struct RenderState {
    EGLContext context = EGL_NO_CONTEXT;
    bool imguiCreated = false;
    bool backendReady = false;
    bool unsupported = false;
    float appliedScale = -1.0f;
    ImGuiStyle baseStyle;
    std::chrono::steady_clock::time_point lastFrame{};
} g_render;

bool IsExcluded(const ModuleInfo& m) {
    static const char* kSkip[] = {
        "libEGL.so",     "libhwui.so",   "libgui.so",          "libsurfaceflinger.so", "libvulkan.so",
        "libp3menu.so",  "libwebviewchromium.so", "libmonochrome.so", "libchrome.so",
    };
    const std::string name = BaseName(m.path);
    for (const char* s : kSkip)
        if (name == s) return true;
    if (name.rfind("libGLES", 0) == 0) return true;
    if (m.path.find("/egl/") != std::string::npos) return true;  // vendor GL drivers
    return false;
}

void SetProblem(const std::string& text) {
    std::lock_guard lock(g_statsMutex);
    if (g_stats.problem != text) Log("overlay: %s", text.c_str());
    g_stats.problem = text;
}

void CreateImGui() {
    IMGUI_CHECKVERSION();
    ImGui::CreateContext();
    ImGuiIO& io = ImGui::GetIO();
    io.IniFilename = nullptr;
    io.LogFilename = nullptr;
    io.BackendPlatformName = "p3menu-android";
    io.ConfigFlags |= ImGuiConfigFlags_IsTouchScreen;

    ImGui::StyleColorsDark();
    ImGuiStyle& style = ImGui::GetStyle();
    style.WindowRounding = 8.0f;
    style.FrameRounding = 6.0f;
    style.GrabRounding = 6.0f;
    style.ScrollbarSize = 18.0f;
    style.GrabMinSize = 18.0f;
    style.FramePadding = ImVec2(10.0f, 7.0f);
    style.FontSizeBase = kBaseFontSize;
    g_render.baseStyle = style;

    ImFont* font = nullptr;
    for (const char* path : kFontCandidates) {
        if (!FileExists(path)) continue;
        font = io.Fonts->AddFontFromFileTTF(path, kBaseFontSize);
        if (font) {
            Log("overlay: font %s", path);
            break;
        }
    }
    if (!font) {
        io.Fonts->AddFontDefault();
        Log("overlay: no system TTF found, Cyrillic text will not render");
    }
}

void ApplyScale(float scale) {
    ImGuiStyle& style = ImGui::GetStyle();
    style = g_render.baseStyle;
    style.ScaleAllSizes(scale);
    style.FontSizeBase = kBaseFontSize;
    style.FontScaleMain = scale;
    g_render.appliedScale = scale;
}

// Context gone: drop references to GL objects of the old context without deleting
// them (their names may already belong to the game in the new context).
void ForgetRendererObjects() {
    ImGuiIO& io = ImGui::GetIO();
    io.BackendRendererUserData = nullptr;  // small leak per context loss, by design
    io.BackendRendererName = nullptr;
    io.BackendFlags &= ~(ImGuiBackendFlags_RendererHasVtxOffset | ImGuiBackendFlags_RendererHasTextures);
    for (ImTextureData* tex : ImGui::GetPlatformIO().Textures) {
        tex->SetTexID(ImTextureID_Invalid);
        tex->BackendUserData = nullptr;
        tex->SetStatus(ImTextureStatus_Destroyed);
    }
}

int GlesMajorVersion(const char* version) {
    // "OpenGL ES 3.2 V@..." / "OpenGL ES-CM 1.1"
    if (!version) return 0;
    const char* p = std::strstr(version, "OpenGL ES ");
    if (!p) return 0;
    return std::atoi(p + 10);
}

// Saves the bits of GL state the ImGui backend does not restore itself.
class GlStateGuard {
public:
    GlStateGuard() {
        glGetIntegerv(GL_DRAW_FRAMEBUFFER_BINDING, &drawFbo_);
        glGetIntegerv(GL_READ_FRAMEBUFFER_BINDING, &readFbo_);
        glGetBooleanv(GL_COLOR_WRITEMASK, colorMask_);
        rasterizerDiscard_ = glIsEnabled(GL_RASTERIZER_DISCARD);
        glBindFramebuffer(GL_FRAMEBUFFER, 0);
        glColorMask(GL_TRUE, GL_TRUE, GL_TRUE, GL_TRUE);
        glDisable(GL_RASTERIZER_DISCARD);
    }
    ~GlStateGuard() {
        if (rasterizerDiscard_) glEnable(GL_RASTERIZER_DISCARD);
        glColorMask(colorMask_[0], colorMask_[1], colorMask_[2], colorMask_[3]);
        glBindFramebuffer(GL_DRAW_FRAMEBUFFER, static_cast<GLuint>(drawFbo_));
        glBindFramebuffer(GL_READ_FRAMEBUFFER, static_cast<GLuint>(readFbo_));
    }
    GlStateGuard(const GlStateGuard&) = delete;
    GlStateGuard& operator=(const GlStateGuard&) = delete;

private:
    GLint drawFbo_ = 0, readFbo_ = 0;
    GLboolean colorMask_[4] = {GL_TRUE, GL_TRUE, GL_TRUE, GL_TRUE};
    GLboolean rasterizerDiscard_ = GL_FALSE;
};

void FeedTouches(App* app, int w, int h) {
    ImGuiIO& io = ImGui::GetIO();
    const Settings& s = app->GetSettings();
    for (const input::TouchEvent& ev : input::Drain()) {
        if (app->Calibrating()) {
            if (ev.type == input::TouchEvent::Type::Down && ev.x > 1.0f && ev.y > 1.0f)
                app->FinishCalibration(static_cast<float>(w) / ev.x, static_cast<float>(h) / ev.y);
            continue;
        }
        io.AddMouseSourceEvent(ImGuiMouseSource_TouchScreen);
        if (ev.type == input::TouchEvent::Type::Up) {
            if (ev.x >= 0.0f) io.AddMousePosEvent(ev.x * s.touchScaleX, ev.y * s.touchScaleY);
            io.AddMouseButtonEvent(ImGuiMouseButton_Left, false);
            io.AddMousePosEvent(-FLT_MAX, -FLT_MAX);  // a lifted finger hovers nothing
        } else {
            io.AddMousePosEvent(ev.x * s.touchScaleX, ev.y * s.touchScaleY);
            if (ev.type == input::TouchEvent::Type::Down) io.AddMouseButtonEvent(ImGuiMouseButton_Left, true);
        }
    }
}

void OnFrame(EGLDisplay display, EGLSurface surface) {
    App* app = g_app.load(std::memory_order_acquire);
    if (!app) return;
    const EGLContext context = eglGetCurrentContext();
    if (context == EGL_NO_CONTEXT || eglGetCurrentSurface(EGL_DRAW) != surface) return;
    EGLint w = 0, h = 0;
    if (!eglQuerySurface(display, surface, EGL_WIDTH, &w) || !eglQuerySurface(display, surface, EGL_HEIGHT, &h) ||
        w <= 0 || h <= 0)
        return;

    if (!g_render.imguiCreated) {
        app->Load();
        CreateImGui();
        g_render.imguiCreated = true;
    }

    if (context != g_render.context) {
        const char* version = reinterpret_cast<const char*>(glGetString(GL_VERSION));
        g_render.context = context;
        if (GlesMajorVersion(version) < 3) {
            g_render.unsupported = true;
            SetProblem(std::string("нужен OpenGL ES 3+, у контекста: ") + (version ? version : "?"));
            return;
        }
        if (g_render.backendReady) {
            ForgetRendererObjects();
            app->OnContextLost();
            std::lock_guard lock(g_statsMutex);
            ++g_stats.contextResets;
        }
        g_render.backendReady = ImGui_ImplOpenGL3_Init("#version 300 es");
        g_render.unsupported = !g_render.backendReady;
        if (!g_render.backendReady) {
            SetProblem("ImGui_ImplOpenGL3_Init не удалось");
            return;
        }
        SetProblem({});
        std::lock_guard lock(g_statsMutex);
        g_stats.glVersion = version;
    }
    if (g_render.unsupported) return;

    app->RunPendingGameActions();

    GlStateGuard guard;
    app->ProcessCapture(w, h);

    ImGuiIO& io = ImGui::GetIO();
    io.DisplaySize = ImVec2(static_cast<float>(w), static_cast<float>(h));
    io.DisplayFramebufferScale = ImVec2(1.0f, 1.0f);
    const auto now = std::chrono::steady_clock::now();
    float dt = g_render.lastFrame.time_since_epoch().count() == 0
                   ? 1.0f / 60.0f
                   : std::chrono::duration<float>(now - g_render.lastFrame).count();
    io.DeltaTime = std::fmin(std::fmax(dt, 1.0f / 1000.0f), 0.25f);
    g_render.lastFrame = now;

    const float scale = app->UiScale(h);
    if (std::fabs(scale - g_render.appliedScale) > 0.001f) ApplyScale(scale);
    FeedTouches(app, w, h);

    ImGui_ImplOpenGL3_NewFrame();
    ImGui::NewFrame();
    app->DrawMenu(w, h);
    ImGui::Render();
    ImGui_ImplOpenGL3_RenderDrawData(ImGui::GetDrawData());

    const Settings& s = app->GetSettings();
    input::Publish(app->MenuRects(), s.touchScaleX, s.touchScaleY, s.blockMenuTouches);

    std::lock_guard lock(g_statsMutex);
    ++g_stats.frames;
    g_stats.surfaceW = w;
    g_stats.surfaceH = h;
}

EGLBoolean HookSwapBuffers(EGLDisplay display, EGLSurface surface) {
    auto original = reinterpret_cast<decltype(&eglSwapBuffers)>(g_swapHook.Original());
    if (!t_inHook) {
        t_inHook = true;
        OnFrame(display, surface);
        t_inHook = false;
    }
    return original(display, surface);
}

}  // namespace

int InstallHooks(const std::vector<ModuleInfo>& modules, App* app) {
    g_app.store(app, std::memory_order_release);
    const int patched = g_swapHook.Apply(modules, [](const ModuleInfo& m) { return !IsExcluded(m); });
    std::lock_guard lock(g_statsMutex);
    g_stats.hooked = !g_swapHook.Slots().empty();
    return patched;
}

Stats GetStats() {
    std::lock_guard lock(g_statsMutex);
    return g_stats;
}

}  // namespace p3::overlay
