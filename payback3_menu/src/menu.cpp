// Menu drawing (App::Draw*). Render thread only.
#include <imgui.h>

#include <algorithm>
#include <cmath>

#include "app.h"
#include "files.h"
#include "image_util.h"
#include "log.h"
#include "overlay.h"

namespace p3 {

namespace {

const ImVec4 kGreen(0.35f, 0.85f, 0.40f, 1.0f);
const ImVec4 kRed(1.00f, 0.42f, 0.36f, 1.0f);
const ImVec4 kGold(1.00f, 0.80f, 0.12f, 1.0f);
const ImVec4 kStarOff(0.30f, 0.30f, 0.32f, 1.0f);
const ImVec4 kStarOutline(0.05f, 0.05f, 0.05f, 1.0f);
const ImVec4 kSelected(1.00f, 0.78f, 0.16f, 1.0f);
constexpr float kResultSeconds = 6.0f;

void DrawStar(ImDrawList* dl, ImVec2 c, float radius, ImU32 fill, ImU32 outline, float thickness) {
    ImVec2 pts[10];
    for (int i = 0; i < 10; ++i) {
        const float a = -IM_PI / 2.0f + static_cast<float>(i) * IM_PI / 5.0f;
        const float r = (i % 2 == 0) ? radius : radius * 0.45f;
        pts[i] = ImVec2(c.x + std::cos(a) * r, c.y + std::sin(a) * r);
    }
    for (int i = 0; i < 10; ++i) dl->AddTriangleFilled(c, pts[i], pts[(i + 1) % 10], fill);
    dl->AddPolyline(pts, 10, outline, ImDrawFlags_Closed, thickness);
}

bool IsAppModule(const std::string& path) {
    return path.find("/data/app/") != std::string::npos || path.find("/data/data/") != std::string::npos ||
           path.find(".apk!") != std::string::npos;
}

}  // namespace

void App::DrawFeatureStatus(const Feature& f) {
    if (f.ready) {
        ImGui::TextColored(kGreen, "Готово");
        return;
    }
    ImGui::PushStyleColor(ImGuiCol_Text, kRed);
    ImGui::TextWrapped("Не настроено: %s", f.message.c_str());
    ImGui::PopStyleColor();
}

void App::DrawResult() {
    const float age = std::chrono::duration<float>(std::chrono::steady_clock::now() - resultTime_).count();
    if (resultText_.empty() || age >= kResultSeconds) return;
    ImGui::PushStyleColor(ImGuiCol_Text, resultOk_ ? kGreen : kRed);
    ImGui::TextWrapped("%s", resultText_.c_str());
    ImGui::PopStyleColor();
}

void App::DrawMenu(int surfaceW, int surfaceH) {
    const float scale = UiScale(surfaceH);
    menuRects_.clear();
    textures_.BeginFrame();
    DrawToggleButton(scale);
    if (!menuOpen_) return;

    ImGui::SetNextWindowSize(ImVec2(surfaceW * 0.62f, surfaceH * 0.84f), ImGuiCond_FirstUseEver);
    ImGui::SetNextWindowPos(ImVec2(surfaceW * 0.5f, surfaceH * 0.5f), ImGuiCond_FirstUseEver, ImVec2(0.5f, 0.5f));
    const bool visible = ImGui::Begin("Payback 3 — меню (одиночная игра)", &menuOpen_,
                                      ImGuiWindowFlags_NoCollapse | ImGuiWindowFlags_NoSavedSettings);
    const ImVec2 pos = ImGui::GetWindowPos(), size = ImGui::GetWindowSize();
    menuRects_.push_back({pos.x, pos.y, pos.x + size.x, pos.y + size.y});
    if (visible) {
        if (calibrating_) {
            ImGui::TextColored(kGold, "Калибровка: тапни ровно в правый нижний угол экрана");
        }
        if (ImGui::BeginTabBar("tabs")) {
            if (ImGui::BeginTabItem("Машины")) {
                DrawCatalogTab(CatalogKind::Vehicles, scale);
                ImGui::EndTabItem();
            }
            if (ImGui::BeginTabItem("Оружие")) {
                DrawCatalogTab(CatalogKind::Weapons, scale);
                ImGui::EndTabItem();
            }
            if (ImGui::BeginTabItem("Розыск")) {
                DrawWantedTab(scale);
                ImGui::EndTabItem();
            }
            if (ImGui::BeginTabItem("Инфо")) {
                DrawInfoTab(scale, surfaceW, surfaceH);
                ImGui::EndTabItem();
            }
            ImGui::EndTabBar();
        }
    }
    ImGui::End();
}

void App::DrawToggleButton(float scale) {
    ImGui::SetNextWindowPos(ImVec2(16.0f * scale, 110.0f * scale), ImGuiCond_FirstUseEver);
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, ImVec2(4.0f * scale, 4.0f * scale));
    ImGui::Begin("##p3toggle", nullptr,
                 ImGuiWindowFlags_NoTitleBar | ImGuiWindowFlags_NoResize | ImGuiWindowFlags_AlwaysAutoResize |
                     ImGuiWindowFlags_NoScrollbar | ImGuiWindowFlags_NoSavedSettings |
                     ImGuiWindowFlags_NoFocusOnAppearing | ImGuiWindowFlags_NoNav);
    ImGui::PopStyleVar();

