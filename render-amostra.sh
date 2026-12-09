#!/usr/bin/env bash
# Renderiza a amostra dos 2 primeiros minutos do vídeo do Lustig (quadros 0–3854), legenda até a última palavra falada.
# No notebook (rodar-no-notebook.sh não leva node_modules) liga o node_modules do worktree ricks já instalado lá.
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out
PROPS='{"ate":127.3}' ENTRY=src/ecos/index.tsx COMP=EcosLustig CONC=${CONC:-4} node scripts/render.mjs video out/amostra-2min.mp4 1 18 0-3854
