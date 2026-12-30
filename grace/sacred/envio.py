"""Monta a pasta enxuta que vai para a máquina de render (nuvem ou notebook): só o que o plano.json usa.
Uso, de dentro da pasta do episódio: python3 envio.py <ep.py>   → envio/ com filme.py, <ep.py>, roteiro.txt, plano.json,
fontes/, som/mix.m4a, as imagens e os clipes do apresentador citados no plano (a ligação é lenta: nada a mais)."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path
D = Path.cwd(); ep = sys.argv[1]; E = D / os.environ.get('ENVIO', 'envio')
P = json.loads((D / 'plano.json').read_text())
usados = set()
for p in P['planos']:
    for k in ('img', 'sprite'):
        if p.get(k): usados.add(p[k])
    usados.update(p.get('viz', []))
    if p.get('acende'): usados.add(p['acende'][1])
    if p.get('apaga'): usados.add(p['apaga'][1])
exec(open(D / ep).read().split('# ── derivados')[0])          # S, para os clipes e as telas divididas
for g in P['segs']:
    s = S[int(g['id'][1:]) - 1] if g['id'].startswith('p') else None
    if isinstance(s, dict):
        usados.add(f"apres/{s['clipe']}.mp4")
        usados.update(s[k] for k in ('dividida', 'janela', 'lado') if isinstance(s.get(k), str)); usados.update(s[k][-1] for k in ('foto', 'corta') if s.get(k))
if any(g['id'] == 'VINHETA' for g in P['segs']): usados.add('vinheta/vinheta.mp4')
for f in ['filme.py', ep, 'roteiro.txt', 'plano.json', 'fontes/Montserrat.ttf', 'fontes/PlayfairDisplay.ttf', 'fontes/Kalam-Bold.ttf', 'giz.py', *(['prisma.py'] if (D / 'prisma.py').exists() else []), *(['bilhete.py', 'ia/alicate-corte.png', 'ia/alicate-ponta.json'] if (D / 'bilhete.py').exists() else []), *sorted(usados)]:
    (E / f).parent.mkdir(parents=True, exist_ok=True)
    if not (E / f).exists() or os.path.getmtime(D / f) > os.path.getmtime(E / f): shutil.copy2(D / f, E / f)
falta = [f for f in set(re.findall(r'"((?:ia|arquivo|vinheta|apres)/[^"]+\.\w+)"', (D / 'plano.json').read_text())) if not (E / f).exists()]
assert not falta, f'o plano cita e o pacote não tem: {falta}'   # 29/12: uma imagem de `apaga` ficou de fora e a faixa caiu na nuvem
(E / 'som').mkdir(exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(D / 'som/mix.flac'), '-c:a', 'aac', '-b:a', '192k', str(E / 'som/mix.m4a')], check=True)
print('envio:', len(usados), 'arquivos de mídia,', subprocess.run(['du', '-sh', str(E)], capture_output=True, text=True).stdout.split()[0])
