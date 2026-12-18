"""Grace longo · ep. 1 · capítulo 3 «The Sword» inteiro (112 s; o trecho de teste aprovado em 17/12 21h01 é o meio, ≈53 s, da voz já gravada: de «Then lights came up the hill» a «let
them tie his hands»), pelos princípios tirados das referências em 17/12 (pedro/amostra/v5/principios-referencias.md):
voz contínua; um plano por oração (4 a 8 palavras); evento central em 4 a 6 planos; pose segurada ≥ 1,2 s, ação em sprite de
0,3 a 0,5 s por desenho; mudança grande de estado só no corte (clarão no verbo) ou atrás de um desvio narrado (Jesus sob a lua,
na fala do cálice, e ao voltar ele já está curando Malco); deslizar só a tropa pequena e empurrada; um movimento de câmera por
espaço, 2,5 a 5 s.

Uso: uv run -q --with pillow python grace/desenho/cap3.py a [prova]
"""
import math, random, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import abertura as a
from abertura import B, ESP, P, c, lin, seq, tela, luz_fogo, faisca, risco, tremor, IMP_RISCO, BRASA, BRASA_PERTO
from cena1 import cadeia
from PIL import Image, ImageDraw

INI_REL, INI_ABS = 25.4, 230.9 + 25.4          # o trecho começa 25,4 s dentro do capítulo 3 (que começa em 230,9 s da narração)
FIM = 53.4
r = lambda rel: rel - INI_REL                  # tempo da palavra no capítulo → tempo do filme
PALAVRAS = Path.home() / '.claude-acct/3/jobs/b788abd3/tmp/cap3-palavras.txt'

# a procissão de tochas sobe o monte (pontos de luz andando pelo caminho da placa de longe)
CAMINHO = [(1945, 408), (1942, 468), (1863, 520), (1811, 548), (1748, 619), (1779, 679), (1713, 731), (1520, 790), (1392, 802)]
def ponto(u):
    seg = [math.dist(CAMINHO[i], CAMINHO[i + 1]) for i in range(len(CAMINHO) - 1)]; d = u * sum(seg)
    for i, L in enumerate(seg):
        if d <= L: k = d / L; return (c.mix(CAMINHO[i][0], CAMINHO[i + 1][0], k), c.mix(CAMINHO[i][1], CAMINHO[i + 1][1], k))
        d -= L
    return CAMINHO[-1]
def procissao(t, n=12):
    def f(q, x0, y0, s):
        cam, d = c.luz()
        for i in range(n):
            u = (t * 0.06 + i / n * 0.6) % 0.85
            x, y = ponto(u); x, y = (x - x0) * s, (y - y0) * s; k = 0.75 + 0.25 * math.sin(t * 17 + i)
            rr = 5 * s; d.ellipse((x - rr, y - rr * 1.4, x + rr, y + rr * 1.4), fill=(int(255 * k), int(170 * k), int(60 * k)))
        return c.brilho(q, cam, 10)
    return f

def poeira(t, t0, cx, cy, escala=1.0):
    est = c.Estouro(n=20, semente=8)
    return lambda q, x0, y0, s: q if t < t0 else est.aplica(q, (cx - x0) * s, (cy - y0) * s, t - t0, escala=escala * s, dura=1.2, pedra=(70, 56, 44), po=(120, 104, 90))

# ---------- proporção: a altura vem do chão (perspectiva) e do quanto o corpo está em pé, não da altura do desenho ----------
HZ, Y_REF, H_REF = 560, 1250, 528        # p-jardim: linha do horizonte; quem está em pé com o pé em y=1250 tem 528 px (Jesus)
FG = {1: 1.09, 2: 1.12, 3: 1.0, 4: 1.24, 5: 1.0, 6: 1.19}        # guardas: tocha ou lança acima da cabeça aumenta a caixa do desenho
FATOR = {'b-malco': 1.12, 'b-malco-2': 1.12, 'b-malco-orelha': 0.92, 'b-malco-cai': 0.55, 'b-malco-curado': 0.62,
         'b-golpe-1': 1.0, 'b-pedro-golpe': 0.84, 'b-golpe-3': 0.78, 'b-jesus-cura': 0.7, 'b-pedro-aquece': 0.62, 'b-pedro-levanta': 0.75}
for g, f in FG.items():
    FATOR.update({f'b-guarda{g}': f, f'b-guarda{g}-b': (1.0 if g == 4 else f), f'b-guarda{g}-passo': f * 0.98, f'b-guarda{g}-recua': 1.0, f'b-guarda{g}-caido': 0.5})
ESCALA = {4: 0.95, 2: 1.04, 6: 1.03}     # o recruta é mais baixo, o alto é mais alto

