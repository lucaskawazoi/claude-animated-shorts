#!/bin/bash
# sala.sh <câmeras: 0,3,4> <saida.jpg>: a cantina inteira, hoje em cima e nova embaixo. SO=nova pula a de hoje · LUGAR=placa|apoio · ESC=0.5 · LARG=640
cd "$(dirname "$(realpath "$0")")/../../.." || exit 1; T=$(mktemp -d "${TMPDIR:-/tmp}/sala.XXXX"); c=${1:-0,1,2,3,4,5,6,7}; n=$(echo "$c" | tr ',' '\n' | wc -l)
N=$(echo "$c" | tr ',' '\n' | sed 's/^/10/' | paste -sd,); S=$c,$N; [ "${SO:-}" = nova ] && S=$N
if [ "${LUGAR:-placa}" = placa ]; then ENTRADA=src/pecas/cantina/index.ts ESC=${ESC:-0.5} src/pecas/placa.sh fotos SALA "$S" "$T/f" || exit $?; else apoio bash -c "HOME=/tmp ENTRADA=src/pecas/cantina/index.ts ESC=${ESC:-0.5} ABAS=${ABAS:-3} node src/cidade/ferramentas/render.mjs fotos SALA $S $T/f" 2>&1 | tail -6; fi
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py "$T/f" "$2" "$n" ${LARG:-640}; rm -rf "$T"; echo "$2"
