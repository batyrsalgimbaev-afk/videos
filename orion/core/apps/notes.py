# -*- coding: utf-8 -*-
import os
import time

import system
import ui
from orion import App, W, H

NDIR = os.path.join(system.DATA, "notes")


def _read(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except Exception:
        return ""


class Notes(App):
    title = "Заметки"

    def open(self):
        self.lv = ui.ListView(row_h=58)
        self.refresh()

    def resume(self):
        self.refresh()

    def refresh(self):
        try:
            files = sorted((f for f in os.listdir(NDIR) if f.endswith(".txt")), reverse=True)
        except OSError:
            files = []
        self.files = files
        items = [{"title": "+ Новая заметка", "color": ui.ACCENT2}]
        for f in files:
            txt = _read(os.path.join(NDIR, f)).strip()
            first = txt.split("\n")[0] if txt else "(пусто)"
            rest = " ".join(txt.split("\n")[1:])[:80]
            t = os.path.getmtime(os.path.join(NDIR, f))
            items.append({"title": first, "sub": time.strftime("%d.%m %H:%M", time.localtime(t)) + ("  ·  " + rest if rest else "")})
        self.lv.set_items(items)

    def update(self, dt, inp):
        if inp.p("B"):
            self.os.sound("back")
            self.close()
            return
        r = self.lv.update(dt, inp, self.os)
        if r == "A":
            self.os.sound("select")
            if self.lv.sel == 0:
                def done(t):
                    if t.strip():
                        name = time.strftime("%Y%m%d-%H%M%S") + ".txt"
                        system.save_json  # keep import used
                        with open(os.path.join(NDIR, name), "w", encoding="utf-8") as f:
                            f.write(t)
                        self.os.toast("Сохранено", ui.GOOD)
                    self.refresh()
                self.os.keyboard("Новая заметка", "", done, multiline=True)
            else:
                self.os.push(NoteView(self.os, os.path.join(NDIR, self.files[self.lv.sel - 1])))
        elif inp.p("X") and self.lv.sel > 0:
            path = os.path.join(NDIR, self.files[self.lv.sel - 1])

            def rm():
                try:
                    os.remove(path)
                except OSError:
                    pass
                self.refresh()
            self.os.confirm("Удалить заметку?", None, rm, yes="Удалить", danger=True)

    def draw(self, g):
        ui.background(g, (36, 30, 18), (14, 12, 10))
        ui.header(g, "Заметки", self.os.icon("notes"), "%d шт." % len(self.files))
        self.lv.draw(g, 0, 72, W, H - 72 - 30)
        ui.hints(g, [("A", "Открыть"), ("X", "Удалить"), ("B", "Назад")])


class NoteView(App):
    title = "Заметка"

    def __init__(self, os_, path):
        App.__init__(self, os_)
        self.path = path
        self.scroll = 0

    def open(self):
        self.text = _read(self.path)

    def update(self, dt, inp):
        if inp.p("B"):
            self.os.sound("back")
            self.close()
        elif inp.nav("DOWN"):
            self.scroll += 1
        elif inp.nav("UP"):
            self.scroll = max(0, self.scroll - 1)
        elif inp.p("A"):
            def done(t):
                with open(self.path, "w", encoding="utf-8") as f:
                    f.write(t)
                self.text = t
                self.os.toast("Сохранено", ui.GOOD)
            self.os.keyboard("Изменить заметку", self.text, done, multiline=True)

    def draw(self, g):
        ui.background(g, (36, 30, 18), (14, 12, 10))
        ui.header(g, "Заметка", self.os.icon("notes"))
        g.rrect(16, 84, W - 32, H - 84 - 40, 14, (255, 250, 235))
        lines = g.wrap(self.text, "r18", W - 80)
        lh = g.line_h("r18")
        vis = (H - 140) // lh
        self.scroll = min(self.scroll, max(0, len(lines) - vis))
        g.clip(16, 90, W - 32, H - 84 - 52)
        for i, ln in enumerate(lines[self.scroll:self.scroll + vis + 1]):
            g.text(ln, 36, 98 + i * lh, "r18", (40, 34, 24))
        g.unclip()
        ui.hints(g, [("A", "Изменить"), ("▲", "▼ Листать"), ("B", "Назад")])
