#include "memory.h"

#include <sys/mman.h>
#include <sys/uio.h>
#include <unistd.h>

#include <cinttypes>
#include <cstdio>
#include <cstring>

namespace p3 {

std::vector<MapRange> ReadSelfMaps() {
    std::vector<MapRange> out;
    FILE* f = std::fopen("/proc/self/maps", "re");
    if (!f) return out;
    char line[1024];
    while (std::fgets(line, sizeof(line), f)) {
        uintptr_t start = 0, end = 0;
        char perms[8] = {};
        if (std::sscanf(line, "%" SCNxPTR "-%" SCNxPTR " %7s", &start, &end, perms) != 3) continue;
        int prot = 0;
        if (perms[0] == 'r') prot |= PROT_READ;
        if (perms[1] == 'w') prot |= PROT_WRITE;
        if (perms[2] == 'x') prot |= PROT_EXEC;
        out.push_back({start, end, prot});
    }
    std::fclose(f);
    return out;
}

std::optional<int> ProtAt(const std::vector<MapRange>& maps, uintptr_t addr) {
    for (const MapRange& r : maps) {
        if (addr >= r.start && addr < r.end) return r.prot;
    }
    return std::nullopt;
}

bool SafeRead(uintptr_t addr, void* out, size_t size) {
    if (size == 0) return true;
    iovec local{out, size};
    iovec remote{reinterpret_cast<void*>(StripTag(addr)), size};
    const ssize_t n = process_vm_readv(getpid(), &local, 1, &remote, 1, 0);
    return n == static_cast<ssize_t>(size);
}

bool SafeWrite(uintptr_t addr, const void* data, size_t size) {
    if (size == 0) return true;
    iovec local{const_cast<void*>(data), size};
    iovec remote{reinterpret_cast<void*>(StripTag(addr)), size};
    const ssize_t n = process_vm_writev(getpid(), &local, 1, &remote, 1, 0);
    return n == static_cast<ssize_t>(size);
}

bool PatchPointer(uintptr_t slot, uintptr_t value, const std::vector<MapRange>& maps) {
    if (slot % sizeof(uintptr_t) != 0) return false;
    auto prot = ProtAt(maps, slot);
    if (!prot) return false;
    const uintptr_t page = static_cast<uintptr_t>(sysconf(_SC_PAGESIZE));
    void* pageStart = reinterpret_cast<void*>(slot & ~(page - 1));
    const bool needUnprotect = !(*prot & PROT_WRITE);
    if (needUnprotect && mprotect(pageStart, page, *prot | PROT_WRITE) != 0) return false;
    __atomic_store_n(reinterpret_cast<uintptr_t*>(slot), value, __ATOMIC_RELEASE);
    if (needUnprotect) mprotect(pageStart, page, *prot);
    return true;
}

}  // namespace p3
