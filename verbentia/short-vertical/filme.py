"""Teste no molde do Sacred Signal (Lucas, 18/12/2026 13h29: «copiar o canal inteiro… teste de 2–3 minutos»):
abertura de um episódio (título falado pelo apresentador, gancho, «I'm Nathan Cole», 1ª cena) + o fecho (tarefa, pedido de
comentário, a declaração do que é inventado e o próximo episódio). Molde: ~/.local/share/my-hub/sacred-signal/DNA.md.

Uso, de dentro da pasta do teste (o script é copiado para lá):
  python3 filme.py plano    VM: fita de som (voz + apresentador acelerado + trilha a −18 dB, −14 LUFS) e a tabela de planos
  python3 filme.py prova    folha com um quadro do meio de cada plano
  python3 filme.py render   notebook: o filme com som → sacred-teste1.mp4
Imagem: colagem de arquivo sobre papel bege ou lousa escura, corte seco, zoom lento de 1,2 %/s, rótulos curtos, sem legenda."""
import json, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

D = Path(__file__).resolve().parent
W, H, FPS = 1920, 1080, 30
TRILHA_DB = 18
APRES_CROP = 'crop=1764:992:0:56'
SFX = []            # (seção, frase ou segundos, arquivo, dB): efeito na palavra
ABERTURA = ''       # texto grande no 1º plano do apresentador (linhas separadas por |)
MARCA = False       # logo pequeno nos planos sem apresentador
VEL = 1.15          # o apresentador do Kling fala ≈ 150 palavras/min; a narração, 193
PAUSA = 0.22
FIM_DUR = 1.6       # cartão final com a assinatura (Verbentia)
AVISO_IA = 'APRESENTADORA GERADA POR IA'
SALTO = 0.7         # preto entre a abertura e o fecho (o meio do episódio fica de fora no teste)
SEQ = [f'p{i}' for i in range(1, 12)] + ['SALTO'] + [f'p{i}' for i in range(12, 17)]
APRES = {'p1', 'p6', 'p12', 'p14', 'p16'}
DIVIDIDA = {'p12': 'ia/biblia.png'}          # tela dividida: ele à esquerda, a imagem à direita
FALA = {'p1': 9.48}   # fim da fala fixado: a voz refeita do p1 (18/12 14h5x) não pode mudar o tempo do filme já renderizado

A, I = 'arquivo/', 'ia/'
PLANOS = {   # frase em que o corte cai → molde e imagem
    'p2': [("He said it", 'rotulo', dict(img=A + 'waldorf-1.jpg', lugar='WALDORF-ASTORIA, NEW YORK', ano='1902')),
           ("to a night telephone", 'papel', dict(img=A + 'mesa-0.jpg', entra=True)),
           ("Her name was", 'papel', dict(img=I + 'margaret.png', nome='MARGARET QUINN')),
           ("That night, on", 'cheia', dict(img=I + 'bilhete.png'))],
    'p3': [("Not a prayer", 'papel', dict(img=I + 'tonico.png')),
           ("Three places in", 'cheia', dict(img=I + 'biblia.png', sombra=True)),
           ("And Tesla told", 'lousa', dict(img=A + 'tesla1890-0.jpg', viz=[I + 'margaret.png', I + 'bilhete.png']))],
    'p4': [("Most people treat", 'cheia', dict(img=I + 'relogio3.png')),
           ("Tesla told Margaret", 'papel', dict(img=I + 'mesa_noite.png', entra=True)),
           ("Tonight, you can", 'grade', dict(texto='THREE PLACES'))],
    'p5': [("And forty-one years", 'rotulo', dict(img=A + 'newyorker-1.jpg', lugar='HOTEL NEW YORKER', ano='January 1943', pb=True)),
           ("Margaret took that", 'cheia', dict(img=I + 'casaco1943.png')),
           ("to calm a frightened", 'papel', dict(img=I + 'menina1943.png')),
           ("So why would", 'cheia', dict(img=A + 'teslacoil-0.jpg', sombra=True)),
           ("and tell a switchboard", 'papel', dict(img=I + 'pergunta.png', entra=True))],
    'p7': [("In the winter", 'lousa', dict(img=A + 'tesla1890-1.jpg', viz=[A + 'teslacoil-0.jpg', A + 'waldorf-1.jpg'], nome='NIKOLA TESLA')),
           ("He lived high", 'cheia', dict(img=I + 'tesla_janela.png')),
           ("He dined alone", 'papel', dict(img=A + 'palm-0.jpg')),
           ("He walked around", 'cheia', dict(img=I + 'caminhada.png', sombra=True)),
           ("and he would only", 'cheia', dict(img=I + 'porta.png'))],
    'p8': [("Out on Long", 'rotulo', dict(img=A + 'wardenclyffe-0.jpg', lugar='LONG ISLAND, NEW YORK', ano='Wardenclyffe, 1902')),
           ("meant to send", 'papel', dict(img=A + 'wardenclyffe-1.jpg', entra=True)),
           ("He told reporters", 'lousa', dict(img=A + 'tesla1896-0.jpg', viz=[A + 'wardenclyffe-0.jpg', A + 'tesla1890-2.jpg']))],
    'p9': [("Margaret worked the", 'papel', dict(img=A + 'mesa-2.jpg')),
           ("By her account", 'cheia', dict(img=I + 'lampada3.png')),
           ("When she plugged", 'cheia', dict(img=I + 'plug.png')),
           ("Then he said", 'cheia', dict(img=I + 'gancho.png', sombra=True))],
    'p10': [("Margaret had her", 'papel', dict(img=I + 'funeral.png')),
            ("she had woken", 'cheia', dict(img=I + 'acordada.png', sombra=True))],
    'p11': [("One night in", 'rotulo', dict(img=I + 'waldorf_noite.png', lugar='THE WALDORF-ASTORIA', ano='February 1902')),
            ("Tesla, as she", 'lousa', dict(img=A + 'tesla1890-2.jpg', viz=[I + 'gancho.png', I + 'mesa_noite.png'])),
            ("Then he asked", 'cheia', dict(img=I + 'corredor.png'))],
    'p13': [("Mark chapter", 'numeros', dict(img=I + 'biblia.png', itens=[('Mark', '01', 'MARK 1:35'), ('Samuel', '02', '1 SAMUEL 3'),
                                                                            ('Psalm', '03', 'PSALM 63:6')])),
            ("Read them", 'cheia', dict(img=I + 'relogio3.png'))],
    'p15': [("Tesla's rooms", 'papel', dict(img=A + 'palm-2.jpg')),
            ("his tower at", 'papel', dict(img=A + 'wardenclyffe-0.jpg')),
            ("and his death", 'papel', dict(img=A + 'newyorker-1.jpg', pb=True)),
            ("Margaret, her granddaughter", 'lousa', dict(img=I + 'margaret.png', viz=[I + 'menina1943.png', I + 'bilhete.png'])),
            ("are how this", 'cheia', dict(img=I + 'bilhete.png'))],
}

