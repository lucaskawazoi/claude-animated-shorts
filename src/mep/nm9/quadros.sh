#!/usr/bin/env bash
# Quadros parados no palco (meia escala). Uso, de qualquer pasta:
#   bash quadros.sh <entrada.tsx relativa a src/mep/nm9> <composição> <prefixo de saída absoluto> <quadros a,b,c> '<props json>' <subpasta do tmp>
#   ex.: bash quadros.sh index-c.tsx NM9C /…/tmp/quadros/nm9-c/f 503,540,769 '{"zonas":true}' c
# Junte todos os quadros numa chamada (cada chamada empacota o projeto: 75–110 s). Uma chamada por vez. Nada de .mp4 aqui.
set -e
# regra da frente (10/12 15h20): no máximo UM render de quadros por sessão na VM → os montadores passam um por vez
exec 9>/tmp/mep-quadros.lock; flock 9
cd "$(dirname "$0")/../../.."
T=/home/lucaskawazoi/.cache/mep-camadas/tmp/$6
mkdir -p "$T" "$(dirname "$3")"
t0=$(date +%s)
NA_VM=1 TMPDIR="$T" REMOTION_TMP="$T" PROPS="$5" ENTRY="src/mep/nm9/$1" COMP="$2" CONC=2 timeout 1500 node scripts/render.mjs still "$3" "$4" 0.5
rm -rf "$T"
echo "total $(( $(date +%s) - t0 )) s"
