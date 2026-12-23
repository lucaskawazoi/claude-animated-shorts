#!/bin/bash
# foto.sh <COMP> <seg,seg|de-até@n> <nome> [colunas=3] [largura=640]: fotos na máquina de apoio → topete-ep2/cidade/teste/<nome>.jpg (folha) e <nome>/ (soltas). LEVE=1 ESC=0.5 ABAS=6
B=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/cidade/teste; O=$B/$3; rm -rf "$O"; mkdir -p "$O"; cd "$(dirname "$(realpath "$0")")/../../.." || exit 1
apoio bash -c "HOME=/tmp LEVE=$LEVE ESC=${ESC:-0.5} ABAS=${ABAS:-6} node src/cidade/ferramentas/render.mjs fotos $1 $2 $O" 2>&1 | grep -v "^pacote" | tail -${LINHAS:-14}
/home/lucaskawazoi/.local/share/my-hub/thumb-venv/bin/python /home/lucaskawazoi/.local/share/my-hub/topete-ep2/grade.py $O $B/$3.jpg ${4:-3} ${5:-640}; echo $B/$3.jpg
