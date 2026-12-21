#pragma once

#include <atomic>
#include <cstdint>
#include <functional>
#include <mutex>
#include <string>
#include <vector>

#include "elf_module.h"

namespace p3 {

// Import-slot (GOT) hook: redirects calls that other modules make through their
// PLT/GOT to `replacement`. No code bytes are modified.
class GotHook {
public:
    struct Slot {
        std::string module;
        uintptr_t address;
        uintptr_t original;
    };

    GotHook(std::string symbol, void* replacement);

    // Patches every not-yet-patched slot for the symbol in modules accepted by `filter`.
    // Only slots that already hold an executable address (i.e. relocated) are touched.
    // Returns the number of slots newly patched.
    int Apply(const std::vector<ModuleInfo>& modules, const std::function<bool(const ModuleInfo&)>& filter);

    // Restores every patched slot.
    void Restore();

    const std::string& Symbol() const { return symbol_; }
    void* Original() const { return reinterpret_cast<void*>(original_.load(std::memory_order_acquire)); }
    std::vector<Slot> Slots() const;

private:
    std::string symbol_;
    uintptr_t replacement_;
    std::atomic<uintptr_t> original_{0};
    mutable std::mutex mutex_;
    std::vector<Slot> slots_;
};

}  // namespace p3
