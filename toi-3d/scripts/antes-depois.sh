#!/usr/bin/env bash
# Prancha de rostos: TOI / nossa antes / nossa depois, 5 batidas da abertura (colunas), recorte no rosto.
#   bash scripts/antes-depois.sh <pasta-antes> <pasta-depois> <saida.jpg>
# As pastas têm f180 f225 f380 f441 f472 .jpg (quadros do filme a 25/s: 7,2 · 9,0 · 15,2 · 17,64 · 18,88 s), 1920×1080.
# O TOI é 640×360 (quadros a 4/s): o mesmo enquadramento sai ampliado e mais mole; o nosso sai reduzido.
set -euo pipefail
A=$1; D=$2; OUT=$3; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
Q=/home/lucaskawazoi/.local/share/my-hub/toi/e5g/quadros
FONT=$(dirname "$0")/../public/fonts/Baloo2-800.ttf
F=(180 225 380 441 472); TOI=(000700 000950 001300 001550 001650)
LAB=("S6 esforço" "S7 olhos tremendo" "S9 olho desaba, exausto" "S11 bronca chegando" "S12 choque")
TBOX=("280:210:180:40" "480:360:80:0" "480:360:80:0" "360:270:90:50" "440:330:0:15")       # w:h:x:y no TOI 640×360
OBOX=("840:630:540:120" "1440:1080:240:0" "1200:900:345:0" "1440:1080:240:0" "1360:1020:300:60") # no nosso 1920×1080
lab() { echo "drawbox=x=0:y=0:w=iw:h=40:color=black@0.72:t=fill,drawtext=fontfile=$FONT:text='$1':x=12:y=3:fontsize=28:fontcolor=white"; }
for i in 0 1 2 3 4; do
  ffmpeg -v error -y -i "$Q/q${TOI[$i]}.jpg" -vf "crop=${TBOX[$i]},scale=640:480:flags=lanczos,$(lab "TOI ${TOI[$i]:2:2}.${TOI[$i]:4:1} s — ${LAB[$i]}")" "$T/t$i.png"
  ffmpeg -v error -y -i "$A/f${F[$i]}.jpg" -vf "crop=${OBOX[$i]},scale=640:480:flags=lanczos,$(lab "Antes — ${LAB[$i]}")" "$T/a$i.png"
  ffmpeg -v error -y -i "$D/f${F[$i]}.jpg" -vf "crop=${OBOX[$i]},scale=640:480:flags=lanczos,$(lab "Depois (anime expressivo) — ${LAB[$i]}")" "$T/d$i.png"
done
ffmpeg -v error -y -i "$T/t0.png" -i "$T/t1.png" -i "$T/t2.png" -i "$T/t3.png" -i "$T/t4.png" -i "$T/a0.png" -i "$T/a1.png" -i "$T/a2.png" -i "$T/a3.png" -i "$T/a4.png" \
  -i "$T/d0.png" -i "$T/d1.png" -i "$T/d2.png" -i "$T/d3.png" -i "$T/d4.png" \
  -filter_complex "[0][1][2][3][4]hstack=5[r1];[5][6][7][8][9]hstack=5[r2];[10][11][12][13][14]hstack=5[r3];[r1][r2][r3]vstack=3" -q:v 2 "$OUT"
echo "$OUT"
