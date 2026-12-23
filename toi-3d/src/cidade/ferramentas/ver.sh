#!/bin/bash
# ver.sh "x,y,z,ax,ay,az,fov,hora[,t]; …" <nome> [colunas=2] [largura=960]: vistas da cidade → topete-ep2/cidade/teste/<nome>.jpg. Padrão: placa do notebook (PLACA=0 = máquina de apoio). ESC=1 LEVE=1
B=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/cidade/teste; O=$B/$2; D="$(dirname "$(realpath "$0")")"; rm -rf "$O"; cd "$D/../../.." || exit 1; export ESC=${ESC:-0.5} LEVE LINHAS=${LINHAS:-6}
if [ "${PLACA:-1}" = 0 ] || ! "$D/placa.sh" vista VISTA "$1" "$O"; then mkdir -p "$O"; apoio bash -c "HOME=/tmp LEVE=$LEVE ESC=$ESC ABAS=${ABAS:-4} node src/cidade/ferramentas/render.mjs vista VISTA '$1' $O" 2>&1 | tail -$LINHAS; fi
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py $O $B/$2.jpg ${3:-2} ${4:-960}; echo $B/$2.jpg
