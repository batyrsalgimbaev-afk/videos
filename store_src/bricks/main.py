# -*- coding: utf-8 -*-
# Кирпичи для Орион OS
import math

from orion import App as Base, W, H, rnd

COLS, ROWS = 10, 7
BW, BH = 58, 20
BX0, BY0 = (W - COLS * (BW + 4)) // 2 + 2, 60
COLORS = [(255, 90, 110), (255, 150, 60), (255, 220, 70), (120, 230, 110), (80, 200, 255), (130, 120, 255), (220, 110, 255)]
PATTERNS = [
    lambda c, r: True,
    lambda c, r: (c + r) % 2 == 0 or r < 2,
    lambda c, r: abs(c - 4.5) + r < 8,
    lambda c, r: r % 2 == 0 or c in (0, 9),
    lambda c, r: (c // 2 + r) % 2 == 0,
]


class App(Base):
    title = "Кирпичи"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.restart()

    def restart(self):
        self.level = 0
        self.score = 0
        self.lives = 3
        self.state = "ready"
        self.build()

    def build(self):
        pat = PATTERNS[self.level % len(PATTERNS)]
        self.bricks = []
        for r in range(ROWS):
            for c in range(COLS):
                if pat(c, r):
                    hp = 2 if (r < 2 and self.level > 0) else 1
                    self.bricks.append([BX0 + c * (BW + 4), BY0 + r * (BH + 4), hp, COLORS[r]])
        self.px = W / 2
        self.pw = 90
        self.reset_ball()
        self.parts = []

    def reset_ball(self):
        self.stuck = True
        self.bx, self.by = self.px, H - 48
        self.speed = 320 + self.level * 25
        self.vx, self.vy = 0, 0

    def update(self, dt, inp):
        for p in self.parts:
            p[0] += p[2] * dt
            p[1] += p[3] * dt
            p[3] += 400 * dt
            p[4] -= dt
        self.parts = [p for p in self.parts if p[4] > 0]
        if self.state in ("ready", "over", "win"):
            if inp.p("A"):
                if self.state == "over":
                    self.restart()
                elif self.state == "win":
                    self.level += 1
                    self.build()
                self.state = "play"
            return
        sp = 420
        if inp.h("LEFT"):
            self.px -= sp * dt
        if inp.h("RIGHT"):
            self.px += sp * dt
        self.px = max(self.pw / 2 + 4, min(W - self.pw / 2 - 4, self.px))
        if self.stuck:
            self.bx, self.by = self.px, H - 48
            if inp.p("A") or inp.p("UP"):
                self.stuck = False
                a = rnd.uniform(-0.5, 0.5)
                self.vx, self.vy = math.sin(a) * self.speed, -math.cos(a) * self.speed
                self.os.sound("blip")
            return
        steps = 3
        for _ in range(steps):
            self.step(dt / steps)

    def step(self, dt):
        self.bx += self.vx * dt
        self.by += self.vy * dt
        r = 7
        if self.bx < r:
            self.bx, self.vx = r, abs(self.vx)
            self.os.sound("blip")
        if self.bx > W - r:
            self.bx, self.vx = W - r, -abs(self.vx)
            self.os.sound("blip")
        if self.by < 40 + r:
            self.by, self.vy = 40 + r, abs(self.vy)
            self.os.sound("blip")
        py = H - 40
        if self.vy > 0 and py - r <= self.by <= py + 8 and abs(self.bx - self.px) < self.pw / 2 + r:
            rel = (self.bx - self.px) / (self.pw / 2)
            ang = rel * 1.05
            self.speed = min(640, self.speed * 1.015)
            self.vx, self.vy = math.sin(ang) * self.speed, -math.cos(ang) * self.speed
            self.by = py - r
            self.os.sound("hit")
        for b in self.bricks:
            if b[2] <= 0:
                continue
            if b[0] - r < self.bx < b[0] + BW + r and b[1] - r < self.by < b[1] + BH + r:
                ox = min(self.bx - (b[0] - r), b[0] + BW + r - self.bx)
                oy = min(self.by - (b[1] - r), b[1] + BH + r - self.by)
                if ox < oy:
                    self.vx = -self.vx
                else:
                    self.vy = -self.vy
                b[2] -= 1
                self.score += 10
                if b[2] <= 0:
                    for i in range(10):
                        self.parts.append([b[0] + BW / 2, b[1] + BH / 2, rnd.uniform(-150, 150), rnd.uniform(-200, 50), rnd.uniform(0.4, 0.8), b[3]])
                    self.os.sound("score")
                else:
                    self.os.sound("hit")
                break
        self.bricks = [b for b in self.bricks if b[2] > 0]
        if not self.bricks:
            self.state = "win"
            self.score += 100 * self.lives
            self.os.sound("win")
            self.save_best()
        if self.by > H + 10:
            self.lives -= 1
            self.os.sound("lose" if self.lives <= 0 else "hit")
            if self.lives <= 0:
                self.state = "over"
                self.save_best()
            else:
                self.reset_ball()

    def save_best(self):
        if self.score > self.best:
            self.best = self.score
            self.save({"best": self.best})

    def draw(self, g):
        g.vgrad(0, 0, W, H, (30, 16, 60), (8, 6, 20, 255))
        g.rect(0, 38, W, 2, (255, 255, 255, 40))
        g.text("Очки: %d" % self.score, 14, 10, "b16", (255, 255, 255))
        g.text("Уровень %d" % (self.level + 1), W / 2, 10, "b16", (220, 200, 255), align="c")
        for i in range(self.lives):
            g.circle(W - 20 - i * 20, 20, 6, (255, 255, 255))
        for b in self.bricks:
            col = b[3] if b[2] == 1 else tuple(min(255, c + 0) for c in b[3])
            g.rrect(b[0], b[1], BW, BH, 5, col)
            g.rect(b[0] + 4, b[1] + 3, BW - 8, 3, (255, 255, 255, 80))
            if b[2] > 1:
                g.frame(b[0] + 2, b[1] + 2, BW - 4, BH - 4, (255, 255, 255, 170), 2)
        for p in self.parts:
            g.rect(p[0], p[1], 5, 5, p[5] + (int(255 * min(1, p[4] * 2)),))
        g.rrect(self.px - self.pw / 2, H - 40, self.pw, 12, 6, (240, 240, 255))
        g.glow(self.bx, self.by, 20, (200, 180, 255, 100))
        g.circle(self.bx, self.by, 7, (255, 255, 255))
        if self.state == "ready":
            self.panel(g, "Кирпичи", "◀ ▶ двигать, A — запустить мяч", "Нажми A")
        elif self.state == "win":
            self.panel(g, "Уровень пройден!", "Очки: %d" % self.score, "A — следующий")
        elif self.state == "over":
            self.panel(g, "Мячи кончились", "Очки: %d   Рекорд: %d" % (self.score, self.best), "A — заново")

    def panel(self, g, t, l, h):
        g.rrect(130, 250, 380, 130, 20, (24, 16, 50, 240))
        g.text(t, W / 2, 266, "b26", (255, 255, 255), align="c")
        g.text(l, W / 2, 308, "r16", (210, 200, 240), align="c")
        g.text(h, W / 2, 340, "b16", (180, 150, 255), align="c")