CLIPE = {}
SAIDA = 'sacred-teste1.mp4'
import os
if os.environ.get('EP'):   # episódio inteiro: o arquivo do episódio troca SEQ, APRES, CLIPE, DIVIDIDA, PLANOS, FALA, SALTO
    exec(open(D / os.environ['EP']).read())
    SAIDA = os.environ['EP'].replace('.py', '.mp4')
clip = lambda sid: CLIPE.get(sid, sid)

def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

# ───────────────────────── plano (VM): som e tabela ─────────────────────────
def fim_da_fala(mp3):
    import numpy as np
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'],
                                     capture_output=True).stdout, np.int16).astype(float)
    e = np.sqrt(np.convolve(x ** 2, np.ones(80) / 80, 'same')[::80])
    return float(np.nonzero(e > 0.08 * e.max())[0][-1]) / 100

def plano():
    sec = {s['secao']: s for s in json.loads((D / 'voz/secoes.json').read_text())}
    pal = json.loads((D / 'voz/palavras.json').read_text())
    pecas = D / 'voz/pecas'; pecas.mkdir(exist_ok=True)
    segs, f = [], 0
    for s in SEQ:
        if s in ('SALTO', 'FIM'):
            dur = SALTO if s == 'SALTO' else FIM_DUR; ff('-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', dur, pecas / f'{s}.wav')
        elif s in APRES:
            clipe = D / f'apres/{clip(s)}.mp4'
            fala = FALA.get(s) or fim_da_fala(str(D / f'apres/{clip(s)}-eric.mp3')) + 0.25
            total = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clipe],
                                         capture_output=True, text=True).stdout)
            dur = min(fala / VEL + PAUSA, total / VEL - 0.05)
            ff('-i', D / f'apres/{clip(s)}-eric.mp3', '-af', f'atrim=0:{fala},atempo={VEL},aresample=44100', '-ac', 1, pecas / f'{s}-bruto.wav')
        else:
            a, b = sec[s]['start'], sec[s]['end']; dur = b - a + PAUSA
            ff('-ss', a, '-t', b - a, '-i', D / 'voz/voz.mp3', '-ac', 1, '-ar', 44100, pecas / f'{s}-bruto.wav')
        n = round(dur * FPS)
        if s not in ('SALTO', 'FIM'):
            ff('-i', pecas / f'{s}-bruto.wav', '-af', f'apad,atrim=0:{n / FPS}', '-ar', 44100, '-ac', 1, pecas / f'{s}.wav')
        segs.append(dict(id=s, f0=f, f1=f + n, t0=f / FPS, tipo='salto' if s == 'SALTO' else 'fim' if s == 'FIM' else 'apres' if s in APRES else 'narr'))
        f += n
    lista = pecas / 'lista.txt'; lista.write_text(''.join(f"file '{s['id']}.wav'\n" for s in segs))
    ff('-f', 'concat', '-safe', 0, '-i', lista, '-c:a', 'pcm_s16le', D / 'voz/voz-final.wav')
    N = f
    # planos: a frase marca o corte (a palavra começa 0,06 s depois do corte)
    planos = []
    for g in segs:
        if g['tipo'] != 'narr': planos.append(dict(g, molde=g['tipo'], a=g['f0'], b=g['f1'])); continue
        s = sec[g['id']]
        ws = [dict(w, t=g['t0'] + w['start'] - s['start']) for w in pal if s['start'] - 0.01 <= w['start'] < s['end']]
        nw = [norm(w['text']) for w in ws]
        def acha(frase):
            k = [norm(x) for x in frase.split()]
            for i in range(len(nw) - len(k) + 1):
                if nw[i:i + len(k)] == k: return ws[i]['t']
            sys.exit(f'frase não achada em {g["id"]}: {frase}')
        lst = PLANOS[g['id']]
        cortes = [g['f0']] + [max(g['f0'] + 1, round((acha(fr) - 0.06) * FPS)) for fr, _, _ in lst[1:]] + [g['f1']]
        for i, (fr, molde, kw) in enumerate(lst):
            kw = dict(kw)
            if molde in ('numeros', 'grafico', 'chat'): kw['itens'] = [(acha(it[0]) - cortes[i] / FPS, *it[1:]) for it in kw['itens']]
            planos.append(dict(id=g['id'], molde=molde, a=cortes[i], b=cortes[i + 1], frase=fr, **kw))
    if SFX:
        lst = []
        for sid, onde, arq, db in SFX:
            g = next(x for x in segs if x['id'] == sid)
            if isinstance(onde, (int, float)): t = g['t0'] + onde
            else:
                s0 = sec[sid]; ws_ = [dict(w, t=g['t0'] + w['start'] - s0['start']) for w in pal if s0['start'] - 0.01 <= w['start'] < s0['end']]
                nw_ = [norm(w['text']) for w in ws_]; k = [norm(x) for x in onde.split()]
                t = next(ws_[i]['t'] for i in range(len(nw_)) if nw_[i:i + len(k)] == k)
            lst.append((t, arq, db))
        ins = ['-i', D / 'voz/voz-final.wav']; fc = ''
        for i, (t, arq, db) in enumerate(lst):
            ins += ['-i', D / arq]; ms = int(max(0, t) * 1000)
            fc += f'[{i + 1}:a]aformat=channel_layouts=mono,aresample=44100,volume={db}dB,adelay={ms}|{ms}[e{i}];'
        fc += '[0:a]' + ''.join(f'[e{i}]' for i in range(len(lst))) + f'amix=inputs={len(lst) + 1}:normalize=0:duration=first[o]'
        ff(*ins, '-filter_complex', fc, '-map', '[o]', D / 'voz/voz-sfx.wav')
    VOZ_MIX = D / ('voz/voz-sfx.wav' if SFX else 'voz/voz-final.wav')
    # trilha: take c + a + c emendados (3 s de cruzamento), 18 dB abaixo da voz; mestre a −14 LUFS
    som = D / 'som'
    pecas_m, tot = [], 0.0   # alterna as faixas da pasta som/ (trilha-*.flac) até cobrir o filme, 3 s de cruzamento
    fx = sorted(som.glob('trilha-*.flac'))
    while tot < N / FPS + 5:
        f_ = fx[len(pecas_m) % len(fx)]; pecas_m.append(f_)
        tot += float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f_], capture_output=True, text=True).stdout) - 3
    ins = sum((['-i', x] for x in pecas_m), [])
    fc = ''.join(f'[{"x%d" % (i - 1) if i > 1 else "0:a"}][{i}:a]acrossfade=d=3[x{i}];' for i in range(1, len(pecas_m)))
    ff(*ins, '-filter_complex', fc + (f'[x{len(pecas_m) - 1}]' if len(pecas_m) > 1 else '[0:a]') + 'aresample=44100[m]', '-map', '[m]', '-ac', 2, som / 'trilha-longa.wav')
    def lufs(p):
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
    gv, gm = lufs(D / 'voz/voz-final.wav'), lufs(som / 'trilha-longa.wav')
    ganho_m = (gv - TRILHA_DB) - gm
    T = N / FPS
    ff('-i', VOZ_MIX, '-i', som / 'trilha-longa.wav', '-filter_complex',
       f'[0:a]aformat=channel_layouts=stereo[v];[1:a]atrim=0:{T},volume={ganho_m:.2f}dB,afade=t=in:d=1.5,afade=t=out:st={T - 2.5}:d=2.5[m];'
       f'[v][m]amix=inputs=2:normalize=0:duration=first[o]', '-map', '[o]', som / 'mix-bruto.wav')
    g = -14 - lufs(som / 'mix-bruto.wav')
    ff('-i', som / 'mix-bruto.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.84:level=false,afade=t=in:d=0.08,apad=whole_dur={T}', '-ar', 48000, som / 'mix.flac')
    (D / 'plano.json').write_text(json.dumps(dict(N=N, segs=segs, planos=planos), ensure_ascii=False, indent=0))
    for p in planos: print(f"{p['a'] / FPS:7.2f} {(p['b'] - p['a']) / FPS:5.2f}s {p['id']:5} {p['molde']:7} {p.get('img', '')[:28]:28} {p.get('frase', '')}")
    print(f'{N} quadros = {T:.1f} s; trilha {ganho_m:+.1f} dB; mestre {lufs(som / "mix.flac"):.1f} LUFS; {len(planos)} planos')

