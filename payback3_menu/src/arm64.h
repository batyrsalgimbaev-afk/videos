#pragma once

#include <cstdint>
#include <optional>

// Minimal AArch64 decoders used to turn an AOB match into the address it references.
namespace p3::arm64 {

struct Adrp {
    int rd;
    uint64_t page;  // absolute page address for the given pc
};

struct AddImm {
    int rd;
    int rn;
    uint64_t imm;  // already shifted
};

struct LoadStoreUImm {
    int rt;
    int rn;
    uint64_t offset;  // already scaled by access size
};

std::optional<Adrp> DecodeAdrp(uint32_t insn, uint64_t pc);
std::optional<AddImm> DecodeAddImm64(uint32_t insn);
std::optional<LoadStoreUImm> DecodeLoadStoreUImm(uint32_t insn);
// B or BL with imm26.
std::optional<uint64_t> DecodeBranchImm(uint32_t insn, uint64_t pc);

// ADRP at `code[0]` followed (within `window` instructions) by ADD or LDR/STR
// that uses the ADRP register as base. `pc` is the address of code[0].
// Returns the absolute address formed by page + low12.
std::optional<uint64_t> ResolveAdrpPair(const uint32_t* code, int count, uint64_t pc, int window = 4);

}  // namespace p3::arm64
