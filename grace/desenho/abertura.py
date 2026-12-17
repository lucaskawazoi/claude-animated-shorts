"""Grace longo · ep. 1 «The Two Fires» · v5 da abertura (0–12,6 s), pela receita do desenho em camadas (skill
`desenho-em-camadas`): desenho parado + código, sem modelo de vídeo. Um plano por pedaço de frase, corte na palavra,
tamanho novo a cada corte, câmera reta o plano inteiro, e sempre alguém se mexendo (troca de pose com achatar e esticar,
tropa por cópia, fogo, fumaça, brasa).

Uso: uv run -q --with pillow python grace/desenho/abertura.py <a|b> [prova]
  a = traço chapado do Lumiverb · b = a mesma geometria repintada na nossa pintura. Mesmo código, mesmo som (a mistura da v4).
Material fora do git: ~/.local/share/my-hub/grace-longo-ia-jesus/pedro/amostra/v5/<a|b>/ (desenhos.json → desenhos.py).
"""
import json, math, pathlib, random, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter
sys.path.insert(0, '/home/lucaskawazoi/development/my-hub/.claude/skills/desenho-em-camadas/scripts')
import camadas as c

c.W, c.H = 1920, 1080                       # o motor nasceu em pé (Shorts); o Grace longo é deitado
VER = sys.argv[1]
AM = pathlib.Path.home() / '.local/share/my-hub/grace-longo-ia-jesus/pedro/amostra'
D = AM / 'v5' / VER
OUT = AM / 'out'
OFF, FIM = 0.5, 35.2                           # voz da v4 começando em 0,5 s; título de 32,45 s a 35,2 s (o da v4 segurava 4,6 s)
PW, PH = 2160, 1440                          # placas: 1536×1024 ampliadas; sobra para a câmera andar

P = {f.stem: c.placa(f, (PW, PH)) for f in sorted((D / 'img').glob('[pc]-*.png'))}
B = {f.stem: c.boneco(f, limpa_cinza=True) for f in sorted((D / 'recortes').glob('b-*.png'))}
ESP = {k: v.transpose(Image.FLIP_LEFT_RIGHT) for k, v in B.items()}
BRASA = c.Brasas(n=40, semente=3); BRASA_PERTO = c.Brasas(n=18, semente=9, cor=(255, 170, 60))

# ---------- peças do plano ----------
lin = lambda t, a, b: c.lim((t - a) / (b - a))                       # câmera reta: o tempo do plano, sem suavizar

def poe(q, spr, x, pe, k, sy=1.0, rot=0.0):
    """Boneco pelo pé, na escala k (pixels da placa por pixel do recorte): duas poses do mesmo desenho saem do mesmo tamanho."""
    c.por(q, spr, x, pe, spr.height * k * sy, rot=rot, sx=1 / math.sqrt(sy), sy=1.0)

def troca(t, ts, a, b):
    """Troca de pose na palavra: achata 0,07 s, estica, assenta (4 a 6 quadros). Devolve (desenho, sy)."""
    if t < ts: return a, 1.0 + 0.008 * math.sin(t * 7)
    u = t - ts
    return b, 0.9 + 0.17 * c.sai(u / 0.07) - 0.07 * c.suave((u - 0.07) / 0.12)

def quadro_em(placa, s, cx, cy, atores, fx=()):
    """Monta na placa (atores em coordenadas da placa) e enquadra. fx: funções (q, x0, y0, s) → q, já na tela."""
    b = placa.copy()
    for a in atores: a(b)
    q, (x0, y0, ss) = c.cam(b, s, cx, cy)
    for f in fx: q = f(q, x0, y0, ss)
    return q

