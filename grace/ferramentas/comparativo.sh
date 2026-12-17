#!/usr/bin/env bash
# Lado a lado para o Lucas comparar a edição: o Lumiverb (Short em pé, sem som) à esquerda e a nossa amostra à direita,
# com o som da nossa. comparativo.sh <lumiverb.mp4> <nossa.mp4> <saida.mp4> [segundos=37.1]
set -euo pipefail
L=$1; N=$2; S=$3; D=${4:-37.1}
FONTE=$(dirname "$0")/../../public/grace/fonts/Anton-Regular.ttf
ffmpeg -v error -y -t "$D" -i "$L" -t "$D" -i "$N" -filter_complex "
  color=c=0x0b0806:s=1920x1080:d=$D[bg];
  [0:v]scale=-2:1000,setsar=1[l];
  [1:v]scale=1240:-2,setsar=1[n];
  [bg][l]overlay=x=40:y=60:shortest=1[a];
  [a][n]overlay=x=640:y=(1080-h)/2+20[b];
  [b]drawtext=fontfile=$FONTE:text='LUMIVERB (original)':x=40+(562-tw)/2:y=14:fontsize=34:fontcolor=white,
     drawtext=fontfile=$FONTE:text='GRACE · ep. 1 Pedro · v4':x=640+(1240-tw)/2:y=150:fontsize=34:fontcolor=0xffd84a[v]" \
  -map "[v]" -map 1:a -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$S"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$S"
