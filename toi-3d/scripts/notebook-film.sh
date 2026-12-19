#!/usr/bin/env bash
# Roda NO notebook (my-hub scripts/rodar-no-notebook.sh <toi-3d> -- bash scripts/notebook-film.sh): liga o node_modules
# compartilhado que já está lá (worktree ricks) e renderiza na placa só se o portão de temperatura deixar agora
# (espera no máximo 30 s; quente ou carregado sai 75 sem renderizar, e o filme vai à nuvem: scripts/filme-nuvem.sh).
# Outra composição: COMP=V5Emocoes OUT=out/v5-emocoes.mp4 A=0 B=374 bash scripts/notebook-film.sh
set -uo pipefail
NM=$HOME/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules
[ -d "$NM/@remotion/three" ] || { echo "sem node_modules no notebook" >&2; exit 76; }
[ -e node_modules ] || ln -s "$NM" node_modules; mkdir -p out
CAMADAS_ESPERA_MAX=${CAMADAS_ESPERA_MAX:-30} CAMADAS_PASSO=10 bash scripts/placa-por-temperatura.sh env GL=${GL:-angle} CONC=${CONC:-3} COMP=${COMP:-ToiFilm} node scripts/render-film.mjs ${OUT:-out/toi-film.mp4} ${A:-0} ${B:-514}
