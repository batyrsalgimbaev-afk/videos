#pragma once

#include <cstdint>
#include <string>
#include <vector>

#include "elf_module.h"

namespace p3 {
class App;
}

namespace p3::overlay {

struct Stats {
    bool hooked = false;
    uint64_t frames = 0;
    int surfaceW = 0;
    int surfaceH = 0;
    int contextResets = 0;
    std::string glVersion;
    std::string problem;  // why the overlay is not drawing, empty if fine
};

// GOT-hooks eglSwapBuffers in every module that imports it, except system UI /
// driver libraries. Idempotent; returns number of newly patched slots.
int InstallHooks(const std::vector<ModuleInfo>& modules, App* app);

Stats GetStats();

}  // namespace p3::overlay
