"""Teste no molde do Sacred Signal (Lucas, 18/12/2026 13h29: «copiar o canal inteiro… teste de 2–3 minutos»):
abertura de um episódio (título falado pelo apresentador, gancho, «I'm Nathan Cole», 1ª cena) + o fecho (tarefa, pedido de
comentário, a declaração do que é inventado e o próximo episódio). Molde: ~/.local/share/my-hub/sacred-signal/DNA.md.

Uso, de dentro da pasta do teste (o script é copiado para lá):
  python3 filme.py plano    VM: fita de som (voz + apresentador acelerado + trilha a −18 dB, −14 LUFS) e a tabela de planos
  python3 filme.py prova    folha com um quadro do meio de cada plano
  python3 filme.py render   notebook: o filme com som → sacred-teste1.mp4
Imagem: colagem de arquivo sobre papel bege ou lousa escura, corte seco, zoom lento de 1,2 %/s, rótulos curtos, sem legenda."""
import json, math, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
import bilhete, giz, prisma

D = Path(__file__).resolve().parent
W, H, FPS = 1920, 1080, 30
VEL = 1.15          # o apresentador do Kling fala ≈ 150 palavras/min; a narração, 193
PAUSA = 0.22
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
JANELA = {}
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
    med = lambda p: float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
    segs, f = [], 0
    for s in SEQ:
        if s == 'SALTO':
            dur = SALTO; ff('-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', dur, pecas / f'{s}.wav')
        elif s in APRES:
            clipe = D / f'apres/{clip(s)}.mp4'
            if not clipe.exists() and os.environ.get('RASCUNHO'):   # clipe ainda não gravado: silêncio do tamanho estimado (150 palavras/min × VEL)
                n = round((len(APRES_TEXTO[clip(s)].split()) / 2.5 / VEL + PAUSA) * FPS); ff('-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', n / FPS, pecas / f'{s}.wav')
                segs.append(dict(id=s, f0=f, f1=f + n, t0=f / FPS, tipo='apres')); f += n; continue
            fala = FALA.get(s) or fim_da_fala(str(D / f'apres/{clip(s)}-eric.mp3')) + 0.25
            total = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clipe],
                                         capture_output=True, text=True).stdout)
            dur = min(fala / VEL + PAUSA, total / VEL - 0.05)
            ff('-i', D / f'apres/{clip(s)}-eric.mp3', '-af', f'atrim=0:{fala},atempo={VEL},aresample=44100,volume={med(D / "voz/voz.mp3") - med(D / f"apres/{clip(s)}-eric.mp3"):.2f}dB', '-ac', 1, pecas / f'{s}-bruto.wav')   # o apresentador no volume da narração (ep4: vinha 2 LU abaixo)
        elif s == 'VINHETA':   # vinheta da marca (vinheta.py): quadros e som prontos, duração exata do arquivo
            dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', D / 'vinheta/vinheta.mp4'],
                                       capture_output=True, text=True).stdout)
            ff('-i', D / 'vinheta/vinheta.wav', '-af', 'volume=-6dB', '-ar', 44100, '-ac', 1, pecas / f'{s}-bruto.wav')
        else:
            a, b = sec[s]['start'], sec[s]['end']; dur = b - a + PAUSA + globals().get('RESPIRO', {}).get(s, 0)   # RESPIRO: silêncio a mais depois do parágrafo (episódio)
            ff('-ss', a, '-t', b - a, '-i', D / 'voz/voz.mp3', '-ac', 1, '-ar', 44100, pecas / f'{s}-bruto.wav')
        n = round(dur * FPS)
        if s != 'SALTO':
            ff('-i', pecas / f'{s}-bruto.wav', '-af', f'apad,atrim=0:{n / FPS}', '-ar', 44100, '-ac', 1, pecas / f'{s}.wav')
        segs.append(dict(id=s, f0=f, f1=f + n, t0=f / FPS, tipo='salto' if s == 'SALTO' else 'vinheta' if s == 'VINHETA' else 'apres' if s in APRES else 'narr'))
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
        def acha(frase, desde=0.0):   # a 1ª ocorrência a partir de `desde` (o corte do próprio plano): «Noon» já aparecia antes, em «six times at noon» (ep5)
            k = [norm(x) for x in frase.split()]
            oc = [ws[i]['t'] for i in range(len(nw) - len(k) + 1) if nw[i:i + len(k)] == k]
            if not oc: sys.exit(f'frase não achada em {g["id"]}: {frase}')
            r = next((x for x in oc if x >= desde - 0.1), oc[0])
            if r != oc[0] or r < desde - 0.1: print(f'  {g["id"]}: «{frase}» aparece {len(oc)}×; usei {r:.1f} s, a 1ª é {oc[0]:.1f} s')
            return r
        lst = PLANOS[g['id']]; cortes = [g['f0']]
        for fr, _, _ in lst[1:]: cortes.append(max(g['f0'] + 1, round((acha(fr, cortes[-1] / FPS + 0.2) - 0.06) * FPS)))
        cortes.append(g['f1'])
        for i, (fr, molde, kw) in enumerate(lst):
            kw = dict(kw); ini = cortes[i] / FPS
            if 'acende' in kw: kw['acende'] = (acha(kw['acende'][0], ini) - cortes[i] / FPS, kw['acende'][1])
            if 'apaga' in kw: kw['apaga'] = (acha(kw['apaga'][0], ini) - cortes[i] / FPS, kw['apaga'][1])
            for ch_ in ('passos', 'ang', 'tig', 'riscos', 'hora', 'parte', 'linhas', 'marca', 'rodape', 'foco_b', 'contorna', 'furos', 'escreve', 'volta', 'carimbo'):   # giz e gira: (frase, atraso, …) → segundos absolutos do filme
                if ch_ in kw: kw[ch_] = [[round(acha(x_[0], ini) + x_[1], 3), *x_[2:]] for x_ in kw[ch_]]
            if molde in ('numeros', 'grafico'): kw['itens'] = [(acha(it[0], ini) - cortes[i] / FPS, *it[1:]) for it in kw['itens']]
            planos.append(dict(id=g['id'], molde=molde, a=cortes[i], b=cortes[i + 1], frase=fr, **kw))
    # a mesma lousa (ou a mesma tigela) em vários planos: cada plano leva a soma dos passos de todos
    somas = {}
    for p in planos:
        for ch_ in ('passos', 'ang', 'tig', 'riscos', 'hora', 'parte'):
            if p.get('nome_q') and ch_ in p: somas.setdefault((p['nome_q'], ch_), []).extend(p[ch_])
    for p in planos:
        for ch_ in ('passos', 'ang', 'tig', 'riscos', 'hora', 'parte'):
            if (p.get('nome_q'), ch_) in somas: p[ch_] = sorted(somas[p['nome_q'], ch_], key=lambda x_: x_[0])
    feitos = 0
    for p in planos:   # bilhete: os furos dos planos anteriores já estão no papel
        if p['molde'] == 'bilhete': p.setdefault('feitos', feitos); feitos = max([feitos, *(n for _, n in p.get('furos', []))])
    zumb = []
    for sid, fr, atr, dur_z in globals().get('ZUMBIDO', []):
        g = next((x for x in segs if x['id'] == sid), None)
        if not g: continue
        s = sec[sid]; ws = [(norm(w['text']), g['t0'] + w['start'] - s['start']) for w in pal if s['start'] - 0.01 <= w['start'] < s['end']]; k = [norm(x) for x in fr.split()]
        zumb.append((next(ws[i][1] for i in range(len(ws)) if [w for w, _ in ws[i:i + len(k)]] == k) + atr, dur_z))
    if zumb:
        ex = '+'.join(f"between(t\\,{a:.2f}\\,{a + d:.2f})*min(1\\,(t-{a:.2f})/0.35)*min(1\\,({a + d:.2f}-t)/0.5)" for a, d in zumb)
        ff('-f', 'lavfi', '-i', f"aevalsrc=0.030*({ex})*(sin(2*PI*120*t)+0.55*sin(2*PI*240*t+1)+0.35*sin(2*PI*360*t)+0.12*sin(2*PI*600*t))*(1+0.10*sin(2*PI*1.3*t)):s=44100:d={N / FPS}", '-ac', 1, D / 'som/zumbido.wav')
        ff('-i', D / 'voz/voz-final.wav', '-i', D / 'som/zumbido.wav', '-filter_complex', '[0:a][1:a]amix=inputs=2:normalize=0:duration=first[o]', '-map', '[o]', D / 'voz/voz-zumbido.wav')
        (D / 'voz/voz-zumbido.wav').replace(D / 'voz/voz-final.wav'); print('zumbido em', [round(a, 1) for a, _ in zumb])
    efs = []   # efeitos soltos: (parágrafo, frase, atraso, arquivo, dB) — ep6: o estalo do alicate
    for sid, fr, atr, arq, db in globals().get('EFEITOS', []):
        g = next((x for x in segs if x['id'] == sid), None)
        if not g: continue
        s = sec[sid]; ws = [(norm(w['text']), g['t0'] + w['start'] - s['start']) for w in pal if s['start'] - 0.01 <= w['start'] < s['end']]; k = [norm(x) for x in fr.split()]
        efs.append((next(ws[i][1] for i in range(len(ws)) if [w for w, _ in ws[i:i + len(k)]] == k) + atr, arq, db))
    if efs:
        fc = ''.join(f'[{i + 1}:a]aresample=44100,aformat=channel_layouts=mono,volume={db}dB,adelay={round(t_ * 1000)}[e{i}];' for i, (t_, _, db) in enumerate(efs))
        ff('-i', D / 'voz/voz-final.wav', *sum((['-i', D / a_] for _, a_, _ in efs), []), '-filter_complex', fc + '[0:a]' + ''.join(f'[e{i}]' for i in range(len(efs))) + f'amix=inputs={len(efs) + 1}:normalize=0:duration=first[o]', '-map', '[o]', D / 'voz/voz-efeitos.wav')
        (D / 'voz/voz-efeitos.wav').replace(D / 'voz/voz-final.wav'); print('efeitos em', [round(x[0], 1) for x in efs])
    # trilha: take c + a + c emendados (3 s de cruzamento), 18 dB abaixo da voz; mestre a −14 LUFS
    som = D / 'som'
    pecas_m, tot = [], 0.0   # alterna as faixas da pasta som/ (trilha-*.flac) até cobrir o filme, 3 s de cruzamento
    limpa = som / 'limpa'; limpa.mkdir(exist_ok=True); fx = []   # o fim gravado de cada faixa morre em até 12 s: sem aparar, o filme fica sem música a cada emenda
    for x in sorted(som.glob('trilha-*.flac')):
        fx.append(limpa / x.name); ff('-i', x, '-af', 'areverse,silenceremove=start_periods=1:start_threshold=-36dB:start_duration=0.5:detection=rms,areverse,silenceremove=start_periods=1:start_threshold=-50dB', fx[-1])
    while tot < N / FPS + 5:
        f_ = fx[len(pecas_m) % len(fx)]; pecas_m.append(f_)
        tot += float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f_], capture_output=True, text=True).stdout) - 3
    ins = sum((['-i', x] for x in pecas_m), [])
    fc = ''.join(f'[{"x%d" % (i - 1) if i > 1 else "0:a"}][{i}:a]acrossfade=d=3[x{i}];' for i in range(1, len(pecas_m)))
    ff(*ins, '-filter_complex', fc + f'[x{len(pecas_m) - 1}]aresample=44100[m]', '-map', '[m]', '-ac', 2, som / 'trilha-longa.wav')
    def lufs(p):
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
    gv, gm = lufs(D / 'voz/voz-final.wav'), lufs(som / 'trilha-longa.wav')
    ganho_m = (gv - 18) - gm
    cala = []
    for sid, fr, atr, dur_c in globals().get('SILENCIO', []):   # a trilha some por inteiro num trecho (ep6: a queda da mala)
        g = next((x for x in segs if x['id'] == sid), None)
        if not g: continue
        s = sec[sid]; ws = [(norm(w['text']), g['t0'] + w['start'] - s['start']) for w in pal if s['start'] - 0.01 <= w['start'] < s['end']]; k = [norm(x) for x in fr.split()]
        a_ = next(ws[i][1] for i in range(len(ws)) if [w for w, _ in ws[i:i + len(k)]] == k) + atr; cala.append((a_, a_ + dur_c))
    vol_m = f'{10 ** (ganho_m / 20):.5f}' + ''.join(f'*(1-min(1,max(0,(t-{a_:.2f})/0.9))*min(1,max(0,({b_:.2f}-t)/2.5)))' for a_, b_ in cala)
    if cala: print('trilha calada em', [(round(a_, 1), round(b_, 1)) for a_, b_ in cala])
    T = N / FPS
    ff('-i', D / 'voz/voz-final.wav', '-i', som / 'trilha-longa.wav', '-filter_complex',
       f'[0:a]aformat=channel_layouts=stereo[v];[1:a]atrim=0:{T},volume=\'{vol_m}\':eval=frame,afade=t=in:d=1.5,afade=t=out:st={T - 2.5}:d=2.5[m];'
       f'[v][m]amix=inputs=2:normalize=0:duration=first[o]', '-map', '[o]', som / 'mix-bruto.wav')
    g = -14 - lufs(som / 'mix-bruto.wav')
    ff('-i', som / 'mix-bruto.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.84:level=false', '-ar', 48000, som / 'mix.flac')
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
        if not (D / p).exists() and os.environ.get('RASCUNHO'):   # decupagem antes das imagens: cartão cinza com o nome
            im = Image.new('RGB', (1536, 1024), (96, 92, 86)); ImageDraw.Draw(im).text((768, 512), Path(p).stem, font=FN(700, 110), fill=(20, 20, 20), anchor='mm')
        else: im = Image.open(D / p).convert('RGB')
        im.thumbnail((2400, 2400))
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
    if 'papel' not in _fundo: _fundo['papel'] = vinheta(ruido((234, 228, 214), 0.10), 0.18)
    return _fundo['papel'].copy()
