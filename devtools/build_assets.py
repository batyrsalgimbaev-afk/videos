# Builds Orion OS assets: font atlases, icons, wallpapers, shape textures.
# Runs on the build machine (needs Pillow + numpy). Output is plain zlib data,
# so the handheld needs only Python's standard library to read it.
import json, os, struct, zlib, math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "orion", "assets")
ROOT = os.path.abspath(ROOT)
FD = "/usr/share/fonts/truetype/dejavu/"

def save_oimg(img, path):
    img = img.convert("RGBA")
    w, h = img.size
    data = zlib.compress(img.tobytes(), 9)
    with open(path, "wb") as f:
        f.write(b"OIMG" + struct.pack("<HH", w, h) + data)

# ---------------------------------------------------------------- fonts
CHARS = "".join(chr(c) for c in range(32, 127))
CHARS += "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя"
CHARS += "ӘәҒғҚқҢңӨөҰұҮүҺһІі"
CHARS += "«»—–…•°×÷±√π²³€₸№←→↑↓✓✗♥★☆●○▶◀▲▼■□·∞≈≠≤≥¼½¾©⇧⌫⏎✕⌨␣⚡↵−"

FONTS = {
    "r12": ("DejaVuSans.ttf", 12), "r14": ("DejaVuSans.ttf", 14), "r16": ("DejaVuSans.ttf", 16),
    "r18": ("DejaVuSans.ttf", 18), "r22": ("DejaVuSans.ttf", 22), "r28": ("DejaVuSans.ttf", 28),
    "b14": ("DejaVuSans-Bold.ttf", 14), "b16": ("DejaVuSans-Bold.ttf", 16), "b20": ("DejaVuSans-Bold.ttf", 20),
    "b26": ("DejaVuSans-Bold.ttf", 26), "b34": ("DejaVuSans-Bold.ttf", 34), "b48": ("DejaVuSans-Bold.ttf", 48),
    "b64": ("DejaVuSans-Bold.ttf", 64),
    "m13": ("DejaVuSansMono.ttf", 13), "m15": ("DejaVuSansMono.ttf", 15),
}

def build_font(name, file, size):
    font = ImageFont.truetype(FD + file, size)
    asc, desc = font.getmetrics()
    glyphs = []
    for ch in CHARS:
        try:
            bb = font.getbbox(ch, anchor="ls")
        except Exception:
            continue
        adv = font.getlength(ch)
        w = max(1, bb[2] - bb[0]); h = max(1, bb[3] - bb[1])
        if ch == " ":
            w, h = 1, 1
        im = Image.new("L", (w + 2, h + 2), 0)
        if ch != " ":
            ImageDraw.Draw(im).text((1 - bb[0], 1 - bb[1]), ch, font=font, fill=255, anchor="ls")
        glyphs.append((ch, im, bb[0] - 1, bb[1] - 1, adv))
    # shelf packing
    aw = 512 if size <= 22 else 1024
    x = y = rowh = 0
    place = []
    for g in sorted(glyphs, key=lambda g: -g[1].size[1]):
        gw, gh = g[1].size
        if x + gw > aw:
            x = 0; y += rowh + 1; rowh = 0
        place.append((g, x, y)); x += gw + 1; rowh = max(rowh, gh)
    ah = y + rowh + 1
    ah = 1 << (ah - 1).bit_length()
    atlas = Image.new("L", (aw, ah), 0)
    meta = {}
    for (ch, im, xo, yo, adv), px, py in place:
        atlas.paste(im, (px, py))
        meta[str(ord(ch))] = [px, py, im.size[0], im.size[1], xo, yo, round(adv, 2)]
    info = {"w": aw, "h": ah, "ascent": asc, "descent": desc, "line": asc + desc + max(2, size // 6),
            "size": size, "glyphs": meta}
    with open(os.path.join(ROOT, "fonts", name + ".json"), "w", encoding="utf-8") as f:
        json.dump(info, f, separators=(",", ":"))
    with open(os.path.join(ROOT, "fonts", name + ".z"), "wb") as f:
        f.write(zlib.compress(atlas.tobytes(), 9))
    return aw, ah

# ---------------------------------------------------------------- helpers
S = 4  # supersampling for icons

def grad(w, h, c1, c2, diag=False):
    a = np.zeros((h, w, 4), np.float32)
    yy, xx = np.mgrid[0:h, 0:w]
    t = (yy / max(1, h - 1)) if not diag else ((yy + xx) / max(1, (h + w - 2)))
    for i in range(3):
        a[..., i] = c1[i] + (c2[i] - c1[i]) * t
    a[..., 3] = 255
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")

def rounded_mask(sz, r):
    m = Image.new("L", (sz, sz), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, sz - 1, sz - 1), r, fill=255)
    return m

