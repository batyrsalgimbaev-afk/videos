# -*- coding: utf-8 -*-
"""Device helpers: folders, settings, battery, clock, power, brightness."""
import json
import os
import subprocess
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data")
APPS = os.path.join(ROOT, "apps")
STORE = os.path.join(ROOT, "store")
PYDIR = os.path.join(ROOT, "python")
AIDIR = os.path.join(ROOT, "ai")
VERSION = "1.0"

for _d in (DATA, APPS, PYDIR, os.path.join(DATA, "saves"), os.path.join(DATA, "notes")):
    if not os.path.isdir(_d):
        try:
            os.makedirs(_d)
        except OSError:
            pass

DEFAULTS = {
    "sound": True,
    "rotation": 0,
    "wallpaper": "orion",
    "ai_threads": 4,
    "ai_ctx": 2048,
    "ai_max_tokens": 400,
    "ai_keep_loaded": True,
    "ai_model": "",
    "market_url": "",
    "clock24": True,
}


def load_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)
    try:
        os.sync()  # SD cards on handhelds lose data if power is cut
    except Exception:
        pass


class Settings(object):
    def __init__(self):
        self.path = os.path.join(DATA, "settings.json")
        self.d = dict(DEFAULTS)
        self.d.update(load_json(self.path, {}))

    def get(self, k):
        return self.d.get(k, DEFAULTS.get(k))

    def set(self, k, v):
        self.d[k] = v
        try:
            save_json(self.path, self.d)
        except Exception:
            pass


# ----------------------------------------------------------------- battery
_BAT = None


def _find_battery():
    base = "/sys/class/power_supply"
    try:
        for n in sorted(os.listdir(base)):
            p = os.path.join(base, n)
            if os.path.exists(os.path.join(p, "capacity")):
                return p
    except OSError:
        pass
    return ""


def battery():
    """(percent or None, charging bool)"""
    global _BAT
    if _BAT is None:
        _BAT = _find_battery()
    if not _BAT:
        return None, False
    try:
        with open(os.path.join(_BAT, "capacity")) as f:
            cap = int(f.read().strip())
        st = ""
        try:
            with open(os.path.join(_BAT, "status")) as f:
                st = f.read().strip()
        except OSError:
            pass
        return max(0, min(100, cap)), st in ("Charging", "Full")
    except Exception:
        return None, False


def wifi_up():
    for n in ("wlan0", "wlan1"):
        try:
            with open("/sys/class/net/%s/operstate" % n) as f:
                if f.read().strip() == "up":
                    return True
        except OSError:
            pass
    return False


MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа",
          "сентября", "октября", "ноября", "декабря"]
DAYS = ["понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье"]


def clock():
    t = time.localtime()
    return "%02d:%02d" % (t.tm_hour, t.tm_min)


def date_text():
    t = time.localtime()
    return "%s, %d %s" % (DAYS[t.tm_wday], t.tm_mday, MONTHS[t.tm_mon - 1])


# ----------------------------------------------------------------- memory / disk
def meminfo():
    tot = avail = 0
    try:
        with open("/proc/meminfo") as f:
            for ln in f:
                if ln.startswith("MemTotal:"):
                    tot = int(ln.split()[1]) // 1024
                elif ln.startswith("MemAvailable:"):
                    avail = int(ln.split()[1]) // 1024
    except Exception:
        pass
    return tot, avail


def disk_free(path=ROOT):
    try:
        st = os.statvfs(path)
        return st.f_bavail * st.f_frsize // (1024 * 1024), st.f_blocks * st.f_frsize // (1024 * 1024)
    except Exception:
        return 0, 0


def ip_address():
    try:
        out = subprocess.check_output(["hostname", "-I"], stderr=subprocess.DEVNULL, timeout=2)
        s = out.decode().strip().split()
        return s[0] if s else ""
    except Exception:
        return ""


# ----------------------------------------------------------------- brightness
def _backlight():
    base = "/sys/class/backlight"
    try:
        for n in sorted(os.listdir(base)):
            return os.path.join(base, n)
    except OSError:
        pass
    return ""


def get_brightness():
    b = _backlight()
    if not b:
        return None
    try:
        with open(os.path.join(b, "brightness")) as f:
            cur = int(f.read())
        with open(os.path.join(b, "max_brightness")) as f:
            mx = int(f.read())
        return int(round(100.0 * cur / max(1, mx)))
    except Exception:
        return None


def set_brightness(pct):
    b = _backlight()
    if not b:
        return False
    try:
        with open(os.path.join(b, "max_brightness")) as f:
            mx = int(f.read())
        val = max(1, int(mx * pct / 100.0))
        path = os.path.join(b, "brightness")
        try:
            with open(path, "w") as f:
                f.write(str(val))
            return True
        except OSError:
            r = subprocess.call(["sudo", "-n", "sh", "-c", "echo %d > %s" % (val, path)],
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=3)
            return r == 0
    except Exception:
        return False


# ----------------------------------------------------------------- power
def run_root(cmd):
    """Run a shell command as root if possible (ArkOS allows passwordless sudo)."""
    try:
        if os.geteuid() == 0:
            return subprocess.call(["sh", "-c", cmd], timeout=20)
        return subprocess.call(["sudo", "-n", "sh", "-c", cmd], timeout=20)
    except Exception:
        return 1


def poweroff():
    os.sync()
    run_root("poweroff")


def reboot():
    os.sync()
    run_root("reboot")


def autostarted():
    return os.environ.get("ORION_AUTOSTART") == "1"


def tool(name):
    return os.path.join(ROOT, "tools", name)


def autostart_enabled():
    if not os.path.exists("/etc/systemd/system/orion.service"):
        return False
    try:
        return subprocess.call(["systemctl", "is-enabled", "--quiet", "orion.service"],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=5) == 0
    except Exception:
        return False
