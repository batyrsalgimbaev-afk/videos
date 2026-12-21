#pragma once

#include <cstdint>
#include <string>
#include <vector>

#include "config.h"
#include "elf_module.h"

namespace p3 {

struct Resolved {
    uintptr_t address = 0;
    std::string error;  // empty when ok, "not set" when the spec is unset
    bool ok() const { return address != 0 && error.empty(); }
};

// Resolves an AddressSpec inside `module`. AOB matches must be unique.
Resolved ResolveAddress(const ModuleInfo& module, const AddressSpec& spec);

// Follows a pointer chain at runtime starting from an already resolved base address.
Resolved FollowChain(uintptr_t base, const std::vector<int64_t>& offsets);

// Buffer-level core of the AOB path, exposed for host checks.
// `code` holds module bytes, `codeAddress` is the runtime address of code[0].
Resolved ResolveInBuffer(const uint8_t* code, size_t size, uintptr_t codeAddress, const AddressSpec& spec);

}  // namespace p3
