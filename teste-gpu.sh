#!/usr/bin/env bash
# Teste curto: 60 quadros do capítulo 1 (os que levaram 560 s no processador) com a placa do notebook (RENDER_GPU=1).
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out
echo "RENDER_GPU=${RENDER_GPU:-} DISPLAY=${DISPLAY:-}"
ENTRY=src/ecos/index-v2.tsx COMP=EcosLustigV2 CONC=${CONC:-6} node scripts/render.mjs video out/teste-gpu.mp4 1 18 180-239
