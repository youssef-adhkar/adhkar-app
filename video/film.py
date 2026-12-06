"""v11 full 45 s film: flat 2D craft, Cairo Bold display + UI, Noto Naskh scripture."""
import os, sys, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import os as _os
_os.environ['NS'] = '4'
import sample as S

W, H, OS = S.W, S.H, S.OS
CREAM, GOLD, TEAL, TEAL_D, INK = S.CREAM, S.GOLD, S.TEAL, S.TEAL_D, S.INK
PAPER = (247, 242, 232)
LINE = (214, 206, 192)
GOLD_D = (176, 140, 74)
TOTAL = 45.0
FPS = 60
NF = int(round(TOTAL * FPS))


_tcache = {}
_orig_text = S.text_layer
def _ctext(txt, font, color, pad=8):
    k = (txt, getattr(font, 'path', id(font)), getattr(font, 'size', 0), color, pad)
    if k not in _tcache:
        _tcache[k] = _orig_text(txt, font, color, pad=pad)
    return _tcache[k]
S.text_layer = _ctext

_fc = {}
def F(name, sz, wght=None):
    k = (name, sz, wght)
    if k not in _fc:
        f = S.fnt(name, sz, wght)
        _fc[k] = f
    return _fc[k]

def cairo(sz, w=600): return F(S.CAIRO, sz, w)
def naskh(sz): return F(S.NASKH, sz)

def pr(t, a, b):
    if b <= a: return 1.0 if t >= b else 0.0
    return min(max((t - a) / (b - a), 0.0), 1.0)

def eo(t):
    t = min(max(t, 0.0), 1.0); return 1 - (1 - t) ** 3

def eio(t):
    t = min(max(t, 0.0), 1.0); return t * t * (3 - 2 * t)

def back(t, s=1.7):
    t = min(max(t, 0.0), 1.0)
    return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2

