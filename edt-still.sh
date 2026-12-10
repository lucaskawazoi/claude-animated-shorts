#!/usr/bin/env bash
# Quadros parados de um episódio do Ecos em camadas, na VM (de dia a placa do notebook é do Lucas; filme inteiro vai para lá).
#   bash edt-still.sh <entrada.tsx> <Composição> <pasta/prefixo> <quadro,quadro,…> [escala=0.4]      (quadro = segundo × 30)
# Uma chamada empacota o projeto uma vez: peça todos os quadros de uma prancha na mesma chamada.
# Temporário próprio e apagado no fim (cada pacote copia public/; em 09/12 dez montadores encheram o /tmp da VM).
set -euo pipefail
cd "$(dirname "$0")"
T="$HOME/.cache/edt-render/still-$$"; mkdir -p "$T" "$(dirname "$3")"
trap 'rm -rf "$T"' EXIT
[ -n "${PROPS-}" ] || PROPS='{}'
export NA_VM=1 PROPS CONC="${CONC:-2}" REMOTION_TMP="$T" TMPDIR="$T"
ENTRY="$1" COMP="$2" node scripts/render.mjs still "$3" "$4" "${5:-0.4}"
