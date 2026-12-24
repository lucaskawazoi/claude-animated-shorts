#!/bin/bash
# liga.sh <tag>: mantém um estúdio de pé numa máquina de apoio; se ela cair, abre outro. Desligar todos: criar pedidos/PARAR
D="$(cd "$(dirname "$(realpath "$0")")" && pwd)"; A=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio
while [ ! -e $A/pedidos/PARAR ]; do APOIO_NAO=0 apoio env TAG=$1 N=${N:-4} node $D/estudio.mjs >> $A/maq-$1.log 2>&1; sleep 5; done