def luz_fogo(px, py, r, t, forca=1.0, cor=(255, 120, 30)):
    """Clarão de fogo que tremula (duas senoides fora de fase): a cena respira com a chama."""
    def f(q, x0, y0, s):
        k = forca * (0.75 + 0.15 * math.sin(t * 23) + 0.1 * math.sin(t * 37 + 1))
        x, y, rr = (px - x0) * s / 8, (py - y0) * s / 8, r * s / 8          # luz macia: elipse pequena, borrada, ampliada
        cam = Image.new('RGB', (c.W // 8, c.H // 8)); ImageDraw.Draw(cam).ellipse((x - rr, y - rr * .7, x + rr, y + rr * .7), fill=tuple(int(v * k * .3) for v in cor))
        cam = cam.filter(ImageFilter.GaussianBlur(rr * .45 + 2)).resize((c.W, c.H), Image.BILINEAR)
        return ImageChops.screen(q, cam)
    return f

def chamas(px, py, w, t, n=7, sem=1):
    """Línguas de fogo desenhadas por cima do braseiro da placa: sobem, afinam, trocam de altura."""
    r = random.Random(sem); L = [(r.uniform(-.5, .5), r.uniform(.7, 1.3), r.uniform(0, 6)) for _ in range(n)]
    def f(q, x0, y0, s):
        cam, d = c.luz()
        for dx, h, fase in L:
            x = (px + dx * w - x0) * s; y = (py - y0) * s; hh = w * h * (0.8 + 0.3 * math.sin(t * 14 + fase)) * s
            ww = w * 0.22 * s
            d.polygon([(x - ww, y), (x + ww, y), (x + 0.3 * ww * math.sin(t * 9 + fase), y - hh)], fill=(255, 150, 40))
            d.polygon([(x - ww * .5, y), (x + ww * .5, y), (x, y - hh * .6)], fill=(255, 235, 160))
        return c.brilho(q, cam, 14)
    return f

def fumaca(px, py, t, escala=1.0, n=9, borra=0):
    """Fumaça do braseiro em formas chapadas que sobem, crescem e somem."""
    def f(q, x0, y0, s):
        camada = Image.new('RGBA', q.size, (0, 0, 0, 0)); d = ImageDraw.Draw(camada)
        for i in range(n):
            u = (t * 0.35 + i / n) % 1.0
            x = (px + 60 * escala * math.sin(u * 5 + i) - x0) * s; y = (py - 520 * escala * u - y0) * s; r = (30 + 90 * u) * escala * s
            d.ellipse((x - r, y - r, x + r, y + r), fill=(150, 150, 165, int(110 * (1 - u) * min(1, u * 5))))
        if borra: camada = camada.filter(ImageFilter.GaussianBlur(borra))
        return Image.alpha_composite(q.convert('RGBA'), camada).convert('RGB')
    return f

def faisca(px, py, t0, t, tam=70):
    """Brilho de lâmina: estrela que acende e apaga em 0,3 s."""
    def f(q, x0, y0, s):
        k = 1 - abs((t - t0) / 0.15 - 1)
        if k <= 0: return q
        cam, d = c.luz(); c.estrela(d, (px - x0) * s, (py - y0) * s, tam * k * s); return c.brilho(q, cam, 20)
    return f

def ondas(px, py, t0, t):
    """O canto do galo desenhado: arcos que saem do bico."""
    def f(q, x0, y0, s):
        u = t - t0
        if u < 0: return q
        cam, d = c.luz(); x, y = (px - x0) * s, (py - y0) * s
        for i in range(3):
            r = (60 + 260 * ((u * 1.6 + i / 3) % 1)) * s
            k = 1 - ((u * 1.6 + i / 3) % 1)
            d.arc((x - r, y - r, x + r, y + r), -55, 15, fill=tuple(int(v * k) for v in (255, 240, 200)), width=int(10 * s))
        return c.brilho(q, cam, 12)
    return f

def risco(t, t0, dur=0.12):
    """O golpe da espada: um risco branco diagonal que cruza a tela."""
    def f(q, x0, y0, s):
        u = (t - t0) / dur
        if not 0 <= u <= 1.6: return q
        cam, d = c.luz(); a = c.sai(u); b = c.sai(u - 0.6)
        P0, P1 = (1500, 120), (420, 980)
        pa = (P0[0] + (P1[0] - P0[0]) * a, P0[1] + (P1[1] - P0[1]) * a); pb = (P0[0] + (P1[0] - P0[0]) * b, P0[1] + (P1[1] - P0[1]) * b)
        d.line((pb, pa), fill=(255, 250, 235), width=26); return c.brilho(q, cam, 24)
    return f

def tremor(q, t, t0, forca=14):
    k = max(0.0, 1 - (t - t0) / 0.3)
    if k <= 0: return q
    return q.transform(q.size, Image.AFFINE, (1, 0, forca * k * math.sin(t * 90), 0, 1, forca * k * math.cos(t * 70)), Image.BICUBIC)

def impacto(desenho_risco=True):
    q = Image.new('RGB', (c.W, c.H), (0, 0, 0)); cam, d = c.luz()
    if desenho_risco: d.line((1600, 80, 320, 1000), fill=(255, 255, 255), width=18)
    else: c.estrela(d, c.W / 2, c.H / 2, 220)
    return c.brilho(q, cam, 30)
IMP_RISCO, IMP_BRILHO = impacto(True), impacto(False)

TROPA = [(1560, 1180, 0.33), (1720, 1230, 0.36), (1880, 1170, 0.31), (2010, 1250, 0.38), (1640, 1290, 0.41), (1960, 1320, 0.43)]
SERVOS = [(950, 1010, .12, False), (1320, 990, .11, True), (1180, 1110, .13, True), (1010, 1120, .125, False)]

def seq(t, pares):
    """Sprite de jogo: o desenho da última pose cujo tempo já passou. pares = [(t0, desenho), …] em ordem."""
    spr = pares[0][1]
    for ti, s in pares:
        if t >= ti: spr = s
    return spr

def tela(placa, s, cx, cy, atores=(), fx=(), borra=0.0, frente=None):
    """Fundo pela câmera (borrado quando ela chega perto: esconde a ampliação e põe o foco em quem atua) e os atores colados
    já na tela, nítidos. atores = [(desenho, x, pé, k)] em coordenadas da placa. frente = y da placa a partir do qual o fundo
    volta por cima dos atores (borda do barco, parapeito)."""
    na_placa = [a for a in atores if callable(a)]; atores = [a for a in atores if not callable(a)]
    if na_placa:
        placa = placa.copy()
        for a in na_placa: a(placa)
    q, (x0, y0, ss) = c.cam(placa, s, cx, cy)
    if borra > 0.3: q = q.filter(ImageFilter.GaussianBlur(borra))
    fundo = q.copy() if frente else None
    for spr, x, pe, k in atores: c.por(q, spr, (x - x0) * ss, (pe - y0) * ss, spr.height * k * ss)
    if frente:
        yf = max(0, int((frente - y0) * ss)); q.paste(fundo.crop((0, yf, c.W, c.H)), (0, yf))
    for f in fx: q = f(q, x0, y0, ss)
    return q

def voo(t, a, b, longe, alvo, s_longe, perto, de, ate, s_perto, troca=(0.35, 0.5), atores=(), fx=(), borra=0.0):
    """Drone: de longe (placa larga, a câmera mergulha no alvo) para perto (a placa da cena, que continua o mergulho).
    Zoom em escala logarítmica: a velocidade parece constante. troca = trecho (em fração do plano) do cruzamento."""
    p = lin(t, a, b); u0, u1 = troca
    pl = c.lim(p / u1); q1 = c.cam(longe, s_longe ** pl, c.mix(PW / 2, alvo[0], pl), c.mix(PH / 2, alvo[1], pl))[0] if p < u1 else None
    pp = c.lim((p - u0) / (1 - u0))
    q2 = tela(perto, s_perto ** pp, c.mix(de[0], ate[0], pp), c.mix(de[1], ate[1], pp), atores, fx, borra * pp) if p >= u0 else None
    if q1 is None: return q2
    if q2 is None: return q1
    return Image.blend(q1, q2, c.suave((p - u0) / (u1 - u0)))

def quadro(n):
    t = n / c.FPS; o = lambda w: w + OFF       # tempo da palavra na voz → tempo do filme
    if t < 1.40:       # 1. «He drew a sword for» — de longe, o monte das Oliveiras e as tochas; o drone mergulha até Pedro, que saca a espada
        pd = seq(t, [(0, B['b-pedro-mao']), (o(0.12), B['b-pedro-saca']), (o(0.42), B['b-pedro-espada-fora'])])
        return voo(t, 0, 1.40, P['p-jardim-longe'], (1224, 842), 3.4, P['p-jardim'], (1080, 720), (1300, 1010), 2.0,
                   atores=[(pd, 1300, 1290, 0.36)], fx=[luz_fogo(1700, 900, 600, t, 0.8), faisca(1180, 1060, o(0.5), t, 60)], borra=3.0)
    if t < o(1.70):    # 2. «Jesus and» — Jesus de mãos baixas ergue a mão na palavra; o soldado da frente aponta a lança
        p = lin(t, 1.40, o(1.70))
        jesus = seq(t, [(0, B['b-jesus-jardim-0']), (o(1.26), B['b-jesus-jardim'])])
        tropa = [(ESP['b-soldado-aponta'] if (i == 4 and t >= o(1.1)) else ESP['b-soldado'], x, pe, k) for i, (x, pe, k) in enumerate(TROPA)]
        return tela(P['p-jardim'], c.mix(1.0, 1.06, p), c.mix(1150, 1100, p), 860, [(jesus, 880, 1250, 0.36)] + tropa,
                    [luz_fogo(1750, 950, 520, t), lambda q, *_: BRASA.aplica(q, t)])
    if t < o(2.64):    # 3. «cut off a man's» — o golpe em três desenhos (prepara, corta, termina); Malco se encolhe
        p = lin(t, o(1.70), o(2.64))
        pd = seq(t, [(0, B['b-golpe-1']), (o(1.90), B['b-pedro-golpe']), (o(2.02), B['b-golpe-3'])])
        ml = seq(t, [(0, B['b-malco']), (o(1.96), B['b-malco-2'])])
        return tela(P['p-jardim'], c.mix(1.32, 1.4, p), c.mix(1120, 1080, p), 860, [(ml, 790, 1330, 0.62), (pd, 1400, 1360, 0.82)],
                    [luz_fogo(620, 700, 520, t), risco(t, o(1.92)), lambda q, *_: BRASA.aplica(q, t)])
    if t < o(2.71): return IMP_RISCO                                                    # quadro de impacto na palavra «ear»
    if t < o(3.12):    # 4. «ear.» — Malco leva a mão à cabeça e cai de joelhos; a tela treme
        p = lin(t, o(2.71), o(3.12)); ml = seq(t, [(0, B['b-malco-orelha']), (o(2.92), B['b-malco-cai'])])
        q = tela(P['p-jardim'], c.mix(1.75, 1.85, p), 760, c.mix(790, 805, p), [(ml, 780, 1330, 0.7)],
                 [luz_fogo(520, 1100, 400, t, 1.4), lambda q, *_: BRASA_PERTO.aplica(q, t)])
        q = tremor(q, t, o(2.71))
        return c.impacto_pb(q) if t < o(2.78) else q
    if t < o(4.46):    # 5. «A few hours later,» — de longe, Jerusalém à noite; o drone desce até o braseiro do pátio, onde um servo atiça o fogo
        servos = [((B['b-servo-atica'] if (i == 0 and t >= o(4.1)) else (ESP if e else B)['b-servo']), x, pe, k) for i, (x, pe, k, e) in enumerate(SERVOS)]
        return voo(t, o(3.12), o(4.46), P['p-jerusalem-noite'], (1089, 863), 3.3, P['p-patio-alto'], (1080, 720), (1138, 900), 1.5,
                   troca=(0.45, 0.62), atores=servos, fx=[chamas(1138, 925, 46, t), luz_fogo(1138, 925, 380, t), fumaca(1138, 900, t * 1.6, 1.1)])
    if t < o(4.98):    # 6. «he swore» — Pedro se levanta do fogo em três desenhos e jura
        p = lin(t, o(4.46), o(4.98))
        pd, k = seq(t, [(0, (B['b-pedro-aquece'], 0.55)), (o(4.58), (B['b-pedro-levanta'], 0.55)), (o(4.68), (B['b-pedro-jura'], 0.7))])
        return tela(P['p-patio'], c.mix(1.5, 1.6, p), c.mix(1320, 1350, p), 720, [(pd, 1450, 1430, k)],
                    [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 600, t, 1.2), lambda q, *_: BRASA_PERTO.aplica(q, t)])
    if t < o(6.42):    # 7. «he had never met Jesus in his life» — a moça aponta; Pedro sacode a cabeça (dois desenhos alternados) e bate no peito
        p = lin(t, o(4.98), o(6.42))
        moca = seq(t, [(0, B['b-moca']), (o(5.12), B['b-moca-aponta'])])
        if t < o(5.26): pd = B['b-pedro-nega']
        elif t < o(5.78): pd = (B['b-pedro-nega'], B['b-pedro-nega2'])[int((t - o(5.26)) / 0.12) % 2]
        else: pd = B['b-pedro-jura2']
        return tela(P['p-patio'], c.mix(1.18, 1.32, p), c.mix(980, 1200, p), c.mix(770, 740, p), [(moca, 660, 1240, 0.55), (pd, 1560, 1470, 0.72)],
                    [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 700, t)])
    if t < o(7.60):    # 8. «life.» + silêncio — de novo do alto, todos parados em volta do fogo; o céu começa a clarear
        p = lin(t, o(6.42), o(7.60))
        servos = [((ESP if e else B)['b-servo'], x, pe, k) for x, pe, k, e in SERVOS] + [(B['b-pedro-aquece'], 1260, 1050, 0.1)]
        q = tela(P['p-patio-alto'], c.mix(1.25, 1.4, p), 1140, 880, servos,
                 [chamas(1138, 925, 40, t), luz_fogo(1138, 925, 330, t), fumaca(1138, 900, t, 0.8)])
        return Image.blend(q, c.tingir(q, (190, 205, 235), 0.6), 0.45 * c.lim((t - o(7.0)) / 0.6))
    if t < o(8.44):    # 9. «At that moment, a» — Pedro congela e levanta a cabeça; a luz esfria
        p = lin(t, o(7.60), o(8.44)); pd = seq(t, [(0, B['b-pedro-nega']), (o(7.68), B['b-pedro-escuta'])])
        q = tela(P['p-patio'], c.mix(1.6, 1.8, p), 1500, c.mix(740, 720, p), [(pd, 1520, 1560, 0.78)], [luz_fogo(1080, 1100, 500, t, 0.7)])
        return Image.blend(q, c.tingir(q, (180, 200, 240), 0.5), 0.35 + 0.2 * p)
    if t < o(9.34):    # 10. «rooster crowed,» — o galo em quatro desenhos: estica, canta, abre as asas, canta de novo
        p = lin(t, o(8.44), o(9.34))
        g = seq(t, [(0, B['b-galo']), (o(8.66), B['b-galo-meio']), (o(8.84), B['b-galo-canta']), (o(8.96), B['b-galo-asas']),
                    (o(9.12), B['b-galo-canta']), (o(9.24), B['b-galo-asas'])])
        return tela(P['p-muro'], c.mix(1.12, 1.42, p), c.mix(1160, 1260, p), c.mix(870, 800, p), [(g, 1250, 965, 0.42)], [ondas(1390, 470, o(8.88), t)])
    if t < o(10.22):   # 11. «and Jesus» — no alto do pátio, de costas, amarrado, entre dois guardas parados
        p = lin(t, o(9.34), o(10.22))
        return tela(P['p-varanda'], c.mix(1.0, 1.25, p), 1090, c.mix(780, 700, p),
                    [(ESP['b-soldado'], 780, 1200, 0.38), (B['b-soldado'], 1420, 1200, 0.38), (B['b-jesus-costas'], 1100, 1220, 0.42)],
                    [luz_fogo(560, 420, 320, t), luz_fogo(1600, 420, 320, t + 1.3)], frente=1010)
    if t < o(11.22):   # 12. «turned around and» — mais perto: ele se vira, e na terceira palavra já olha
        p = lin(t, o(10.22), o(11.22))
        spr, sy = troca(t, o(10.30), B['b-jesus-costas'], B['b-jesus-vira'])
        if t >= o(10.92): spr, sy = troca(t, o(10.92), B['b-jesus-vira'], B['b-jesus-olha'])
        def atores(b):
            poe(b, spr, 1100, 1650, 0.95, sy)
            b.paste(P['p-varanda'].crop((0, 1010, PW, PH)), (0, 1010))
        return quadro_em(P['p-varanda'], c.mix(1.7, 1.85, p), 1100, c.mix(620, 600, p), [atores],
                         [luz_fogo(560, 420, 320, t), luz_fogo(1600, 420, 320, t + 1.3)])
    if t < o(11.29): return IMP_BRILHO                                                  # quadro de impacto em «looked»
    if t < o(11.56):   # 13. «looked at» — os olhos de Jesus
        p = lin(t, o(11.29), o(11.56)); q = c.cam(P['c-jesus-olhos'], c.mix(1.0, 1.06, p), PW / 2, PH / 2)[0]
        return c.impacto_pb(q) if t < o(11.36) else q
    if t < 13.10:      # 14. «him.» — o rosto de Pedro, o fogo tremendo na cara
        p = lin(t, o(11.56), 13.10)
        return quadro_em(P['c-pedro-rosto'], c.mix(1.0, 1.2, p), PW / 2, c.mix(720, 690, p), [], [luz_fogo(150, 1000, 700, t, 0.8)])
    return depois(t)

