# -*- coding: utf-8 -*-
"""Орион ИИ — offline chat. Runs llama.cpp's llama-server on the handheld
and talks to it over localhost. Works with no internet at all."""
import http.client
import json
import os
import re
import shutil
import stat
import subprocess
import threading
import time

import system
import ui
from orion import App, W, H

PORT = 8765
SYSTEM_PROMPT = (
    "Ты — Орион, дружелюбный помощник. Ты работаешь прямо на игровой приставке, без интернета. "
    "Отвечай на языке вопроса, коротко и понятно. "
    "Если просят решить пример или задачу — решай по шагам, а в конце напиши «Ответ: …». "
    "Если просят программу или игру на Python — напиши короткий рабочий код для консоли "
    "(print и input, только стандартная библиотека) в блоке ```python ... ```."
)
CHAT_FILE = os.path.join(system.DATA, "ai_chat.json")
QUICK = [
    ("Реши пример", "Реши пример: "),
    ("Объясни", "Объясни простыми словами: "),
    ("Игра на Python", "Напиши простую игру на Python: "),
    ("Переведи", "Переведи на английский: "),
]


def find_server():
    d = os.path.join(system.AIDIR, "bin")
    for name in ("llama-server", "llama-server.bin"):
        p = os.path.join(d, name)
        if os.path.isfile(p):
            return p
    # any subfolder (e.g. an unpacked release archive)
    for root, dirs, files in os.walk(system.AIDIR):
        if "llama-server" in files:
            return os.path.join(root, "llama-server")
    return None


def find_model(settings):
    d = os.path.join(system.AIDIR, "models")
    want = settings.get("ai_model")
    try:
        ms = sorted(f for f in os.listdir(d) if f.lower().endswith(".gguf"))
    except OSError:
        ms = []
    if want and want in ms:
        return os.path.join(d, want)
    return os.path.join(d, ms[0]) if ms else None


