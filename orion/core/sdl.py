# -*- coding: utf-8 -*-
"""Minimal SDL2 bindings through ctypes (standard library only).
Only old, stable SDL 2.0.x functions are used so this works with the SDL
builds shipped on ArkOS / dArkOS / UnofficialOS handheld firmwares."""
import ctypes
import ctypes.util
import struct

c_int, c_uint, c_uint8, c_uint16, c_uint32, c_int16 = (ctypes.c_int, ctypes.c_uint, ctypes.c_uint8,
                                                     ctypes.c_uint16, ctypes.c_uint32, ctypes.c_int16)
c_void_p, c_char_p, c_double, c_float = ctypes.c_void_p, ctypes.c_char_p, ctypes.c_double, ctypes.c_float

INIT_TIMER = 0x01
INIT_AUDIO = 0x10
INIT_VIDEO = 0x20
INIT_JOYSTICK = 0x200
INIT_EVENTS = 0x4000

WINDOW_FULLSCREEN = 0x1
WINDOW_SHOWN = 0x4
WINDOW_FULLSCREEN_DESKTOP = 0x1001
WINDOWPOS_UNDEFINED = 0x1FFF0000

RENDERER_SOFTWARE = 1
RENDERER_ACCELERATED = 2
RENDERER_PRESENTVSYNC = 4
RENDERER_TARGETTEXTURE = 8

PIXELFORMAT_ABGR8888 = 0x16762004  # bytes in memory: R,G,B,A (little endian)
TEXTUREACCESS_STATIC = 0
TEXTUREACCESS_STREAMING = 1
TEXTUREACCESS_TARGET = 2

BLENDMODE_NONE = 0
BLENDMODE_BLEND = 1
BLENDMODE_ADD = 2

QUIT = 0x100
KEYDOWN = 0x300
KEYUP = 0x301
TEXTINPUT = 0x303
JOYAXISMOTION = 0x600
JOYHATMOTION = 0x602
JOYBUTTONDOWN = 0x603
JOYBUTTONUP = 0x604
JOYDEVICEADDED = 0x605
JOYDEVICEREMOVED = 0x606

AUDIO_S16LSB = 0x8010


class Rect(ctypes.Structure):
    _fields_ = [("x", c_int), ("y", c_int), ("w", c_int), ("h", c_int)]


class Point(ctypes.Structure):
    _fields_ = [("x", c_int), ("y", c_int)]


class DisplayMode(ctypes.Structure):
    _fields_ = [("format", c_uint32), ("w", c_int), ("h", c_int), ("refresh_rate", c_int), ("driverdata", c_void_p)]


class RendererInfo(ctypes.Structure):
    _fields_ = [("name", c_char_p), ("flags", c_uint32), ("num_texture_formats", c_uint32),
                ("texture_formats", c_uint32 * 16), ("max_texture_width", c_int), ("max_texture_height", c_int)]


class AudioSpec(ctypes.Structure):
    _fields_ = [("freq", c_int), ("format", c_uint16), ("channels", c_uint8), ("silence", c_uint8),
                ("samples", c_uint16), ("padding", c_uint16), ("size", c_uint32),
                ("callback", c_void_p), ("userdata", c_void_p)]


class Version(ctypes.Structure):
    _fields_ = [("major", c_uint8), ("minor", c_uint8), ("patch", c_uint8)]


EVENT_SIZE = 64  # real union is 56 bytes; keep a little slack


def _load():
    names = ["libSDL2-2.0.so.0", "libSDL2.so", "libSDL2-2.0.so"]
    found = ctypes.util.find_library("SDL2")
    if found:
        names.insert(0, found)
    last = None
    for n in names:
        try:
            return ctypes.CDLL(n)
        except OSError as e:
            last = e
    raise OSError("SDL2 library not found: %s" % last)


lib = _load()


def _f(name, restype, argtypes):
    fn = getattr(lib, name, None)
    if fn is None:
        return None
    fn.restype = restype
    fn.argtypes = argtypes
    return fn


Init = _f("SDL_Init", c_int, [c_uint32])
InitSubSystem = _f("SDL_InitSubSystem", c_int, [c_uint32])
Quit = _f("SDL_Quit", None, [])
GetError = _f("SDL_GetError", c_char_p, [])
SetHint = _f("SDL_SetHint", c_int, [c_char_p, c_char_p])
GetVersion = _f("SDL_GetVersion", None, [ctypes.POINTER(Version)])
GetTicks = _f("SDL_GetTicks", c_uint32, [])
Delay = _f("SDL_Delay", None, [c_uint32])
ShowCursor = _f("SDL_ShowCursor", c_int, [c_int])
GetCurrentVideoDriver = _f("SDL_GetCurrentVideoDriver", c_char_p, [])
GetCurrentDisplayMode = _f("SDL_GetCurrentDisplayMode", c_int, [c_int, ctypes.POINTER(DisplayMode)])
GetDesktopDisplayMode = _f("SDL_GetDesktopDisplayMode", c_int, [c_int, ctypes.POINTER(DisplayMode)])

CreateWindow = _f("SDL_CreateWindow", c_void_p, [c_char_p, c_int, c_int, c_int, c_int, c_uint32])
DestroyWindow = _f("SDL_DestroyWindow", None, [c_void_p])
GetWindowSize = _f("SDL_GetWindowSize", None, [c_void_p, ctypes.POINTER(c_int), ctypes.POINTER(c_int)])

