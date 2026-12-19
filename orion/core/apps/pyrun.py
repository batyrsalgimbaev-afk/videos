# -*- coding: utf-8 -*-
"""Python: run your own .py programs (text games, maths) right on the
handheld, with a console and keyboard input."""
import codecs
import os
import subprocess
import sys
import threading
import time

import system
import ui
from orion import App, W, H


def script_title(path):
    try:
        with open(path, encoding="utf-8") as f:
            for _ in range(3):
                ln = f.readline()
                if ln.lower().startswith("# название:"):
                    return ln.split(":", 1)[1].strip()
    except Exception:
        pass
    return os.path.basename(path)


class PyRun(App):
    title = "Python"

    def open(self):
        self.lv = ui.ListView(row_h=56)
        self.refresh()

    def resume(self):
        self.refresh()

    def refresh(self):
        try:
            fs = sorted(f for f in os.listdir(system.PYDIR) if f.endswith(".py"))
        except OSError:
            fs = []
        self.files = fs
        items = [{"title": "+ Новый скрипт", "color": ui.ACCENT2, "sub": "написать код на экранной клавиатуре"}]
        for f in fs:
            p = os.path.join(system.PYDIR, f)
            items.append({"title": script_title(p), "sub": f + "  ·  %d строк" % self._lines(p)})
        self.lv.set_items(items)

    def _lines(self, p):
        try:
            with open(p, encoding="utf-8") as f:
                return sum(1 for _ in f)
        except Exception:
            return 0

    def update(self, dt, inp):
        if inp.p("B"):
            self.os.sound("back")
            self.close()
            return
        r = self.lv.update(dt, inp, self.os)
        if r == "A":
            self.os.sound("select")
            if self.lv.sel == 0:
                self.new_script()
            else:
                self.os.push(Console(self.os, os.path.join(system.PYDIR, self.files[self.lv.sel - 1])))
        elif inp.p("X") and self.lv.sel > 0:
            path = os.path.join(system.PYDIR, self.files[self.lv.sel - 1])

            def ch(i):
                if i == 0:
                    self.os.push(Console(self.os, path))
                elif i == 1:
                    self.edit(path)
                elif i == 2:
                    def rm():
                        os.remove(path)
                        self.refresh()
                    self.os.confirm("Удалить скрипт?", os.path.basename(path), rm, yes="Удалить", danger=True)
            self.os.menu(script_title(path), ["Запустить", "Изменить", "Удалить"], ch, danger=(2,))

    def new_script(self):
        def done(code):
            if not code.strip():
                return
            name = "my_" + time.strftime("%m%d_%H%M%S") + ".py"
            with open(os.path.join(system.PYDIR, name), "w", encoding="utf-8") as f:
                f.write(code + "\n")
            self.refresh()
            self.os.toast("Сохранено: " + name, ui.GOOD)
        self.os.keyboard("Новый скрипт (START — сохранить)", 'print("Привет!")\n', done, multiline=True, mono=True)

    def edit(self, path):
        try:
            with open(path, encoding="utf-8") as f:
                code = f.read()
        except Exception:
            code = ""

        def done(t):
            with open(path, "w", encoding="utf-8") as f:
                f.write(t)
            self.refresh()
            self.os.toast("Сохранено", ui.GOOD)
        self.os.keyboard("Изменить " + os.path.basename(path), code, done, multiline=True, mono=True)

    def draw(self, g):
        ui.background(g, (16, 26, 30), (8, 10, 14))
        ui.header(g, "Python", self.os.icon("python"), "Python " + sys.version.split()[0])
        self.lv.draw(g, 0, 72, W, H - 72 - 30)
        ui.hints(g, [("A", "Запустить"), ("X", "Ещё"), ("B", "Назад")])