def runnable(path):
    """exFAT memory cards may not allow running programs; copy to home if needed."""
    if os.access(path, os.X_OK):
        try:
            subprocess.call([path, "--version"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20)
            return path
        except (OSError, subprocess.SubprocessError):
            pass
    home = os.path.expanduser("~/.orion")
    if not os.path.isdir(home):
        os.makedirs(home)
    dst = os.path.join(home, "llama-server")
    if not os.path.exists(dst) or os.path.getsize(dst) != os.path.getsize(path):
        shutil.copyfile(path, dst)
    os.chmod(dst, os.stat(dst).st_mode | stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH)
    return dst


class AIService(object):
    def __init__(self, os_):
        self.os = os_
        self.proc = None
        self.state = "off"
        self.error = ""
        self.t0 = 0.0
        self.log_path = os.path.join(system.DATA, "ai_log.txt")

    def running(self):
        return self.proc is not None and self.proc.poll() is None

    def start(self):
        if self.running():
            return True
        srv = find_server()
        model = find_model(self.os.settings)
        if not srv or not model:
            self.state = "missing"
            return False
        try:
            exe = runnable(srv)
        except Exception as e:
            self.state, self.error = "error", "не могу запустить: %s" % e
            return False
        s = self.os.settings
        # small batches keep memory low (the handheld has only 1 GB of RAM)
        args = [exe, "-m", model, "-c", str(s.get("ai_ctx")), "-t", str(s.get("ai_threads")),
                "-np", "1", "-b", "128", "-ub", "64",
                "--host", "127.0.0.1", "--port", str(PORT)]
        env = dict(os.environ)
        env["LD_LIBRARY_PATH"] = os.path.dirname(srv) + ":" + env.get("LD_LIBRARY_PATH", "")
        try:
            logf = open(self.log_path, "wb")
            self.proc = subprocess.Popen(args, stdout=logf, stderr=subprocess.STDOUT, env=env,
                                         cwd=os.path.dirname(srv))
        except Exception as e:
            self.state, self.error = "error", str(e)
            return False
        self.state = "loading"
        self.t0 = time.time()
        threading.Thread(target=self._wait_ready, daemon=True).start()
        return True

    def _wait_ready(self):
        while self.running():
            try:
                c = http.client.HTTPConnection("127.0.0.1", PORT, timeout=2)
                c.request("GET", "/health")
                r = c.getresponse()
                r.read()
                c.close()
                if r.status == 200:
                    self.state = "ready"
                    return
            except Exception:
                pass
            time.sleep(0.5)
        if self.state != "off":
            self.state = "error"
            self.error = self._log_tail()

    def _log_tail(self):
        try:
            with open(self.log_path, "rb") as f:
                data = f.read()[-600:].decode("utf-8", "replace")
            lines = [l for l in data.splitlines() if l.strip()]
            return lines[-1][:120] if lines else "сервер ИИ завершился"
        except Exception:
            return "сервер ИИ завершился"

    def stop(self):
        p = self.proc
        self.proc = None
        self.state = "off"
        if p and p.poll() is None:
            try:
                p.terminate()
                p.wait(timeout=3)
            except Exception:
                try:
                    p.kill()
                except Exception:
                    pass

    def chat(self, messages, on_token, on_done, cancel):
        """Streams the answer. Runs in a thread."""
        def work():
            s = self.os.settings
            body = json.dumps({"messages": messages, "stream": True, "temperature": 0.4, "top_p": 0.9,
                               "max_tokens": int(s.get("ai_max_tokens")), "cache_prompt": True,
                               "repeat_penalty": 1.1}).encode("utf-8")
            err = None
            try:
                c = http.client.HTTPConnection("127.0.0.1", PORT, timeout=600)
                c.request("POST", "/v1/chat/completions", body, {"Content-Type": "application/json"})
                r = c.getresponse()
                if r.status != 200:
                    err = "ошибка сервера %d" % r.status
                else:
                    buf = b""
                    while not cancel.is_set():
                        chunk = r.read1(512) if hasattr(r, "read1") else r.read(64)
                        if not chunk:
                            break
                        buf += chunk
                        while b"\n" in buf:
                            line, buf = buf.split(b"\n", 1)
                            line = line.strip()
                            if not line.startswith(b"data:"):
                                continue
                            data = line[5:].strip()
                            if data == b"[DONE]":
                                cancel.set()
                                break
                            try:
                                obj = json.loads(data.decode("utf-8"))
                                delta = obj["choices"][0].get("delta", {}).get("content")
                                if delta:
                                    on_token(delta)
                            except Exception:
                                pass
                c.close()
            except Exception as e:
                err = str(e) or e.__class__.__name__
            on_done(err)
        threading.Thread(target=work, daemon=True).start()


def service(os_):
    s = os_.services.get("ai")
    if s is None:
        s = AIService(os_)
        os_.services["ai"] = s
    return s


def extract_code(text):
    blocks = re.findall(r"```(?:python|py|Python)?[ \t]*\n(.*?)```", text, re.S)
    if blocks:
        return blocks[-1].strip("\n")
    return None


class AIApp(App):
    title = "Орион ИИ"
    ask_on_open = False

    def open(self):
        self.svc = service(self.os)
        self.msgs = system.load_json(CHAT_FILE, [])
        self.busy = False
        self.cancel = threading.Event()
        self.scroll = 0.0
        self.follow = True
        self.chip = -1          # -1: input bar, 0..3 quick chips
        self.t_start = 0.0
        self.ntok = 0
        self.speed = 0.0
        self.lock = threading.Lock()
        self.pending = []
        self.layout_cache = None
        self.svc.start()
        if self.ask_on_open and self.svc.state in ("loading", "ready"):
            self.ask("")

    def close_app(self):
        self.cancel.set()
        if not self.os.settings.get("ai_keep_loaded"):
            self.svc.stop()
        self.save_chat()

    def save_chat(self):
        try:
            system.save_json(CHAT_FILE, self.msgs[-40:])
        except Exception:
            pass

    # ------------------------------------------------------------ chat
    def ask(self, prefix):
        def done(text):
            text = text.strip()
            if text:
                self.send(text)
        self.os.keyboard("Вопрос для Ориона", prefix, done)

    def send(self, text):
        if self.busy:
            return
        self.msgs.append({"role": "user", "content": text})
        self.msgs.append({"role": "assistant", "content": ""})
        self.follow = True
        self.layout_cache = None
        if self.svc.state != "ready":
            self.waiting_send = True
            return
        self._go()

    def _go(self):
        self.waiting_send = False
        self.busy = True
        self.cancel = threading.Event()
        self.t_start = time.time()
        self.ntok = 0
        hist = [m for m in self.msgs[:-1] if m["content"]][-8:]
        msgs = [{"role": "system", "content": SYSTEM_PROMPT}] + hist
        self.svc.chat(msgs, self._tok, self._done, self.cancel)

    def _tok(self, t):
        with self.lock:
            self.pending.append(t)

    def _done(self, err):
        with self.lock:
            self.pending.append(("__done__", err))

    def update(self, dt, inp):
        # pull streamed tokens
        with self.lock:
            pend, self.pending = self.pending, []
        for p in pend:
            if isinstance(p, tuple):
                self.busy = False
                if p[1] and self.msgs and self.msgs[-1]["role"] == "assistant":
                    self.msgs[-1]["content"] += "\n[ошибка: %s]" % p[1]
                if self.msgs and self.msgs[-1]["role"] == "assistant" and not self.msgs[-1]["content"].strip():
                    self.msgs[-1]["content"] = "(нет ответа)"
                self.save_chat()
                self.os.sound("score")
            else:
                self.msgs[-1]["content"] += p
                self.ntok += 1
            self.layout_cache = None
        if self.busy and self.ntok:
            self.speed = self.ntok / max(0.1, time.time() - self.t_start)
        if getattr(self, "waiting_send", False) and self.svc.state == "ready":
            self._go()
        if getattr(self, "waiting_send", False) and self.svc.state in ("error", "missing"):
            self.waiting_send = False
            if self.msgs and self.msgs[-1]["role"] == "assistant":
                self.msgs.pop()
        # input
        if inp.p("B"):
            if self.busy:
                self.cancel.set()
                self.os.toast("Остановлено")
            else:
                self.os.sound("back")
                self.close()
            return
        if self.svc.state in ("missing", "error"):
            if inp.p("A") and self.svc.state == "error":
                self.svc.stop()
                self.svc.start()
            return
        if inp.nav("UP"):
            self.scroll -= 60
            self.follow = False
        elif inp.nav("DOWN"):
            self.scroll += 60
        elif inp.nav("LEFT"):
            self.chip = max(-1, self.chip - 1)
            self.os.sound("move")
        elif inp.nav("RIGHT"):
            self.chip = min(len(QUICK) - 1, self.chip + 1)
            self.os.sound("move")
        elif inp.p("A") and not self.busy:
            self.os.sound("select")
            self.ask(QUICK[self.chip][1] if self.chip >= 0 else "")
        elif inp.p("Y") and not self.busy:
            def clear():
                self.msgs = []
                self.layout_cache = None
                self.save_chat()
            self.os.confirm("Новый разговор?", "Старые сообщения удалятся.", clear, yes="Очистить")
        elif inp.p("X") and not self.busy:
            self.save_code()

    def save_code(self):
        for m in reversed(self.msgs):
            if m["role"] == "assistant":
                code = extract_code(m["content"])
                if code:
                    name = "ai_" + time.strftime("%m%d_%H%M%S") + ".py"
                    with open(os.path.join(system.PYDIR, name), "w", encoding="utf-8") as f:
                        f.write("# Название: Код от Ориона " + time.strftime("%d.%m %H:%M") + "\n" + code + "\n")
                    self.os.toast("Сохранено в Python: " + name, ui.GOOD, 3)
                    self.os.sound("win")
                    return
        self.os.toast("В ответе нет кода Python", ui.WARN)

    # ------------------------------------------------------------ drawing
    def layout(self, g, width):
        """Pre-wrap messages into drawable rows: (kind, text, role)."""
        if self.layout_cache and self.layout_cache[0] == len(self.msgs) and self.layout_cache[1] == sum(len(m["content"]) for m in self.msgs):
            return self.layout_cache[2]
        rows = []
        for m in self.msgs:
            role = m["role"]
            content = m["content"] or ("…" if role == "assistant" else "")
            parts = re.split(r"(```[^\n]*\n.*?(?:```|$))", content, flags=re.S)
            bubble = []
            for part in parts:
                if part.startswith("```"):
                    code = re.sub(r"^```[^\n]*\n", "", part)
                    code = code[:-3] if code.endswith("```") else code
                    for ln in code.rstrip("\n").split("\n"):
                        for wl in g.wrap(ln.replace("\t", "    "), "m13", width - 40) or [""]:
                            bubble.append(("code", wl))
                else:
                    txt = part.strip("\n")
                    if not txt:
                        continue
                    for wl in g.wrap(txt, "r16", width - 40):
                        bubble.append(("text", wl))
            rows.append((role, bubble))
        self.layout_cache = (len(self.msgs), sum(len(m["content"]) for m in self.msgs), rows)
        return rows

    def draw(self, g):
        ui.background(g, (24, 18, 48), (8, 8, 18))
        st = self.svc.state
        if st == "loading":
            right = "загружаю мозг… %d с" % int(time.time() - self.svc.t0)
        elif st == "ready":
            right = ("думает… %.1f слов/с" % self.speed) if self.busy else "готов · офлайн"
        elif st == "missing":
            right = "не установлен"
        else:
            right = "ошибка"
        ui.header(g, "Орион ИИ", self.os.icon("ai"), right)
        if st == "missing":
            self.draw_missing(g)
            return
        if st == "error":
            g.text("ИИ не запустился", W / 2, 150, "b26", ui.BAD, align="c")
            for i, ln in enumerate(g.wrap(self.svc.error or "", "r14", 560)[:4]):
                g.text(ln, W / 2, 196 + i * 20, "r14", ui.SUB, align="c")
            g.text("Часто помогает: закрыть игры и ИИ, перезапустить Орион.", W / 2, 300, "r16", ui.SUB, align="c")
            g.text("A — попробовать снова", W / 2, 340, "b16", ui.ACCENT2, align="c")
            ui.hints(g, [("A", "Снова"), ("B", "Назад")])
            return
        top, bottom = 76, H - 30 - 86
        area_h = bottom - top
        rows = self.layout(g, 470)
        # measure total height
        lh, ch = g.line_h("r16"), g.line_h("m13")
        heights = []
        for role, bubble in rows:
            hh = 16 + sum(lh if k == "text" else ch for k, _ in bubble)
            heights.append(hh)
        total = sum(heights) + 10 * len(heights)
        maxs = max(0, total - area_h + 8)
        if self.follow:
            self.scroll = maxs
        self.scroll = max(0, min(self.scroll, maxs))
        if self.scroll >= maxs - 1:
            self.follow = True
        g.clip(0, top, W, area_h)
        y = top + 6 - self.scroll
        if not rows:
            g.text("Привет! Я Орион — ИИ, который работает без интернета.", W / 2, top + 60, "b16", ui.TEXT, align="c")
            g.text("Спроси что угодно: пример по математике, факт, перевод,", W / 2, top + 96, "r16", ui.SUB, align="c")
            g.text("или попроси написать маленькую игру на Python.", W / 2, top + 118, "r16", ui.SUB, align="c")
            if st == "loading":
                g.text("Первый запуск модели занимает 10–40 секунд.", W / 2, top + 170, "r14", ui.WARN, align="c")
        for (role, bubble), hh in zip(rows, heights):
            if y + hh > top - 20 and y < bottom + 20:
                bw = 16 + max([g.measure(t, "r16" if k == "text" else "m13") for k, t in bubble] + [20])
                bw = min(500, bw + 8)
                x = W - 16 - bw if role == "user" else 16
                col = (88, 70, 200) if role == "user" else (40, 44, 68)
                g.rrect(x, y, bw, hh, 14, col)
                yy = y + 8
                for k, t in bubble:
                    if k == "code":
                        g.rect(x + 6, yy, bw - 12, ch, (16, 18, 28))
                        g.text(t, x + 12, yy, "m13", (150, 240, 160))
                        yy += ch
                    else:
                        g.text(t, x + 12, yy, "r16", (255, 255, 255))
                        yy += lh
            y += hh + 10
        g.unclip()
        if self.busy:
            dots = "•" * (1 + int(time.time() * 3) % 3)
            g.text(dots, 30, bottom - 4, "b20", ui.ACCENT2)
        # quick chips + input bar
        cy = bottom + 6
        x = 16
        for i, (lab, _) in enumerate(QUICK):
            tw = g.measure(lab, "b14") + 22
            sel = self.chip == i
            g.rrect(x, cy, tw, 26, 13, ui.ACCENT2 if sel else (255, 255, 255, 26))
            g.text(lab, x + tw / 2, cy + 5, "b14", (10, 20, 30) if sel else ui.SUB, align="c")
            x += tw + 8
        iy = cy + 34
        sel = self.chip == -1
        if sel:
            g.rrect(13, iy - 3, W - 26, 46, 23, (255, 255, 255, 200))
        g.rrect(16, iy, W - 32, 40, 20, (30, 30, 52))
        g.text("Нажми A, чтобы спросить…" if not self.busy else "Орион отвечает… (B — стоп)", 36, iy + 10, "r16",
               ui.SUB if not self.busy else ui.ACCENT2)
        hs = [("A", "Спросить"), ("◀/▶", "Подсказки"), ("X", "Код в Python"), ("Y", "Новый"), ("B", "Стоп" if self.busy else "Назад")]
        ui.hints(g, hs)

    def draw_missing(self, g):
        g.image(self.os.icon("ai"), W / 2 - 40, 90, 80, 80)
        g.text("Мозг ИИ ещё не установлен", W / 2, 186, "b20", ui.TEXT, align="c")
        lines = [
            "Нужны два файла на карте памяти:",
            "orion/ai/bin/llama-server  — программа",
            "orion/ai/models/*.gguf  — сама модель (~400 МБ)",
            "",
            "Готовый архив Орион OS с ИИ собирается на GitHub —",
            "в нём эти файлы уже лежат на своих местах.",
        ]
        for i, ln in enumerate(lines):
            g.text(ln, W / 2, 226 + i * 24, "r16" if i not in (1, 2) else "m15", ui.SUB if i not in (1, 2) else ui.ACCENT2, align="c")
        ui.hints(g, [("B", "Назад")])
