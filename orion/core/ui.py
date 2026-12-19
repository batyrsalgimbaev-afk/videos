# -*- coding: utf-8 -*-
"""Shared look and widgets for Orion OS: colours, header, button hints,
lists, dialogs, toasts and the on-screen keyboard."""
import math

W, H = 640, 480
STATUS_H = 24

BG = (13, 15, 25)
PANEL = (24, 27, 42)
CARD = (32, 36, 56)
CARD2 = (44, 49, 74)
LINE = (58, 64, 92)
ACCENT = (124, 96, 255)
ACCENT2 = (70, 200, 255)
TEXT = (240, 242, 250)
SUB = (158, 165, 192)
DIM = (105, 112, 140)
GOOD = (60, 210, 130)
BAD = (255, 92, 104)
WARN = (255, 190, 64)

BTN_COL = {"A": (70, 196, 120), "B": (236, 88, 96), "X": (80, 150, 255), "Y": (236, 196, 60)}
BTN_LABEL = {"UP": "▲", "DOWN": "▼", "LEFT": "◀", "RIGHT": "▶"}


def lerp(a, b, t):
    return a + (b - a) * t


def approach(cur, target, dt, speed=14.0):
    k = 1.0 - math.exp(-speed * dt)
    return cur + (target - cur) * k


def mix(c1, c2, t):
    return (int(c1[0] + (c2[0] - c1[0]) * t), int(c1[1] + (c2[1] - c1[1]) * t), int(c1[2] + (c2[2] - c1[2]) * t))


def chip(g, x, y, btn):
    """Draw a small button badge at (x, y-centre); returns width."""
    if btn in BTN_COL:
        g.circle(x + 9, y, 9, BTN_COL[btn])
        g.text(btn, x + 9, y - 8, "b14", (255, 255, 255), align="c")
        return 18
    lab = BTN_LABEL.get(btn, btn)
    w = g.measure(lab, "b14") + 12
    g.rrect(x, y - 9, w, 18, 9, (90, 96, 128))
    g.text(lab, x + w / 2, y - 8, "b14", (255, 255, 255), align="c")
    return w


def hints(g, items, y=H - 14, bg=True):
    """items: list of (button, label). Drawn right-to-left from the right edge."""
    if bg:
        g.rect(0, H - 28, W, 28, (10, 11, 20, 215))
        g.rect(0, H - 28, W, 1, (255, 255, 255, 18))
    x = W - 12
    for btn, label in reversed(items):
        tw = g.measure(label, "r14")
        x -= tw
        g.text(label, x, y - 8, "r14", SUB)
        bw = 18 if btn in BTN_COL else g.measure(BTN_LABEL.get(btn, btn), "b14") + 12
        x -= bw + 6
        chip(g, x, y, btn)
        x -= 16


def header(g, title, icon=None, right=None, y=STATUS_H):
    g.rect(0, y, W, 46, (18, 20, 34, 235))
    g.rect(0, y + 46, W, 1, (255, 255, 255, 16))
    x = 16
    if icon is not None:
        g.image(icon, x, y + 7, 32, 32)
        x += 42
    g.text(title, x, y + 11, "b20", TEXT, max_w=420)
    if right:
        g.text(right, W - 16, y + 15, "r14", SUB, align="r")


def background(g, top=(16, 18, 32), bottom=(10, 11, 20)):
    g.vgrad(0, 0, W, H, top, bottom + (255,))


