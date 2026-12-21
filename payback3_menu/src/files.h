#pragma once

#include <optional>
#include <string>
#include <string_view>

namespace p3 {

// Package name of this process, from /proc/self/cmdline (":process" suffix removed).
std::string PackageName();
// /storage/emulated/0/Android/data/<package>/files/p3menu — writable by the app
// itself and reachable with `adb push` without root.
std::string DataDir();

bool MakeDirs(const std::string& path);
std::optional<std::string> ReadTextFile(const std::string& path, size_t maxBytes = 4 << 20);
// Writes via a temp file + rename.
bool WriteTextFile(const std::string& path, std::string_view text);
bool FileExists(const std::string& path);
std::string JoinPath(const std::string& dir, std::string_view rel);
std::string SystemProperty(const char* name);

}  // namespace p3
