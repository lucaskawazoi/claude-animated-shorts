"""Imagens do ep6 pela assinatura (custo zero): python3 gera.py [nome …]  (sem nome: tudo que falta, referências primeiro). Pedidos em pedidos.py; cache por arquivo."""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from pedidos import P, AC
E = Path(__file__).parent; IM = '/home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh'
def um(n):
    ped, refs, ac = P[n]; out = E / f'ia/{n}.png'
    if out.exists(): return n, 'cache'
    (E / f'ia/{n}.txt').write_text(ped + AC[ac])
    rs = [str(E / r if '/' in r else E / f'ia/{r}.png') for r in refs]; falta = [r for r in rs if not os.path.exists(r)]
    if falta: return n, f'FALTA referência {falta}'
    r = subprocess.run(['timeout', '420', IM, str(out), str(E / f'ia/{n}.txt'), *rs], capture_output=True, text=True, env={**os.environ, 'TAMANHO': '1536x1024'}); return n, (r.stdout + r.stderr).strip()[-160:]
nomes = sys.argv[1:] or list(P)
for nivel in range(6):   # sem referência → com referência já pronta → o resto
    lote = [n for n in nomes if not (E / f'ia/{n}.png').exists() and all(('/' in r) or (E / f'ia/{r}.png').exists() for r in P[n][1])]
    with ThreadPoolExecutor(8) as ex:
        for n, s in ex.map(um, lote): print(n, s, flush=True)