    const bool open = menuOpen_;
    if (open) ImGui::PushStyleColor(ImGuiCol_Button, ImVec4(0.75f, 0.45f, 0.05f, 1.0f));
    ImGui::Button("P3", ImVec2(60.0f * scale, 60.0f * scale));
    if (open) ImGui::PopStyleColor();

    // Tap toggles the menu, drag moves the button.
    if (ImGui::IsItemActive() && ImGui::IsMouseDragging(ImGuiMouseButton_Left, 8.0f * scale)) {
        const ImVec2 d = ImGui::GetIO().MouseDelta;
        const ImVec2 p = ImGui::GetWindowPos();
        ImGui::SetWindowPos(ImVec2(p.x + d.x, p.y + d.y));
        toggleDragged_ = true;
    }
    if (ImGui::IsItemDeactivated()) {
        if (!toggleDragged_) menuOpen_ = !menuOpen_;
        toggleDragged_ = false;
    }
    const ImVec2 pos = ImGui::GetWindowPos(), size = ImGui::GetWindowSize();
    menuRects_.push_back({pos.x, pos.y, pos.x + size.x, pos.y + size.y});
    ImGui::End();
}

void App::DrawCatalogTab(CatalogKind kind, float scale) {
    auto& list = List(kind);
    const int k = kind == CatalogKind::Vehicles ? 0 : 1;
    const Feature feature = kind == CatalogKind::Vehicles ? game_.SpawnFeature() : game_.WeaponFeature();
    DrawFeatureStatus(feature);

    if (list.empty()) {
        ImGui::TextWrapped("Каталог пуст. Заполни catalog.json (id из игры, имя, картинка) и нажми "
                           "«Перечитать catalog.json» во вкладке Инфо. Формат — README, раздел «Каталог».");
        return;
    }

    const float tile = 128.0f * scale;
    const float labelH = ImGui::GetTextLineHeight() + 6.0f * scale;
    const float footerH = ImGui::GetFrameHeightWithSpacing() * 2.0f + ImGui::GetTextLineHeightWithSpacing() * 2.0f;
    ImGui::BeginChild("grid", ImVec2(0, -footerH), ImGuiChildFlags_Borders);
    const float spacing = ImGui::GetStyle().ItemSpacing.x;
    const float avail = ImGui::GetContentRegionAvail().x;
    const int columns = std::max(1, static_cast<int>((avail + spacing) / (tile + spacing)));
    ImDrawList* dl = ImGui::GetWindowDrawList();
    const float rounding = 6.0f * scale;

    for (int i = 0; i < static_cast<int>(list.size()); ++i) {
        const CatalogEntry& e = list[i];
        ImGui::PushID(i);
        const ImVec2 p = ImGui::GetCursorScreenPos();
        if (ImGui::InvisibleButton("tile", ImVec2(tile, tile + labelH))) selected_[k] = i;
        const bool hovered = ImGui::IsItemHovered();
        const ImVec2 q(p.x + tile, p.y + tile);
        dl->AddRectFilled(p, q, ImGui::GetColorU32(hovered ? ImGuiCol_ButtonHovered : ImGuiCol_FrameBg), rounding);

        const TextureCache::Texture* tex = e.image.empty() ? nullptr : textures_.Get(JoinPath(dataDir_, e.image));
        if (tex) {
            float fw = 0, fh = 0;
            FitInBox(static_cast<float>(tex->width), static_cast<float>(tex->height), tile - 8.0f * scale, &fw, &fh);
            const ImVec2 a(p.x + (tile - fw) * 0.5f, p.y + (tile - fh) * 0.5f);
            dl->AddImage(ImTextureRef(static_cast<ImTextureID>(tex->id)), a, ImVec2(a.x + fw, a.y + fh));
        } else {
            const char* note = e.image.empty() ? "нет картинки" : "картинка не загрузилась";
            dl->AddText(nullptr, 0.0f, ImVec2(p.x + 6.0f * scale, p.y + 6.0f * scale),
                        ImGui::GetColorU32(ImGuiCol_TextDisabled), note, nullptr, tile - 12.0f * scale);
        }
        if (selected_[k] == i) dl->AddRect(p, q, ImGui::GetColorU32(kSelected), rounding, 3.0f * scale);

        dl->PushClipRect(ImVec2(p.x, q.y), ImVec2(q.x, q.y + labelH), true);
        dl->AddText(ImVec2(p.x + 2.0f * scale, q.y + 3.0f * scale), ImGui::GetColorU32(ImGuiCol_Text), e.name.c_str());
        dl->PopClipRect();
        ImGui::PopID();
        if ((i + 1) % columns != 0 && i + 1 < static_cast<int>(list.size())) ImGui::SameLine();
    }
    ImGui::EndChild();

    if (selected_[k] >= 0 && selected_[k] < static_cast<int>(list.size())) {
        const size_t index = static_cast<size_t>(selected_[k]);
        const CatalogEntry& e = list[index];
        ImGui::Text("Выбрано: %s  (id %s)", e.name.c_str(), e.id.c_str());
        ImGui::BeginDisabled(!feature.ready);
        if (ImGui::Button(kind == CatalogKind::Vehicles ? "Заспавнить" : "Выдать", ImVec2(180.0f * scale, 0)))
            pendingAction_ = Pending{kind, index};
        ImGui::EndDisabled();
        ImGui::SameLine();
        if (ImGui::Button("Фото для иконки")) pendingCapture_ = Pending{kind, index};
        ImGui::SameLine();
        ImGui::TextDisabled("(квадрат %d px из центра экрана)", settings_.captureSize);
    } else {
        ImGui::TextDisabled("Выбери плитку");
    }

    DrawResult();
}

