#!/bin/bash
# prova.sh <segundos> <folha.jpg>: o quarto montado, com a câmera do filme (0 a 9 = novo; 20 a 29 = hoje). LUGAR=placa (padrão) | apoio · ESC=0.5 · COL=2
export TMPDIR=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/tmp; cd "$(dirname "$(realpath "$0")")/../../.." || exit 1; T=$(mktemp -d "${TMPDIR:-/tmp}/quarto.XXXX")
if [ "${LUGAR:-placa}" = placa ]; then ENTRADA=src/pecas/quarto/prova.tsx ESC=${ESC:-0.5} src/pecas/placa.sh fotos QUARTO "$1" "$T/f" || exit $?; else apoio bash -c "HOME=/tmp ENTRADA=src/pecas/quarto/prova.tsx ESC=${ESC:-0.5} ABAS=${ABAS:-3} node src/cidade/ferramentas/render.mjs fotos QUARTO $1 $T/f" 2>&1 | tail -6; fi
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py "$T/f" "$2" "${COL:-2}" "${LARG:-960}"; rm -rf "$T"; echo "$2"
