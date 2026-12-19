# -*- coding: utf-8 -*-
import os
import subprocess

import sdl
import system
import ui
from orion import App, W, H

WALLS = [("orion", "Орион"), ("aurora", "Аврора"), ("sunset", "Закат")]
ROTS = [0, 90, 180, 270]


class Settings(App):
    title = "Настройки"

    def open(self):
        self.lv = ui.ListView(row_h=50)
        self.revert = None   # (old_rotation, seconds_left)
        self.auto = None
        self.rebuild()

    def resume(self):
        self.rebuild()

    def _models(self):
        d = os.path.join(system.AIDIR, "models")
        try:
            return sorted(f for f in os.listdir(d) if f.lower().endswith(".gguf"))
        except OSError:
            return []

    def rebuild(self):
        s = self.os.settings
        br = system.get_brightness()
        if self.auto is None:
            self.auto = system.autostart_enabled()
        model = s.get("ai_model") or (self._models()[0] if self._models() else "не найдена")
        wall = dict(WALLS).get(s.get("wallpaper"), "Орион")
        rot = "%d°" % s.get("rotation")
        if self.revert:
            rot += "  (вернётся через %d с, нажми A — оставить)" % int(self.revert[1] + 0.99)
        url = s.get("market_url") or "только карта памяти"
        items = [
            ("bright", "Яркость", ("%d%%  ◀ ▶" % br) if br is not None else "нет доступа"),
            ("sound", "Звук в играх", "Вкл" if s.get("sound") else "Выкл"),
            ("wall", "Обои", wall),
            ("rot", "Поворот экрана", rot),
            ("pad", "Настроить кнопки", "▶"),
            ("auto", "Запускать Орион при включении", "Вкл" if self.auto else "Выкл"),
            ("model", "Орион ИИ: модель", model),
            ("keep", "Орион ИИ: держать в памяти", "Да" if s.get("ai_keep_loaded") else "Нет"),
            ("len", "Орион ИИ: длина ответа", {200: "короткая", 400: "средняя", 800: "длинная"}.get(s.get("ai_max_tokens"), str(s.get("ai_max_tokens")))),
            ("threads", "Орион ИИ: ядра процессора", str(s.get("ai_threads"))),
            ("url", "Маркет: онлайн-каталог", url),
            ("about", "О системе", "▶"),
            ("es", "Ретро-игры (EmulationStation)", "▶"),
            ("restart", "Перезапустить Орион", "▶"),
            ("off", "Выключить приставку", "▶"),
        ]
        self.ids = [i[0] for i in items]
        self.lv.set_items([{"title": t, "right": r, "right_col": ui.ACCENT2 if r not in ("▶",) else ui.SUB,
                            "color": ui.BAD if k == "off" else ui.TEXT} for k, t, r in items])

    def update(self, dt, inp):
        if self.revert:
            old, left = self.revert
            left -= dt
            if inp.p("A"):
                self.revert = None
                self.os.toast("Поворот сохранён", ui.GOOD)
                self.rebuild()
                return
            if left <= 0:
                self.os.settings.set("rotation", old)
                self.os.gfx.set_rotation(old)
                self.revert = None
                self.os.toast("Поворот возвращён")
            else:
                self.revert = (old, left)
            self.rebuild()
        if inp.p("B"):
            self.os.sound("back")
            self.close()
            return
        k = self.ids[self.lv.sel]
        if k == "bright" and (inp.nav("LEFT") or inp.nav("RIGHT")):
            br = system.get_brightness()
            if br is not None:
                br = max(5, min(100, br + (10 if inp.nav("RIGHT") else -10)))
                if not system.set_brightness(br):
                    self.os.toast("Нет доступа к яркости", ui.WARN)
                self.rebuild()
            return
        r = self.lv.update(dt, inp, self.os)
        if r != "A":
            return
        self.os.sound("select")
        s = self.os.settings
        if k == "sound":
            s.set("sound", not s.get("sound"))
            self.os.snd.on = s.get("sound")
        elif k == "wall":
            ids = [w[0] for w in WALLS]
            cur = s.get("wallpaper")
            nxt = ids[(ids.index(cur) + 1) % len(ids)] if cur in ids else ids[0]
            s.set("wallpaper", nxt)
            self.os.load_wallpaper()
        elif k == "rot":
            old = s.get("rotation")
            new = ROTS[(ROTS.index(old) + 1) % 4] if old in ROTS else 0
            s.set("rotation", new)
            self.os.gfx.set_rotation(new)
            self.revert = (old, 8.0)
        elif k == "pad":
            import wizard
            self.os.push(wizard.Wizard(self.os))
        elif k == "auto":
            self.toggle_autostart()
        elif k == "model":
            ms = self._models()
            if not ms:
                self.os.alert("Модель не найдена", "Положи файл .gguf в папку orion/ai/models на карте памяти.")
            else:
                def ch(i):
                    s.set("ai_model", ms[i])
                    ai = self.os.services.get("ai")
                    if ai:
                        ai.stop()
                    self.rebuild()
                self.os.menu("Модель ИИ", ms, ch)
        elif k == "keep":
            s.set("ai_keep_loaded", not s.get("ai_keep_loaded"))
        elif k == "len":
            opts = [200, 400, 800]
            cur = s.get("ai_max_tokens")
            s.set("ai_max_tokens", opts[(opts.index(cur) + 1) % 3] if cur in opts else 400)
        elif k == "threads":
            cur = s.get("ai_threads")
            s.set("ai_threads", 1 + (cur % 4))
            ai = self.os.services.get("ai")
            if ai:
                ai.stop()
        elif k == "url":
            def done(t):
                s.set("market_url", t.strip())
                self.rebuild()
            self.os.keyboard("Адрес онлайн-каталога (пусто — только карта)", s.get("market_url"), done)
        elif k == "about":
            self.about()
        elif k == "es":
            self.os.confirm("Ретро-игры", "Перейти в EmulationStation?", self.os.exit_to_es, yes="Перейти")
        elif k == "restart":
            self.os.restart_orion()
        elif k == "off":
            def off():
                self.os.shutdown_services()
                system.poweroff()
            self.os.confirm("Выключить?", "Приставка выключится.", off, yes="Выключить", danger=True)
        self.rebuild()

    def toggle_autostart(self):
        want = not self.auto
        script = system.tool("autostart.sh")
        if not os.path.exists(script):
            self.os.toast("Нет файла tools/autostart.sh", ui.BAD)
            return
        try:
            cmd = "bash '%s' %s" % (script, "on" if want else "off")
            rc = system.run_root(cmd)
        except Exception:
            rc = 1
        if rc == 0:
            self.auto = want
            self.os.toast("Автозапуск включён" if want else "Автозапуск выключен", ui.GOOD)
        elif rc == 3:
            self.os.alert("Не получилось", "На этой прошивке не нашёлся EmulationStation-сервис. Запускай Орион из раздела Ports.")
        else:
            self.os.alert("Не получилось", "Нет прав администратора (sudo). Код %d." % rc)

    def about(self):
        tot, av = system.meminfo()
        fr, all_ = system.disk_free()
        import sys
        v = sdl.version()
        ip = system.ip_address()
        lines = [
            "Орион OS %s" % system.VERSION,
            "Память: свободно %d из %d МБ" % (av, tot),
            "Карта: свободно %.1f из %.1f ГБ" % (fr / 1024.0, all_ / 1024.0),
            "Python %s, SDL %d.%d.%d" % (sys.version.split()[0], v[0], v[1], v[2]),
            "Графика: %s, экран %dx%d" % (self.os.gfx.renderer_name, self.os.gfx.out_w, self.os.gfx.out_h),
            "Геймпад: %s" % (", ".join(self.os.input.joystick_names()) or "нет"),
        ]
        if ip:
            lines.append("IP: " + ip)
        self.os.alert("О системе", "\n".join(lines))

    def draw(self, g):
        ui.background(g)
        ui.header(g, "Настройки", self.os.icon("settings"))
        self.lv.draw(g, 0, 72, W, H - 72 - 30)
        ui.hints(g, [("A", "Выбрать"), ("B", "Назад")])
