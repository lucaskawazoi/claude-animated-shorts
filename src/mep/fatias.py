# Ferramentas das fatias de profundidade para o quadro em pé (ver LEIA.md desta pasta).
#   bordas <pasta prof> [...] <saida.json>  fração de pixels opacos encostados em cada lado de cada fatia (cima, direita, baixo,
#                                           esquerda); o kit lê o json e o conferidor (confere.ts) só acusa o lado que tem
#                                           pintura encostada. Rode de novo depois de fatiar cenário novo.
#   ponto <pasta prof>/<cen> <x> <y> [...]  qual fatia é a da frente no ponto (x, y) da pintura e a profundidade d dela: é onde
#                                           fica a pessoa que pisa ali (Pf / figP do kit).
# Mundo em Peças: cópia de src/quempaga/fatias.py do ramo camadas/quempaga (commit em ORIGEM-quempaga.txt), sem mudança.
# Uso: uv run -q --with pillow --with numpy python -I src/mep/fatias.py bordas public/ecos/prof public/mep/prof src/mep/bordas.json
#      uv run -q --with pillow --with numpy python -I src/mep/fatias.py ponto public/mep/prof/cen-sala 420 1075
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

def alfa(p): return np.array(Image.open(p).convert("RGBA"))[..., 3] > 128

if sys.argv[1] == "bordas":
    saida, pastas, res = Path(sys.argv[-1]), sys.argv[2:-1], {}
    for pasta in pastas:
        for p in sorted(Path(pasta).glob("*-p[0-9].png")):
            a, b = alfa(p), 3
            res[p.stem] = [round(float(x), 3) for x in (a[:b].mean(), a[:, -b:].mean(), a[-b:].mean(), a[:, :b].mean())]
    saida.write_text(json.dumps(res, separators=(",", ":")))
    print(len(res), "fatias →", saida)
elif sys.argv[1] == "ponto":
    base = Path(sys.argv[2]); prof = json.loads(Path(f"{base}-prof.json").read_text())
    ds = [f[3] for f in prof["faixas"]]
    mas = [alfa(Path(f"{base}-p{i}.png")) for i in range(len(ds))]
    xy = list(map(float, sys.argv[3:]))
    for x, y in zip(xy[::2], xy[1::2]):
        i = max(k for k, m in enumerate(mas) if m[min(int(y), m.shape[0] - 1), min(int(x), m.shape[1] - 1)])
        print(f"({x:.0f}, {y:.0f}) → p{i}  d = {ds[i]}")
