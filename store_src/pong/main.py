# -*- coding: utf-8 -*-
# Понг для Орион OS — против компьютера
import math

from orion import App as Base, W, H, rnd

PW, PH = 12, 76
WIN = 7


class App(Base):
    title = "Понг"
    fullscreen = True
    fps = 60

    def open(self):
        self.diff = 1
        self.state = "menu"
        self.wins = self.load({"wins": 0}).get("wins", 0)

    def restart(self):
        self.start()

    def start(self):
        self.py = self.cy = H / 2 - PH / 2
        self.sp = self.sc = 0
        self.state = "play"
        self.serve(1)

    def serve(self, d):
        self.bx, self.by = W / 2, H / 2
        a = rnd.uniform(-0.5, 0.5)
        self.speed = 300.0
        self.vx, self.vy = d * math.cos(a) * self.speed, math.sin(a) * self.speed
        self.wait = 0.8
        self.trail = []

    def update(self, dt, inp):
        if self.state == "menu":
            if inp.nav("UP") or inp.nav("DOWN"):
                self.diff = (self.diff + (1 if inp.nav("DOWN") else -1)) % 3
                self.os.sound("move")
            elif inp.p("A"):
                self.os.sound("select")
                self.start()
            return
        if self.state == "over":
            if inp.p("A"):
                self.state = "menu"
            return
        sp = 360
        if inp.h("UP"):
            self.py -= sp * dt
        if inp.h("DOWN"):
            self.py += sp * dt
        self.py = max(30, min(H - PH - 6, self.py))
        # computer
        cspeed = (200, 290, 380)[self.diff]
        target = self.by - PH / 2 if self.vx > 0 else H / 2 - PH / 2
        err = (40, 18, 6)[self.diff] * math.sin(self.bx * 0.02)
        d = target + err - self.cy
        self.cy += max(-cspeed * dt, min(cspeed * dt, d))
        self.cy = max(30, min(H - PH - 6, self.cy))
        if self.wait > 0:
            self.wait -= dt
            return
        self.trail.append((self.bx, self.by))
        self.trail = self.trail[-10:]
        self.bx += self.vx * dt
        self.by += self.vy * dt
        if self.by < 36:
            self.by, self.vy = 36, abs(self.vy)
            self.os.sound("blip")
        if self.by > H - 12:
            self.by, self.vy = H - 12, -abs(self.vy)
            self.os.sound("blip")
        # paddles
        if self.vx < 0 and 24 <= self.bx - 7 <= 24 + PW + 4 and self.py - 6 <= self.by <= self.py + PH + 6:
            self.bounce(self.py, 1)
        if self.vx > 0 and W - 24 - PW - 4 <= self.bx + 7 <= W - 24 and self.cy - 6 <= self.by <= self.cy + PH + 6:
            self.bounce(self.cy, -1)
        if self.bx < -20:
            self.sc += 1
            self.os.sound("lose" if self.sc >= WIN else "hit")
            self.point(-1)
        elif self.bx > W + 20:
            self.sp += 1
            self.os.sound("score")
            self.point(1)

    def bounce(self, pyy, d):
        rel = ((self.by - pyy) / PH) * 2 - 1
        ang = rel * 1.0
        self.speed = min(720, self.speed * 1.06)
        self.vx = d * math.cos(ang) * self.speed
        self.vy = math.sin(ang) * self.speed
        self.os.sound("hit")

    def point(self, d):
        if self.sp >= WIN or self.sc >= WIN:
            self.state = "over"
            if self.sp >= WIN:
                self.wins += 1
                self.save({"wins": self.wins})
                self.os.sound("win")
            return
        self.serve(-d)

    def draw(self, g):
        g.clear((8, 20, 28))
        if self.state == "menu":
            g.text("ПОНГ", W / 2, 60, "b64", (120, 240, 255), align="c")
            g.text("Побед над компьютером: %d" % self.wins, W / 2, 150, "r18", (180, 210, 220), align="c")
            for i, n in enumerate(("Лёгкий", "Нормальный", "Сложный")):
                y = 200 + i * 62
                sel = i == self.diff
                g.rrect(200, y, 240, 50, 25, (80, 230, 255) if sel else (30, 50, 64))
                g.text(n, W / 2, y + 13, "b20", (8, 20, 28) if sel else (200, 230, 240), align="c")
            g.text("▲▼ — ракетка, до %d очков. A — старт" % WIN, W / 2, 420, "r16", (150, 190, 200), align="c")
            return
        for y in range(40, H, 24):
            g.rect(W / 2 - 2, y, 4, 12, (255, 255, 255, 50))
        g.text(str(self.sp), W / 2 - 60, 34, "b48", (80, 230, 255), align="c")
        g.text(str(self.sc), W / 2 + 60, 34, "b48", (255, 120, 200), align="c")
        g.rrect(24, self.py, PW, PH, 6, (80, 230, 255))
        g.rrect(W - 24 - PW, self.cy, PW, PH, 6, (255, 120, 200))
        for i, (x, y) in enumerate(self.trail):
            g.circle(x, y, 2 + i * 0.5, (255, 255, 255, 12 + i * 10))
        g.glow(self.bx, self.by, 26, (255, 255, 255, 70))
        g.circle(self.bx, self.by, 8, (255, 255, 255))
        if self.state == "over":
            g.rrect(160, 180, 320, 120, 20, (10, 30, 40, 240))
            t = "Ты победил!" if self.sp >= WIN else "Компьютер выиграл"
            g.text(t, W / 2, 200, "b26", (255, 255, 255), align="c")
            g.text("%d : %d" % (self.sp, self.sc), W / 2, 238, "b20", (180, 220, 230), align="c")
            g.text("A — в меню", W / 2, 270, "r16", (150, 190, 200), align="c")
