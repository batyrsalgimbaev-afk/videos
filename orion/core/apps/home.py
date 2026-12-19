# -*- coding: utf-8 -*-
"""Home screen: clock, the 'Ask Orion' widget and the app grid."""
import math

import system
import ui
from orion import App, W, H

BUILTIN = [
    ("market", "Маркет", "market", "market", "Market"),
    ("ai", "Орион ИИ", "ai", "ai", "AIApp"),
    ("python", "Python", "python", "pyrun", "PyRun"),
    ("notes", "Заметки", "notes", "notes", "Notes"),
    ("calc", "Калькулятор", "calc", "calc", "Calc"),
    ("settings", "Настройки", "settings", "settings", "Settings"),
    ("retro", "Ретро-игры", "retro", None, None),
]

COLS, ROWS = 5, 2
PER_PAGE = COLS * ROWS
GRID_Y = 156
CELL_W, CELL_H = 120, 132


class Home(App):
    title = "Домой"
    fps = 30

    def open(self):
        self.page = 0
        self.sel = 0          # index within all items
        self.focus = "grid"   # or "widget"
        self.page_x = 0.0
        self.hl_x = self.hl_y = None
        self.t = 0.0
        self.scales = {}
        self.refresh()

    def resume(self):
        self.refresh()

    def refresh(self):
        items = []
        for bid, name, icon, mod, cls in BUILTIN:
            items.append({"kind": "builtin", "id": bid, "name": name, "icon": self.os.icon(icon), "mod": mod, "cls": cls})
        for meta in self.os.installed_apps():
            import os as _os
            ip = _os.path.join(meta["dir"], "icon.oimg")
            items.append({"kind": "game", "id": meta["id"], "name": meta.get("name", meta["id"]),
                          "icon": self.os.icon(ip if _os.path.exists(ip) else "settings"), "meta": meta})
        self.items = items
        if self.sel >= len(items):
            self.sel = len(items) - 1
        self.pages = max(1, (len(items) + PER_PAGE - 1) // PER_PAGE)

    # ------------------------------------------------------------ actions
    def launch(self, it):
        self.os.sound("select")
        if it["kind"] == "game":
            self.os.launch_installed(it["meta"])
            return
        if it["id"] == "retro":
            self.os.confirm("Ретро-игры", "Открыть EmulationStation с эмуляторами? Чтобы вернуться, запусти «Orion OS» в разделе Ports.",
                            self.os.exit_to_es, yes="Открыть")
            return
        mod = __import__(it["mod"])
        app = getattr(mod, it["cls"])(self.os)
        self.os.push(app)

    def item_menu(self, it):
        if it["kind"] != "game":
            return

        def ch(i):
            if i == 0:
                self.launch(it)
            elif i == 1:
                import market
                market.uninstall(self.os, it["id"])
                self.refresh()
        self.os.menu(it["name"], ["Открыть", "Удалить"], ch, danger=(1,))

    def update(self, dt, inp):
        self.t += dt
        n = len(self.items)
        if self.focus == "widget":
            if inp.nav("DOWN"):
                self.focus = "grid"
                self.os.sound("move")
            elif inp.p("A"):
                self.os.sound("select")
                import ai
                app = ai.AIApp(self.os)
                app.ask_on_open = True
                self.os.push(app)
            elif inp.p("START"):
                self.os.system_menu()
            return
        page = self.sel // PER_PAGE
        pos = self.sel % PER_PAGE
        r, c = pos // COLS, pos % COLS
        moved = False
        if inp.nav("LEFT"):
            if self.sel > 0:
                self.sel -= 1
                moved = True
        elif inp.nav("RIGHT"):
            if self.sel < n - 1:
                self.sel += 1
                moved = True
        elif inp.nav("UP"):
            if r == 0:
                self.focus = "widget"
                moved = True
            else:
                self.sel -= COLS
                moved = True
        elif inp.nav("DOWN"):
            if r < ROWS - 1 and self.sel + COLS < n:
                self.sel += COLS
                moved = True
            elif r < ROWS - 1 and page * PER_PAGE + COLS < n:
                self.sel = n - 1
                moved = True
        elif inp.nav("L1"):
            if page > 0:
                self.sel = (page - 1) * PER_PAGE
                moved = True
        elif inp.nav("R1"):
            if page < self.pages - 1:
                self.sel = min(n - 1, (page + 1) * PER_PAGE)
                moved = True
        elif inp.p("A"):
            self.launch(self.items[self.sel])
        elif inp.p("X"):
            self.item_menu(self.items[self.sel])
        elif inp.p("START"):
            self.os.system_menu()
        if moved:
            self.os.sound("move")

    # ------------------------------------------------------------ drawing
    def _cell_pos(self, idx):
        page = idx // PER_PAGE
        pos = idx % PER_PAGE
        r, c = pos // COLS, pos % COLS
        x = 20 + c * CELL_W + page * W
        y = GRID_Y + r * CELL_H
        return x, y

    def draw(self, g):
        dt = 1.0 / max(10, self.fps)
        g.image(self.os.wallpaper, 0, 0, W, H)
        # clock widget
        g.text(system.clock(), 26, 34, "b64", (255, 255, 255))
        g.text(system.date_text(), 30, 110, "r16", (220, 225, 240))
        # ask-Orion widget
        wx, wy, ww, wh = 330, 52, 290, 54
        sel_w = self.focus == "widget"
        if sel_w:
            g.rrect(wx - 3, wy - 3, ww + 6, wh + 6, 30, (255, 255, 255, 230))
        g.rrect(wx, wy, ww, wh, 27, (20, 22, 38, 225) if not sel_w else (34, 30, 70, 245))
        g.image(self.os.icon("ai"), wx + 9, wy + 9, 36, 36)
        g.text("Спроси Ориона…", wx + 56, wy + 9, "b16", (255, 255, 255))
        g.text("офлайн ИИ, без интернета", wx + 56, wy + 30, "r12", ui.SUB)
        g.text("⌨", wx + ww - 24, wy + 13, "r22", ui.SUB, align="c")
        # grid
        page = self.sel // PER_PAGE
        self.page_x = ui.approach(self.page_x, page * W, dt, 12)
        off = -self.page_x
        if self.focus == "grid":
            tx, ty = self._cell_pos(self.sel)
            if self.hl_x is None:
                self.hl_x, self.hl_y = tx, ty
            self.hl_x = ui.approach(self.hl_x, tx, dt, 20)
            self.hl_y = ui.approach(self.hl_y, ty, dt, 20)
            g.rrect(self.hl_x + off + 4, self.hl_y - 4, CELL_W - 8, CELL_H - 6, 22, (255, 255, 255, 40))
        for i, it in enumerate(self.items):
            x, y = self._cell_pos(i)
            x += off
            if x < -CELL_W or x > W:
                continue
            sel = self.focus == "grid" and i == self.sel
            s = self.scales.get(i, 1.0)
            s = ui.approach(s, 1.14 if sel else 1.0, dt, 18)
            self.scales[i] = s
            isz = int(76 * s)
            ix = x + (CELL_W - isz) / 2
            iy = y + 8 + (76 - isz) / 2
            if sel:
                g.glow(x + CELL_W / 2, y + 46, 62, (150, 130, 255, 150))
            g.rrect(ix + 2, iy + 5, isz, isz, int(isz * 0.23), (0, 0, 0, 70))
            g.image(it["icon"], ix, iy, isz, isz)
            col = (255, 255, 255) if sel else (230, 233, 245)
            g.text(it["name"], x + CELL_W / 2, y + 94, "b14" if sel else "r14", col, align="c", max_w=CELL_W - 6)
        # page dots
        if self.pages > 1:
            tot = self.pages * 16
            for p in range(self.pages):
                g.circle(W / 2 - tot / 2 + p * 16 + 8, 432, 4 if p == page else 3,
                         (255, 255, 255) if p == page else (255, 255, 255, 90))
        it = self.items[self.sel] if self.items else None
        hs = [("A", "Открыть")]
        if self.focus == "grid" and it and it["kind"] == "game":
            hs.append(("X", "Удалить"))
        if self.pages > 1:
            hs.append(("L1/R1", "Страницы"))
        hs.append(("START", "Меню"))
        ui.hints(g, hs)