def lousa():
    if 'lousa' not in _fundo: _fundo['lousa'] = vinheta(ruido((44, 44, 46), 0.35), 0.5)
    return _fundo['lousa'].copy()

def copia(im, mw, mh, borda=16, cor=(245, 241, 232)):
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
            i0 = img(p['img'], p.get('pb', False)); r0 = p.get('rec', (0, 0, 1, 1)); i0 = i0.crop([int(v * i0.size[j % 2]) for j, v in enumerate(r0)])   # rec: recorte (x0, y0, x1, y1) em frações da foto
            cache['b'] = vinheta(ImageOps.fit(i0, (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))), 0.35)   # cy: onde cortar a altura (0 = topo)
        sentido = (p['a'] // 7) % 2
        base = cache['b']
        if p.get('acende') and u >= p['acende'][0]:   # a mesma foto com a luz acesa: pisca 3 vezes como lâmpada velha, firma e continua tremendo de leve
            if 'b2' not in cache: cache['b2'] = vinheta(ImageOps.fit(img(p['acende'][1]), (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))), 0.35)
            v = u - p['acende'][0]; k = [0.55, 0.1, 0.75, 0.25, 0.9][int(v / 0.08)] if v < 0.4 else 0.94 + 0.06 * math.sin(v * 23) * math.sin(v * 7.3)
            base = Image.blend(cache['b'], cache['b2'], k)
        if p.get('apaga') and u >= p['apaga'][0]:   # queda de tensão: a mesma cozinha afunda para o marrom, tremendo (o apagão do ep5)
            if 'b2' not in cache: cache['b2'] = vinheta(ImageOps.fit(img(p['apaga'][1]), (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))), 0.35)
            v = u - p['apaga'][0]; k = min(1, v / p.get('apaga_d', 1.1)); base = Image.blend(cache['b'], cache['b2'], max(0, min(1, k + 0.10 * math.sin(v * 26) * (1 - k))))
        z_ = p.get('z', 1.0); zf = min(1.08, 1 + 0.012 * dur); q = camera(base, u, dur, *((z_, z_ * zf) if sentido == 0 else (z_ * zf, z_)), dx=0.02)   # z: a mesma foto mais de perto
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
            espacado(d, (W / 2, H - 112), p['nome'], FN(600, 34), (52, 40, 30, int(255 * al)), 9, centro=True)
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
    if m == 'rotulo':
        if 'b' not in cache:
            b = Image.new('RGB', (BW, BH), (24, 23, 22))
            foto = ImageOps.fit(img(p['img'], p.get('pb', False)), (int(BW * 0.60), BH), Image.LANCZOS)
            msk = Image.linear_gradient('L').rotate(90, expand=True).resize((int(BW * 0.22), BH))   # 0 à esquerda → 255 à direita
            if msk.getpixel((0, 0)) > 128: msk = msk.transpose(Image.FLIP_LEFT_RIGHT)
            full = Image.new('L', foto.size, 255); full.paste(msk, (0, 0))
            b.paste(foto, (BW - foto.width, 0), full); cache['b'] = vinheta(b, 0.3)
        q = camera(cache['b'], u, dur)
        al = max(0, min(1, (u - 0.15) / 0.4))
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        larg = espacado(d, (110, 440), p['lugar'], FN(500, 27), (232, 226, 214, int(255 * al)), 5)
        d.rectangle((110, 492, 110 + min(larg, 330) * al, 495), fill=(214, 112, 46, int(255 * al)))
        it = italico(p['ano'], FS(400, 62), (238, 232, 220, int(255 * al)))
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
        espacado(d, (W / 2, H / 2 - 40), p['texto'], FN(600, 76), (226, 102, 40, al), 18, centro=True)
        return q
    if m == 'numeros':
        if 'b' not in cache:
            b = papel().convert('RGBA'); colar(b, copia(img(p['img']), int(BW * 0.42), int(BH * 0.62)), BW * 0.72, BH * 0.5, 1.2)
            cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.02)
        lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for i, (t, num, txt) in enumerate(p['itens']):
            k = max(0, min(1, (u - t + 0.1) / 0.25)); kn = 1 if p.get('ja') else k   # ja: os números esperam na tela, só o texto entra na fala
            if kn <= 0: continue
            y, x = 330 + i * 150, 150 - 40 * (1 - kn)
            d.rounded_rectangle((x, y, x + 96, y + 70), 6, fill=(190, 44, 40, int(255 * kn)))
            d.text((x + 48, y + 36), num, font=FN(700, 40), fill=(255, 255, 255, int(255 * kn)), anchor='mm')
            if k <= 0: continue
            espacado(d, (x + 128, y + 14), txt, FN(600, 44), (44, 34, 26, int(255 * k)), 6)
        return Image.alpha_composite(q.convert('RGBA'), lay).convert('RGB')
    if m == 'lista':   # o papel dos três alarmes sobre a foto escurecida (ep5): volta a cada hora revelada, com uma caixinha a mais
        if 'b' not in cache:
            b = ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))); cache['b'] = vinheta(Image.blend(b, Image.new('RGB', b.size, (10, 8, 6)), 0.42), 0.35)
        q = camera(cache['b'], u, dur).convert('RGBA'); T = p['a'] / FPS + u; ja = p.get('feitas', 0); ln = p.get('linhas'); mc = p.get('marca'); rd = p.get('rodape')
        L_ = [(T - x[0]) / 0.25 for x in ln] if ln else [1, 1, 1]
        c = cartao_lista(L_, [1 if i < ja else (T - mc[0][0]) / 0.9 if mc and i == ja else 0 for i in range(3)], (T - rd[0][0]) / 0.25 if rd else 1); c = c.resize((960, 840), Image.LANCZOS)
        k = 1 - (1 - min(1, u / 0.35)) ** 3 if p.get('entra') else 1; colar(q, c, W * p.get('cx', 0.5), H * 0.5 + 60 * (1 - k), -1.2, alfa=k); return q.convert('RGB')
    if m == 'mapa':        # mapa antigo: aproxima do estado até o lugar, o alfinete cai e o nome aparece (recurso novo do ep3)
        if 'b' not in cache:
            im = Image.open(D / p['img']).convert('RGB'); px, py = p['ponto']; k = max(W / im.width, H / im.height) * p.get('z1', 2.6)
            cache['g'] = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); cache['p'] = (px * im.width * k, py * im.height * k)
        g, (gx, gy) = cache['g'], cache['p']; z0 = min(g.width / W, g.height / H) * 0.995
        e = min(1, u / min(p.get('chega', 2.6), dur)); e = e * e * (3 - 2 * e); z = z0 * (1 / z0) ** e * (1 - 0.006 * u / 3)   # escala geométrica: a aproximação é constante
        z = max(z, 0.9); w, h = W * z, H * z; cx = g.width / 2 + (gx - g.width / 2) * e ** 0.6; cy = g.height / 2 + (gy - g.height / 2) * e ** 0.6
        x0, y0 = min(max(cx - w * p.get('eixo', 0.5), 0), g.width - w), min(max(cy - h * 0.56, 0), g.height - h)
        q = g.resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + w, y0 + h)).convert('RGBA')
        q = Image.blend(q, ImageOps.colorize(ImageOps.grayscale(q), (40, 28, 16), (238, 224, 192)).convert('RGBA'), 0.55)
        if 'v' not in cache: cache['v'] = vinheta(Image.new('RGB', (W, H), (255, 255, 255)), 0.62)
        q = ImageChops.multiply(q.convert('RGB'), cache['v']).convert('RGBA')
        X, Y = (gx - x0) / z, (gy - y0) / z; t0 = p.get('cai', 1.5); k = max(0, min(1, (u - t0) / 0.28))
        if k > 0:
            lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
            alt = 520 * (1 - k * k); salto = 14 * max(0, 1 - abs((u - t0 - 0.36) / 0.08)) if u > t0 + 0.28 else 0; yb = Y - alt - salto
            som_ = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(som_).ellipse((X - 4 + alt * 0.3, Y - 6, X + 54 + alt * 0.3, Y + 12), fill=(0, 0, 0, int(150 * k)))
            q = Image.alpha_composite(q, som_.filter(ImageFilter.GaussianBlur(6)))
            if k == 1: r = 15 + 5 * max(0, 1 - (u - t0 - 0.28) / 0.5); d.ellipse((X - r, Y - r, X + r, Y + r), outline=(184, 30, 26, 255), width=5)   # anel no ponto exato: a bola do alfinete fica acima dele e lia outro lugar (ep4)
            d.line((X, yb, X + 10, yb - 50), fill=(58, 48, 42, 255), width=7)
            d.ellipse((X + 12 - 27, yb - 70 - 27, X + 12 + 27, yb - 70 + 27), fill=(184, 30, 26, 255)); d.ellipse((X + 1, yb - 87, X + 13, yb - 75), fill=(248, 150, 140, 230))
            al = max(0, min(1, (u - t0 - 0.45) / 0.3))
            if al > 0:
                f_ = FN(700, 46); larg = sum(d.textlength(ch, font=f_) + 9 for ch in p['lugar']) - 9; fa = FS(400, 40)
                bx, by = X + 70, Y - 120; bw = max(larg, fa.getlength(p['ano'])) + 64
                if bx + bw > W - 60: bx = X - 60 - bw
                d.rectangle((bx, by, bx + bw, by + 138), fill=(244, 236, 216, int(245 * al)), outline=(120, 92, 60, int(255 * al)), width=2)
                espacado(d, (bx + 32, by + 22), p['lugar'], f_, (52, 36, 22, int(255 * al)), 9); d.text((bx + 32, by + 80), p['ano'], font=fa, fill=(176, 72, 30, int(255 * al)))
            q = Image.alpha_composite(q, lay)
        return q.convert('RGB')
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
            cache['b'] = Image.blend(ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))), Image.new('RGB', (BW, BH), 0), p.get('esc', 0.6))
        q = camera(cache['b'], u, dur, 1.0, 1.04); d = ImageDraw.Draw(q, 'RGBA'); f = FN(800, 62)
        larg = sum(d.textlength(ch, font=f) + 10 for ch in p['texto']) - 10; k = min(1, u / 0.22)
        x1 = W / 2 - larg / 2 - 40; x2 = x1 + (larg + 80) * k
        y0 = H * p.get('fy', 0.5)   # fy: desce a faixa quando o assunto da frase está no meio do quadro
        d.rectangle((x1, y0 - 56, x2, y0 + 56), fill=(176, 34, 28, 240))
        if k >= 1: espacado(d, (W / 2, y0 - 38), p['texto'], f, (255, 250, 244), 10, centro=True)
        return q
    if m == 'capitulo':    # cartão de capítulo: a frase enorme e apagada ao fundo, o título no meio
        if 'b' not in cache:
            b = lousa().convert('RGBA'); lay = Image.new('RGBA', (BW, BH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); f = FS(700, 230)
            for i, y in enumerate((60, 380, 700)): d.text((-200 - i * 260, y), (p['texto'].upper() + '   ') * 3, font=f, fill=(255, 255, 255, 22))
            b.alpha_composite(lay); cache['b'] = b.convert('RGB')
        q = camera(cache['b'], u, dur, 1.0, 1.03); d = ImageDraw.Draw(q, 'RGBA'); al = int(255 * min(1, u / 0.3))
        d.text((W / 2, H / 2), p['texto'], font=FS(500, 84), fill=(240, 234, 222, al), anchor='mm')
        return q
    if m == 'giz':         # desenho a giz na lousa, no tempo da fala (recurso novo do ep4); foco = (x, y, zoom inicial, zoom final)
        q = giz.desenho(p['passos'], p['a'] / FPS + u); fx, fy, z0, z1 = p.get('foco', (0.5, 0.5, 1.0, 1.05)); z = z0 + (z1 - z0) * u / max(dur, 1e-3)
        w, h = W / z, H / z; x0, y0 = min(max(fx * W - w / 2, 0), W - w), min(max(fy * H - h / 2, 0), H - h)
        return q.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + w, y0 + h))
    if m == 'gira':        # a chave sobre a rolha, vista de cima, girando de verdade: ang/tig = [(t, graus)] da chave e da tigela
        if 'b' not in cache:
            im = img(p['img']); k = p.get('zoom', 1.0) * max(BW / im.width, BH / im.height); cx, cy, r = p['centro']; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            X, Y = cx * im.width, cy * im.height; x0, y0 = int(min(max(X - BW / 2, 0), im.width - BW)), int(min(max(Y - BH / 2, 0), im.height - BH)); cache['b'] = im; cache['o'] = (x0, y0); cache['c'] = (X, Y, r * im.width)
            sp = Image.open(D / p['sprite']).convert('RGBA'); L = cache['c'][2] * p.get('tam', 1.25); sp = sp.resize((round(L), round(L * sp.height / sp.width)), Image.LANCZOS); lado = int(math.hypot(*sp.size)) + 40
            c = Image.new('RGBA', (lado, lado), (0, 0, 0, 0)); c.alpha_composite(sp, ((lado - sp.width) // 2, (lado - sp.height) // 2)); cache['s'] = c
        t = p['a'] / FPS + u
        def valor(ks):
            if t <= ks[0][0]: return ks[0][1]
            for (t0, a0), (t1, a1) in zip(ks, ks[1:]):
                if t < t1: e = (t - t0) / max(t1 - t0, 1e-3); return a0 + (a1 - a0) * e * e * (3 - 2 * e)
            return ks[-1][1]
        X, Y, R = cache['c']; b = cache['b'].copy(); at = valor(p['tig']) if p.get('tig') else 0.0
        if at:   # só a tigela gira: recorte redondo na borda
            q_ = (int(X - R), int(Y - R), int(X + R), int(Y + R)); d_ = b.crop(q_); g_ = d_.rotate(at, Image.BICUBIC); mk = Image.new('L', d_.size, 0); ImageDraw.Draw(mk).ellipse((3, 3, d_.width - 3, d_.height - 3), fill=255); b.paste(g_, q_[:2], mk.filter(ImageFilter.GaussianBlur(2)))
        x0, y0 = cache['o']; b = b.crop((x0, y0, x0 + BW, y0 + BH)); X -= x0; Y -= y0
        a = valor(p['ang']) + 1.3 * math.sin(t * 1.9) + 0.6 * math.sin(t * 3.7 + 1); s_ = cache['s'].rotate(a, Image.BICUBIC)
        X += R * 0.03 * math.sin(t * 0.8); Y += R * 0.025 * math.cos(t * 0.63); b = b.convert('RGBA')
        so = Image.new('RGBA', s_.size, (0, 0, 0, 0)); so.putalpha(s_.getchannel('A').filter(ImageFilter.GaussianBlur(R * 0.03)).point(lambda v: int(v * p.get('sombra_f', 0.42))))
        b.alpha_composite(so, (int(X - s_.width / 2 + R * 0.05), int(Y - s_.height / 2 + R * 0.08))); b.alpha_composite(s_, (int(X - s_.width / 2), int(Y - s_.height / 2)))
        return camera(vinheta(b.convert('RGB'), 0.4), u, dur, 1.0, p.get('z1', 1.05))
    if m == 'circula':     # página de época: a câmera desce até a frase e um lápis vermelho a circula na palavra (recurso novo do ep5)
        if 'b' not in cache: cache['b'] = Image.blend(Image.open(D / p['img']).convert('RGB'), ImageOps.colorize(ImageOps.grayscale(Image.open(D / p['img'])), (34, 24, 16), (240, 228, 202)), 0.6)
        im = cache['b']; (ax, ay, aw), (bx, by, bw) = p['de'], p['para']; e = min(1, u / min(p.get('chega', 1.4), dur)); e = e * e * (3 - 2 * e); w = aw * (bw / aw) ** e * (1 - 0.010 * u); cx, cy = ax + (bx - ax) * e, ay + (by - ay) * e; h = w * H / W
        x0, y0 = min(max(cx - w / 2, 0), im.width - w), min(max(cy - h / 2, 0), im.height - h); q = im.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + w, y0 + h)); k_ = W / w
        if 'v' not in cache: cache['v'] = vinheta(Image.new('RGB', (W, H), (255, 255, 255)), 0.55)
        q = ImageChops.multiply(q, cache['v'])
        for j, (t0, (rx0, ry0, rx1, ry1)) in enumerate(p['riscos']):   # elipse de mão: 1,15 volta, a segunda passada por fora da primeira
            f = min(1, (p['a'] / FPS + u - t0) / 0.55)
            if f <= 0: continue
            mx, my, sx, sy = (rx0 + rx1) / 2, (ry0 + ry1) / 2, (rx1 - rx0) * 0.57, (ry1 - ry0) * 0.70; pts = []
            for i in range(int(112 * f) + 1):
                b = math.radians(-150 + i * 3.7); s_ = 1 + 0.05 * i / 112 + 0.012 * math.sin(i * 0.31 + j); g_ = lambda v: math.copysign(abs(v) ** 0.62, v); pts.append(((mx + sx * s_ * g_(math.cos(b)) - x0) * k_, (my + sy * s_ * g_(math.sin(b)) + sx * 0.015 * math.sin(b * 0.5) - y0) * k_))   # cantos cheios: passa entre as linhas do texto sem riscá-las
            mk = Image.new('L', (W, H), 0); ImageDraw.Draw(mk).line(pts, fill=255, width=max(6, int(9 * (k_ / 1.5) ** 0.5)), joint='curve'); mk = ImageChops.multiply(mk.filter(ImageFilter.GaussianBlur(0.9)), giz.grao().point(lambda v: min(255, 150 + v // 2)))
            q = Image.composite(ImageChops.multiply(q, Image.new('RGB', (W, H), (214, 40, 42))), q, mk)
        return q
    if m == 'relogio':     # o relógio da cozinha com ponteiros desenhados: hora certa, tremor de quem quer andar e a partida na palavra
        S = 2; (cx, cy, r) = p['centro']; t = p['a'] / FPS + u
        if 'b' not in cache:
            im = img(p['img']); k = max(BW / im.width, BH / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); y0 = int(min(max(cy * im.height - BH / 2, 0), im.height - BH)); cache['b'] = im.crop((0, y0, BW, y0 + BH)); cache['c'] = (cx * im.width, cy * im.height - y0, r * im.width)
        X, Y, R = cache['c']; hs = p['hora']; v = hs[0][1]
        for (t0, a0), (t1, a1) in zip(hs, hs[1:]):
            if t >= t0: f = min(1, (t - t0) / max(t1 - t0, 1e-3)); v = a0 + (a1 - a0) * f * f * (3 - 2 * f)
        if t >= hs[-1][0]: v = hs[-1][1]
        tp = p['parte'][0][0] if p.get('parte') else None; anda = max(0, t - tp) if tp is not None else 0
        if anda or p.get('morto'): j1 = j2 = 0
        else: j1, j2 = 1.5 * math.sin(t * 29) + 0.9 * math.sin(t * 43 + 1), 0.22 * math.sin(t * 29) + 0.15 * math.sin(t * 43)   # treme no lugar
        seg_ = p.get('seg', 0) + (6 * (anda - 0.5 * min(anda, 1)) if anda else j1); v += anda / 3600 + p.get('corre', 0) * max(0, anda - 0.2) ** 2 / 60; mi, ho = 360 * (v % 1) + j2, 30 * (v % 12)
        lado = int(R * 1.1); lay = Image.new('RGBA', (2 * lado * S, 2 * lado * S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); O = lado * S; escuro = p.get('tinta', (26, 25, 25))
        def pont(graus, comp, lb, lp, cauda, cor):
            a_ = math.radians(graus - 90); c_, s_ = math.cos(a_), math.sin(a_); P_ = lambda l, w_: (O + (l * c_ - w_ * s_) * R * S, O + (l * s_ + w_ * c_) * R * S)
            d.polygon([P_(-cauda, -lb), P_(comp * 0.96, -lp), P_(comp, 0), P_(comp * 0.96, lp), P_(-cauda, lb)], fill=(*cor, 255))
        pont(ho, 0.56, 0.030, 0.020, 0.13, escuro); pont(mi, 0.86, 0.024, 0.013, 0.15, escuro); pont(seg_, 0.88, 0.007, 0.005, 0.22, p.get('verm', (70, 68, 66))); d.ellipse((O - 0.045 * R * S, O - 0.045 * R * S, O + 0.045 * R * S, O + 0.045 * R * S), fill=(*escuro, 255))
        lay = lay.resize((2 * lado, 2 * lado), Image.LANCZOS); b = cache['b'].convert('RGBA'); so = Image.new('RGBA', lay.size, (0, 0, 0, 0)); so.putalpha(lay.getchannel('A').filter(ImageFilter.GaussianBlur(R * 0.016)).point(lambda q_: int(q_ * 0.42)))
        b.alpha_composite(so, (int(X - lado + R * 0.022), int(Y - lado + R * 0.036))); b.alpha_composite(lay.filter(ImageFilter.GaussianBlur(0.7)), (int(X - lado), int(Y - lado)))
        z0, z1 = p.get('zoom', (1.0, 1.06)); z = z0 + (z1 - z0) * u / max(dur, 1e-3); w, h = BW / z, BH / z; x0, y0 = min(max(X - w / 2, 0), BW - w), min(max(Y - h / 2, 0), BH - h)
        return vinheta(b.convert('RGB').resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + w, y0 + h)), 0.35)
    if m == 'prisma': q = prisma.quadro(p['passos'], p['a'] / FPS + u, img(p['img'])); fx, fy, z0, z1 = p.get('foco', (0.5, 0.5, 1.0, 1.04)); z = z0 + (z1 - z0) * u / max(dur, 1e-3); w, h = W / z, H / z; x0, y0 = min(max(fx * W - w / 2, 0), W - w), min(max(fy * H - h / 2, 0), H - h); return q.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + w, y0 + h))
    if m == 'bilhete':     # o bilhete da cadela, com um furo por sinal (recurso novo do ep6): bilhete.py
        if 'b' not in cache:
            b = ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS, centering=(0.5, p.get('cy', 0.5))); cache['b'] = vinheta(Image.blend(b, Image.new('RGB', b.size, (10, 9, 9)), 0.55).filter(ImageFilter.GaussianBlur(5)), 0.4)
        return bilhete.quadro({**p, 'foco': p.get('foco_b')}, p['a'] / FPS + u, u, camera(cache['b'], u, dur))
    if m == 'dois':        # os dois bilhetes, o da ida e o da volta
        if 'b' not in cache: cache['b'] = vinheta(Image.blend(ImageOps.fit(img(p['img']), (BW, BH), Image.LANCZOS), Image.new('RGB', (BW, BH), (10, 9, 9)), 0.55).filter(ImageFilter.GaussianBlur(5)), 0.4)
        return bilhete.dois(p, p['a'] / FPS + u, u, camera(cache['b'], u, dur))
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
    raise SystemExit(m)

