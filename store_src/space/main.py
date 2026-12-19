# -*- coding: utf-8 -*-
# Космос — стрелялка для Орион OS
import math

from orion import App as Base, W, H, rnd


class App(Base):
    title = "Космос"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.stars = [[rnd.uniform(0, W), rnd.uniform(0, H), rnd.choice((30, 60, 120))] for _ in range(70)]
        self.restart()

    def restart(self):
        self.x, self.y = W / 2, H - 70
        self.lives = 3
        self.score = 0
        self.wave = 0
        self.bullets = []
        self.ebullets = []
        self.enemies = []
        self.rocks = []
        self.parts = []
        self.powers = []
        self.cool = 0.0
        self.inv = 0.0
        self.double = 0.0
        self.state = "ready"
        self.t = 0.0
        self.rock_t = 2.0
        self.banner = 0.0

    def next_wave(self):
        self.wave += 1
        self.banner = 1.6
        rows = min(4, 1 + self.wave // 2)
        cols = min(8, 4 + self.wave)
        for r in range(rows):
            for c in range(cols):
                tx = W / 2 + (c - (cols - 1) / 2.0) * 62
                ty = 70 + r * 46
                self.enemies.append({"x": tx, "y": -40 - r * 40, "tx": tx, "ty": ty, "hp": 1 + (r == 0 and self.wave > 2),
                                     "kind": r % 3, "ph": rnd.uniform(0, 6.28)})

    def boom(self, x, y, col, n=18):
        for i in range(n):
            a = rnd.uniform(0, 6.28)
            s = rnd.uniform(40, 220)
            self.parts.append([x, y, math.cos(a) * s, math.sin(a) * s, rnd.uniform(0.3, 0.8), col])

    def hit_player(self):
        if self.inv > 0:
            return
        self.lives -= 1
        self.inv = 2.0
        self.boom(self.x, self.y, (255, 200, 80), 30)
        self.os.sound("boom")
        if self.lives <= 0:
            self.state = "over"
            if self.score > self.best:
                self.best = self.score
                self.save({"best": self.best})

    def update(self, dt, inp):
        self.t += dt
        for s in self.stars:
            s[1] += s[2] * dt
            if s[1] > H:
                s[1] -= H
                s[0] = rnd.uniform(0, W)
        for p in self.parts:
            p[0] += p[2] * dt
            p[1] += p[3] * dt
            p[4] -= dt
        self.parts = [p for p in self.parts if p[4] > 0]
        if self.state != "play":
            if inp.p("A"):
                if self.state == "over":
                    self.restart()
                self.state = "play"
                self.next_wave()
            return
        sp = 300
        if inp.h("LEFT"):
            self.x -= sp * dt
        if inp.h("RIGHT"):
            self.x += sp * dt
        if inp.h("UP"):
            self.y -= sp * dt
        if inp.h("DOWN"):
            self.y += sp * dt
        self.x = max(20, min(W - 20, self.x))
        self.y = max(H / 2, min(H - 30, self.y))
        self.cool -= dt
        self.inv = max(0.0, self.inv - dt)
        self.double = max(0.0, self.double - dt)
        self.banner = max(0.0, self.banner - dt)
        if (inp.h("A") or inp.h("B")) and self.cool <= 0:
            self.cool = 0.16
            if self.double > 0:
                self.bullets += [[self.x - 10, self.y - 10], [self.x + 10, self.y - 10]]
            else:
                self.bullets.append([self.x, self.y - 16])
            self.os.sound("shoot")
        for b in self.bullets:
            b[1] -= 560 * dt
        self.bullets = [b for b in self.bullets if b[1] > -10]
        for b in self.ebullets:
            b[0] += b[2] * dt
            b[1] += b[3] * dt
        self.ebullets = [b for b in self.ebullets if -10 < b[1] < H + 10]
        # enemies
        for e in self.enemies:
            e["ph"] += dt
            e["ty2"] = e["ty"] + math.sin(e["ph"] * 1.5) * 10
            e["x"] += (e["tx"] + math.sin(self.t * 0.8 + e["ty"]) * 40 - e["x"]) * min(1, dt * 3)
            e["y"] += (e["ty2"] - e["y"]) * min(1, dt * 2)
            if rnd.random() < dt * (0.12 + self.wave * 0.03):
                dx, dy = self.x - e["x"], self.y - e["y"]
                ln = max(1, math.hypot(dx, dy))
                self.ebullets.append([e["x"], e["y"] + 12, dx / ln * 170, dy / ln * 170])
        # rocks
        self.rock_t -= dt
        if self.rock_t <= 0:
            self.rock_t = rnd.uniform(1.5, 3.5) / (1 + self.wave * 0.1)
            self.rocks.append([rnd.uniform(20, W - 20), -30, rnd.uniform(-40, 40), rnd.uniform(80, 150), rnd.uniform(14, 26), 0.0])
        for r in self.rocks:
            r[0] += r[2] * dt
            r[1] += r[3] * dt
            r[5] += dt
        self.rocks = [r for r in self.rocks if r[1] < H + 40]
        for p in self.powers:
            p[1] += 90 * dt
        self.powers = [p for p in self.powers if p[1] < H + 20]
        # collisions: bullets
        for b in self.bullets[:]:
            hit = False
            for e in self.enemies:
                if abs(b[0] - e["x"]) < 20 and abs(b[1] - e["y"]) < 16:
                    e["hp"] -= 1
                    hit = True
                    if e["hp"] <= 0:
                        e["dead"] = True
                        self.score += 10 * (3 - e["kind"])
                        self.boom(e["x"], e["y"], (120, 255, 200) if e["kind"] == 0 else (255, 120, 220))
                        self.os.sound("boom")
                        if rnd.random() < 0.08:
                            self.powers.append([e["x"], e["y"]])
                    break
            if not hit:
                for r in self.rocks:
                    if math.hypot(b[0] - r[0], b[1] - r[1]) < r[4]:
                        r[4] -= 6
                        hit = True
                        if r[4] < 10:
                            self.boom(r[0], r[1], (180, 160, 140), 8)
                            r[1] = H + 100
                            self.score += 5
                        self.os.sound("hit")
                        break
            if hit and b in self.bullets:
                self.bullets.remove(b)
        self.enemies = [e for e in self.enemies if not e.get("dead")]
        # player collisions
        for b in self.ebullets:
            if abs(b[0] - self.x) < 12 and abs(b[1] - self.y) < 14:
                b[1] = H + 50
                self.hit_player()
        for r in self.rocks:
            if math.hypot(r[0] - self.x, r[1] - self.y) < r[4] + 10:
                r[1] = H + 100
                self.hit_player()
        for p in self.powers:
            if abs(p[0] - self.x) < 22 and abs(p[1] - self.y) < 22:
                p[1] = H + 50
                self.double = 10.0
                self.os.sound("win")
        if not self.enemies and self.state == "play":
            self.next_wave()

    def ship(self, g, x, y, alpha=255):
        g.glow(x, y + 18, 18, (255, 140, 40, int(160 * alpha / 255)))
        g.circle(x, y + 14 + 2 * math.sin(self.t * 30), 6, (255, 170, 60, alpha))
        g.line(x, y - 18, x - 16, y + 12, (220, 230, 255, alpha), 4)
        g.line(x, y - 18, x + 16, y + 12, (220, 230, 255, alpha), 4)
        g.rrect(x - 6, y - 10, 12, 24, 5, (230, 236, 255, alpha))
        g.circle(x, y - 2, 4, (80, 200, 255, alpha))

    def draw(self, g):
        g.clear((6, 4, 20))
        for s in self.stars:
            b = 90 + s[2]
            g.rect(s[0], s[1], 2 if s[2] > 60 else 1, 2 if s[2] > 100 else 1, (b, b, min(255, b + 40)))
        for r in self.rocks:
            g.circle(r[0], r[1], r[4], (120, 100, 90))
            g.circle(r[0] - r[4] * 0.3, r[1] - r[4] * 0.3, r[4] * 0.35, (150, 130, 120))
        for e in self.enemies:
            x, y = e["x"], e["y"]
            col = [(90, 255, 190), (255, 110, 210), (255, 210, 80)][e["kind"]]
            g.rrect(x - 18, y - 10, 36, 20, 10, col)
            g.circle(x - 7, y - 1, 4, (20, 10, 40))
            g.circle(x + 7, y - 1, 4, (20, 10, 40))
            wob = 4 * math.sin(self.t * 8 + e["ph"])
            g.rect(x - 18, y + 8, 6, 8 + wob, col)
            g.rect(x + 12, y + 8, 6, 8 - wob, col)
        for p in self.powers:
            g.glow(p[0], p[1], 20, (255, 255, 120, 160))
            g.circle(p[0], p[1], 9, (255, 240, 80))
            g.text("2", p[0], p[1] - 9, "b14", (80, 50, 0), align="c")
        for b in self.bullets:
            g.rrect(b[0] - 2, b[1] - 8, 4, 14, 2, (140, 240, 255))
        for b in self.ebullets:
            g.circle(b[0], b[1], 4, (255, 90, 90))
        for p in self.parts:
            g.circle(p[0], p[1], 2 + p[4] * 3, p[5] + (int(255 * min(1, p[4] * 2)),))
        if self.state == "play" or self.state == "ready":
            if self.inv <= 0 or int(self.t * 12) % 2 == 0:
                self.ship(g, self.x, self.y)
        g.text("Очки: %d" % self.score, 14, 10, "b16", (255, 255, 255))
        g.text("Волна %d" % max(1, self.wave), W / 2, 10, "b16", (200, 200, 255), align="c")
        for i in range(max(0, self.lives)):
            g.text("♥", W - 20 - i * 22, 6, "b20", (255, 90, 110), align="c")
        if self.double > 0:
            g.text("x2  %d" % int(self.double), W - 16, 34, "r14", (255, 240, 120), align="r")
        if self.banner > 0 and self.state == "play":
            g.text("Волна %d" % self.wave, W / 2, 200, "b48", (255, 255, 255), align="c", alpha=int(255 * min(1, self.banner)))
        if self.state == "ready":
            g.text("КОСМОС", W / 2, 140, "b64", (200, 210, 255), align="c")
            g.text("A — огонь, крестовина — полёт", W / 2, 236, "r18", (200, 200, 230), align="c")
            g.text("Рекорд: %d   ·   Нажми A" % self.best, W / 2, 270, "b16", (140, 220, 255), align="c")
        elif self.state == "over":
            g.rrect(150, 160, 340, 140, 20, (20, 14, 50, 240))
            g.text("Корабль потерян", W / 2, 178, "b26", (255, 255, 255), align="c")
            g.text("Очки: %d   Рекорд: %d" % (self.score, self.best), W / 2, 222, "r18", (200, 200, 240), align="c")
            g.text("A — ещё раз", W / 2, 258, "b16", (140, 220, 255), align="c")