# ---------- 13,1 s → fim: os dois fogos (só na versão a) ----------
PAG = Image.open(pathlib.Path(__file__).resolve().parents[2] / 'public/grace/arquivo/sinaiticus-jo21-trecho.jpg').convert('RGB')
PAG_H = 900; PAG = PAG.resize((round(PAG.width * PAG_H / PAG.height), PAG_H), Image.LANCZOS); PK = PAG.width / 552
CAIXAS = [(332, 215, 498, 252), (34, 256, 165, 290)]                 # a palavra ἀνθρακιάν, partida em duas linhas (João 21:9)
GAIVOTAS = [(r.uniform(0, PW), r.uniform(200, 650), r.uniform(.035, .06), r.uniform(120, 220), r.uniform(0, 6)) for r in [random.Random(4)] for _ in range(5)]
SPLASH = c.Estouro(n=34, semente=5)
T_TIT = 31.95 + OFF

def gaivotas(t, sobe=0.0):
    def ator(b):
        for x, y, k, v, f in GAIVOTAS:
            poe(b, B['b-gaivota'] if int(t * 7 + f) % 2 else B['b-gaivota-2'], (x - v * t) % (PW + 400) - 200, y - sobe * v * 0.6, k)
    return ator

def agua(y0, y1, t, n=46, sem=2, cor=(255, 214, 150)):
    """Brilho do sol na água: traços curtos que acendem e apagam fora de fase, desenhados na placa (atrás de quem está na cena)."""
    r = random.Random(sem); L = [(r.uniform(0, PW), r.uniform(y0, y1), r.uniform(20, 70), r.uniform(0, 6)) for _ in range(n)]
    def ator(b):
        d = ImageDraw.Draw(b)
        for x, y, w, fase in L:
            k = math.sin(t * 2.6 + fase)
            if k > 0.3:
                xx = x + 25 * math.sin(t * .7 + fase)
                d.line((xx - w / 2, y, xx + w / 2, y), fill=tuple(int(v * (0.55 + 0.45 * k)) for v in cor), width=5)
    return ator

