#!/usr/bin/env bash
# Renderiza a prova em pé (QuemPagaTeste, 9 s) em out/quempaga-teste/amostra.mp4. Feito para o notebook do Lucas:
#   cd /home/lucaskawazoi/development/my-hub && scripts/rodar-no-notebook.sh \
#     /home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/quempaga-camadas -- bash src/quempaga/render-amostra.sh
# rodar-no-notebook.sh não leva node_modules: liga o do worktree ricks já instalado lá. Episódio de verdade: copie e troque
# ENTRY/COMP/saída (e o intervalo de quadros, se for um trecho: … video <saida.mp4> 1 18 <ini>-<fim>).
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/quempaga-teste
ENTRY=src/quempaga/index.tsx COMP=QuemPagaTeste CONC=${CONC:-6} node scripts/render.mjs video out/quempaga-teste/amostra.mp4 1 18
