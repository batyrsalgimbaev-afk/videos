#include "arm64.h"

namespace p3::arm64 {

namespace {

int64_t SignExtend(uint64_t value, int bits) {
    const uint64_t sign = 1ull << (bits - 1);
    return static_cast<int64_t>((value ^ sign) - sign);
}

}  // namespace

std::optional<Adrp> DecodeAdrp(uint32_t insn, uint64_t pc) {
    // ADRP: 1 immlo(2) 10000 immhi(19) Rd(5)
    if ((insn & 0x9F000000u) != 0x90000000u) return std::nullopt;
    const uint64_t immlo = (insn >> 29) & 0x3;
    const uint64_t immhi = (insn >> 5) & 0x7FFFF;
    const int64_t imm = SignExtend((immhi << 2) | immlo, 21) * 4096;
    return Adrp{static_cast<int>(insn & 0x1F), (pc & ~0xFFFull) + static_cast<uint64_t>(imm)};
}

std::optional<AddImm> DecodeAddImm64(uint32_t insn) {
    // ADD (immediate), 64-bit, no flags: 1 0 0 100010 sh imm12 Rn Rd
    if ((insn & 0xFF800000u) != 0x91000000u) return std::nullopt;
    const bool shift12 = (insn >> 22) & 1;
    uint64_t imm = (insn >> 10) & 0xFFF;
    if (shift12) imm <<= 12;
    return AddImm{static_cast<int>(insn & 0x1F), static_cast<int>((insn >> 5) & 0x1F), imm};
}

std::optional<LoadStoreUImm> DecodeLoadStoreUImm(uint32_t insn) {
    // Load/store register (unsigned immediate): size(2) 111 V 01 opc(2) imm12 Rn Rt
    if ((insn & 0x3B000000u) != 0x39000000u) return std::nullopt;
    const uint32_t size = insn >> 30;
    const bool simd = (insn >> 26) & 1;
    const uint32_t opc = (insn >> 22) & 0x3;
    uint32_t scale = size;
    if (simd && (opc & 0x2) && size == 0) scale = 4;  // 128-bit Q register
    const uint64_t imm12 = (insn >> 10) & 0xFFF;
    return LoadStoreUImm{static_cast<int>(insn & 0x1F), static_cast<int>((insn >> 5) & 0x1F),
                         imm12 << scale};
}

std::optional<uint64_t> DecodeBranchImm(uint32_t insn, uint64_t pc) {
    // B: 000101 imm26, BL: 100101 imm26
    const uint32_t op = insn & 0xFC000000u;
    if (op != 0x14000000u && op != 0x94000000u) return std::nullopt;
    const int64_t offset = SignExtend(insn & 0x03FFFFFFu, 26) * 4;
    return pc + static_cast<uint64_t>(offset);
}

std::optional<uint64_t> ResolveAdrpPair(const uint32_t* code, int count, uint64_t pc, int window) {
    if (count < 2) return std::nullopt;
    auto adrp = DecodeAdrp(code[0], pc);
    if (!adrp) return std::nullopt;
    for (int i = 1; i <= window && i < count; ++i) {
        const uint32_t insn = code[i];
        if (auto add = DecodeAddImm64(insn); add && add->rn == adrp->rd) return adrp->page + add->imm;
        if (auto ls = DecodeLoadStoreUImm(insn); ls && ls->rn == adrp->rd) return adrp->page + ls->offset;
    }
    return std::nullopt;
}

}  // namespace p3::arm64
