# -*- coding: utf-8 -*-
"""Tiny sound effects synthesised at start-up (no sound files needed)."""
import array
import ctypes
import math
import random

import sdl

RATE = 22050


def _tone(parts, vol=0.32):
    """parts: list of (freq_start, freq_end, seconds, wave)"""
    out = array.array("h")
    phase = 0.0
    for f0, f1, dur, wave in parts:
        n = int(RATE * dur)
        for i in range(n):
            t = i / float(n)
            f = f0 + (f1 - f0) * t
            phase += f / RATE
            ph = phase - int(phase)
            if wave == "sq":
                v = 1.0 if ph < 0.5 else -1.0
            elif wave == "tri":
                v = 4.0 * abs(ph - 0.5) - 1.0
            elif wave == "noise":
                v = random.uniform(-1, 1)
            else:
                v = math.sin(ph * 2 * math.pi)
            env = min(1.0, i / 60.0) * (1.0 - t) ** 1.4
            out.append(int(v * env * vol * 32767))
    return out.tobytes()


class Sound(object):
    def __init__(self):
        self.dev = 0
        self.on = True
        self.fx = {}
        try:
            if sdl.InitSubSystem(sdl.INIT_AUDIO) != 0:
                return
            want = sdl.AudioSpec()
            want.freq = RATE
            want.format = sdl.AUDIO_S16LSB
            want.channels = 1
            want.samples = 512
            got = sdl.AudioSpec()
            self.dev = sdl.OpenAudioDevice(None, 0, ctypes.byref(want), ctypes.byref(got), 0)
            if not self.dev:
                return
            sdl.PauseAudioDevice(self.dev, 0)
        except Exception:
            self.dev = 0
            return
        import threading
        threading.Thread(target=self._make, daemon=True).start()

    def _make(self):
        random.seed(5)
        fx = {
            "move": _tone([(880, 880, 0.025, "sq")], 0.12),
            "select": _tone([(660, 990, 0.07, "tri")], 0.30),
            "back": _tone([(520, 330, 0.07, "tri")], 0.28),
            "blip": _tone([(1200, 1200, 0.03, "sq")], 0.14),
            "score": _tone([(880, 880, 0.06, "sq"), (1320, 1320, 0.09, "sq")], 0.18),
            "hit": _tone([(300, 160, 0.06, "sq")], 0.20),
            "drop": _tone([(220, 110, 0.08, "tri")], 0.35),
            "lose": _tone([(440, 110, 0.5, "sq")], 0.18),
            "win": _tone([(523, 523, 0.1, "tri"), (659, 659, 0.1, "tri"), (784, 784, 0.1, "tri"), (1046, 1046, 0.25, "tri")], 0.32),
            "boom": _tone([(0, 0, 0.25, "noise")], 0.25),
            "shoot": _tone([(1400, 500, 0.08, "sq")], 0.10),
            "flap": _tone([(400, 700, 0.06, "tri")], 0.30),
            "error": _tone([(200, 200, 0.12, "sq")], 0.18),
        }
        self.fx = fx

    def play(self, name):
        if not self.on or not self.dev:
            return
        data = self.fx.get(name)
        if not data:
            return
        if sdl.GetQueuedAudioSize(self.dev) > RATE // 4:
            sdl.ClearQueuedAudio(self.dev)
        sdl.QueueAudio(self.dev, data, len(data))