def gente(nome, x, pe, flip=False, mult=1.0):
    """(desenho, x, pé, k) com a altura certa para aquele chão: proporção igual entre quem está em pé, agachado ou caído."""
    spr = (ESP if flip else B)[nome]; H = H_REF * (pe - HZ) / (Y_REF - HZ) * mult
    return (spr, x, pe, H * FATOR.get(nome, 1.0) / spr.height)

# ---------- a tropa: seis pessoas diferentes, cada uma com seu gesto em tempo próprio ----------
TROPA6 = [(5, 1460, 1215), (1, 1630, 1245), (3, 1800, 1200), (2, 1970, 1255), (6, 1545, 1310), (4, 1890, 1325)]
RITMO = {1: (0.4, 3.1, 1.4), 2: (1.6, 3.7, 1.3), 3: (0.9, 2.9, 1.5), 4: (2.2, 3.3, 1.2), 5: (1.2, 4.1, 1.6), 6: (0.1, 3.5, 1.3)}   # início, período, duração do gesto

def guarda(g, t, modo='parado', t0=0.0, dx=0.0):
    nome = f'b-guarda{g}'; ini, per, dura = RITMO[g]
    if modo == 'parado' and (t - ini) % per < dura and t > ini: nome += '-b'
    elif modo == 'anda' and int((t + ini) / 0.3) % 2: nome += '-passo'
    elif modo == 'recua' and t >= t0 + 0.05 * g: nome += '-recua'
    elif modo == 'caido': nome += '-caido'
    return nome

def tropa(t, modo='parado', t0=0.0, desliza=0.0, so=None):
    out = []
    for g, x, pe in TROPA6:
        if so and g not in so: continue
        nm = guarda(g, t, modo, t0)
        out.append(gente(nm, x + desliza * (1 + 0.15 * g), pe, mult=ESCALA.get(g, 1.0)))
    return sorted(out, key=lambda a_: a_[2])

def clarao_luz(t, t0, dura=0.35):
    return lambda q, *_: c.clarao(q, 0.85 * (1 - (t - t0) / dura), cor=(255, 246, 225)) if t0 <= t < t0 + dura else q

LUZ_TOCHAS = lambda t: luz_fogo(1750, 950, 560, t)

