"""v11 sample: 0-5 s of the new Sakinah film. Flat 2D craft, no 3D, two faces, one palette."""
import os, sys, math, subprocess
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts') + '/'
NASKH = 'NotoNaskhArabic-Bold.ttf'
CAIRO = 'Cairo.ttf'
CREAM = (244, 235, 216)
GOLD = (217, 178, 106)
TEAL = (11, 42, 46)
TEAL_D = (6, 24, 28)
INK = (4, 16, 19)
OS = 1.06  # oversample for camera push

def fnt(name, sz, wght=None):
    f = ImageFont.truetype(FD + name, int(round(sz * OS)), layout_engine=ImageFont.Layout.RAQM)
    if wght is not None:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f

def text_layer(s, font, color, pad=8):
    d = ImageDraw.Draw(Image.new('RGBA', (4, 4)))
    b = d.textbbox((0, 0), s, font=font)
    w = int(b[2] - b[0]) + 2 * pad
    h = int(b[3] - b[1]) + 2 * pad
    im = Image.new('RGBA', (max(w, 1), max(h, 1)), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((pad - b[0], pad - b[1]), s, font=font, fill=color + (255,))
    return im

def bg_layer():
    y = np.linspace(0, 1, H)[:, None]
    x = np.linspace(-1, 1, W)[None, :]
    base = np.array(TEAL_D, np.float32) * (1 - y[..., None] * 0.0)
    col = (np.array(TEAL_D, np.float32)[None, None, :] * (0.55 + 0.45 * y)[..., None]
           + np.array(TEAL, np.float32)[None, None, :] * (0.45 - 0.45 * y)[..., None] * 0.0)
    img = np.zeros((H, W, 3), np.float32)
    t = np.clip(y * 1.25, 0, 1)
    img[:] = np.array(TEAL_D, np.float32) * (1 - t[..., None]) + np.array(TEAL, np.float32) * t[..., None]
    # soft radial lift behind the headline
    cy, cx = 0.40 * H, 0.5 * W
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    r = np.sqrt(((xx - cx) / (0.85 * W)) ** 2 + ((yy - cy) / (0.75 * H)) ** 2)
    g = np.clip(1.0 - r, 0, 1) ** 2 * 26.0
    img += g[..., None]
    # vignette
    rv = np.sqrt(((xx - W / 2) / (0.62 * W)) ** 2 + ((yy - H / 2) / (0.62 * H)) ** 2)
    img *= (1.0 - np.clip(rv - 0.55, 0, 1) * 0.55)[..., None]
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert('RGBA')

def ease_out(t):
    t = min(max(t, 0.0), 1.0)
    return 1 - (1 - t) ** 3

def ease_io(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)

def pr(t, a, b):
    if b <= a: return 1.0 if t >= b else 0.0
    return min(max((t - a) / (b - a), 0.0), 1.0)

def reveal_below(layer, p, soft=6):
    """mask grows from the bottom up"""
    if p >= 1.0: return layer
    if p <= 0.0: return None
    h = layer.height
    y0 = h * (1.0 - p)
    rows = np.arange(h, dtype=np.float32)
    m = np.clip((rows - y0) / soft, 0, 1)
    a = np.asarray(layer.split()[3], np.float32) * m[:, None]
    out = layer.copy()
    out.putalpha(Image.fromarray(a.astype(np.uint8)))
    return out

def place(frame, layer, cx, cy, z, alpha=1.0):
    if layer is None: return
    w = max(1, int(round(layer.width * z / OS)))
    h = max(1, int(round(layer.height * z / OS)))
    im = layer.resize((w, h), Image.LANCZOS)
    if alpha < 1.0:
        im = im.copy()
        im.putalpha(im.split()[3].point(lambda v: int(v * alpha)))
    x = int(round(W / 2 + (cx - W / 2) * z - w / 2))
    y = int(round(H / 2 + (cy - H / 2) * z - h / 2))
    frame.alpha_composite(im, (x, y))

# ---- assets
BG = bg_layer()
L1 = text_layer('في جيبك', fnt(CAIRO, 210, 700), CREAM)
L2 = text_layer('مكتبة إسلامية', fnt(CAIRO, 120, 600), CREAM)
L3 = text_layer('كاملة', fnt(CAIRO, 176, 700), GOLD)
GAP1, GAP2, BLK_CY = 86, 132, 950
_hh = [L1.height / OS, L2.height / OS, L3.height / OS]
_top = BLK_CY - (sum(_hh) + GAP1 + GAP2) / 2
CY1 = _top + _hh[0] / 2
CY2 = _top + _hh[0] + GAP1 + _hh[1] / 2
CY3 = _top + _hh[0] + GAP1 + _hh[1] + GAP2 + _hh[2] / 2

SPINES = [('صحيح البخاري', (27, 68, 75), CREAM), ('صحيح مسلم', (142, 59, 47), CREAM),
          ('رياض الصالحين', (217, 178, 106), (12, 30, 34)), ('زاد المعاد', (44, 90, 95), CREAM),
          ('سنن أبي داود', (107, 127, 122), CREAM), ('البداية والنهاية', (20, 52, 58), CREAM)]

def spine_layer(title, col, ink, w=120, h=900, tsz=52):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], 14, fill=col + (255,))
    d.rectangle([0, 40, w - 1, 46], fill=(255, 255, 255, 28))
    d.rectangle([0, h - 52, w - 1, h - 46], fill=(255, 255, 255, 28))
    t = text_layer(title, fnt(NASKH, tsz), ink, pad=6)
    t = t.rotate(-90, expand=True)
    im.alpha_composite(t, ((w - t.width) // 2, (h - t.height) // 2))
    return im

NS = int(os.environ.get('NS', '6'))
SW, SH, SGAP, STSZ = (120, 900, 24, 52) if NS == 6 else (190, 980, 30, 66)
SP = [spine_layer(*s, w=SW, h=SH, tsz=STSZ) for s in SPINES[:NS]]

def frame_at(t):
    fr = BG.copy()
    z = 1.0 + 0.030 * ease_io(t / 5.0)
    # 0.00-0.90 opening: gold hairline draws out from centre on ink
    if t < 1.35:
        ink = Image.new('RGBA', (W, H), INK + (255,))
        # teal band opens between two lines
        gap = 2.0 + 1010.0 * ease_out(pr(t, 0.86, 1.26))
        y0 = int(max(0, H / 2 - gap)); y1 = int(min(H, H / 2 + gap))
        if y1 - y0 > 6:
            ink.alpha_composite(BG.crop((0, y0, W, y1)), (0, y0))
        fr = ink
        # two gold rules
        w = 560 * ease_out(pr(t, 0.05, 0.72))
        fade = 1.0 - pr(t, 1.10, 1.36)
        if w > 1 and fade > 0:
            d = ImageDraw.Draw(fr)
            for sgn in (-1, 1):
                y = H // 2 + sgn * gap
                a = int(255 * fade)
                d.rectangle([W // 2 - w / 2, y - 2, W // 2 + w / 2, y + 1], fill=GOLD + (a,))
    # 1.25-3.0 headline
    if t >= 1.18:
        lift = -60 * ease_out(pr(t, 3.00, 3.30))
        out_a = 1.0 - pr(t, 3.00, 3.42)
        place(fr, reveal_below(L1, ease_out(pr(t, 1.22, 1.72))), 540, CY1 + lift, z, out_a)
        place(fr, reveal_below(L2, ease_out(pr(t, 1.86, 2.36))), 540, CY2 + lift, z, out_a)
        place(fr, reveal_below(L3, ease_out(pr(t, 2.42, 2.92))), 540, CY3 + lift, z, out_a)
    # 3.20-5.0 books, revealed by a gold bar wipe
    if t >= 3.15:
        books = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        books.alpha_composite(BG)
        n = len(SP)
        total = n * SW + (n - 1) * SGAP
        x0 = (W - total) / 2
        base = H - 200 - SH / 2 - 60
        for i, sp in enumerate(SP):
            a = pr(t, 3.20 + i * 0.06, 3.62 + i * 0.06)
            if a <= 0: continue
            y = H + 200 - (H + 200 - base) * ease_out(a)
            books.alpha_composite(sp, (int(x0 + i * (SW + SGAP)), int(y - SH / 2)))
        # one spine pulls forward
        pull = ease_out(pr(t, 4.35, 4.95))
        if pull > 0:
            sp = SP[0]
            sc = 1.0 + 0.16 * pull
            im = sp.resize((int(sp.width * sc), int(sp.height * sc)), Image.LANCZOS)
            ty = int(base + SH / 2 - im.height + 6)
            tx = int(x0 - (im.width - sp.width) / 2)
            shadow = Image.new('RGBA', (im.width + 80, im.height + 80), (0, 0, 0, 0))
            shadow.paste(Image.new('RGBA', im.size, (0, 0, 0, 120)), (40, 40))
            shadow = shadow.filter(__import__('PIL.ImageFilter', fromlist=['x']).GaussianBlur(16))
            books.alpha_composite(shadow, (tx - 40 + 10, ty - 40 + 8))
            books.alpha_composite(im, (tx, ty))
        d = ImageDraw.Draw(books)
        d.rectangle([96, base + SH / 2 + 2, W - 96, base + SH / 2 + 5], fill=(217, 178, 106, 110))
        # wipe mask
        xw = int(W * ease_io(pr(t, 3.15, 3.75)))
        if xw < W:
            m = Image.new('L', (W, H), 0)
            ImageDraw.Draw(m).rectangle([0, 0, xw, H], fill=255)
            books.putalpha(Image.composite(books.split()[3], Image.new('L', (W, H), 0), m))
        fr.alpha_composite(books)
        if 3.15 <= t <= 3.85:
            d = ImageDraw.Draw(fr)
            d.rectangle([xw - 5, 0, xw + 4, H], fill=GOLD + (235,))
    # camera push
    if z > 1.001:
        cw, ch = int(W / z), int(H / z)
        fr = fr.crop(((W - cw) // 2, (H - ch) // 2, (W + cw) // 2, (H + ch) // 2)).resize((W, H), Image.LANCZOS)
    return fr.convert('RGB')

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'video'
    if mode == 'test':
        strip = Image.new('RGB', (W, 760), (11, 42, 46))
        y = 20
        for s, sz in (('في جيبك', 150), ('مكتبة إسلامية', 104), ('كاملة', 104)):
            t = text_layer(s, fnt(NASKH, sz), CREAM)
            t = t.resize((t.width * 2 // 2, t.height * 2 // 2), Image.LANCZOS)
            strip.paste(t, (60, y), t); y += t.height + 20
        strip = strip.crop((0, 0, W, y))
        strip = strip.resize((int(strip.width * 1.5), int(strip.height * 1.5)), Image.LANCZOS)
        strip.save('/downloads/v11/wordcheck.png')
        print('wordcheck', strip.size)
        return
    dur = 5.0; fps = 60; n = int(dur * fps)
    out = '/downloads/v11/sample5_cairo.mp4'
    cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
           '-s', '%dx%d' % (W, H), '-r', str(fps), '-i', '-', '-an',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(np.ascontiguousarray(frame_at(i / fps)).tobytes())
        if i % 60 == 0: print('frame', i, flush=True)
    p.stdin.close(); p.wait()
    print('done', out)

if __name__ == '__main__':
    main()