CreateRenderer = _f("SDL_CreateRenderer", c_void_p, [c_void_p, c_int, c_uint32])
DestroyRenderer = _f("SDL_DestroyRenderer", None, [c_void_p])
GetRendererInfo = _f("SDL_GetRendererInfo", c_int, [c_void_p, ctypes.POINTER(RendererInfo)])
GetRendererOutputSize = _f("SDL_GetRendererOutputSize", c_int, [c_void_p, ctypes.POINTER(c_int), ctypes.POINTER(c_int)])
RenderTargetSupported = _f("SDL_RenderTargetSupported", c_int, [c_void_p])
SetRenderTarget = _f("SDL_SetRenderTarget", c_int, [c_void_p, c_void_p])
RenderSetLogicalSize = _f("SDL_RenderSetLogicalSize", c_int, [c_void_p, c_int, c_int])
RenderSetClipRect = _f("SDL_RenderSetClipRect", c_int, [c_void_p, ctypes.POINTER(Rect)])
SetRenderDrawColor = _f("SDL_SetRenderDrawColor", c_int, [c_void_p, c_uint8, c_uint8, c_uint8, c_uint8])
SetRenderDrawBlendMode = _f("SDL_SetRenderDrawBlendMode", c_int, [c_void_p, c_int])
RenderClear = _f("SDL_RenderClear", c_int, [c_void_p])
RenderFillRect = _f("SDL_RenderFillRect", c_int, [c_void_p, ctypes.POINTER(Rect)])
RenderDrawLine = _f("SDL_RenderDrawLine", c_int, [c_void_p, c_int, c_int, c_int, c_int])
RenderCopy = _f("SDL_RenderCopy", c_int, [c_void_p, c_void_p, ctypes.POINTER(Rect), ctypes.POINTER(Rect)])
RenderCopyEx = _f("SDL_RenderCopyEx", c_int, [c_void_p, c_void_p, ctypes.POINTER(Rect), ctypes.POINTER(Rect),
                                             c_double, ctypes.POINTER(Point), c_int])
RenderPresent = _f("SDL_RenderPresent", None, [c_void_p])
RenderReadPixels = _f("SDL_RenderReadPixels", c_int, [c_void_p, ctypes.POINTER(Rect), c_uint32, c_void_p, c_int])

CreateTexture = _f("SDL_CreateTexture", c_void_p, [c_void_p, c_uint32, c_int, c_int, c_int])
DestroyTexture = _f("SDL_DestroyTexture", None, [c_void_p])
UpdateTexture = _f("SDL_UpdateTexture", c_int, [c_void_p, ctypes.POINTER(Rect), c_void_p, c_int])
SetTextureBlendMode = _f("SDL_SetTextureBlendMode", c_int, [c_void_p, c_int])
SetTextureColorMod = _f("SDL_SetTextureColorMod", c_int, [c_void_p, c_uint8, c_uint8, c_uint8])
SetTextureAlphaMod = _f("SDL_SetTextureAlphaMod", c_int, [c_void_p, c_uint8])

PollEvent = _f("SDL_PollEvent", c_int, [c_void_p])
NumJoysticks = _f("SDL_NumJoysticks", c_int, [])
JoystickOpen = _f("SDL_JoystickOpen", c_void_p, [c_int])
JoystickName = _f("SDL_JoystickName", c_char_p, [c_void_p])
JoystickClose = _f("SDL_JoystickClose", None, [c_void_p])
JoystickEventState = _f("SDL_JoystickEventState", c_int, [c_int])

OpenAudioDevice = _f("SDL_OpenAudioDevice", c_uint32, [c_char_p, c_int, ctypes.POINTER(AudioSpec),
                                                      ctypes.POINTER(AudioSpec), c_int])
PauseAudioDevice = _f("SDL_PauseAudioDevice", None, [c_uint32, c_int])
QueueAudio = _f("SDL_QueueAudio", c_int, [c_uint32, c_void_p, c_uint32])
ClearQueuedAudio = _f("SDL_ClearQueuedAudio", None, [c_uint32])
GetQueuedAudioSize = _f("SDL_GetQueuedAudioSize", c_uint32, [c_uint32])
CloseAudioDevice = _f("SDL_CloseAudioDevice", None, [c_uint32])


def error():
    e = GetError()
    return e.decode("utf-8", "replace") if e else ""


def version():
    v = Version()
    GetVersion(ctypes.byref(v))
    return (v.major, v.minor, v.patch)


def parse_event(buf):
    """Turn a raw SDL_Event buffer into a small tuple."""
    t = struct.unpack_from("<I", buf, 0)[0]
    if t in (KEYDOWN, KEYUP):
        repeat = struct.unpack_from("<B", buf, 13)[0]
        sym = struct.unpack_from("<i", buf, 20)[0]
        return (t, sym, repeat)
    if t in (JOYBUTTONDOWN, JOYBUTTONUP):
        which, button = struct.unpack_from("<iB", buf, 8)
        return (t, which, button)
    if t == JOYHATMOTION:
        which, hat, value = struct.unpack_from("<iBB", buf, 8)
        return (t, which, hat, value)
    if t == JOYAXISMOTION:
        which, axis = struct.unpack_from("<iB", buf, 8)
        value = struct.unpack_from("<h", buf, 16)[0]
        return (t, which, axis, value)
    if t in (JOYDEVICEADDED, JOYDEVICEREMOVED):
        which = struct.unpack_from("<i", buf, 8)[0]
        return (t, which)
    return (t,)


# Keyboard symbols (for testing on a computer and for USB keyboards)
K_UP, K_DOWN, K_LEFT, K_RIGHT = 0x40000052, 0x40000051, 0x40000050, 0x4000004F
K_RETURN, K_ESCAPE, K_BACKSPACE, K_TAB, K_SPACE = 13, 27, 8, 9, 32
K_RSHIFT, K_LSHIFT = 0x400000E5, 0x400000E1
