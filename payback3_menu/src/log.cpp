#include "log.h"

#include <cstdarg>
#include <cstdio>
#include <deque>
#include <mutex>

#if defined(__ANDROID__)
#include <android/log.h>
#endif

namespace p3 {

namespace {

std::mutex g_mutex;
std::deque<std::string> g_ring;
FILE* g_file = nullptr;
constexpr size_t kRingSize = 200;

}  // namespace

void Log(const char* fmt, ...) {
    char buf[1024];
    va_list ap;
    va_start(ap, fmt);
    std::vsnprintf(buf, sizeof(buf), fmt, ap);
    va_end(ap);

#if defined(__ANDROID__)
    __android_log_write(ANDROID_LOG_INFO, "P3Menu", buf);
#else
    std::fprintf(stderr, "[P3Menu] %s\n", buf);
#endif

    std::lock_guard lock(g_mutex);
    if (g_file) {
        std::fprintf(g_file, "%s\n", buf);
        std::fflush(g_file);
    }
    g_ring.emplace_back(buf);
    if (g_ring.size() > kRingSize) g_ring.pop_front();
}

void SetLogFile(const std::string& path) {
    std::lock_guard lock(g_mutex);
    if (g_file) std::fclose(g_file);
    g_file = std::fopen(path.c_str(), "we");
    if (g_file) {
        for (const std::string& line : g_ring) std::fprintf(g_file, "%s\n", line.c_str());
        std::fflush(g_file);
    }
}

std::vector<std::string> RecentLog() {
    std::lock_guard lock(g_mutex);
    return {g_ring.begin(), g_ring.end()};
}

}  // namespace p3
