#!/usr/bin/env bash
# Renderiza o filme de um episódio do Ecos em camadas por capítulo: um mp4 mudo por capítulo em out/<ep>/filme/capN.mp4,
# e junta tudo em out/<ep>/filme.mp4 (concat sem recodificar: todos saem do mesmo codificador).
#   EP=ecr3 bash edt-filme.sh          todos os capítulos (pula o que já existe) e junta   (EP padrão: ecr2)
#   EP=ecr3 bash edt-filme.sh 3 7      só esses (apague antes out/<ep>/filme/capN.mp4 do que mudou) e junta
# Capítulo N = quadros de ceil(a·30) a ceil(b·30)−1, com a/b de B abaixo (os tempos de src/ecos-del-tiempo/<ep>/capN.tsx).
# Pelo notebook (placa de 19h às 10h): scripts/rodar-no-notebook.sh <este worktree> -- env EP=ecr3 bash edt-filme.sh
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
export REMOTION_TMP="${REMOTION_TMP:-$HOME/.cache/edt-render/f-$$}"; export TMPDIR="$REMOTION_TMP"; mkdir -p "$REMOTION_TMP"
trap 'rm -rf "$REMOTION_TMP"' EXIT
EP=${EP:-ecr2}
case $EP in
  ecr2) B=(0 55.5 108.22 158.99 198.25 263.78 312.99 360.51 436.19 495.46 602); COMPF=EdtEcr2Filme ;;
  ecr3) B=(0 41.05 92.77 152.05 202.33 258.65 338.75 409.22 495.35 558 641.57 710); COMPF=EdtEcr3Filme ;;
  *) echo "episódio desconhecido: $EP"; exit 2 ;;
esac
TODOS=$(seq 0 $(( ${#B[@]} - 2 )))
O=out/$EP/filme; mkdir -p $O
for n in ${*:-$TODOS}; do
  [ -s $O/cap$n.mp4 ] && { echo "cap$n já existe"; continue; }
  ini=$(python3 -c "import math; print(math.ceil(${B[$n]}*30 - 1e-6))"); fim=$(python3 -c "import math; print(math.ceil(${B[$((n+1))]}*30 - 1e-6) - 1)")
  echo "cap$n: quadros $ini-$fim"
  ENTRY=src/ecos-del-tiempo/$EP/filme.tsx COMP=$COMPF CONC=${CONC:-6} node scripts/render.mjs video $O/cap$n.part.mp4 1 18 $ini-$fim
  mv $O/cap$n.part.mp4 $O/cap$n.mp4
done
for n in $TODOS; do [ -s $O/cap$n.mp4 ] || { echo "falta cap$n: não junto"; exit 0; }; done
for n in $TODOS; do echo "file 'cap$n.mp4'"; done > $O/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i $O/lista.txt -c copy out/$EP/filme.mp4
echo "ok out/$EP/filme.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$EP/filme.mp4) s)"