def meio(t):
    if t < 5.0:        # «Then lights came up the hill, lanterns and torches and weapons» — de Jerusalém inteira ao monte, a procissão de tochas subindo
        return cadeia(t, [
            (0.0, 2.8, P['p-jerusalem-alto'], 1.0, 2.6, (900, 640), (1758, 880), [], []),
            (2.2, 5.0, P['p-jardim-longe'], 1.05, 1.55, (1080, 720), (1700, 640), [], [procissao(t)]),
        ])
    if t < r(32.42):   # «a band of soldiers and officers» — a tropa entra no jardim andando (passada de dois desenhos, cada um no seu passo)
        p = lin(t, 5.0, r(32.42))
        return tela(P['p-jardim'], 1.15, c.mix(1350, 1250, p), 860, tropa(t, 'anda', desliza=c.mix(260, 0, p)), [LUZ_TOCHAS(t), lambda q, *_: BRASA.aplica(q, t)])
    if t < r(34.9):    # «and Judas with them.» — Judas na frente, com a lanterna; atrás dele, cada guarda no seu gesto; Judas aponta
        p = lin(t, r(32.42), r(34.9)); j = seq(t, [(0, 'b-judas'), (r(34.3), 'b-judas-aponta')])
        return tela(P['p-jardim'], c.mix(1.7, 1.8, p), 1500, 1010, tropa(t) + [gente(j, 1380, 1330)], [LUZ_TOCHAS(t), luz_fogo(1300, 1050, 260, t, 0.8)])
    if t < r(36.8):    # «Jesus stepped out to meet them» — Jesus dá o passo à frente
        p = lin(t, r(34.9), r(36.8)); j = seq(t, [(0, 'b-jesus-jardim-0'), (r(35.54), 'b-jesus-passo')])
        return tela(P['p-jardim'], c.mix(1.55, 1.65, p), c.mix(930, 960, p), 980, [gente(j, 880, 1250)], [LUZ_TOCHAS(t)])
    if t < r(38.7):    # «and asked, Whom seek ye?» — mais perto: a mão aberta
        return tela(P['p-jardim'], c.mix(2.1, 2.2, lin(t, r(36.8), r(38.7))), 900, 960, [gente('b-jesus-jardim', 890, 1250)], [LUZ_TOCHAS(t)], borra=2.0)
    if t < r(41.9):    # «They answered, Jesus of Nazareth.» — o outro lado: Judas aponta, o oficial também; os outros, cada um no seu gesto
        p = lin(t, r(38.7), r(41.9))
        return tela(P['p-jardim'], c.mix(1.5, 1.6, p), 1600, 1000, tropa(t) + [gente('b-judas-aponta', 1380, 1330)], [LUZ_TOCHAS(t), luz_fogo(1300, 1050, 260, t, 0.8)])
    if t < r(43.74):   # «He said, I am he.» — Jesus de perto, calmo; na última palavra, um clarão
        return tela(P['p-jardim'], c.mix(2.3, 2.45, lin(t, r(41.9), r(43.74))), 890, 950, [gente('b-jesus-jardim-0', 880, 1250)],
                    [LUZ_TOCHAS(t), clarao_luz(t, r(43.14), 0.6)], borra=2.0)
    if t < r(46.8):    # «And the men who had come to arrest him went backward» — de longe: cada guarda perde o equilíbrio no seu tempo, e a força os empurra
        u = c.sai(lin(t, r(45.78), r(46.8)))
        return tela(P['p-jardim'], 1.12, 1300, 860, [gente('b-jesus-jardim-0', 880, 1250)] + tropa(t, 'recua', r(45.78), desliza=u * 150),
                    [LUZ_TOCHAS(t), poeira(t, r(45.9), 1700, 1290, 1.6), clarao_luz(t, r(45.78), 0.25)])
    if t < r(48.4):    # «and fell to the ground.» — baixo, perto do chão: cada um caído do seu jeito, as tochas no chão
        p = lin(t, r(46.8), r(48.4))
        return tela(P['p-jardim'], c.mix(1.5, 1.58, p), 1660, 1090, tropa(t, 'caido', desliza=150), [luz_fogo(1700, 1300, 500, t, 0.9), poeira(t, r(46.3), 1700, 1330, 1.3)])
    if t < r(51.0):    # «This was the moment Peter had promised.» — Pedro, a mão no punho
        return tela(P['p-jardim'], c.mix(2.0, 2.15, lin(t, r(48.4), r(51.0))), 1290, 1010, [gente('b-pedro-mao', 1300, 1290)], [luz_fogo(1700, 900, 600, t, 0.8)], borra=2.5)
    if t < r(52.4):    # «He had a sword.» — a mão na espada, de perto
        return tela(P['c-mao-espada'], c.mix(1.0, 1.1, lin(t, r(51.0), r(52.4))), 1180, 820, [], [faisca(1260, 1060, r(51.6), t, 50), luz_fogo(200, 900, 600, t, 0.7)])
    if t < r(53.38):   # «He drew it,» — saca em três desenhos
        pd = seq(t, [(0, 'b-pedro-mao'), (r(52.9), 'b-pedro-saca'), (r(53.12), 'b-pedro-espada-fora')])
        return tela(P['p-jardim'], 1.65, 1290, 1010, [gente(pd, 1300, 1290)], [luz_fogo(1700, 900, 600, t, 0.8), faisca(1200, 1100, r(53.2), t, 60)], borra=1.5)
    if t < r(55.0):    # «swung at the nearest man,» — Pedro arma o golpe e segura; o homem mais perto, com a tocha
        p = lin(t, r(53.38), r(55.0))
        return tela(P['p-jardim'], c.mix(1.75, 1.82, p), 1090, 1010, [gente('b-malco', 830, 1330), gente('b-golpe-1', 1320, 1350)],
                    [luz_fogo(700, 800, 480, t), lambda q, *_: BRASA.aplica(q, t)])
    if t < r(58.16):   # «a servant of the high priest named Malchus,» — Malco: o susto, e ele se encolhe
        ml = seq(t, [(0, 'b-malco'), (r(57.0), 'b-malco-2')])
        return tela(P['p-jardim'], c.mix(2.25, 2.35, lin(t, r(55.0), r(58.16))), 840, 1000, [gente(ml, 830, 1330)], [luz_fogo(700, 800, 480, t)], borra=2.0)
    if t < r(58.16) + 0.07: return IMP_RISCO                                             # clarão no verbo «cut»
    if t < r(60.3):    # «cut off his right ear.» — o golpe em dois desenhos; Malco já com a mão na cabeça
        pd = seq(t, [(0, 'b-pedro-golpe'), (r(58.16) + 0.35, 'b-golpe-3')])
        q = tela(P['p-jardim'], 1.8, 1070, 1010, [gente('b-malco-orelha', 830, 1330), gente(pd, 1290, 1350)],
                 [luz_fogo(700, 800, 480, t), risco(t, r(58.16) + 0.07), lambda q, *_: BRASA.aplica(q, t)])
        return tremor(q, t, r(58.16), 10)
    if t < r(64.0):    # «It was brave. It was also exactly wrong.» — de longe: Pedro com a espada baixa, Malco de joelhos, a tropa se levantando atrás
        p = lin(t, r(60.3), r(64.0))
        return tela(P['p-jardim'], c.mix(1.3, 1.15, p), c.mix(1150, 1200, p), 960,
                    [gente('b-jesus-jardim-0', 640, 1250), gente('b-malco-cai', 960, 1320), gente('b-golpe-3', 1250, 1340)] + tropa(t),
                    [LUZ_TOCHAS(t)])
    if t < r(66.4):    # «Put up thy sword into the sheath, Jesus said.» — Jesus, a mão erguida
        return tela(P['p-jardim'], c.mix(2.0, 2.1, lin(t, r(64.0), r(66.4))), 900, 960, [gente('b-jesus-jardim', 890, 1250)], [LUZ_TOCHAS(t)], borra=2.0)
    if t < r(69.0):    # «The cup which my father hath given me,» — Pedro guarda a espada, devagar
        pd = seq(t, [(0, 'b-pedro-espada-fora'), (r(67.7), 'b-pedro-guarda')])
        return tela(P['p-jardim'], c.mix(1.75, 1.85, lin(t, r(66.4), r(69.0))), 1290, 1010, [gente(pd, 1300, 1290)], [luz_fogo(1700, 900, 600, t, 0.7)], borra=2.0)
    if t < r(71.4):    # «shall I not drink it?» — o desvio: Jesus sozinho sob a lua
        p = lin(t, r(69.0), r(71.4))
        return tela(P['c-jesus-lua'], c.mix(1.0, 1.12, p), c.mix(1080, 1300, p), c.mix(720, 640, p), [], [])
    if t < r(73.72):   # «Luke tells us Jesus touched the man's ear» — na volta, ele já está ajoelhado junto de Malco; a luz acende onde toca
        p = lin(t, r(71.4), r(73.72))
        return tela(P['p-jardim'], c.mix(2.0, 2.1, p), c.mix(960, 940, p), 1110, [gente('b-malco-cai', 820, 1300), gente('b-jesus-cura', 1030, 1300)],
                    [luz_fogo(895, 1000, 200, t, 0.9 * c.suave((t - r(72.3)) / 0.8), cor=(255, 225, 160)), LUZ_TOCHAS(t)])
    if t < r(75.5):    # «and healed him.» — Malco toca a orelha, espantado
        return tela(P['p-jardim'], c.mix(2.6, 2.7, lin(t, r(73.72), r(75.5))), 830, 1120, [gente('b-malco-curado', 820, 1300)],
                    [luz_fogo(860, 1060, 240, t, 0.7, cor=(255, 225, 160))], borra=2.0)
    p = lin(t, r(75.5), FIM)  # «And then Jesus let them tie his hands.» — o oficial da corda e dois guardas em volta; ele de costas, as mãos amarradas
    q = tela(P['p-jardim'], c.mix(1.75, 1.5, p), 1120, 1000,
             sorted([gente('b-guarda5-b' if t > r(76.4) else 'b-guarda5', 1290, 1270), gente('b-guarda3', 900, 1250, flip=True), gente('b-jesus-costas', 1100, 1265),
                     gente('b-guarda1', 1460, 1240)], key=lambda a_: a_[2]),
             [LUZ_TOCHAS(t)])
    return q

