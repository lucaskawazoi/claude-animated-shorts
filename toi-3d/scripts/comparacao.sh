#!/usr/bin/env bash
# Prancha TOI / nossa versão IA / nossa versão 3D, 6 batidas (2 blocos de 3 colunas × 3 linhas).
#   bash scripts/comparacao.sh <pasta-stills-3d> <saida.jpg>
set -euo pipefail
S=$1; OUT=$2; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
TOI=/home/lucaskawazoi/.local/share/my-hub/toi/e5g/quadros
AI=/home/lucaskawazoi/.local/share/my-hub/toi/recriacao-abertura/nossa-abertura.mp4
FONT=$(dirname "$0")/../public/fonts/Baloo2-800.ttf
NAMES=(1-placa 2-relogio 3-sala 4-olhos 5-pagina 6-professor); LAB=(placa relógio sala olhos página professor)
REF=(000200 000325 000450 000950 001150 001650); AIT=(1.70 3.20 4.60 10.40 13.30 19.60)
lab() { echo "drawbox=x=0:y=0:w=iw:h=34:color=black@0.72:t=fill,drawtext=fontfile=$FONT:text='$1':x=12:y=2:fontsize=26:fontcolor=white"; }
for i in 0 1 2 3 4 5; do
  ffmpeg -v error -y -i "$TOI/q${REF[$i]}.jpg" -vf "scale=640:360,$(lab "TOI ${REF[$i]:2:2}.${REF[$i]:4:2} s — ${LAB[$i]}")" "$T/t$i.png"
  ffmpeg -v error -y -ss "${AIT[$i]}" -i "$AI" -frames:v 1 -vf "scale=640:360,$(lab "Nossa IA ${AIT[$i]} s — ${LAB[$i]}")" "$T/a$i.png"
  ffmpeg -v error -y -i "$S/${NAMES[$i]}.jpg" -vf "scale=640:360,$(lab "Nossa 2ª, 3D sem IA — ${LAB[$i]}")" "$T/d$i.png"
done
for b in 0 1; do
  o=$((b*3)); ffmpeg -v error -y -i "$T/t$o.png" -i "$T/t$((o+1)).png" -i "$T/t$((o+2)).png" -i "$T/a$o.png" -i "$T/a$((o+1)).png" -i "$T/a$((o+2)).png" \
    -i "$T/d$o.png" -i "$T/d$((o+1)).png" -i "$T/d$((o+2)).png" \
    -filter_complex "[0][1][2]hstack=3[r1];[3][4][5]hstack=3[r2];[6][7][8]hstack=3[r3];[r1][r2][r3]vstack=3,pad=iw:ih+16:0:0:color=0x15151f" "$T/b$b.png"
done
ffmpeg -v error -y -i "$T/b0.png" -i "$T/b1.png" -filter_complex "vstack" -q:v 2 "$OUT"
echo "$OUT"
