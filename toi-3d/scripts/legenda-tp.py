"""legenda-tp.py <tempos.json> <saida.srt> [até s]: legenda em português a partir dos tempos por palavra (até 42 letras por linha, 2 linhas, até 5 s)."""
import json, sys, textwrap
fr = json.load(open(sys.argv[1]))["frases"]; ate = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9; B = []
for f in fr.values():
    if f["a"] >= ate: break
    W, g = f["w"], []
    for i, (w, t) in enumerate(W):
        g.append((w, t)); txt = " ".join(x for x, _ in g).replace("?,", "?").replace("!,", "!"); prox = W[i + 1] if i + 1 < len(W) else None
        if not prox or len(txt) + 1 + len(prox[0]) > 80 or prox[1] - g[0][1] > 4.6 or (w[-1] in ".?!" and len(txt) > 28): B.append([g[0][1], prox[1] if prox else f["b"], txt]); g = []
for a, b in zip(B, B[1:]): a[1] = min(max(a[1] + 0.15, a[0] + 0.9), b[0] - 0.02)
h = lambda s: f"{int(s // 3600):02d}:{int(s // 60) % 60:02d}:{int(s) % 60:02d},{int(s * 1000) % 1000:03d}"
assert all(b[1] > b[0] for b in B) and all(x[1] <= y[0] for x, y in zip(B, B[1:])), "legenda fora de ordem"
open(sys.argv[2], "w").write("".join(f"{i}\n{h(a)} --> {h(b)}\n" + "\n".join(textwrap.wrap(t, 42)) + "\n\n" for i, (a, b, t) in enumerate(B, 1))); print(len(B), "blocos,", max(len(textwrap.wrap(t, 42)) for *_, t in B), "linhas no máximo")