void App::DrawWantedTab(float scale) {
    const Feature feature = game_.WantedFeature();
    DrawFeatureStatus(feature);
    const int maxStars = game_.MaxStars();

    std::string readError;
    std::optional<float> current = feature.ready ? game_.ReadWanted(&readError) : std::nullopt;
    if (current) ImGui::Text("Сейчас: %.0f из %d", std::floor(*current), maxStars);
    else if (feature.ready) ImGui::TextColored(kRed, "%s", readError.c_str());

    auto setStars = [&](int stars) {
        std::string error;
        if (game_.WriteWanted(stars, &error)) SetResult(true, "розыск: " + std::to_string(stars));
        else SetResult(false, error);
        freezeStars_ = stars;
    };

    ImGui::BeginDisabled(!feature.ready);
    ImDrawList* dl = ImGui::GetWindowDrawList();
    const float radius = 26.0f * scale;
    const float cell = radius * 2.0f + 10.0f * scale;
    for (int i = 0; i < maxStars; ++i) {
        ImGui::PushID(i);
        const ImVec2 p = ImGui::GetCursorScreenPos();
        if (ImGui::InvisibleButton("star", ImVec2(cell, cell))) setStars(i + 1);
        const bool lit = current && *current >= static_cast<float>(i + 1) - 0.001f;
        DrawStar(dl, ImVec2(p.x + cell * 0.5f, p.y + cell * 0.5f), radius, ImGui::GetColorU32(lit ? kGold : kStarOff),
                 ImGui::GetColorU32(kStarOutline), 2.0f * scale);
        ImGui::PopID();
        if (i + 1 < maxStars) ImGui::SameLine();
    }
    if (ImGui::Button("Убрать розыск (0)", ImVec2(260.0f * scale, 0))) setStars(0);
    if (ImGui::Checkbox("Заморозить уровень", &freezeWanted_) && freezeWanted_ && current)
        freezeStars_ = static_cast<int>(std::floor(*current));
    ImGui::SetNextItemWidth(260.0f * scale);
    ImGui::SliderInt("уровень заморозки", &freezeStars_, 0, maxStars);
    ImGui::EndDisabled();

    DrawResult();
}

