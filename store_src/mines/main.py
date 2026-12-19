# -*- coding: utf-8 -*-
# Сапёр для Орион OS
from orion import App as Base, W, H, rnd

LEVELS = [("Лёгкий", 9, 9, 10), ("Средний", 14, 11, 24), ("Сложный", 18, 12, 40)]
NUMCOL = {1: (60, 110, 255), 2: (40, 160, 70), 3: (230, 60, 60), 4: (120, 60, 200), 5: (180, 90, 30),
          6: (20, 160, 170), 7: (40, 40, 40), 8: (120, 120, 120)}


class App(Base):
    title = "Сапёр"
    fullscreen = True
    fps = 30

    def open(self):
        self.rec = self.load({})
        self.level = 0
        self.state = "menu"

    def restart(self):
        self.new_game()

    def new_game(self):
        name, self.cw, self.ch, self.nm = LEVELS[self.level]
        self.cs = min(36, (W - 40) // self.cw, (H - 90) // self.ch)
        self.ox = (W - self.cw * self.cs) // 2
        self.oy = 60 + (H - 70 - self.ch * self.cs) // 2
        self.mines = None
        self.open_ = [[False] * self.cw for _ in range(self.ch)]
        self.flag = [[False] * self.cw for _ in range(self.ch)]
        self.cx, self.cy = self.cw // 2, self.ch // 2
        self.t = 0.0
        self.state = "play"
        self.boom = None

    def place(self, sx, sy):
        cells = [(x, y) for y in range(self.ch) for x in range(self.cw) if abs(x - sx) > 1 or abs(y - sy) > 1]
        chosen = set(rnd.sample(cells, self.nm))
        self.mines = [[(x, y) in chosen for x in range(self.cw)] for y in range(self.ch)]

    def around(self, x, y):
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if dx or dy:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < self.cw and 0 <= ny < self.ch:
                        yield nx, ny

    def count(self, x, y):
        return sum(1 for nx, ny in self.around(x, y) if self.mines[ny][nx])

    def reveal(self, x, y):
        if self.flag[y][x] or self.open_[y][x]:
            return
        if self.mines[y][x]:
            self.boom = (x, y)
            self.state = "lost"
            self.os.sound("boom")
            return
        stack = [(x, y)]
        while stack:
            px, py = stack.pop()
            if self.open_[py][px] or self.flag[py][px]:
                continue
            self.open_[py][px] = True
            if self.count(px, py) == 0:
                for nx, ny in self.around(px, py):
                    if not self.open_[ny][nx]:
                        stack.append((nx, ny))

    def check_win(self):
        left = sum(1 for y in range(self.ch) for x in range(self.cw) if not self.open_[y][x] and not self.mines[y][x])
        if left == 0 and self.state == "play":
            self.state = "won"
            self.os.sound("win")
            key = LEVELS[self.level][0]
            best = self.rec.get(key)
            if best is None or self.t < best:
                self.rec[key] = round(self.t, 1)
                self.save(self.rec)

    def update(self, dt, inp):
        if self.state == "menu":
            if inp.nav("UP"):
                self.level = (self.level - 1) % 3
                self.os.sound("move")
            elif inp.nav("DOWN"):
                self.level = (self.level + 1) % 3
                self.os.sound("move")
            elif inp.p("A"):
                self.os.sound("select")
                self.new_game()
            return
        if self.state in ("won", "lost"):
            if inp.p("A"):
                self.state = "menu"
            return
        if self.mines is not None:
            self.t += dt
        if inp.nav("LEFT"):
            self.cx = (self.cx - 1) % self.cw
        elif inp.nav("RIGHT"):
            self.cx = (self.cx + 1) % self.cw
        elif inp.nav("UP"):
            self.cy = (self.cy - 1) % self.ch
        elif inp.nav("DOWN"):
            self.cy = (self.cy + 1) % self.ch
        elif inp.p("A"):
            x, y = self.cx, self.cy
            if self.mines is None:
                self.place(x, y)
            if self.open_[y][x]:
                n = self.count(x, y)
                f = sum(1 for nx, ny in self.around(x, y) if self.flag[ny][nx])
                if n and f == n:
                    for nx, ny in self.around(x, y):
                        self.reveal(nx, ny)
                        if self.state != "play":
                            break
            else:
                self.reveal(x, y)
            if self.state == "play":
                self.os.sound("blip")
                self.check_win()
        elif inp.p("B") or inp.p("X"):
            if not self.open_[self.cy][self.cx]:
                self.flag[self.cy][self.cx] = not self.flag[self.cy][self.cx]
                self.os.sound("move")

    def draw(self, g):
        g.vgrad(0, 0, W, H, (70, 80, 100), (30, 34, 46, 255))
        if self.state == "menu":
            g.text("САПЁР", W / 2, 50, "b48", (255, 255, 255), align="c")
            g.text("Найди все клетки без мин", W / 2, 116, "r18", (210, 215, 230), align="c")
            for i, (name, cw, ch, nm) in enumerate(LEVELS):
                y = 170 + i * 74
                sel = i == self.level
                if sel:
                    g.rrect(157, y - 3, 326, 64, 18, (255, 255, 255))
                g.rrect(160, y, 320, 58, 16, (90, 120, 255) if sel else (60, 66, 86))
                g.text(name, 184, y + 8, "b20", (255, 255, 255))
                rec = self.rec.get(name)
                sub = "%dx%d, мин: %d" % (cw, ch, nm) + ("   рекорд %.1f с" % rec if rec else "")
                g.text(sub, 184, y + 34, "r14", (220, 225, 240))
            g.text("A — начать   ·   B — флажок   ·   A на цифре — открыть вокруг", W / 2, 420, "r14", (200, 205, 220), align="c")
            return
        flags = sum(1 for y in range(self.ch) for x in range(self.cw) if self.flag[y][x])
        g.text("Мины: %d" % (self.nm - flags), 20, 18, "b20", (255, 255, 255))
        g.text("Время: %d" % int(self.t), W - 20, 18, "b20", (255, 255, 255), align="r")
        g.text(LEVELS[self.level][0], W / 2, 20, "r16", (210, 215, 230), align="c")
        cs = self.cs
        for y in range(self.ch):
            for x in range(self.cw):
                px, py = self.ox + x * cs, self.oy + y * cs
                if self.open_[y][x] or (self.state == "lost" and self.mines and self.mines[y][x]):
                    g.rect(px, py, cs - 1, cs - 1, (218, 222, 230))
                    if self.mines and self.mines[y][x]:
                        if self.boom == (x, y):
                            g.rect(px, py, cs - 1, cs - 1, (240, 80, 80))
                        g.circle(px + cs / 2, py + cs / 2, cs * 0.28, (25, 25, 30))
                    else:
                        n = self.count(x, y)
                        if n:
                            fnt = "b20" if cs >= 30 else "b16"
                            g.text(str(n), px + cs / 2, py + (cs - g.line_h(fnt)) / 2 + 1, fnt, NUMCOL[n], align="c")
                else:
                    g.rrect(px, py, cs - 1, cs - 1, 4, (150, 160, 182))
                    g.rect(px + 2, py + 2, cs - 5, 3, (255, 255, 255, 60))
                    if self.flag[y][x]:
                        g.rect(px + cs * 0.38, py + cs * 0.2, 2, cs * 0.6, (40, 40, 40))
                        g.rect(px + cs * 0.4, py + cs * 0.2, cs * 0.3, cs * 0.22, (240, 50, 50))
        if self.state == "play":
            px, py = self.ox + self.cx * cs, self.oy + self.cy * cs
            g.frame(px - 2, py - 2, cs + 3, cs + 3, (255, 220, 60), 3)
        if self.state in ("won", "lost"):
            g.rrect(150, 190, 340, 110, 20, (20, 24, 36, 235))
            t = "Победа! %.1f с" % self.t if self.state == "won" else "Бум! Мина."
            g.text(t, W / 2, 208, "b34", (120, 255, 160) if self.state == "won" else (255, 120, 120), align="c")
            g.text("A — в меню", W / 2, 258, "b16", (210, 215, 230), align="c")
