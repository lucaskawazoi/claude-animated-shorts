#!/bin/bash
# ver.sh "x,y,z,ax,ay,az,fov,hora[,t[,arte]]; …" <nome> [colunas=2] [largura=960]: vistas da cidade → topete-ep2/cidade/teste/<nome>.jpg (folha) e <nome>/ (soltas). Quem fotografa é o estúdio (máquinas de apoio, navegador já aberto).
#   HOJE=1 = a de hoje e a nova, na ordem · ARTE=1|2 (se a vista não disser) · CHEIO=1 sombra final · LEVE=1 · W=1920 H=1080 · PLACA=1 = placa do notebook, como antes
B=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/cidade/teste; O=$B/$2; D="$(dirname "$(realpath "$0")")"; cd "$D/../../.." || exit 1
if [ "${PLACA:-0}" = 1 ]; then rm -rf "$O"; export ESC=${ESC:-0.5} LEVE LINHAS=${LINHAS:-6}; "$D/placa.sh" vista VISTA "$1" "$O" && /home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py $O $B/$2.jpg ${3:-2} ${4:-960}
else ids=$(echo "$1" | tr -d ' ' | tr ',' ':' | tr ';' ','); mkdir -p "$O"; ALVO=src/cidade/estudio.tsx COLS=${3:-2} LARG=${4:-960} SOLTAS="$O" ESPERA=${ESPERA:-1500} bash src/pecas/estudio/ver.sh "$ids" "$B/$2.jpg"; fi; echo $B/$2.jpg
