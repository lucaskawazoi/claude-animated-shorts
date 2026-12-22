#!/usr/bin/env python3
"""dub.py <língua> gerar [cena…] | encaixar      dublagem do ep. 1 do TOPETE (narrador único).
gerar: grava CENA POR CENA (a fala corre natural, como a do Johnny), com o tempo de cada palavra; bloco com texto igual não é pago de novo.
encaixar: corta cada frase no silêncio entre ela e a vizinha, estica ou aperta de 0,92 a 1,15 para durar o que a frase em português dura
(as ações da imagem estão presas às palavras) e põe no mesmo instante. Saídas: narracao.wav, encaixe.json, legenda.srt.
linhas.txt = «número|texto»; falado.json troca grafias só na voz (nomes); a legenda sai do linhas.txt."""
import hashlib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
B = Path.home() / '.local/share/my-hub/canal-toi'; LG, MODO = sys.argv[1], sys.argv[2]; D = B / 'dub' / LG; SR = 48000; TOTAL = 1026.6
VOZ = '/home/lucaskawazoi/development/verbentia-hub/scripts/voz_elevenlabs.py'
CFG = json.loads((D / 'voz.json').read_text())   # {"voz": id, "modelo": …, "ajustes": {…}, "teto": n}
PT = json.loads((B / 'final/narracao.json').read_text())
L = [l.split('|', 1)[1] for l in (D / 'linhas.txt').read_text().splitlines() if l.strip()]; assert len(L) == len(PT), (len(L), len(PT))
FAL = json.loads((D / 'falado.json').read_text()) if (D / 'falado.json').exists() else {}
def fala(t):
    for a, b in FAL.items(): t = re.sub(rf'\b{re.escape(a)}\b', b, t)
    return t
def blocos():
    """uma cena por gravação; a que passa de 900 caracteres divide na maior pausa perto do meio"""
    for c in sorted({p[2] for p in PT}):
        ks = [k for k, p in enumerate(PT) if p[2] == c]
        if sum(len(fala(L[k])) + 1 for k in ks) > 900:
            meio = [k for k in ks[len(ks) // 3: 2 * len(ks) // 3]]; x = max(meio, key=lambda k: PT[k][0] - PT[k - 1][1]); yield c, [k for k in ks if k < x]; yield c, [k for k in ks if k >= x]
        else: yield c, ks
def ajustes(ks, t):
    """a velocidade sai da conta: a cena dita em 93% do tempo da portuguesa (o respiro que sobra é onde os efeitos aparecem). cps = caracteres por segundo da voz na velocidade 1"""
    v = len(t) / (CFG['cps'] * 0.93 * sum(PT[k][1] - PT[k][0] for k in ks)); v = CFG.get('fixas', {}).get(str(PT[ks[0]][2]), v); return {**CFG['ajustes'], 'speed': round(float(np.clip(v, *CFG['velocidade'])), 2)}
def arq(ks):
    t = ' '.join(fala(L[k]) for k in ks); aj = ajustes(ks, t); h = hashlib.sha1(json.dumps([t, CFG['voz'], CFG['modelo'], aj], sort_keys=True).encode()).hexdigest()[:8]
    return t, D / 'voz' / f'{ks[0]:03d}-{ks[-1]:03d}-{h}.mp3'
def ler(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, dtype='<f4').copy()
def gravar(x, p): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', str(p)], input=np.asarray(x, dtype='<f4').tobytes(), check=True)
def db10(x):
    h = SR // 100; n = len(x) // h; return 20 * np.log10(np.sqrt(np.mean(x[:n * h].reshape(n, h) ** 2, axis=1)) + 1e-9)
def tempo(x, r):
    """r > 1 aperta. rubberband mantém o tom; cada frase sozinha"""
    if abs(r - 1) < 0.004: return x
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'rubberband=tempo={r:.4f}:pitchq=quality:transients=mixed:formant=preserved', '-f', 'f32le', '-'], input=x.astype('<f4').tobytes(), capture_output=True, check=True).stdout, dtype='<f4').copy()

if MODO == 'gerar':
    (D / 'voz').mkdir(exist_ok=True); so = set(map(int, sys.argv[3:])); tot = 0
    for c, ks in blocos():
        t, p = arq(ks)
        if so and c not in so: continue
        if not p.exists():
            subprocess.run(['python3', VOZ, 'falar', '--pedido', str(D / 'pedido-voz.md'), '--teto', str(CFG['teto']), '--voz', CFG['voz'], '--modelo', CFG['modelo'], '--ajustes', json.dumps(ajustes(ks, t)), '--texto', t, '--saida', str(p), '--palavras', str(p.with_suffix('.words.json'))], check=True, stdout=subprocess.DEVNULL); tot += len(t); print('cena', c, ks[0], '-', ks[-1], len(t), 'caracteres, velocidade', ajustes(ks, t)['speed'], flush=True)
    print('gravados agora:', tot, 'caracteres'); sys.exit()

