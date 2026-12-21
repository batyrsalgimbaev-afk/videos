#pragma once

// ============================================================================
//  UNKNOWN: game function prototypes for YOUR Payback 3 build.
//
//  Nothing in this file is known yet. Addresses come from config.json at runtime,
//  but C++ needs the exact signature at compile time. Until a block below is
//  enabled, its menu button stays disabled and the menu says "не настроено".
//  How to recover each prototype: README.md, sections RE-3 and RE-4.
// ============================================================================

#include <cstdint>
#include <string>

#include "catalog.h"
#include "game_context.h"

// Set to 1 only after confirming the spawn function's signature and arguments.
#define P3_HAVE_SPAWN_VEHICLE 0
// Set to 1 only after confirming the give-weapon function's signature and arguments.
#define P3_HAVE_GIVE_WEAPON 0

#if P3_HAVE_SPAWN_VEHICLE
// Runs on the render thread, right before the menu draws.
// ctx.function = functions.spawn_vehicle; vehicle.id / vehicle.numericId = catalog id.
inline bool P3_CallSpawnVehicle(const p3::GameCallContext& ctx, const p3::CatalogEntry& vehicle, std::string* error) {
    // Shape of the code to write (NOT a real Payback 3 signature):
    //   using Fn = void* (*)(void* owner, int32_t modelId, const float* position);
    //   if (!vehicle.numericId) { *error = "id is not a number"; return false; }
    //   auto fn = reinterpret_cast<Fn>(ctx.function);
    //   return fn(reinterpret_cast<void*>(ctx.localPlayer), int32_t(*vehicle.numericId), ctx.playerPosition) != nullptr;
#error "P3_HAVE_SPAWN_VEHICLE is 1: write the reversed call in game_prototypes.h"
}
#endif

#if P3_HAVE_GIVE_WEAPON
// Runs on the render thread. ctx.function = functions.give_weapon.
inline bool P3_CallGiveWeapon(const p3::GameCallContext& ctx, const p3::CatalogEntry& weapon, std::string* error) {
#error "P3_HAVE_GIVE_WEAPON is 1: write the reversed call in game_prototypes.h"
}
#endif
