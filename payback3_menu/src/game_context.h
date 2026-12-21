#pragma once

#include <cstdint>
#include <string>

#include "catalog.h"

namespace p3 {

// What the menu hands to a reversed game call. Every field is validated before the
// call is made; unset chains leave their fields zero / false.
struct GameCallContext {
    uintptr_t moduleBias = 0;  // runtime = bias + ELF vaddr
    uintptr_t function = 0;    // resolved address of the function being called
    uintptr_t localPlayer = 0; // object pointer read through pointers.local_player (tag kept)
    bool hasPlayerPosition = false;
    float playerPosition[3] = {0, 0, 0};
};

}  // namespace p3
