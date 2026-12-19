# -*- coding: utf-8 -*-
"""Orion OS — main loop, app stack, overlays and system actions."""
import importlib.util
import json
import os
import sys
import time
import traceback

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "apps"))

import sdl  # noqa: E402
import system  # noqa: E402
import ui  # noqa: E402
from gfx import Gfx, W, H  # noqa: E402
from inputs import Input  # noqa: E402
from sound import Sound  # noqa: E402

LOG = os.path.join(system.DATA, "log.txt")


def log(*a):
    msg = time.strftime("%H:%M:%S ") + " ".join(str(x) for x in a)
    print(msg)
    sys.stdout.flush()


class OS(object):
    def __init__(self):
        self.settings = system.Settings()
        if sdl.Init(sdl.INIT_EVENTS | sdl.INIT_TIMER) != 0:
            raise RuntimeError("SDL init failed: " + sdl.error())
        sdl.InitSubSystem(sdl.INIT_JOYSTICK)
        self.gfx = Gfx(self.settings.get("rotation"))
        if self.gfx.out_h > self.gfx.out_w and "rotation" not in system.load_json(self.settings.path, {}):
            # portrait panel (some clones): turn the picture so it is landscape
            self.settings.set("rotation", 90)
            self.gfx.set_rotation(90)
        log("SDL", sdl.version(), "driver", (sdl.GetCurrentVideoDriver() or b"?").decode(),
            "renderer", self.gfx.renderer_name, "out", self.gfx.out_w, self.gfx.out_h, "targets", self.gfx.targets)
        self.input = Input(os.path.join(system.DATA, "controls.json"))
        self.input.open_joysticks()
        log("joysticks", self.input.joystick_names())
        self.snd = Sound()
        self.snd.on = bool(self.settings.get("sound"))
        self.stack = []
        self.modals = []
        self.toasts = []
        self.running = True
        self.fade = 0.0
        self.combo_t = 0.0
        self.wallpaper = None
        self.icons = {}
        self.services = {}
        self.test = None
        self.load_wallpaper()

    # ------------------------------------------------------------ resources
    def load_wallpaper(self):
        name = self.settings.get("wallpaper") or "orion"
        path = os.path.join(system.ROOT, "assets", "wallpapers", name + ".oimg")
        if not os.path.exists(path):
            path = os.path.join(system.ROOT, "assets", "wallpapers", "orion.oimg")
        if self.wallpaper is not None:
            self.gfx.free(self.wallpaper)
        self.wallpaper = self.gfx.load(path)

    def icon(self, name):
        """Built-in icon by name, or a path to an .oimg file."""
        if name in self.icons:
            return self.icons[name]
        path = name if os.sep in name else os.path.join(system.ROOT, "assets", "icons", name + ".oimg")
        try:
            img = self.gfx.load(path)
        except Exception:
            img = self.gfx.load(os.path.join(system.ROOT, "assets", "icons", "settings.oimg"))
        self.icons[name] = img
        return img

    # ------------------------------------------------------------ app stack
    def top(self):
        return self.stack[-1] if self.stack else None

    def push(self, app):
        try:
            app.open()
        except Exception:
            self.app_error(app, "open")
            return
        self.stack.append(app)
        self.fade = 1.0
        self.input.consume()

    def pop(self, app=None):
        if not self.stack:
            return
        if app is not None and app is not self.stack[-1]:
            if app in self.stack:
                self.stack.remove(app)
            return
        a = self.stack.pop()
        try:
            a.close_app()
        except Exception:
            log(traceback.format_exc())
        self.fade = 0.6
        self.input.consume()
        if self.stack:
            try:
                self.stack[-1].resume()
            except Exception:
                log(traceback.format_exc())

    def home(self):
        while len(self.stack) > 1:
            self.pop()

    def app_error(self, app, where):
        tb = traceback.format_exc()
        log("APP ERROR in", getattr(app, "title", app), where, "\n", tb)
        last = tb.strip().splitlines()[-1] if tb.strip() else "?"
        if app in self.stack and len(self.stack) > 1:
            self.stack.remove(app)
        self.toast("Ошибка: " + last[:70], ui.BAD, 4.0)

    # ------------------------------------------------------------ overlays
    def modal(self, m):
        self.modals.append(m)
        self.input.consume()

    def close_modal(self, m):
        if m in self.modals:
            self.modals.remove(m)
        self.input.consume()

    def menu(self, title, options, on_choose, message=None, on_cancel=None, danger=()):
        self.modal(ui.Menu(self, title, options, on_choose, message, on_cancel, danger))

    def confirm(self, title, message, on_yes, yes="Да", no="Отмена", danger=False):
        def ch(i):
            if i == 0:
                on_yes()
        self.menu(title, [yes, no], ch, message, danger=(0,) if danger else ())

    def alert(self, title, message, ok="Понятно"):
        self.menu(title, [ok], None, message)

    def keyboard(self, title, text, on_done, multiline=False, mono=False, on_cancel=None):
        self.modal(ui.Keyboard(self, title, text, on_done, multiline, mono, on_cancel))

    def toast(self, text, color=ui.TEXT, dur=2.2):
        self.toasts.append(ui.Toast(text, color, dur))
        if len(self.toasts) > 3:
            self.toasts = self.toasts[-3:]

    def sound(self, name):
        try:
            self.snd.play(name)
        except Exception:
            pass

    # ------------------------------------------------------------ apps on disk
    def installed_apps(self):
        out = []
        try:
            names = sorted(os.listdir(system.APPS))
        except OSError:
            names = []
        for n in names:
            d = os.path.join(system.APPS, n)
            meta = system.load_json(os.path.join(d, "app.json"), None)
            if not meta or not os.path.exists(os.path.join(d, "main.py")):
                continue
            meta["dir"] = d
            meta.setdefault("id", n)
            out.append(meta)
        return out

    def launch_installed(self, meta):
        d = meta["dir"]
        modname = "orionapp_" + meta["id"].replace("-", "_")
        try:
            spec = importlib.util.spec_from_file_location(modname, os.path.join(d, "main.py"))
            mod = importlib.util.module_from_spec(spec)
            sys.modules[modname] = mod
            spec.loader.exec_module(mod)
            cls = getattr(mod, "App")
            app = cls(self)
            app.app_id = meta["id"]
            app.title = meta.get("name", app.title)
            app.app_dir = d
        except Exception:
            self.app_error(None, "load " + meta.get("name", "?"))
            return
        self.push(app)

    # ------------------------------------------------------------ system
    def exit_to_es(self):
        """Leave Orion and show EmulationStation (retro games)."""
        if system.autostarted():
            system.run_root("systemctl start emulationstation 2>/dev/null || systemctl start emustation 2>/dev/null")
        self.exit_code = 0
        self.running = False

    def restart_orion(self):
        self.exit_code = 42  # run.sh restarts on 42
        self.running = False

    def system_menu(self):
        opts = ["Домой", "Перезапустить Орион", "Ретро-игры (EmulationStation)", "Перезагрузить", "Выключить"]

        def ch(i):
            if i == 0:
                self.home()
            elif i == 1:
                self.restart_orion()
            elif i == 2:
                self.exit_to_es()
            elif i == 3:
                self.shutdown_services()
                system.reboot()
            elif i == 4:
                self.shutdown_services()
                system.poweroff()
        self.menu("Орион OS", opts, ch, danger=(4,))

    def pause_menu(self, app):
        opts = ["Продолжить"] + (["Заново"] if app.can_restart else []) + ["Выйти"]

        def ch(i):
            name = opts[i]
            if name == "Заново":
                try:
                    app.restart()
                except Exception:
                    self.app_error(app, "restart")
            elif name == "Выйти":
                self.pop(app)
        self.menu(app.title, opts, ch)

    def shutdown_services(self):
        for s in list(self.services.values()):
            try:
                s.stop()
            except Exception:
                pass

    # ------------------------------------------------------------ drawing
    def draw_status(self, g):
        g.rect(0, 0, W, ui.STATUS_H, (8, 9, 16, 170))
        g.text(system.clock(), 12, 4, "b14", ui.TEXT)
        x = W - 12
        pct, chg = system.battery()
        # battery icon
        bw, bh = 24, 12
        bx = x - bw
        g.rrect(bx, 6, bw, bh, 3, (220, 224, 235))
        g.rrect(bx + 1, 7, bw - 2, bh - 2, 2, (8, 9, 16))
        g.rect(bx + bw, 9, 2, 6, (220, 224, 235))
        if pct is not None:
            col = ui.GOOD if (chg or pct > 30) else (ui.WARN if pct > 15 else ui.BAD)
            g.rect(bx + 3, 9, max(1, int((bw - 6) * pct / 100.0)), bh - 6, col)
            t = ("⚡" if False else "") + "%d%%" % pct
            g.text(t, bx - 6, 4, "b14", ui.TEXT, align="r")
            x = bx - 12 - g.measure(t, "b14")
        else:
            x = bx - 10
        if chg:
            g.text("+", bx + bw / 2, 1, "b16", (255, 255, 255), align="c")
        if system.wifi_up():
            cx, cy = x - 10, 17
            for i, r in enumerate((10, 6.5, 3)):
                g.circle(cx, cy, r, (220, 224, 235) if i % 2 == 0 else (8, 9, 16))
            g.rect(cx - 11, cy, 22, 12, (8, 9, 16, 255))
            x -= 26
        if "ai" in self.services and self.services["ai"].running():
            g.text("ИИ", x - 4, 4, "b14", ui.ACCENT2, align="r")

    # ------------------------------------------------------------ main loop
    def run(self, first_app):
        self.exit_code = 0
        self.push(first_app)
        if not self.input.loaded and not os.environ.get("ORION_SKIP_WIZARD"):
            import wizard
            self.push(wizard.Wizard(self))
        last = time.time()
        frame_dt = 1.0 / 30
        while self.running:
            now = time.time()
            dt = min(0.05, now - last)
            last = now
            if self.test:
                dt = 1.0 / 30
            inp = self.input
            inp.poll(dt)
            if self.test:
                self.test.step(self, dt)
            if inp.quit:
                break
            app = self.top()
            # global combo: hold SELECT+START ~1.2s -> system menu
            if inp.h("SELECT") and inp.h("START"):
                self.combo_t += dt
                if self.combo_t > 1.2:
                    self.combo_t = -10
                    self.system_menu()
            else:
                self.combo_t = 0.0
            try:
                if self.modals:
                    self.modals[-1].update(dt, inp)
                elif app is not None:
                    if app.fullscreen and app.pause_on_start and inp.p("START") and not inp.h("SELECT"):
                        self.pause_menu(app)
                    else:
                        app.update(dt, inp)
            except Exception:
                self.app_error(app if not self.modals else None, "update")
                if self.modals:
                    self.modals.pop()
            app = self.top()
            g = self.gfx
            g.begin()
            try:
                if app is not None:
                    app.draw(g)
            except Exception:
                self.app_error(app, "draw")
            if app is not None and not app.fullscreen:
                self.draw_status(g)
            for m in self.modals:
                try:
                    m.draw(g)
                except Exception:
                    log(traceback.format_exc())
                    self.modals.remove(m)
                    break
            self.toasts = ui.draw_toasts(g, self.toasts, dt)
            if self.fade > 0:
                g.rect(0, 0, W, H, (0, 0, 0, int(200 * self.fade)))
                self.fade = max(0.0, self.fade - dt * 7)
            if self.test:
                self.test.after_draw(self)
            g.end()
            fps = getattr(app, "fps", 30) if app else 30
            frame_dt = 1.0 / max(10, fps)
            spent = time.time() - now
            if spent < frame_dt and not self.test:
                sdl.Delay(int((frame_dt - spent) * 1000))
        self.shutdown_services()
        return self.exit_code


