#pragma once

#include <cstddef>
#include <cstdint>
#include <functional>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace p3 {

struct Segment {
    uintptr_t start = 0;  // runtime address
    size_t size = 0;
    uint32_t flags = 0;   // PF_R / PF_W / PF_X
};

// A module loaded in this process, as reported by dl_iterate_phdr.
struct ModuleInfo {
    std::string path;
    uintptr_t bias = 0;     // load bias: runtime = bias + ELF vaddr
    uintptr_t base = 0;     // runtime address of the lowest PT_LOAD
    size_t size = 0;        // span of all PT_LOAD segments
    uintptr_t dynamic = 0;  // runtime address of PT_DYNAMIC, 0 if absent
    std::string buildId;    // lowercase hex of NT_GNU_BUILD_ID, empty if absent
    std::vector<Segment> segments;

    bool Contains(uintptr_t addr, size_t len = 1) const {
        return addr >= base && len <= size && addr - base <= size - len;
    }
};

std::string BaseName(std::string_view path);
std::vector<ModuleInfo> EnumerateModules();
std::optional<ModuleInfo> FindModule(const std::vector<ModuleInfo>& modules, std::string_view baseName);

// Parses a PT_NOTE blob and returns the GNU build-id as lowercase hex ("" if none).
std::string ParseBuildIdNotes(const uint8_t* data, size_t size);

// Dynamic-section view of a loaded module (all pointers are runtime addresses).
struct DynamicInfo {
    uintptr_t bias = 0;
    uintptr_t symtab = 0;
    uintptr_t strtab = 0;
    size_t strsz = 0;
    uintptr_t jmprel = 0;
    size_t pltrelsz = 0;
    uintptr_t rela = 0;
    size_t relasz = 0;
    uintptr_t gnuHash = 0;
    uintptr_t sysvHash = 0;
};

bool ReadDynamic(const ModuleInfo& module, DynamicInfo* out);

// Calls `fn(symbolName, slotAddress)` for every JUMP_SLOT / GLOB_DAT relocation with
// a named symbol (non-packed tables only).
void ForEachImportSlot(const DynamicInfo& dyn, const std::function<void(const char*, uintptr_t)>& fn);

// Looks up a defined dynamic symbol by name (GNU or SysV hash). Returns runtime address or 0.
uintptr_t LookupExport(const DynamicInfo& dyn, const char* name);

}  // namespace p3
