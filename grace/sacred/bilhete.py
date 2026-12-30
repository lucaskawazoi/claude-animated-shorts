"""O bilhete furado (recurso novo do ep6): a lista dos sete sinais é o bilhete de trem da cadela; a cada sinal o alicate do cobrador faz um furo.
quadro(p, t, u, fundo, D): t = segundo do filme, u = segundo do plano. Campos do plano (tempos já em segundos do filme):
  foco=[[t, linha]…]   0 = bilhete inteiro, 0.5 = o alto (a palavra «dog»), 1..7 = perto daquela linha (o primeiro vale desde o começo)
  linhas=[[t]]         as sete linhas entram uma a uma a partir de t   ·  escreve=[[t]] a palavra «dog» a lápis   ·  contorna=[[t, linha]…] contorno na linha
  furos=[[t, linha]…]  o furo, com o alicate e a palavra que aparece  ·  feitos=n  furos que já existem          ·  entra=True  sobe na mesa
Teste: uv run --with pillow --with numpy python bilhete.py  → pesquisa/bilhete-teste.jpg"""
import math, random
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
D = Path(__file__).resolve().parent
W, H = 1920, 1080; CW, CH, S = 900, 1180, 2
SINAIS = ('WHO IS THEIRS', 'WHAT IS COMING', 'WHO IS HURTING', "WHEN IT'S SAFE", 'THE ROOM IS NOT EMPTY', 'WHEN THE ROAD IS CLOSED', 'WHO TO COME TO')
TINTA, VERM, LAPIS = (58, 44, 32), (172, 38, 30), (44, 52, 92)
Y0, PASSO = 330, 116
yl = lambda n: Y0 + (n - 1) * PASSO + PASSO / 2
FX = CW - 96                       # centro do furo
def _f(arq, peso, t):
    f = ImageFont.truetype(str(D / f'fontes/{arq}.ttf'), int(t * S))
    if arq != 'Kalam-Bold': f.set_variation_by_axes([peso])
    return f
def _esp(d, x, y, txt, f, cor, passo, centro=False):
    passo *= S; larg = sum(d.textlength(c, font=f) + passo for c in txt) - passo
    if centro: x -= larg / 2
    for c in txt: d.text((x, y), c, font=f, fill=cor, anchor='lm'); x += d.textlength(c, font=f) + passo
    return larg
