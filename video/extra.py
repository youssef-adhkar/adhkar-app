import sample as S
from PIL import Image, ImageDraw

W, H = S.W, S.H
def L(txt, face, sz, col, wght=None):
    if face == 'n': return S.text_layer(txt, S.fnt(S.NASKH, sz), col)
    return S.text_layer(txt, S.fnt(S.CAIRO, sz, wght), col)

def hadith():
    fr = S.BG.copy()
    l1 = L('إنما الأعمال بالنيات،', 'n', 96, S.CREAM)
    l2 = L('وإنما لكل امرئ', 'n', 96, S.CREAM)
    l3 = L('ما نوى', 'n', 96, S.CREAM)
    S.place(fr, l1, 540, 660, 1.0); S.place(fr, l2, 540, 800, 1.0); S.place(fr, l3, 540, 920, 1.0)
    d = ImageDraw.Draw(fr)
    w1 = L('إنما', 'n', 96, S.CREAM).width / S.OS
    xr = 540 + (l1.width / S.OS) / 2
    d.rectangle([xr - w1, 727, xr, 732], fill=S.GOLD + (255,))
    cx, cy, r = 540, 1230, 176
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=S.GOLD + (255,), width=5)
    d.ellipse([cx - r + 16, cy - r + 16, cx + r - 16, cy + r - 16], outline=S.GOLD + (110,), width=2)
    S.place(fr, L('صحيح', 'n', 84, S.GOLD), cx, cy - 6, 1.0)
    S.place(fr, L('متفق عليه', 'c', 48, S.CREAM, 600), 540, 1490, 1.0)
    return fr

def endcard():
    fr = S.BG.copy()
    S.place(fr, L('سكينة', 'c', 210, S.CREAM, 700), 540, 690, 1.0)
    S.place(fr, L('رفيقك في العلم والذكر', 'n', 64, S.CREAM), 540, 880, 1.0)
    btn = L('حمّل التطبيق الآن', 'c', 54, S.INK, 700)
    bw, bh = btn.width / S.OS, btn.height / S.OS
    d = ImageDraw.Draw(fr)
    pw, ph = bw + 100, 124
    x0, y0 = 540 - pw / 2, 1050 - ph / 2
    d.rounded_rectangle([x0, y0, x0 + pw, y0 + ph], 62, fill=S.GOLD + (255,))
    S.place(fr, btn, 540, 1050, 1.0)
    S.place(fr, L('تطوير يوسف', 'c', 48, S.CREAM, 600), 540, 1610, 1.0)
    return fr

h = hadith(); h.save('h_frame.png')
e = endcard(); e.save('e_frame.png')
h.crop((150, 740, 570, 880)).resize((1680, 560), Image.LANCZOS).save('c_hamza.png')
h.crop((340, 1030, 740, 1430)).resize((1000, 1000), Image.LANCZOS).save('c_seal.png')
e.crop((330, 1560, 750, 1660)).resize((1680, 400), Image.LANCZOS).save('c_dev.png')
e.crop((300, 970, 780, 1130)).resize((1440, 480), Image.LANCZOS).save('c_btn.png')
print('ok')
