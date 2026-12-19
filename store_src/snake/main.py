# -*- coding: utf-8 -*-
# Змейка для Орион OS
from orion import App as Base, W, H, rnd

CELL = 20
COLS, ROWS = 32, 21
TOP = 50
DIRS = {"UP": (0, -1), "DOWN": (0, 1), "LEFT": (-1, 0), "RIGHT": (1, 0)}


class App(Base):
    title = "Змейка"
    fullscreen = True
    fps = 60

    def open(self):
        self.best = self.load({"best": 0}).get("best", 0)
        self.restart()

    def restart(self):
        cx, cy = COLS // 2, ROWS // 2
        self.snake = [(cx - i, cy) for i in range(4)]
        self.dir = (1, 0)
        self.queue = []
        self.speed = 7.0
        self.acc = 0.0
        self.score = 0
        self.state = "ready"
        self.parts = []
        self.t = 0.0
        self.shake = 0.0
        self.grow = 0
        self.place_food()

    def place_food(self):
        free = set((x, y) for x in range(COLS) for y in range(ROWS)) - set(self.snake)
        self.food = rnd.choice(list(free)) if free else None
        self.food_t = 0.0

    def update(self, dt, inp):
        self.t += dt
        self.food_t += dt
        self.shake = max(0.0, self.shake - dt * 3)
        for p in self.parts:
            p[0] += p[2] * dt
            p[1] += p[3] * dt
            p[4] -= dt
        self.parts = [p for p in self.parts if p[4] > 0]
        if self.state in ("ready", "over"):
            if inp.p("A") or (self.state == "ready" and any(inp.p(k) for k in DIRS)):
                if self.state == "over":
                    self.restart()
                self.state = "play"
            if self.state != "play":
                return
        for k, d in DIRS.items():
            if inp.p(k):
                last = self.queue[-1] if self.queue else self.dir
                if (d[0] != -last[0] or d[1] != -last[1]) and d != last and len(self.queue) < 3:
                    self.queue.append(d)
        self.acc += dt * self.speed
        while self.acc >= 1.0 and self.state == "play":
            self.acc -= 1.0
            self.tick()

    def tick(self):
        if self.queue:
            self.dir = self.queue.pop(0)
        hx, hy = self.snake[0]
        nx, ny = hx + self.dir[0], hy + self.dir[1]
        body = self.snake[:-1] if self.grow == 0 else self.snake
        if nx < 0 or ny < 0 or nx >= COLS or ny >= ROWS or (nx, ny) in body:
            self.state = "over"
            self.shake = 1.0
            self.os.sound("lose")
            if self.score > self.best:
                self.best = self.score
                self.save({"best": self.best})
            return
        self.snake.insert(0, (nx, ny))
        if (nx, ny) == self.food:
            self.score += 1
            self.grow += 2
            self.speed = min(18.0, self.speed + 0.35)
            self.os.sound("score")
            fx, fy = nx * CELL + CELL / 2, TOP + ny * CELL + CELL / 2
            for i in range(14):
                self.parts.append([fx, fy, rnd.uniform(-160, 160), rnd.uniform(-160, 160), rnd.uniform(0.3, 0.6)])
            self.place_food()
        if self.grow > 0:
            self.grow -= 1
        else:
            self.snake.pop()

    def draw(self, g):
        sx = int(rnd.uniform(-6, 6) * self.shake)
        g.clear((12, 30, 20))
        # board
        g.rect(0, TOP, W, ROWS * CELL, (18, 44, 28))
        for y in range(ROWS):
            for x in range((y % 2), COLS, 2):
                g.rect(x * CELL + sx, TOP + y * CELL, CELL, CELL, (21, 50, 32))
        # food
        if self.food:
            fx, fy = self.food
            pulse = 1.0 + 0.12 * abs(((self.food_t * 2.5) % 2) - 1)
            cx, cy = fx * CELL + CELL / 2 + sx, TOP + fy * CELL + CELL / 2
            g.glow(cx, cy, 22, (255, 80, 80, 120))
            g.circle(cx, cy + 1, 8 * pulse, (235, 50, 60))
            g.circle(cx - 2, cy - 2, 2.5, (255, 200, 200))
            g.rrect(cx + 1, cy - 11, 6, 4, 2, (80, 220, 90))
        # snake
        n = len(self.snake)
        for i in range(n - 1, -1, -1):
            x, y = self.snake[i]
            t = i / float(max(1, n - 1))
            col = (int(140 - 80 * t), int(240 - 90 * t), int(120 - 50 * t))
            px, py = x * CELL + sx, TOP + y * CELL
            m = 1 if i == 0 else 2
            g.rrect(px + m, py + m, CELL - 2 * m, CELL - 2 * m, 7, col)
        hx, hy = self.snake[0]
        px, py = hx * CELL + CELL / 2 + sx, TOP + hy * CELL + CELL / 2
        dx, dy = self.dir
        for side in (-1, 1):
            ex = px + dx * 3 + (-dy) * 4 * side
            ey = py + dy * 3 + dx * 4 * side
            g.circle(ex, ey, 3.2, (255, 255, 255))
            g.circle(ex + dx, ey + dy, 1.6, (10, 20, 10))
        for p in self.parts:
            g.circle(p[0] + sx, p[1], 3 * p[4] / 0.6 + 1, (255, 200, 90))
        # HUD
        g.text("Змейка", 16, 12, "b20", (220, 255, 220))
        g.text("Очки: %d" % self.score, W / 2, 12, "b20", (255, 255, 255), align="c")
        g.text("Рекорд: %d" % self.best, W - 16, 14, "r16", (180, 230, 190), align="r")
        if self.state == "ready":
            self.panel(g, "Змейка", "Ешь яблоки и не врезайся!", "Нажми A или крестовину")
        elif self.state == "over":
            self.panel(g, "Игра окончена", "Очки: %d   Рекорд: %d" % (self.score, self.best), "A — ещё раз   START — меню")

    def panel(self, g, title, line, hint):
        g.rect(0, 0, W, H, (0, 0, 0, 120))
        g.rrect(120, 160, 400, 160, 22, (20, 40, 30, 240))
        g.text(title, W / 2, 182, "b34", (255, 255, 255), align="c")
        g.text(line, W / 2, 236, "r18", (200, 240, 210), align="c")
        g.text(hint, W / 2, 276, "b16", (120, 230, 150), align="c")
