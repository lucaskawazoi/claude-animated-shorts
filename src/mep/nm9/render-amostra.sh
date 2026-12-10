#!/usr/bin/env bash
# Renderiza a amostra do «Nesse mundo» 9 (NM9Amostra, 40,4 s, sem som) em out/nm9/amostra-mudo.mp4. Feito para o notebook do
# Lucas, na placa, depois das 19h, na fila das amostras (uma por vez):
#   cd /home/lucaskawazoi/development/my-hub && NB_VAGA=livre scripts/rodar-no-notebook.sh <pasta do motor> -- flock /tmp/camadas-placa.lock bash src/mep/nm9/render-amostra.sh
# O som entra depois, na VM: videos/nesse-mundo/ep9-elogiou-levou/mix_amostra.py + ffmpeg (-c:v copy).
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/nm9
ENTRY=src/mep/nm9/index.tsx COMP=NM9Amostra CONC=${CONC:-6} node scripts/render.mjs video out/nm9/amostra-mudo.mp4 1 18
