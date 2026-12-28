#!/usr/bin/env python3
"""salto.py <pasta de quadros> [cortes.json]: luz ou cor que pula de um quadro para o outro DENTRO de um plano (parede que escurece de repente; TP2 b2.1, 24/12: a sombra do sol só alcançava a parede quando o `r` da luz crescia).
Mede blocos de 48×27; suspeito = metade do quadro mudou de uma vez, com os quadros vizinhos calmos. `cortes.json` = lista dos segundos em que começa cada plano (sem ela, os cortes aparecem também). Sai 1 se houver suspeito."""
import sys, os, glob, json, math
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
def m(p): i = Image.open(p); i.draft("RGB", (240, 135)); return np.asarray(i.convert("RGB").resize((48, 27), Image.BOX), float)
def suspeitos(M, lim=3.0):
    d = [np.percentile(np.abs(b - a).max(2), 60) for a, b in zip(M, M[1:])]
    return [(i + 1, d[i]) for i in range(1, len(d) - 1) if d[i] > lim and d[i] > 2.5 * max(d[i - 1], d[i + 1])]
if __name__ == "__main__":
    t = [np.full((27, 48, 3), 100.0) for _ in range(9)]; t[5:] = [np.full((27, 48, 3), 60.0)] * 4; assert [i for i, _ in suspeitos(t)] == [5]
    F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); N = [int(os.path.basename(f)[1:6]) for f in F]
    C = {math.ceil(x * 25 - 1e-6) for x in json.load(open(sys.argv[2]))} if len(sys.argv) > 2 else set()
    with ThreadPoolExecutor(8) as p: M = list(p.map(m, F))
    S = [(N[i], v) for i, v in suspeitos(M) if not ({N[i], N[i] - 1, N[i] + 1} & C)]
    for n, v in S: print(f"q{n:05d}.jpg · {n / 25:.2f} s · salto {v:.0f}")
    print(f"{len(F)} quadros · {len(S)} suspeitos"); sys.exit(bool(S))