# ---------- o capítulo inteiro (0 → 112,2 s): começo e fim em volta do trecho do meio (25,4 → 78,4 s) ----------
CAP_FIM, MEIO_A, MEIO_B = 112.2, 25.4, 78.4
PERSP = {'p-jardim': (560, 1250, 528), 'p-cedron': (520, 840, 150), 'p-rocha': (600, 1150, 470)}   # horizonte, pé de referência, altura em pé
FATOR.update({'b-jesus-reza': 0.62, 'b-jesus-reza2': 0.5, 'b-jesus-ombro': 0.68, 'b-pedro-sentado': 0.66, 'b-pedro-cochila': 0.64, 'b-pedro-dorme': 0.6,
              'b-pedro-acorda': 0.66, 'b-pedro-espreita': 0.78, 'b-pedro-espreita2': 0.78, 'b-pedro-esconde': 0.82, 'b-pedro-corre': 0.95, 'b-pedro-corre-2': 0.95})
for d in ('tiago', 'joao', 'andre'):
    FATOR.update({f'b-{d}-sentado': 0.66, f'b-{d}-dorme': 0.62, f'b-{d}-corre': 0.93, f'b-{d}-corre2': 0.93})

def em(nome, x, pe, placa='p-jardim', flip=False, mult=1.0):
    """gente() em qualquer placa: a altura de quem está em pé vem do horizonte e do chão daquela placa."""
    hz, yr, hr = PERSP[placa]; spr = (ESP if flip else B)[nome]; H = hr * (pe - hz) / (yr - hz) * mult
    return (spr, x, pe, H * FATOR.get(nome, 1.0) / spr.height)

