# -*- coding: utf-8 -*-
"""Orion OS drawing layer: rectangles, rounded rectangles, circles, images and
anti-aliased text, all on top of the SDL2 renderer. Every app draws in a fixed
640x480 space; the frame is then scaled/rotated to the real screen."""
import ctypes
import json
import os
import struct
import zlib
from collections import OrderedDict

import sdl

W, H = 640, 480
HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(os.path.dirname(HERE), "assets")


class Image(object):
    __slots__ = ("tex", "w", "h")

    def __init__(self, tex, w, h):
        self.tex, self.w, self.h = tex, w, h


def read_oimg(path):
    with open(path, "rb") as f:
        data = f.read()
    if data[:4] != b"OIMG":
        raise ValueError("bad image " + path)
    w, h = struct.unpack_from("<HH", data, 4)
    return w, h, zlib.decompress(data[8:])


class Font(object):
    def __init__(self, gfx, name):
        with open(os.path.join(ASSETS, "fonts", name + ".json"), encoding="utf-8") as f:
            info = json.load(f)
        with open(os.path.join(ASSETS, "fonts", name + ".z"), "rb") as f:
            alpha = zlib.decompress(f.read())
        self.name = name
        self.ascent = info["ascent"]
        self.line = info["line"]
        self.size = info["size"]
        self.glyphs = {}
        for k, v in info["glyphs"].items():
            self.glyphs[int(k)] = v
        self.fallback = self.glyphs.get(ord("?"))
        aw, ah = info["w"], info["h"]
        rgba = bytearray(aw * ah * 4)
        rgba[0::4] = b"\xff" * (aw * ah)
        rgba[1::4] = b"\xff" * (aw * ah)
        rgba[2::4] = b"\xff" * (aw * ah)
        rgba[3::4] = alpha
        self.atlas = gfx.texture_from_rgba(aw, ah, bytes(rgba))
        self._wcache = {}

    def glyph(self, ch):
        g = self.glyphs.get(ord(ch))
        return g if g is not None else self.fallback

    def width(self, s):
        c = self._wcache.get(s)
        if c is not None:
            return c
        w = 0.0
        gl = self.glyphs
        fb = self.fallback
        for ch in s:
            g = gl.get(ord(ch), fb)
            w += g[6]
        w = int(w + 0.999)
        if len(self._wcache) > 4000:
            self._wcache.clear()
        self._wcache[s] = w
        return w


