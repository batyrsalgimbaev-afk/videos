#include "app.h"

#include <algorithm>

#include "config_template.h"
#include "files.h"
#include "log.h"

namespace p3 {

namespace {

constexpr const char* kEmptyCatalog = "{\n  \"vehicles\": [],\n  \"weapons\": []\n}\n";

const char* KindDir(CatalogKind kind) { return kind == CatalogKind::Vehicles ? "vehicles" : "weapons"; }

}  // namespace

void App::Load() {
    dataDir_ = DataDir();
    MakeDirs(JoinPath(dataDir_, "images/vehicles"));
    MakeDirs(JoinPath(dataDir_, "images/weapons"));

    if (auto text = ReadTextFile(JoinPath(dataDir_, "settings.json"))) {
        if (!ParseSettings(*text, &settings_)) Log("settings.json invalid, using defaults");
    }
    ReloadConfig();
    ReloadCatalog();
}

void App::ReloadConfig() {
    const std::string path = JoinPath(dataDir_, "config.json");
    auto text = ReadTextFile(path);
    if (!text) {
        Log("config.json missing, writing template to %s", path.c_str());
        WriteTextFile(path, kConfigTemplate);
        text = std::string(kConfigTemplate);
    }
    configErrors_.clear();
    ParseGameConfig(*text, &config_, &configErrors_);
    for (const std::string& e : configErrors_) Log("config: %s", e.c_str());
    RefreshModules();
    game_.Configure(config_, modules_);
    freezeWanted_ = false;
}

void App::ReloadCatalog() {
    const std::string path = JoinPath(dataDir_, "catalog.json");
    auto text = ReadTextFile(path);
    if (!text) {
        WriteTextFile(path, kEmptyCatalog);
        text = std::string(kEmptyCatalog);
    }
    catalogErrors_.clear();
    ParseCatalog(*text, &catalog_, &catalogErrors_);
    for (const std::string& e : catalogErrors_) Log("catalog: %s", e.c_str());
    selected_[0] = selected_[1] = -1;
    pendingAction_.reset();
    pendingCapture_.reset();
    textures_.Clear();
    Log("catalog: %zu vehicles, %zu weapons", catalog_.vehicles.size(), catalog_.weapons.size());
}

void App::SaveSettings() {
    if (!WriteTextFile(JoinPath(dataDir_, "settings.json"), SerializeSettings(settings_)))
        SetResult(false, "не удалось сохранить settings.json");
}

void App::SaveCatalog() {
    if (!WriteTextFile(JoinPath(dataDir_, "catalog.json"), SerializeCatalog(catalog_)))
        SetResult(false, "не удалось сохранить catalog.json");
}

void App::RefreshModules() { modules_ = EnumerateModules(); }

void App::SetResult(bool ok, std::string text) {
    resultOk_ = ok;
    resultText_ = std::move(text);
    resultTime_ = std::chrono::steady_clock::now();
    Log("%s: %s", ok ? "ok" : "error", resultText_.c_str());
}

float App::UiScale(int surfaceH) const {
    if (settings_.uiScale > 0.0f) return settings_.uiScale;
    return std::clamp(static_cast<float>(surfaceH) / 540.0f, 1.0f, 4.0f);
}

void App::FinishCalibration(float scaleX, float scaleY) {
    calibrating_ = false;
    if (!(scaleX >= 0.1f && scaleX <= 10.0f && scaleY >= 0.1f && scaleY <= 10.0f)) {
        SetResult(false, "калибровка: неправдоподобный масштаб, тапни точно в правый нижний угол");
        return;
    }
    settings_.touchScaleX = scaleX;
    settings_.touchScaleY = scaleY;
    SaveSettings();
    SetResult(true, "касания откалиброваны");
}

void App::RunPendingGameActions() {
    if (pendingAction_) {
        const Pending p = *pendingAction_;
        pendingAction_.reset();
        auto& list = List(p.kind);
        if (p.index < list.size()) {
            const CatalogEntry& e = list[p.index];
            std::string error;
            const bool ok = p.kind == CatalogKind::Vehicles ? game_.SpawnVehicle(e, &error) : game_.GiveWeapon(e, &error);
            if (ok) SetResult(true, (p.kind == CatalogKind::Vehicles ? "заспавнено: " : "выдано: ") + e.name);
            else SetResult(false, error);
        }
    }
    if (freezeWanted_) {
        std::string error;
        if (!game_.WriteWanted(freezeStars_, &error)) {
            freezeWanted_ = false;
            SetResult(false, "заморозка снята: " + error);
        }
    }
}

void App::ProcessCapture(int surfaceW, int surfaceH) {
    if (!pendingCapture_) return;
    const Pending p = *pendingCapture_;
    pendingCapture_.reset();
    auto& list = List(p.kind);
    if (p.index >= list.size()) return;
    CatalogEntry& e = list[p.index];
    const std::string rel = std::string("images/") + KindDir(p.kind) + "/" + SanitizeFileName(e.id) + ".png";
    const std::string abs = JoinPath(dataDir_, rel);
    std::string error;
    if (!CaptureCenterToPng(surfaceW, surfaceH, settings_.captureSize, abs, &error)) {
        SetResult(false, "фото: " + error);
        return;
    }
    if (!e.image.empty()) textures_.Invalidate(JoinPath(dataDir_, e.image));
    textures_.Invalidate(abs);
    e.image = rel;
    SaveCatalog();
    SetResult(true, "картинка сохранена: " + rel);
}

}  // namespace p3
