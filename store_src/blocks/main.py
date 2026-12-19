# -*- coding: utf-8 -*-
# Блоки — падающие фигуры для Орион OS
from orion import App as Base, W, H, rnd

BW, BH = 10, 20
C = 21
BX, BY = (W - BW * C) // 2, 38

SHAPES = {
    "I": [(0, 1), (1, 1), (2, 1), (3, 1)],
    "O": [(1, 0), (2, 0), (1, 1), (2, 1)],
    "T": [(1, 0), (0, 1), (1, 1), (2, 1)],
    "S": [(1, 0), (2, 0), (0, 1), (1, 1)],
    "Z": [(0, 0), (1, 0), (1, 1), (2, 1)],
    "J": [(0, 0), (0, 1), (1, 1), (2, 1)],
    "L": [(2, 0), (0, 1), (1, 1), (2, 1)],
}
COLORS = {"I": (80, 210, 255), "O": (255, 214, 64), "T": (180, 100, 255), "S": (90, 220, 120),
          "Z": (255, 90, 100), "J": (80, 120, 255), "L": (255, 150, 50)}
KICKS = [(0, 0), (-1, 0), (1, 0), (0, -1), (-2, 0), (2, 0), (-1, -1), (1, -1)]
LINE_PTS = [0, 100, 300, 500, 800]


def rotate(cells, kind, times):
    if kind == "O":
        return list(cells)
    size = 4 if kind == "I" else 3
    out = list(cells)
    for _ in range(times % 4):
        out = [(size - 1 - y, x) for (x, y) in out]
    return out


