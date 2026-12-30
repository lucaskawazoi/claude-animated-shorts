"""A mesa de Herschel, 1800 (a virada do ep6): a faixa de cores do prisma sobre a madeira e o termômetro que anda e sobe na palavra.
As alturas seguem o que ele anotou (Phil. Trans., vol. 90): violeta +2 °F, verde +3¼, vermelho +6⅞, logo depois do vermelho +9.
quadro(passos, t, mesa): passos = [[t, op, …]] em segundos do filme. ops: faixa · rot texto x · leva i · sobe i · brilho · linha · campeao
Teste: uv run --with pillow --with numpy python prisma.py → pesquisa/prisma-teste.jpg"""
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
D = Path(__file__).resolve().parent
W, H = 1920, 1080
X0, X1, Y0, Y1 = 250, 1240, 650, 860            # a faixa visível na mesa
PX = (350, 735, 1120, 1450)                     # violeta, verde, vermelho, depois do vermelho
NIV = (0.12, 0.27, 0.36, 0.64, 0.80)            # repouso, +2, +3,25, +6,9, +9
CX = lambda n: 610 - n * 380                    # nível do mercúrio → y (o bulbo pousa na faixa)
CORES = [(0.0, (96, 40, 190)), (0.17, (70, 60, 225)), (0.33, (40, 140, 235)), (0.48, (60, 200, 90)), (0.63, (240, 225, 70)), (0.78, (250, 140, 40)), (0.92, (225, 40, 30)), (1.0, (150, 14, 14))]
_c = {}
FN = lambda peso, t: (lambda f: (f.set_variation_by_axes([peso]), f)[1])(ImageFont.truetype(str(D / 'fontes/Montserrat.ttf'), t))
suave = lambda k: (lambda k: k * k * (3 - 2 * k))(max(0.0, min(1.0, k)))
def cor(x):
    for (a, ca), (b, cb) in zip(CORES, CORES[1:]):
        if x <= b: k = (x - a) / (b - a); return tuple(ca[i] + (cb[i] - ca[i]) * k for i in range(3))
    return CORES[-1][1]
def _luz():
    """Faixa + leque que vem do prisma (fora do quadro, no alto), em preto para somar à madeira."""
    if 'luz' in _c: return _c['luz']
    a = np.zeros((H, W, 3), np.float32); xs = np.arange(X0 - 30, X1 + 31)
    for x in xs:
        u = (x - X0) / (X1 - X0); f = min(1, max(0, (x - X0 + 30) / 60)) * min(1, max(0, (X1 + 30 - x) / 60)); a[Y0:Y1, x] = np.array(cor(max(0, min(1, u)))) * f * 0.92
    faixa = Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(9))
    l = Image.new('RGB', (W, H)); d = ImageDraw.Draw(l); n = 90
    for i in range(n):
        u0, u1 = i / n, (i + 1) / n; c = tuple(int(v * 0.17) for v in cor((u0 + u1) / 2)); ap = 860
        d.polygon([(ap + (u0 - .5) * 40, -40), (ap + (u1 - .5) * 40, -40), (X0 + (X1 - X0) * u1, Y0 + 10), (X0 + (X1 - X0) * u0, Y0 + 10)], fill=c)
    _c['luz'] = (faixa, l.filter(ImageFilter.GaussianBlur(14))); return _c['luz']
def _calor():
    if 'calor' in _c: return _c['calor']
    l = Image.new('RGB', (W, H)); ImageDraw.Draw(l).rounded_rectangle((X1 + 30, Y0 + 4, X1 + 430, Y1 - 4), 60, fill=(150, 46, 20)); _c['calor'] = l.filter(ImageFilter.GaussianBlur(46)); return _c['calor']
def _termo(n):
    """Termômetro de 1800: régua de marfim, tubo de vidro, mercúrio escuro, bulbo pintado de preto."""
    s = 2; w, h = 150 * s, 620 * s; m = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(m)
    d.rounded_rectangle((14 * s, 6 * s, 136 * s, 470 * s), 12 * s, fill=(236, 226, 200, 255), outline=(120, 96, 62, 255), width=3 * s)
    for i in range(0, 21):
        y = (440 - i * 20) * s; g = i % 5 == 0; d.line((104 * s if g else 112 * s, y, 126 * s, y), fill=(70, 54, 38, 255), width=(3 if g else 2) * s)
    d.rounded_rectangle((63 * s, 20 * s, 87 * s, 520 * s), 12 * s, fill=(250, 248, 240, 255), outline=(150, 140, 120, 255), width=2 * s)
    y = (450 - n * 380) * s; d.rectangle((68 * s, y, 82 * s, 530 * s), fill=(172, 30, 26, 255)); d.ellipse((68 * s, y - 7 * s, 82 * s, y + 7 * s), fill=(172, 30, 26, 255))
    d.ellipse((49 * s, 506 * s, 101 * s, 558 * s), fill=(34, 26, 24, 255), outline=(110, 90, 70, 255), width=2 * s); d.ellipse((60 * s, 516 * s, 74 * s, 530 * s), fill=(150, 130, 120, 190))
    return m.resize((150, 620), Image.LANCZOS)
