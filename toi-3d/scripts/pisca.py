#!/usr/bin/env python3
"""Acha quadro que pisca: um quadro diferente dos dois vizinhos, quando os vizinhos são iguais entre si.
Uso: pisca.py video.mp4 [segundo inicial do filme]   (sai com código 1 se achar)"""
import subprocess, sys
import numpy as np
W, H, B = 160, 90, 10  # blocos de 10 px: pega piscada de um pedaço só da tela
v = sys.argv[1]; t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
fps = eval(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", v], text=True).strip().strip(","))
raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", v, "-vf", f"scale={W}:{H}", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
f = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.int16)
f = f.reshape(-1, H // B, B, W // B, B, 3).mean((2, 4))  # média por bloco e cor
d1 = np.abs(f[1:] - f[:-1]).max(-1); d2 = np.abs(f[2:] - f[:-2]).max(-1)
achados = []
for i in range(1, len(f) - 1):
    a, b, c = d1[i - 1], d1[i], d2[i - 1]
    n = int(((np.minimum(a, b) > 24) & (c < 7)).sum())  # vizinhos quase idênticos: tremor e movimento não passam
    if n >= 5: achados.append((i, n))
for i, n in achados: print(f"{t0 + i / fps:8.2f} s  quadro {i}  {n} de {(W // B) * (H // B)} blocos")
print(f"{len(achados)} quadros piscando em {len(f)}"); sys.exit(1 if achados else 0)