class ListView(object):
    """Vertical list with smooth scrolling. items: dicts with keys
    title, sub, icon, right, right_col, color."""

    def __init__(self, items=None, row_h=54):
        self.items = items or []
        self.sel = 0
        self.row_h = row_h
        self.scroll = 0.0
        self.anim_y = 0.0

    def set_items(self, items):
        self.items = items
        if self.sel >= len(items):
            self.sel = max(0, len(items) - 1)

    def current(self):
        if 0 <= self.sel < len(self.items):
            return self.items[self.sel]
        return None

    def update(self, dt, inp, os=None):
        n = len(self.items)
        if n == 0:
            return None
        moved = False
        if inp.nav("UP"):
            self.sel = (self.sel - 1) % n
            moved = True
        elif inp.nav("DOWN"):
            self.sel = (self.sel + 1) % n
            moved = True
        elif inp.nav("L1"):
            self.sel = max(0, self.sel - 6)
            moved = True
        elif inp.nav("R1"):
            self.sel = min(n - 1, self.sel + 6)
            moved = True
        if moved and os:
            os.sound("move")
        if inp.p("A"):
            return "A"
        return None

    def draw(self, g, x, y, w, h, dt=1 / 30.0):
        n = len(self.items)
        rh = self.row_h
        target = 0.0
        sel_top = self.sel * rh
        if sel_top - self.scroll > h - rh * 1.5:
            target = sel_top - h + rh * 1.5
        elif sel_top - self.scroll < rh * 0.5:
            target = sel_top - rh * 0.5
        else:
            target = self.scroll
        target = max(0.0, min(target, max(0, n * rh - h)))
        self.scroll = approach(self.scroll, target, dt, 16)
        self.anim_y = approach(self.anim_y, sel_top, dt, 22)
        g.clip(x, y, w, h)
        hy = y + self.anim_y - self.scroll
        g.rrect(x + 6, hy + 3, w - 12, rh - 6, 12, (124, 96, 255, 70))
        g.rrect(x + 6, hy + 3, 4, rh - 6, 2, ACCENT)
        first = max(0, int(self.scroll // rh))
        last = min(n, int((self.scroll + h) // rh) + 1)
        for i in range(first, last):
            it = self.items[i]
            ry = y + i * rh - self.scroll
            tx = x + 22
            ic = it.get("icon")
            if ic is not None:
                isz = rh - 16
                g.image(ic, tx, ry + 8, isz, isz)
                tx += isz + 12
            col = it.get("color", TEXT)
            right = it.get("right")
            rw = g.measure(right, "r14") + 24 if right else 0
            if it.get("sub"):
                g.text(it["title"], tx, ry + 8, "b16", col, max_w=w - (tx - x) - rw - 16)
                g.text(it["sub"], tx, ry + 29, "r14", SUB, max_w=w - (tx - x) - rw - 16)
            else:
                g.text(it["title"], tx, ry + (rh - 20) // 2, "r18", col, max_w=w - (tx - x) - rw - 16)
            if right:
                g.text(right, x + w - 20, ry + (rh - 16) // 2, "r14", it.get("right_col", SUB), align="r")
        g.unclip()
        if n * rh > h:
            bar_h = max(24, h * h / float(n * rh))
            by = y + (h - bar_h) * (self.scroll / max(1.0, n * rh - h))
            g.rrect(x + w - 5, by, 3, bar_h, 1, (255, 255, 255, 60))


# ------------------------------------------------------------------ dialogs
class Menu(object):
    """Modal menu: title, optional message, list of options."""

    def __init__(self, os, title, options, on_choose, message=None, on_cancel=None, danger=()):
        self.os = os
        self.title = title
        self.options = options
        self.on_choose = on_choose
        self.on_cancel = on_cancel
        self.message = message
        self.sel = 0
        self.t = 0.0
        self.danger = set(danger)

    def update(self, dt, inp):
        self.t += dt
        n = len(self.options)
        if inp.nav("UP"):
            self.sel = (self.sel - 1) % n
            self.os.sound("move")
        elif inp.nav("DOWN"):
            self.sel = (self.sel + 1) % n
            self.os.sound("move")
        elif inp.p("A"):
            self.os.sound("select")
            self.os.close_modal(self)
            if self.on_choose:
                self.on_choose(self.sel)
        elif inp.p("B"):
            self.os.sound("back")
            self.os.close_modal(self)
            if self.on_cancel:
                self.on_cancel()

    def draw(self, g):
        a = min(1.0, self.t / 0.12)
        g.rect(0, 0, W, H, (0, 0, 0, int(150 * a)))
        lines = g.wrap(self.message, "r16", 380) if self.message else []
        bw = 420
        bh = 64 + len(lines) * 22 + len(self.options) * 44 + 14
        bx = (W - bw) // 2
        by = (H - bh) // 2 + int((1 - a) * 20)
        g.rrect(bx - 2, by - 2, bw + 4, bh + 4, 20, (255, 255, 255, 30))
        g.rrect(bx, by, bw, bh, 18, PANEL)
        g.text(self.title, bx + 20, by + 18, "b20", TEXT, max_w=bw - 40)
        yy = by + 54
        for ln in lines:
            g.text(ln, bx + 20, yy, "r16", SUB)
            yy += 22
        yy += 6
        for i, op in enumerate(self.options):
            sel = i == self.sel
            col = BAD if i in self.danger else TEXT
            if sel:
                g.rrect(bx + 12, yy, bw - 24, 38, 12, (BAD if i in self.danger else ACCENT) + (230,))
                col = (255, 255, 255)
            else:
                g.rrect(bx + 12, yy, bw - 24, 38, 12, CARD)
            g.text(op, bx + bw / 2, yy + 9, "b16", col, align="c")
            yy += 44


class Toast(object):
    def __init__(self, text, color=TEXT, dur=2.2):
        self.text, self.color, self.dur, self.t = text, color, dur, 0.0


def draw_toasts(g, toasts, dt, y_base=H - 70):
    alive = []
    y = y_base
    for t in toasts:
        t.t += dt
        if t.t > t.dur:
            continue
        alive.append(t)
        a = min(1.0, t.t / 0.15, (t.dur - t.t) / 0.3)
        tw = min(560, g.measure(t.text, "b16") + 40)
        g.rrect((W - tw) / 2, y - 18, tw, 36, 18, (30, 33, 52, int(240 * a)))
        g.rrect((W - tw) / 2, y - 18, 4, 36, 2, t.color + (int(255 * a),))
        g.text(t.text, W / 2, y - 9, "b16", t.color, align="c", max_w=520, alpha=int(255 * a))
        y -= 44
    return alive


# ------------------------------------------------------------------ keyboard
LAYOUTS = {
    "RU": [list("1234567890"), list("йцукенгшщзхъ"), list("фывапролджэ"), ["⇧"] + list("ячсмитьбю") + ["."]],
    "EN": [list("1234567890"), list("qwertyuiop"), list("asdfghjkl"), ["⇧"] + list("zxcvbnm,.")],
    "KZ": [list("әіңғүұқөһё"), list("йцукенгшщзхъ"), list("фывапролджэ"), ["⇧"] + list("ячсмитьбю") + ["."]],
    "SYM": [list("1234567890"), list("+-*/=()[]{}"), list("!?:;\"'_#%^&"), list("<>@$\\|~`,.₸")],
}
LANGS = ["RU", "EN", "KZ"]


class Keyboard(object):
    """Modal on-screen keyboard."""

    def __init__(self, os, title, text, on_done, multiline=False, mono=False, on_cancel=None, lang=None):
        self.os = os
        self.title = title
        self.text = text or ""
        self.cur = len(self.text)
        self.on_done = on_done
        self.on_cancel = on_cancel
        self.multi = multiline
        self.font = "m15" if mono else "r18"
        self.lang = lang or os.settings.get("kb_lang") or "RU"
        if self.lang not in LANGS:
            self.lang = "RU"
        self.sym = False
        self.shift = 0  # 0 off, 1 once, 2 caps
        self.r, self.c = 1, 0
        self.t = 0.0
        self.blink = 0.0
        self._build()

    def _build(self):
        rows = [list(r) for r in LAYOUTS["SYM" if self.sym else self.lang]]
        last = ["АБВ" if self.sym else "123", self.lang, "␣", "⌫", "⏎" if self.multi else "✓", "✕"]
        if self.multi:
            last = ["АБВ" if self.sym else "123", self.lang, "␣", "⌫", "⏎", "✓", "✕"]
        rows.append(last)
        self.rows = rows
        self.r = min(self.r, len(rows) - 1)
        self.c = min(self.c, len(rows[self.r]) - 1)

    # layout geometry --------------------------------------------------
    def _geom(self):
        kx, ky, kw, gap = 14, 240, 612, 5
        rh = 36
        out = []
        for ri, row in enumerate(self.rows):
            if ri == len(self.rows) - 1:
                weights = [1.4 if k not in ("␣",) else 4.0 for k in row]
            else:
                weights = [1.0] * len(row)
            if ri == len(self.rows) - 1:
                unit = (kw - gap * (len(row) - 1)) / float(sum(weights))
            else:
                unit = (kw - gap * 11) / 12.0
            total = unit * sum(weights) + gap * (len(row) - 1)
            x = kx + (kw - total) / 2.0
            cells = []
            for k, wt in zip(row, weights):
                cells.append((x, ky + ri * (rh + gap), unit * wt, rh))
                x += unit * wt + gap
            out.append(cells)
        return out

    def _label(self, k):
        if len(k) == 1 and k.isalpha() and self.shift:
            return k.upper()
        return k

    def _insert(self, s):
        self.text = self.text[:self.cur] + s + self.text[self.cur:]
        self.cur += len(s)

    def _press(self, k):
        os = self.os
        if k == "⇧":
            self.shift = (self.shift + 1) % 3
        elif k == "⌫":
            self._back()
        elif k == "␣":
            self._insert(" ")
        elif k == "⏎":
            self._insert("\n")
        elif k == "✓":
            self._done()
            return
        elif k == "✕":
            self._cancel()
            return
        elif k in ("123", "АБВ"):
            self.sym = not self.sym
            self._build()
        elif k in LANGS:
            self.lang = LANGS[(LANGS.index(self.lang) + 1) % len(LANGS)]
            os.settings.set("kb_lang", self.lang)
            self.sym = False
            self._build()
        else:
            ch = self._label(k)
            self._insert(ch)
            if self.shift == 1:
                self.shift = 0
        os.sound("blip")

    def _back(self):
        if self.cur > 0:
            self.text = self.text[:self.cur - 1] + self.text[self.cur:]
            self.cur -= 1

    def _done(self):
        self.os.sound("select")
        self.os.close_modal(self)
        if self.on_done:
            self.on_done(self.text)

    def _cancel(self):
        self.os.sound("back")
        self.os.close_modal(self)
        if self.on_cancel:
            self.on_cancel()

    def update(self, dt, inp):
        self.t += dt
        self.blink += dt
        geom = self._geom()
        if inp.nav("LEFT"):
            self.c = (self.c - 1) % len(self.rows[self.r])
        elif inp.nav("RIGHT"):
            self.c = (self.c + 1) % len(self.rows[self.r])
        elif inp.nav("UP") or inp.nav("DOWN"):
            cx = geom[self.r][self.c][0] + geom[self.r][self.c][2] / 2
            self.r = (self.r + (-1 if inp.nav("UP") else 1)) % len(self.rows)
            best, bd = 0, 1e9
            for i, cell in enumerate(geom[self.r]):
                d = abs(cell[0] + cell[2] / 2 - cx)
                if d < bd:
                    best, bd = i, d
            self.c = best
        if inp.p("A"):
            self._press(self.rows[self.r][self.c])
        elif inp.nav("B"):
            if self.text == "" and inp.p("B"):
                self._cancel()
            else:
                self._back()
        elif inp.nav("X"):
            self._insert(" ")
        elif inp.p("Y"):
            self.shift = 0 if self.shift else 1
        elif inp.nav("L1"):
            self.cur = max(0, self.cur - 1)
            self.blink = 0
        elif inp.nav("R1"):
            self.cur = min(len(self.text), self.cur + 1)
            self.blink = 0
        elif inp.p("SELECT"):
            self._press(self.lang)
        elif inp.p("START"):
            self._done()
        elif inp.p("L2") or inp.p("R2"):
            self.sym = not self.sym
            self._build()

    def draw(self, g):
        a = min(1.0, self.t / 0.12)
        g.rect(0, 0, W, H, (0, 0, 0, int(170 * a)))
        off = int((1 - a) * 40)
        # text field
        fx, fy, fw = 14, 30, 612
        fh = 192 if self.multi else 70
        g.rrect(fx, fy + off, fw, fh, 14, PANEL)
        g.text(self.title, fx + 14, fy + 8 + off, "b14", SUB, max_w=fw - 28)
        show_cursor = (self.blink % 1.0) < 0.55
        f = self.font
        lh = g.line_h(f)
        if not self.multi:
            before = self.text[:self.cur]
            tw = g.measure(before, f)
            scroll = max(0, tw - (fw - 40))
            g.clip(fx + 10, fy + 26 + off, fw - 20, lh + 6)
            g.text(self.text, fx + 14 - scroll, fy + 32 + off, f, TEXT)
            if show_cursor:
                g.rect(fx + 14 - scroll + tw, fy + 32 + off, 2, lh - 4, ACCENT2)
            g.unclip()
            if not self.text:
                g.text("Пусто — набери текст", fx + 14, fy + 32 + off, f, DIM)
        else:
            # simple multiline: wrap and show the tail around the cursor
            marker = "\u0001"
            src = self.text[:self.cur] + marker + self.text[self.cur:]
            lines = g.wrap(src, f, fw - 34)
            cl = 0
            for i, ln in enumerate(lines):
                if marker in ln:
                    cl = i
            vis = int((fh - 36) // lh)
            start = max(0, cl - vis + 1)
            g.clip(fx + 8, fy + 26 + off, fw - 16, fh - 30)
            for i, ln in enumerate(lines[start:start + vis]):
                yy = fy + 28 + off + i * lh
                if marker in ln:
                    k = ln.index(marker)
                    pre = ln[:k]
                    g.text(pre + ln[k + 1:], fx + 14, yy, f, TEXT)
                    if show_cursor:
                        g.rect(fx + 14 + g.measure(pre, f), yy, 2, lh - 3, ACCENT2)
                else:
                    g.text(ln, fx + 14, yy, f, TEXT)
            g.unclip()
        # keys
        geom = self._geom()
        pan_y = geom[0][0][1] - 10
        g.rrect(6, pan_y + off, W - 12, H - pan_y - 34, 16, (22, 25, 40, 245))
        for ri, row in enumerate(self.rows):
            for ci, k in enumerate(row):
                x, y, w, h = geom[ri][ci]
                y += off
                sel = (ri == self.r and ci == self.c)
                special = len(k) > 1 or k in ("⇧", "⌫", "␣", "⏎", "✓", "✕")
                col = CARD2 if special else CARD
                if k == "✓":
                    col = (50, 150, 100)
                if k == "⇧" and self.shift:
                    col = ACCENT2 if self.shift == 2 else (70, 110, 170)
                if sel:
                    g.rrect(x - 2, y - 2, w + 4, h + 4, 10, (255, 255, 255))
                    col = ACCENT
                g.rrect(x, y, w, h, 8, col)
                lab = self._label(k)
                if k == "␣":
                    lab = "пробел"
                fnt = "b16" if len(lab) > 1 else ("r22" if not special else "b20")
                g.text(lab, x + w / 2, y + (h - g.line_h(fnt)) / 2 + 1, fnt, TEXT, align="c")
        hints(g, [("A", "Ввод"), ("B", "Стереть"), ("X", "Пробел"), ("Y", "Shift"), ("START", "Готово")])
