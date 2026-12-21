#include "input.h"

#include <android/input.h>

#include <atomic>
#include <cstring>
#include <mutex>

#include "got_hook.h"
#include "log.h"

namespace p3::input {

namespace {

// android::InputConsumer::consume(InputEventFactoryInterface*, bool, nsecs_t, uint32_t*, InputEvent**)
// Exported by libinput.so and called from libandroid_runtime.so for every app window.
constexpr const char* kConsumeSymbol = "_ZN7android13InputConsumer7consumeEPNS_26InputEventFactoryInterfaceEblPjPPNS_10InputEventE";
// android::MotionEvent::offsetLocation(float, float)
constexpr const char* kOffsetLocationSymbol = "_ZN7android11MotionEvent14offsetLocationEff";
// Where a blocked touch is moved so the game's hit tests miss it.
constexpr float kBlockOffset = -100000.0f;

using ConsumeFn = int32_t (*)(void* self, void* factory, bool consumeBatches, int64_t frameTime, uint32_t* outSeq,
                              void** outEvent);
using OffsetLocationFn = void (*)(void* motionEvent, float dx, float dy);

int32_t HookConsume(void* self, void* factory, bool consumeBatches, int64_t frameTime, uint32_t* outSeq, void** outEvent);

GotHook g_consumeHook(kConsumeSymbol, reinterpret_cast<void*>(&HookConsume));
std::atomic<OffsetLocationFn> g_offsetLocation{nullptr};

std::mutex g_mutex;  // guards everything below
std::vector<TouchEvent> g_queue;
std::vector<Rect> g_menuRects;
float g_scaleX = 1.0f, g_scaleY = 1.0f;
bool g_block = true;
int32_t g_trackedId = -1;
bool g_trackedOnMenu = false;
Stats g_stats;

bool OnMenuLocked(float rawX, float rawY) {
    const float x = rawX * g_scaleX, y = rawY * g_scaleY;
    for (const Rect& r : g_menuRects) {
        if (x >= r.x0 && x < r.x1 && y >= r.y0 && y < r.y1) return true;
    }
    return false;
}

void Push(TouchEvent::Type type, float x, float y) {
    if (g_queue.size() >= 256) g_queue.erase(g_queue.begin());
    g_queue.push_back({type, x, y});
}

void ProcessMotion(AInputEvent* event) {
    const int32_t action = AMotionEvent_getAction(event);
    const int32_t masked = action & AMOTION_EVENT_ACTION_MASK;
    const size_t actionIndex =
        static_cast<size_t>((action & AMOTION_EVENT_ACTION_POINTER_INDEX_MASK) >> AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT);
    const size_t count = AMotionEvent_getPointerCount(event);
    if (count == 0) return;

    bool eventOnMenu = false;
    {
        std::lock_guard lock(g_mutex);
        ++g_stats.events;
        auto indexOf = [&](int32_t id) -> int {
            for (size_t i = 0; i < count; ++i)
                if (AMotionEvent_getPointerId(event, i) == id) return static_cast<int>(i);
            return -1;
        };

        switch (masked) {
            case AMOTION_EVENT_ACTION_DOWN:
            case AMOTION_EVENT_ACTION_POINTER_DOWN: {
                if (g_trackedId >= 0 || actionIndex >= count) break;
                const float x = AMotionEvent_getX(event, actionIndex), y = AMotionEvent_getY(event, actionIndex);
                g_trackedId = AMotionEvent_getPointerId(event, actionIndex);
                g_trackedOnMenu = OnMenuLocked(x, y);
                g_stats.lastRawX = x;
                g_stats.lastRawY = y;
                Push(TouchEvent::Type::Down, x, y);
                break;
            }
            case AMOTION_EVENT_ACTION_MOVE: {
                const int i = g_trackedId >= 0 ? indexOf(g_trackedId) : -1;
                if (i >= 0) Push(TouchEvent::Type::Move, AMotionEvent_getX(event, i), AMotionEvent_getY(event, i));
                break;
            }
            case AMOTION_EVENT_ACTION_UP:
            case AMOTION_EVENT_ACTION_POINTER_UP: {
                if (actionIndex >= count || AMotionEvent_getPointerId(event, actionIndex) != g_trackedId) break;
                Push(TouchEvent::Type::Up, AMotionEvent_getX(event, actionIndex), AMotionEvent_getY(event, actionIndex));
                eventOnMenu = g_trackedOnMenu;
                g_trackedId = -1;
                break;
            }
            case AMOTION_EVENT_ACTION_CANCEL: {
                if (g_trackedId < 0) break;
                Push(TouchEvent::Type::Up, -1.0f, -1.0f);
                eventOnMenu = g_trackedOnMenu;
                g_trackedId = -1;
                break;
            }
            default:
                break;
        }
        if (g_trackedId >= 0) eventOnMenu = g_trackedOnMenu;
        eventOnMenu = eventOnMenu && g_block;
    }

    // Only single-pointer events are moved: offsetLocation shifts every pointer.
    if (eventOnMenu && count == 1) {
        if (OffsetLocationFn offset = g_offsetLocation.load(std::memory_order_acquire)) offset(event, kBlockOffset, kBlockOffset);
    }
}

int32_t HookConsume(void* self, void* factory, bool consumeBatches, int64_t frameTime, uint32_t* outSeq, void** outEvent) {
    auto original = reinterpret_cast<ConsumeFn>(g_consumeHook.Original());
    const int32_t status = original(self, factory, consumeBatches, frameTime, outSeq, outEvent);
    if (status == 0 && outEvent && *outEvent) {
        auto* event = static_cast<AInputEvent*>(*outEvent);
        if (AInputEvent_getType(event) == AINPUT_EVENT_TYPE_MOTION &&
            (AInputEvent_getSource(event) & AINPUT_SOURCE_CLASS_POINTER)) {
            ProcessMotion(event);
        }
    }
    return status;
}

}  // namespace

int InstallHooks(const std::vector<ModuleInfo>& modules) {
    if (!g_offsetLocation.load(std::memory_order_acquire)) {
        if (auto libinput = FindModule(modules, "libinput.so")) {
            DynamicInfo dyn;
            if (ReadDynamic(*libinput, &dyn)) {
                if (uintptr_t addr = LookupExport(dyn, kOffsetLocationSymbol)) {
                    g_offsetLocation.store(reinterpret_cast<OffsetLocationFn>(addr), std::memory_order_release);
                    Log("input: MotionEvent::offsetLocation found, menu touches can be blocked");
                }
            }
        }
    }
    const int patched = g_consumeHook.Apply(modules, [](const ModuleInfo& m) {
        return BaseName(m.path) == "libandroid_runtime.so";
    });
    std::lock_guard lock(g_mutex);
    g_stats.hooked = !g_consumeHook.Slots().empty();
    g_stats.canBlock = g_offsetLocation.load(std::memory_order_acquire) != nullptr;
    return patched;
}

std::vector<TouchEvent> Drain() {
    std::lock_guard lock(g_mutex);
    std::vector<TouchEvent> out;
    out.swap(g_queue);
    return out;
}

void Publish(const std::vector<Rect>& menuRects, float scaleX, float scaleY, bool blockTouches) {
    std::lock_guard lock(g_mutex);
    g_menuRects = menuRects;
    g_scaleX = scaleX;
    g_scaleY = scaleY;
    g_block = blockTouches;
}

Stats GetStats() {
    std::lock_guard lock(g_mutex);
    return g_stats;
}

}  // namespace p3::input
