#include "resolver.h"

#include <elf.h>

#include <cinttypes>
#include <cstdio>
#include <cstring>

#include "arm64.h"
#include "memory.h"
#include "pattern.h"

namespace p3 {

namespace {

std::string Hex(uint64_t v) {
    char buf[32];
    std::snprintf(buf, sizeof(buf), "0x%" PRIx64, v);
    return buf;
}

// Applies aob_offset and the resolve mode to a match at `matchAddr` inside [lo, hi).
Resolved FinishMatch(uintptr_t matchAddr, uintptr_t lo, uintptr_t hi, const AddressSpec& spec,
                     const uint8_t* bytesAtLo) {
    const uintptr_t at = matchAddr + static_cast<uintptr_t>(spec.aobOffset);
    if (at < lo || at >= hi) return {0, "aob_offset leaves the scanned range"};
    if (spec.resolve == Resolve::None) return {at, {}};

    if (at % 4 != 0) return {0, "instruction address not 4-byte aligned"};
    const size_t avail = (hi - at) / 4;
    uint32_t code[5] = {};
    const size_t n = avail < 5 ? avail : 5;
    std::memcpy(code, bytesAtLo + (at - lo), n * 4);

    if (spec.resolve == Resolve::AdrpPair) {
        auto target = arm64::ResolveAdrpPair(code, static_cast<int>(n), at);
        if (!target) return {0, "no ADRP+ADD/LDR pair at " + Hex(at)};
        return {static_cast<uintptr_t>(*target), {}};
    }
    auto target = arm64::DecodeBranchImm(code[0], at);
    if (!target) return {0, "no B/BL at " + Hex(at)};
    return {static_cast<uintptr_t>(*target), {}};
}

}  // namespace

Resolved ResolveInBuffer(const uint8_t* code, size_t size, uintptr_t codeAddress, const AddressSpec& spec) {
    Pattern pattern;
    std::string err;
    if (!ParsePattern(spec.aob, &pattern, &err)) return {0, "bad aob: " + err};
    std::vector<size_t> matches;
    FindPattern(code, size, pattern, &matches, 2);
    if (matches.empty()) return {0, "aob not found"};
    if (matches.size() > 1) return {0, "aob not unique"};
    return FinishMatch(codeAddress + matches[0], codeAddress, codeAddress + size, spec, code);
}

Resolved ResolveAddress(const ModuleInfo& module, const AddressSpec& spec) {
    if (!spec.IsSet()) return {0, "not set"};

    Resolved r;
    if (spec.rva) {
        const uintptr_t addr = module.bias + static_cast<uintptr_t>(*spec.rva);
        if (!module.Contains(addr)) return {0, "rva " + Hex(*spec.rva) + " outside module"};
        r = {addr, {}};
    } else {
        Pattern pattern;
        std::string err;
        if (!ParsePattern(spec.aob, &pattern, &err)) return {0, "bad aob: " + err};
        size_t total = 0;
        uintptr_t matchAddr = 0;
        const Segment* matchSeg = nullptr;
        for (const Segment& seg : module.segments) {
            if (!(seg.flags & PF_X) || !(seg.flags & PF_R)) continue;
            std::vector<size_t> matches;
            total += FindPattern(reinterpret_cast<const uint8_t*>(seg.start), seg.size, pattern, &matches, 2);
            if (!matches.empty() && !matchSeg) {
                matchAddr = seg.start + matches[0];
                matchSeg = &seg;
            }
            if (total > 1) break;
        }
        if (total == 0) return {0, "aob not found"};
        if (total > 1) return {0, "aob not unique"};
        r = FinishMatch(matchAddr, matchSeg->start, matchSeg->start + matchSeg->size, spec,
                        reinterpret_cast<const uint8_t*>(matchSeg->start));
        if (!r.ok()) return r;
    }
    if (!module.Contains(r.address)) return {0, "resolved " + Hex(r.address) + " outside module"};
    return r;
}

Resolved FollowChain(uintptr_t base, const std::vector<int64_t>& offsets) {
    if (!base) return {0, "base unresolved"};
    if (offsets.empty()) return {base, {}};
    auto first = SafeReadValue<uintptr_t>(base);
    if (!first) return {0, "read failed at base"};
    uintptr_t cur = *first;
    for (size_t i = 0; i < offsets.size(); ++i) {
        if (!PlausiblePointer(cur)) return {0, "bad pointer " + Hex(cur) + " before offset #" + std::to_string(i)};
        const uintptr_t addr = StripTag(cur) + static_cast<uintptr_t>(offsets[i]);
        if (i + 1 == offsets.size()) return {addr, {}};
        auto next = SafeReadValue<uintptr_t>(addr);
        if (!next) return {0, "read failed at offset #" + std::to_string(i)};
        cur = *next;
    }
    return {0, "unreachable"};
}

}  // namespace p3
