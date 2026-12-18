#!/usr/bin/env bash
# Capítulos 1 a 3 em sequência: N faixas de quadros em paralelo (prioridade mínima), junção sem recodificar e a montagem
# (legenda, som). Uso, da raiz do worktree: NA_VM=1 bash grace/desenho/render-junto.sh [N=6]
set -euo pipefail
N=${1:-6}; D=$HOME/.local/share/my-hub/grace-longo-ia-jesus/pedro/amostra/v5/a
for i in $(seq 0 $((N - 1))); do
  nice -n 19 uv run -q --with pillow python grace/desenho/cap12.py a junto faixa "$i" "$N" > "$D/faixa-$i.log" 2>&1 &
done
wait
: > "$D/faixas.txt"
for i in $(seq 0 $((N - 1))); do printf "file '%s'\n" "$(realpath "$D/faixa-$(printf %02d "$i").mp4")" >> "$D/faixas.txt"; done
ffmpeg -v error -y -f concat -safe 0 -i "$D/faixas.txt" -c copy "$D/mudo-grl-pedro-cap1-a-3.mp4"
uv run -q --with pillow python grace/desenho/cap12.py a junto remontar
