#!/bin/bash
# suspeitos-folha.sh <tpN>: em cada trecho pronto, os quadros que branco.py e agulha.py marcam, cada um entre os dois vizinhos (previa/suspeitos-N.jpg, 8 linhas por folha). Rodar uma vez com o filme todo desenhado; trecho já visto não se repete.
L=~/.local/share/my-hub/topete-ep2/linha/$1; F=~/.local/share/my-hub/topete-ep2/arte-primeiro/ferramentas/filme; O=$L/previa/suspeitos; mkdir -p "$O"
for f in $(ls "$L"/placa/trechos/*.mp4 | sort -V); do a=$(basename "$f" .mp4); [ -e "$O/$a.txt" ] && [ "$O/$a.txt" -nt "$f" ] && continue
  apoio bash -c 'set -e; O=$1; a=$2; Q=$O/q-$a; mkdir -p "$Q"; ffmpeg -v error -y -i "$3" -start_number 0 -q:v 3 "$Q/q%05d.jpg"; for m in branco agulha nitidez; do "$5" "$4/$m.py" "$Q"; done | grep -oP "^q\K\d{5}" | sort -u > "$O/$a.txt" || true
    for n in $(cat "$O/$a.txt"); do i=$((10#$n)); for k in -1 0 1; do j=$((i+k)); [ $j -lt 0 ] && j=0; g=$Q/q$(printf %05d $j).jpg; [ -e "$g" ] || g=$Q/q$n.jpg; echo "file $g"; done > "$Q/l.txt"; ffmpeg -v error -y -f concat -safe 0 -i "$Q/l.txt" -vf "scale=560:-1,tile=3x1" -frames:v 1 -q:v 4 "$O/$a-$n.jpg"; done; find "$Q" -delete' x "$O" "$a" "$f" "$F" ~/.local/share/my-hub/thumb-venv/bin/python </dev/null
  echo "$a: $(tr '\n' ' ' < "$O/$a.txt")"; done
rm -f "$L"/previa/suspeitos-*.jpg; ls "$O"/*-?????.jpg 2>/dev/null | sort -V | sed 's/^/file /' > "$O/lista.txt"; [ -s "$O/lista.txt" ] && ffmpeg -v error -y -f concat -safe 0 -i "$O/lista.txt" -vf "tile=1x8" -q:v 3 "$L/previa/suspeitos-%d.jpg"; ls "$L"/previa/suspeitos-*.jpg 2>/dev/null