class Apres:
    """Quadros do apresentador: o clipe do Kling acelerado VEL×, recortado de 3:2 para 16:9."""
    def __init__(s, sid, n0=0, arq=None, vf=None):   # arq/vf: outro clipe já no tempo e no quadro do filme (a vinheta)
        s.sid = sid; s.ult = None
        vf = vf or f'setpts=PTS/{VEL},fps={FPS},crop=1764:992:0:56,scale={W}:{H}:flags=lanczos'
        s.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(arq or D / f'apres/{clip(sid)}.mp4'), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                               stdout=subprocess.PIPE)
        for _ in range(n0): s.ler()
    def ler(s):
        b = s.p.stdout.read(W * H * 3)
        if len(b) == W * H * 3: s.ult = Image.frombytes('RGB', (W, H), b)
        return s.ult

HORAS_L = (('9 AM', 'Lord, fill me'), ('NOON', 'Lord, show me'), ('3 PM', 'Lord, lift me'))
def cartao_lista(linhas, marcas, rod=0.0):
    """O papel dos três alarmes: caixinha, hora e as três palavras em branco, que o lápis preenche quando cada hora é revelada.
    linhas/marcas: 3 valores 0..1 (linha aparecida; caixinha marcada e palavras escritas); rod: 0..1 do carimbo «FOR 9 DAYS»."""
    cw, ch = 800, 700; c = Image.new('RGBA', (cw, ch), (244, 239, 226, 255)); d = ImageDraw.Draw(c); tinta, verm = (46, 38, 30), (176, 34, 30)
    espacado(d, (cw / 2, 52), '3 ALARMS', FN(800, 54), tinta, 10, centro=True); d.line((60, 138, cw - 60, 138), fill=(196, 180, 150), width=3)
    kal = ImageFont.truetype(str(D / 'fontes/Kalam-Bold.ttf'), 60)
    for i, (h, w_) in enumerate(HORAS_L):
        k = max(0, min(1, linhas[i])); y = 178 + i * 132
        if k <= 0: continue
        lay = Image.new('RGBA', (cw, 132), (0, 0, 0, 0)); e = ImageDraw.Draw(lay)
        e.rounded_rectangle((60, 34, 120, 94), 8, outline=tinta + (255,), width=5); e.text((152, 64), h, font=FN(700, 56), fill=tinta + (255,), anchor='lm')
        x0, x1 = 372, cw - 56; e.line((x0, 98, x1, 98), fill=(150, 134, 108, 255), width=3)
        m = max(0, min(1, marcas[i]))
        if m > 0:
            a = min(1, m / 0.35); pts = [(72, 62), (88, 84), (128, 22)]; e.line((pts[0], (pts[0][0] + (pts[1][0] - pts[0][0]) * min(1, a * 2.2), pts[0][1] + (pts[1][1] - pts[0][1]) * min(1, a * 2.2))), fill=verm + (255,), width=10)
            if a > 0.45: z = (a - 0.45) / 0.55; e.line((pts[1], (pts[1][0] + (pts[2][0] - pts[1][0]) * z, pts[1][1] + (pts[2][1] - pts[1][1]) * z)), fill=verm + (255,), width=10)
            tx_ = Image.new('RGBA', lay.size, (0, 0, 0, 0)); ImageDraw.Draw(tx_).text((x0 + 4, 60), w_, font=kal, fill=verm + (255,), anchor='lm'); r = x0 + (x1 + 20 - x0) * max(0, (m - 0.25) / 0.75)
            lay.alpha_composite(tx_.crop((0, 0, int(r), lay.height)))
        if k < 1: lay.putalpha(lay.getchannel('A').point(lambda v: int(v * k)))
        c.alpha_composite(lay, (0, y))
    if rod > 0:
        r_ = max(0, min(1, rod)); f = FN(800, 46); lb = Image.new('RGBA', (440, 92), (0, 0, 0, 0)); q_ = ImageDraw.Draw(lb); q_.rounded_rectangle((0, 0, 439, 91), 8, fill=(190, 32, 28, 255)); espacado(q_, (220, 18), 'FOR 9 DAYS', f, (255, 255, 255, 255), 5, centro=True)
        z = 1.35 - 0.35 * (1 - (1 - r_) ** 3); lb = lb.resize((int(440 * z), int(92 * z)), Image.LANCZOS)
        if r_ < 1: lb.putalpha(lb.getchannel('A').point(lambda v: int(v * r_)))
        c.alpha_composite(lb, ((cw - lb.width) // 2, 628 - lb.height // 2))
    return c

def horas_ao_lado(q, itens, u):
    """As três horas acesas ao lado dele, uma por número falado (ep5, abertura): mostradores apagados que acendem na palavra."""
    b = q.convert('RGBA'); R_, cx = 100, 156; ent = max(0, min(1, u / 0.35))
    for i, (t_, num) in enumerate(itens):
        cy = 222 + i * 292; k = max(0, min(1, (u - t_) / 0.22)); br = k * (1 + 0.55 * max(0, 1 - (u - t_) / 0.7)) if u >= t_ else 0
        if k > 0:
            g = Image.new('L', (620, 620), 0); ImageDraw.Draw(g).ellipse((160, 160, 460, 460), fill=int(min(255, 150 * br))); g = g.filter(ImageFilter.GaussianBlur(52))
            x0, y0 = cx - 310, cy - 310; g = g.crop((max(0, -x0), max(0, -y0), 620, 620)); b.paste((255, 196, 84, 255), (max(0, x0), max(0, y0)), g)
        S_ = 3; m = Image.new('RGBA', ((2 * R_ + 12) * S_,) * 2, (0, 0, 0, 0)); d = ImageDraw.Draw(m); o = (R_ + 6) * S_; mix = lambda a, z: tuple(int(a[j] + (z[j] - a[j]) * k) for j in range(3))
        d.ellipse((o - R_ * S_, o - R_ * S_, o + R_ * S_, o + R_ * S_), fill=mix((22, 19, 17), (62, 40, 12)) + (225,), outline=mix((120, 110, 96), (255, 214, 120)) + (255,), width=6 * S_)
        for h in range(12):
            a = math.radians(h * 30); d.line((o + (R_ - 11) * S_ * math.sin(a), o - (R_ - 11) * S_ * math.cos(a), o + (R_ - 23) * S_ * math.sin(a), o - (R_ - 23) * S_ * math.cos(a)), fill=mix((120, 110, 96), (255, 214, 120)) + (255,), width=4 * S_)
        d.text((o, o + 2 * S_), num, font=FN(800, 112 * S_), fill=mix((128, 118, 104), (255, 240, 200)) + (255,), anchor='mm')
        m = m.resize((2 * R_ + 12,) * 2, Image.LANCZOS)
        if ent < 1: m.putalpha(m.getchannel('A').point(lambda v: int(v * ent)))
        b.alpha_composite(m, (cx - R_ - 6, cy - R_ - 6))
    return b.convert('RGB')

def foto_ao_lado(q, arq, u, t_):
    """A promessa do título em imagem ao lado dele (ep6): uma foto impressa que entra pela esquerda na palavra e fica."""
    if u < t_: return q
    if ('lado', arq) not in _fundo: _fundo['lado', arq] = copia(ImageOps.fit(img(arq), (1040, 1240), Image.LANCZOS, centering=(0.70, 0.4)).resize((520, 620), Image.LANCZOS), 520 + 28, 620 + 28, borda=14)
    k = 1 - (1 - min(1, (u - t_) / 0.45)) ** 3; b = q.convert('RGBA'); c = _fundo['lado', arq]; z = 1 + 0.012 * (u - t_); c = c.resize((int(c.width * z), int(c.height * z)), Image.BICUBIC)
    colar(b, c, 330 - 700 * (1 - k), 420, 2.2 + 5 * (1 - k)); return b.convert('RGB')

def dividida(q, fundo, u):
    b = lousa().convert('RGB').resize((W, H)); colar_rgba = b.convert('RGBA')
    if isinstance(fundo, tuple):   # ('lista', quantas já marcadas, segundo do clipe em que marca a próxima)
        _, ja, t_ = fundo; colar(colar_rgba, cartao_lista([1, 1, 1], [1 if i < ja else (u - t_ / VEL) / 0.9 if i == ja else 0 for i in range(3)], 1), W * 0.78, H * 0.5, 1.0)
    else: colar(colar_rgba, copia(img(fundo), 760, 700), W * 0.78, H * 0.5, 1.0)
    b = colar_rgba.convert('RGB')
    esq = q.crop((W // 2 - 540, 0, W // 2 + 535, H)); b.paste(esq, (0, 0))
    ImageDraw.Draw(b).rectangle((1075, 0, 1079, H), fill=(20, 20, 20))
    return b

def janelinha(q, fundo, u, dur, cache={}):
    """Ele numa janela pequena no canto, sobre uma pintura em tela cheia com zoom lento (DNA §6, enquadramento c)."""
    if fundo not in cache: cache[fundo] = vinheta(ImageOps.fit(img(fundo), (BW, BH), Image.LANCZOS), 0.35)
    b = camera(cache[fundo], u, dur).convert('RGBA'); j = q.crop((W // 2 - 620, 0, W // 2 + 620, 930)).resize((620, 465), Image.LANCZOS)
    colar(b, copia(j, 620 + 20, 465 + 20, borda=10), W - 390, H - 300, 0)
    return b.convert('RGB')

def tremer(q, u, forca=26, dura=1.3):
    k = max(0, 1 - u / dura) ** 1.6 * forca
    if k < 0.6: return q
    dx, dy = k * math.sin(u * 61), k * 0.7 * math.sin(u * 47 + 1); z = 1 + 2.4 * k / W * 2; w, h = W / z, H / z; x0, y0 = min(max((W - w) / 2 + dx, 0), W - w), min(max((H - h) / 2 + dy, 0), H - h)
    return q.resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + w, y0 + h))

def quadros(n0=0, n1=None):
    P = json.loads((D / 'plano.json').read_text()); n1 = n1 or P['N']
    vivos = {}
    for n in range(n0, n1):
        p = next(x for x in P['planos'] if x['a'] <= n < x['b'])
        if p['molde'] == 'salto': yield Image.new('RGB', (W, H), (0, 0, 0)); continue
        if p['molde'] == 'vinheta':
            if 'VINHETA' not in vivos: vivos['VINHETA'] = Apres(None, n - p['a'], D / 'vinheta/vinheta.mp4', f'scale={W}:{H}')
            yield vivos['VINHETA'].ler(); continue
        if p['molde'] == 'apres':
            if p['id'] not in vivos: vivos[p['id']] = Apres(p['id'], n - p['a'])
            q = vivos[p['id']].ler() or ImageOps.fit(img('img/apresentador-edit.png'), (W, H))
            if p['id'] in globals().get('HORAS_LADO', {}): q = horas_ao_lado(q, [(t_ / VEL, x_) for t_, x_ in HORAS_LADO[p['id']]], (n - p['a']) / FPS)
            if p['id'] in globals().get('FOTO_LADO', {}): q = foto_ao_lado(q, FOTO_LADO[p['id']][1], (n - p['a']) / FPS, FOTO_LADO[p['id']][0] / VEL)
            c = globals().get('CORTA', {}).get(p['id']); r = (n - p['a']) / FPS * VEL   # imagem em tela cheia sobre a fala: (início, fim, arquivo) em segundos do clipe
            if c and c[0] <= r < c[1]: q = moldar(vivos.setdefault('corta' + p['id'], dict(molde='cheia', img=c[2], a=0, b=round((c[1] - c[0]) / VEL * FPS))), round((r - c[0]) / VEL * FPS))
            if p['id'] in DIVIDIDA: q = dividida(q, DIVIDIDA[p['id']], (n - p['a']) / FPS)
            if p['id'] in JANELA: q = janelinha(q, JANELA[p['id']], (n - p['a']) / FPS, (p['b'] - p['a']) / FPS)
            yield q; continue
        q = moldar(p, n - p['a']); yield tremer(q, (n - p['a']) / FPS, p['treme']) if p.get('treme') else q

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
    elif c == 'roteiro': (D / 'roteiro.txt').write_text(ROTEIRO); print(len(ROTEIRO.split()), 'palavras')
    else: {'plano': plano, 'prova': prova}[c]()