def respingo(q, cx, cy, u, escala=1.0, n=40, sem=5):
    """Água que sobe e cai em gotas, e um anel que abre na superfície (no lugar das pedras do Estouro)."""
    if not 0 <= u < 0.9: return q
    r = random.Random(sem); d = ImageDraw.Draw(q); rr = (60 + 420 * c.sai(u / 0.9)) * escala
    d.ellipse((cx - rr, cy - rr * .18, cx + rr, cy + rr * .18), outline=(235, 244, 250), width=max(2, int(7 * (1 - u))))
    for _ in range(n):
        vx, vy, g = r.uniform(-1, 1), r.uniform(.6, 1.4), r.uniform(6, 16) * escala
        x = cx + vx * 260 * u * escala; y = cy - (vy * 900 * u - 1400 * u * u) * escala
        if y <= cy + 10: d.ellipse((x - g, y - g * 1.4, x + g, y + g * 1.4), fill=(232, 242, 250))
    return q

def trilho(placa, y):
    """O que fica na frente do boneco (parapeito, borda do barco) volta por cima dele."""
    return lambda b: b.paste(placa.crop((0, y, PW, PH)), (0, y))

def pagina(t, a):
    """A página do Codex Sinaiticus (João 21:9), sobre a mesa escura; as caixas de ouro acendem em volta da palavra."""
    p = lin(t, a, 19.0); q = Image.new('RGB', (c.W, c.H), (14, 10, 8))
    pg = PAG.copy(); d = ImageDraw.Draw(pg); acende = c.sai((t - (a + 0.3)) / 0.35)
    for i, (x0, y0, x1, y1) in enumerate(CAIXAS):
        k = c.lim(acende * 2 - i)
        if k > 0: d.rounded_rectangle((x0 * PK - 8, y0 * PK - 6, (x0 + (x1 - x0) * k) * PK + 8, y1 * PK + 6), 8, outline=(255, 200, 70), width=9)
    q.paste(pg, (90, 90)); s = c.mix(1.0, 1.25, p)
    cx, cy = c.mix(c.W / 2, 90 + 380 * PK, p), 90 + c.mix(PAG_H / 2, 255 * PK, p)       # a câmera vai até a palavra
    q = q.transform(q.size, Image.EXTENT, (cx - c.W / 2 / s, cy - c.H / 2 / s, cx + c.W / 2 / s, cy + c.H / 2 / s), Image.BICUBIC)
    return luz_fogo(300, 900, 600, t, 0.6)(q, 0, 0, 1)