def passada(a_, b_, t, fase=0.0, ritmo=0.32):
    """Andar ou correr como em jogo: dois desenhos alternados, cada pessoa no seu passo."""
    return a_ if int((t + fase) / ritmo) % 2 == 0 else b_

def inicio(t):
    if t < 2.34:       # «They crossed the brook Kedron into a garden.» — o grupo atravessa a ponte do riacho, cada um no seu passo
        p = lin(t, 0, 2.34); dx = 230 * t
        grupo = [('b-jesus-anda', 'b-jesus-anda2', 1000, 0.0), ('b-pedro-anda', 'b-pedro-anda2', 900, 0.15), ('b-tiago-anda', 'b-tiago-anda2', 820, 0.07),
                 ('b-joao-anda', 'b-joao-anda2', 750, 0.22), ('b-andre-anda', 'b-andre-anda2', 670, 0.11)]
        return tela(P['p-cedron'], c.mix(1.25, 1.35, p), c.mix(950, 1180, p), 740,
                    [em(passada(a_, b_, t, f), x + dx, 840, 'p-cedron') for a_, b_, x, f in grupo], [])
    if t < 4.36:       # «Jesus went ahead to pray» — os três ficam; Jesus segue sozinho para dentro das árvores
        p = lin(t, 2.34, 4.36)
        return tela(P['p-jardim'], 1.25, c.mix(1050, 1150, p), 900,
                    [em('b-pedro-mao', 760, 1290), em('b-tiago', 640, 1270), em('b-joao', 880, 1260), em(passada('b-jesus-anda', 'b-jesus-anda2', t), 1150 + 170 * (t - 2.34), 1230)],
                    [luz_fogo(1750, 950, 300, t, 0.4)])
    if t < 5.9:        # «and asked them to keep watch.» — ele se volta e pede, com a mão erguida
        j = seq(t, [(0, 'b-jesus-jardim-0'), (4.46, 'b-jesus-jardim')])
        return tela(P['p-jardim'], c.mix(1.9, 2.0, lin(t, 4.36, 5.9)), 1230, 960, [em(j, 1240, 1250)], [], borra=2.0)
    if t < 7.1:        # «When he came back,» — a oração: ele de joelhos na rocha (é aqui que, longe dele, os três adormecem)
        jr = seq(t, [(0, 'b-jesus-reza'), (6.5, 'b-jesus-reza2')])
        return tela(P['p-rocha'], c.mix(1.75, 1.85, lin(t, 5.9, 7.1)), 980, 1000, [em(jr, 1000, 1210, 'p-rocha')], [])
    if t < 9.28:       # «they were asleep.» — os três dormindo encostados na oliveira
        p = lin(t, 7.1, 9.28)
        return tela(P['p-jardim'], c.mix(1.6, 1.72, p), 900, 1000, [em('b-tiago-dorme', 700, 1270), em('b-pedro-dorme', 900, 1290), em('b-joao-dorme', 1090, 1275)], [])
    if t < 11.38:      # «Simon, sleepest thou?» — Jesus de pé sobre Pedro, que dorme
        return tela(P['p-jardim'], c.mix(1.6, 1.7, lin(t, 9.28, 11.38)), 1000, 940, [em('b-pedro-dorme', 900, 1290), em('b-jesus-olha-baixo', 1130, 1270)], [])
    if t < 14.14:      # «Couldst not thou watch one hour?» — Pedro acorda num susto
        pd = seq(t, [(0, 'b-pedro-dorme'), (11.95, 'b-pedro-acorda')])
        return tela(P['p-jardim'], c.mix(1.85, 1.95, lin(t, 11.38, 14.14)), 990, 990, [em(pd, 900, 1290), em('b-jesus-olha-baixo', 1130, 1270)], [], borra=1.5)
    if t < 16.64:      # «And then, almost gently,» — Jesus se agacha e põe a mão no ombro dele
        return tela(P['p-jardim'], c.mix(2.2, 2.3, lin(t, 14.14, 16.64)), 1000, 1060, [em('b-pedro-acorda', 900, 1290), em('b-jesus-ombro', 1080, 1295)], [], borra=1.5)
    if t < 18.4:       # «the spirit truly is ready,» — o rosto de Pedro, cansado
        return tela(P['c-pedro-cansado'], c.mix(1.0, 1.08, lin(t, 16.64, 18.4)), 1080, 700, [], [])
    if t < 20.94:      # «but the flesh is weak.» — os olhos pesam, a cabeça cai, e ele dorme de novo
        pd = seq(t, [(0, 'b-pedro-sentado'), (18.94, 'b-pedro-cochila'), (19.6, 'b-pedro-dorme')])
        return tela(P['p-jardim'], c.mix(2.1, 2.2, lin(t, 18.4, 20.94)), 900, 1060, [em(pd, 900, 1290)], [], borra=1.5)
    if t < 23.02:      # «Three times he went to pray.» — a rocha de novo; a lua anda; ele reza, se curva, reza
        p = lin(t, 20.94, 23.02); jr = seq(t, [(0, 'b-jesus-reza'), (21.7, 'b-jesus-reza2'), (22.45, 'b-jesus-reza')])
        q = tela(P['p-rocha'], c.mix(1.3, 1.45, p), c.mix(1000, 980, p), 900, [em(jr, 1000, 1210, 'p-rocha')], [])
        return Image.blend(q, c.tingir(q, (170, 190, 235), 0.6), 0.25 * p)
    p = lin(t, 23.02, MEIO_A)  # «Three times he found them sleeping.» — os três dormindo, a câmera se afasta
    return tela(P['p-jardim'], c.mix(1.6, 1.3, p), c.mix(900, 1000, p), c.mix(1000, 900, p),
                [em('b-tiago-dorme', 700, 1270), em('b-pedro-dorme', 900, 1290), em('b-joao-dorme', 1090, 1275), em('b-andre-dorme', 560, 1300)], [])

