#!/usr/bin/env bash
# Refaz capítulos já renderizados (apaga o mp4 antigo deles e chama render-v2.sh). Uso: bash render-v2-refaz.sh 1 3 7 …
set -e
for n in "$@"; do rm -f out/v2/capv$n.mp4 out/v2/capv$n.part.mp4; done
bash render-v2.sh "$@"
