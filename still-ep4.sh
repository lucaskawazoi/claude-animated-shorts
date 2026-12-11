#!/usr/bin/env bash
# Quadros parados do ep. 4 do Küster Konrad na VM, UM render por vez (trava), empacotando SÓ o capítulo pedido
# (assim o arquivo de outro montador, a meio de uma edição, não derruba o seu render).
#   bash still-ep4.sh <cap 1-6|filme> <pasta/prefixo> <quadro,quadro,…> [escala=0.4]     quadro = segundo × 30 (do filme inteiro)
set -euo pipefail
cap=$1; pre=$2; quadros=$3; esc=${4:-0.4}
AQUI=$(cd "$(dirname "$0")" && pwd)
[ "$cap" = filme ] && ENTRADA=src/glaube/ep4/index.tsx || ENTRADA=src/glaube/ep4/so-cap$cap.tsx
mkdir -p ~/.local/share/my-hub/glaube-de/camadas/tmp
exec flock ~/.local/share/my-hub/glaube-de/camadas/tmp/still-ep4.lock \
  env NA_VM=1 CONC=2 ENTRY=$ENTRADA COMP=KonradEp4 bash "$AQUI/render-glaube.sh" still "$pre" "$quadros" "$esc"
