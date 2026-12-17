#!/usr/bin/env bash
# Junta as faixas da nuvem (out/f-*.mp4, mudas, mesma codificação) e põe a mistura: juntar-faixas.sh <pasta-out> <mix.wav> <final.mp4>
set -euo pipefail
O=$(realpath "$1"); MIX=$2; FINAL=$3
ls "$O"/f-*.mp4 | sort | sed "s#^#file '#; s#\$#'#" > "$O/lista.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$O/lista.txt" -c copy "$O/mudo.mp4"
ffmpeg -v error -y -i "$O/mudo.mp4" -i "$MIX" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -ac 2 -shortest -movflags +faststart "$FINAL"
ffprobe -v error -show_entries format=duration:stream=codec_name,nb_frames -of compact "$FINAL"
