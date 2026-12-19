# -*- coding: utf-8 -*-
# Крестики-нолики для Орион OS
from orion import App as Base, W, H, rnd

LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
MODES = ["С компьютером (легко)", "С компьютером (сложно)", "Вдвоём"]


def winner(b):
    for a, c, d in LINES:
        if b[a] and b[a] == b[c] == b[d]:
            return b[a], (a, c, d)
    if all(b):
        return "draw", None
    return None, None


def minimax(b, me, turn):
    w, _ = winner(b)
    if w == me:
        return 10, None
    if w == "draw":
        return 0, None
    if w:
        return -10, None
    best = None
    other = "O" if turn == "X" else "X"
    for i in range(9):
        if not b[i]:
            b[i] = turn
            s, _ = minimax(b, me, other)
            b[i] = None
            s = s - 1 if s > 0 else s + 1 if s < 0 else 0
            if best is None or (turn == me and s > best[0]) or (turn != me and s < best[0]):
                best = (s, i)
    return best


class App(Base):
    title = "Крестики-нолики"
    fullscreen = True
    fps = 30

    def open(self):
        self.mode = 0
        self.state = "menu"
        self.stats = self.load({"w": 0, "l": 0, "d": 0})

    def restart(self):
        self.start()

    def start(self):
        self.b = [None] * 9
        self.turn = "X"
        self.cur = 4
        self.state = "play"
        self.line = None
        self.res = None
        self.think = 0.0

    def put(self, i):
        if self.b[i]:
            return False
        self.b[i] = self.turn
        self.os.sound("blip")
        w, line = winner(self.b)
        if w:
            self.state = "end"
            self.res = w
            self.line = line
            if self.mode < 2:
                k = "d" if w == "draw" else ("w" if w == "X" else "l")
                self.stats[k] += 1
                self.save(self.stats)
            self.os.sound("win" if w == "X" or (self.mode == 2 and w != "draw") else ("drop" if w == "draw" else "lose"))
        else:
            self.turn = "O" if self.turn == "X" else "X"
        return True

    def update(self, dt, inp):
        if self.state == "menu":
            if inp.nav("UP"):
                self.mode = (self.mode - 1) % 3
                self.os.sound("move")
            elif inp.nav("DOWN"):
                self.mode = (self.mode + 1) % 3
                self.os.sound("move")
            elif inp.p("A"):
                self.os.sound("select")
                self.start()
            return
        if self.state == "end":
            if inp.p("A"):
                self.start()
            elif inp.p("B"):
                self.state = "menu"
            return
        if self.mode < 2 and self.turn == "O":
            self.think += dt
            if self.think > 0.45:
                self.think = 0.0
                free = [i for i in range(9) if not self.b[i]]
                if self.mode == 0 and rnd.random() < 0.6:
                    i = rnd.choice(free)
                else:
                    s, i = minimax(list(self.b), "O", "O")
                self.put(i)
            return
        r, c = divmod(self.cur, 3)
        if inp.nav("LEFT"):
            c = (c - 1) % 3
        elif inp.nav("RIGHT"):
            c = (c + 1) % 3
        elif inp.nav("UP"):
            r = (r - 1) % 3
        elif inp.nav("DOWN"):
            r = (r + 1) % 3
        elif inp.p("A"):
            if not self.put(self.cur):
                self.os.sound("error")
        self.cur = r * 3 + c

    def draw(self, g):
        g.vgrad(0, 0, W, H, (20, 110, 120), (10, 40, 60, 255))
        if self.state == "menu":
            g.text("Крестики-нолики", W / 2, 50, "b34", (255, 255, 255), align="c")
            st = self.stats
            g.text("Против компьютера: побед %d · ничьих %d · поражений %d" % (st["w"], st["d"], st["l"]),
                   W / 2, 110, "r14", (200, 240, 240), align="c")
            for i, m in enumerate(MODES):
                y = 170 + i * 70
                sel = i == self.mode
                if sel:
                    g.rrect(127, y - 3, 386, 60, 20, (255, 255, 255))
                g.rrect(130, y, 380, 54, 18, (255, 220, 110) if sel else (20, 70, 80))
                g.text(m, W / 2, y + 15, "b20", (20, 50, 60) if sel else (220, 245, 245), align="c")
            g.text("A — играть", W / 2, 420, "r16", (200, 240, 240), align="c")
            return
        S = 120
        ox, oy = (W - 3 * S) // 2, 70
        g.rrect(ox - 12, oy - 12, 3 * S + 24, 3 * S + 24, 24, (0, 0, 0, 50))
        for i in range(1, 3):
            g.rrect(ox + i * S - 3, oy, 6, 3 * S, 3, (255, 255, 255, 140))
            g.rrect(ox, oy + i * S - 3, 3 * S, 6, 3, (255, 255, 255, 140))
        for i in range(9):
            r, c = divmod(i, 3)
            cx, cy = ox + c * S + S / 2, oy + r * S + S / 2
            if self.state == "play" and i == self.cur and (self.mode == 2 or self.turn == "X"):
                g.rrect(cx - S / 2 + 8, cy - S / 2 + 8, S - 16, S - 16, 16, (255, 255, 255, 50))
            v = self.b[i]
            if v == "X":
                g.line(cx - 32, cy - 32, cx + 32, cy + 32, (255, 255, 255), 12)
                g.line(cx + 32, cy - 32, cx - 32, cy + 32, (255, 255, 255), 12)
            elif v == "O":
                g.circle(cx, cy, 36, (255, 220, 110))
                g.circle(cx, cy, 24, (20, 90, 100))
        if self.line:
            a, _, d = self.line
            ra, ca = divmod(a, 3)
            rd, cd = divmod(d, 3)
            g.line(ox + ca * S + S / 2, oy + ra * S + S / 2, ox + cd * S + S / 2, oy + rd * S + S / 2, (255, 90, 90), 8)
        if self.state == "play":
            who = "Ходит: " + ("✗ крестик" if self.turn == "X" else "○ нолик")
            if self.mode < 2 and self.turn == "O":
                who = "Компьютер думает…"
            g.text(who, W / 2, 20, "b20", (255, 255, 255), align="c")
        else:
            res = {"X": "Крестики победили!", "O": "Нолики победили!", "draw": "Ничья!"}[self.res]
            if self.mode < 2:
                res = {"X": "Ты победил!", "O": "Компьютер победил", "draw": "Ничья!"}[self.res]
            g.text(res, W / 2, 16, "b26", (255, 255, 255), align="c")
            g.text("A — ещё раз   B — меню", W / 2, 448, "b16", (220, 245, 245), align="c")
