#!/usr/bin/env python3
"""igual.py <tpN> <id da máquina de apoio> <s> [s …]: desenha os mesmos instantes na placa e no apoio e põe lado a lado em igual/<tpN>.jpg, com a diferença média.
Diferença média abaixo de 4 (em 255) em todos libera sozinho (igual/<tpN>); acima, olhe a folha. Nasceu em 24/12: o TP7 saiu sem a cidade nas de apoio."""
import os, sys, subprocess, shutil, time, fila
c, maq, S = sys.argv[1], sys.argv[2], [round(float(x) * 25) / 25 for x in sys.argv[3:]]; f = next((f for f in (f"{fila.G}/pedidos/{c}",) if os.path.exists(f)), None) or sys.exit("sem pedido de " + c)
comp, ent = fila.linhas(c)[0][0], fila.linhas(c)[0][3]; os.makedirs(fila.G + "/igual", exist_ok=True); D = f"{fila.L}/{c}/placa/prova"; shutil.rmtree(D, ignore_errors=True); os.makedirs(D); V = []
for k in range(8):
    r = fila.roda(["timeout", "3000", "bash", "src/pecas/placa.sh", "fotos", comp, ",".join(f"{t:.2f}" for t in S), D + "/placa"], cwd=f"{fila.L}/{c}/placa/congelado", env={**os.environ, "ENTRADA": ent, "ESC": "1", "ABAS": "1", "LINHAS": "30"}, stdout=open(D + "/placa.log", "w"), stderr=subprocess.STDOUT)
    if r != 75: break
    time.sleep(90)  # 75 = notebook quente ou ocupado
print("placa rc", r, flush=True)
for t in S: print(t, "apoio rc", fila.no_apoio(c, comp, t, t + 0.04, ent, f"{D}/a{t:.2f}", maq, 1), flush=True)
open(D + "/junta.py", "w").write('''import sys, os; from PIL import Image, ImageChops, ImageStat, ImageDraw; D, out, S = sys.argv[1], sys.argv[2], sys.argv[3:]; W = Image.new("RGB", (1600, 450 * len(S)))
for i, t in enumerate(S):
    a = Image.open(f"{D}/placa/f{float(t):06.2f}.jpg").convert("RGB").resize((800, 450)); b = Image.open(f"{D}/a{t}.png").convert("RGB").resize((800, 450)); d = sum(ImageStat.Stat(ImageChops.difference(a, b)).mean) / 3
    W.paste(a, (0, 450 * i)); W.paste(b, (800, 450 * i)); ImageDraw.Draw(W).text((8, 450 * i + 8), f"{t} s  placa | apoio  diferença {d:.1f}", fill="red"); V = globals().setdefault("V", []); V.append(d); print(t, f"diferença {d:.1f}")
W.save(out, quality=88); sys.exit(0 if max(V) < 4 else 5)''')
for t in S: fila.roda([fila.AP, "ffmpeg", "-v", "error", "-y", "-i", f"{D}/a{t:.2f}.mp4", "-frames:v", "1", f"{D}/a{t:.2f}.png"])
r = fila.roda([fila.AP, fila.PY, D + "/junta.py", D, f"{fila.G}/igual/{c}.jpg"] + [f"{t:.2f}" for t in S])
if r == 0: open(f"{fila.G}/igual/{c}", "w").close(); print(c, "LIBERADO para o apoio")
else: print(c, "NÃO liberado, rc", r)