class App(Base):
    title = "Блоки"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.restart()

    def restart(self):
        self.board = [[None] * BW for _ in range(BH)]
        self.bag = []
        self.next = [self.draw_bag() for _ in range(3)]
        self.hold = None
        self.can_hold = True
        self.score = 0
        self.lines = 0
        self.level = 1
        self.state = "ready"
        self.clearing = []
        self.clear_t = 0.0
        self.spawn()

    def draw_bag(self):
        if not self.bag:
            self.bag = list(SHAPES.keys())
            rnd.shuffle(self.bag)
        return self.bag.pop()

    def spawn(self, kind=None):
        if kind is None:
            kind = self.next.pop(0)
            self.next.append(self.draw_bag())
        self.kind = kind
        self.rot = 0
        self.px, self.py = 3, -1 if kind != "I" else -1
        self.fall = 0.0
        self.lock = 0.0
        if not self.fits(self.cells(), self.px, self.py):
            self.py = -2
            if not self.fits(self.cells(), self.px, self.py):
                self.game_over()

    def cells(self, rot=None):
        return rotate(SHAPES[self.kind], self.kind, self.rot if rot is None else rot)

    def fits(self, cells, px, py):
        for x, y in cells:
            X, Y = px + x, py + y
            if X < 0 or X >= BW or Y >= BH:
                return False
            if Y >= 0 and self.board[Y][X] is not None:
                return False
        return True

    def game_over(self):
        self.state = "over"
        self.os.sound("lose")
        if self.score > self.best:
            self.best = self.score
            self.save({"best": self.best})

    def interval(self):
        return max(0.05, 0.8 - (self.level - 1) * 0.07)

    def lock_piece(self):
        for x, y in self.cells():
            X, Y = self.px + x, self.py + y
            if Y < 0:
                self.game_over()
                return
            self.board[Y][X] = self.kind
        full = [y for y in range(BH) if all(self.board[y][x] is not None for x in range(BW))]
        if full:
            self.clearing = full
            self.clear_t = 0.25
            self.os.sound("score" if len(full) < 4 else "win")
        else:
            self.os.sound("drop")
            self.spawn()
        self.can_hold = True

    def finish_clear(self):
        n = len(self.clearing)
        for y in sorted(self.clearing):
            del self.board[y]
            self.board.insert(0, [None] * BW)
        self.lines += n
        self.score += LINE_PTS[n] * self.level
        self.level = 1 + self.lines // 10
        self.clearing = []
        self.spawn()

    def try_move(self, dx, dy):
        if self.fits(self.cells(), self.px + dx, self.py + dy):
            self.px += dx
            self.py += dy
            if dy == 0:
                self.lock = 0.0
            return True
        return False

    def try_rot(self, d):
        nr = (self.rot + d) % 4
        cells = self.cells(nr)
        for kx, ky in KICKS:
            if self.fits(cells, self.px + kx, self.py + ky):
                self.rot = nr
                self.px += kx
                self.py += ky
                self.lock = 0.0
                self.os.sound("blip")
                return

    def ghost_y(self):
        y = self.py
        while self.fits(self.cells(), self.px, y + 1):
            y += 1
        return y

    def update(self, dt, inp):
        if self.state in ("ready", "over"):
            if inp.p("A"):
                if self.state == "over":
                    self.restart()
                self.state = "play"
            return
        if self.clearing:
            self.clear_t -= dt
            if self.clear_t <= 0:
                self.finish_clear()
            return
        if inp.nav("LEFT"):
            self.try_move(-1, 0)
        if inp.nav("RIGHT"):
            self.try_move(1, 0)
        if inp.p("A") or inp.p("X"):
            self.try_rot(1)
        if inp.p("B") or inp.p("Y"):
            self.try_rot(-1)
        if (inp.p("L1") or inp.p("R1")) and self.can_hold:
            k = self.kind
            if self.hold:
                self.spawn(self.hold)
            else:
                self.spawn()
            self.hold = k
            self.can_hold = False
            return
        if inp.p("UP"):
            d = self.ghost_y() - self.py
            self.py += d
            self.score += 2 * d
            self.lock_piece()
            return
        speed = self.interval()
        if inp.h("DOWN"):
            speed = min(speed, 0.04)
        self.fall += dt
        if self.fall >= speed:
            self.fall = 0.0
            if self.try_move(0, 1):
                if inp.h("DOWN"):
                    self.score += 1
        if not self.fits(self.cells(), self.px, self.py + 1):
            self.lock += dt
            if self.lock > 0.5:
                self.lock_piece()

    def cell(self, g, x, y, col, alpha=255, size=C):
        g.rrect(x + 1, y + 1, size - 2, size - 2, 4, col + (alpha,))
        if alpha == 255:
            g.rect(x + 4, y + 3, size - 8, 3, (255, 255, 255, 70))

    def mini(self, g, kind, x, y, s=14):
        cells = SHAPES[kind]
        minx = min(c[0] for c in cells)
        maxx = max(c[0] for c in cells)
        miny = min(c[1] for c in cells)
        maxy = max(c[1] for c in cells)
        ox = x - (maxx - minx + 1) * s / 2.0
        oy = y - (maxy - miny + 1) * s / 2.0
        for cx, cy in cells:
            self.cell(g, ox + (cx - minx) * s, oy + (cy - miny) * s, COLORS[kind], 255, s)

    def draw(self, g):
        g.vgrad(0, 0, W, H, (16, 18, 46), (6, 6, 20, 255))
        g.rrect(BX - 6, BY - 6, BW * C + 12, BH * C + 12, 10, (40, 44, 90))
        g.rect(BX, BY, BW * C, BH * C, (10, 12, 30))
        for x in range(1, BW):
            g.rect(BX + x * C, BY, 1, BH * C, (255, 255, 255, 10))
        for y in range(1, BH):
            g.rect(BX, BY + y * C, BW * C, 1, (255, 255, 255, 10))
        flash = int(255 * (self.clear_t / 0.25)) if self.clearing else 0
        for y in range(BH):
            for x in range(BW):
                k = self.board[y][x]
                if k:
                    if y in self.clearing:
                        g.rect(BX + x * C, BY + y * C, C, C, (255, 255, 255, flash))
                    else:
                        self.cell(g, BX + x * C, BY + y * C, COLORS[k])
        if self.state == "play" and not self.clearing:
            gy = self.ghost_y()
            for x, y in self.cells():
                if gy + y >= 0:
                    self.cell(g, BX + (self.px + x) * C, BY + (gy + y) * C, COLORS[self.kind], 60)
            for x, y in self.cells():
                if self.py + y >= 0:
                    self.cell(g, BX + (self.px + x) * C, BY + (self.py + y) * C, COLORS[self.kind])
        # left panel
        lx = 30
        g.text("БЛОКИ", lx, 40, "b26", (255, 255, 255))
        for i, (lab, val) in enumerate((("Очки", self.score), ("Уровень", self.level), ("Линии", self.lines), ("Рекорд", self.best))):
            y = 96 + i * 62
            g.text(lab, lx, y, "r14", (150, 160, 210))
            g.text(str(val), lx, y + 18, "b26", (255, 255, 255))
        g.text("Запас (L1)", lx, 352, "r14", (150, 160, 210))
        g.rrect(lx, 372, 120, 64, 10, (30, 34, 70))
        if self.hold:
            self.mini(g, self.hold, lx + 60, 404)
        # right panel
        rx = BX + BW * C + 30
        g.text("Дальше", rx, 40, "r14", (150, 160, 210))
        for i, k in enumerate(self.next):
            g.rrect(rx, 62 + i * 74, 120, 64, 10, (30, 34, 70))
            self.mini(g, k, rx + 60, 94 + i * 74, 16 if i == 0 else 13)
        g.text("◀ ▶ двигать", rx, 300, "r14", (130, 140, 190))
        g.text("A / B повернуть", rx, 322, "r14", (130, 140, 190))
        g.text("▼ быстрее", rx, 344, "r14", (130, 140, 190))
        g.text("▲ уронить", rx, 366, "r14", (130, 140, 190))
        g.text("START пауза", rx, 388, "r14", (130, 140, 190))
        if self.state == "ready":
            self.panel(g, "Блоки", "Собирай полные линии", "Нажми A")
        elif self.state == "over":
            self.panel(g, "Конец игры", "Очки: %d   Рекорд: %d" % (self.score, self.best), "A — ещё раз")

    def panel(self, g, t, l, h):
        g.rect(0, 0, W, H, (0, 0, 0, 130))
        g.rrect(140, 170, 360, 150, 20, (26, 28, 64, 245))
        g.text(t, W / 2, 190, "b34", (255, 255, 255), align="c")
        g.text(l, W / 2, 242, "r18", (200, 205, 255), align="c")
        g.text(h, W / 2, 280, "b16", (120, 200, 255), align="c")
