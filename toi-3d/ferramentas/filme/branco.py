#!/usr/bin/env python3
"""branco.py <pasta de quadros> [apaga]: quadro com um pedaço estourado de branco ou preto (um ponto inválido na conta da luz se espalha no brilho; achado do TP14). A causa foi consertada em `pecas/materia` 500c6048 (24/12 9h17): puxe antes de refazer, senão volta igual.
Suspeito = muito mais branco (ou preto) que os 6 quadros de antes E os 6 de depois: corte de cena não engana. Clarão de impacto do filme aparece aqui também: abra e olhe antes de apagar.
Com `apaga`, tira os arquivos: a mesma linha do filme.sh (ou pedir.sh com o pedaço) os refaz. Rode com `apoio ~/.local/share/my-hub/thumb-venv/bin/python branco.py …`. Sai 1 se houver suspeito."""
import glob, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
def medida(p):
    i = Image.open(p); i.draft("RGB", (240, 135)); a = np.asarray(i.convert("RGB").resize((96, 54), Image.BOX)); return (a.min(2) > 246).mean(), (a.max(2) < 4).mean(), ((a[..., 0] > 230) & (a[..., 1:].max(2) < 30)).mean(), (np.abs(a.astype(int) - np.median(a, (0, 1))).max(2) < 6).mean()  # o 3º: quadro todo vermelho, a marca de «falhou duas vezes» do foto.mjs
def suspeitos(M, lim=0.06):
    M = np.asarray(M, float); R = []
    for i in range(len(M)):
        a, d = M[max(0, i - 6):i], M[i + 1:i + 7]; L = [np.median(x, 0) for x in (a, d) if len(x)]
        if (L and (M[i][:2] > np.max(L, 0)[:2] + lim).any()) or (len(M[i]) > 2 and M[i][2] > 0.95) or (len(M[i]) > 3 and M[i][3] > 0.97 and L and min(x[3] for x in L) < 0.8): R.append(i)  # o último: quadro todo de uma cor só no meio de quadros cheios (1º quadro de um pedaço do TP13 saiu azul liso)
    return R
if __name__ == "__main__":
    t = np.zeros((30, 2)); t[15:, 0] = 0.4; assert suspeitos(t) == []; t[5, 0] = 0.3; t[20, 1] = 0.2; assert suspeitos(t) == [5, 20]; v = np.zeros((30, 3)); v[7:9, 2] = 1; assert suspeitos(v) == [7, 8]; w = np.zeros((30, 4)); w[4, 3] = 1; assert suspeitos(w) == [4]; w[:, 3] = 1; assert suspeitos(w) == []
    F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); len(F) > 2 or sys.exit("sem quadros em " + sys.argv[1])
    with ThreadPoolExecutor(8) as p: M = list(p.map(medida, F))
    S = suspeitos(M)
    for i in S: n = int(os.path.basename(F[i])[1:6]); print(f"{os.path.basename(F[i])} · {n / 25:.2f} s · branco {M[i][0]:.2f} · preto {M[i][1]:.2f} · vermelho {M[i][2]:.2f}"); "apaga" in sys.argv and os.remove(F[i])
    print(f"{len(F)} quadros · {len(S)} suspeitos"); sys.exit(bool(S))