faixa = np.zeros(int(TOTAL * SR) + SR, dtype='<f4'); rel, fim = [], 0.0
for c, ks in blocos():
    t, p = arq(ks)
    if not p.exists():
        if '--parcial' in sys.argv: continue
        sys.exit(f'falta gravar a cena {c}: {p.name}')
    x = ler(p); W = json.loads(p.with_suffix('.words.json').read_text()); e = db10(x); piso = np.percentile(e, 97) - 38; q = [len(fala(L[k]).split()) for k in ks]; assert sum(q) == len(W), (c, sum(q), len(W))
    ini = np.cumsum([0, *q]); cortes = []
    for j in range(len(ks) - 1):   # o silêncio mais longo entre o meio da última palavra de uma frase e o meio da primeira da outra (a marcação da voz erra até 0,5 s depois de pausa)
        a, b = W[ini[j + 1] - 1], W[ini[j + 1]]; f0, f1 = int((a['start'] + a['end']) * 50), min(len(e), int((b['start'] + b['end']) * 50) + 25); mudo = e[f0:f1] < piso; best, k0, n = (0, 0), None, len(mudo)
        for k in range(n + 1):
            if k < n and mudo[k]: k0 = k if k0 is None else k0
            elif k0 is not None: best = max(best, (k - k0, k0)); k0 = None
        if best[0] >= 4: cortes.append((f0 + best[1], f0 + best[1] + best[0], True))
        else: m = f0 + int(np.argmin(e[f0:f1])); cortes.append((m, m, False))
    vivos = np.where(e >= piso)[0]; I = [max(0, vivos[0] - 2)] + [z[1] - 2 if z[2] else z[1] for z in cortes]; F = [z[0] + 5 if z[2] else z[0] for z in cortes] + [min(len(e), vivos[-1] + 6)]
    k0 = int(W[-1]['start'] * 100) + 10; run = 0   # a voz às vezes solta um som a mais depois do fim (cena 8, 22/12): a última frase acaba no primeiro silêncio de 0,2 s
    for k in range(k0, len(e)):
        run = run + 1 if e[k] < piso else 0
        if run == 20: F[-1] = min(F[-1], k - 20 + 6); break
    fala_db = np.median(e[e >= piso])
    for j, k in enumerate(ks):
        y = x[max(0, I[j]) * SR // 100: F[j] * SR // 100].copy(); d0 = len(y) / SR; a, b = PT[k][0], PT[k][1]; prox = PT[k + 1][0] if k + 1 < len(PT) else TOTAL; s = max(a, fim + 0.05)
        r = 1.0; vaga = prox - s - 0.06   # a fala corre natural; só aperta a frase que não cabe (esticar umas e apertar outras se ouve)
        if d0 / r > vaga: r = min(1.15, d0 / max(0.2, vaga))
        y = tempo(y, r); n1, n2 = int(0.006 * SR), int(0.03 * SR); y[:n1] *= np.linspace(0, 1, n1); y[-n2:] *= np.linspace(1, 0, n2); ef = e[I[j]:F[j]]; dev = float(np.median(ef[ef >= piso]) - fala_db); y *= 10 ** ((np.clip(CFG.get('nivel', -22) - fala_db, -8, 8) - np.sign(dev) * max(0, abs(dev) - 2) * 0.6) / 20)   # a frase que foge mais de 2 dB da cena volta 60% do que sobra
        i0 = int(s * SR); faixa[i0:i0 + len(y)] += y; fim = s + len(y) / SR
        rel.append({'k': k, 'c': c, 'a_pt': a, 'b_pt': b, 's': round(s, 3), 'e': round(fim, 3), 'bruto': round(d0, 3), 'r': round(r, 3), 'sem_silencio': j < len(cortes) and not cortes[j][2], 'texto': L[k]})
faixa = faixa[:int(TOTAL * SR)]; gravar(faixa, D / 'narracao.wav'); (D / 'encaixe.json').write_text(json.dumps(rel, ensure_ascii=False, indent=1))
def hms(t): return f'{int(t // 3600):02d}:{int(t // 60) % 60:02d}:{int(t) % 60:02d},{int(round((t % 1) * 1000)) % 1000:03d}'
def duas(t):
    if len(t) <= 42: return t
    p = min((m.start() for m in re.finditer(' ', t)), key=lambda i: abs(i - len(t) / 2)); return t[:p] + '\n' + t[p + 1:]
num = [('one meter thirty-eight', '1 meter 38'), ('one meter twelve', '1 meter 12'), ('one meter forty', '1 meter 40'), ('thirty meters', '30 meters'), ('Twenty-eight and a half meters', '28.5 meters'), ('two centimeters', '2 centimeters'), ('ten centimeters', '10 centimeters'), ('three centimeters', '3 centimeters'), ('number forty-seven', 'number 47'), ('they call forty-seven', 'they call 47'), ('six fifty-two', '6:52'), ('six forty', '6:40'), ('Three fifty', '3:50'), ('six thirty', '6:30')]
def leg(t):
    for a, b in num: t = t.replace(a, b)
    return duas(t)
(D / 'legenda.srt').write_text('\n'.join(f"{i + 1}\n{hms(z['s'])} --> {hms(min(z['e'] + 0.12, rel[i + 1]['s'] if i + 1 < len(rel) else TOTAL))}\n{leg(z['texto'])}\n" for i, z in enumerate(rel)))
R = np.array([z['r'] for z in rel]); atraso = [(z['k'], round(z['s'] - z['a_pt'], 2)) for z in rel if z['s'] - z['a_pt'] > 0.08]
print(f"{len(rel)} frases · ritmo: mediana {np.median(R):.3f}, {np.mean(R > 1.08) * 100:.0f}% apertadas acima de 1,08 (máx {R.max():.2f}), {np.mean(R <= CFG.get('lento', 0.92) + 1e-6) * 100:.0f}% no limite lento · começam atrasadas > 80 ms: {atraso} · sem silêncio para cortar: {[z['k'] for z in rel if z['sem_silencio']]} · fim {fim:.2f}")
