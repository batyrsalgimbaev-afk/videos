#include "files.h"

#include <sys/stat.h>
#include <unistd.h>

#include <cerrno>
#include <cstdio>

#if defined(__ANDROID__)
#include <sys/system_properties.h>
#endif

namespace p3 {

std::string PackageName() {
    std::string name;
    if (FILE* f = std::fopen("/proc/self/cmdline", "re")) {
        int c;
        while ((c = std::fgetc(f)) != EOF && c != '\0') name.push_back(static_cast<char>(c));
        std::fclose(f);
    }
    if (size_t colon = name.find(':'); colon != std::string::npos) name.resize(colon);
    return name;
}

std::string DataDir() {
    return "/storage/emulated/0/Android/data/" + PackageName() + "/files/p3menu";
}

bool MakeDirs(const std::string& path) {
    if (path.empty()) return false;
    for (size_t pos = 1; pos <= path.size(); ++pos) {
        if (pos != path.size() && path[pos] != '/') continue;
        std::string part = path.substr(0, pos);
        if (mkdir(part.c_str(), 0770) != 0 && errno != EEXIST) {
            struct stat st;
            if (stat(part.c_str(), &st) != 0 || !S_ISDIR(st.st_mode)) return false;
        }
    }
    return true;
}

std::optional<std::string> ReadTextFile(const std::string& path, size_t maxBytes) {
    FILE* f = std::fopen(path.c_str(), "rbe");
    if (!f) return std::nullopt;
    std::string data;
    char buf[8192];
    size_t n;
    while ((n = std::fread(buf, 1, sizeof(buf), f)) > 0) {
        if (data.size() + n > maxBytes) {
            std::fclose(f);
            return std::nullopt;
        }
        data.append(buf, n);
    }
    const bool failed = std::ferror(f) != 0;
    std::fclose(f);
    if (failed) return std::nullopt;
    return data;
}

bool WriteTextFile(const std::string& path, std::string_view text) {
    const std::string tmp = path + ".tmp";
    FILE* f = std::fopen(tmp.c_str(), "wbe");
    if (!f) return false;
    const bool ok = std::fwrite(text.data(), 1, text.size(), f) == text.size();
    if (std::fclose(f) != 0 || !ok) {
        unlink(tmp.c_str());
        return false;
    }
    return std::rename(tmp.c_str(), path.c_str()) == 0;
}

bool FileExists(const std::string& path) {
    struct stat st;
    return stat(path.c_str(), &st) == 0;
}

std::string JoinPath(const std::string& dir, std::string_view rel) {
    if (dir.empty()) return std::string(rel);
    if (dir.back() == '/') return dir + std::string(rel);
    return dir + "/" + std::string(rel);
}

std::string SystemProperty(const char* name) {
#if defined(__ANDROID__)
    char value[PROP_VALUE_MAX] = {};
    __system_property_get(name, value);
    return value;
#else
    (void)name;
    return {};
#endif
}

}  // namespace p3
