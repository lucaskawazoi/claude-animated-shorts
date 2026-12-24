#!/usr/bin/env bash
# placa.sh fotos|filme|vista … (os mesmos argumentos de render.mjs): a cidade na placa do notebook. É o `placa.sh` das peças (fila única, texturas guardadas lá), com a entrada da cidade.
#   ESC=1 ABAS=2 ./placa.sh filme VOO1 0 28 /caminho/voo1-mudo.mp4        LEVE=1 ./placa.sh fotos VOO1 0-28@2 /caminho/pasta
# Sai 3 se o notebook não responde: use `apoio`.
ENTRADA="${ENTRADA:-src/cidade/index.ts}" exec bash "$(dirname "$(realpath "$0")")/../../pecas/placa.sh" "$@"
