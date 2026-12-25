#!/bin/bash
# folha-inteiro.sh <tpN> [quadros por trecho=3]: folha dos trechos já desenhados de um filme inteiro (previa/inteiro-N.jpg, 48 por folha), para a gestora olhar sem esperar o filme acabar
L=~/.local/share/my-hub/topete-ep2/linha/$1; K=${2:-3}; O=$L/previa/inteiro; mkdir -p "$O"; find "$O" -name '*.jpg' -delete
i=0; for f in $(ls "$L"/placa/trechos/*.mp4 | sort -t/ -k99 -V); do a=$(basename "$f" .mp4); d=$(python3 -c "a,b=map(float,'$a'.split('-'));print(b-a)"); for k in $(seq 1 $K); do ffmpeg -v error -y -ss $(python3 -c "print($d*($k-.5)/$K)") -i "$f" -frames:v 1 -vf "scale=400:-1" -q:v 3 "$O/$(printf %04d $i).jpg" </dev/null; i=$((i+1)); done; done
rm -f "$L"/previa/inteiro-*.jpg; ffmpeg -v error -y -framerate 1 -i "$O/%04d.jpg" -vf "tile=6x8" -q:v 3 "$L/previa/inteiro-%d.jpg"; ls "$L"/previa/inteiro-*.jpg