class Console(App):
    title = "Консоль"

    def __init__(self, os_, path):
        App.__init__(self, os_)
        self.path = path
        self.lines = [""]
        self.lock = threading.Lock()
        self.proc = None
        self.code = None
        self.scroll = 0
        self.follow = True

    def open(self):
        env = dict(os.environ)
        env["PYTHONIOENCODING"] = "utf-8"
        env["PYTHONUNBUFFERED"] = "1"
        try:
            self.proc = subprocess.Popen([sys.executable, "-u", self.path], stdin=subprocess.PIPE,
                                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                         cwd=os.path.dirname(self.path), env=env, bufsize=0)
        except Exception as e:
            self._add("Не удалось запустить: %s\n" % e)
            return
        threading.Thread(target=self._reader, daemon=True).start()

    def _reader(self):
        dec = codecs.getincrementaldecoder("utf-8")("replace")
        fd = self.proc.stdout.fileno()
        while True:
            try:
                data = os.read(fd, 1024)
            except OSError:
                break
            if not data:
                break
            self._add(dec.decode(data))
        self.proc.wait()
        self.code = self.proc.returncode
        self._add(dec.decode(b"", final=True))

    def _add(self, s):
        with self.lock:
            for ch in s.replace("\r\n", "\n"):
                if ch == "\n":
                    self.lines.append("")
                elif ch == "\r":
                    self.lines[-1] = ""
                else:
                    self.lines[-1] += ch
            if len(self.lines) > 600:
                self.lines = self.lines[-500:]

    def running(self):
        return self.proc is not None and self.proc.poll() is None

    def send_line(self, text):
        if not self.running():
            return
        with self.lock:
            self.lines[-1] += text
            self.lines.append("")
        try:
            self.proc.stdin.write((text + "\n").encode("utf-8"))
            self.proc.stdin.flush()
        except Exception:
            pass

    def close_app(self):
        if self.running():
            try:
                self.proc.kill()
            except Exception:
                pass

    def update(self, dt, inp):
        if inp.p("B"):
            if self.running():
                def stop():
                    self.proc.kill()
                self.os.confirm("Остановить программу?", None, stop, yes="Остановить", danger=True)
            else:
                self.os.sound("back")
                self.close()
            return
        if inp.p("A"):
            if self.running():
                self.os.keyboard("Ввод для программы", "", self.send_line)
            else:
                self.lines = [""]
                self.code = None
                self.follow = True
                self.open()
        elif inp.nav("UP"):
            self.scroll -= 3
            self.follow = False
        elif inp.nav("DOWN"):
            self.scroll += 3

    def draw(self, g):
        g.clear((10, 12, 16))
        name = script_title(self.path)
        if self.running():
            st, col = "работает", ui.GOOD
        elif self.code is None and self.proc is not None:
            st, col = "запуск…", ui.WARN
        else:
            st, col = "завершено (код %s)" % self.code, ui.SUB
        ui.header(g, name, self.os.icon("python"), st)
        with self.lock:
            src = list(self.lines)
        rows = []
        for ln in src:
            rows.extend(g.wrap(ln.replace("\t", "    "), "m15", W - 40) or [""])
        lh = g.line_h("m15")
        top = 78
        vis = (H - 30 - top - 8) // lh
        maxs = max(0, len(rows) - vis)
        if self.follow:
            self.scroll = maxs
        self.scroll = max(0, min(self.scroll, maxs))
        if self.scroll >= maxs:
            self.follow = True
        for i, ln in enumerate(rows[self.scroll:self.scroll + vis]):
            g.text(ln, 18, top + i * lh, "m15", (200, 240, 210))
        if self.running() and (time.time() % 1.0) < 0.6 and self.scroll >= maxs:
            last = rows[-1] if rows else ""
            yy = top + (min(len(rows), vis) - 1) * lh
            g.rect(18 + g.measure(last, "m15") + 2, yy + 2, 8, lh - 4, (120, 255, 160))
        if self.running():
            ui.hints(g, [("A", "Ввести строку"), ("▲/▼", "Листать"), ("B", "Стоп")])
        else:
            ui.hints(g, [("A", "Запустить снова"), ("▲/▼", "Листать"), ("B", "Назад")])