def painel(placa, cx, cy, s, w=760, h=500):
    rw, rh = w / s, h / s; x0 = min(max(cx - rw / 2, 0), PW - rw); y0 = min(max(cy - rh / 2, 0), PH - rh)
    return placa.transform((w, h), Image.EXTENT, (x0, y0, x0 + rw, y0 + rh), Image.BICUBIC)

def dois_fogos(t, a_esq, a_dir, z, fundo=(10, 8, 7), y=230):
    q = Image.new('RGB', (c.W, c.H), fundo)
    for placa, cx, cy, a, x in ((P['p-patio'], 1080, 1010, a_esq, 150), (P['p-praia'], 574, 1040, a_dir, 1010)):
        if t < a: continue
        k = c.sai((t - a) / 0.18); pn = painel(placa, cx, cy, z + 0.05 * math.sin(t))
        q.paste(pn, (int(x + (1 - k) * (-300 if x < 900 else 300)), y))
        if k >= 1: q = chamas(x + 380, y + (370 if x < 900 else 340), 95, t, 6, 2 if x < 900 else 6)(q, 0, 0, 1)   # a chama viva por cima da pintada
    return q

def depois(t):
    if t < 13.68:      # 17. (silêncio) — Pedro sai correndo do pátio, chorando, passando pelo fogo
        p = lin(t, 13.10, 13.68)
        return quadro_em(P['p-patio'], 1.25, c.mix(950, 1250, p), 760,
                         [lambda b: poe(b, (B['b-pedro-corre'], B['b-pedro-corre-2'])[int(t * 8) % 2], c.mix(500, 1800, p), 1420, 0.7)],
                         [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 600, t), lambda q, *_: BRASA.aplica(q, t)])
    if t < 14.68:      # 18. «John uses a rare word» — João, velho, escrevendo à luz da lamparina
        p = lin(t, 13.68, 14.68)
        return quadro_em(P['c-joao'], c.mix(1.05, 1.3, p), c.mix(1000, 1160, p), c.mix(560, 860, p), [],
                         [chamas(1843, 890, 14, t, 3, 4), luz_fogo(1843, 880, 420, t, 1.1)])
    if t < 15.50:      # 19. «for the fire Peter» — de volta ao braseiro do pátio, as mãos de Pedro no calor
        p = lin(t, 14.68, 15.50)
        return quadro_em(P['p-patio'], c.mix(2.0, 2.2, p), c.mix(1180, 1220, p), 960,
                         [lambda b: poe(b, B['b-pedro-aquece'], 1450, 1480, 0.6)],
                         [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 520, t, 1.3), lambda q, *_: BRASA_PERTO.aplica(q, t)])
    if t < 16.84:      # 20. «stood at that night, a» — o pátio na altura dos servos, Pedro no meio deles
        p = lin(t, 15.50, 16.84)
        def atores(b):
            for x, pe, k, e in ((640, 1240, .42, False), (1520, 1250, .43, True), (820, 1330, .5, False)):
                poe(b, (ESP if e else B)['b-servo'], x, pe, k)
            poe(b, B['b-pedro-aquece'], 1330, 1330, 0.48)
        return quadro_em(P['p-patio'], c.mix(1.08, 1.2, p), c.mix(900, 1200, p), 840, [atores],
                         [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 700, t), fumaca(1080, 1020, t * 1.4, 1.3)])
    if t < 17.80:      # 21. «charcoal fire.» — as brasas de perto
        p = lin(t, 16.84, 17.80)
        return quadro_em(P['c-brasas'], c.mix(1.0, 1.25, p), PW / 2, c.mix(760, 700, p), [],
                         [lambda q, *_: BRASA_PERTO.aplica(BRASA.aplica(q, t * 1.5), t), luz_fogo(PW / 2, 700, 900, t, 0.8)])
    if t < 19.00:      # 22. (pausa) — a palavra no Codex Sinaiticus
        return pagina(t, 17.80)
    if t < 20.48:      # 23. «It appears only twice in the New Testament.» — os dois fogos lado a lado
        return dois_fogos(t, 19.0, 19.68, c.mix(1.5, 2.0, lin(t, 19.0, 20.48)))
    if t < 21.62:      # 24. (pausa) — a fumaça do pátio sobe e cobre tudo; dela sai a madrugada na praia
        p = lin(t, 20.48, 21.62)
        q = quadro_em(P['p-patio'], c.mix(1.6, 2.4, p), 1080, c.mix(900, 700, p), [],
                      [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 600, t), fumaca(1080, 1040, t * 2, 2.8, 14, borra=14)])
        q = Image.blend(q, Image.new('RGB', q.size, (206, 204, 210)), 0.75 * c.suave((t - 20.9) / 0.5))
        manha = c.cam(P['p-praia'], 1.15, 1500, 640)[0]
        return Image.blend(q, manha, c.suave((t - 21.3) / 0.32))
    if t < 23.98:      # 25–26. «The second time, weeks later, / Jesus is» — do barco ao longe, a câmera voa até Jesus, que já anda para o fogo
        p = lin(t, 21.62, 23.98)
        return quadro_em(P['p-praia'], c.mix(1.15, 1.75, p), c.mix(1500, 760, p), c.mix(640, 880, p),
                         [agua(560, 900, t), lambda b: poe(b, B['b-jesus-praia'], 840, 1130, 0.22), gaivotas(t)],
                         [luz_fogo(574, 1060, 260, t), fumaca(574, 1040, t, 0.7, 6)])
    if t < 24.94:      # 27. «standing beside one» — o peixe e o pão na brasa
        p = lin(t, 23.98, 24.94)
        return quadro_em(P['c-praia-fogo'], c.mix(1.1, 1.3, p), c.mix(1000, 1120, p), 880, [],
                         [fumaca(1000, 860, t * 1.3, 1.0, 8), fumaca(1240, 820, t * 1.1 + 0.4, 0.8, 6), lambda q, *_: BRASA_PERTO.aplica(q, t), luz_fogo(1080, 1000, 700, t, 0.6)])
    if t < 26.24:      # 28. «on a beach at dawn,» — do barco: lá longe, um homem de branco junto a um fogo
        p = lin(t, 24.94, 26.24)
        return quadro_em(P['p-mar'], c.mix(1.0, 1.25, p), c.mix(1300, 1700, p), c.mix(720, 640, p) + 6 * math.sin(t * 1.6), [agua(500, 820, t, sem=3), gaivotas(t)], [])
    if t < 27.68:      # 29. «waiting for Peter.» — Pedro na borda do barco, a mão nos olhos, reconhece quem é
        p = lin(t, 26.24, 27.68)
        return quadro_em(P['p-mar'], c.mix(1.3, 1.45, p), c.mix(1000, 1080, p), 700 + 8 * math.sin(t * 1.6),
                         [agua(500, 820, t, sem=3), lambda b: poe(b, seq(t, [(0, B['b-pedro-barco']), (27.15, B['b-pedro-reconhece'])]), 860, 1560, 0.82), trilho(P['p-mar'], 925)], [])
    if t < 28.60:      # 30. «Peter.» — ele pula: agacha na borda, toma impulso, voa, mergulha (quatro desenhos), e a água sobe
        u = t - 27.68; z = c.mix(1.05, 1.12, lin(t, 27.68, 28.60))
        POSES = [(0.0, 'b-pedro-agacha', 900, 925), (0.12, 'b-pedro-impulso', 1010, 880), (0.24, 'b-pedro-pula', 1230, 760), (0.36, 'b-pedro-mergulho', 1450, 990)]
        pd = [(B[nm], x, pe, 0.5) for ti, nm, x, pe in POSES if ti <= u][-1:] if u < 0.48 else []
        q = tela(P['p-mar'], z, 1250, 700, [agua(500, 820, t, sem=3), gaivotas(t, sobe=u * 3)] + pd, frente=925)
        x0, y0, ss = c.cam(P['p-mar'], z, 1250, 700)[1]
        return respingo(q, (1500 - x0) * ss, (900 - y0) * ss, u - 0.48, escala=ss)
    if t < 29.50:      # 31. (pausa) — Jesus no fogo, esperando
        p = lin(t, 28.60, 29.50)
        return quadro_em(P['p-praia'], c.mix(2.0, 2.15, p), c.mix(760, 800, p), 900,
                         [agua(560, 900, t), lambda b: poe(b, seq(t, [(0, B['b-jesus-praia']), (28.85, B['b-jesus-chama'])]), 840, 1130, 0.22)],
                         [luz_fogo(574, 1060, 260, t), fumaca(574, 1040, t, 0.7, 6)])
    if t < 30.30:      # 32. «Why would Jesus» — a pergunta no rosto de Pedro, agora na luz da manhã
        p = lin(t, 29.50, 30.30)
        q = c.cam(P['c-pedro-rosto'], c.mix(1.1, 1.3, p), PW / 2, c.mix(720, 660, p))[0]
        q = luz_fogo(c.mix(-200, 2300, p), 500, 900, t, 0.7, cor=(255, 205, 130))(q, 0, 0, 1)     # a luz da manhã passa pelo rosto
        return Image.blend(q, c.tingir(q, (255, 214, 160), 0.9), 0.35)
    if t < 30.84:      # 33. «bring him back» — o fogo do pátio, à noite
        return quadro_em(P['p-patio'], c.mix(2.3, 2.45, lin(t, 30.30, 30.84)), 1080, 960, [], [chamas(1080, 1080, 80, t), luz_fogo(1080, 1050, 520, t, 1.3), lambda q, *_: BRASA_PERTO.aplica(q, t)])
    if t < 31.34:      # 34. «to the same» — o fogo da praia, de manhã
        return quadro_em(P['c-praia-fogo'], c.mix(1.3, 1.45, lin(t, 30.84, 31.34)), 1080, 900, [], [fumaca(1000, 860, t * 1.3, 1.0, 8), lambda q, *_: BRASA_PERTO.aplica(q, t)])
    if t < T_TIT:      # 35. «kind of fire?» — mergulho nas brasas, até o clarão
        p = lin(t, 31.34, T_TIT)
        return quadro_em(P['c-brasas'], c.mix(1.0, 1.7, p ** 1.5), PW / 2, 720, [], [lambda q, *_: BRASA_PERTO.aplica(BRASA.aplica(q, t * 1.5), t)])
    p = lin(t, T_TIT, FIM)  # título: os dois fogos, lado a lado; o nome entra na legenda; tudo apaga no fim
    q = BRASA.aplica(dois_fogos(t, T_TIT, T_TIT + 0.15, c.mix(1.35, 1.9, p), fundo=(6, 5, 4), y=380), t)
    return Image.blend(q, Image.new('RGB', q.size), c.lim((t - (FIM - 0.8)) / 0.8))

