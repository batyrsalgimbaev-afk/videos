#pragma once

#include <cstddef>
#include <cstdint>
#include <string>
#include <string_view>
#include <vector>

namespace p3 {

// Byte pattern with per-nibble wildcards: "F4 4F ?? A9 ?0 0F 1F 2?".
// "??" or "?" = any byte, "F?" / "?F" = one fixed nibble.
struct Pattern {
    std::vector<uint8_t> value;
    std::vector<uint8_t> mask;  // bit set = must match
    size_t size() const { return value.size(); }
};

bool ParsePattern(std::string_view text, Pattern* out, std::string* error);

// Appends offsets of matches to `out`, stops after `maxMatches`. Returns number found.
size_t FindPattern(const uint8_t* data, size_t size, const Pattern& pattern,
                   std::vector<size_t>* out, size_t maxMatches);

}  // namespace p3
