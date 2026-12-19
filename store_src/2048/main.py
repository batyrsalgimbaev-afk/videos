# -*- coding: utf-8 -*-
# 2048 для Орион OS
from orion import App as Base, W, H, rnd

N = 4
TS = 86
GAP = 10
SIZE = N * TS + (N + 1) * GAP
OX, OY = W - SIZE - 22, (H - SIZE) // 2

COL = {2: (238, 228, 218), 4: (237, 224, 200), 8: (242, 177, 121), 16: (245, 149, 99), 32: (246, 124, 95),
       64: (246, 94, 59), 128: (237, 207, 114), 256: (237, 204, 97), 512: (237, 200, 80), 1024: (237, 197, 63),
       2048: (237, 194, 46)}


class Tile(object):
    __slots__ = ("v", "x", "y", "fx", "fy", "pop", "new", "dead")

    def __init__(self, v, x, y):
        self.v, self.x, self.y = v, x, y
        self.fx, self.fy = x, y
        self.pop = 0.0
        self.new = 1.0
        self.dead = False


class App(Base):
    title = "2048"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.restart()

    def restart(self):
        self.tiles = []
        self.score = 0
        self.anim = 0.0
        self.won = False
        self.state = "play"
        self.keep = False
        self.add()
        self.add()

    def grid(self):
        g = [[None] * N for _ in range(N)]
        for t in self.tiles:
            if not t.dead:
                g[t.y][t.x] = t
        return g

    def add(self):
        g = self.grid()
        free = [(x, y) for y in range(N) for x in range(N) if g[y][x] is None]
        if free:
            x, y = rnd.choice(free)
            self.tiles.append(Tile(4 if rnd.random() < 0.1 else 2, x, y))

    def move(self, dx, dy):
        self.tiles = [t for t in self.tiles if not t.dead]
        for t in self.tiles:
            t.fx, t.fy = t.x, t.y
        g = self.grid()
        moved = False
        gained = 0
        rng = range(N)
        xs = list(rng)[::-1] if dx > 0 else list(rng)
        ys = list(rng)[::-1] if dy > 0 else list(rng)
        merged = set()
        for y in ys:
            for x in xs:
                t = g[y][x]
                if t is None:
                    continue
                cx, cy = x, y
                while True:
                    nx, ny = cx + dx, cy + dy
                    if not (0 <= nx < N and 0 <= ny < N):
                        break
                    o = g[ny][nx]
                    if o is None:
                        g[cy][cx] = None
                        g[ny][nx] = t
                        cx, cy = nx, ny
                        continue
                    if o.v == t.v and id(o) not in merged and id(t) not in merged:
                        g[cy][cx] = None
                        t.dead = True
                        t.x, t.y = nx, ny
                        o.v *= 2
                        o.pop = 1.0
                        merged.add(id(o))
                        gained += o.v
                        moved = True
                        if o.v == 2048 and not self.won:
                            self.won = True
                    break
                if not t.dead and (cx, cy) != (t.x, t.y):
                    t.x, t.y = cx, cy
                    moved = True
        if moved:
            self.score += gained
            self.anim = 1.0
            self.add()
            self.os.sound("score" if gained else "move")
            if self.score > self.best:
                self.best = self.score
                self.save({"best": self.best})
            if self.won and not self.keep:
                self.state = "won"
                self.os.sound("win")
            elif not self.can_move():
                self.state = "over"
                self.os.sound("lose")

    def can_move(self):
        g = self.grid()
        for y in range(N):
            for x in range(N):
                t = g[y][x]
                if t is None:
                    return True
                for dx, dy in ((1, 0), (0, 1)):
                    nx, ny = x + dx, y + dy
                    if nx < N and ny < N and g[ny][nx] is not None and g[ny][nx].v == t.v:
                        return True
        return False

    def update(self, dt, inp):
        self.anim = max(0.0, self.anim - dt * 9)
        for t in self.tiles:
            t.pop = max(0.0, t.pop - dt * 6)
            t.new = max(0.0, t.new - dt * 6)
        if self.state == "over":
            if inp.p("A"):
                self.restart()
            return
        if self.state == "won":
            if inp.p("A"):
                self.state = "play"
                self.keep = True
            return
        if self.anim > 0.3:
            return
        for k, d in (("LEFT", (-1, 0)), ("RIGHT", (1, 0)), ("UP", (0, -1)), ("DOWN", (0, 1))):
            if inp.p(k):
                self.move(*d)
                break

    def pos(self, x, y):
        return OX + GAP + x * (TS + GAP), OY + GAP + y * (TS + GAP)

    def draw(self, g):
        g.clear((250, 246, 238))
        g.text("2048", 24, 40, "b48", (119, 110, 101))
        for i, (lab, val) in enumerate((("ОЧКИ", self.score), ("РЕКОРД", self.best))):
            y = 120 + i * 82
            g.rrect(24, y, 170, 68, 10, (187, 173, 160))
            g.text(lab, 109, y + 8, "b14", (238, 228, 218), align="c")
            g.text(str(val), 109, y + 28, "b26", (255, 255, 255), align="c")
        g.text("Соединяй одинаковые", 24, 300, "r14", (119, 110, 101))
        g.text("плитки до 2048!", 24, 320, "r14", (119, 110, 101))
        g.text("Крестовина — двигать", 24, 360, "r14", (150, 140, 130))
        g.text("START — меню", 24, 380, "r14", (150, 140, 130))
        g.rrect(OX, OY, SIZE, SIZE, 12, (187, 173, 160))
        for y in range(N):
            for x in range(N):
                px, py = self.pos(x, y)
                g.rrect(px, py, TS, TS, 8, (205, 193, 180))
        k = 1.0 - self.anim
        k = k * k * (3 - 2 * k)
        for t in sorted(self.tiles, key=lambda t: (not t.dead, t.v)):
            ax, ay = self.pos(t.fx, t.fy)
            bx, by = self.pos(t.x, t.y)
            px, py = ax + (bx - ax) * k, ay + (by - ay) * k
            if t.dead and self.anim <= 0:
                continue
            s = 1.0 + 0.12 * t.pop - 0.5 * t.new
            sz = TS * s
            px += (TS - sz) / 2
            py += (TS - sz) / 2
            col = COL.get(t.v, (60, 58, 50))
            g.rrect(px, py, sz, sz, 8, col)
            fnt = "b34" if t.v < 100 else ("b26" if t.v < 1000 else "b20")
            tc = (119, 110, 101) if t.v <= 4 else (255, 255, 255)
            g.text(str(t.v), px + sz / 2, py + sz / 2 - g.line_h(fnt) / 2 + 2, fnt, tc, align="c")
        if self.state in ("over", "won"):
            g.rrect(OX, OY, SIZE, SIZE, 12, (250, 246, 238, 190))
            t = "Победа! 2048!" if self.state == "won" else "Ходов нет"
            g.text(t, OX + SIZE / 2, OY + SIZE / 2 - 40, "b34", (119, 110, 101), align="c")
            g.text("A — " + ("играть дальше" if self.state == "won" else "заново"), OX + SIZE / 2, OY + SIZE / 2 + 10,
                   "b20", (143, 122, 102), align="c")
