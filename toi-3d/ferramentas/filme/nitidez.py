#!/usr/bin/env python3
"""nitidez.py <pasta de quadros>: um quadro só, inteiro sem foco, entre dois nítidos iguais (TP5, 976,36 s, 24/12). Rode com `apoio ~/.local/share/my-hub/thumb-venv/bin/python nitidez.py …`. Sai 1 se houver suspeito."""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
def le(p):
    i = Image.open(p).convert("L"); a = np.asarray(i.resize((960, 540), Image.BOX)).astype(np.float32); g = np.abs(4 * a[1:-1, 1:-1] - a[:-2, 1:-1] - a[2:, 1:-1] - a[1:-1, :-2] - a[1:-1, 2:])
    return float(g.mean()), np.asarray(i.resize((96, 54), Image.BOX)).astype(np.float32)
if __name__ == "__main__":
    F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); len(F) > 2 or sys.exit("sem quadros em " + sys.argv[1])
    with ProcessPoolExecutor(8) as p: R = list(p.map(le, F, chunksize=20))
    n = 0
    for i in range(1, len(F) - 1):
        a, q, d = R[i - 1], R[i], R[i + 1]
        if q[0] < 0.8 * min(a[0], d[0]) and np.abs(a[1] - d[1]).mean() < 12: n += 1; print(f"{os.path.basename(F[i])} · {int(os.path.basename(F[i])[1:6]) / 25:.2f} s · nitidez {q[0]:.1f} entre {a[0]:.1f} e {d[0]:.1f}")
    print(f"{len(F)} quadros · {n} sem foco"); sys.exit(bool(n))
