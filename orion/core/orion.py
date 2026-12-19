# -*- coding: utf-8 -*-
"""Public API for Orion OS apps and games.

    from orion import App, W, H

    class App(App):            # your class must be called App
        title = "My game"
        fullscreen = True      # games draw the whole screen
        def open(self): ...
        def update(self, dt, inp):   # inp.p("A") pressed, inp.h("LEFT") held, inp.nav("UP") with repeat
            ...
        def draw(self, g):           # g.rect, g.rrect, g.circle, g.text, g.line, g.image
            ...
        def restart(self): ...       # called from the pause menu (START)

Useful: self.os.sound("score"), self.load(default), self.save(obj), self.close()
"""
import json
import os
import random

import system
from ui import W, H, TEXT, SUB, ACCENT, ACCENT2, GOOD, BAD, WARN, BG, PANEL, CARD

__all__ = ["App", "W", "H", "TEXT", "SUB", "ACCENT", "ACCENT2", "GOOD", "BAD", "WARN", "BG", "PANEL", "CARD",
           "clamp", "rnd"]

rnd = random.Random()


def clamp(v, lo, hi):
    return lo if v < lo else hi if v > hi else v


class App(object):
    title = "Приложение"
    app_id = "app"
    fullscreen = False      # True: no status bar, START opens the pause menu
    fps = 30
    can_restart = True
    pause_on_start = True   # fullscreen apps: START shows Continue / Restart / Exit

    def __init__(self, os_):
        self.os = os_
        self.g = os_.gfx

    # lifecycle ---------------------------------------------------------
    def open(self):
        pass

    def resume(self):
        pass

    def close_app(self):
        pass

    def update(self, dt, inp):
        pass

    def draw(self, g):
        pass

    def restart(self):
        pass

    def close(self):
        self.os.pop(self)

    # storage -----------------------------------------------------------
    def _save_path(self):
        return os.path.join(system.DATA, "saves", "%s.json" % self.app_id)

    def load(self, default=None):
        return system.load_json(self._save_path(), default if default is not None else {})

    def save(self, obj):
        try:
            system.save_json(self._save_path(), obj)
        except Exception:
            pass
