#include "elf_module.h"

#include <elf.h>
#include <link.h>

#include <algorithm>
#include <cstring>

namespace p3 {

namespace {

#if defined(__aarch64__)
constexpr uint32_t kRelGlobDat = 1025;   // R_AARCH64_GLOB_DAT
constexpr uint32_t kRelJumpSlot = 1026;  // R_AARCH64_JUMP_SLOT
#elif defined(__x86_64__)
constexpr uint32_t kRelGlobDat = 6;  // R_X86_64_GLOB_DAT
constexpr uint32_t kRelJumpSlot = 7; // R_X86_64_JUMP_SLOT
#else
#error "Only arm64-v8a (device) and x86_64 (host checks) are supported"
#endif

constexpr uint32_t kNtGnuBuildId = 3;

uint32_t GnuHash(const char* name) {
    uint32_t h = 5381;
    for (const unsigned char* p = reinterpret_cast<const unsigned char*>(name); *p; ++p) h = h * 33 + *p;
    return h;
}

uint32_t SysvHash(const char* name) {
    uint32_t h = 0;
    for (const unsigned char* p = reinterpret_cast<const unsigned char*>(name); *p; ++p) {
        h = (h << 4) + *p;
        uint32_t g = h & 0xF0000000u;
        if (g) h ^= g >> 24;
        h &= ~g;
    }
    return h;
}

int CollectModule(dl_phdr_info* info, size_t, void* data) {
    auto* out = static_cast<std::vector<ModuleInfo>*>(data);
    ModuleInfo m;
    m.path = info->dlpi_name ? info->dlpi_name : "";
    m.bias = static_cast<uintptr_t>(info->dlpi_addr);

    uintptr_t lo = UINTPTR_MAX, hi = 0;
    for (int i = 0; i < info->dlpi_phnum; ++i) {
        const ElfW(Phdr)& ph = info->dlpi_phdr[i];
        if (ph.p_type == PT_LOAD) {
            lo = std::min<uintptr_t>(lo, ph.p_vaddr);
            hi = std::max<uintptr_t>(hi, ph.p_vaddr + ph.p_memsz);
            m.segments.push_back({m.bias + static_cast<uintptr_t>(ph.p_vaddr), static_cast<size_t>(ph.p_memsz), ph.p_flags});
        } else if (ph.p_type == PT_DYNAMIC) {
            m.dynamic = m.bias + static_cast<uintptr_t>(ph.p_vaddr);
        }
    }
    if (lo == UINTPTR_MAX) return 0;
    m.base = m.bias + lo;
    m.size = hi - lo;

    for (int i = 0; i < info->dlpi_phnum && m.buildId.empty(); ++i) {
        const ElfW(Phdr)& ph = info->dlpi_phdr[i];
        if (ph.p_type != PT_NOTE) continue;
        m.buildId = ParseBuildIdNotes(reinterpret_cast<const uint8_t*>(m.bias + ph.p_vaddr), ph.p_memsz);
    }
    out->push_back(std::move(m));
    return 0;
}

}  // namespace

std::string BaseName(std::string_view path) {
    size_t slash = path.find_last_of('/');
    return std::string(slash == std::string_view::npos ? path : path.substr(slash + 1));
}

std::vector<ModuleInfo> EnumerateModules() {
    std::vector<ModuleInfo> modules;
    dl_iterate_phdr(CollectModule, &modules);
    return modules;
}

std::optional<ModuleInfo> FindModule(const std::vector<ModuleInfo>& modules, std::string_view baseName) {
    if (baseName.empty()) return std::nullopt;
    for (const ModuleInfo& m : modules) {
        if (BaseName(m.path) == baseName) return m;
    }
    return std::nullopt;
}

std::string ParseBuildIdNotes(const uint8_t* data, size_t size) {
    static const char kHex[] = "0123456789abcdef";
    size_t pos = 0;
    while (pos + 12 <= size) {
        uint32_t namesz, descsz, type;
        std::memcpy(&namesz, data + pos, 4);
        std::memcpy(&descsz, data + pos + 4, 4);
        std::memcpy(&type, data + pos + 8, 4);
        pos += 12;
        const size_t nameAligned = (static_cast<size_t>(namesz) + 3) & ~size_t{3};
        const size_t descAligned = (static_cast<size_t>(descsz) + 3) & ~size_t{3};
        if (nameAligned > size - pos || descAligned > size - pos - nameAligned) return {};
        const bool isGnu = namesz == 4 && std::memcmp(data + pos, "GNU", 4) == 0;
        const uint8_t* desc = data + pos + nameAligned;
        if (isGnu && type == kNtGnuBuildId && descsz > 0 && descsz <= 64) {
            std::string hex;
            hex.reserve(descsz * 2);
            for (uint32_t i = 0; i < descsz; ++i) {
                hex.push_back(kHex[desc[i] >> 4]);
                hex.push_back(kHex[desc[i] & 0xF]);
            }
            return hex;
        }
        pos += nameAligned + descAligned;
    }
    return {};
}

bool ReadDynamic(const ModuleInfo& module, DynamicInfo* out) {
    *out = DynamicInfo{};
    out->bias = module.bias;
    if (!module.dynamic) return false;
    // bionic leaves d_ptr unrelocated, glibc relocates it in place.
    auto fix = [&](uintptr_t v) -> uintptr_t { return v < module.bias ? v + module.bias : v; };

    for (const auto* d = reinterpret_cast<const ElfW(Dyn)*>(module.dynamic); d->d_tag != DT_NULL; ++d) {
        switch (d->d_tag) {
            case DT_SYMTAB: out->symtab = fix(d->d_un.d_ptr); break;
            case DT_STRTAB: out->strtab = fix(d->d_un.d_ptr); break;
            case DT_STRSZ: out->strsz = d->d_un.d_val; break;
            case DT_JMPREL: out->jmprel = fix(d->d_un.d_ptr); break;
            case DT_PLTRELSZ: out->pltrelsz = d->d_un.d_val; break;
            case DT_RELA: out->rela = fix(d->d_un.d_ptr); break;
            case DT_RELASZ: out->relasz = d->d_un.d_val; break;
            case DT_GNU_HASH: out->gnuHash = fix(d->d_un.d_ptr); break;
            case DT_HASH: out->sysvHash = fix(d->d_un.d_ptr); break;
            default: break;
        }
    }
    return out->symtab && out->strtab;
}

void ForEachImportSlot(const DynamicInfo& dyn, const std::function<void(const char*, uintptr_t)>& fn) {
    const auto* syms = reinterpret_cast<const ElfW(Sym)*>(dyn.symtab);
    const char* strs = reinterpret_cast<const char*>(dyn.strtab);
    auto walk = [&](uintptr_t table, size_t bytes) {
        if (!table || !bytes) return;
        const auto* rel = reinterpret_cast<const ElfW(Rela)*>(table);
        const size_t count = bytes / sizeof(ElfW(Rela));
        for (size_t i = 0; i < count; ++i) {
            const uint32_t type = static_cast<uint32_t>(ELF64_R_TYPE(rel[i].r_info));
            if (type != kRelJumpSlot && type != kRelGlobDat) continue;
            const size_t symIndex = ELF64_R_SYM(rel[i].r_info);
            if (symIndex == 0) continue;
            const size_t nameOff = syms[symIndex].st_name;
            if (dyn.strsz && nameOff >= dyn.strsz) continue;
            fn(strs + nameOff, dyn.bias + static_cast<uintptr_t>(rel[i].r_offset));
        }
    };
    walk(dyn.jmprel, dyn.pltrelsz);
    walk(dyn.rela, dyn.relasz);
}

uintptr_t LookupExport(const DynamicInfo& dyn, const char* name) {
    const auto* syms = reinterpret_cast<const ElfW(Sym)*>(dyn.symtab);
    const char* strs = reinterpret_cast<const char*>(dyn.strtab);
    auto defined = [&](uint32_t idx) -> uintptr_t {
        const ElfW(Sym)& s = syms[idx];
        if (s.st_shndx == SHN_UNDEF || s.st_value == 0) return 0;
        if (dyn.strsz && s.st_name >= dyn.strsz) return 0;
        if (std::strcmp(strs + s.st_name, name) != 0) return 0;
        return dyn.bias + static_cast<uintptr_t>(s.st_value);
    };

    if (dyn.gnuHash) {
        const auto* h = reinterpret_cast<const uint32_t*>(dyn.gnuHash);
        const uint32_t nbuckets = h[0], symoffset = h[1], bloomSize = h[2];
        if (nbuckets == 0) return 0;
        const auto* bloom = reinterpret_cast<const ElfW(Addr)*>(h + 4);
        const auto* buckets = reinterpret_cast<const uint32_t*>(bloom + bloomSize);
        const uint32_t* chain = buckets + nbuckets;
        const uint32_t hash = GnuHash(name);
        uint32_t idx = buckets[hash % nbuckets];
        if (idx < symoffset) return 0;
        for (;; ++idx) {
            const uint32_t h2 = chain[idx - symoffset];
            if ((hash | 1) == (h2 | 1)) {
                if (uintptr_t addr = defined(idx)) return addr;
            }
            if (h2 & 1) break;
        }
        return 0;
    }
    if (dyn.sysvHash) {
        const auto* h = reinterpret_cast<const uint32_t*>(dyn.sysvHash);
        const uint32_t nbucket = h[0], nchain = h[1];
        if (nbucket == 0) return 0;
        const uint32_t* bucket = h + 2;
        const uint32_t* chain = bucket + nbucket;
        for (uint32_t idx = bucket[SysvHash(name) % nbucket]; idx != 0 && idx < nchain; idx = chain[idx]) {
            if (uintptr_t addr = defined(idx)) return addr;
        }
    }
    return 0;
}

}  // namespace p3
