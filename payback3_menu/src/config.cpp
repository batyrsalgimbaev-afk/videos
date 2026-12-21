#include "config.h"

#include <cctype>
#include <cerrno>
#include <cstdlib>

#include <nlohmann/json.hpp>

#include "pattern.h"

namespace p3 {

using nlohmann::json;

std::optional<int64_t> ParseInteger(std::string_view text) {
    std::string s(text);
    while (!s.empty() && (s.front() == ' ' || s.front() == '\t')) s.erase(s.begin());
    while (!s.empty() && (s.back() == ' ' || s.back() == '\t')) s.pop_back();
    if (s.empty()) return std::nullopt;
    bool negative = false;
    size_t pos = 0;
    if (s[0] == '-' || s[0] == '+') {
        negative = s[0] == '-';
        pos = 1;
    }
    int base = 10;
    if (s.size() > pos + 1 && s[pos] == '0' && (s[pos + 1] == 'x' || s[pos + 1] == 'X')) {
        base = 16;
        pos += 2;
    }
    if (pos >= s.size()) return std::nullopt;
    errno = 0;
    char* end = nullptr;
    const unsigned long long v = std::strtoull(s.c_str() + pos, &end, base);
    if (errno != 0 || end == s.c_str() + pos || *end != '\0') return std::nullopt;
    if (v > static_cast<unsigned long long>(INT64_MAX)) return std::nullopt;
    const int64_t value = static_cast<int64_t>(v);
    return negative ? -value : value;
}

const char* ResolveName(Resolve r) {
    switch (r) {
        case Resolve::None: return "none";
        case Resolve::AdrpPair: return "adrp";
        case Resolve::Branch: return "branch";
    }
    return "?";
}

const char* ValueTypeName(ValueType t) {
    switch (t) {
        case ValueType::Int32: return "int32";
        case ValueType::Float: return "float";
        case ValueType::UInt8: return "uint8";
    }
    return "?";
}

namespace {

// Integer from a JSON number or string; nullopt for null/absent; error on garbage.
std::optional<int64_t> GetInteger(const json& obj, const char* key, const std::string& where,
                                  std::vector<std::string>* errors) {
    auto it = obj.find(key);
    if (it == obj.end() || it->is_null()) return std::nullopt;
    if (it->is_number_integer()) return it->get<int64_t>();
    if (it->is_number_unsigned()) {
        const uint64_t v = it->get<uint64_t>();
        if (v <= static_cast<uint64_t>(INT64_MAX)) return static_cast<int64_t>(v);
    }
    if (it->is_string()) {
        if (auto v = ParseInteger(it->get<std::string>())) return v;
    }
    errors->push_back(where + "." + key + ": expected integer or hex string");
    return std::nullopt;
}

std::string GetString(const json& obj, const char* key) {
    auto it = obj.find(key);
    if (it == obj.end() || !it->is_string()) return {};
    return it->get<std::string>();
}

AddressSpec ParseAddress(const json& j, const std::string& where, std::vector<std::string>* errors) {
    AddressSpec spec;
    if (!j.is_object()) {
        if (!j.is_null()) errors->push_back(where + ": expected object");
        return spec;
    }
    if (auto rva = GetInteger(j, "rva", where, errors)) {
        if (*rva < 0) errors->push_back(where + ".rva: negative");
        else spec.rva = static_cast<uint64_t>(*rva);
    }
    spec.aob = GetString(j, "aob");
    if (!spec.aob.empty()) {
        Pattern p;
        std::string err;
        if (!ParsePattern(spec.aob, &p, &err)) {
            errors->push_back(where + ".aob: " + err);
            spec.aob.clear();
        }
    }
    if (auto off = GetInteger(j, "aob_offset", where, errors)) spec.aobOffset = *off;
    const std::string resolve = GetString(j, "resolve");
    if (resolve.empty() || resolve == "none") spec.resolve = Resolve::None;
    else if (resolve == "adrp") spec.resolve = Resolve::AdrpPair;
    else if (resolve == "branch") spec.resolve = Resolve::Branch;
    else errors->push_back(where + ".resolve: expected none|adrp|branch");
    if (spec.rva && !spec.aob.empty()) {
        errors->push_back(where + ": both rva and aob set; using aob");
        spec.rva.reset();
    }
    return spec;
}

PointerChain ParseChain(const json& j, const std::string& where, std::vector<std::string>* errors) {
    PointerChain chain;
    if (!j.is_object()) {
        if (!j.is_null()) errors->push_back(where + ": expected object");
        return chain;
    }
    if (auto it = j.find("base"); it != j.end()) chain.base = ParseAddress(*it, where + ".base", errors);
    if (auto it = j.find("offsets"); it != j.end() && !it->is_null()) {
        if (!it->is_array() || it->size() > 16) {
            errors->push_back(where + ".offsets: expected array of at most 16 integers");
        } else {
            for (size_t i = 0; i < it->size(); ++i) {
                json holder = json::object({{"v", (*it)[i]}});
                const std::string w = where + ".offsets[" + std::to_string(i) + "]";
                if (auto v = GetInteger(holder, "v", w, errors)) chain.offsets.push_back(*v);
                else {
                    chain.offsets.clear();
                    chain.base = {};
                    errors->push_back(w + ": chain disabled");
                    break;
                }
            }
        }
    }
    return chain;
}

}  // namespace

bool ParseGameConfig(std::string_view text, GameConfig* out, std::vector<std::string>* errors) {
    *out = GameConfig{};
    json root = json::parse(text, nullptr, /*allow_exceptions=*/false, /*ignore_comments=*/true);
    if (root.is_discarded() || !root.is_object()) {
        errors->push_back("config.json: not a valid JSON object");
        return false;
    }
    out->gameVersion = GetString(root, "game_version");
    out->module = GetString(root, "game_module");
    out->buildId = GetString(root, "game_build_id");
    for (char& c : out->buildId) c = static_cast<char>(std::tolower(static_cast<unsigned char>(c)));
    if (auto size = GetInteger(root, "game_module_size", "config", errors)) {
        if (*size > 0) out->moduleSize = static_cast<uint64_t>(*size);
        else errors->push_back("config.game_module_size: must be positive");
    }

    const json functions = root.value("functions", json::object());
    if (functions.is_object()) {
        if (auto it = functions.find("spawn_vehicle"); it != functions.end())
            out->spawnVehicle = ParseAddress(*it, "functions.spawn_vehicle", errors);
        if (auto it = functions.find("give_weapon"); it != functions.end())
            out->giveWeapon = ParseAddress(*it, "functions.give_weapon", errors);
    }

    const json pointers = root.value("pointers", json::object());
    if (pointers.is_object()) {
        if (auto it = pointers.find("local_player"); it != pointers.end())
            out->localPlayer = ParseChain(*it, "pointers.local_player", errors);
        if (auto it = pointers.find("player_position"); it != pointers.end())
            out->playerPosition = ParseChain(*it, "pointers.player_position", errors);
    }

    if (auto it = root.find("wanted"); it != root.end() && it->is_object()) {
        out->wanted.chain = ParseChain(*it, "wanted", errors);
        const std::string type = GetString(*it, "type");
        if (type.empty() || type == "int32") out->wanted.type = ValueType::Int32;
        else if (type == "float") out->wanted.type = ValueType::Float;
        else if (type == "uint8") out->wanted.type = ValueType::UInt8;
        else errors->push_back("wanted.type: expected int32|float|uint8");
        if (auto m = GetInteger(*it, "max_stars", "wanted", errors)) {
            if (*m >= 1 && *m <= 10) out->wanted.maxStars = static_cast<int>(*m);
            else errors->push_back("wanted.max_stars: expected 1..10");
        }
    }
    return true;
}

bool ParseSettings(std::string_view text, Settings* out) {
    *out = Settings{};
    json root = json::parse(text, nullptr, false, true);
    if (root.is_discarded() || !root.is_object()) return false;
    auto num = [&](const char* key, float lo, float hi, float* dst) {
        auto it = root.find(key);
        if (it != root.end() && it->is_number()) {
            const float v = it->get<float>();
            if (v >= lo && v <= hi) *dst = v;
        }
    };
    num("ui_scale", 0.0f, 6.0f, &out->uiScale);
    num("touch_scale_x", 0.1f, 10.0f, &out->touchScaleX);
    num("touch_scale_y", 0.1f, 10.0f, &out->touchScaleY);
    float capture = static_cast<float>(out->captureSize);
    num("capture_size", 64.0f, 2048.0f, &capture);
    out->captureSize = static_cast<int>(capture);
    if (auto it = root.find("block_menu_touches"); it != root.end() && it->is_boolean())
        out->blockMenuTouches = it->get<bool>();
    return true;
}

std::string SerializeSettings(const Settings& s) {
    json j = {
        {"ui_scale", s.uiScale},
        {"touch_scale_x", s.touchScaleX},
        {"touch_scale_y", s.touchScaleY},
        {"capture_size", s.captureSize},
        {"block_menu_touches", s.blockMenuTouches},
    };
    return j.dump(2);
}

}  // namespace p3
