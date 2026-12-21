#pragma once

#include <cstdint>
#include <string>
#include <vector>

#include "elf_module.h"

namespace p3::input {

struct TouchEvent {
    enum class Type { Down, Move, Up } type;
    float x, y;  // raw window coordinates
};

struct Rect {
    float x0, y0, x1, y1;  // surface (ImGui) coordinates
};

struct Stats {
    bool hooked = false;
    bool canBlock = false;  // MotionEvent::offsetLocation resolved
    uint64_t events = 0;
    float lastRawX = 0, lastRawY = 0;
};

// Hooks android::InputConsumer::consume as imported by libandroid_runtime.so.
// Returns number of patched slots (cumulative calls are idempotent).
int InstallHooks(const std::vector<ModuleInfo>& modules);

// Render thread: take queued touches.
std::vector<TouchEvent> Drain();

// Render thread: where the menu is (for blocking touches), and the raw->surface scale.
void Publish(const std::vector<Rect>& menuRects, float scaleX, float scaleY, bool blockTouches);

Stats GetStats();

}  // namespace p3::input
