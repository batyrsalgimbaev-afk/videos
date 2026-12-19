# -*- coding: utf-8 -*-
"""Orion Market: browse, install, open and remove games.
Packages (.opk = zip with app.json, main.py, icon.oimg) come from the
memory card (orion/store) and, if Wi-Fi works and an address is set in
Settings, from an online catalog (catalog.json + packages)."""
import json
import os
import shutil
import threading
import time
import zipfile

import system
import ui
from orion import App, W, H

CACHE = os.path.join(system.DATA, "cache")


def local_catalog():
    cat = system.load_json(os.path.join(system.STORE, "catalog.json"), {"apps": []})
    out = []
    for a in cat.get("apps", []):
        a = dict(a)
        a["src"] = "card"
        a["pkg"] = os.path.join(system.STORE, a["file"])
        ic = os.path.join(system.STORE, a.get("icon", ""))
        a["icon_path"] = ic if a.get("icon") and os.path.exists(ic) else None
        if os.path.exists(a["pkg"]):
            out.append(a)
    return out


def fetch_online(url, timeout=6):
    """Returns list of apps from <url>/catalog.json (or url itself if it ends with .json)."""
    import urllib.request
    base = url.rstrip("/")
    cu = base if base.endswith(".json") else base + "/catalog.json"
    if cu.endswith(".json") and not base.endswith(".json"):
        root = base
    else:
        root = base.rsplit("/", 1)[0]
    with urllib.request.urlopen(cu, timeout=timeout) as r:
        data = json.loads(r.read().decode("utf-8"))
    out = []
    for a in data.get("apps", []):
        a = dict(a)
        a["src"] = "online"
        a["url"] = a.get("url") or (root + "/" + a["file"])
        a["icon_url"] = root + "/" + a["icon"] if a.get("icon") else None
        out.append(a)
    return out


def ver(v):
    out = []
    for part in str(v or "0").split("."):
        try:
            out.append(int(part))
        except ValueError:
            out.append(0)
    return tuple(out)


def installed_version(app_id):
    meta = system.load_json(os.path.join(system.APPS, app_id, "app.json"), None)
    return meta.get("version") if meta else None


def install_pkg(pkg_path, app_id, progress=None):
    dst = os.path.join(system.APPS, app_id)
    tmp = dst + ".tmp"
    if os.path.isdir(tmp):
        shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    with zipfile.ZipFile(pkg_path) as z:
        names = [n for n in z.namelist() if not n.endswith("/")]
        for i, n in enumerate(names):
            norm = os.path.normpath(n)
            if norm.startswith("..") or os.path.isabs(norm):
                continue
            target = os.path.join(tmp, norm)
            d = os.path.dirname(target)
            if not os.path.isdir(d):
                os.makedirs(d)
            with z.open(n) as src, open(target, "wb") as out:
                shutil.copyfileobj(src, out)
            if progress:
                progress((i + 1) / float(len(names)))
    if not os.path.exists(os.path.join(tmp, "main.py")):
        shutil.rmtree(tmp, ignore_errors=True)
        raise ValueError("в пакете нет main.py")
    if os.path.isdir(dst):
        shutil.rmtree(dst, ignore_errors=True)
    os.rename(tmp, dst)
    try:
        os.sync()
    except Exception:
        pass


def uninstall(os_, app_id):
    d = os.path.join(system.APPS, app_id)
    if os.path.isdir(d):
        shutil.rmtree(d, ignore_errors=True)
        try:
            os.sync()
        except Exception:
            pass
        os_.toast("Удалено. Рекорды сохранены.", ui.GOOD)


