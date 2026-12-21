#include "game.h"

#include <cinttypes>
#include <cmath>
#include <cstdio>

#include "game_context.h"
#include "game_prototypes.h"
#include "log.h"
#include "memory.h"

namespace p3 {

namespace {

std::string Hex(uint64_t v) {
    char buf[32];
    std::snprintf(buf, sizeof(buf), "0x%" PRIx64, v);
    return buf;
}

std::string Describe(const Resolved& r, uintptr_t bias) {
    if (r.ok()) return Hex(r.address) + " (rva " + Hex(r.address - bias) + ")";
    return r.error.empty() ? "?" : r.error;
}

}  // namespace

void Game::Configure(const GameConfig& config, const std::vector<ModuleInfo>& modules) {
    config_ = config;
    module_.reset();
    identityOk_ = false;
    spawn_ = weapon_ = localPlayerBase_ = positionBase_ = wantedBase_ = {};

    if (config_.module.empty()) {
        identityMessage_ = "game_module не задан в config.json (имя .so игры см. во вкладке Инфо)";
        return;
    }
    module_ = FindModule(modules, config_.module);
    if (!module_) {
        identityMessage_ = "модуль " + config_.module + " не загружен";
        return;
    }
    if (!config_.buildId.empty()) {
        if (module_->buildId != config_.buildId) {
            identityMessage_ = "build-id не совпадает: в игре " +
                               (module_->buildId.empty() ? std::string("(нет)") : module_->buildId) +
                               ", в конфиге " + config_.buildId + " — конфиг от другой версии";
            return;
        }
    } else if (config_.moduleSize) {
        if (!module_->buildId.empty()) {
            identityMessage_ = "у модуля есть build-id " + module_->buildId + " — укажи его в game_build_id";
            return;
        }
        if (module_->size != *config_.moduleSize) {
            identityMessage_ = "размер модуля " + std::to_string(module_->size) + " != game_module_size";
            return;
        }
    } else {
        identityMessage_ = "game_build_id не задан (значение для этой сборки: " +
                           (module_->buildId.empty() ? std::string("нет build-id, используй game_module_size = ") +
                                                           std::to_string(module_->size)
                                                     : module_->buildId) +
                           ")";
        return;
    }

    identityOk_ = true;
    identityMessage_ = "сборка совпадает с конфигом";
    spawn_ = ResolveAddress(*module_, config_.spawnVehicle);
    weapon_ = ResolveAddress(*module_, config_.giveWeapon);
    localPlayerBase_ = ResolveAddress(*module_, config_.localPlayer.base);
    positionBase_ = ResolveAddress(*module_, config_.playerPosition.base);
    wantedBase_ = ResolveAddress(*module_, config_.wanted.chain.base);

    Log("game: %s build %s; spawn=%s weapon=%s player=%s pos=%s wanted=%s", config_.module.c_str(),
        module_->buildId.c_str(), Describe(spawn_, module_->bias).c_str(), Describe(weapon_, module_->bias).c_str(),
        Describe(localPlayerBase_, module_->bias).c_str(), Describe(positionBase_, module_->bias).c_str(),
        Describe(wantedBase_, module_->bias).c_str());
}

Feature Game::SpawnFeature() const {
    if (!identityOk_) return {false, identityMessage_};
#if !P3_HAVE_SPAWN_VEHICLE
    return {false, "прототип функции спавна не задан (game_prototypes.h, README RE-3)"};
#else
    if (!spawn_.ok()) return {false, "functions.spawn_vehicle: " + spawn_.error};
    return {true, {}};
#endif
}

Feature Game::WeaponFeature() const {
    if (!identityOk_) return {false, identityMessage_};
#if !P3_HAVE_GIVE_WEAPON
    return {false, "прототип функции выдачи оружия не задан (game_prototypes.h, README RE-4)"};
#else
    if (!weapon_.ok()) return {false, "functions.give_weapon: " + weapon_.error};
    return {true, {}};
#endif
}

Feature Game::WantedFeature() const {
    if (!identityOk_) return {false, identityMessage_};
    if (!wantedBase_.ok()) return {false, "wanted.base: " + wantedBase_.error + " (README RE-2)"};
    return {true, {}};
}

bool Game::PrepareCall(const Resolved& fn, GameCallContext* ctx, std::string* error) const {
    if (!identityOk_ || !module_) {
        *error = identityMessage_;
        return false;
    }
    if (!fn.ok()) {
        *error = fn.error;
        return false;
    }
    ctx->moduleBias = module_->bias;
    ctx->function = fn.address;

    if (config_.localPlayer.IsSet()) {
        Resolved slot = FollowChain(localPlayerBase_.address, config_.localPlayer.offsets);
        auto player = slot.ok() ? SafeReadValue<uintptr_t>(slot.address) : std::nullopt;
        if (!player || !PlausiblePointer(*player)) {
            *error = "local_player: " + (slot.ok() ? std::string("неверный указатель") : slot.error) + " (игрок не в мире?)";
            return false;
        }
        ctx->localPlayer = *player;
    }
    if (config_.playerPosition.IsSet()) {
        Resolved pos = FollowChain(positionBase_.address, config_.playerPosition.offsets);
        float xyz[3];
        if (!pos.ok() || !SafeRead(pos.address, xyz, sizeof(xyz))) {
            *error = "player_position: " + (pos.ok() ? std::string("чтение не удалось") : pos.error);
            return false;
        }
        for (float v : xyz) {
            if (!std::isfinite(v) || std::fabs(v) > 1.0e6f) {
                *error = "player_position: неправдоподобные координаты";
                return false;
            }
        }
        ctx->hasPlayerPosition = true;
        for (int i = 0; i < 3; ++i) ctx->playerPosition[i] = xyz[i];
    }
    return true;
}

bool Game::SpawnVehicle(const CatalogEntry& vehicle, std::string* error) {
    Feature f = SpawnFeature();
    if (!f.ready) {
        *error = f.message;
        return false;
    }
#if P3_HAVE_SPAWN_VEHICLE
    GameCallContext ctx;
    if (!PrepareCall(spawn_, &ctx, error)) return false;
    Log("spawn vehicle id=%s", vehicle.id.c_str());
    return P3_CallSpawnVehicle(ctx, vehicle, error);
#else
    (void)vehicle;
    return false;
#endif
}

bool Game::GiveWeapon(const CatalogEntry& weapon, std::string* error) {
    Feature f = WeaponFeature();
    if (!f.ready) {
        *error = f.message;
        return false;
    }
#if P3_HAVE_GIVE_WEAPON
    GameCallContext ctx;
    if (!PrepareCall(weapon_, &ctx, error)) return false;
    Log("give weapon id=%s", weapon.id.c_str());
    return P3_CallGiveWeapon(ctx, weapon, error);
#else
    (void)weapon;
    return false;
#endif
}

std::optional<uintptr_t> Game::WantedAddress(std::string* error) const {
    Feature f = WantedFeature();
    if (!f.ready) {
        *error = f.message;
        return std::nullopt;
    }
    Resolved r = FollowChain(wantedBase_.address, config_.wanted.chain.offsets);
    if (!r.ok()) {
        *error = "цепочка розыска: " + r.error;
        return std::nullopt;
    }
    return r.address;
}

std::optional<float> Game::ReadWanted(std::string* error) const {
    auto addr = WantedAddress(error);
    if (!addr) return std::nullopt;
    std::optional<float> stars;
    switch (config_.wanted.type) {
        case ValueType::Int32:
            if (auto v = SafeReadValue<int32_t>(*addr)) stars = static_cast<float>(*v);
            break;
        case ValueType::UInt8:
            if (auto v = SafeReadValue<uint8_t>(*addr)) stars = static_cast<float>(*v);
            break;
        case ValueType::Float:
            stars = SafeReadValue<float>(*addr);
            break;
    }
    if (!stars) {
        *error = "чтение розыска не удалось";
        return std::nullopt;
    }
    const float s = *stars;
    if (!std::isfinite(s) || s < 0.0f || s > config_.wanted.maxStars + 0.999f) {
        *error = "значение " + std::to_string(s) + " вне 0.." + std::to_string(config_.wanted.maxStars) +
                 " — адрес или тип в конфиге неверны";
        return std::nullopt;
    }
    return stars;
}

bool Game::WriteWanted(int stars, std::string* error) const {
    if (stars < 0 || stars > config_.wanted.maxStars) {
        *error = "звёзд должно быть 0.." + std::to_string(config_.wanted.maxStars);
        return false;
    }
    // Only write where the current value already looks like a star count.
    if (!ReadWanted(error)) return false;
    auto addr = WantedAddress(error);
    if (!addr) return false;
    bool ok = false;
    switch (config_.wanted.type) {
        case ValueType::Int32: {
            const int32_t v = stars;
            ok = SafeWrite(*addr, &v, sizeof(v));
            break;
        }
        case ValueType::UInt8: {
            const uint8_t v = static_cast<uint8_t>(stars);
            ok = SafeWrite(*addr, &v, sizeof(v));
            break;
        }
        case ValueType::Float: {
            const float v = static_cast<float>(stars);
            ok = SafeWrite(*addr, &v, sizeof(v));
            break;
        }
    }
    if (!ok) *error = "запись розыска не удалась";
    return ok;
}

std::vector<std::pair<std::string, std::string>> Game::Diagnostics() const {
    std::vector<std::pair<std::string, std::string>> rows;
    rows.emplace_back("game_module", config_.module.empty() ? "(не задан)" : config_.module);
    rows.emplace_back("сборка", identityMessage_);
    if (module_) {
        rows.emplace_back("модуль база", Hex(module_->base) + " размер " + std::to_string(module_->size));
        rows.emplace_back("модуль build-id", module_->buildId.empty() ? "(нет)" : module_->buildId);
    }
    const uintptr_t bias = module_ ? module_->bias : 0;
    rows.emplace_back("spawn_vehicle", Describe(spawn_, bias));
    rows.emplace_back("give_weapon", Describe(weapon_, bias));
    rows.emplace_back("local_player.base", Describe(localPlayerBase_, bias));
    rows.emplace_back("player_position.base", Describe(positionBase_, bias));
    rows.emplace_back("wanted.base", Describe(wantedBase_, bias));
    return rows;
}

}  // namespace p3
