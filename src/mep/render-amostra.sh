#!/usr/bin/env bash
# Renderiza a prova em pé do Mundo em Peças (MepTeste, 8 s) em out/mep-teste/amostra.mp4. Feito para o notebook do Lucas
# (vídeo nunca na VM):
#   cd /home/lucaskawazoi/development/my-hub && scripts/rodar-no-notebook.sh <pasta do motor> -- bash src/mep/render-amostra.sh
# rodar-no-notebook.sh não leva node_modules: liga o do worktree ricks já instalado lá. Episódio de verdade: copie e troque
# ENTRY/COMP/saída (e o intervalo de quadros, se for um trecho: … video <saida.mp4> 1 18 <ini>-<fim>).
# (Cópia de src/quempaga/render-amostra.sh do ramo camadas/quempaga, commit em ORIGEM-quempaga.txt.)
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/mep-teste
ENTRY=src/mep/index.tsx COMP=MepTeste CONC=${CONC:-6} node scripts/render.mjs video out/mep-teste/amostra.mp4 1 18
