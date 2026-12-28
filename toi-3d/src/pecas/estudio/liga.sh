#!/bin/bash
# liga.sh <tag>: mantém um estúdio de pé numa máquina de apoio; se ela cair, abre outro. Desligar todos: criar pedidos/PARAR
D="$(cd "$(dirname "$(realpath "$0")")" && pwd)"; A=/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio
declare -A M=([a]=1224-083852 [b]=1224-083241 [c]=1224-091002 [d]=1223-231532 [e]=1224-081104) # um estúdio por máquina (`apoio --estado`, 24/12 9h31); máquina trocada: mude aqui ou EM=
# sem máquina pronta (teto do dia), espera: rodando na VM ele abria 3 navegadores e levou a carga a 208 (26/12)
while [ ! -e $A/pedidos/PARAR ]; do apoio --estado | grep -q pronta || { sleep 60; continue; }; APOIO_NAO=0 APOIO_EM=${EM:-${M[$1]:+apoio-${M[$1]}}} apoio env TAG=$1 N=${N:-4} node $D/estudio.mjs >> $A/maq-$1.log 2>&1; sleep 5; done