_c = {}
def _base():
    if 'base' in _c: return _c['base']
    rnd = random.Random(6); w, h = CW * S, CH * S; c = Image.new('RGB', (w, h), (226, 200, 146))
    n = Image.effect_noise((w // 4, h // 4), 34).resize((w, h), Image.BICUBIC); c = Image.blend(c, ImageChops.multiply(c, ImageOps.colorize(ImageOps.autocontrast(n), (150, 120, 80), (255, 255, 255))), 0.30)
    m = Image.effect_noise((9, 12), 90).resize((w, h), Image.BICUBIC); c = Image.blend(c, ImageChops.multiply(c, ImageOps.colorize(ImageOps.autocontrast(m), (196, 160, 110), (255, 252, 240))), 0.45)
    d = ImageDraw.Draw(c); q = lambda *v: [x * S for x in v]
    d.rectangle(q(26, 26, CW - 26, CH - 26), outline=TINTA, width=4 * S); d.rectangle(q(35, 35, CW - 35, CH - 35), outline=TINTA, width=S)
    _esp(d, CW * S / 2, 190 * S, 'SCRANTON, PA.  TO  MORRISTOWN, N. J.', _f('PlayfairDisplay', 700, 29), TINTA, 1.5, True)
    _esp(d, CW * S / 2, 232 * S, 'HALF FARE  ·  FEBRUARY, 1934', _f('Montserrat', 600, 23), VERM, 5, True)
    d.line(q(60, 268, CW - 60, 268), fill=TINTA, width=2 * S); _esp(d, 64 * S, 299 * S, 'THEY KNOW', _f('Montserrat', 800, 30), TINTA, 7)
    for x in range(26, CW - 26, 15): d.ellipse(q(x, 326, x + 5, 331), fill=(120, 94, 62))
    a = Image.new('L', (w, h), 255); e = ImageDraw.Draw(a)          # cantos cortados e beira picotada, como bilhete de verdade
    for y in range(0, CH, 26): e.ellipse(q(-7, y + 6, 7, y + 20), fill=0); e.ellipse(q(CW - 7, y + 6, CW + 7, y + 20), fill=0)
    # vinco de quem guardou dobrado
    v = Image.new('L', (w, h), 0); f = ImageDraw.Draw(v); f.line(q(0, 676, CW, 680), fill=120, width=5 * S); c = Image.composite(Image.blend(c, Image.new('RGB', (w, h), (120, 90, 50)), 0.5), c, v.filter(ImageFilter.GaussianBlur(3 * S)))
    c = c.convert('RGBA'); c.putalpha(a); _c['base'] = c; return c
def _dog(k):
    if 'dog' not in _c:
        lay = Image.new('L', (440 * S, 150 * S), 0); ImageDraw.Draw(lay).text((20 * S, 78 * S), 'Dog', font=_f('Kalam-Bold', 0, 128), fill=235, anchor='lm')
        g = ImageOps.autocontrast(Image.effect_noise((lay.width // 2, lay.height // 2), 60).resize(lay.size)).point(lambda v: min(255, 120 + v)); _c['dog'] = ImageChops.multiply(lay, g)
    m = _c['dog'].copy(); r = int(20 * S + (270 * S) * k); ImageDraw.Draw(m).rectangle((r, 0, m.width, m.height), fill=0); return m.rotate(4, Image.BICUBIC)
def _furo(d, cx, cy, r):   # trevo de quatro folhas: cada cobrador tinha o seu desenho de furo
    for a in range(4): x, y = cx + r * 0.62 * math.cos(a * math.pi / 2), cy + r * 0.62 * math.sin(a * math.pi / 2); d.ellipse((x - r * 0.62, y - r * 0.62, x + r * 0.62, y + r * 0.62), fill=0)
def cartao(dog, lin, furos, aceso):
    """dog 0..1 · lin 0..7 (linhas já entradas) · furos {n: 0..1 da palavra} · aceso {n: 0..1}"""
    ch = (round(dog, 2), round(lin, 2), tuple(sorted((n, round(k, 2)) for n, k in furos.items())), tuple(sorted((n, round(k, 2)) for n, k in aceso.items())))
    if _c.get('ch') == ch: return _c['pronto']
    c = _base().copy(); d = ImageDraw.Draw(c); q = lambda *v: [x * S for x in v]
    if dog > 0:
        m = _dog(dog); c.paste(Image.new('RGBA', m.size, LAPIS + (255,)), (int(CW * S / 2 - 158 * S), int(24 * S)), m)
    for n in range(1, 8):
        k = max(0, min(1, lin - n + 1)); y = yl(n)
        if k <= 0: continue
        lay = Image.new('RGBA', (CW * S, PASSO * S), (0, 0, 0, 0)); e = ImageDraw.Draw(lay); m_ = PASSO * S / 2
        e.rectangle((56 * S, m_ - 38 * S, 132 * S, m_ + 38 * S), outline=TINTA + (255,), width=4 * S); e.text((94 * S, m_ + 1 * S), str(n), font=_f('Montserrat', 800, 50), fill=TINTA + (255,), anchor='mm')
        e.rounded_rectangle(((FX - 46) * S, m_ - 40 * S, (FX + 46) * S, m_ + 40 * S), 8 * S, outline=(120, 94, 62, 255), width=2 * S)
        if n < 7: e.line((56 * S, (PASSO - 1) * S, (CW - 56) * S, (PASSO - 1) * S), fill=(150, 122, 84, 255), width=S)
        if n in furos:
            tx = Image.new('RGBA', lay.size, (0, 0, 0, 0)); t = SINAIS[n - 1]; corpo = 44 if len(t) < 18 else 33; larg = _esp(ImageDraw.Draw(tx), 160 * S, m_, t, _f('Montserrat', 800, corpo), VERM + (255,), 1.5)
            r = int(150 * S + (larg + 20 * S) * furos[n]); lay.alpha_composite(tx.crop((0, 0, max(1, min(r, tx.width)), tx.height)))
        else: 
            for x in range(164, FX - 66, 20): e.ellipse((x * S, m_ + 14 * S, (x + 5) * S, m_ + 19 * S), fill=(150, 122, 84, 255))
        if k < 1: lay.putalpha(lay.getchannel('A').point(lambda v: int(v * k)))
        c.alpha_composite(lay, (0, int((y - PASSO / 2) * S)))
        if aceso.get(n, 0) > 0:    # contorno a lápis vermelho na linha anunciada
            f = aceso[n]; pts = []
            for i in range(int(120 * f) + 1): b = math.radians(-160 + i * 3.45); g_ = lambda v: math.copysign(abs(v) ** 0.45, v); s_ = 1 + 0.035 * i / 120; pts.append(((CW / 2 + 412 * s_ * g_(math.cos(b))) * S, (y + 50 * s_ * g_(math.sin(b))) * S))
            if len(pts) > 1: d.line(pts, fill=(196, 40, 34, 255), width=7 * S, joint='curve')
    if furos:
        a = c.getchannel('A').copy(); e = ImageDraw.Draw(a)
        for n in furos: _furo(e, FX * S, yl(n) * S, 27 * S)
        som = ImageChops.subtract(c.getchannel('A'), a).filter(ImageFilter.GaussianBlur(3 * S)).point(lambda v: int(v * 0.7)); c.paste((60, 40, 20, 255), (0, 0), ImageChops.multiply(som, a)); c.putalpha(a)
    _c.update(ch=ch, pronto=c, meio=c.resize((CW, CH), Image.LANCZOS)); return c
def _alicate():
    if 'ali' not in _c:
        im = Image.open(D / 'ia/alicate-corte.png').convert('RGBA'); _c['ali'] = im
    return _c['ali']
def _foco(n):   # centro (na unidade do bilhete) e ampliação
    if n == 0: return CW / 2, CH / 2, 0.885
    if n == 0.5: return CW / 2, 150, 1.95
    return CW / 2 + 4, yl(n), 1.95
def quadro(p, t, u, fundo):
    """fundo: quadro W×H já pronto (a cena escurecida)."""
    fs = p.get('foco') or [[0, 0]]; x, y, z = _foco(fs[0][1])
    for t0, n in fs[1:]:
        k = max(0, min(1, (t - t0) / 0.7)); k = k * k * (3 - 2 * k); a, b, c_ = _foco(n); x, y, z = x + (a - x) * k, y + (b - y) * k, z * (c_ / z) ** k
    z *= 1 + 0.010 * u; ent = 1.0
    if p.get('entra'): e = min(1, u / 0.45); ent = 1 - (1 - e) ** 3
    dog = max(0, min(1, (t - p['escreve'][0][0]) / 0.75)) if p.get('escreve') else (1.0 if p.get('dog', True) else 0.0)
    lin = max(0, (t - p['linhas'][0][0]) / 0.13) if p.get('linhas') else 7.0
    furos = {n: 1.0 for n in range(1, p.get('feitos', 0) + 1)}
    for t0, n in p.get('furos', []):
        if t >= t0: furos[n] = max(0, min(1, (t - t0 - 0.12) / 0.45))
    aceso = {n: min(1, (t - t0) / 0.5) for t0, n in p.get('contorna', []) if t >= t0}
    c = cartao(dog, min(7.0, lin), furos, aceso); s = S if z > 0.95 else 1; src = c if s == S else _c['meio']
    ang = math.radians(-1.3); dx, dy = 0.0, (1 - ent) * 900
    trem = max(0, 1 - min((abs(t - t0) if t >= t0 else 9) for t0, _ in p['furos']) / 0.16) * 7 if p.get('furos') else 0   # a batida do alicate mexe o papel
    ca, sa = math.cos(ang) / z, math.sin(ang) / z; ox, oy = W / 2 + dx, H / 2 + dy + trem
    A = (ca * s, sa * s, (x - ca * ox - sa * oy) * s, -sa * s, ca * s, (y + sa * ox - ca * oy) * s)
    lay = src.transform((W, H), Image.AFFINE, A, Image.BICUBIC); q = fundo.convert('RGBA')
    so = Image.new('RGBA', (W, H), (0, 0, 0, 0)); so.putalpha(lay.getchannel('A').resize((W // 4, H // 4)).filter(ImageFilter.GaussianBlur(5)).resize((W, H)).point(lambda v: int(v * 0.6))); q.alpha_composite(so, (12, 16)); q.alpha_composite(lay)
    para = lambda a, b: (ox + ((a - x) * math.cos(ang) - (b - y) * math.sin(ang)) * z, oy + ((a - x) * math.sin(ang) + (b - y) * math.cos(ang)) * z)
    for t0, n in p.get('furos', []):
        v = t - t0
        if 0 <= v < 0.9:   # o pedacinho de papel que cai
            px, py = para(FX, yl(n)); m = Image.new('L', (120, 120), 255); _furo(ImageDraw.Draw(m), 60, 60, 27 * z * 0.9); m = ImageOps.invert(m).rotate(v * 420); q.paste((204, 174, 118, 255), (int(px - 60 - 130 * v), int(py - 60 + 1500 * v * v)), m)
        if -0.55 < v < 0.75:
            px, py = para(FX, yl(n)); e = 1 - max(0, min(1, (v + 0.55) / 0.42)); s_ = e ** 2 if v < 0 else max(0, (v - 0.14) / 0.6) ** 2; al = _alicate(); k = z / 1.95; al = al.resize((int(al.width * k), int(al.height * k)), Image.LANCZOS) if abs(k - 1) > 0.02 else al
            fecha = 10 * max(0, 1 - abs(v) / 0.07); X, Y = int(px - PONTA[0] * k + s_ * 1500), int(py - PONTA[1] * k + s_ * 120 + fecha)
            sb = Image.new('RGBA', al.size, (0, 0, 0, 0)); sb.putalpha(al.getchannel('A').filter(ImageFilter.GaussianBlur(14)).point(lambda g: int(g * 0.5)))
            for im, ox_, oy_ in ((sb, 16, 26), (al, 0, 0)):
                bx, by = X + ox_, Y + oy_; x0, y0 = max(0, -bx), max(0, -by)
                if bx < W and by < H and x0 < im.width and y0 < im.height: q.alpha_composite(im.crop((x0, y0, min(im.width, W - bx), min(im.height, H - by))), (max(0, bx), max(0, by)))
    return q.convert('RGB')
def _passagem(volta):
    """Uma passagem comum deitada (ida ou volta), com a palavra a lápis: o par que Eleanor descobre no bolso."""
    if ('pas', volta) in _c: return _c['pas', volta]
    s = 2; w, h = 1080 * s, 430 * s; rnd = random.Random(11 + volta); c = Image.new('RGB', (w, h), (224, 198, 146) if not volta else (230, 206, 156))
    n = Image.effect_noise((w // 8, h // 8), 60).resize((w, h), Image.BICUBIC); c = Image.composite(c, ImageChops.multiply(c, Image.new('RGB', (w, h), (214, 190, 150))), n)
    for _ in range(9): x, y, r = rnd.randrange(w), rnd.randrange(h), rnd.randrange(60, 200); m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).ellipse((x - r, y - r, x + r, y + r), fill=26); c = Image.composite(Image.new('RGB', (w, h), (150, 110, 60)), c, m.filter(ImageFilter.GaussianBlur(40)))
    d = ImageDraw.Draw(c); d.rectangle((24 * s, 24 * s, w - 24 * s, h - 24 * s), outline=TINTA, width=4 * s); d.rectangle((33 * s, 33 * s, w - 33 * s, h - 33 * s), outline=TINTA, width=s)
    f = _f('PlayfairDisplay', 700, 40); a_, b_ = ('SCRANTON, PA.', 'MORRISTOWN, N. J.') if not volta else ('MORRISTOWN, N. J.', 'SCRANTON, PA.')
    _esp(d, w / 2, 228 * s, f'{a_}  TO  {b_}', f, TINTA, 1.5, True); d.line((90 * s, 272 * s, w - 90 * s, 272 * s), fill=TINTA, width=2 * s)
    _esp(d, w / 2, 314 * s, 'HALF FARE  ·  ONE WAY' if not volta else 'HALF FARE  ·  RETURN', _f('Montserrat', 700, 34), VERM, 6, True); _esp(d, w / 2, 366 * s, 'FEBRUARY, 1934', _f('Montserrat', 600, 24), TINTA, 6, True)
    m = _dog(1.0).resize((int(440 * s * 0.92), int(_c['dog'].height / S * s * 0.92) + 40)); c.paste(LAPIS, (int(w / 2 - 145 * s), 44 * s), m)
    a = Image.new('L', (w, h), 255); e = ImageDraw.Draw(a)
    for y in range(0, 430, 26): e.ellipse((-7 * s, (y + 6) * s, 7 * s, (y + 20) * s), fill=0); e.ellipse((w - 7 * s, (y + 6) * s, w + 7 * s, (y + 20) * s), fill=0)
    v = Image.new('L', (w, h), 0); ImageDraw.Draw(v).line((w * 0.5, 0, w * 0.503, h), fill=120, width=6 * s); c = Image.composite(Image.blend(c, Image.new('RGB', (w, h), (120, 90, 50)), 0.45), c, v.filter(ImageFilter.GaussianBlur(3 * s)))
    c = c.convert('RGBA'); c.putalpha(a); _c['pas', volta] = c.resize((1080, 430), Image.LANCZOS); return _c['pas', volta]
def dois(p, t, u, fundo):
    """Os dois bilhetes: o da ida já na mesa; o da volta sai de trás dele na palavra (p['volta']); p['carimbo'] = o carimbo «PAID BOTH WAYS»."""
    q = fundo.convert('RGBA'); suave = lambda k: (lambda k: k * k * (3 - 2 * k))(max(0, min(1, k))); z = 1 + 0.010 * u
    tv = p['volta'][0][0] if p.get('volta') else -9; k = suave((t - tv) / 0.8); so = 1 if p.get('volta') is None or not p['volta'] else k
    def poe(c, cx, cy, ang):
        c = c.resize((int(c.width * z), int(c.height * z)), Image.LANCZOS).rotate(ang, Image.BICUBIC, expand=True); s_ = Image.new('RGBA', (c.width + 80, c.height + 80), (0, 0, 0, 0)); m = Image.new('L', s_.size, 0); m.paste(c.getchannel('A'), (40, 40)); s_.putalpha(m.filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * 0.6)))
        for im, dx, dy in ((s_, 14 - 40, 22 - 40), (c, 0, 0)): q.alpha_composite(im, (max(0, int(cx - c.width / 2 + dx)), max(0, int(cy - c.height / 2 + dy))))
    if so > 0: poe(_passagem(1), W / 2 + 60 * so, H / 2 - 30 + 270 * so, -2.0 * so)
    poe(_passagem(0), W / 2 - 50 * so, H / 2 - 30 - 200 * so, 1.6)
    if p.get('carimbo') and t >= p['carimbo'][0][0]:
        k = suave((t - p['carimbo'][0][0]) / 0.18); f = _f('Montserrat', 800, 46); im = Image.new('RGBA', (900, 170), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.rounded_rectangle((6, 6, 893, 163), 12, outline=(176, 28, 26, 235), width=10)
        _esp(d, 450, 85, 'PAID BOTH WAYS', _f('Montserrat', 800, 36), (176, 28, 26, 240), 4, True); g = 1.5 - 0.5 * k; im = im.resize((int(900 * g), int(170 * g)), Image.LANCZOS).rotate(7, Image.BICUBIC, expand=True); im.putalpha(im.getchannel('A').point(lambda v: int(v * k)))
        q.alpha_composite(im, (int(W / 2 + 20 - im.width / 2), int(H / 2 + 20 - im.height / 2)))
    return q.convert('RGB')
PONTA = (60, 300)   # ponta da mandíbula no recorte (refeito por alicate_corte)
_pt = D / 'ia/alicate-ponta.json'
if _pt.exists(): PONTA = tuple(__import__('json').loads(_pt.read_text()))
if __name__ == '__main__':
    fundo = Image.new('RGB', (W, H), (30, 30, 34)); f = Image.new('RGB', (W, H * 2)); casos = [
        (dict(foco=[[0, 0]], linhas=[[0]], dog=False), .5), (dict(foco=[[0, 0.5]], escreve=[[0]]), .45), (dict(foco=[[0, 5]], contorna=[[0, 5]]), 1), (dict(foco=[[0, 1]], furos=[[1, 1]]), .8),
        (dict(foco=[[0, 1]], furos=[[1, 1]]), 1.0), (dict(foco=[[0, 1]], furos=[[1, 1]]), 1.25), (dict(foco=[[0, 1]], furos=[[1, 1]]), 2.2), (dict(foco=[[0, 0]], feitos=7), 1)]
    for i, (p, t) in enumerate(casos): f.paste(quadro(p, t, t, fundo).resize((W // 2, H // 2)), (i % 2 * W // 2, i // 2 * H // 2))
    f.save(D / 'pesquisa/bilhete-teste.jpg', quality=90); print('ok')
