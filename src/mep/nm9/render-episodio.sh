#!/usr/bin/env bash
# Renderiza o episódio inteiro do «Nesse mundo» 9 (NM9Episodio, 88,0 s, sem som) em out/nm9/episodio-mudo.mp4.
# No notebook do Lucas, na placa, pelo portão de temperatura (como a amostra):
#   cd /home/lucaskawazoi/development/my-hub && NB_VAGA=livre scripts/rodar-no-notebook.sh <pasta do motor> -- bash src/mep/placa-por-temperatura.sh bash src/mep/nm9/render-episodio.sh
# Notebook fora do ar (saída 3/4): na VM, NA_VM=1 CONC=2 nice -n 19 bash src/mep/nm9/render-episodio.sh (≈ 1 h).
# O som entra depois, na VM: videos/nesse-mundo/ep9-elogiou-levou/mix_episodio.py + ffmpeg.
set -e
[ -e node_modules ] || ln -s ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
mkdir -p out/nm9
ENTRY=src/mep/nm9/episodio.tsx COMP=NM9Episodio CONC=${CONC:-6} node scripts/render.mjs video out/nm9/episodio-mudo.mp4 1 18