def fmt_size(n):
    if n < 1024:
        return "%d Б" % n
    if n < 1024 * 1024:
        return "%d КБ" % (n // 1024)
    return "%.1f МБ" % (n / 1048576.0)


class Market(App):
    title = "Маркет"

    def open(self):
        self.tab = 0
        self.lv = ui.ListView(row_h=64)
        self.online = []
        self.online_state = ""
        self.apps = []
        self.refresh()
        url = self.os.settings.get("market_url")
        if url:
            self.online_state = "загрузка…"
            threading.Thread(target=self._fetch, args=(url,), daemon=True).start()

    def _fetch(self, url):
        try:
            self.online = fetch_online(url)
            self.online_state = "онлайн: %d" % len(self.online)
        except Exception:
            self.online = []
            self.online_state = "нет интернета"
        self._dirty = True

    def resume(self):
        self.refresh()

    def refresh(self):
        self._dirty = False
        allapps = {}
        for a in local_catalog():
            allapps[a["id"]] = a
        for a in self.online:
            cur = allapps.get(a["id"])
            if cur is None or ver(a.get("version")) > ver(cur.get("version")):
                allapps[a["id"]] = a
        apps = sorted(allapps.values(), key=lambda a: a.get("name", ""))
        inst = {m["id"]: m for m in self.os.installed_apps()}
        # installed apps that are not in any catalog still show in "Мои"
        for i, m in inst.items():
            if i not in allapps:
                apps.append({"id": i, "name": m.get("name", i), "category": m.get("category", ""),
                             "desc": m.get("desc", ""), "version": m.get("version", ""), "size": 0, "src": "local"})
        self.all = apps
        self.inst = inst
        self.apply_tab()

    def apply_tab(self):
        if self.tab == 0:
            self.apps = [a for a in self.all if a.get("src") != "local"]
        else:
            self.apps = [a for a in self.all if a["id"] in self.inst]
        items = []
        for a in self.apps:
            installed = a["id"] in self.inst
            right = "Установлено" if installed else "Скачать"
            if installed and a.get("version") and ver(a.get("version")) > ver(self.inst[a["id"]].get("version")):
                right = "Обновить"
            sub = a.get("category", "Игра")
            if a.get("size"):
                sub += "  ·  " + fmt_size(a["size"])
            if a.get("src") == "online":
                sub += "  ·  онлайн"
            items.append({"title": a.get("name", a["id"]), "sub": sub, "icon": self.app_icon(a),
                          "right": right, "right_col": ui.GOOD if right == "Установлено" else ui.ACCENT2})
        self.lv.set_items(items)

    def app_icon(self, a):
        p = a.get("icon_path")
        if not p:
            ip = os.path.join(system.APPS, a["id"], "icon.oimg")
            p = ip if os.path.exists(ip) else None
        return self.os.icon(p) if p else self.os.icon("market")

    def update(self, dt, inp):
        if getattr(self, "_dirty", False):
            self.refresh()
        if inp.p("B"):
            self.os.sound("back")
            self.close()
            return
        if inp.p("L1") or inp.p("R1") or inp.p("LEFT") or inp.p("RIGHT"):
            self.tab = 1 - self.tab
            self.lv.sel = 0
            self.os.sound("move")
            self.apply_tab()
            return
        r = self.lv.update(dt, inp, self.os)
        if r == "A" and self.apps:
            self.os.sound("select")
            self.os.push(Detail(self.os, self.apps[self.lv.sel], self))

    def draw(self, g):
        ui.background(g, (14, 34, 40), (8, 12, 18))
        ui.header(g, "Маркет", self.os.icon("market"), self.online_state)
        # tabs
        tabs = ["Все игры", "Мои (%d)" % len(self.inst)]
        x = 16
        for i, t in enumerate(tabs):
            tw = g.measure(t, "b16") + 28
            if i == self.tab:
                g.rrect(x, 78, tw, 30, 15, ui.ACCENT2)
                g.text(t, x + tw / 2, 84, "b16", (10, 20, 30), align="c")
            else:
                g.rrect(x, 78, tw, 30, 15, (255, 255, 255, 22))
                g.text(t, x + tw / 2, 84, "b16", ui.SUB, align="c")
            x += tw + 10
        g.text("◀ ▶ вкладки", W - 16, 85, "r14", ui.DIM, align="r")
        if not self.apps:
            msg = "Тут пока пусто" if self.tab == 1 else "Каталог пуст"
            g.text(msg, W / 2, 230, "b20", ui.SUB, align="c")
            if self.tab == 1:
                g.text("Скачай игры во вкладке «Все игры»", W / 2, 262, "r16", ui.DIM, align="c")
        self.lv.draw(g, 0, 116, W, H - 116 - 30)
        ui.hints(g, [("A", "Подробнее"), ("B", "Назад")])


class Detail(App):
    title = "Игра"

    def __init__(self, os_, app, market):
        App.__init__(self, os_)
        self.a = app
        self.market = market
        self.busy = False
        self.prog = 0.0
        self.shown = 0.0
        self.err = None
        self.btn = 0

    def installed(self):
        return os.path.isdir(os.path.join(system.APPS, self.a["id"]))

    def buttons(self):
        if self.busy:
            return []
        if self.installed():
            b = ["Открыть"]
            if self.a.get("src") != "local" and ver(self.a.get("version")) > ver(installed_version(self.a["id"])):
                b.append("Обновить")
            return b + ["Удалить"]
        return ["Скачать"]

    def _work(self):
        a = self.a
        try:
            pkg = a.get("pkg")
            if a.get("src") == "online":
                import urllib.request
                if not os.path.isdir(CACHE):
                    os.makedirs(CACHE)
                pkg = os.path.join(CACHE, a["id"] + ".opk")
                with urllib.request.urlopen(a["url"], timeout=15) as r, open(pkg, "wb") as f:
                    total = int(r.headers.get("Content-Length") or a.get("size") or 0)
                    got = 0
                    while True:
                        chunk = r.read(16384)
                        if not chunk:
                            break
                        f.write(chunk)
                        got += len(chunk)
                        if total:
                            self.prog = 0.8 * got / float(total)
            base = self.prog

            def pr(p):
                self.prog = base + (1 - base) * p
            install_pkg(pkg, a["id"], pr)
            self.prog = 1.0
        except Exception as e:
            self.err = str(e) or e.__class__.__name__
        self.done_flag = True

    def update(self, dt, inp):
        if self.busy:
            # animate the bar at least ~0.9 s so the user sees what happens
            self.shown = min(self.prog, self.shown + dt * 1.2)
            if getattr(self, "done_flag", False) and self.shown >= self.prog - 1e-6:
                self.busy = False
                self.done_flag = False
                if self.err:
                    self.os.toast("Не удалось: " + self.err[:50], ui.BAD, 4)
                    self.os.sound("error")
                else:
                    self.os.toast("Установлено: " + self.a.get("name", ""), ui.GOOD)
                    self.os.sound("win")
                self.btn = 0
            return
        if inp.p("B"):
            self.os.sound("back")
            self.close()
            return
        bs = self.buttons()
        if inp.nav("LEFT"):
            self.btn = (self.btn - 1) % len(bs)
            self.os.sound("move")
        elif inp.nav("RIGHT"):
            self.btn = (self.btn + 1) % len(bs)
            self.os.sound("move")
        elif inp.p("A"):
            b = bs[min(self.btn, len(bs) - 1)]
            self.os.sound("select")
            if b in ("Скачать", "Обновить"):
                self.busy = True
                self.prog = self.shown = 0.0
                self.err = None
                self.done_flag = False
                threading.Thread(target=self._work, daemon=True).start()
            elif b == "Открыть":
                meta = [m for m in self.os.installed_apps() if m["id"] == self.a["id"]]
                if meta:
                    self.os.launch_installed(meta[0])
            elif b == "Удалить":
                def rm():
                    uninstall(self.os, self.a["id"])
                    self.btn = 0
                self.os.confirm("Удалить «%s»?" % self.a.get("name", ""), "Игру можно будет скачать снова.", rm,
                                yes="Удалить", danger=True)

    def draw(self, g):
        a = self.a
        ui.background(g, (20, 40, 56), (8, 10, 18))
        ui.header(g, "Маркет", self.os.icon("market"))
        ic = self.market.app_icon(a)
        g.glow(96, 150, 90, (120, 200, 255, 80))
        g.image(ic, 40, 94, 112, 112)
        g.text(a.get("name", a["id"]), 176, 100, "b34", ui.TEXT, max_w=440)
        g.text(a.get("category", "Игра"), 178, 146, "r16", ui.ACCENT2)
        meta = []
        if a.get("size"):
            meta.append(fmt_size(a["size"]))
        if a.get("version"):
            meta.append("версия " + str(a["version"]))
        meta.append("с карты памяти" if a.get("src") == "card" else ("из интернета" if a.get("src") == "online" else "установлено"))
        g.text("  ·  ".join(meta), 178, 172, "r14", ui.SUB)
        # buttons
        bx = 176
        if self.busy:
            g.rrect(bx, 214, 300, 14, 7, (255, 255, 255, 30))
            g.rrect(bx, 214, max(14, 300 * self.shown), 14, 7, ui.ACCENT2)
            g.text("Скачиваю… %d%%" % int(self.shown * 100), bx, 236, "r14", ui.SUB)
        else:
            for i, b in enumerate(self.buttons()):
                tw = g.measure(b, "b16") + 40
                sel = i == self.btn
                col = (ui.BAD if b == "Удалить" else (ui.GOOD if b in ("Скачать", "Открыть") else ui.ACCENT))
                if sel:
                    g.rrect(bx - 3, 208, tw + 6, 42, 21, (255, 255, 255))
                g.rrect(bx, 211, tw, 36, 18, col if sel else ui.CARD2)
                g.text(b, bx + tw / 2, 219, "b16", (255, 255, 255), align="c")
                bx += tw + 12
        # description
        g.rrect(16, 268, W - 32, H - 268 - 40, 14, (255, 255, 255, 14))
        g.text("Описание", 32, 280, "b16", ui.TEXT)
        lines = g.wrap(a.get("desc", ""), "r16", W - 64)
        for i, ln in enumerate(lines[:6]):
            g.text(ln, 32, 306 + i * 21, "r16", ui.SUB)
        ui.hints(g, [("A", "Выбрать"), ("◀/▶", "Кнопки"), ("B", "Назад")])