ROTULOS = [  # (início, fim, ASS) — nomes no alto ao centro, fontes no canto, a palavra grega, o placar e o título
    (2.71, 3.62, r'{\an9\pos(1880,36)\fs62}JOHN 18:10'), (4.96, 6.92, r'{\an9\pos(1880,36)\fs62}MARK 14:71'),
    (8.10, 11.72, r'{\an9\pos(1880,36)\fs62}LUKE 22:60–61'), (13.68, 14.68, r'{\an8\pos(960,90)\fs96}JOHN'),
    (14.68, 17.80, r'{\an9\pos(1880,36)\fs62}JOHN 18:18'),
    (17.36, 19.0, r'{\an8\pos(1560,330)\fnDejaVu Serif\b1\fs120\c&H0080D8FF&}ἀνθρακιά'), (17.36, 19.0, r'{\an8\pos(1560,480)\fs54}ANTHRAKIA · A CHARCOAL FIRE'),
    (17.80, 19.0, r'{\an1\pos(60,1050)\fs48}CODEX SINAITICUS · 4TH CENTURY · JOHN 21:9'),
    (19.68, 20.48, r'{\an8\pos(960,40)\fs150\c&H0000D7FF&}ONLY 2{\fnDejaVu Sans\b1\fs120}×'),
    (19.08, 20.48, r'{\an8\pos(530,760)\fs54}JOHN 18:18 · NIGHT'), (19.68, 20.48, r'{\an8\pos(1390,760)\fs54}JOHN 21:9 · DAWN'),
    (21.62, 24.94, r'{\an9\pos(1880,36)\fs62}JOHN 21:9'),
    (T_TIT + 0.12, FIM - 0.5, r'{\an2\pos(960,330)\fs190\fad(200,500)}THE TWO FIRES'),
]