def quadro(passos, t, mesa):
    if 'mesa' not in _c: b = ImageOps.fit(mesa.convert('RGB'), (W, H), Image.LANCZOS); _c['mesa'] = Image.blend(b, b.filter(ImageFilter.GaussianBlur(3)), 0.6).point(lambda v: int(v * 0.52))
    q = _c['mesa'].copy(); P = [(p[0], p[1], *p[2:]) for p in passos if p[0] <= t]; achou = lambda op: next((t - p[0] for p in P if p[1] == op), None)
    f = achou('faixa')
    if f is not None:
        k = suave(f / 1.1); fx, lq = _luz(); x = int(X0 - 40 + (X1 - X0 + 80) * k); m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle((0, 0, x, H), fill=255); m = m.filter(ImageFilter.GaussianBlur(24))
        osc = 0.97 + 0.03 * math.sin(t * 2.1); luz = ImageChops.add(fx, lq.point(lambda v: int(v * min(1, f / 0.6)))); q = ImageChops.screen(q, Image.composite(luz, Image.new('RGB', (W, H)), m).point(lambda v: int(v * osc)))
    b = achou('brilho')
    if b is not None: k = suave(b / 1.2) * (0.80 + 0.20 * math.sin(t * 3.0)); q = ImageChops.screen(q, _calor().point(lambda v: int(v * k)))
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    # onde está o termômetro e quanto marca
    lev, sob = [p for p in P if p[1] == 'leva'], [p for p in P if p[1] == 'sobe']; n = NIV[0]
    for p in sob: n += (NIV[p[2] + 1] - n) * suave((t - p[0]) / 1.0)
    for i, p in enumerate(sob):   # a marca que fica na altura que cada cor alcançou
        sai = next((l[0] for l in lev if l[0] > p[0]), None)
        if sai is None: continue
        a = int(235 * suave((t - sai) / 0.4)); x, y = PX[p[2]], 1130 - 620 + (450 - NIV[p[2] + 1] * 380) - 210
        for yy in range(int(y), Y0 - 6, 22): d.line((x, yy, x, min(yy + 11, Y0 - 6)), fill=(240, 230, 206, a), width=4)
        d.line((x - 46, y, x + 46, y), fill=(240, 230, 206, a), width=7)
    for p in P:
        if p[1] == 'rot':
            k = suave((t - p[0]) / 0.35); f_ = FN(700, 38); txt, x = p[2], p[3]; passo = 6; larg = sum(d.textlength(c, font=f_) + passo for c in txt) - passo; xx = x - larg / 2
            for c in txt: d.text((xx, 920 - 12 * (1 - k)), c, font=f_, fill=(246, 238, 218, int(255 * k))); xx += d.textlength(c, font=f_) + passo
    l = achou('linha')
    if l is not None:
        k = suave(l / 0.5); y0 = 330; d.line((X1 + 14, Y1 + 20, X1 + 14, Y1 + 20 - (Y1 + 20 - y0) * k), fill=(250, 242, 224, 255), width=6); f_ = FN(800, 46); a = int(255 * suave((l - 0.25) / 0.4))
        for i, txt in enumerate(('YOUR EYES', 'STOP HERE')): d.text((X1 - 22, y0 + 26 + i * 58), txt, font=f_, fill=(250, 242, 224, a), anchor='rm')
    if lev:
        i = lev[-1]; k = suave((t - i[0]) / 0.55); de = PX[lev[-2][2]] if len(lev) > 1 else -160; x = de + (PX[i[2]] - de) * k; y = 300 - 34 * math.sin(math.pi * k); ter = _termo(n)
        so = Image.new('RGBA', ter.size, (0, 0, 0, 0)); so.putalpha(ter.getchannel('A').filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.55))); lay.alpha_composite(so, (max(0, int(x - 75 + 14)), int(y + 16))) if x > 61 else None
        if x > 75: lay.alpha_composite(ter, (int(x - 75), int(y)))
    c = achou('campeao')
    if c is not None:
        k = suave(c / 0.35); f_ = FN(800, 44); txt = 'THE WARMEST PLACE'; larg = d.textlength(txt, font=f_) + 70; x = PX[3]; d.rectangle((x - larg / 2, 186, x - larg / 2 + larg * k, 262), fill=(176, 34, 28, 245))
        if k >= 1: d.text((x, 224), txt, font=f_, fill=(255, 250, 244, 255), anchor='mm')
    return Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
if __name__ == '__main__':
    m = D / 'ia/mesa_escura.png'; mesa = Image.open(m) if m.exists() else Image.new('RGB', (W, H), (120, 84, 52))
    ps = [[0, 'faixa'], [1.2, 'rot', 'VIOLET', 350], [1.6, 'rot', 'RED', 1120], [3, 'leva', 0], [4, 'sobe', 0], [6, 'leva', 1], [6.8, 'sobe', 1], [8, 'leva', 2], [8.8, 'sobe', 2], [11, 'leva', 3], [12, 'rot', 'NO COLOR AT ALL', 1500], [14, 'sobe', 3], [14.4, 'campeao'], [17, 'brilho'], [19, 'linha']]
    f = Image.new('RGB', (W, H * 2))
    for i, t in enumerate((0.6, 5.2, 7.9, 10.5, 13, 15.6, 18.4, 20.5)): f.paste(quadro(ps, t, mesa).resize((W // 2, H // 2)), (i % 2 * W // 2, i // 2 * H // 2))
    f.save(D / 'pesquisa/prisma-teste.jpg', quality=88); print('ok')
