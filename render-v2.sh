#!/usr/bin/env bash
# Renderiza capítulos do vídeo do Lustig (roteiro v2), um mp4 mudo por capítulo em out/v2/capvN.mp4.
#   bash render-v2.sh 1 2 3 …        (sem argumento: os 10)
# Capítulo = quadros de ceil(a·30) a ceil(b·30)−1, os mesmos cortes de src/ecos/index-v2.tsx; depois junta com concat sem
# recodificar (todos saem do mesmo codificador). Pelo notebook: scripts/rodar-no-notebook.sh <este worktree> -- bash render-v2.sh …
# (rodar-no-notebook.sh não leva node_modules: liga o do worktree ricks já instalado lá).
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/v2
B=(0 32.16 87.44 141.18 191.18 249.44 287.74 348.82 412.38 456.65 510)
CAPS=${*:-1 2 3 4 5 6 7 8 9 10}
for n in $CAPS; do
  ini=$(python3 -c "import math; print(math.ceil(${B[$((n-1))]}*30 - 1e-6))"); fim=$(python3 -c "import math; print(math.ceil(${B[$n]}*30 - 1e-6) - 1)")
  [ -s out/v2/capv$n.mp4 ] && { echo "capv$n já existe"; continue; }
  echo "capv$n: quadros $ini-$fim"
  ENTRY=src/ecos/index-v2.tsx COMP=EcosLustigV2 CONC=${CONC:-6} node scripts/render.mjs video out/v2/capv$n.part.mp4 1 18 $ini-$fim
  mv out/v2/capv$n.part.mp4 out/v2/capv$n.mp4
done
