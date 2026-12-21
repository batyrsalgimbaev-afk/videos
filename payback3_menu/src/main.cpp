// Entry point: the library is loaded as a DT_NEEDED dependency of the game's own
// native library (see tools/inject_apk.py). The constructor runs under the loader
// lock, so all work happens on a separate thread.
#include <chrono>
#include <thread>

#include "app.h"
#include "files.h"
#include "input.h"
#include "log.h"
#include "overlay.h"

namespace {

constexpr auto kHookScanPeriod = std::chrono::milliseconds(500);
constexpr auto kHookScanDuration = std::chrono::seconds(60);
constexpr auto kNoFramesWarning = std::chrono::seconds(20);

void InitThread() {
    using namespace p3;
    const std::string dir = DataDir();
    if (MakeDirs(dir)) SetLogFile(JoinPath(dir, "p3menu.log"));
    Log("p3menu start: package=%s sdk=%s abi=%s data=%s", PackageName().c_str(),
        SystemProperty("ro.build.version.sdk").c_str(), SystemProperty("ro.product.cpu.abi").c_str(), dir.c_str());

    // Never destroyed: the render thread may still reach it during process exit.
    App* app = new App();

    const auto start = std::chrono::steady_clock::now();
    bool warnedNoFrames = false;
    for (;;) {
        const std::vector<ModuleInfo> modules = EnumerateModules();
        overlay::InstallHooks(modules, app);
        input::InstallHooks(modules);

        const auto elapsed = std::chrono::steady_clock::now() - start;
        if (!warnedNoFrames && elapsed > kNoFramesWarning && overlay::GetStats().frames == 0) {
            warnedNoFrames = true;
            Log("overlay: no frames through eglSwapBuffers after 20 s (hooked=%d). The game may render with "
                "Vulkan or call eglSwapBuffers through a pointer; see README, section Troubleshooting.",
                overlay::GetStats().hooked ? 1 : 0);
        }
        if (elapsed > kHookScanDuration) break;
        std::this_thread::sleep_for(kHookScanPeriod);
    }
    const overlay::Stats o = overlay::GetStats();
    const input::Stats in = input::GetStats();
    Log("hook scan finished: swap hooked=%d frames=%llu, input hooked=%d events=%llu", o.hooked ? 1 : 0,
        static_cast<unsigned long long>(o.frames), in.hooked ? 1 : 0, static_cast<unsigned long long>(in.events));
}

__attribute__((constructor)) void P3MenuConstructor() {
    std::thread(InitThread).detach();
}

}  // namespace