def icon_base(c1, c2, diag=True):
    sz = 96 * S
    bg = grad(sz, sz, c1, c2, diag)
    # soft top highlight
    hl = Image.new("RGBA", (sz, sz), (255, 255, 255, 0))
    ImageDraw.Draw(hl).ellipse((-sz * 0.3, -sz * 0.9, sz * 1.3, sz * 0.45), fill=(255, 255, 255, 34))
    bg = Image.alpha_composite(bg, hl)
    return bg

def finish(img, path):
    sz = img.size[0]
    m = rounded_mask(sz, int(sz * 0.23))
    out = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    out.paste(img, (0, 0), m)
    out = out.resize((96, 96), Image.LANCZOS)
    save_oimg(out, path)
    out.save(path.replace(".oimg", ".png"))

def P(v):  # scale 96-space value to supersampled
    return v * S

def draw_icon(name):
    d = None
    if name == "market":
        im = icon_base((34, 197, 140), (14, 120, 160)); d = ImageDraw.Draw(im)
        d.rounded_rectangle((P(22), P(34), P(74), P(78)), P(8), fill=(255, 255, 255, 255))
        d.arc((P(34), P(18), P(62), P(48)), 180, 360, fill=(255, 255, 255, 255), width=P(5))
        d.rectangle((P(45), P(44), P(51), P(60)), fill=(20, 150, 150, 255))
        d.polygon([(P(38), P(58)), (P(58), P(58)), (P(48), P(70))], fill=(20, 150, 150, 255))
    elif name == "ai":
        im = icon_base((88, 70, 230), (170, 60, 200)); d = ImageDraw.Draw(im)
        pts = [(28, 22), (68, 26), (44, 50), (50, 47), (56, 44), (30, 76), (70, 72)]
        lines = [(0, 2), (1, 4), (2, 3), (3, 4), (2, 5), (4, 6), (0, 1)]
        for a, b in lines:
            d.line((P(pts[a][0]), P(pts[a][1]), P(pts[b][0]), P(pts[b][1])), fill=(255, 255, 255, 120), width=P(2))
        glow = Image.new("RGBA", im.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
        for i, (x, y) in enumerate(pts):
            r = 6 if i in (0, 6) else 4.5
            gd.ellipse((P(x - r * 2), P(y - r * 2), P(x + r * 2), P(y + r * 2)), fill=(255, 220, 255, 90))
        glow = glow.filter(ImageFilter.GaussianBlur(P(3)))
        im = Image.alpha_composite(im, glow); d = ImageDraw.Draw(im)
        for i, (x, y) in enumerate(pts):
            r = 5 if i in (0, 6) else 3.6
            d.ellipse((P(x - r), P(y - r), P(x + r), P(y + r)), fill=(255, 255, 255, 255))
    elif name == "python":
        im = icon_base((40, 52, 72), (22, 28, 40)); d = ImageDraw.Draw(im)
        f = ImageFont.truetype(FD + "DejaVuSansMono-Bold.ttf", P(30))
        d.text((P(16), P(18)), ">_", font=f, fill=(120, 230, 140, 255))
        f2 = ImageFont.truetype(FD + "DejaVuSans-Bold.ttf", P(26))
        d.text((P(40), P(50)), "Py", font=f2, fill=(255, 212, 80, 255))
    elif name == "notes":
        im = icon_base((255, 200, 60), (245, 150, 30)); d = ImageDraw.Draw(im)
        d.rounded_rectangle((P(24), P(16), P(72), P(80)), P(6), fill=(255, 252, 240, 255))
        for i in range(5):
            y = 32 + i * 10
            d.line((P(32), P(y), P(64 - (14 if i == 4 else 0)), P(y)), fill=(200, 150, 60, 255), width=P(3))
    elif name == "calc":
        im = icon_base((80, 86, 100), (40, 44, 54)); d = ImageDraw.Draw(im)
        d.rounded_rectangle((P(22), P(14), P(74), P(32)), P(4), fill=(180, 230, 200, 255))
        for r in range(3):
            for c in range(3):
                x = 22 + c * 18; y = 38 + r * 15
                col = (255, 160, 40, 255) if (r == 2 and c == 2) else (235, 238, 245, 255)
                d.rounded_rectangle((P(x), P(y), P(x + 15), P(y + 12)), P(3), fill=col)
    elif name == "settings":
        im = icon_base((120, 132, 150), (70, 80, 100)); d = ImageDraw.Draw(im)
        cx, cy = P(48), P(48)
        for i in range(8):
            a = i * math.pi / 4
            pts = []
            for da, rr in ((-0.22, 26), (-0.14, 33), (0.14, 33), (0.22, 26)):
                pts.append((cx + math.cos(a + da) * P(rr), cy + math.sin(a + da) * P(rr)))
            d.polygon(pts, fill=(245, 247, 250, 255))
        d.ellipse((cx - P(27), cy - P(27), cx + P(27), cy + P(27)), fill=(245, 247, 250, 255))
        d.ellipse((cx - P(11), cy - P(11), cx + P(11), cy + P(11)), fill=(90, 100, 120, 255))
    elif name == "retro":
        im = icon_base((240, 70, 90), (180, 40, 140)); d = ImageDraw.Draw(im)
        d.rounded_rectangle((P(12), P(32), P(84), P(68)), P(18), fill=(255, 255, 255, 255))
        d.rectangle((P(24), P(46), P(40), P(52)), fill=(200, 50, 110, 255))
        d.rectangle((P(29), P(41), P(35), P(57)), fill=(200, 50, 110, 255))
        for (x, y) in ((62, 44), (70, 52)):
            d.ellipse((P(x - 4), P(y - 4), P(x + 4), P(y + 4)), fill=(200, 50, 110, 255))
    elif name == "snake":
        im = icon_base((60, 200, 90), (20, 120, 70)); d = ImageDraw.Draw(im)
        path = [(22, 70), (32, 70), (42, 70), (48, 62), (48, 52), (40, 44), (34, 36), (38, 26), (48, 22), (58, 26)]
        for i, (x, y) in enumerate(path):
            r = 7.5
            d.ellipse((P(x - r), P(y - r), P(x + r), P(y + r)), fill=(230, 255, 200, 255))
        d.ellipse((P(58), P(22), P(62), P(26)), fill=(20, 60, 30, 255))
        d.ellipse((P(66), P(58), P(78), P(70)), fill=(255, 70, 70, 255))
    elif name == "blocks":
        im = icon_base((40, 50, 110), (20, 24, 60)); d = ImageDraw.Draw(im)
        cells = [((0, 3), (255, 90, 90)), ((1, 3), (255, 90, 90)), ((1, 2), (255, 90, 90)), ((2, 2), (255, 90, 90)),
                 ((2, 3), (80, 200, 255)), ((3, 3), (80, 200, 255)), ((3, 2), (80, 200, 255)), ((3, 1), (80, 200, 255)),
                 ((0, 2), (255, 210, 60)), ((0, 1), (255, 210, 60)), ((1, 1), (255, 210, 60)), ((1, 0), (255, 210, 60))]
        for (cx, cy), col in cells:
            x = 18 + cx * 15; y = 20 + cy * 15
            d.rounded_rectangle((P(x), P(y), P(x + 14), P(y + 14)), P(3), fill=col + (255,))
    elif name == "2048":
        im = icon_base((250, 190, 90), (235, 120, 50)); d = ImageDraw.Draw(im)
        f = ImageFont.truetype(FD + "DejaVuSans-Bold.ttf", P(25))
        d.text((P(48), P(48)), "2048", font=f, fill=(255, 255, 255, 255), anchor="mm")
    elif name == "mines":
        im = icon_base((150, 160, 175), (90, 100, 120)); d = ImageDraw.Draw(im)
        for i in range(3):
            for j in range(3):
                x = 18 + i * 21; y = 18 + j * 21
                d.rounded_rectangle((P(x), P(y), P(x + 19), P(y + 19)), P(3), fill=(210, 215, 225, 255))
        cx, cy = P(48), P(48)
        for a in range(4):
            ang = a * math.pi / 4
            d.line((cx - math.cos(ang) * P(13), cy - math.sin(ang) * P(13), cx + math.cos(ang) * P(13), cy + math.sin(ang) * P(13)), fill=(20, 20, 25, 255), width=P(3))
        d.ellipse((cx - P(9), cy - P(9), cx + P(9), cy + P(9)), fill=(20, 20, 25, 255))
        d.polygon([(P(66), P(20)), (P(66), P(34)), (P(78), P(27))], fill=(240, 50, 50, 255))
        d.line((P(66), P(20), P(66), P(38)), fill=(30, 30, 30, 255), width=P(2))
    elif name == "pong":
        im = icon_base((20, 60, 70), (10, 25, 35)); d = ImageDraw.Draw(im)
        for y in range(14, 84, 10):
            d.rectangle((P(47), P(y), P(49), P(y + 5)), fill=(255, 255, 255, 110))
        d.rounded_rectangle((P(16), P(30), P(22), P(56)), P(2), fill=(80, 230, 255, 255))
        d.rounded_rectangle((P(74), P(44), P(80), P(70)), P(2), fill=(255, 120, 200, 255))
        d.ellipse((P(56), P(34), P(64), P(42)), fill=(255, 255, 255, 255))
    elif name == "bird":
        im = icon_base((110, 200, 255), (60, 140, 230)); d = ImageDraw.Draw(im)
        d.rectangle((P(64), P(0), P(80), P(30)), fill=(90, 200, 80, 255))
        d.rectangle((P(64), P(62), P(80), P(96)), fill=(90, 200, 80, 255))
        d.ellipse((P(24), P(36), P(54), P(62)), fill=(255, 215, 50, 255))
        d.ellipse((P(42), P(40), P(50), P(48)), fill=(255, 255, 255, 255))
        d.ellipse((P(45), P(42), P(49), P(46)), fill=(30, 30, 30, 255))
        d.polygon([(P(52), P(48)), (P(62), P(51)), (P(52), P(55))], fill=(255, 130, 40, 255))
        d.ellipse((P(24), P(46), P(38), P(56)), fill=(255, 240, 170, 255))
    elif name == "space":
        im = icon_base((40, 20, 80), (10, 6, 30)); d = ImageDraw.Draw(im)
        rnd = random.Random(3)
        for i in range(26):
            x, y = rnd.uniform(6, 90), rnd.uniform(6, 90); r = rnd.uniform(0.6, 1.6)
            d.ellipse((P(x - r), P(y - r), P(x + r), P(y + r)), fill=(255, 255, 255, 200))
        d.polygon([(P(48), P(20)), (P(66), P(66)), (P(48), P(58)), (P(30), P(66))], fill=(235, 240, 255, 255))
        d.polygon([(P(42), P(62)), (P(54), P(62)), (P(48), P(80))], fill=(255, 140, 40, 255))
    elif name == "bricks":
        im = icon_base((140, 70, 220), (70, 30, 140)); d = ImageDraw.Draw(im)
        cols = [(255, 90, 110), (255, 170, 60), (255, 230, 80), (90, 220, 140)]
        for r, col in enumerate(cols):
            for c in range(4):
                x = 14 + c * 17 + (8 if r % 2 else 0); y = 16 + r * 10
                if x + 15 > 84: continue
                d.rounded_rectangle((P(x), P(y), P(x + 15), P(y + 8)), P(2), fill=col + (255,))
        d.rounded_rectangle((P(32), P(76), P(64), P(82)), P(3), fill=(255, 255, 255, 255))
        d.ellipse((P(52), P(60), P(60), P(68)), fill=(255, 255, 255, 255))
    elif name == "tictac":
        im = icon_base((40, 190, 180), (20, 110, 140)); d = ImageDraw.Draw(im)
        for i in (1, 2):
            d.line((P(16 + i * 21.3), P(16), P(16 + i * 21.3), P(80)), fill=(255, 255, 255, 150), width=P(3))
            d.line((P(16), P(16 + i * 21.3), P(80), P(16 + i * 21.3)), fill=(255, 255, 255, 150), width=P(3))
        d.line((P(20), P(20), P(33), P(33)), fill=(255, 255, 255, 255), width=P(5))
        d.line((P(33), P(20), P(20), P(33)), fill=(255, 255, 255, 255), width=P(5))
        d.ellipse((P(42), P(41), P(55), P(54)), outline=(255, 230, 120, 255), width=P(5))
        d.line((P(63), P(63), P(76), P(76)), fill=(255, 255, 255, 255), width=P(5))
        d.line((P(76), P(63), P(63), P(76)), fill=(255, 255, 255, 255), width=P(5))
    else:
        raise ValueError(name)
    return im

# ---------------------------------------------------------------- wallpapers
def wallpaper(kind, path):
    W, H = 640, 480
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    rnd = np.random.default_rng(7)
    if kind == "orion":
        t = yy / H
        c1 = np.array([10, 14, 40.]); c2 = np.array([46, 18, 72.])
        img = c1[None, None, :] * (1 - t[..., None]) + c2[None, None, :] * t[..., None]
        # nebula blobs
        for (cx, cy, r, col, a) in ((480, 150, 220, (120, 60, 200), .35), (140, 380, 260, (30, 90, 180), .30), (380, 330, 160, (200, 60, 140), .18)):
            d2 = ((xx - cx) ** 2 + (yy - cy) ** 2) / (r * r)
            f = np.exp(-d2 * 1.6)[..., None] * a
            img = img * (1 - f) + np.array(col)[None, None, :] * f
    elif kind == "aurora":
        t = yy / H
        img = np.array([6, 16, 26.])[None, None, :] * (1 - t[..., None]) + np.array([8, 40, 48.])[None, None, :] * t[..., None]
        for (off, col, a, freq) in ((120, (40, 230, 160), .55, 0.010), (190, (60, 160, 255), .40, 0.013), (90, (170, 90, 255), .25, 0.008)):
            band = off + 40 * np.sin(xx * freq + off) + 20 * np.sin(xx * freq * 2.3)
            d = (yy - band) / 55.
            f = (np.exp(-d * d) * a)[..., None]
            img = img * (1 - f) + np.array(col)[None, None, :] * f
    else:  # sunset
        t = yy / H
        top = np.array([40, 24, 80.]); mid = np.array([230, 90, 110.]); bot = np.array([255, 180, 90.])
        img = np.where(t[..., None] < .6, top + (mid - top) * (t[..., None] / .6), mid + (bot - mid) * ((t[..., None] - .6) / .4))
        d2 = ((xx - 470) ** 2 + (yy - 330) ** 2) / (70 * 70)
        f = np.clip(1.2 - d2, 0, 1)[..., None] * .9
        img = img * (1 - f) + np.array([255, 230, 170.])[None, None, :] * f
        hills = 380 + 30 * np.sin(xx * 0.012) + 14 * np.sin(xx * 0.031 + 1)
        m = (yy > hills)[..., None]
        img = np.where(m, np.array([60, 30, 70.]) * 0.9, img)
    img = img.clip(0, 255).astype(np.uint8)
    im = Image.fromarray(img, "RGB").convert("RGBA")
    d = ImageDraw.Draw(im)
    if kind in ("orion", "aurora"):
        n = 220 if kind == "orion" else 120
        for i in range(n):
            x, y = rnd.uniform(0, W), rnd.uniform(0, H * (1.0 if kind == "orion" else 0.6))
            r = rnd.choice([0.5, 0.7, 0.9, 1.2])
            a = int(rnd.uniform(90, 230))
            d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, a))
    if kind == "orion":
        stars = [(430, 70), (560, 90), (470, 175), (495, 168), (520, 160), (440, 280), (575, 262)]
        lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
        for a, b in [(0, 2), (1, 4), (2, 3), (3, 4), (2, 5), (4, 6)]:
            ld.line((stars[a], stars[b]), fill=(180, 190, 255, 60), width=1)
        glow = Image.new("RGBA", im.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
        for x, y in stars:
            gd.ellipse((x - 9, y - 9, x + 9, y + 9), fill=(200, 200, 255, 70))
        glow = glow.filter(ImageFilter.GaussianBlur(5))
        im = Image.alpha_composite(im, lay); im = Image.alpha_composite(im, glow)
        d = ImageDraw.Draw(im)
        for x, y in stars:
            d.ellipse((x - 2.2, y - 2.2, x + 2.2, y + 2.2), fill=(255, 255, 255, 255))
    save_oimg(im, path)
    im.convert("RGB").save(path.replace(".oimg", ".png"))

def shapes():
    # anti-aliased white disc, 256px, for circles and rounded corners
    big = Image.new("L", (1024, 1024), 0)
    ImageDraw.Draw(big).ellipse((0, 0, 1023, 1023), fill=255)
    a = big.resize((256, 256), Image.LANCZOS)
    im = Image.new("RGBA", (256, 256), (255, 255, 255, 0)); im.putalpha(a)
    save_oimg(im, os.path.join(ROOT, "circle.oimg"))
    # soft radial glow
    yy, xx = np.mgrid[0:128, 0:128].astype(np.float32)
    d = np.sqrt((xx - 63.5) ** 2 + (yy - 63.5) ** 2) / 64.
    al = (np.clip(1 - d, 0, 1) ** 2 * 255).astype(np.uint8)
    im = Image.new("RGBA", (128, 128), (255, 255, 255, 0)); im.putalpha(Image.fromarray(al, "L"))
    save_oimg(im, os.path.join(ROOT, "glow.oimg"))
    # vertical shade (top transparent -> bottom opaque) for overlays
    al = np.tile(np.linspace(0, 255, 256).astype(np.uint8)[:, None], (1, 4))
    im = Image.new("RGBA", (4, 256), (255, 255, 255, 0)); im.putalpha(Image.fromarray(al, "L"))
    save_oimg(im, os.path.join(ROOT, "shade.oimg"))

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "fonts"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "icons"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "wallpapers"), exist_ok=True)
    for n, (f, s) in FONTS.items():
        print(n, build_font(n, f, s))
    for n in ["market", "ai", "python", "notes", "calc", "settings", "retro",
              "snake", "blocks", "2048", "mines", "pong", "bird", "space", "bricks", "tictac"]:
        finish(draw_icon(n), os.path.join(ROOT, "icons", n + ".oimg"))
    for k in ("orion", "aurora", "sunset"):
        wallpaper(k, os.path.join(ROOT, "wallpapers", k + ".oimg"))
    shapes()
    print("ok")
