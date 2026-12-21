#include "got_hook.h"

#include <sys/mman.h>

#include <cinttypes>
#include <cstring>

#include "log.h"
#include "memory.h"

namespace p3 {

GotHook::GotHook(std::string symbol, void* replacement)
    : symbol_(std::move(symbol)), replacement_(reinterpret_cast<uintptr_t>(replacement)) {}

int GotHook::Apply(const std::vector<ModuleInfo>& modules, const std::function<bool(const ModuleInfo&)>& filter) {
    std::lock_guard lock(mutex_);
    const std::vector<MapRange> maps = ReadSelfMaps();
    int patched = 0;

    for (const ModuleInfo& module : modules) {
        if (!filter(module)) continue;
        DynamicInfo dyn;
        if (!ReadDynamic(module, &dyn)) continue;

        std::vector<uintptr_t> candidates;
        ForEachImportSlot(dyn, [&](const char* name, uintptr_t slot) {
            if (std::strcmp(name, symbol_.c_str()) == 0) candidates.push_back(slot);
        });

        for (uintptr_t slot : candidates) {
            bool known = false;
            for (const Slot& s : slots_) known |= s.address == slot;
            if (known) continue;

            const uintptr_t current = __atomic_load_n(reinterpret_cast<uintptr_t*>(slot), __ATOMIC_ACQUIRE);
            if (current == replacement_) continue;
            auto prot = ProtAt(maps, current);
            if (!prot || !(*prot & PROT_EXEC)) continue;  // not relocated yet, or not code

            // Publish the original before any caller can reach the replacement.
            uintptr_t expected = 0;
            if (!original_.compare_exchange_strong(expected, current, std::memory_order_acq_rel) &&
                expected != current) {
                Log("hook %s: slot in %s points to 0x%" PRIxPTR ", first original was 0x%" PRIxPTR "; skipped",
                    symbol_.c_str(), BaseName(module.path).c_str(), current, expected);
                continue;
            }
            if (!PatchPointer(slot, replacement_, maps)) {
                Log("hook %s: failed to patch slot 0x%" PRIxPTR " in %s", symbol_.c_str(), slot,
                    BaseName(module.path).c_str());
                continue;
            }
            slots_.push_back({BaseName(module.path), slot, current});
            ++patched;
            Log("hook %s: patched slot in %s", symbol_.c_str(), BaseName(module.path).c_str());
        }
    }
    return patched;
}

void GotHook::Restore() {
    std::lock_guard lock(mutex_);
    const std::vector<MapRange> maps = ReadSelfMaps();
    for (const Slot& s : slots_) PatchPointer(s.address, s.original, maps);
    slots_.clear();
}

std::vector<GotHook::Slot> GotHook::Slots() const {
    std::lock_guard lock(mutex_);
    return slots_;
}

}  // namespace p3
