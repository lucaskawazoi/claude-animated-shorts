"""Tira o miolo de uma pausa do apresentador (corte seco entre dois quadros quase iguais, som e imagem juntos). Originais em apres/orig/.
Uso: uv run --with numpy python encurtar.py <clipe> <ini0> <ini1> <fim0> <fim1>   (s do clipe: procura o melhor par de quadros)"""
import shutil, subprocess, sys
from fractions import Fraction
from pathlib import Path
import numpy as np
E = Path(__file__).parent / 'apres'; c = sys.argv[1]; i0, i1, f0, f1 = map(float, sys.argv[2:6]); O = E / 'orig'; O.mkdir(exist_ok=True)
for n in (f'{c}.mp4', f'{c}-eric.mp3'):
    if not (O / n).exists(): shutil.copy2(E / n, O / n)
v, a = O / f'{c}.mp4', O / f'{c}-eric.mp3'
fps = float(Fraction(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout.strip().rstrip(',')))
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'scale=240:135,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout, np.uint8).reshape(-1, 135, 240).astype(np.int16)
R = lambda p, q: range(round(p * fps), min(round(q * fps), len(x)))
d, i, j = min((float(np.abs(x[i] - x[j]).mean()), i, j) for i in R(i0, i1) for j in R(f0, f1))
viz = float(np.abs(x[1:] - x[:-1]).mean(axis=(1, 2)).mean())
t1, t2 = i / fps, j / fps
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-filter_complex', f"[0:v]select='lt(n,{i})+gte(n,{j})',setpts=N/{fps}/TB[v];[0:a]aselect='lt(t,{t1})+gte(t,{t2})',asetpts=N/SR/TB[a]",
                '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '12', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(fps), E / f'{c}.mp4'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-filter_complex', f"[0:a]atrim=0:{t1},asetpts=N/SR/TB[p];[0:a]atrim={t2},asetpts=N/SR/TB[q];[p][q]concat=n=2:v=0:a=1[o]", '-map', '[o]', '-b:a', '192k', E / f'{c}-eric.mp3'], check=True)
print(c, f'{fps:.0f} fps; corta {t1:.2f} a {t2:.2f} s (tira {t2 - t1:.2f}); diferença na emenda {d:.2f}, entre quadros vizinhos {viz:.2f}')
