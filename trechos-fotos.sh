#!/usr/bin/env bash
# Renderiza só os 6 trechos com o cartão «FOTO REAL» (src/ecos/evidencias.tsx) para encaixar por cima do filme pronto.
# Quadros = [ceil(a·30) − 3, ceil(b·30) + 3] de cada cartão; fora do cartão o quadro é idêntico ao do capítulo.
set -e
mkdir -p out/v2/fotos
ENTRY=src/ecos/index-v2.tsx COMP=EcosLustigV2 CONC=${CONC:-3} nice -n 15 node scripts/render.mjs video out/v2/fotos/trecho.mp4 1 18 \
  99-272,596-690,9817-9933,10877-11001,12540-12642,14259-14336
