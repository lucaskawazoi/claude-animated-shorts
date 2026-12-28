#!/usr/bin/env python3
"""opacos.py <pasta de quadros>: acha o quadro que saiu sem o acabamento de cor (ou com o desenho antigo) no começo de um plano.
Compara cor média, contraste e saturação de cada quadro com os dois seguintes: suspeito = longe do próximo, e o próximo colado no outro.
Vale para PASSO=1 ou 5 (usa os quadros que há). Suspeito não é defeito: abra e olhe. Rode com `apoio ~/.local/share/my-hub/thumb-venv/bin/python opacos.py …`. Sai 1 se houver suspeito."""
import sys, os, glob
import numpy as np
from PIL import Image
def medida(f):
    im = Image.open(f); im.draft("RGB", (240, 135)); a = np.asarray(im.convert("RGB").resize((96, 54)), float)
    return np.r_[a.mean((0, 1)), a.std((0, 1)), (a.max(2) - a.min(2)).mean()]
def suspeitos(M, lim=5.0):
    d = np.abs(np.diff(M, axis=0)).max(1)
    return [(i, d[i]) for i in range(len(d) - 1) if d[i] > lim and d[i] > 4 * d[i + 1] and (i == 0 or d[i - 1] > lim)]
if __name__ == "__main__":
    t = np.full((9, 7), 100.0); t[4:] = 60; t[4] = 75; assert [i for i, _ in suspeitos(t)] == [4]; t[4] = 60; assert not suspeitos(t[:4]) and not [i for i, _ in suspeitos(t) if i == 4]
    F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); len(F) > 2 or sys.exit("sem quadros em " + sys.argv[1]); S = suspeitos(np.array([medida(f) for f in F]))
    for i, v in S: n = int(os.path.basename(F[i])[1:6]); print(f"{os.path.basename(F[i])} · {n / 25:.2f} s · salto {v:.0f}")
    print(f"{len(F)} quadros · {len(S)} suspeitos"); sys.exit(bool(S))