def fim(t):
    if t < 80.6:       # «Peter had come ready for a fight.» — Pedro, a mão no punho de novo
        return tela(P['p-jardim'], c.mix(2.0, 2.1, lin(t, MEIO_B, 80.6)), 1290, 1010, [em('b-pedro-mao', 1300, 1290)], [luz_fogo(1700, 900, 600, t, 0.7)], borra=2.0)
    if t < 84.2:       # «He had not prepared for a Messiah who would not fight.» — levam Jesus amarrado; Pedro fica, de punhos fechados
        p = lin(t, 80.6, 84.2); dx = 120 * (t - 80.6)
        leva = [em('b-jesus-preso-anda', 1250 + dx, 1250)] + [em(passada(f'b-guarda{g}', f'b-guarda{g}-passo', t, 0.1 * g), x + dx, pe, flip=True)
                                                              for g, x, pe in ((5, 1420, 1255), (1, 1100, 1240), (3, 1560, 1225))]
        return tela(P['p-jardim'], 1.3, c.mix(1150, 1300, p), 960, sorted(leva, key=lambda a_: a_[2]) + [em('b-pedro-punhos', 760, 1330)], [LUZ_TOCHAS(t)])
    if t < 86.6:       # «When there was nothing left to swing at,» — a mão solta o punho da espada
        mao = 'c-mao-solta' if t >= 85.6 else 'c-mao-espada'
        return tela(P[mao], c.mix(1.05, 1.12, lin(t, 84.2, 86.6)), 1180, 820, [], [])
    if t < 88.6:       # «the courage drained out of him.» — o rosto, e a luz das tochas indo embora
        p = lin(t, 86.6, 88.6); q = tela(P['c-pedro-medo'], c.mix(1.0, 1.1, p), 1000, 720, [], [])
        return Image.blend(q, c.tingir(q, (120, 140, 200), 0.4), 0.5 * p)
    if t < 91.7:       # «Mark puts it in seven words.» — os outros três, parados, olhando a tropa ir embora
        return tela(P['p-jardim'], c.mix(1.45, 1.55, lin(t, 88.6, 91.7)), 900, 980, [em('b-tiago', 760, 1280), em('b-joao', 900, 1265), em('b-andre', 1040, 1290)], [])
    if t < 95.98:      # «And they all forsook him and fled.» — cada um corre para um lado, no seu passo
        u = t - 91.7
        fogem = [em(passada(f'b-{d}-corre', f'b-{d}-corre2', t, f, 0.22), x - v * max(0, u - atraso), pe)
                 for d, x, pe, v, f, atraso in (('tiago', 760, 1280, 420, 0.0, 0.3), ('joao', 900, 1265, 360, 0.11, 0.6), ('andre', 1040, 1290, 470, 0.05, 0.9))]
        fogem = [(s_, x, pe, k) if u >= at else (B[f'b-{d}'], x0, pe, em(f'b-{d}', x0, pe)[3])
                 for (s_, x, pe, k), (d, x0, _, _, _, at) in zip(fogem, (('tiago', 760, 0, 0, 0, 0.3), ('joao', 900, 0, 0, 0, 0.6), ('andre', 1040, 0, 0, 0, 0.9)))]
        return tela(P['p-jardim'], 1.25, c.mix(950, 750, lin(t, 91.7, 95.98)), 940, fogem, [])
    if t < 97.3:       # «But Peter did not run» — Pedro corre também
        u = t - 95.98
        return tela(P['p-jardim'], 1.35, 1000 + 150 * u, 960, [em(passada('b-pedro-corre', 'b-pedro-corre-2', t, 0, 0.22), 800 + 360 * u, 1290)], [])
    if t < 98.26:      # «far.» — e para atrás de uma oliveira
        return tela(P['p-jardim'], c.mix(1.9, 2.0, lin(t, 97.3, 98.26)), 1350, 1000, [em('b-pedro-esconde', 1350, 1290)], [luz_fogo(1900, 900, 500, t, 0.6)])
    if t < 99.9:       # «Peter followed afar off,» — de longe: a procissão de tochas desce o monte com Jesus, e lá atrás, no escuro, Pedro
        p = lin(t, 98.26, 99.9)
        return tela(P['p-jardim-longe'], c.mix(1.3, 1.2, p), c.mix(1500, 1400, p), 700, [], [procissao(-t)])
    if t < 102.12:     # «close enough to see,» — escondido, as tochas passando na frente dele
        return tela(P['c-pedro-medo'], c.mix(1.12, 1.2, lin(t, 99.9, 102.12)), 1000, 700, [], [luz_fogo(1900, 600, 500, t, 0.9)])
    if t < 104.7:      # «far enough not to be seen.» — o riacho de novo: a tropa atravessa de volta para a cidade; Pedro, pequeno, bem atrás
        u = t - 102.12
        tropa_v = [em(passada(f'b-guarda{g}', f'b-guarda{g}-passo', t, 0.1 * g), x - 140 * u, 840, 'p-cedron') for g, x in ((5, 1150), (1, 1250), (3, 1350))]
        tropa_v.insert(1, em('b-jesus-preso-anda', 1200 - 140 * u, 840, 'p-cedron', flip=True))
        pedro = em(passada('b-pedro-espreita', 'b-pedro-espreita2', t, 0, 0.4), 1900 - 90 * u, 900, 'p-cedron', flip=True)
        return tela(P['p-cedron'], 1.15, 1150, 720, tropa_v + [pedro], [luz_fogo(1150 - 140 * u, 760, 300, t, 0.8)])
    if t < 107.78:     # «It is easier to be brave with a sword in your hand» — a mão na espada
        return tela(P['c-mao-espada'], c.mix(1.0, 1.08, lin(t, 104.7, 107.78)), 1180, 820, [], [luz_fogo(200, 900, 600, t, 0.6)])
    p = lin(t, 107.78, CAP_FIM)  # «than with nothing in it.» — a mão vazia; tudo apaga
    q = tela(P['c-mao-vazia'], c.mix(1.0, 1.1, p), 1080, 740, [], [])
    return Image.blend(q, Image.new('RGB', q.size), c.lim((t - (CAP_FIM - 1.2)) / 1.2))