void App::DrawInfoTab(float scale, int surfaceW, int surfaceH) {
    ImGui::BeginChild("info", ImVec2(0, 0));
    if (ImGui::CollapsingHeader("Процесс", ImGuiTreeNodeFlags_DefaultOpen)) {
        ImGui::Text("Пакет: %s", PackageName().c_str());
        ImGui::Text("Android SDK %s, ABI %s", SystemProperty("ro.build.version.sdk").c_str(),
                    SystemProperty("ro.product.cpu.abi").c_str());
        ImGui::TextWrapped("Папка данных: %s", dataDir_.c_str());
    }

    if (ImGui::CollapsingHeader("Хуки и ввод", ImGuiTreeNodeFlags_DefaultOpen)) {
        const overlay::Stats o = overlay::GetStats();
        const input::Stats in = input::GetStats();
        ImGui::Text("Рендер: кадров %llu, поверхность %dx%d, %s", static_cast<unsigned long long>(o.frames), surfaceW,
                    surfaceH, o.glVersion.c_str());
        ImGui::Text("Касания: хук %s, событий %llu, блокировка %s", in.hooked ? "есть" : "НЕТ",
                    static_cast<unsigned long long>(in.events), in.canBlock ? "доступна" : "недоступна");
        ImGui::Text("Последнее касание (сырые координаты): %.0f, %.0f", in.lastRawX, in.lastRawY);
        if (o.contextResets) ImGui::Text("Пересозданий GL-контекста: %d", o.contextResets);
    }

    if (ImGui::CollapsingHeader("Игра и config.json", ImGuiTreeNodeFlags_DefaultOpen)) {
        if (ImGui::BeginTable("diag", 2, ImGuiTableFlags_BordersInnerH | ImGuiTableFlags_SizingStretchProp)) {
            for (const auto& [key, value] : game_.Diagnostics()) {
                ImGui::TableNextRow();
                ImGui::TableNextColumn();
                ImGui::TextUnformatted(key.c_str());
                ImGui::TableNextColumn();
                ImGui::TextWrapped("%s", value.c_str());
            }
            ImGui::EndTable();
        }
        for (const std::string& e : configErrors_) ImGui::TextColored(kRed, "config: %s", e.c_str());
        for (const std::string& e : catalogErrors_) ImGui::TextColored(kRed, "catalog: %s", e.c_str());
    }

    if (ImGui::CollapsingHeader("Настройки", ImGuiTreeNodeFlags_DefaultOpen)) {
        const float w = 320.0f * scale;
        ImGui::SetNextItemWidth(w);
        ImGui::SliderFloat("масштаб меню (0 = авто)", &settings_.uiScale, 0.0f, 4.0f, "%.2f");
        ImGui::SetNextItemWidth(w);
        ImGui::SliderFloat("касания X", &settings_.touchScaleX, 0.25f, 4.0f, "%.3f");
        ImGui::SetNextItemWidth(w);
        ImGui::SliderFloat("касания Y", &settings_.touchScaleY, 0.25f, 4.0f, "%.3f");
        if (ImGui::Button("Калибровать касания")) calibrating_ = true;
        ImGui::Checkbox("Не пропускать касания по меню в игру", &settings_.blockMenuTouches);
        ImGui::SetNextItemWidth(w);
        ImGui::SliderInt("размер фото, px", &settings_.captureSize, 64, 1024);
        if (ImGui::Button("Сохранить настройки")) {
            SaveSettings();
            SetResult(true, "настройки сохранены");
        }
        if (ImGui::Button("Перечитать config.json")) ReloadConfig();
        ImGui::SameLine();
        if (ImGui::Button("Перечитать catalog.json")) ReloadCatalog();
    }

    if (ImGui::CollapsingHeader("Модули приложения (для game_module / game_build_id)")) {
        if (ImGui::Button("Обновить список")) RefreshModules();
        for (const ModuleInfo& m : modules_) {
            if (!IsAppModule(m.path)) continue;
            ImGui::BulletText("%s  размер %zu", BaseName(m.path).c_str(), m.size);
            ImGui::TextWrapped("    build-id: %s", m.buildId.empty() ? "(нет)" : m.buildId.c_str());
        }
    }

    if (ImGui::CollapsingHeader("Журнал")) {
        ImGui::BeginChild("log", ImVec2(0, 260.0f * scale), ImGuiChildFlags_Borders);
        for (const std::string& line : RecentLog()) ImGui::TextWrapped("%s", line.c_str());
        ImGui::EndChild();
    }

    DrawResult();
    ImGui::EndChild();
}

}  // namespace p3