def prova(ns, caminho, col=6):
    lin_ = -(-len(ns) // col); fol = Image.new('RGB', (320 * col, 180 * lin_))
    for i, n in enumerate(ns): fol.paste(quadro(n).resize((320, 180), Image.BILINEAR), (320 * (i % col), 180 * (i // col)))
    fol.save(caminho, quality=88); print('prova em', caminho)

if __name__ == '__main__':
    if 'prova' in sys.argv:
        ts = [13.2, 13.4, 13.6, 22.2, 23.4, 26.5, 27.3, 27.72, 27.84, 27.96, 28.08, 28.2, 28.3, 28.45, 28.7, 29.2, 33.0, 34.5]
        if 'inicio' in sys.argv: ts = [0.3, 0.8, 1.2, 1.7, 2.3, 2.6, 2.9, 3.4, 3.9, 4.3, 5.1, 5.4, 5.9, 6.5, 6.8, 7.5, 8.0, 8.5, 9.0, 9.5, 10.1, 10.6, 11.0, 11.6, 11.85, 12.2]
        prova([round(x * c.FPS) for x in ts], D / f'prova-{VER}.jpg'); sys.exit()
    mudo = D / f'mudo-{VER}.mp4'
    if 'remontar' not in sys.argv: c.render(quadro, round(FIM * c.FPS), mudo)
    W_ = json.load(open(pathlib.Path(__file__).resolve().parents[2] / 'src/grace/palavras.json'))
    pal = [{'w': w['text'].strip(), 't0': w['start'] + OFF} for w in W_ if w['start'] + OFF < T_TIT]
    leg = D / f'leg-{VER}.ass'
    c.legenda_ass(pal, T_TIT, leg, altura=[(0, 900)], tamanho=118,
                  nomes=[(0.5, 1.4, 'SIMON PETER'), (1.4, 2.2, 'JESUS'), (3.21, 3.62, 'MALCHUS')], fonte_nome='Anton')
    ts_ = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
    leg.write_text(leg.read_text().replace('nome,Anton,70,', 'nome,Anton,96,')      # nomes maiores que o 0,6× do motor
                   + ''.join(f"Dialogue: 2,{ts_(a)},{ts_(b)},nome,,0,0,0,,{txt}\n" for a, b, txt in ROTULOS if a < FIM))
    som = D / 'som.wav'
    if 'remontar' in sys.argv: c.montar(mudo, leg, som, OUT / f'grl-pedro-abertura-v6{VER}.mp4', FIM); sys.exit()
    c._ff('-t', str(FIM), '-i', str(AM / 'som/mix-v1.wav'), '-af', f'afade=t=out:st={FIM - 0.45}:d=0.45', str(som))
    saida = OUT / f'grl-pedro-abertura-v6{VER}.mp4'
    c.montar(mudo, leg, som, saida, FIM); print('ok', saida)
