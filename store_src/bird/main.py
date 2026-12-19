# -*- coding: utf-8 -*-
# Птичка для Орион OS
import math

from orion import App as Base, W, H, rnd

GROUND = 430
GAP = 140
PIPE_W = 64


class App(Base):
    title = "Птичка"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.clouds = [[rnd.uniform(0, W), rnd.uniform(30, 200), rnd.uniform(0.6, 1.4)] for _ in range(6)]
        self.city = [(i * 46, rnd.uniform(40, 120)) for i in range(16)]
        self.restart()

    def restart(self):
        self.y = 220.0
        self.vy = 0.0
        self.pipes = []
        self.next = 0.6
        self.score = 0
        self.state = "ready"
        self.scroll = 0.0
        self.speed = 160.0
        self.t = 0.0
        self.dead_t = 0.0

    def flap(self):
        self.vy = -330
        self.os.sound("flap")

    def update(self, dt, inp):
        self.t += dt
        tap = inp.p("A") or inp.p("UP") or inp.p("B")
        if self.state == "ready":
            self.y = 220 + 8 * math.sin(self.t * 4)
            self.scroll += self.speed * dt
            if tap:
                self.state = "play"
                self.flap()
            return
        if self.state == "over":
            self.dead_t += dt
            if self.y < GROUND - 14:
                self.vy += 1300 * dt
                self.y = min(GROUND - 14, self.y + self.vy * dt)
            if tap and self.dead_t > 0.6:
                self.restart()
            return
        if tap:
            self.flap()
        self.vy = min(600, self.vy + 1100 * dt)
        self.y += self.vy * dt
        self.scroll += self.speed * dt
        self.speed = min(260, 160 + self.score * 3)
        self.next -= dt
        if self.next <= 0:
            self.next = 1.45
            gy = rnd.uniform(90, GROUND - GAP - 50)
            self.pipes.append([W + 10, gy, False])
        for p in self.pipes:
            p[0] -= self.speed * dt
            if not p[2] and p[0] + PIPE_W < 120:
                p[2] = True
                self.score += 1
                self.os.sound("score")
        self.pipes = [p for p in self.pipes if p[0] > -PIPE_W - 10]
        # collision
        bx, by, r = 130, self.y, 13
        if by + r >= GROUND or by - r < 0:
            self.die()
        for p in self.pipes:
            if p[0] - r < bx < p[0] + PIPE_W + r:
                if by - r < p[1] or by + r > p[1] + GAP:
                    self.die()

    def die(self):
        if self.state == "over":
            return
        self.state = "over"
        self.os.sound("hit")
        self.vy = -200
        if self.score > self.best:
            self.best = self.score
            self.save({"best": self.best})

    def draw(self, g):
        g.vgrad(0, 0, W, GROUND, (110, 200, 255), (200, 240, 255, 255))
        for c in self.clouds:
            x = (c[0] - self.scroll * 0.15 * c[2]) % (W + 120) - 60
            y, s = c[1], c[2]
            for dx, dy, r in ((0, 0, 22), (20, -8, 26), (42, 0, 20), (20, 6, 22)):
                g.circle(x + dx * s, y + dy * s, r * s, (255, 255, 255, 220))
        for i, (x0, hgt) in enumerate(self.city):
            x = (x0 - self.scroll * 0.35) % (W + 46) - 46
            g.rect(x, GROUND - hgt, 42, hgt, (150, 200, 220))
            for wy in range(int(GROUND - hgt + 8), GROUND - 8, 14):
                g.rect(x + 8, wy, 6, 6, (190, 230, 245))
                g.rect(x + 26, wy, 6, 6, (190, 230, 245))
        for p in self.pipes:
            x, gy = p[0], p[1]
            for (y0, y1) in ((0, gy), (gy + GAP, GROUND)):
                g.rect(x, y0, PIPE_W, y1 - y0, (90, 190, 70))
                g.rect(x + 6, y0, 8, y1 - y0, (140, 230, 110))
                g.rect(x + PIPE_W - 12, y0, 6, y1 - y0, (60, 150, 50))
            g.rrect(x - 5, gy - 24, PIPE_W + 10, 24, 4, (80, 180, 60))
            g.rrect(x - 5, gy + GAP, PIPE_W + 10, 24, 4, (80, 180, 60))
        g.rect(0, GROUND, W, H - GROUND, (222, 200, 140))
        g.rect(0, GROUND, W, 12, (110, 200, 80))
        off = int(self.scroll) % 24
        for x in range(-off, W, 24):
            g.rect(x, GROUND + 12, 12, 6, (200, 180, 120))
        # bird
        ang = max(-25, min(70, self.vy * 0.12))
        bx, by = 130, self.y
        g.circle(bx, by, 15, (255, 210, 40))
        g.circle(bx - 4, by + 4, 8, (255, 240, 170))
        wing = 4 * math.sin(self.t * 20) if self.state != "over" else 0
        g.circle(bx - 8, by + wing, 7, (255, 180, 30))
        g.circle(bx + 6, by - 5, 5.5, (255, 255, 255))
        g.circle(bx + 8, by - 5, 2.6, (20, 20, 20))
        g.rrect(bx + 10, by + 0 + ang * 0.05, 12, 7, 3, (255, 120, 40))
        for ox, oy in ((-2, 0), (2, 0), (0, -2), (0, 3)):
            g.text(str(self.score), W / 2 + ox, 30 + oy, "b48", (60, 90, 120), align="c")
        g.text(str(self.score), W / 2, 30, "b48", (255, 255, 255), align="c")
        if self.state == "ready":
            g.rrect(170, 300, 300, 76, 18, (0, 0, 0, 110))
            g.text("Нажми A — взмах", W / 2, 312, "b20", (255, 255, 255), align="c")
            g.text("Рекорд: %d" % self.best, W / 2, 344, "r16", (230, 240, 255), align="c")
        elif self.state == "over" and self.dead_t > 0.3:
            g.rrect(170, 150, 300, 150, 20, (255, 250, 235, 245))
            g.text("Конец!", W / 2, 166, "b34", (230, 110, 40), align="c")
            g.text("Очки: %d" % self.score, W / 2, 214, "b20", (90, 70, 50), align="c")
            g.text("Рекорд: %d" % self.best, W / 2, 242, "r16", (120, 100, 80), align="c")
            g.text("A — ещё раз", W / 2, 270, "b16", (90, 160, 60), align="c")
