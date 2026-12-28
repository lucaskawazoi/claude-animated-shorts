#!/usr/bin/env python3
"""agulha.py <pasta de quadros>: lasca ou chapa cinza lisa que pisca um quadro na frente da lente (máquinas de apoio, achado do TP8: 8 quadros em 3510, 24/12). Rode com `apoio ~/.local/share/my-hub/thumb-venv/bin/python agulha.py …`.
Conta, a 480x270, os pontos de cinza neutro que não estavam nem no quadro de antes nem no de depois, com antes e depois parecidos entre si; e a chapa que cobre a tela (chapa.py). Sai 1 se houver suspeito."""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
def le(p): i = Image.open(p); i.draft("RGB", (480, 270)); return np.asarray(i.convert("RGB").resize((480, 270), Image.BOX)).astype(np.int16)
def conta(a, q, d):
    """q = quadro; a, d = vizinhos. Pontos da lasca e maior altura dela numa faixa"""
    n = (np.ptp(q, 2) < 7) & (q[..., 0] > 150) & (q[..., 0] < 222); c = n & (np.abs(q - a).max(2) > 26) & (np.abs(q - d).max(2) > 26) & (np.abs(a - d).max(2) < 40)
    return int(c.sum()), int(c.any(1).sum()), 100 * n.mean()
def lote(x):
    F, i0, i1 = x; I = {}; R = []
    for i in range(i0, i1):
        for k in (i - 1, i, i + 1):
            if 0 <= k < len(F) and k not in I: I[k] = le(F[k])
        I.pop(i - 2, None); q = I[i]; a = I.get(i - 1, I.get(i + 1)); d = I.get(i + 1, a); R.append((i,) + conta(a, q, d))
    return R
if __name__ == "__main__":
    F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); len(F) > 2 or sys.exit("sem quadros em " + sys.argv[1]); P = 120
    with ProcessPoolExecutor(8) as p: R = [y for x in p.map(lote, [(F, i, min(len(F), i + P)) for i in range(0, len(F), P)]) for y in x]
    V = "-v" in sys.argv; K = [r[1] for r in R]; fundo = lambda i: np.median(K[max(0, i - 7):i] + K[i + 1:i + 8])  # movimento rápido suja muitos quadros seguidos; a lasca salta do nada
    S = [r for r in R if (r[3] > 30 and r[3] > 3 * np.median([x[3] for x in R[max(0, r[0] - 12):r[0] + 13]])) or (r[1] >= 60 and r[2] >= 25 and 0 < r[0] < len(F) - 1 and r[1] > 4 * fundo(r[0]) + 20)]
    for i, k, h, g in (sorted(R, key=lambda r: -r[1])[:25] if V else S): m = int(os.path.basename(F[i])[1:6]); print(f"{os.path.basename(F[i])} · {m / 25:.2f} s · lasca {k} pontos, {h} linhas · cinza {g:.0f}%")
    print(f"{len(F)} quadros · {len(S)} suspeitos"); sys.exit(bool(S))
