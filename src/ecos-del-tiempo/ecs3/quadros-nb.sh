#!/usr/bin/env bash
# Quadros parados do ECS3 no notebook (rode pela VM com scripts/rodar-no-notebook.sh <motor> -- bash src/ecos-del-tiempo/ecs3/quadros-nb.sh …):
#   bash src/ecos-del-tiempo/ecs3/quadros-nb.sh <pasta/prefixo> <quadro,quadro,…> [escala=0.4]
# rodar-no-notebook.sh não leva node_modules: liga o do worktree ricks, já instalado lá.
set -euo pipefail
cd "$(dirname "$0")/../../.."
[ -e node_modules ] || ln -sfn ~/da-vm/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts/.claude/worktrees/ricks/node_modules node_modules
CONC="${CONC:-4}" bash edt-still.sh src/ecos-del-tiempo/ecs3/index.tsx EdtEcs3 "$1" "$2" "${3:-0.4}"
