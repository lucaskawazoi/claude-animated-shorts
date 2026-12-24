#!/bin/bash
# liga.sh <tag>: mantém um estúdio de pé numa máquina de apoio; se ela cair, abre outro. Desligar todos: criar pedidos/PARAR
D="$(cd "$(dirname "$(realpath "$0")")" && pwd)"; A=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio
declare -A M=([a]=211136 [b]=211517 [c]=230451 [d]=231532 [e]=231832) # um estúdio por máquina (id da Central, 24/12); máquina trocada: mude aqui ou EM=
while [ ! -e $A/pedidos/PARAR ]; do APOIO_NAO=0 APOIO_EM=${EM:-${M[$1]:+apoio-1223-${M[$1]}}} apoio env TAG=$1 N=${N:-4} node $D/estudio.mjs >> $A/maq-$1.log 2>&1; sleep 5; done
