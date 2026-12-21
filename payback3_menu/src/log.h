#pragma once

#include <cinttypes>
#include <string>
#include <vector>

namespace p3 {

// Logs to logcat (tag "P3Menu"), to the log file once set, and to an in-memory ring
// shown on the Info tab.
void Log(const char* fmt, ...) __attribute__((format(printf, 1, 2)));
void SetLogFile(const std::string& path);
std::vector<std::string> RecentLog();

}  // namespace p3
