# -*- coding: utf-8 -*-
"""First-start button setup. Works with any clone: we just ask the user to
press each button and remember what the gamepad reported."""
import math

import ui
from orion import App, W, H

STEPS = [
    ("UP", "ВВЕРХ на крестовине", False),
    ("DOWN", "ВНИЗ на крестовине", False),
    ("LEFT", "ВЛЕВО на крестовине", False),
    ("RIGHT", "ВПРАВО на крестовине", False),
    ("A", "кнопку A (правая)", False),
    ("B", "кнопку B (нижняя)", False),
    ("X", "кнопку X (верхняя)", False),
    ("Y", "кнопку Y (левая)", False),
    ("L1", "левый курок L1", False),
    ("R1", "правый курок R1", False),
    ("L2", "дальний левый курок L2", True),
    ("R2", "дальний правый курок R2", True),
    ("SELECT", "кнопку SELECT", False),
    ("START", "кнопку START", False),
]


class Wizard(App):
    title = "Настройка кнопок"
    fullscreen = True
    pause_on_start = False

    def open(self):
        self.i = 0
        self.assign = {}
        self.cool = 0.4
        self.t = 0.0
        self.flash = 0.0
        self.done = False
        self.skip_t = 0.0

    def update(self, dt, inp):
        self.t += dt
        self.flash = max(0.0, self.flash - dt * 3)
        if self.done:
            if inp.p("A") or inp.p("START"):
                self.os.sound("select")
                self.close()
            return
        # computer keyboard: no setup needed
        if not inp.raw and (inp.p("A") or inp.p("START")) and self.i == 0:
            self.os.toast("Клавиатура: настройка не нужна")
            self.close()
            return
        if self.cool > 0:
            self.cool -= dt
            inp.raw = []
            return
        btn, label, optional = STEPS[self.i]
        if optional:
            self.skip_t += dt
            if self.skip_t > 6.0:
                self._next()
                return
        for ev in inp.raw:
            spec = list(ev)
            if spec in self.assign.values():
                continue
            self.assign[btn] = spec
            self.os.sound("select")
            self.flash = 1.0
            self._next()
            break

    def _next(self):
        self.i += 1
        self.skip_t = 0.0
        self.cool = 0.35
        if self.i >= len(STEPS):
            self.os.input.save(self.assign)
            self.done = True
            self.os.sound("win")

    def draw(self, g):
        ui.background(g, (20, 22, 44), (8, 9, 18))
        g.text("Настройка кнопок", W / 2, 22, "b26", ui.TEXT, align="c")
        if self.done:
            g.circle(W / 2, 200, 56, ui.GOOD)
            g.text("✓", W / 2, 162, "b64", (255, 255, 255), align="c")
            g.text("Готово! Кнопки настроены.", W / 2, 280, "b20", ui.TEXT, align="c")
            g.text("Поменять можно в Настройках.", W / 2, 312, "r16", ui.SUB, align="c")
            g.text("Нажми A, чтобы продолжить", W / 2, 380, "b16", ui.ACCENT2, align="c")
            return
        btn, label, optional = STEPS[self.i]
        g.text("Шаг %d из %d" % (self.i + 1, len(STEPS)), W / 2, 60, "r16", ui.SUB, align="c")
        g.text("Нажми " + label, W / 2, 92, "b26", ui.ACCENT2, align="c")
        self._pad(g, btn)
        if optional:
            left = max(0, 6 - int(self.skip_t))
            g.text("Нет такой кнопки? Подожди %d с — пропущу." % left, W / 2, 444, "r16", ui.SUB, align="c")
        else:
            g.text("Просто нажми нужную кнопку на приставке.", W / 2, 444, "r16", ui.SUB, align="c")
        # progress
        pw = 400
        g.rrect((W - pw) / 2, 130, pw, 6, 3, (50, 54, 80))
        g.rrect((W - pw) / 2, 130, pw * self.i / float(len(STEPS)), 6, 3, ui.ACCENT)

    def _pad(self, g, target):
        cx, cy = W / 2, 296
        pulse = 0.5 + 0.5 * math.sin(self.t * 8)
        hi = ui.mix(ui.ACCENT2, (255, 255, 255), pulse * 0.5)
        # shoulder buttons (drawn first, peeking out above the body)
        for b, x in (("L2", -130), ("R2", 70)):
            col = hi if target == b else (70, 74, 100)
            g.rrect(cx + x, cy - 140, 60, 14, 7, col)
        for b, x in (("L1", -140), ("R1", 80)):
            col = hi if target == b else (88, 92, 120)
            g.rrect(cx + x, cy - 128, 60, 14, 7, col)
        # body
        g.rrect(cx - 150, cy - 118, 300, 240, 34, (46, 50, 72))
        g.rrect(cx - 142, cy - 110, 284, 224, 28, (34, 37, 56))
        # screen
        g.rrect(cx - 92, cy - 98, 184, 104, 8, (12, 14, 24))
        g.text("ОРИОН", cx, cy - 56, "b16", (60, 66, 100), align="c")
        # dpad
        dx, dy = cx - 92, cy + 52
        g.rect(dx - 11, dy - 11, 22, 22, (90, 95, 124))
        for b, ox, oy in (("UP", 0, -22), ("DOWN", 0, 22), ("LEFT", -22, 0), ("RIGHT", 22, 0)):
            col = hi if target == b else (90, 95, 124)
            g.rrect(dx + ox - 11, dy + oy - 11, 22, 22, 4, col)
        # face buttons
        fx, fy = cx + 92, cy + 52
        for b, ox, oy in (("X", 0, -24), ("B", 0, 24), ("Y", -24, 0), ("A", 24, 0)):
            col = hi if target == b else ui.BTN_COL[b]
            g.circle(fx + ox, fy + oy, 13 if target != b else 15, col)
            g.text(b, fx + ox, fy + oy - 8, "b14", (255, 255, 255), align="c")
        # select / start
        for b, ox in (("SELECT", -36), ("START", 36)):
            col = hi if target == b else (90, 95, 124)
            g.rrect(cx + ox - 20, cy + 98, 40, 10, 5, col)
            g.text(b, cx + ox, cy + 80, "r12", ui.SUB, align="c")
        if self.flash > 0:
            g.circle(cx, cy, 160, (120, 255, 180, int(40 * self.flash)))