class Gfx(object):
    def __init__(self, rotation=0, title=b"Orion OS"):
        sdl.SetHint(b"SDL_RENDER_SCALE_QUALITY", b"1")
        sdl.SetHint(b"SDL_VIDEO_X11_NET_WM_BYPASS_COMPOSITOR", b"0")
        if sdl.InitSubSystem(sdl.INIT_VIDEO) != 0:
            raise RuntimeError("SDL video init failed: " + sdl.error())
        windowed = os.environ.get("ORION_WINDOW") or os.environ.get("SDL_VIDEODRIVER") in ("offscreen", "dummy", "x11", "wayland")
        mode = sdl.DisplayMode()
        dw, dh = W, H
        if not windowed and sdl.GetDesktopDisplayMode(0, ctypes.byref(mode)) == 0 and mode.w > 0:
            dw, dh = mode.w, mode.h
        flags = sdl.WINDOW_SHOWN | (0 if windowed else sdl.WINDOW_FULLSCREEN)
        if windowed and os.environ.get("ORION_WINDOW") == "2":
            dw, dh = W * 2, H * 2
        self.window = sdl.CreateWindow(title, sdl.WINDOWPOS_UNDEFINED, sdl.WINDOWPOS_UNDEFINED, dw, dh, flags)
        if not self.window:
            self.window = sdl.CreateWindow(title, sdl.WINDOWPOS_UNDEFINED, sdl.WINDOWPOS_UNDEFINED, 0, 0,
                                           sdl.WINDOW_SHOWN | sdl.WINDOW_FULLSCREEN_DESKTOP)
        if not self.window:
            raise RuntimeError("SDL window failed: " + sdl.error())
        sdl.ShowCursor(0)
        self.r = None
        for fl in (sdl.RENDERER_ACCELERATED | sdl.RENDERER_PRESENTVSYNC | sdl.RENDERER_TARGETTEXTURE,
                   sdl.RENDERER_ACCELERATED | sdl.RENDERER_TARGETTEXTURE,
                   sdl.RENDERER_SOFTWARE | sdl.RENDERER_TARGETTEXTURE,
                   0):
            self.r = sdl.CreateRenderer(self.window, -1, fl)
            if self.r:
                break
        if not self.r:
            raise RuntimeError("SDL renderer failed: " + sdl.error())
        info = sdl.RendererInfo()
        sdl.GetRendererInfo(self.r, ctypes.byref(info))
        self.renderer_name = (info.name or b"?").decode("ascii", "replace")
        ow, oh = ctypes.c_int(), ctypes.c_int()
        sdl.GetRendererOutputSize(self.r, ctypes.byref(ow), ctypes.byref(oh))
        self.out_w, self.out_h = ow.value or dw, oh.value or dh
        self.targets = bool(sdl.RenderTargetSupported(self.r))
        self.screen = None
        if self.targets:
            self.screen = sdl.CreateTexture(self.r, sdl.PIXELFORMAT_ABGR8888, sdl.TEXTUREACCESS_TARGET, W, H)
            if not self.screen:
                self.targets = False
        if not self.targets:
            sdl.RenderSetLogicalSize(self.r, W, H)
        self.rotation = 0
        self.set_rotation(rotation)
        self._r1 = sdl.Rect()
        self._r2 = sdl.Rect()
        self._pt = sdl.Point()
        self._clip = None
        self._images = {}
        self.fonts = {}
        self._tcache = OrderedDict()
        self.circle_img = self.load(os.path.join(ASSETS, "circle.oimg"))
        self.glow_img = self.load(os.path.join(ASSETS, "glow.oimg"))
        self.shade_img = self.load(os.path.join(ASSETS, "shade.oimg"))
        self.white = self.texture_from_rgba(4, 4, b"\xff" * 64)

    # ------------------------------------------------------------ setup
    def set_rotation(self, deg):
        deg = int(deg) % 360
        if not self.targets:
            deg = 0
        self.rotation = deg
        ow, oh = self.out_w, self.out_h
        sw, sh = (W, H) if deg in (0, 180) else (H, W)
        scale = min(float(ow) / sw, float(oh) / sh)
        vw, vh = int(sw * scale), int(sh * scale)
        # destination rect for the *unrotated* texture centred on screen
        tw, th = (vw, vh) if deg in (0, 180) else (vh, vw)
        self._dst = (int((ow - tw) / 2), int((oh - th) / 2), tw, th)

    def texture_from_rgba(self, w, h, data):
        t = sdl.CreateTexture(self.r, sdl.PIXELFORMAT_ABGR8888, sdl.TEXTUREACCESS_STATIC, w, h)
        if not t:
            raise RuntimeError("texture failed: " + sdl.error())
        buf = ctypes.create_string_buffer(data, len(data))
        sdl.UpdateTexture(t, None, buf, w * 4)
        sdl.SetTextureBlendMode(t, sdl.BLENDMODE_BLEND)
        return t

    def load(self, path):
        img = self._images.get(path)
        if img is None:
            w, h, data = read_oimg(path)
            img = Image(self.texture_from_rgba(w, h, data), w, h)
            self._images[path] = img
        return img

    def image_from_rgba(self, w, h, data):
        return Image(self.texture_from_rgba(w, h, data), w, h)

    def free(self, img):
        if img is not None and img.tex:
            sdl.DestroyTexture(img.tex)
            img.tex = None
        for k, v in list(self._images.items()):
            if v is img:
                del self._images[k]

    def font(self, name):
        f = self.fonts.get(name)
        if f is None:
            f = Font(self, name)
            self.fonts[name] = f
        return f

    # ------------------------------------------------------------ frame
    def begin(self):
        if self.targets:
            sdl.SetRenderTarget(self.r, self.screen)
        self._clip = None
        sdl.RenderSetClipRect(self.r, None)
        sdl.SetRenderDrawBlendMode(self.r, sdl.BLENDMODE_NONE)
        sdl.SetRenderDrawColor(self.r, 0, 0, 0, 255)
        sdl.RenderClear(self.r)
        sdl.SetRenderDrawBlendMode(self.r, sdl.BLENDMODE_BLEND)

    def end(self):
        if self.targets:
            sdl.SetRenderTarget(self.r, None)
            sdl.SetRenderDrawColor(self.r, 0, 0, 0, 255)
            sdl.RenderClear(self.r)
            d = self._r2
            d.x, d.y, d.w, d.h = self._dst
            sdl.SetTextureBlendMode(self.screen, sdl.BLENDMODE_NONE)
            if self.rotation:
                sdl.RenderCopyEx(self.r, self.screen, None, ctypes.byref(d), float(self.rotation), None, 0)
            else:
                sdl.RenderCopy(self.r, self.screen, None, ctypes.byref(d))
        sdl.RenderPresent(self.r)

    def read_frame(self):
        """Raw RGBA bytes of the current 640x480 frame (call before end())."""
        buf = ctypes.create_string_buffer(W * H * 4)
        sdl.RenderReadPixels(self.r, None, sdl.PIXELFORMAT_ABGR8888, buf, W * 4)
        return buf.raw

    # ------------------------------------------------------------ helpers
    def _col(self, c):
        if len(c) == 3:
            return c[0], c[1], c[2], 255
        return c

    def clip(self, x, y, w, h):
        self._clip = (int(x), int(y), int(w), int(h))
        r = self._r1
        r.x, r.y, r.w, r.h = self._clip
        sdl.RenderSetClipRect(self.r, ctypes.byref(r))

    def unclip(self):
        self._clip = None
        sdl.RenderSetClipRect(self.r, None)

    def _restore_clip(self):
        if self._clip:
            r = self._r1
            r.x, r.y, r.w, r.h = self._clip
            sdl.RenderSetClipRect(self.r, ctypes.byref(r))

    # ------------------------------------------------------------ shapes
    def clear(self, c):
        r, g, b, a = self._col(c)
        sdl.SetRenderDrawColor(self.r, r, g, b, 255)
        sdl.RenderClear(self.r)

    def rect(self, x, y, w, h, c):
        if w <= 0 or h <= 0:
            return
        r, g, b, a = self._col(c)
        sdl.SetRenderDrawColor(self.r, r, g, b, a)
        rc = self._r1
        rc.x, rc.y, rc.w, rc.h = int(x), int(y), int(w), int(h)
        sdl.RenderFillRect(self.r, ctypes.byref(rc))

    def frame(self, x, y, w, h, c, t=2):
        self.rect(x, y, w, t, c)
        self.rect(x, y + h - t, w, t, c)
        self.rect(x, y + t, t, h - 2 * t, c)
        self.rect(x + w - t, y + t, t, h - 2 * t, c)

    def circle(self, cx, cy, rad, c):
        if rad <= 0:
            return
        r, g, b, a = self._col(c)
        t = self.circle_img.tex
        sdl.SetTextureColorMod(t, r, g, b)
        sdl.SetTextureAlphaMod(t, a)
        d = self._r2
        d.x, d.y = int(cx - rad), int(cy - rad)
        d.w = d.h = int(rad * 2)
        sdl.RenderCopy(self.r, t, None, ctypes.byref(d))

    def glow(self, cx, cy, rad, c):
        r, g, b, a = self._col(c)
        t = self.glow_img.tex
        sdl.SetTextureColorMod(t, r, g, b)
        sdl.SetTextureAlphaMod(t, a)
        d = self._r2
        d.x, d.y = int(cx - rad), int(cy - rad)
        d.w = d.h = int(rad * 2)
        sdl.RenderCopy(self.r, t, None, ctypes.byref(d))

    def rrect(self, x, y, w, h, rad, c):
        x, y, w, h = int(x), int(y), int(w), int(h)
        if w <= 0 or h <= 0:
            return
        rad = int(min(rad, w // 2, h // 2))
        if rad <= 1:
            self.rect(x, y, w, h, c)
            return
        r, g, b, a = self._col(c)
        t = self.circle_img.tex
        sdl.SetTextureColorMod(t, r, g, b)
        sdl.SetTextureAlphaMod(t, a)
        s, d = self._r1, self._r2
        s.w = s.h = 128
        d.w = d.h = rad
        for sx, sy, dx, dy in ((0, 0, x, y), (128, 0, x + w - rad, y), (0, 128, x, y + h - rad),
                               (128, 128, x + w - rad, y + h - rad)):
            s.x, s.y, d.x, d.y = sx, sy, dx, dy
            sdl.RenderCopy(self.r, t, ctypes.byref(s), ctypes.byref(d))
        sdl.SetRenderDrawColor(self.r, r, g, b, a)
        rc = self._r1
        rc.x, rc.y, rc.w, rc.h = x + rad, y, w - 2 * rad, h
        sdl.RenderFillRect(self.r, ctypes.byref(rc))
        rc.x, rc.y, rc.w, rc.h = x, y + rad, rad, h - 2 * rad
        sdl.RenderFillRect(self.r, ctypes.byref(rc))
        rc.x = x + w - rad
        sdl.RenderFillRect(self.r, ctypes.byref(rc))

    def rframe(self, x, y, w, h, rad, c, t=2, inner=None):
        """Rounded outline: outer rrect, then inner rrect in `inner` colour."""
        self.rrect(x, y, w, h, rad, c)
        if inner is not None:
            self.rrect(x + t, y + t, w - 2 * t, h - 2 * t, max(0, rad - t), inner)

    def vgrad(self, x, y, w, h, c1, c2):
        self.rect(x, y, w, h, c1)
        r, g, b, a = self._col(c2)
        t = self.shade_img.tex
        sdl.SetTextureColorMod(t, r, g, b)
        sdl.SetTextureAlphaMod(t, a)
        d = self._r2
        d.x, d.y, d.w, d.h = int(x), int(y), int(w), int(h)
        sdl.RenderCopy(self.r, t, None, ctypes.byref(d))

    def line(self, x1, y1, x2, y2, c, width=1):
        r, g, b, a = self._col(c)
        if width <= 1:
            sdl.SetRenderDrawColor(self.r, r, g, b, a)
            sdl.RenderDrawLine(self.r, int(x1), int(y1), int(x2), int(y2))
            return
        import math
        dx, dy = x2 - x1, y2 - y1
        ln = math.hypot(dx, dy)
        if ln < 0.5:
            return
        ang = math.degrees(math.atan2(dy, dx))
        t = self.white
        sdl.SetTextureColorMod(t, r, g, b)
        sdl.SetTextureAlphaMod(t, a)
        d = self._r2
        d.w, d.h = int(ln), int(width)
        d.x = int((x1 + x2) / 2.0 - ln / 2.0)
        d.y = int((y1 + y2) / 2.0 - width / 2.0)
        sdl.RenderCopyEx(self.r, t, None, ctypes.byref(d), ang, None, 0)

    def image(self, img, x, y, w=None, h=None, alpha=255, color=None, src=None, angle=0.0):
        if img is None or not img.tex:
            return
        t = img.tex
        if color is not None:
            sdl.SetTextureColorMod(t, color[0], color[1], color[2])
        else:
            sdl.SetTextureColorMod(t, 255, 255, 255)
        sdl.SetTextureAlphaMod(t, int(max(0, min(255, alpha))))
        d = self._r2
        d.x, d.y = int(x), int(y)
        d.w = int(img.w if w is None else w)
        d.h = int(img.h if h is None else h)
        sp = None
        if src is not None:
            s = self._r1
            s.x, s.y, s.w, s.h = src
            sp = ctypes.byref(s)
        if angle:
            sdl.RenderCopyEx(self.r, t, sp, ctypes.byref(d), float(angle), None, 0)
        else:
            sdl.RenderCopy(self.r, t, sp, ctypes.byref(d))

    # ------------------------------------------------------------ text
    def measure(self, s, font="r16"):
        return self.font(font).width(s)

    def line_h(self, font="r16"):
        return self.font(font).line

    def fit(self, s, font, max_w):
        f = self.font(font)
        if f.width(s) <= max_w:
            return s
        ell = "…"
        lo, hi = 0, len(s)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if f.width(s[:mid] + ell) <= max_w:
                lo = mid
            else:
                hi = mid - 1
        return s[:lo].rstrip() + ell

    def wrap(self, s, font, max_w):
        """Word-wrap text into lines that fit max_w. Keeps explicit newlines."""
        f = self.font(font)
        out = []
        for para in s.split("\n"):
            if para == "":
                out.append("")
                continue
            words = para.split(" ")
            cur = ""
            for wd in words:
                cand = wd if cur == "" else cur + " " + wd
                if f.width(cand) <= max_w:
                    cur = cand
                    continue
                if cur:
                    out.append(cur)
                # very long word: hard-break
                while f.width(wd) > max_w and len(wd) > 1:
                    lo = 1
                    while lo < len(wd) and f.width(wd[:lo + 1]) <= max_w:
                        lo += 1
                    out.append(wd[:lo])
                    wd = wd[lo:]
                cur = wd
            out.append(cur)
        return out

    def _text_tex(self, s, fname):
        key = (fname, s)
        hit = self._tcache.get(key)
        if hit is not None:
            self._tcache.move_to_end(key)
            return hit
        f = self.font(fname)
        tw = max(1, f.width(s) + 2)
        th = f.line
        tex = sdl.CreateTexture(self.r, sdl.PIXELFORMAT_ABGR8888, sdl.TEXTUREACCESS_TARGET, tw, th)
        if not tex:
            return None
        sdl.SetTextureBlendMode(tex, sdl.BLENDMODE_BLEND)
        sdl.SetRenderTarget(self.r, tex)
        sdl.SetRenderDrawBlendMode(self.r, sdl.BLENDMODE_NONE)
        sdl.SetRenderDrawColor(self.r, 255, 255, 255, 0)
        sdl.RenderClear(self.r)
        sdl.SetRenderDrawBlendMode(self.r, sdl.BLENDMODE_BLEND)
        self._glyphs(f, s, 1, 0, (255, 255, 255, 255))
        sdl.SetRenderTarget(self.r, self.screen if self.targets else None)
        self._restore_clip()
        ent = (tex, tw, th)
        self._tcache[key] = ent
        if len(self._tcache) > 500:
            k, (t, a, b) = self._tcache.popitem(last=False)
            sdl.DestroyTexture(t)
        return ent

    def _glyphs(self, f, s, x, y, c):
        at = f.atlas
        sdl.SetTextureColorMod(at, c[0], c[1], c[2])
        sdl.SetTextureAlphaMod(at, c[3])
        src, dst = self._r1, self._r2
        base = y + f.ascent
        pen = float(x)
        gl = f.glyphs
        fb = f.fallback
        for ch in s:
            g = gl.get(ord(ch), fb)
            if ch != " ":
                src.x, src.y, src.w, src.h = g[0], g[1], g[2], g[3]
                dst.x, dst.y, dst.w, dst.h = int(pen + g[4]), base + g[5], g[2], g[3]
                sdl.RenderCopy(self.r, at, ctypes.byref(src), ctypes.byref(dst))
            pen += g[6]

    def text(self, s, x, y, font="r16", color=(255, 255, 255), align="l", max_w=None, alpha=None):
        if s is None:
            return 0
        if not isinstance(s, str):
            s = str(s)
        if s == "":
            return 0
        if max_w is not None:
            s = self.fit(s, font, max_w)
        c = self._col(color)
        if alpha is not None:
            c = (c[0], c[1], c[2], int(alpha))
        f = self.font(font)
        w = f.width(s)
        if align == "c":
            x = x - w / 2.0
        elif align == "r":
            x = x - w
        if self.targets and len(s) < 160:
            ent = self._text_tex(s, font)
            if ent is not None:
                tex, tw, th = ent
                sdl.SetTextureColorMod(tex, c[0], c[1], c[2])
                sdl.SetTextureAlphaMod(tex, c[3])
                d = self._r2
                d.x, d.y, d.w, d.h = int(x) - 1, int(y), tw, th
                sdl.RenderCopy(self.r, tex, None, ctypes.byref(d))
                return w
        self._glyphs(f, s, x, int(y), c)
        return w

    def text_block(self, lines, x, y, font="r16", color=(255, 255, 255), gap=0):
        lh = self.font(font).line + gap
        for i, ln in enumerate(lines):
            self.text(ln, x, y + i * lh, font, color)
        return len(lines) * lh
