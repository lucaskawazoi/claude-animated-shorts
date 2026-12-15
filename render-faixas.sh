#!/usr/bin/env bash
# Renderiza os quadros A…Z de um episódio em B faixas paralelas (CONC=4 cada) e emenda num mp4. Feito para rodar DENTRO de uma
# máquina da nuvem: scripts/rodar-na-nuvem.sh --horas 2 <motor> -- env ENTRY=… COMP=… bash render-faixas.sh A Z out/parte.mp4 [B=8]
# (8 × CONC=4 é o arranjo medido em features/render-na-nuvem.md: ≈ 1,4 quadro/s numa D32as_v5.)
set -euo pipefail
A=$1; Z=$2; SAI=$3; B=${4:-8}
d=out/faixas-$A-$Z; mkdir -p "$d"; rm -f "$d"/*.mp4
FX=$(python3 -c "a,z,b=$A,$Z,$B; n=z-a+1; s=[a+round(i*n/b) for i in range(b+1)]; print(' '.join(f'{s[i]}-{s[i+1]-1}' for i in range(b)))")
i=0; for r in $FX; do i=$((i+1)); CONC=4 bash render-glaube.sh video "$d/b$(printf %02d $i).mp4" "$r" > "$d/b$i.log" 2>&1 & done; wait
for f in "$d"/b*.mp4; do echo "file '$(basename "$f")'"; done > "$d/lista.txt"
[ "$(grep -c . "$d/lista.txt")" = "$B" ] || { echo "faltou faixa: $(cat "$d/lista.txt")" >&2; tail -3 "$d"/b*.log >&2; exit 1; }
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$d/lista.txt" -c copy "$SAI"
echo "$SAI: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$SAI") quadros (esperado $((Z - A + 1)))"
