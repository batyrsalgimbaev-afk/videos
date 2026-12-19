# -*- coding: utf-8 -*-
import math

import ui
from orion import App, W, H

KEYS = [
    ["C", "(", ")", "÷", "√"],
    ["7", "8", "9", "×", "^"],
    ["4", "5", "6", "−", "%"],
    ["1", "2", "3", "+", "π"],
    ["0", ".", "⌫", "=", "Ans"],
]


class CalcError(Exception):
    pass


class Parser(object):
    def __init__(self, s, ans):
        self.toks = self.lex(s)
        self.i = 0
        self.ans = ans

    def lex(self, s):
        out = []
        i = 0
        s = s.replace("×", "*").replace("÷", "/").replace("−", "-")
        while i < len(s):
            ch = s[i]
            if ch.isspace():
                i += 1
            elif ch.isdigit() or ch == ".":
                j = i
                while j < len(s) and (s[j].isdigit() or s[j] == "."):
                    j += 1
                try:
                    out.append(("n", float(s[i:j])))
                except ValueError:
                    raise CalcError()
                i = j
            elif s.startswith("Ans", i):
                out.append(("ans", 0))
                i += 3
            elif ch in "+-*/^()%√π":
                out.append((ch, 0))
                i += 1
            else:
                raise CalcError()
        return out

    def peek(self):
        return self.toks[self.i][0] if self.i < len(self.toks) else None

    def take(self):
        t = self.toks[self.i]
        self.i += 1
        return t

    def parse(self):
        v = self.expr()
        if self.i != len(self.toks):
            raise CalcError()
        return v

    def expr(self):
        v = self.term()
        while self.peek() in ("+", "-"):
            op = self.take()[0]
            r = self.term()
            v = v + r if op == "+" else v - r
        return v

    def term(self):
        v = self.unary()
        while True:
            p = self.peek()
            if p in ("*", "/"):
                self.take()
                r = self.unary()
                if p == "/":
                    if r == 0:
                        raise CalcError("div0")
                    v = v / r
                else:
                    v = v * r
            elif p in ("n", "(", "π", "√", "ans"):   # implicit multiply: 2π, 3(4)
                v = v * self.unary()
            else:
                return v

    def unary(self):
        if self.peek() == "-":
            self.take()
            return -self.unary()
        if self.peek() == "+":
            self.take()
            return self.unary()
        return self.power()

    def power(self):
        b = self.postfix()
        if self.peek() == "^":
            self.take()
            e = self.unary()
            try:
                return math.pow(b, e)
            except (OverflowError, ValueError):
                raise CalcError()
        return b

    def postfix(self):
        v = self.primary()
        while self.peek() == "%":
            self.take()
            v = v / 100.0
        return v

    def primary(self):
        p = self.peek()
        if p is None:
            raise CalcError()
        t = self.take()
        if p == "n":
            return t[1]
        if p == "π":
            return math.pi
        if p == "ans":
            return self.ans
        if p == "√":
            v = self.unary() if self.peek() != "(" else self.primary()
            if v < 0:
                raise CalcError()
            return math.sqrt(v)
        if p == "(":
            v = self.expr()
            if self.peek() == ")":
                self.take()
            return v
        raise CalcError()


def fmt(v):
    if v != v or abs(v) == float("inf"):
        return "Ошибка"
    if abs(v - round(v)) < 1e-10 and abs(v) < 1e15:
        return str(int(round(v)))
    s = "%.10g" % v
    return s.replace("e+", "e")


class Calc(App):
    title = "Калькулятор"

    def open(self):
        self.expr = ""
        self.result = ""
        self.ans = 0.0
        self.r, self.c = 4, 3
        self.hist = []

    def press(self, k):
        if k == "C":
            self.expr, self.result = "", ""
        elif k == "⌫":
            self.expr = self.expr[:-3] if self.expr.endswith("Ans") else self.expr[:-1]
        elif k == "=":
            self.calc(final=True)
            return
        else:
            if self.result and self.expr == "" and k in "+−×÷^%":
                self.expr = "Ans"
            self.expr += k
        self.calc(final=False)

    def calc(self, final):
        if not self.expr:
            self.result = ""
            return
        try:
            v = Parser(self.expr, self.ans).parse()
            out = fmt(v)
            if final:
                self.hist.append(self.expr + " = " + out)
                self.hist = self.hist[-3:]
                self.ans = v
                self.expr = ""
                self.os.sound("score")
            self.result = out
        except CalcError as e:
            if final:
                self.result = "На 0 делить нельзя" if str(e) == "div0" else "Ошибка"
                self.os.sound("error")
            else:
                self.result = ""
        except Exception:
            self.result = "Ошибка" if final else ""

    def update(self, dt, inp):
        if inp.p("B"):
            if self.expr:
                self.press("⌫")
            else:
                self.os.sound("back")
                self.close()
            return
        if inp.nav("LEFT"):
            self.c = (self.c - 1) % 5
        elif inp.nav("RIGHT"):
            self.c = (self.c + 1) % 5
        elif inp.nav("UP"):
            self.r = (self.r - 1) % 5
        elif inp.nav("DOWN"):
            self.r = (self.r + 1) % 5
        elif inp.p("A"):
            self.os.sound("blip")
            self.press(KEYS[self.r][self.c])
        elif inp.p("START"):
            self.press("=")
        elif inp.p("Y"):
            self.press("C")
        elif inp.p("X"):
            self.press("Ans")

    def draw(self, g):
        ui.background(g, (26, 28, 36), (12, 13, 18))
        # display
        g.rrect(16, 32, W - 32, 122, 18, (18, 34, 30))
        y = 44
        for h in self.hist[-2:]:
            g.text(h, W - 36, y, "r14", (110, 160, 140), align="r", max_w=W - 80)
            y += 18
        g.text(self.expr or ("" if self.result else "0"), W - 36, 80, "b26", (200, 255, 225), align="r", max_w=W - 80)
        if self.result:
            g.text("= " + self.result, W - 36, 118, "b20", (120, 230, 170), align="r", max_w=W - 80)
        # keys
        kw, kh, gx, gy = 112, 48, 8, 6
        x0 = (W - (5 * kw + 4 * gx)) / 2
        y0 = 164
        for ri, row in enumerate(KEYS):
            for ci, k in enumerate(row):
                x = x0 + ci * (kw + gx)
                yy = y0 + ri * (kh + gy)
                sel = ri == self.r and ci == self.c
                if k == "=":
                    col = (255, 150, 40)
                elif k in "÷×−+^%√π" or k == "Ans":
                    col = (64, 70, 92)
                elif k in ("C", "⌫", "(", ")"):
                    col = (86, 70, 90)
                else:
                    col = (46, 50, 64)
                if sel:
                    g.rrect(x - 3, yy - 3, kw + 6, kh + 6, 16, (255, 255, 255))
                g.rrect(x, yy, kw, kh, 14, col)
                g.text(k, x + kw / 2, yy + 12, "b20", (255, 255, 255), align="c")
        ui.hints(g, [("A", "Нажать"), ("B", "Стереть"), ("Y", "Сброс"), ("START", "=")])