class TestRunner(object):
    """Scripted run for automatic checks: ORION_TEST=steps.json, ORION_SHOTS=dir."""

    def __init__(self, path, shots):
        with open(path, encoding="utf-8") as f:
            self.steps = json.load(f)
        self.i = 0
        self.wait = 0.0
        self.shots = shots
        self.pending_shot = None
        self.release = []

    def step(self, os_, dt):
        for b in self.release:
            os_.input.inject(b, False)
        self.release = []
        if self.wait > 0:
            self.wait -= dt
            return
        while self.i < len(self.steps):
            st = self.steps[self.i]
            self.i += 1
            kind = st[0]
            if kind == "wait":
                self.wait = st[1]
                return
            if kind == "sleep":
                time.sleep(st[1])
                continue
            if kind == "press":
                for b in st[1].split("+"):
                    os_.input.inject(b, True)
                    self.release.append(b)
                self.wait = st[2] if len(st) > 2 else 0.15
                return
            if kind == "hold":
                os_.input.inject(st[1], True)
                continue
            if kind == "up":
                os_.input.inject(st[1], False)
                continue
            if kind == "raw":
                os_.input.raw.append(tuple(st[1]))
                self.wait = 0.2
                return
            if kind == "shot":
                self.pending_shot = st[1]
                return
            if kind == "exec":
                exec(st[1], {"osys": os_, "system": system})
                continue
            if kind == "quit":
                os_.running = False
                return
        os_.running = False

    def after_draw(self, os_):
        if self.pending_shot:
            data = os_.gfx.read_frame()
            with open(os.path.join(self.shots, self.pending_shot + ".rgba"), "wb") as f:
                f.write(data)
            self.pending_shot = None


def main():
    log("Orion OS", system.VERSION, "python", sys.version.split()[0])
    osys = OS()
    t = os.environ.get("ORION_TEST")
    if t:
        osys.test = TestRunner(t, os.environ.get("ORION_SHOTS", "."))
    import home
    code = osys.run(home.Home(osys))
    try:
        sdl.Quit()
    except Exception:
        pass
    return code


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception:
        log("FATAL\n" + traceback.format_exc())
        sys.exit(1)
