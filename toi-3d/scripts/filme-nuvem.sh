#!/usr/bin/env bash
# Roda NA máquina da nuvem (my-hub scripts/rodar-na-nuvem.sh <toi-3d> -- bash scripts/filme-nuvem.sh):
# 515 quadros em 8 faixas × CONC=4 (melhor arranjo medido no D32as_v5), emenda sem recodificar e confere a contagem.
# Outra composição: env COMP=V5Borracha TOTAL=375 OUT=out/v5-borracha-emocoes.mp4 bash scripts/filme-nuvem.sh
# Um pedaço de um filme longo (várias máquinas ao mesmo tempo): A0=1115 TOTAL=1115 = quadros 1115…2229.
set -uo pipefail
N=${FAIXAS:-8}; TOTAL=${TOTAL:-515}; A0=${A0:-0}; OUT=${OUT:-out/toi-film.mp4}; mkdir -p out/faixas; rm -f out/faixas/*
step=$(( (TOTAL + N - 1) / N )); pids=()
for i in $(seq 0 $((N-1))); do
  a=$((i*step)); b=$((a+step-1)); [ $b -ge $TOTAL ] && b=$((TOTAL-1)); [ $a -ge $TOTAL ] && break; a=$((a+A0)); b=$((b+A0))
  CONC=${CONC:-4} node scripts/render-film.mjs "out/faixas/f-$(printf %03d $a).mp4" $a $b > "out/faixas/log-$a.txt" 2>&1 & pids+=($!)
done
rc=0; for p in "${pids[@]}"; do wait $p || rc=1; done
[ $rc = 0 ] || { tail -5 out/faixas/log-*.txt; exit 1; }
for f in out/faixas/f-*.mp4; do echo "file '$(realpath "$f")'"; done > out/faixas/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i out/faixas/lista.txt -c copy "$OUT"
n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUT")
echo "quadros: $n de $TOTAL"; [ "$n" = "$TOTAL" ]
