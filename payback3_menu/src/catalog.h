#pragma once

#include <cstdint>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

namespace p3 {

// One spawnable vehicle or weapon. `id` is the game's identifier exactly as the
// reversed spawn/give function expects it (kept as text; numericId if it parses).
struct CatalogEntry {
    std::string id;
    std::optional<int64_t> numericId;
    std::string name;
    std::string image;  // path relative to the data dir, e.g. "images/vehicles/12.png"
};

struct Catalog {
    std::vector<CatalogEntry> vehicles;
    std::vector<CatalogEntry> weapons;
};

enum class CatalogKind { Vehicles, Weapons };

bool ParseCatalog(std::string_view json, Catalog* out, std::vector<std::string>* errors);
std::string SerializeCatalog(const Catalog& catalog);

// File-name-safe form of an id, used for captured images.
std::string SanitizeFileName(std::string_view id);
// Relative path without "..", absolute prefixes or backslashes.
bool IsSafeRelativePath(std::string_view path);

}  // namespace p3
