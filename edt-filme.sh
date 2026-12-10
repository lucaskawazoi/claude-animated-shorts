#!/usr/bin/env bash
# Renderiza o filme do ECR2 (Alcatraz) por capítulo: um mp4 mudo por capítulo em out/ecr2/filme/capN.mp4, e junta tudo em
# out/ecr2/filme.mp4 (concat sem recodificar: todos saem do mesmo codificador).
#   bash edt-filme.sh            os 10 capítulos (pula o que já existe) e junta
#   bash edt-filme.sh 3 7        só esses (apague antes out/ecr2/filme/capN.mp4 do que mudou) e junta
# Capítulo N = quadros de ceil(a·30) a ceil(b·30)−1, com a/b de B abaixo (os tempos de src/ecos-del-tiempo/ecr2/capN.tsx).
# Pelo notebook (placa de 19h às 10h): scripts/rodar-no-notebook.sh <este worktree> -- bash edt-filme.sh
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
export REMOTION_TMP="${REMOTION_TMP:-$HOME/.cache/edt-render/f-$$}"; export TMPDIR="$REMOTION_TMP"; mkdir -p "$REMOTION_TMP"
trap 'rm -rf "$REMOTION_TMP"' EXIT
O=out/ecr2/filme; mkdir -p $O
B=(0 55.5 108.22 158.99 198.25 263.78 312.99 360.51 436.19 495.46 602)
for n in ${*:-0 1 2 3 4 5 6 7 8 9}; do
  [ -s $O/cap$n.mp4 ] && { echo "cap$n já existe"; continue; }
  ini=$(python3 -c "import math; print(math.ceil(${B[$n]}*30 - 1e-6))"); fim=$(python3 -c "import math; print(math.ceil(${B[$((n+1))]}*30 - 1e-6) - 1)")
  echo "cap$n: quadros $ini-$fim"
  ENTRY=src/ecos-del-tiempo/ecr2/filme.tsx COMP=EdtEcr2Filme CONC=${CONC:-6} node scripts/render.mjs video $O/cap$n.part.mp4 1 18 $ini-$fim
  mv $O/cap$n.part.mp4 $O/cap$n.mp4
done
for n in 0 1 2 3 4 5 6 7 8 9; do [ -s $O/cap$n.mp4 ] || { echo "falta cap$n: não junto"; exit 0; }; done
for n in 0 1 2 3 4 5 6 7 8 9; do echo "file 'cap$n.mp4'"; done > $O/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i $O/lista.txt -c copy out/ecr2/filme.mp4
echo "ok out/ecr2/filme.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 out/ecr2/filme.mp4) s)"
