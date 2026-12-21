#pragma once

#include <chrono>
#include <optional>
#include <string>
#include <vector>

#include "catalog.h"
#include "config.h"
#include "elf_module.h"
#include "game.h"
#include "input.h"
#include "textures.h"

namespace p3 {

// All menu state. Lives on the render thread.
class App {
public:
    void Load();  // config, settings, catalog from DataDir()

    // Frame phases, called by the overlay in this order.
    void RunPendingGameActions();               // before any GL state is touched
    void ProcessCapture(int surfaceW, int surfaceH);  // framebuffer 0 bound, menu not drawn yet
    void DrawMenu(int surfaceW, int surfaceH);  // inside ImGui::NewFrame/Render

    void OnContextLost() { textures_.Forget(); }
    TextureCache& Textures() { return textures_; }

    const Settings& GetSettings() const { return settings_; }
    float UiScale(int surfaceH) const;
    bool Calibrating() const { return calibrating_; }
    void FinishCalibration(float scaleX, float scaleY);

    // Menu window rectangles from the last frame, for touch blocking.
    const std::vector<input::Rect>& MenuRects() const { return menuRects_; }

private:
    struct Pending {
        CatalogKind kind;
        size_t index;
    };

    void ReloadConfig();
    void ReloadCatalog();
    void SaveSettings();
    void SaveCatalog();
    void RefreshModules();
    void SetResult(bool ok, std::string text);

    void DrawToggleButton(float scale);
    void DrawCatalogTab(CatalogKind kind, float scale);
    void DrawWantedTab(float scale);
    void DrawInfoTab(float scale, int surfaceW, int surfaceH);
    void DrawFeatureStatus(const Feature& f);
    void DrawResult();

    std::vector<CatalogEntry>& List(CatalogKind kind) { return kind == CatalogKind::Vehicles ? catalog_.vehicles : catalog_.weapons; }

    std::string dataDir_;
    Settings settings_;
    GameConfig config_;
    std::vector<std::string> configErrors_;
    Catalog catalog_;
    std::vector<std::string> catalogErrors_;
    std::vector<ModuleInfo> modules_;
    Game game_;
    TextureCache textures_;

    bool menuOpen_ = false;
    bool calibrating_ = false;
    int selected_[2] = {-1, -1};
    std::optional<Pending> pendingAction_;
    std::optional<Pending> pendingCapture_;
    bool freezeWanted_ = false;
    int freezeStars_ = 0;
    std::string resultText_;
    bool resultOk_ = true;
    std::chrono::steady_clock::time_point resultTime_{};
    std::vector<input::Rect> menuRects_;
    bool toggleDragged_ = false;
};

}  // namespace p3
