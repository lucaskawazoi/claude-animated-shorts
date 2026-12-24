#!/bin/bash
# prova.sh <lugar,lugar…> <folha.jpg>: o quarto montado, com a câmera do filme, no estúdio (nomes na lista TAKES de prova.tsx). HOJE=1 · CHEIO=1 · COLS=2
ALVO=src/pecas/quarto/prova.tsx COLS=${COLS:-2} exec "$(dirname "$(realpath "$0")")/../estudio/ver.sh" "$@"
