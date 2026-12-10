# Mede, para cada cenário fatiado, qual fatia é a superfície visível (a da frente opaca) ao longo de colunas da pintura:
# é a fatia em cuja distância um boneco de pé naquele ponto do chão deve ficar (um fio à frente dela).
# uso: python3 medir-chao.py <public/glaube/prof>
import json, subprocess, sys
from pathlib import Path
import numpy as np

prof = Path(sys.argv[1])
for js in sorted(prof.glob("*-prof.json")):
    nome = js.name[:-len("-prof.json")]
    J = json.loads(js.read_text()); W, H = J["W"], J["H"]; ds = [f[3] for f in J["faixas"]]
    alfa = []
    for i in range(len(ds)):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(prof / f"{nome}-p{i}.png"), "-vf", "alphaextract", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                             capture_output=True, check=True).stdout
        alfa.append(np.frombuffer(raw, np.uint8).reshape(H, W) > 128)
    frente = np.zeros((H, W), int)
    for i, a in enumerate(alfa): frente[a] = i       # a última opaca (mais à frente) vence
    print(f"{nome}: d = {ds}")
    for x in (256, 512, 768):
        col = frente[:, x]; trechos, y0 = [], 0
        for y in range(1, H + 1):
            if y == H or col[y] != col[y0]:
                if y - y0 >= 12: trechos.append(f"{y0}-{y - 1}:p{col[y0]}")
                y0 = y
        print(f"  x={x}: " + " ".join(trechos))
