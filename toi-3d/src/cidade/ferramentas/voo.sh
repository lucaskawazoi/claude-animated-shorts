#!/bin/bash
# voo.sh <de> <até> <nome> [VOO1]: o trecho do voo em movimento (960×540, acabamento inteiro) e uma folha de 6 quadros por segundo → topete-ep2/cidade/teste/<nome>.mp4 e .jpg
B=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/cidade/teste; D="$(dirname "$(realpath "$0")")"; cd "$D/../../.." || exit 1; export ESC=${ESC:-0.5} LEVE; C=${4:-VOO1}
"$D/placa.sh" filme "$C" "$1" "$2" "$B/$3.mp4" || apoio bash -c "HOME=/tmp ESC=$ESC node src/cidade/ferramentas/render.mjs filme $C $1 $2 $B/$3.mp4" 2>&1 | tail -4
ffmpeg -loglevel error -y -i "$B/$3.mp4" -vf "fps=${F:-6},scale=${L:-480}:-1,tile=${K:-5}x12" -frames:v 1 "$B/$3-folha.jpg"; /home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python - "$B/$3-folha.jpg" <<'P'
import sys; from PIL import Image; import numpy as np; p=sys.argv[1]; i=Image.open(p); a=np.asarray(i.convert("L")); l=np.nonzero(a.max(1)>12)[0]; i.crop((0,0,i.width,int(l[-1])+1)).save(p,quality=88)
P
echo "$B/$3.mp4 $B/$3-folha.jpg"
