#include "pattern.h"

#include <cctype>

namespace p3 {

namespace {

int HexNibble(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return -1;
}

}  // namespace

bool ParsePattern(std::string_view text, Pattern* out, std::string* error) {
    out->value.clear();
    out->mask.clear();
    size_t i = 0;
    while (i < text.size()) {
        if (std::isspace(static_cast<unsigned char>(text[i]))) {
            ++i;
            continue;
        }
        size_t start = i;
        while (i < text.size() && !std::isspace(static_cast<unsigned char>(text[i]))) ++i;
        std::string_view token = text.substr(start, i - start);

        if (token == "?" || token == "??") {
            out->value.push_back(0);
            out->mask.push_back(0);
            continue;
        }
        if (token.size() != 2) {
            if (error) *error = "bad token '" + std::string(token) + "' (expected 2 hex digits or \?\?)";
            return false;
        }
        uint8_t value = 0, mask = 0;
        for (int n = 0; n < 2; ++n) {
            char c = token[n];
            int shift = n == 0 ? 4 : 0;
            if (c == '?') continue;
            int v = HexNibble(c);
            if (v < 0) {
                if (error) *error = "bad hex digit in '" + std::string(token) + "'";
                return false;
            }
            value |= static_cast<uint8_t>(v << shift);
            mask |= static_cast<uint8_t>(0xF << shift);
        }
        out->value.push_back(value);
        out->mask.push_back(mask);
    }
    if (out->value.empty()) {
        if (error) *error = "empty pattern";
        return false;
    }
    bool anyFixed = false;
    for (uint8_t m : out->mask) anyFixed |= m != 0;
    if (!anyFixed) {
        if (error) *error = "pattern has no fixed bytes";
        return false;
    }
    return true;
}

size_t FindPattern(const uint8_t* data, size_t size, const Pattern& pattern,
                   std::vector<size_t>* out, size_t maxMatches) {
    const size_t n = pattern.size();
    if (n == 0 || size < n || maxMatches == 0) return 0;

    // Anchor on the first fully fixed byte to skip quickly.
    size_t anchor = n;
    for (size_t k = 0; k < n; ++k) {
        if (pattern.mask[k] == 0xFF) {
            anchor = k;
            break;
        }
    }

    size_t found = 0;
    const size_t last = size - n;
    for (size_t pos = 0; pos <= last; ++pos) {
        if (anchor < n && data[pos + anchor] != pattern.value[anchor]) continue;
        bool match = true;
        for (size_t k = 0; k < n; ++k) {
            if ((data[pos + k] & pattern.mask[k]) != pattern.value[k]) {
                match = false;
                break;
            }
        }
        if (!match) continue;
        if (out) out->push_back(pos);
        if (++found >= maxMatches) break;
    }
    return found;
}

}  // namespace p3
