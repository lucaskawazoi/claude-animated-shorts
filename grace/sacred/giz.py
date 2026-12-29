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

# ── ep5: uma corrente só faz a roda tremer; três, em turnos, levantam ──
OX, OY, OA = 120, 560, 200; RX, RY, RR = 1500, 560, 215; COR = [GIZ, FOGO, NORTE]
def onda(i, lam, tres):
    x0 = OX + (i * lam / 3 if tres else 0); return [(x0 + d, OY - OA * math.sin(2 * math.pi * d / lam)) for d in range(0, int(OX + 960 - x0), 8)]
def motor(T, P, E, t, passos):
    """ops: onda(i, segundos por ciclo, tres?) · roda · empurra(período) · embala · para · levanta · campo · torre · fios(n)"""
    for t0, op, *a in passos:
        if op == 'onda' and t0 <= t:
            i, per, tres = a[0], a[1], len(a) > 2 and a[2]; lam = 640 if tres else 480; q = onda(i, lam, tres)
            T.traco(q, cor=COR[i], larg=11, k=(t - t0) / (per * len(q) * 8 / lam), seed=20 + i, amp=1.4)
    if any(op == 'onda' and t0 <= t for t0, op, *_ in passos): T.traco([(OX - 20, OY), (OX + 980, OY)], larg=4, seed=8, alfa=120)
    if 'roda' in P:
        ang = 0.0
        if 'embala' in P:
            d = E('embala'); fim = P['para'][0] - P['embala'][0] if 'para' in P else 1e9; ang = 95 * min(d, fim)
            if d > fim: q = min(d - fim, 0.9); ang += 95 * (q - q * q / 1.8)
        if 'empurra' in P and 'levanta' not in P: ang += 2.6 * math.sin(t * 31) + 1.4 * math.sin(t * 47)
        if 'levanta' in P: d = E('levanta'); ang += 130 * (d * d / 4 if d < 2 else d - 1)
        k = E('roda') / 1.1
        T.traco(arco(RX, RY, RR, 0, 362), larg=12, k=k, seed=31); T.traco(arco(RX, RY, 34, 0, 362, 20), larg=9, k=k * 2 - 1, seed=32)
        for j in range(6):
            b = math.radians(ang + j * 60); T.traco([(RX + 36 * math.cos(b), RY + 36 * math.sin(b)), (RX + (RR - 8) * math.cos(b), RY + (RR - 8) * math.sin(b))], larg=8 if j else 16, cor=GIZ if j else NORTE, k=k * 2 - 1, seed=33 + j, amp=0.8)
    if 'empurra' in P and 'levanta' not in P:   # empurra e puxa por cima da roda: a soma é zero
        v = math.sin(2 * math.pi * E('empurra') / P['empurra'][1][0]); c = 250 * v
        if abs(c) > 40:
            y = RY - RR - 70; x0, x1 = RX - c / 2, RX + c / 2; s = 1 if c > 0 else -1
            T.traco([(x0, y), (x1, y)], cor=FOGO, larg=13, seed=51, amp=0.8); T.traco([(x1 - s * 34, y - 28), (x1, y), (x1 - s * 34, y + 28)], cor=FOGO, larg=13, seed=52, amp=0.5)
    if 'campo' in P:   # o empurrão dá a volta: três setas curvas, uma de cada corrente, correndo em roda
        g = E('campo') * 130; al = 255 * min(1, E('campo') / 0.5)
        for j in range(3):
            f = g + j * 120; T.traco(arco(RX, RY, RR + 62, f - 78, f, 24), cor=COR[j], larg=12, seed=61 + j, alfa=al, amp=0.8); b = math.radians(f); X, Y = RX + (RR + 62) * math.cos(b), RY + (RR + 62) * math.sin(b)
            asa = lambda w: (X + 38 * math.cos(b + math.pi / 2 + w), Y + 38 * math.sin(b + math.pi / 2 + w)); T.traco([asa(math.radians(152)), (X, Y), asa(math.radians(-152))], cor=COR[j], larg=12, seed=71 + j, alfa=al, amp=0.5)
    if 'torre' in P:   # torre de transmissão vista de frente: três braços; os fios correm para a torre do fundo
        k = E('torre') / 1.6; X = 760; ps = [[(X - 190, 1000), (X - 34, 330), (X, 110), (X + 34, 330), (X + 190, 1000)]] + [[(X - w, y), (X, y - 46), (X + w, y), (X - w, y)] for w, y in ((230, 330), (290, 480), (230, 630))]
        ps += [[(X - 60 - (y - 420) * .23, y + 110), (X + 38 + (y - 420) * .2, y)] for y in range(400, 900, 125)] + [[(X + 60 + (y - 420) * .23, y + 110), (X - 38 - (y - 420) * .2, y)] for y in range(400, 900, 125)]
        for i, c in enumerate(ps): T.traco(c, larg=9, k=min(1, max(0, k * 3 - i * 0.16)), seed=100 + i)
        n = max([0] + [a[0] for t0, op, *a in passos if op == 'fios' and t0 <= t]); tn = max([-9] + [t0 for t0, op, *a in passos if op == 'fios' and t0 <= t])
        pontos = [(X - w, y) for w, y in ((230, 330), (290, 480), (230, 630))] + [(X + w, y) for w, y in ((230, 330), (290, 480), (230, 630))] + [(X + 120, y) for y in (330, 480, 630)]
        for i, (x, y) in enumerate(pontos[:n]):
            q = min(1, max(0, (t - tn - (i % 3) * 0.12) / 0.4)) if i >= n - 3 else 1; T.traco([(x, y), (x, y + 44)], larg=9, k=q * 2, cor=COR[i // 3], seed=130 + i, amp=0.6)
            fx, fy = 1880, 300 + (i % 3) * 200 + (i // 3) * 62; m = [(x + (fx - x) * j / 20, y + 46 + (fy - y - 46) * j / 20 + 60 * math.sin(math.pi * j / 20)) for j in range(21)]; T.traco(m, larg=6, k=q, cor=COR[i // 3], seed=150 + i, amp=0.8)
        if n: T.texto(str(n), 270, 330, 330, (t - tn) / 0.35, COR[n // 3 - 1])

suave = lambda k: k * k * (3 - 2 * k)
def desenho(passos, t):
    """O quadro no instante t. ops: chave · imas · fogo · solta · esfria · norte · vira · palavra(txt, x, y, tam) · risco(x0, y0, x1, y1) · conta(n, x, y, alt, dur, [por linha])"""
    P = {op: (t0, a) for t0, op, *a in passos if op not in ('palavra', 'risco', 'conta', 'onda', 'fios') and t0 <= t}; T = Tela(); e = lambda op: t - P[op][0] if op in P else -1.0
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
    motor(T, P, e, t, passos)
    for t0, op, *a in passos:
        if t0 > t: continue
        if op == 'conta': contagem(T, a[0], a[1], a[2], a[3], a[4], t - t0, *(a[5:6] or [25]))
        if op == 'palavra': T.texto(a[0], a[1], a[2], a[3], (t - t0) / (0.055 * len(a[0]) + 0.25), tuple(a[4]) if len(a) > 4 else GIZ)   # 5º campo: cor
        if op == 'risco': T.traco([(a[0], a[1]), (a[2], a[3])], cor=NORTE, larg=9, k=(t - t0) / 0.45, seed=int(a[0]))
    return T.pronta()

if __name__ == '__main__':
    A = [[0, 'onda', 0, 2.4], [3, 'roda'], [4.5, 'embala'], [7, 'para'], [8, 'empurra', 2.4]]
    B = [[0, 'onda', 0, 2.4, True], [1, 'onda', 1, 2.4, True], [2, 'onda', 2, 2.4, True], [3, 'palavra', '3', 280, 270, 110], [3.2, 'palavra', '6', 493, 270, 110, FOGO], [3.4, 'palavra', '9', 706, 270, 110, NORTE], [4, 'roda'], [5, 'campo'], [7, 'levanta']]
    C = [[0, 'torre'], [2, 'fios', 3], [4, 'fios', 6], [6, 'fios', 9]]
    casos = [(A, 1.3), (A, 6), (A, 8.6), (A, 9.8), (B, 1.6), (B, 4.2), (B, 6), (B, 9), (C, 2.6), (C, 7)]
    F = Image.new('RGB', (1280, 360 * 5))
    for i, (p, t) in enumerate(casos): F.paste(desenho(p, t).resize((640, 360), Image.LANCZOS), (640 * (i % 2), 360 * (i // 2)))
    F.save(D / 'giz-prova.jpg', quality=90); print('giz-prova.jpg')
