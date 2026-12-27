"""Desenho a giz na lousa, traço a traço, no tempo da fala (recurso novo do ep4: a virada). filme.py importa `desenho`.
Passos: [t, op, params] com t em segundos absolutos do filme; o estado em t é a soma dos passos já começados, então a câmera
pode cortar para outra imagem e voltar ao mesmo desenho. Conferir sozinho: python3 giz.py  → giz-prova.jpg"""
import math, random
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
from pathlib import Path
D = Path(__file__).resolve().parent; W, H = 1920, 1080
GIZ, FOGO, NORTE = (238, 234, 222), (240, 138, 66), (250, 214, 110)
_c = {}

def grao():
    if 'g' not in _c:
        random.seed(4); n = Image.effect_noise((W // 2, H // 2), 95).resize((W, H), Image.BICUBIC); f = Image.effect_noise((W, H), 70)
        _c['g'] = ImageChops.lighter(n, f).point(lambda v: 255 if v > 150 else int(max(0, v - 70) * 2.6))
    return _c['g']

def lousa():
    """Quadro negro de sala de aula: verde-carvão, apagado muitas vezes (manchas largas de pó) e moldura fora do quadro."""
    if 'l' not in _c:
        random.seed(9); b = Image.new('RGB', (W, H), (38, 44, 42)); m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
        for _ in range(26):
            x, y, r, a = random.randint(-200, W), random.randint(-100, H), random.randint(260, 760), random.randint(8, 22)
            d.line([(x, y), (x + r, y + random.randint(-120, 120))], fill=a, width=random.randint(70, 150))
        m = ImageChops.add(m.filter(ImageFilter.GaussianBlur(34)), Image.effect_noise((W // 3, H // 3), 16).resize((W, H), Image.BICUBIC).point(lambda v: max(0, v - 128)))
        b = Image.composite(Image.new('RGB', (W, H), (150, 152, 146)), b, m)
        v = Image.radial_gradient('L').resize((W, H)).point(lambda x: int(x * 0.62)); _c['l'] = Image.composite(Image.new('RGB', (W, H), (8, 10, 10)), b, v)
    return _c['l'].copy()

def mao(pts, seed, amp=2.2):
    """Traço de mão: reamostra a linha a cada ≈ 9 px e treme um pouco (ruído suave)."""
    r = random.Random(seed); out = []; fx, fy = r.uniform(0, 9), r.uniform(0, 9)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0) / 9))
        for i in range(n): k = i / n; s = len(out) * 0.23; out.append((x0 + (x1 - x0) * k + amp * math.sin(s + fx) * math.sin(s * 0.41), y0 + (y1 - y0) * k + amp * math.cos(s * 0.83 + fy)))
    return out + [pts[-1]]

arco = lambda cx, cy, r, a0, a1, n=48, ry=None: [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + (ry or r) * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
# a chave, deitada, dentes para a direita (o norte): argola, haste, dentes
CX, CY = 440, 500
CHAVE = [arco(CX, CY, 168, 18, 342), arco(CX, CY, 92, 0, 362),
         [(CX + 158, CY - 54), (1530, CY - 54), (1530, CY + 54), (1494, CY + 54), (1494, CY + 196), (1410, CY + 196), (1410, CY + 128), (1362, CY + 128), (1362, CY + 196), (1278, CY + 196), (1278, CY + 54), (CX + 158, CY + 54)]]
IMAS = [(CX - 130, CY), (CX - 66, CY - 112), (CX + 66, CY - 112), (CX - 66, CY + 112), (CX + 66, CY + 112)] + [(690 + i * 98, CY) for i in range(9)] + [(1452, CY + 118), (1322, CY + 118)]
SORTE = [(37 + i * 137 + (i * i * 29) % 90) % 360 for i in range(len(IMAS))]
SORTE = [a if 35 < a < 325 else a + 90 for a in SORTE]
CHAMAS = [(560 + i * 118, 26 * ((i * 5) % 3)) for i in range(9)]

def curva(p, n=7):
    """Catmull-Rom: passa pelos pontos sem quina (as chamas)."""
    q = [p[0], *p, p[-1]]; out = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]):
        for i in range(n):
            t = i / n; out.append(tuple(0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return out + [p[-1]]

def chama(x, dy, fase=0.0):
    y = CY + 390; h = 158 + dy; s = 14 * math.sin(fase)
    return curva([(x - 30, y), (x - 50, y - h * 0.30), (x - 30 + s * .5, y - h * 0.58), (x - 14 + s, y - h * 0.80), (x + 6 + s * 1.8, y - h), (x + 20 + s, y - h * 0.72), (x + 44 + s * .4, y - h * 0.42), (x + 46, y - h * 0.18), (x + 28, y)])

def seta(x, y, a, c=78):
    dx, dy = math.cos(math.radians(a)) * c / 2, math.sin(math.radians(a)) * c / 2; p = (x + dx, y + dy); asa = lambda g: (p[0] + 20 * math.cos(math.radians(a + g)), p[1] + 20 * math.sin(math.radians(a + g)))
    return [[(x - dx, y - dy), p], [asa(148), p, asa(-148)]]

class Tela:
    def __init__(s): s.m = {}
    def traco(s, pts, cor=GIZ, larg=8, k=1.0, seed=1, alfa=255, amp=2.2):
        if k <= 0 or alfa <= 0: return
        q = mao(pts, seed, amp); q = q[:max(2, int(len(q) * min(1, k)) + 1)]
        L = s.m.setdefault(cor, Image.new('L', (W, H), 0)); t = L if alfa >= 255 else Image.new('L', (W, H), 0)
        ImageDraw.Draw(t).line([(round(x), round(y)) for x, y in q], fill=int(alfa), width=larg, joint='curve')
        if t is not L: s.m[cor] = ImageChops.lighter(L, t)
    def texto(s, txt, x, y, tam, k, cor=GIZ):
        if k <= 0: return
        f = ImageFont.truetype(str(D / 'fontes/Kalam-Bold.ttf'), tam); t = Image.new('L', (W, H), 0); d = ImageDraw.Draw(t); l = d.textlength(txt, font=f)
        d.text((x, y), txt, font=f, fill=255, anchor='mm'); c = Image.new('L', (W, H), 0); x0 = x - l / 2 - 20
        ImageDraw.Draw(c).rectangle((x0, 0, x0 + (l + 40) * min(1, k), H), fill=255); s.m[cor] = ImageChops.lighter(s.m.get(cor, Image.new('L', (W, H), 0)), ImageChops.multiply(t, c)); return l
    def pronta(s):
        b = lousa()
        for cor, m in s.m.items():
            m = ImageChops.multiply(m.filter(ImageFilter.GaussianBlur(1.1)), grao()); po = m.filter(ImageFilter.GaussianBlur(9)).point(lambda v: int(v * 0.30))
            b = Image.composite(Image.new('RGB', (W, H), cor), b, ImageChops.lighter(m, po))
        return b

def contagem(T, n, x0, y0, alt, dur, k, por_linha=25, cor=GIZ):
    """n marcas de giz, a 5ª corta as 4 (a conta dos anos); aparecem uma a uma em dur segundos (k = segundos desde o começo)."""
    pa = alt * 0.30; g = pa * 5.6; ult = min(n, int(k / dur * n) + 1) if k < dur else n
    for i in range(ult):
        q = 1.0 if i < ult - 1 or k >= dur else (k / dur * n) % 1; c, r, l = (i % por_linha) // 5, i % 5, i // por_linha
        x, y = x0 + c * g + r * pa, y0 + l * alt * 1.42; larg = max(4, int(alt / 17))
        if r < 4: T.traco([(x + 3, y), (x - 3 + (i * 7) % 9, y + alt)], cor=cor, larg=larg, k=q, seed=200 + i, amp=min(2.2, alt / 60))
        else: T.traco([(x0 + c * g - pa * 0.55, y + alt * 0.86), (x0 + c * g + pa * 3.6, y + alt * 0.12)], cor=cor, larg=larg, k=q, seed=200 + i, amp=min(2.2, alt / 60))

suave = lambda k: k * k * (3 - 2 * k)
def desenho(passos, t):
    """O quadro no instante t. ops: chave · imas · fogo · solta · esfria · norte · vira · palavra(txt, x, y, tam) · risco(x0, y0, x1, y1) · conta(n, x, y, alt, dur, [por linha])"""
    P = {op: (t0, a) for t0, op, *a in passos if op not in ('palavra', 'risco', 'conta') and t0 <= t}; T = Tela(); e = lambda op: t - P[op][0] if op in P else -1.0
    if 'chave' in P:
        k = e('chave') / 2.0
        for i, c in enumerate(CHAVE): T.traco(c, larg=11, k=min(1, max(0, k * 2.2 - i * 0.55)), seed=i + 3)
    for i, (x, y) in enumerate(IMAS if 'imas' in P else []):
        a = SORTE[i]
        if 'solta' in P:   # solto: gira e treme; depois do norte, para apontando para a direita, um por um
            v = min(e('solta'), 1.2) / 1.2; w = t - P['solta'][0]; a = SORTE[i] + v * (150 * math.sin(w * (1.7 + 0.31 * (i % 5)) + i) + 40 * math.sin(w * 7 + i * 2))
        if 'vira' in P:
            passo = (P['vira'][1] or [0.16])[0]; q = e('vira') - passo * i   # ('vira',) uma a cada 0,16 s; ('vira', 0.07) mais ligeiro
            if q > 0: a0 = ((a + 180) % 360) - 180; k = suave(min(1, q / 0.8)); a = a0 * (1 - k) + 7 * math.sin(q * 6) * math.exp(-q * 1.6) * k
        for s_ in seta(x, y, a): T.traco(s_, cor=NORTE if 'vira' in P and q > 0.5 else GIZ, larg=7, k=(e('imas') - i * 0.11) / 0.25, seed=40 + i, amp=0.8)
    if 'fogo' in P:
        al = 255 * (1 - min(1, max(0, e('esfria') / 1.6))) if 'esfria' in P else 255
        for i, (x, dy) in enumerate(CHAMAS): T.traco(chama(x, dy, t * 5 + i * 1.9 if e('fogo') > 1.6 else 0), cor=FOGO, larg=10, k=(e('fogo') - i * 0.1) / 0.6, seed=70 + i, alfa=al)
        if al < 255:   # o pano passou: fica a sombra das chamas
            for i, (x, dy) in enumerate(CHAMAS): T.traco(chama(x, dy), cor=FOGO, larg=16, seed=70 + i, alfa=34)
    if 'norte' in P:
        for i, y in enumerate((150, 236, 830, 916) if 'esfria' in P else (150, 236)): T.traco([(300, y), (1600, y)], cor=NORTE, larg=5, k=(e('norte') - i * 0.12) / 1.3, seed=90 + i, alfa=150)
        T.texto('N', 1730, CY, 230, (e('norte') - 0.5) / 0.5, NORTE)
    for t0, op, *a in passos:
        if t0 > t: continue
        if op == 'conta': contagem(T, a[0], a[1], a[2], a[3], a[4], t - t0, *(a[5:6] or [25]))
        if op == 'palavra': T.texto(a[0], a[1], a[2], a[3], (t - t0) / (0.055 * len(a[0]) + 0.25))
        if op == 'risco': T.traco([(a[0], a[1]), (a[2], a[3])], cor=NORTE, larg=9, k=(t - t0) / 0.45, seed=int(a[0]))
    return T.pronta()

if __name__ == '__main__':
    A = [[0, 'chave'], [2.4, 'imas'], [6, 'fogo'], [8, 'solta'], [12, 'esfria'], [14, 'norte'], [17, 'vira']]
    B = [[0, 'palavra', 'REMANENCE', 960, 330, 210], [2, 'palavra', 'what remains', 960, 520, 110], [4, 'palavra', 'REMNANT', 960, 760, 210], [6, 'risco', 560, 880, 1360, 880]]
    F = Image.new('RGB', (1280, 360 * 5))
    for i, (p, t) in enumerate([(A, 1.2), (A, 5), (A, 7.2), (A, 10), (A, 13), (A, 16), (A, 18.2), (A, 22), (B, 3.4), (B, 8)]): F.paste(desenho(p, t).resize((640, 360), Image.LANCZOS), (640 * (i % 2), 360 * (i // 2)))
    F.save(D / 'giz-prova.jpg', quality=90); print('giz-prova.jpg')
