#include "catalog.h"

#include <set>

#include <nlohmann/json.hpp>

#include "config.h"

namespace p3 {

using nlohmann::json;

namespace {

constexpr size_t kMaxEntries = 4096;

void ParseList(const json& root, const char* key, std::vector<CatalogEntry>* out, std::vector<std::string>* errors) {
    auto it = root.find(key);
    if (it == root.end() || it->is_null()) return;
    if (!it->is_array()) {
        errors->push_back(std::string(key) + ": expected array");
        return;
    }
    std::set<std::string> seen;
    for (size_t i = 0; i < it->size() && out->size() < kMaxEntries; ++i) {
        const json& e = (*it)[i];
        const std::string where = std::string(key) + "[" + std::to_string(i) + "]";
        if (!e.is_object()) {
            errors->push_back(where + ": expected object");
            continue;
        }
        CatalogEntry entry;
        auto id = e.find("id");
        if (id == e.end() || id->is_null()) {
            errors->push_back(where + ": missing id");
            continue;
        }
        if (id->is_number_integer()) entry.id = std::to_string(id->get<int64_t>());
        else if (id->is_number_unsigned()) entry.id = std::to_string(id->get<uint64_t>());
        else if (id->is_string()) entry.id = id->get<std::string>();
        else {
            errors->push_back(where + ".id: expected integer or string");
            continue;
        }
        if (entry.id.empty() || entry.id.size() > 128) {
            errors->push_back(where + ".id: empty or too long");
            continue;
        }
        if (!seen.insert(entry.id).second) {
            errors->push_back(where + ": duplicate id '" + entry.id + "'");
            continue;
        }
        entry.numericId = ParseInteger(entry.id);
        if (auto n = e.find("name"); n != e.end() && n->is_string()) entry.name = n->get<std::string>();
        if (entry.name.empty()) entry.name = entry.id;
        if (auto img = e.find("image"); img != e.end() && img->is_string()) {
            entry.image = img->get<std::string>();
            if (!entry.image.empty() && !IsSafeRelativePath(entry.image)) {
                errors->push_back(where + ".image: must be a relative path inside the data dir");
                entry.image.clear();
            }
        }
        out->push_back(std::move(entry));
    }
    if (it->size() > kMaxEntries) errors->push_back(std::string(key) + ": truncated to 4096 entries");
}

json ListToJson(const std::vector<CatalogEntry>& list) {
    json arr = json::array();
    for (const CatalogEntry& e : list) {
        json o;
        if (e.numericId && std::to_string(*e.numericId) == e.id) o["id"] = *e.numericId;
        else o["id"] = e.id;
        o["name"] = e.name;
        o["image"] = e.image;
        arr.push_back(std::move(o));
    }
    return arr;
}

}  // namespace

bool ParseCatalog(std::string_view text, Catalog* out, std::vector<std::string>* errors) {
    *out = Catalog{};
    json root = json::parse(text, nullptr, false, true);
    if (root.is_discarded() || !root.is_object()) {
        errors->push_back("catalog.json: not a valid JSON object");
        return false;
    }
    ParseList(root, "vehicles", &out->vehicles, errors);
    ParseList(root, "weapons", &out->weapons, errors);
    return true;
}

std::string SerializeCatalog(const Catalog& catalog) {
    json root = {{"vehicles", ListToJson(catalog.vehicles)}, {"weapons", ListToJson(catalog.weapons)}};
    return root.dump(2);
}

std::string SanitizeFileName(std::string_view id) {
    std::string out;
    for (char c : id) {
        const bool ok = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c == '-' || c == '_';
        out.push_back(ok ? c : '_');
    }
    if (out.empty()) out = "_";
    return out;
}

bool IsSafeRelativePath(std::string_view path) {
    if (path.empty() || path.front() == '/' || path.find('\\') != std::string_view::npos) return false;
    size_t start = 0;
    while (start <= path.size()) {
        size_t end = path.find('/', start);
        if (end == std::string_view::npos) end = path.size();
        std::string_view part = path.substr(start, end - start);
        if (part.empty() || part == "." || part == "..") return false;
        start = end + 1;
    }
    return true;
}

}  // namespace p3
