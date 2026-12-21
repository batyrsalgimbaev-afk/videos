#pragma once

#include <cstddef>
#include <cstdint>
#include <optional>
#include <vector>

namespace p3 {

struct MapRange {
    uintptr_t start = 0;
    uintptr_t end = 0;
    int prot = 0;  // PROT_READ | PROT_WRITE | PROT_EXEC
};

std::vector<MapRange> ReadSelfMaps();
// Returns protection of the mapping containing addr, or nullopt if unmapped.
std::optional<int> ProtAt(const std::vector<MapRange>& maps, uintptr_t addr);

// Android arm64 heap pointers carry a tag in the top byte (TBI). Strip it before
// range checks and syscalls.
constexpr uintptr_t StripTag(uintptr_t p) {
#if defined(__aarch64__)
    return p & 0x00FFFFFFFFFFFFFFull;
#else
    return p;
#endif
}

// Plausible user-space pointer after tag stripping.
constexpr bool PlausiblePointer(uintptr_t p) {
    const uintptr_t v = StripTag(p);
    return v >= 0x10000 && v < 0x0000800000000000ull;
}

// Fault-safe access to this process's memory (process_vm_readv/writev on self).
// A partial transfer counts as failure.
bool SafeRead(uintptr_t addr, void* out, size_t size);
bool SafeWrite(uintptr_t addr, const void* data, size_t size);

template <typename T>
std::optional<T> SafeReadValue(uintptr_t addr) {
    T value{};
    if (!SafeRead(addr, &value, sizeof(T))) return std::nullopt;
    return value;
}

// Writes one pointer-sized word into a possibly read-only page (GOT under RELRO),
// restoring the original protection afterwards.
bool PatchPointer(uintptr_t slot, uintptr_t value, const std::vector<MapRange>& maps);

}  // namespace p3