# ───────────────────────── imagem ─────────────────────────
FN = lambda peso, t: (lambda f: (f.set_variation_by_axes([peso]), f)[1])(ImageFont.truetype(str(D / 'fontes/Montserrat.ttf'), t))
FS = lambda peso, t: (lambda f: (f.set_variation_by_axes([peso]), f)[1])(ImageFont.truetype(str(D / 'fontes/PlayfairDisplay.ttf'), t))
BW, BH = int(W * 1.08), int(H * 1.08)
_img = {}
def img(p, pb=False):
    k = (p, pb)
    if k not in _img:
        im = Image.open(D / p).convert('RGB'); im.thumbnail((2400, 2400))
        if pb: im = ImageOps.colorize(ImageOps.autocontrast(ImageOps.grayscale(im), 1), (28, 22, 16), (236, 226, 204))
        _img[k] = im
    return _img[k]

def ruido(cor, forca, tam=(BW, BH)):
    n = Image.effect_noise((tam[0] // 2, tam[1] // 2), 40).resize(tam, Image.BICUBIC).convert('RGB')
    return Image.blend(Image.new('RGB', tam, cor), ImageChops.multiply(Image.new('RGB', tam, cor), ImageOps.autocontrast(n)), forca)

def vinheta(im, forca=0.45):
    m = Image.new('L', (64, 36), 0); d = ImageDraw.Draw(m); d.ellipse((-14, -10, 78, 46), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(9)).resize(im.size, Image.BICUBIC)
    return Image.composite(im, Image.blend(im, Image.new('RGB', im.size, 0), forca), m)

_fundo = {}
def papel():
    if 'papel' not in _fundo: _fundo['papel'] = vinheta(ruido((243, 243, 239), 0.06), 0.18)
    return _fundo['papel'].copy()
def lousa():
    if 'lousa' not in _fundo: _fundo['lousa'] = vinheta(ruido((22, 24, 28), 0.30), 0.5)
    return _fundo['lousa'].copy()

def copia(im, mw, mh, borda=16, cor=(255, 255, 255)):
    """Foto impressa: borda creme, pronta para colar com sombra."""
    im = ImageOps.contain(im, (mw - 2 * borda, mh - 2 * borda))
    c = Image.new('RGBA', (im.width + 2 * borda, im.height + 2 * borda), cor + (255,)); c.paste(im, (borda, borda))
    return c

def colar(base, c, cx, cy, rot=0.0, sombra=110, alfa=1.0):
    if rot: c = c.rotate(rot, Image.BICUBIC, expand=True)
    if alfa < 1: c.putalpha(c.getchannel('A').point(lambda v: int(v * alfa)))
    if sombra:
        s = Image.new('RGBA', (c.width + 80, c.height + 80), (0, 0, 0, 0))
        s.paste((0, 0, 0, int(sombra * alfa)), (40, 40, 40 + c.width, 40 + c.height), c.getchannel('A'))
        s = s.filter(ImageFilter.GaussianBlur(16))
        base.alpha_composite(s, (int(cx - c.width / 2 - 40 + 10), int(cy - c.height / 2 - 40 + 16)))
    base.alpha_composite(c, (int(cx - c.width / 2), int(cy - c.height / 2)))

def espacado(d, xy, txt, fonte, cor, passo, centro=False):
    larg = sum(d.textlength(ch, font=fonte) + passo for ch in txt) - passo
    x, y = xy
    if centro: x -= larg / 2
    for ch in txt: d.text((x, y), ch, font=fonte, fill=cor); x += d.textlength(ch, font=fonte) + passo
    return larg

def italico(txt, fonte, cor, incl=0.2):
    l, t, r, b = fonte.getbbox(txt); w, h = r + 8, b + 8
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(im).text((4, 0), txt, font=fonte, fill=cor)
    return im.transform((w + int(h * incl), h), Image.AFFINE, (1, incl, -incl * h, 0, 1, 0), Image.BICUBIC)

def camera(base, u, dur, z0=1.0, z1=None, dx=0.0):
    """Recorte do quadro grande com zoom lento (1,2 %/s) e deriva."""
    z1 = z1 if z1 is not None else min(1.08, z0 + 0.012 * dur)
    k = u / max(dur, 1e-3); z = z0 + (z1 - z0) * k
    w, h = BW / z, BH / z
    cx = BW / 2 + dx * (k - 0.5) * BW
    x0 = min(max(cx - w / 2, 0), BW - w); y0 = (BH - h) / 2
    return base.crop((int(x0), int(y0), int(x0 + w), int(y0 + h))).resize((W, H), Image.BILINEAR)

def moldar(p, n):
    """Quadro n do plano p (n relativo ao início do plano)."""
    u, dur = n / FPS, (p['b'] - p['a']) / FPS
    m = p['molde']; cache = p.setdefault('_c', {})
    if m == 'cheia':
        if 'b' not in cache:
            cache['b'] = vinheta(ImageOps.fit(img(p['img'], p.get('pb', False)), (BW, BH), Image.LANCZOS), 0.35)
        sentido = (p['a'] // 7) % 2
        q = camera(cache['b'], u, dur, *( (1.0, None) if sentido == 0 else (min(1.08, 1 + 0.012 * dur), 1.0) ), dx=0.02)
        if p.get('sombra'):   # sombra escura difusa varrendo o quadro
            if 'som' not in _fundo:
                s = Image.new('L', (W * 2, H), 0); ImageDraw.Draw(s).ellipse((int(W * 0.6), -H // 3, int(W * 1.4), H + H // 3), fill=150)
                _fundo['som'] = s.filter(ImageFilter.GaussianBlur(160))
            x = int(-W * 1.1 + (u / dur) * W * 1.4)
            msk = _fundo['som'].crop((-x, 0, -x + W, H)) if x <= 0 else Image.new('L', (W, H), 0)
            q = Image.composite(Image.new('RGB', (W, H), (8, 6, 4)), q, msk)
        return q
    if m == 'papel':
        if 'b' not in cache:
            b = papel().convert('RGBA'); c = copia(img(p['img'], p.get('pb', False)), int(BW * 0.66), int(BH * 0.72))
            cache['c'] = c; cache['rot'] = [0, -1.2, 0.9][p['a'] % 3]
            cache['vazio'] = b.copy(); colar(b, c, BW / 2, BH / 2 - (30 if p.get('nome') else 0), cache['rot']); cache['b'] = b
        if p.get('entra') and u < 0.5:
            k = 1 - (1 - u / 0.5) ** 3; b = cache['vazio'].copy()
            colar(b, cache['c'].copy(), BW / 2, BH / 2 + 90 * (1 - k), cache['rot'], alfa=k)
        else: b = cache['b']
        q = camera(b.convert('RGB'), u, dur)
        if p.get('nome'):
            al = max(0, min(1, (u - 0.3) / 0.3))
            lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
            espacado(d, (W / 2, H - 120), p['nome'], FN(700, 46), (20, 22, 27, int(255 * al)), 9, centro=True)
            q = Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
        return q
    if m == 'lousa':
        if 'b' not in cache:
            b = lousa().convert('RGBA')
            v = p.get('viz', [])
            if v: colar(b, copia(img(v[0]), 640, 520), BW * 0.07, BH * 0.40, 5)
            if len(v) > 1: colar(b, copia(img(v[1]), 620, 520), BW * 0.96, BH * 0.34, -6)
            c = copia(img(p['img']), int(BW * 0.46), int(BH * 0.74))
            colar(b, c, BW * 0.5, BH * 0.5, -1.5)
            if v:   # fio vermelho com alfinete, do vizinho até a foto do meio
                d = ImageDraw.Draw(b); x0, y0, x1 = BW * 0.07 + 300, BH * 0.43, BW * 0.5 - c.width / 2 + 30
                d.line([(x0, y0), ((x0 + x1) / 2, y0 + 26), (x1, BH * 0.47)], fill=(176, 36, 36, 255), width=4, joint='curve')
                for x, y in ((x0, y0), (x1, BH * 0.47)): d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=(196, 40, 40, 255), outline=(240, 200, 200, 255), width=2)
            cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.035, dx=0.04)
        if p.get('nome'):
            d = ImageDraw.Draw(q); al = int(255 * max(0, min(1, (u - 0.3) / 0.3)))
            espacado(d, (W / 2, H - 100), p['nome'], FN(600, 34), (236, 230, 218, al), 10, centro=True)
        return q
    if m == 'rotulo' and H > W:   # vertical: foto em cima, texto embaixo
        if 'b' not in cache:
            b = Image.new('RGB', (BW, BH), (20, 22, 27))
            foto = ImageOps.fit(img(p['img']), (BW, int(BH * 0.66)), Image.LANCZOS)
            msk = Image.linear_gradient('L').resize((BW, int(BH * 0.18)))
            full = Image.new('L', foto.size, 255); full.paste(msk.transpose(Image.FLIP_TOP_BOTTOM), (0, foto.height - msk.height))
            b.paste(foto, (0, 0), full); cache['b'] = vinheta(b, 0.25)
        q = camera(cache['b'], u, dur)
        al = max(0, min(1, (u - 0.15) / 0.4))
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        y0 = int(H * 0.70)
        for i, l in enumerate(p['lugar'].split('|')):
            espacado(d, (80, y0 + i * 58), l, FN(700, 46), (236, 238, 240, int(255 * al)), 4)
        yy = y0 + 58 * len(p['lugar'].split('|')) + 8
        d.rectangle((80, yy, 80 + 300 * al, yy + 5), fill=(16, 185, 129, int(255 * al)))
        lay.alpha_composite(italico(p['ano'], FS(400, 84), (238, 232, 220, int(255 * al))), (76, yy + 24))
        return Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
    if m == 'rotulo':
        if 'b' not in cache:
            b = Image.new('RGB', (BW, BH), (20, 22, 27))
            foto = ImageOps.fit(img(p['img'], p.get('pb', False)), (int(BW * 0.60), BH), Image.LANCZOS)
            msk = Image.linear_gradient('L').rotate(90, expand=True).resize((int(BW * 0.22), BH))   # 0 à esquerda → 255 à direita
            if msk.getpixel((0, 0)) > 128: msk = msk.transpose(Image.FLIP_LEFT_RIGHT)
            full = Image.new('L', foto.size, 255); full.paste(msk, (0, 0))
            b.paste(foto, (BW - foto.width, 0), full); cache['b'] = vinheta(b, 0.3)
        q = camera(cache['b'], u, dur)
        al = max(0, min(1, (u - 0.15) / 0.4))
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        larg = espacado(d, (110, 430), p['lugar'], FN(600, 38), (232, 226, 214, int(255 * al)), 5)
        d.rectangle((110, 492, 110 + min(larg, 330) * al, 495), fill=(16, 185, 129, int(255 * al)))
        it = italico(p['ano'], FS(400, 76), (238, 232, 220, int(255 * al)))
        lay.alpha_composite(it, (106, 516))
        return Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
    if m == 'grade':
        if 'b' not in cache:
            g = Image.radial_gradient('L').resize((BW, BH)).point(lambda v: 222 - v * 0.55)
            b = Image.merge('RGB', [g, g, g.point(lambda v: min(255, v + 4))]).convert('RGBA')
            d = ImageDraw.Draw(b)
            for x in range(0, BW, 58): d.line([(x, 0), (x, BH)], fill=(255, 255, 255, 46), width=2)
            for y in range(0, BH, 58): d.line([(0, y), (BW, y)], fill=(255, 255, 255, 46), width=2)
            cache['b'] = vinheta(b.convert('RGB'), 0.35)
        q = camera(cache['b'], u, dur, 1.0, 1.02)
        d = ImageDraw.Draw(q, 'RGBA'); al = int(255 * max(0, min(1, u / 0.35)))
        espacado(d, (W / 2, H / 2 - 40), p['texto'], FN(600, 76), (4, 120, 87, al), 18, centro=True)
        return q
    if m == 'numeros':
        if 'b' not in cache:
            b = papel().convert('RGBA'); colar(b, copia(img(p['img']), int(BW * 0.42), int(BH * 0.62)), BW * 0.72, BH * 0.5, 1.2)
            cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.02)
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for i, (t, num, txt) in enumerate(p['itens']):
            k = max(0, min(1, (u - t + 0.1) / 0.25))
            if k <= 0: continue
            y, x = 330 + i * 150, 150 - 40 * (1 - k)
            d.rounded_rectangle((x, y, x + 96, y + 70), 6, fill=(4, 120, 87, int(255 * k)))
            d.text((x + 48, y + 36), num, font=FN(700, 40), fill=(255, 255, 255, int(255 * k)), anchor='mm')
            espacado(d, (x + 128, y + 14), txt, FN(600, 44), (20, 22, 27, int(255 * k)), 6)
        return Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
    if m == 'versiculo':   # página da KJV: referência em versalete vermelho, texto em serifa, zoom lento
        if 'b' not in cache:
            b = papel(); d = ImageDraw.Draw(b); f = FS(400, 66); larg = int(BW * 0.66); x0 = (BW - larg) // 2
            linhas, cur = [], ''
            for w in p['texto'].split():
                t = (cur + ' ' + w).strip()
                if d.textlength(t, font=f) > larg: linhas.append(cur); cur = w
                else: cur = t
            linhas.append(cur); alt = 92 * len(linhas); y0 = (BH - alt) // 2 + 30
            espacado(d, (x0, y0 - 96), p['ref'], FN(600, 32), (140, 40, 30), 8)
            d.rectangle((x0, y0 - 46, x0 + 120, y0 - 43), fill=(140, 40, 30))
            for i, l in enumerate(linhas): d.text((x0, y0 + i * 92), l, font=f, fill=(43, 33, 24))
            cache['b'] = vinheta(b, 0.2)
        q = camera(cache['b'], u, dur, 1.0, 1.03)
        return Image.blend(papel().resize((W, H)), q, min(1, u / 0.25)) if u < 0.25 else q
    if m == 'faixa':       # palavra-chave em faixa vermelha sobre a imagem escurecida
        if 'b' not in cache:
            cache['b'] = Image.blend(ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS), Image.new('RGB', (BW, BH), 0), 0.6)
        q = camera(cache['b'], u, dur, 1.0, 1.04); d = ImageDraw.Draw(q, 'RGBA'); f = FN(800, 62)
        larg = sum(d.textlength(ch, font=f) + 10 for ch in p['texto']) - 10; k = min(1, u / 0.22)
        x1 = W / 2 - larg / 2 - 40; x2 = x1 + (larg + 80) * k
        d.rectangle((x1, H / 2 - 56, x2, H / 2 + 56), fill=(4, 120, 87, 240))
        if k >= 1: espacado(d, (W / 2, H / 2 - 38), p['texto'], f, (255, 250, 244), 10, centro=True)
        return q
    if m == 'capitulo':    # cartão de capítulo: a frase enorme e apagada ao fundo, o título no meio
        if 'b' not in cache:
            b = lousa().convert('RGBA'); lay = Image.new('RGBA', (BW, BH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); f = FS(700, 230)
            for i, y in enumerate((60, 380, 700)): d.text((-200 - i * 260, y), (p['texto'].upper() + '   ') * 3, font=f, fill=(255, 255, 255, 22))
            b.alpha_composite(lay); cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.03); d = ImageDraw.Draw(q, 'RGBA'); al = int(255 * min(1, u / 0.3))
        d.text((W / 2, H / 2), p['texto'], font=FS(500, 84), fill=(240, 234, 222, al), anchor='mm')
        return q
    if m == 'grafico':     # estudo simples: barras que crescem na palavra
        if 'b' not in cache: cache['b'] = vinheta(papel(), 0.18)
        q = camera(cache['b'], u, dur, 1.0, 1.02); d = ImageDraw.Draw(q, 'RGBA')
        espacado(d, (W / 2, 250), p['titulo'], FN(600, 34), (60, 46, 34), 8, centro=True)
        mx = max(it[2] for it in p['itens'])
        for i, (t, rot, val) in enumerate(p['itens']):
            k = max(0, min(1, (u - t + 0.1) / 0.8)); k = 1 - (1 - k) ** 3; y = 420 + i * 200
            espacado(d, (300, y + 22), rot, FN(700, 40), (60, 46, 34, 255), 6)
            if k <= 0: continue
            w = (W - 900) * val / mx * k
            d.rectangle((640, y, 640 + w, y + 96), fill=(214, 112, 46, 255) if i == len(p['itens']) - 1 else (92, 72, 54, 255))
            d.text((660 + w, y + 48), f"{int(val * k):,} MILES", font=FN(700, 40), fill=(60, 46, 34, 255), anchor='lm')
        return q

    if m == 'pct' and H > W:   # vertical: foto em cima, número grande embaixo
        if 'b' not in cache:
            b = lousa().convert('RGBA')
            if p.get('img'): colar(b, copia(img(p['img']), int(BW * 0.80), int(BH * 0.40)), BW * 0.5, BH * 0.27, [1.5, -1.2][p['a'] % 2])
            cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.03); d = ImageDraw.Draw(q, 'RGBA')
        k = 1 - (1 - max(0, min(1, (u - 0.05) / 0.6))) ** 3
        v = round(p['num'] * k); txtn = f"{v:,}".replace(',', '.') + p.get('suf', '%')
        y0 = int(H * (0.55 if p.get('img') else 0.36))
        d.text((W / 2, y0), txtn, font=FN(800, 300), fill=(16, 185, 129, 255), anchor='mt')
        al = int(255 * max(0, min(1, (u - 0.35) / 0.3)))
        for i, linha in enumerate(p['txt'].split('|')):
            espacado(d, (W / 2, y0 + 330 + i * 70), linha, FN(700, 56), (236, 238, 240, al), 4, centro=True)
        if p.get('fonte'): espacado(d, (W / 2, y0 + 330 + 70 * len(p['txt'].split('|')) + 30), p['fonte'], FN(500, 28), (170, 176, 184, al), 2, centro=True)
        return q
    if m == 'pct':         # Verbentia: número grande que conta até o valor, legenda, foto colada à direita na lousa
        if 'b' not in cache:
            b = lousa().convert('RGBA')
            if p.get('img'): colar(b, copia(img(p['img']), int(BW * 0.46), int(BH * 0.66)), BW * 0.74, BH * 0.50, [1.5, -1.2][p['a'] % 2])
            cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.03, dx=-0.02); d = ImageDraw.Draw(q, 'RGBA')
        k = 1 - (1 - max(0, min(1, (u - 0.05) / 0.6))) ** 3
        v = round(p['num'] * k); txtn = f"{v:,}".replace(',', '.') + p.get('suf', '%')
        x0 = 150 if p.get('img') else 150 + (W - 300 - d.textlength(f"{p['num']:,}".replace(',', '.') + p.get('suf', '%'), font=FN(800, 250))) / 2
        d.text((x0, 300), txtn, font=FN(800, 250), fill=(16, 185, 129, 255))
        al = int(255 * max(0, min(1, (u - 0.35) / 0.3)))
        for i, linha in enumerate(p['txt'].split('|')):
            espacado(d, (x0 + 8, 610 + i * 62), linha, FN(600, 48), (236, 238, 240, al), 4)
        if p.get('fonte'): espacado(d, (x0 + 8, 610 + 62 * len(p['txt'].split('|')) + 30), p['fonte'], FN(500, 28), (170, 176, 184, al), 2)
        return q
    if m == 'chat':        # Verbentia: celular com uma conversa desenhada por código (exemplo fictício, rotulado), mensagens entram na palavra
        if 'b' not in cache:
            fundo = ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS) if p.get('img') else lousa()
            fundo = Image.blend(fundo.filter(ImageFilter.GaussianBlur(14)), Image.new('RGB', (BW, BH), (10, 12, 15)), 0.55)
            cache['b'] = vinheta(fundo, 0.4)
        q = camera(cache['b'], u, dur, 1.0, 1.03).convert('RGBA')
        tel = Image.new('RGBA', (560, 1000), (0, 0, 0, 0)); dt = ImageDraw.Draw(tel)
        dt.rounded_rectangle((0, 0, 559, 999), 56, fill=(14, 15, 18, 255))
        dt.rounded_rectangle((16, 16, 543, 983), 44, fill=(236, 233, 226, 255))
        dt.rounded_rectangle((16, 16, 543, 150), 44, fill=(6, 78, 59, 255)); dt.rectangle((16, 100, 543, 150), fill=(6, 78, 59, 255))
        dt.ellipse((40, 66, 104, 130), fill=(167, 177, 186, 255))
        dt.text((122, 72), p.get('contato', 'Cliente novo'), font=FN(600, 30), fill=(255, 255, 255, 255))
        dt.text((122, 108), p.get('status', 'online'), font=FN(400, 22), fill=(200, 230, 218, 255))
        dt.text((280, 180), 'EXEMPLO', font=FN(700, 28), fill=(120, 116, 108, 255), anchor='mm')
        y = 220
        for (t, texto, hora, rot) in p['itens']:
            k = max(0, min(1, (u - t + 0.05) / 0.18))
            if k <= 0: break
            linhas, cur = [], ''
            for w in texto.split():
                tt = (cur + ' ' + w).strip()
                if dt.textlength(tt, font=FN(500, 34)) > 410: linhas.append(cur); cur = w
                else: cur = tt
            linhas.append(cur); h = 46 * len(linhas) + 56
            bolha = Image.new('RGBA', (470, h), (0, 0, 0, 0)); db = ImageDraw.Draw(bolha)
            db.rounded_rectangle((0, 0, 469, h - 1), 18, fill=(255, 255, 255, 255))
            for i, l in enumerate(linhas): db.text((22, 16 + 46 * i), l, font=FN(500, 34), fill=(24, 26, 30, 255))
            db.text((450, h - 12), hora, font=FN(500, 22), fill=(130, 134, 140, 255), anchor='rs')
            if k < 1: bolha.putalpha(bolha.getchannel('A').point(lambda v: int(v * k)))
            tel.alpha_composite(bolha, (32, int(y + 24 * (1 - k)))); y += h + 22
        cx = int(W * 0.34) if (p['itens'][0][3] and W > H) else W // 2
        esc = 0.98 if W > H else 1.25
        tel = tel.resize((int(560 * esc), int(1000 * esc)), Image.LANCZOS)
        q.alpha_composite(tel, (cx - tel.width // 2, (H - tel.height) // 2 if W > H else int(H * 0.06)))
        d = ImageDraw.Draw(q)
        vis = [it for it in p['itens'] if u >= it[0] and it[3]]
        if vis:
            t, _, _, rot = vis[-1]; k = max(0, min(1, (u - t) / 0.2))
            grande, *peq = rot.split('|')
            if W > H:
                d.text((int(W * 0.56), H // 2 - 90), grande, font=FN(800, 132), fill=(255, 255, 255, int(255 * k)), anchor='lm')
                for i, l in enumerate(peq): espacado(d, (int(W * 0.56) + 6, H // 2 + 20 + i * 56), l, FN(600, 40), (16, 185, 129, int(255 * k)), 4)
            else:
                d.text((W // 2, int(H * 0.745)), grande, font=FN(800, 140), fill=(255, 255, 255, int(255 * k)), anchor='mt')
                for i, l in enumerate(peq): espacado(d, (W / 2, int(H * 0.745) + 170 + i * 60), l, FN(700, 52), (16, 185, 129, int(255 * k)), 4, centro=True)
        return q.convert('RGB')
    raise SystemExit(m)

class Apres:
    """Quadros do apresentador: o clipe do Kling acelerado VEL×, recortado de 3:2 para 16:9."""
    def __init__(s, sid, n0=0):
        s.sid = sid; s.ult = None
        vf = f'setpts=PTS/{VEL},fps={FPS},{APRES_CROP},scale={W}:{H}:flags=lanczos'
        s.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(D / f'apres/{clip(sid)}.mp4'), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                               stdout=subprocess.PIPE)
        for _ in range(n0): s.ler()
    def ler(s):
        b = s.p.stdout.read(W * H * 3)
        if len(b) == W * H * 3: s.ult = Image.frombytes('RGB', (W, H), b)
        return s.ult

_logo = {}
def fim(u):
    if 'l' not in _logo: _logo['l'] = Image.open(D / 'logo.png').convert('RGBA')
    b = lousa().resize((W, H)).convert('RGBA'); lg = _logo['l']; k = max(0, min(1, u / 0.35))
    if k < 1: lg = lg.copy(); lg.putalpha(lg.getchannel('A').point(lambda v: int(v * k)))
    b.alpha_composite(lg, ((W - lg.width) // 2, (H - lg.height) // 2)); d = ImageDraw.Draw(b)
    espacado(d, (W / 2, H - 150), 'APRESENTADORA GERADA POR IA · EXEMPLOS FICTÍCIOS', FN(600, 26), (150, 156, 164, int(255 * k)), 3, centro=True)
    return b.convert('RGB')

def dividida(q, fundo, u):
    b = lousa().convert('RGB').resize((W, H))
    colar_rgba = b.convert('RGBA'); colar(colar_rgba, copia(img(fundo), 760, 700), W * 0.78, H * 0.5, 1.0)
    b = colar_rgba.convert('RGB')
    esq = q.crop((W // 2 - 540, 0, W // 2 + 535, H)); b.paste(esq, (0, 0))
    ImageDraw.Draw(b).rectangle((1075, 0, 1079, H), fill=(20, 20, 20))
    return b

def quadros(n0=0, n1=None):
    P = json.loads((D / 'plano.json').read_text()); n1 = n1 or P['N']
    vivos = {}
    for n in range(n0, n1):
        p = next(x for x in P['planos'] if x['a'] <= n < x['b'])
        if p['molde'] == 'salto': yield Image.new('RGB', (W, H), (0, 0, 0)); continue
        if p['molde'] == 'fim': yield fim((n - p['a']) / FPS); continue
        if p['molde'] == 'apres':
            if p['id'] not in vivos: vivos[p['id']] = Apres(p['id'], n - p['a'])
            q = vivos[p['id']].ler()
            if p['id'] in DIVIDIDA: q = dividida(q, DIVIDIDA[p['id']], (n - p['a']) / FPS)
            if AVISO_IA and p['id'] == min((x['id'] for x in P['planos'] if x['molde'] == 'apres'), key=lambda i: SEQ.index(i)):
                q = q.copy(); d = ImageDraw.Draw(q, 'RGBA'); f = FN(700, 34)
                larg = d.textlength(AVISO_IA, font=f) + 3 * len(AVISO_IA)
                d.rounded_rectangle((48, H - 118, 48 + larg + 36, H - 52), 10, fill=(10, 12, 15, 235))
                espacado(d, (66, H - 106), AVISO_IA, f, (240, 242, 244, 255), 3)
                if ABERTURA:
                    for i, l in enumerate(ABERTURA.split('|')):
                        f2 = FN(800, 76 if H > W else 70); tw = d.textlength(l, font=f2); y = int(H * (0.60 if H > W else 0.62)) + i * 112
                        d.rounded_rectangle((W / 2 - tw / 2 - 28, y - 10, W / 2 + tw / 2 + 28, y + 104), 14, fill=(10, 12, 15, 210))
                        d.text((W / 2, y), l, font=f2, fill=(255, 255, 255, 255) if i == 0 else (16, 185, 129, 255), anchor='mt')
            yield q; continue
        q = moldar(p, n - p['a'])
        if MARCA:
            if 'm' not in _logo: lg = Image.open(D / 'logo.png').convert('RGBA'); lg.thumbnail((260, 80)); lg.putalpha(lg.getchannel('A').point(lambda v: int(v * 0.7))); _logo['m'] = lg
            q = q.convert('RGBA'); q.alpha_composite(_logo['m'], (W - _logo['m'].width - 50, 60)); q = q.convert('RGB')
        yield q

def prova():
    P = json.loads((D / 'plano.json').read_text()); fol = []
    for p in P['planos']:
        n = (p['a'] + p['b']) // 2
        q = next(quadros(n, n + 1)).resize((384, 216))
        ImageDraw.Draw(q).text((6, 4), f"{p['a'] / FPS:.1f} {p['molde']}", fill=(255, 255, 0))
        fol.append(q)
    cols = 6; F = Image.new('RGB', (384 * cols, 216 * ((len(fol) + cols - 1) // cols)))
    for i, q in enumerate(fol): F.paste(q, (384 * (i % cols), 216 * (i // cols)))
    F.save(D / 'prova.jpg', quality=88); print('prova.jpg', len(fol))

def faixa(i, n):
    """Faixa i de n, sem som: faixas/f<i>.mp4 (rodam em paralelo; `juntar` emenda e põe o som)."""
    N = json.loads((D / 'plano.json').read_text())['N']; a, b = N * i // n, N * (i + 1) // n
    (D / 'faixas').mkdir(exist_ok=True)
    e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', str(D / f'faixas/f{i}.mp4')], stdin=subprocess.PIPE)
    for k, q in enumerate(quadros(a, b)):
        e.stdin.write(q.tobytes())
        if k % 300 == 0: print(f'faixa {i}: {k}/{b - a}', flush=True)
    e.stdin.close()
    if e.wait(): sys.exit('ffmpeg falhou')

def juntar(n):
    N = json.loads((D / 'plano.json').read_text())['N']
    (D / 'faixas/lista.txt').write_text(''.join(f"file 'f{i}.mp4'\n" for i in range(n)))
    m4a = D / 'som/mix.m4a'   # envio ao notebook: o som já em AAC (o FLAC de 15 min pesa ≈ 150 MB na ligação lenta)
    ff('-f', 'concat', '-safe', 0, '-i', D / 'faixas/lista.txt', '-i', m4a if m4a.exists() else D / 'som/mix.flac', '-map', '0:v', '-map', '1:a',
       '-c:v', 'copy', *(['-c:a', 'copy'] if m4a.exists() else ['-c:a', 'aac', '-b:a', '192k']), '-t', N / FPS, '-movflags', '+faststart', D / SAIDA)
    q = int(subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of',
                            'csv=p=0', str(D / SAIDA)], capture_output=True, text=True).stdout)
    print('ok', SAIDA, q, 'quadros de', N); assert q == N, 'faltam quadros'

def render(n=4):
    ps = [subprocess.Popen([sys.executable, __file__, 'faixa', str(i), str(n)]) for i in range(n)]
    if any(p.wait() for p in ps): sys.exit('faixa falhou')
    juntar(n)

if __name__ == '__main__':
    c = sys.argv[1]
    if c == 'faixa': faixa(int(sys.argv[2]), int(sys.argv[3]))
    elif c == 'render': render(int(sys.argv[2]) if len(sys.argv) > 2 else 4)
    elif c == 'roteiro': (D / 'narracao.txt').write_text(ROTEIRO); print(len(ROTEIRO.split()), 'palavras')
    else: {'plano': plano, 'prova': prova}[c]()