def quadro(n):
    t = n / c.FPS
    if t < MEIO_A: return inicio(t)
    if t < MEIO_B: return meio(t - MEIO_A)
    return fim(t)

def som(saida):
    """O capítulo inteiro: voz contínua, trilha tensa baixa, noite, riacho, a marcha, a espada, o impacto, o grito, a queda, a luz da cura, a corda, a fuga."""
    ac = lambda nome: next((Path.home() / '.local/share/my-hub/acervo-som').glob(f'*/*/{nome}*.mp3'))
    voz = Path.home() / '.local/share/my-hub/grace-longo-ia-jesus/pedro/narracao-v1/narracao.mp3'
    ent = [(voz, ('-ss', '230.90', '-t', f'{CAP_FIM:.2f}'))]
    f = [f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,afade=t=out:st={CAP_FIM - 1.0}:d=1.0[voz]"]
    def efeito(nome, t, vol, dura, fade_in=0.02):
        ent.append((ac(nome), ())); i = len(ent) - 1
        f.append(f"[{i}:a]aresample=48000,atrim=0:{dura},afade=t=in:d={fade_in},afade=t=out:st={max(0, dura - 0.4)}:d=0.4,volume={vol},adelay={int(t * 1000)}:all=1[e{i}]")
        return f"[e{i}]"
    R = lambda rel: rel                                       # tempos já no relógio do capítulo
    fx = [efeito('grl-estilo-1-trilha-tensao', 0.0, "0.13", CAP_FIM, 2.0),
          efeito('grl-pedro-jardim-noite', 0.0, "0.16", CAP_FIM, 1.0),
          efeito('stream', 0.0, "0.22", 3.2, 0.3),
          efeito('grl-pedro-soldados-marcha', MEIO_A + 3.0, "0.16", 7.5, 1.0),
          efeito('grl-estilo-5-boom', R(45.78), "0.35", 1.2),
          efeito('grl-pedro-espada', R(52.85), "0.6", 0.9),
          efeito('grl-estilo-5-boom', R(58.16), "0.4", 1.0),
          efeito('grl-pedro-grito-malco', R(59.1), "0.32", 0.8),
          efeito('grl-estilo-1-luz', R(72.4), "0.45", 1.8, 0.3),
          efeito('vn-rope', R(75.9), "0.4", 1.4),
          efeito('fs-steps', 91.9, "0.35", 4.0, 0.1),
          efeito('fs-steps', 96.0, "0.3", 1.3, 0.05)]
    f.append("[voz]" + "".join(fx) + f"amix=inputs={len(fx) + 1}:normalize=0,alimiter=limit=0.89[s]")
    args = ['ffmpeg', '-v', 'error', '-y']
    for p_, pre in ent: args += [*pre, '-i', str(p_)]
    args += ['-filter_complex', ';'.join(f), '-map', '[s]', '-t', str(CAP_FIM), '-ar', '48000', str(saida)]
    subprocess.run(args, check=True)

if __name__ == '__main__':
    D = a.D
    if 'prova' in sys.argv:
        ts = [1.0, 3.3, 5.0, 6.8, 8.0, 10.0, 12.5, 15.0, 17.5, 19.2, 20.4, 22.0, 24.0, 30.0, 47.0, 70.0, 79.5, 82.0, 85.0, 86.0, 87.5, 90.0, 92.5, 94.5,
              96.5, 97.8, 99.0, 101.0, 103.5, 106.0, 109.0, 111.5]
        lin_ = -(-len(ts) // 6); fol = Image.new('RGB', (320 * 6, 180 * lin_))
        for i, x in enumerate(ts): fol.paste(quadro(round(x * c.FPS)).resize((320, 180)), (320 * (i % 6), 180 * (i // 6)))
        fol.save(D / 'prova-cap3-inteiro.jpg'); print('prova em', D / 'prova-cap3-inteiro.jpg'); sys.exit()
    mudo = D / 'mudo-cap3-inteiro.mp4'
    if 'remontar' not in sys.argv: c.render(quadro, round(CAP_FIM * c.FPS), mudo)
    pal = []
    for item in PALAVRAS.read_text().split():
        w, _, tt = item.rpartition('@'); pal.append({'w': {'Sedron': 'Cedron', 'sleeps': 'sleepest'}.get(w, w), 't0': float(tt)})   # o reconhecimento de voz erra a grafia da KJV
    leg = D / 'leg-cap3-inteiro.ass'
    c.legenda_ass(pal, CAP_FIM - 1.5, leg, altura=[(0, 900)], tamanho=118,
                  nomes=[(9.28, 10.6, 'SIMON PETER'), (32.9, 34.9, 'JUDAS'), (56.7, 58.16, 'MALCHUS')], fonte_nome='Anton')
    ts_ = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
    fontes = [(0.3, 5.9, 'JOHN 18:1'), (9.28, 20.9, 'MARK 14:37–38'), (35.0, 43.74, 'JOHN 18:4–6'), (51.0, 60.3, 'JOHN 18:10'), (64.0, 71.4, 'JOHN 18:11'),
              (71.4, 75.5, 'LUKE 22:51'), (88.6, 95.98, 'MARK 14:50'), (98.26, 104.7, 'MARK 14:54')]
    extra = [(20.94, 25.4, r'{\an8\pos(960,40)\fs150\c&H0000D7FF&}3{\fnDejaVu Sans\b1\fs120}×')]
    leg.write_text(leg.read_text().replace('nome,Anton,70,', 'nome,Anton,96,') +
                   ''.join(f"Dialogue: 2,{ts_(a_)},{ts_(b_)},nome,,0,0,0,,{{\\an9\\pos(1880,36)\\fs62}}{txt}\n" for a_, b_, txt in fontes) +
                   ''.join(f"Dialogue: 2,{ts_(a_)},{ts_(b_)},nome,,0,0,0,,{txt}\n" for a_, b_, txt in extra))
    s_ = D / 'som-cap3-inteiro.wav'; som(s_)
    saida = a.OUT / 'grl-pedro-cap3-espada.mp4'; c.montar(mudo, leg, s_, saida, CAP_FIM); print('ok', saida)
