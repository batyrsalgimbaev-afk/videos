#pragma once

#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "catalog.h"
#include "config.h"
#include "elf_module.h"
#include "resolver.h"

namespace p3 {

struct Feature {
    bool ready = false;
    std::string message;  // why it is not ready, in Russian, shown in the menu
};

// Game-facing logic. Used only from the render thread.
class Game {
public:
    void Configure(const GameConfig& config, const std::vector<ModuleInfo>& modules);

    const std::optional<ModuleInfo>& Module() const { return module_; }
    bool IdentityOk() const { return identityOk_; }
    const std::string& IdentityMessage() const { return identityMessage_; }

    Feature SpawnFeature() const;
    Feature WeaponFeature() const;
    Feature WantedFeature() const;

    bool SpawnVehicle(const CatalogEntry& vehicle, std::string* error);
    bool GiveWeapon(const CatalogEntry& weapon, std::string* error);

    // Current wanted level in stars, validated against 0..maxStars.
    std::optional<float> ReadWanted(std::string* error) const;
    bool WriteWanted(int stars, std::string* error) const;
    int MaxStars() const { return config_.wanted.maxStars; }

    std::vector<std::pair<std::string, std::string>> Diagnostics() const;

private:
    bool PrepareCall(const Resolved& fn, struct GameCallContext* ctx, std::string* error) const;
    std::optional<uintptr_t> WantedAddress(std::string* error) const;

    GameConfig config_;
    std::optional<ModuleInfo> module_;
    bool identityOk_ = false;
    std::string identityMessage_ = "конфиг не загружен";
    Resolved spawn_, weapon_, localPlayerBase_, positionBase_, wantedBase_;
};

}  // namespace p3
