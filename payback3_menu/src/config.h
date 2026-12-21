#pragma once

#include <cstdint>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace p3 {

// How an AOB match becomes the final address.
enum class Resolve {
    None,      // match + aob_offset
    AdrpPair,  // ADRP (+ADD | +LDR/STR) at match + aob_offset -> referenced address
    Branch,    // B/BL at match + aob_offset -> branch target
};

// One build-dependent address. Either an RVA (ELF virtual address inside the game
// module, i.e. offset from its load base as IDA shows it with image base 0) or an AOB.
struct AddressSpec {
    std::optional<uint64_t> rva;
    std::string aob;
    int64_t aobOffset = 0;
    Resolve resolve = Resolve::None;

    bool IsSet() const { return rva.has_value() || !aob.empty(); }
};

// Cheat-Engine style chain: addr = [[base] + o0] + o1 ... ; the last offset is added
// without dereference. With no offsets the base itself is the value address.
struct PointerChain {
    AddressSpec base;
    std::vector<int64_t> offsets;

    bool IsSet() const { return base.IsSet(); }
};

enum class ValueType { Int32, Float, UInt8 };

struct WantedConfig {
    PointerChain chain;
    ValueType type = ValueType::Int32;
    int maxStars = 6;
};

// Everything that depends on the game build. Unset fields keep features disabled.
struct GameConfig {
    std::string gameVersion;  // free text, what build the values were taken from
    std::string module;       // file name of the game's main native library
    std::string buildId;      // GNU build-id (hex) of that library
    std::optional<uint64_t> moduleSize;  // identity fallback when the library has no build-id
    AddressSpec spawnVehicle; // function
    AddressSpec giveWeapon;   // function
    PointerChain localPlayer;     // address of the local player object pointer
    PointerChain playerPosition;  // address of float[3] position
    WantedConfig wanted;
};

// User preferences written by the menu itself.
struct Settings {
    float uiScale = 0.0f;  // 0 = auto from surface height
    float touchScaleX = 1.0f;
    float touchScaleY = 1.0f;
    int captureSize = 360;
    bool blockMenuTouches = true;
};

bool ParseGameConfig(std::string_view json, GameConfig* out, std::vector<std::string>* errors);
bool ParseSettings(std::string_view json, Settings* out);
std::string SerializeSettings(const Settings& s);

// Parses "0x1A", "-0x10", "26" or a JSON-number-as-text. Exposed for checks.
std::optional<int64_t> ParseInteger(std::string_view text);

const char* ResolveName(Resolve r);
const char* ValueTypeName(ValueType t);

}  // namespace p3
