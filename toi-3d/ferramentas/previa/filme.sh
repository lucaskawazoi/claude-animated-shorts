#!/bin/bash
# prévia em movimento: [R=worktree/toi-3d PAS=tpN] filme.sh <módulo> <de> <até> <q/s> <pasta> [processos=6]. Ver LEIA.md
cd "$(dirname "$(realpath "$0")")"; mkdir -p "$5"; V="MOD=$1 CID=${CID-1} W=${W:-480} PAS=${PAS:-tp2b} R=${R:-/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts--tp2b/toi-3d}"; N=${6:-6}
for i in 1 2 3 4 5 6; do apoio nice -n 12 bash -c "for k in \$(seq 0 $((N - 1))); do $V bun previa.ts filme $2 $3 $4 $5 \$k $N > $5/w\$k.log 2>&1 & done; wait" && break; sleep 60; done; ls "$5" | grep -c png
