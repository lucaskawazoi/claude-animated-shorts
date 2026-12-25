#!/bin/bash
# emenda.sh <tpN> <de s> <até s> <som.wav do trecho> <saida.mp4> <pasta de quadros> [mais pastas: a última que tiver o quadro vence]
#   Confere que não falta quadro nem há quadro vermelho (falha), e junta a 25 q/s com o som. PASSO=2 para rascunho.
export PATH=$HOME/.local/bin:$PATH; set -e; C=$1; DE=$2; ATE=$3; SOM=$4; OUT=$5; shift 5; Q=$HOME/.local/share/my-hub/topete-ep2/linha/$C/quadros; P=${PASSO:-1}; L=$(mktemp)
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python - "$DE" "$ATE" "$P" "$L" "$Q" "$@" <<'E'
import math, os, sys
from PIL import Image
de, ate, p, saida, raiz, pastas = float(sys.argv[1]), float(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6:]
falta, ruim, L = [], [], []
for f in range(math.ceil(de * 25), math.ceil(ate * 25), p):
    c = next((x for x in (f"{raiz}/{d}/q{f:05d}.jpg" for d in reversed(pastas)) if os.path.exists(x)), None)
    if not c: falta.append(f); continue
    r, g, b = Image.open(c).convert("RGB").resize((1, 1)).getpixel((0, 0))
    if r > 235 and g < 25 and b < 25: ruim.append(f)
    L.append(c)
print(len(L), "quadros · faltam", len(falta), falta[:12], "· vermelhos", ruim[:12])
if falta or ruim: sys.exit(1)
open(saida, "w").write("".join(f"file '{c}'\nduration {p / 25}\n" for c in L))
E
apoio ffmpeg -v error -y -f concat -safe 0 -i "$L" -i "$SOM" -fps_mode cfr -r 25 -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart -shortest "$OUT"; rm -f "$L"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
