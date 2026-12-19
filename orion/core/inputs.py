# -*- coding: utf-8 -*-
"""Buttons for Orion OS. Gamepad events are mapped to logical buttons using
data/controls.json (made by the setup wizard). A keyboard also works."""
import ctypes
import json
import os

import sdl

BUTTONS = ["UP", "DOWN", "LEFT", "RIGHT", "A", "B", "X", "Y", "L1", "R1", "L2", "R2", "SELECT", "START"]
NAV = ("UP", "DOWN", "LEFT", "RIGHT")
AXIS_T = 16000

KEYMAP = {
    sdl.K_UP: "UP", sdl.K_DOWN: "DOWN", sdl.K_LEFT: "LEFT", sdl.K_RIGHT: "RIGHT",
    ord("z"): "A", sdl.K_RETURN: "A", ord("x"): "B", sdl.K_ESCAPE: "B",
    ord("s"): "X", ord("a"): "Y", ord("q"): "L1", ord("w"): "R1", ord("1"): "L2", ord("2"): "R2",
    sdl.K_BACKSPACE: "SELECT", sdl.K_RSHIFT: "SELECT", sdl.K_TAB: "START", sdl.K_SPACE: "START",
}


class Input(object):
    def __init__(self, path):
        self.path = path
        self.map = {}
        self.loaded = False
        self.load()
        self.held = set()
        self.pressed = set()
        self.released = set()
        self._rep = {}
        self.raw = []           # raw gamepad events this frame (for the wizard)
        self.quit = False
        self.joys = {}
        self._ev = ctypes.create_string_buffer(sdl.EVENT_SIZE)
        self.hold_time = {}
        self.typed = []          # characters typed on a physical keyboard
        self._navs = set()

    # --------------------------------------------------------- mapping
    def load(self):
        try:
            with open(self.path, encoding="utf-8") as f:
                data = json.load(f)
            self.map = {}
            for b, spec in data.get("buttons", {}).items():
                if spec:
                    self.map[tuple(spec)] = b
            self.loaded = bool(self.map)
        except Exception:
            self.map = {}
            self.loaded = False

    def save(self, assignments):
        """assignments: {button: spec-list}"""
        d = os.path.dirname(self.path)
        if d and not os.path.isdir(d):
            os.makedirs(d)
        with open(self.path, "w", encoding="utf-8") as f:
            json.dump({"buttons": assignments}, f, ensure_ascii=False, indent=1)
        self.load()

    # --------------------------------------------------------- joysticks
    def open_joysticks(self):
        n = sdl.NumJoysticks()
        for i in range(n):
            j = sdl.JoystickOpen(i)
            if j:
                self.joys[i] = j

    def joystick_names(self):
        out = []
        for j in self.joys.values():
            nm = sdl.JoystickName(j)
            out.append(nm.decode("utf-8", "replace") if nm else "?")
        return out

    # --------------------------------------------------------- per frame
    def _down(self, b):
        if b not in self.held:
            self.held.add(b)
            self.pressed.add(b)
            self._rep[b] = 0.0
            self.hold_time[b] = 0.0

    def _up(self, b):
        if b in self.held:
            self.held.discard(b)
            self.released.add(b)

    def poll(self, dt):
        self.pressed = set()
        self.released = set()
        self.raw = []
        self.typed = []
        ev = self._ev
        m = self.map
        while sdl.PollEvent(ev):
            e = sdl.parse_event(ev.raw)
            t = e[0]
            if t == sdl.QUIT:
                self.quit = True
            elif t == sdl.KEYDOWN:
                if e[2]:
                    continue
                b = KEYMAP.get(e[1])
                if b:
                    self._down(b)
            elif t == sdl.KEYUP:
                b = KEYMAP.get(e[1])
                if b:
                    self._up(b)
            elif t == sdl.JOYBUTTONDOWN:
                self.raw.append(("jb", e[2]))
                b = m.get(("jb", e[2]))
                if b:
                    self._down(b)
            elif t == sdl.JOYBUTTONUP:
                b = m.get(("jb", e[2]))
                if b:
                    self._up(b)
            elif t == sdl.JOYHATMOTION:
                hat, val = e[2], e[3]
                if val:
                    for bit in (1, 2, 4, 8):
                        if val & bit:
                            self.raw.append(("jh", hat, bit))
                for bit in (1, 2, 4, 8):
                    b = m.get(("jh", hat, bit))
                    if b:
                        if val & bit:
                            self._down(b)
                        else:
                            self._up(b)
            elif t == sdl.JOYAXISMOTION:
                ax, val = e[2], e[3]
                if abs(val) > AXIS_T + 6000:
                    self.raw.append(("ja", ax, 1 if val > 0 else -1))
                for sign in (1, -1):
                    b = m.get(("ja", ax, sign))
                    if b is None and not self.loaded and ax in (0, 1):
                        b = {(0, -1): "LEFT", (0, 1): "RIGHT", (1, -1): "UP", (1, 1): "DOWN"}[(ax, sign)]
                    if b:
                        if val * sign > AXIS_T:
                            self._down(b)
                        elif val * sign < AXIS_T / 2:
                            self._up(b)
            elif t == sdl.JOYDEVICEADDED:
                j = sdl.JoystickOpen(e[1])
                if j:
                    self.joys[e[1]] = j
        for b in self.held:
            self.hold_time[b] = self.hold_time.get(b, 0.0) + dt
        # auto-repeat for navigation
        self._navs = set()
        for b in NAV + ("L1", "R1", "B", "X"):
            if b in self.pressed:
                self._navs.add(b)
            elif b in self.held:
                self._rep[b] = self._rep.get(b, 0.0) + dt
                if self._rep[b] > 0.38:
                    self._rep[b] -= 0.075
                    self._navs.add(b)

    def nav(self, b):
        """True on press and on auto-repeat while held (menus, cursors)."""
        return b in self._navs

    def p(self, b):
        return b in self.pressed

    def h(self, b):
        return b in self.held

    def any_pressed(self):
        return bool(self.pressed)

    def consume(self):
        """Forget this frame's presses (so one press isn't handled twice)."""
        self.pressed = set()
        self._navs = set()

    def inject(self, b, down=True):
        """Used by the test runner."""
        if down:
            self._down(b)
            self._navs = getattr(self, "_navs", set())
            if b in NAV + ("L1", "R1", "B", "X"):
                self._navs.add(b)
        else:
            self._up(b)