def zoom(fr, z):
    if z <= 1.001: return fr
    cw, ch = int(W / z), int(H / z)
    return fr.crop(((W - cw) // 2, (H - ch) // 2, (W + cw) // 2, (H + ch) // 2)).resize((W, H), Image.LANCZOS)

def push(u, dur, amt=0.05):
    return 1.0 + amt * eio(u / max(dur, 0.001))

def tick(d, x, y, s, col=GOLD, w=6):
    d.line([x - s, y, x - s * 0.25, y + s * 0.7], fill=col + (255,), width=w)
    d.line([x - s * 0.25, y + s * 0.7, x + s, y - s * 0.75], fill=col + (255,), width=w)

def blit_rect(fr, xy, r, fill, outline=None, w=0):
    x0, y0, x1, y1 = [int(v) for v in xy]
    ww, hh = max(1, x1 - x0), max(1, y1 - y0)
    lay = Image.new('RGBA', (ww, hh), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle([0, 0, ww - 1, hh - 1], r, fill=fill, outline=outline, width=w)
    fr.alpha_composite(lay, (x0, y0))

def scrim(fr, col, a):
    if a <= 0: return
    lay = Image.new('RGBA', (W, H), col + (int(255 * max(0.0, min(1.0, a))),))
    fr.alpha_composite(lay)

# ---------------- scenes ----------------
def sc_open(u, dur):
    fr = Image.new('RGBA', (W, H), INK + (255,))
    gap = 2.0 + 1010.0 * eo(pr(u, 0.55, 0.98))
    y0, y1 = int(max(0, H / 2 - gap)), int(min(H, H / 2 + gap))
    if y1 - y0 > 6:
        fr.alpha_composite(S.BG.crop((0, y0, W, y1)), (0, y0))
    d = ImageDraw.Draw(fr)
    w = 560 * eo(pr(u, 0.04, 0.50))
    fade = 1.0 - pr(u, 0.80, 1.0)
    if w > 1 and fade > 0:
        for sgn in (-1, 1):
            y = H / 2 + sgn * gap
            d.rectangle([W / 2 - w / 2, y - 2, W / 2 + w / 2, y + 1], fill=GOLD + (int(255 * fade),))
    return fr

def sc_head(u, dur):
    fr = S.BG.copy()
    lift = -60 * eo(pr(u, 1.80, 2.0))
    a = 1.0 - pr(u, 1.80, 2.0)
    S.place(fr, S.reveal_below(S.L1, eo(pr(u, 0.10, 0.62))), 540, S.CY1 + lift, 1.0, a)
    S.place(fr, S.reveal_below(S.L2, eo(pr(u, 0.55, 1.05))), 540, S.CY2 + lift, 1.0, a)
    S.place(fr, S.reveal_below(S.L3, eo(pr(u, 1.02, 1.52))), 540, S.CY3 + lift, 1.0, a)
    return fr

def sc_books(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    n = len(S.SP); SW, SH, SGAP = S.SW, S.SH, S.SGAP
    total = n * SW + (n - 1) * SGAP
    x0 = (W - total) / 2
    base = H - 200 - SH / 2 - 60
    for i, sp in enumerate(S.SP):
        a = pr(u, 0.06 + i * 0.10, 0.62 + i * 0.10)
        if a <= 0: continue
        y = H + 200 - (H + 200 - base) * eo(a)
        fr.alpha_composite(sp, (int(x0 + i * (SW + SGAP)), int(y - SH / 2)))
    d.rectangle([96, base + SH / 2 + 2, W - 96, base + SH / 2 + 5], fill=GOLD + (110,))
    pull = eo(pr(u, 0.95, 1.65))
    if pull > 0:
        sp = S.SP[0]; sc = 1.0 + 0.16 * pull
        im = sp.resize((int(sp.width * sc), int(sp.height * sc)), Image.LANCZOS)
        ty = int(base + SH / 2 - im.height + 6); tx = int(x0 - (im.width - sp.width) / 2)
        sh = Image.new('RGBA', (im.width + 80, im.height + 80), (0, 0, 0, 0))
        sh.paste(Image.new('RGBA', im.size, (0, 0, 0, 120)), (40, 40))
        sh = sh.filter(ImageFilter.GaussianBlur(16))
        fr.alpha_composite(sh, (tx - 30, ty - 32))
        fr.alpha_composite(im, (tx, ty))
    return fr

def app_row(d, x0, y0, w, h, label, kind, prog, done, hl=False):
    d.rounded_rectangle([x0, y0, x0 + w, y0 + h], 26, fill=(255, 255, 255, 255),
                        outline=(GOLD if hl else LINE) + (255,), width=3 if hl else 2)
    d.text((x0 + w - 44, y0 + h / 2), label, font=cairo(48, 600), fill=INK, anchor='rm')
    cx, cy, r = x0 + 62, y0 + h / 2, 30
    if kind == 'ring':
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(206, 198, 184, 255), width=6)
        if prog > 0.02:
            d.arc([cx - r, cy - r, cx + r, cy + r], -90, -90 + 360 * min(prog, 1.0), fill=GOLD + (255,), width=6)
    else:
        d.rounded_rectangle([cx - r, cy - 8, cx + r, cy + 8], 8, fill=(214, 206, 192, 255))
        if prog > 0.02:
            d.rounded_rectangle([cx - r, cy - 8, cx - r + 2 * r * min(prog, 1.0), cy + 8], 8, fill=GOLD + (255,))
    if done:
        d.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=GOLD + (255,))
        tick(d, cx, cy, 14, INK, 6)

def sc_daily(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    cw, ch = 880, 960
    x0, y0 = 100, 470
    d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 44, fill=PAPER + (255,))
    d.text((x0 + cw - 64, y0 + 74), 'ورد اليوم', font=cairo(66, 700), fill=INK, anchor='ra')
    d.rectangle([x0 + 64, y0 + 176, x0 + cw - 64, y0 + 179], fill=LINE + (255,))
    r1 = eo(pr(u, 0.15, 1.05))
    app_row(d, x0 + 48, y0 + 216, cw - 96, 176, 'أذكار الصباح', 'ring', r1, u > 1.05, hl=(u > 1.05))
    r2 = eo(pr(u, 1.15, 2.05))
    app_row(d, x0 + 48, y0 + 416, cw - 96, 176, 'ورد القرآن', 'bar', r2, u > 2.05, hl=(u > 2.05))
    r3 = eo(pr(u, 2.15, 3.05))
    app_row(d, x0 + 48, y0 + 616, cw - 96, 176, 'حفظ اليوم', 'bar', r3, u > 3.05, hl=(u > 3.05))
    return zoom(fr, push(u, dur, 0.05))

def seal_ring(r):
    r = max(int(r), 30)
    SZ = int(2 * r * 4) + 16
    im = Image.new('RGBA', (SZ, SZ), (0, 0, 0, 0))
    dd = ImageDraw.Draw(im)
    c = SZ / 2.0
    R1 = r * 4.0
    R2 = max(2.0, r - 18) * 4.0
    dd.ellipse([c - R1, c - R1, c + R1, c + R1], outline=GOLD + (255,), width=20)
    dd.ellipse([c - R2, c - R2, c + R2, c + R2], outline=GOLD + (105,), width=8)
    return im.resize((int(2 * r), int(2 * r)), Image.LANCZOS)

def sc_dhikr(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    S.place(fr, S.text_layer('سبحان الله', naskh(150), CREAM), 540, 820, 1.0, min(1.0, pr(u, 0.0, 0.40)))
    n = 9; y = 1240; x0 = 540 - (n - 1) * 52
    lit = pr(u, 0.35, 3.20) * n
    for i in range(n):
        x = x0 + i * 104
        on = lit > i + 0.15
        r = 26 if on else 22
        col = GOLD if on else (58, 96, 99)
        d.ellipse([x - r, y - r, x + r, y + r], fill=col + (255,))
    p = pr(u, 0.35, 3.60)
    d.rounded_rectangle([280, 1350, 800, 1360], 5, fill=(58, 96, 99, 255))
    if p > 0.02:
        d.rounded_rectangle([280, 1350, 280 + 520 * min(p, 1.0), 1360], 5, fill=GOLD + (255,))
    if u > 3.70:
        S.place(fr, S.text_layer('تم الذكر', naskh(76), GOLD), 540, 1490, 1.0, pr(u, 3.70, 4.05))
    return zoom(fr, push(u, dur, 0.05))

PRAY = [('الفجر', '٥:١٤'), ('الشروق', '٦:٣٦'), ('الظهر', '١١:٤٧'),
        ('العصر', '٢:٢٩'), ('المغرب', '٤:٥٤'), ('العشاء', '٦:٢٤')]

def sc_pray(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    d.text((540, 440), 'مواقيت الصلاة', font=cairo(76, 700), fill=CREAM, anchor='mm')
    d.text((540, 528), 'القاهرة — النهاردة', font=cairo(44, 500), fill=(170, 198, 196), anchor='mm')
    cx, cy, r = 540, 730, 205
    p = eo(pr(u, 0.0, 0.85))
    d.arc([cx - r, cy - r, cx + r, cy + r], 200, 340, fill=(70, 120, 118, 170), width=4)
    if p > 0.02:
        d.arc([cx - r, cy - r, cx + r, cy + r], 200, 200 + 140 * min(p, 1.0), fill=GOLD + (255,), width=7)
        ang = math.radians(200 + 140 * min(p, 1.0))
        sx, sy = cx + r * math.cos(ang), cy + r * math.sin(ang)
        d.ellipse([sx - 15, sy - 15, sx + 15, sy + 15], fill=(255, 236, 180, 255))
    for i, (name, tm) in enumerate(PRAY):
        a = pr(u, 0.50 + i * 0.11, 0.85 + i * 0.11)
        if a <= 0: continue
        y = 1000 + i * 120
        hl = (i == 2 and u > 2.25)
        if hl:
            blit_rect(fr, (250, y - 54, 830, y + 54), 26, (255, 255, 255, 18), GOLD + (255,), 3)
        d = ImageDraw.Draw(fr)
        d.text((790, y), name, font=cairo(56, 600), fill=(GOLD if hl else CREAM), anchor='rm')
        d.text((300, y), tm, font=cairo(60, 700), fill=CREAM, anchor='lm')
    if u > 2.55:
        d = ImageDraw.Draw(fr)
        d.text((540, 1760), 'الصلاة القادمة', font=cairo(46, 600), fill=GOLD, anchor='mm')
    return zoom(fr, push(u, dur, 0.05))

def sc_hadith(u, dur):
    fr = S.BG.copy()
    l1 = S.text_layer('إنما الأعمال بالنيات،', naskh(118), CREAM)
    l2 = S.text_layer('وإنما لكل امرئ', naskh(118), CREAM)
    l3 = S.text_layer('ما نوى', naskh(118), CREAM)
    a1 = pr(u, 0.25, 1.15); a2 = pr(u, 1.45, 2.35); a3 = pr(u, 2.65, 3.35)
    S.place(fr, S.reveal_below(l1, eo(a1)), 540, 540, 1.0)
    S.place(fr, S.reveal_below(l2, eo(a2)), 540, 710, 1.0)
    S.place(fr, S.reveal_below(l3, eo(a3)), 540, 880, 1.0)
    if a1 > 0.9:
        d = ImageDraw.Draw(fr)
        w1 = S.text_layer('إنما', naskh(118), CREAM).width / OS
        xr = 540 + (l1.width / OS) / 2
        k = pr(u, 1.15, 1.50)
        d.rectangle([xr - w1 * k, 622, xr, 628], fill=GOLD + (255,))
    sp = pr(u, 3.60, 4.30)
    if sp > 0.02:
        sc = back(sp)
        rr = max(30, int(210 * sc))
        ring = seal_ring(rr)
        fr.alpha_composite(la(ring, min(1.0, sp * 1.5)), (int(540 - rr), int(1235 - rr)))
        S.place(fr, S.text_layer('صحيح', naskh(max(8, int(104 * sc))), GOLD), 540, 1235 - 8 * sc, 1.0, min(1.0, sp * 1.5))
    tq = pr(u, 4.70, 5.50)
    if tq > 0:
        S.place(fr, S.text_layer('متفق عليه', cairo(56, 600), CREAM), 540, 1540, 1.0, tq)
    return zoom(fr, push(u, dur, 0.04))

CARDS = [('غزوة بدر', 'أول لقاء فاصل مع قريش', (142, 59, 47)),
         ('غزوة أحد', 'درس الطاعة والثبات', (44, 90, 95)),
         ('غزوة الخندق', 'حصار المدينة وحفر الخندق', (27, 68, 75)),
         ('غزوة خيبر', 'حصون خيبر شمال المدينة', (107, 127, 122)),
         ('فتح مكة', 'العفو عند المقدرة', (176, 140, 74)),
         ('غزوة تبوك', 'جيش العسرة في الشمال', (20, 52, 58))]

def la(im, a):
    if a >= 0.999: return im
    r, g, b, al = im.split()
    al = al.point(lambda v: int(v * max(0.0, min(1.0, a))))
    return Image.merge('RGBA', (r, g, b, al))

def sc_sirah(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    d.text((540, 430), 'السيرة والغزوات', font=cairo(68, 700), fill=CREAM, anchor='mm')
    d.rectangle([440, 486, 640, 490], fill=GOLD + (255,))
    pos = u / 1.0
    idx = int(min(max(pos, 0), 5))
    f = pos - idx
    name, line, col = CARDS[idx]
    k_in = eo(pr(f, 0.0, 0.22))
    sc = 0.94 + 0.06 * k_in
    cw, chh = 800, 700
    card = Image.new('RGBA', (cw, chh), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)
    bright = tuple(min(255, int(c * 1.22 + 16)) for c in col)
    cd.rounded_rectangle([0, 0, cw - 1, chh - 1], 40, fill=bright + (255,))
    cd.rounded_rectangle([0, 0, cw - 1, chh - 1], 40, outline=(255, 255, 255, 46), width=2)
    cd.rounded_rectangle([60, 60, cw - 60, 66], 3, fill=(255, 255, 255, 40))
    for k in range(3):
        ax = cw / 2 - 90 + k * 90
        cd.arc([ax - 40, 190, ax + 40, 300], 180, 360, fill=(255, 255, 255, 70), width=5)
    cd.text((cw / 2, 430), name, font=cairo(64, 700), fill=CREAM, anchor='mm')
    cd.text((cw / 2, 530), line, font=naskh(46), fill=(250, 244, 232), anchor='mm')
    if sc != 1.0:
        card = card.resize((int(cw * sc), int(chh * sc)), Image.LANCZOS)
    if idx > 0 and k_in < 0.999:
        pn, pl, pc = CARDS[idx - 1]
        prev = Image.new('RGBA', (cw, chh), (0, 0, 0, 0))
        pd = ImageDraw.Draw(prev)
        br = tuple(min(255, int(c * 1.22 + 16)) for c in pc)
        pd.rounded_rectangle([0, 0, cw - 1, chh - 1], 40, fill=br + (255,))
        pd.rounded_rectangle([0, 0, cw - 1, chh - 1], 40, outline=(255, 255, 255, 46), width=2)
        pd.rounded_rectangle([60, 60, cw - 60, 66], 3, fill=(255, 255, 255, 40))
        for k in range(3):
            ax = cw / 2 - 90 + k * 90
            pd.arc([ax - 40, 190, ax + 40, 300], 180, 360, fill=(255, 255, 255, 70), width=5)
        pd.text((cw / 2, 430), pn, font=cairo(64, 700), fill=CREAM, anchor='mm')
        pd.text((cw / 2, 530), pl, font=naskh(46), fill=(250, 244, 232), anchor='mm')
        fr.alpha_composite(la(prev, 1.0 - k_in), (int(540 - cw / 2), int(760)))
    fr.alpha_composite(la(card, k_in), (int(540 - card.width / 2), int(760 + (chh - card.height) / 2)))
    # dots
    for i in range(6):
        x = 540 - 75 + i * 30
        d.ellipse([x - 5, 1540 - 5, x + 5, 1540 + 5], fill=(GOLD if i == idx else (70, 110, 112)) + (255,))
    return zoom(fr, push(u, dur, 0.04))

def sc_search(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    d.text((540, 450), 'ابحث في كل ذلك', font=cairo(72, 700), fill=CREAM, anchor='mm')
    fw, fh = 900, 132
    x0, y0 = 540 - fw / 2, 560
    blit_rect(fr, (x0, y0, x0 + fw, y0 + fh), 66, (255, 255, 255, 26), GOLD + (210,), 3)
    typed = 'الصبر'
    k = int(round(pr(u, 0.10, 0.90) * len(typed)))
    if k > 0:
        d = ImageDraw.Draw(fr)
        d.text((x0 + fw - 48, y0 + fh / 2), typed[:k], font=cairo(58, 600), fill=CREAM, anchor='rm')
    rows = ['القرآن', 'الحديث', 'السيرة', 'الأذكار']
    for i, lab in enumerate(rows):
        a = pr(u, 1.05 + i * 0.20, 1.35 + i * 0.20)
        if a <= 0: continue
        y = 780 + i * 140 - (1 - eo(a)) * 44
        blit_rect(fr, (x0, y, x0 + fw, y + 116), 26, (255, 255, 255, 44), (255, 255, 255, 70), 2)
        d = ImageDraw.Draw(fr)
        d.text((x0 + fw - 44, y + 58), lab, font=cairo(50, 600), fill=CREAM, anchor='rm')
        d.ellipse([x0 + 46, y + 48, x0 + 66, y + 68], fill=GOLD + (200,))
    v = pr(u, 2.45, 3.25)
    if v > 0:
        clean = S.BG.copy()
        scrim(clean, TEAL_D, 0.30)
        S.place(clean, S.text_layer('واصبر وما صبرك إلا بالله', naskh(78), CREAM), 540, 960, 1.0, 1.0)
        fr = Image.blend(fr.convert('RGB'), clean.convert('RGB'), min(1.0, v)).convert('RGBA')
    return zoom(fr, push(u, dur, 0.05))

ICONS = [('القرآن', (27, 68, 75)), ('الحديث', (142, 59, 47)), ('الأذكار', (44, 90, 95)),
         ('المواقيت', (107, 127, 122)), ('القبلة', (176, 140, 74)), ('السيرة', (20, 52, 58))]

def sc_phone(u, dur):
    fr = S.BG.copy()
    d = ImageDraw.Draw(fr)
    pw, ph = 720, 1440
    x0, y0 = 540 - pw / 2, 260
    d.rounded_rectangle([x0, y0, x0 + pw, y0 + ph], 64, fill=PAPER + (255,), outline=(230, 222, 208, 255), width=3)
    d.rounded_rectangle([x0 + pw / 2 - 60, y0 + 26, x0 + pw / 2 + 60, y0 + 38], 6, fill=(210, 202, 188, 255))
    d.text((x0 + pw - 56, y0 + 130), 'سكينة', font=cairo(56, 700), fill=INK, anchor='ra')
    for i, (lab, col) in enumerate(ICONS):
        a = pr(u, 0.05 + i * 0.12, 0.45 + i * 0.12)
        if a <= 0: continue
        cx = x0 + 200 + (i % 2) * 320
        cy = y0 + 320 + (i // 2) * 330
        sc = 0.85 + 0.15 * back(a)
        iw = int(150 * sc)
        d.rounded_rectangle([cx - iw / 2, cy - iw / 2, cx + iw / 2, cy + iw / 2], int(38 * sc), fill=col + (255,))
        d.text((cx, cy + iw / 2 + 44), lab, font=cairo(38, 600), fill=INK, anchor='mm')
    dim = pr(u, 2.05, 2.55)
    if dim > 0:
        scrim(fr, TEAL_D, 0.80 * dim)
        d = ImageDraw.Draw(fr)
        t = S.text_layer('العلم والذكر', naskh(112), GOLD)
        S.place(fr, t, 540, 980, 1.0, dim)
        d.rectangle([440, 1080, 640, 1084], fill=GOLD + (int(180 * dim),))
    return zoom(fr, push(u, dur, 0.06))

def app_icon(fr, cx, cy, s, a=1.0):
    d = ImageDraw.Draw(fr)
    r = s / 2
    d.rounded_rectangle([cx - r, cy - r, cx + r, cy + r], int(s * 0.24), fill=GOLD + (int(255 * a),))
    d.arc([cx - s * 0.26, cy - s * 0.26, cx + s * 0.26, cy + s * 0.26], 40, 320,
          fill=TEAL_D + (int(255 * a),), width=int(s * 0.055))
    d.ellipse([cx + s * 0.10, cy - s * 0.30, cx + s * 0.19, cy - s * 0.21], fill=TEAL_D + (int(255 * a),))

def sc_end(u, dur):
    fr = S.BG.copy()
    ic = pr(u, 0.0, 0.50)
    if ic > 0:
        app_icon(fr, 540, 560, 280 * back(ic), min(1.0, ic * 1.4))
    n = pr(u, 0.45, 1.00)
    if n > 0:
        S.place(fr, S.reveal_below(S.text_layer('سكينة', cairo(210, 700), CREAM), eo(n)), 540, 840, 1.0)
    tg = pr(u, 1.00, 1.50)
    if tg > 0:
        S.place(fr, S.text_layer('رفيقك في العلم والذكر', naskh(64), CREAM), 540, 990, 1.0, tg)
    bt = pr(u, 1.50, 2.05)
    if bt > 0:
        lab = S.text_layer('حمّل التطبيق الآن', cairo(54, 700), INK)
        bw, bh = lab.width / OS, lab.height / OS
        pw, phh = bw + 100, 124
        pulse = 1.0 + 0.03 * math.sin(max(0.0, u - 2.35) * 9.0) if 2.35 < u < 3.0 else 1.0
        pw *= pulse; phh *= pulse
        d = ImageDraw.Draw(fr)
        y = 1160 + (1 - eo(bt)) * 60
        d.rounded_rectangle([540 - pw / 2, y - phh / 2, 540 + pw / 2, y + phh / 2], 62, fill=GOLD + (255,))
        S.place(fr, lab, 540, y, 1.0, min(1.0, bt * 1.3))
    dv = pr(u, 2.95, 3.45)
    if dv > 0:
        S.place(fr, S.text_layer('تطوير يوسف', cairo(48, 600), CREAM), 540, 1610, 1.0, dv)
    return zoom(fr, push(u, dur, 0.06))

SHOTS = [(0.0, 1.0, sc_open), (1.0, 3.0, sc_head), (3.0, 5.0, sc_books),
         (5.0, 9.5, sc_daily), (9.5, 14.5, sc_dhikr), (14.5, 18.0, sc_pray),
         (18.0, 24.5, sc_hadith), (24.5, 31.5, sc_sirah), (31.5, 35.5, sc_search),
         (35.5, 39.5, sc_phone), (39.5, 45.0, sc_end)]
WIPE_AT = {2: True, 4: True, 6: True, 7: True, 10: True}
WIPE = 0.34

_pc = {}
def _prev(i):
    if i not in _pc:
        t0, t1, fn = SHOTS[i]
        _pc[i] = fn(t1 - t0 - 0.001, t1 - t0).convert('RGBA')
    return _pc[i]

def wipe(a, b, p):
    xw = int(W * p)
    out = a.copy()
    if xw > 0:
        m = Image.new('L', (W, H), 0)
        ImageDraw.Draw(m).rectangle([0, 0, xw, H], fill=255)
        out.paste(b, (0, 0), m)
    d = ImageDraw.Draw(out)
    if 0 < xw < W:
        d.rectangle([xw - 4, 0, xw + 3, H], fill=GOLD + (235,))
    return out

def frame_at(t):
    i = 0
    for k, (t0, t1, fn) in enumerate(SHOTS):
        if t0 <= t < t1:
            i = k; break
    else:
        i = len(SHOTS) - 1
    t0, t1, fn = SHOTS[i]
    u = t - t0
    fr = fn(u, t1 - t0).convert('RGBA')
    if i in WIPE_AT and u < WIPE:
        fr = wipe(_prev(i - 1), fr, eio(u / WIPE))
    return fr.convert('RGB')

def render(start, n, out):
    cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H),
           '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
           '-pix_fmt', 'yuv420p', out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(start, min(start + n, NF)):
        p.stdin.write(np.ascontiguousarray(frame_at(f / FPS)).tobytes())
    p.stdin.close(); p.wait()

if __name__ == '__main__':
    if sys.argv[1] == 'still':
        for a in sys.argv[2:]:
            t = float(a)
            frame_at(t).save('f_%s.png' % a)
            print('still', a, flush=True)
    elif sys.argv[1] == 'seg':
        s0 = int(sys.argv[2]); n = int(sys.argv[3]); out = sys.argv[4]
        render(s0, n, out); print('seg done', s0, n, out)
