#!/usr/bin/env bash
# partes.sh <COMP> <cortes: 0,7,14,21> <pasta> [saida.mp4]: rende o filme em pedaços na placa (com pausa entre eles, para o notebook não esquentar) e cola sem recodificar.
# Pedaço que já existe na pasta não refaz: apague só o que mudou. Placa quente ou ocupada: tenta de novo a cada 2 min; depois de TENTA vezes (padrão 6) vai para a máquina de apoio.
set -u; D="$(dirname "$(realpath "$0")")"; cd "$D/../../.." || exit 1; C=$1; IFS=, read -ra T <<< "$2"; P=$3; mkdir -p "$P"; export ESC=${ESC:-1} CRF=${CRF:-19}; L=$(mktemp)
for ((i = 0; i + 1 < ${#T[@]}; i++)); do a=${T[$i]}; b=${T[$((i + 1))]}; f=$P/$a-$b.mp4; echo "file '$f'" >> "$L"; [ -s "$f" ] && continue
  for k in $(seq 1 "${TENTA:-6}"); do "$D/placa.sh" filme "$C" "$a" "$b" "$f" 2>&1 | tail -2; [ -s "$f" ] && break; sleep "${PAUSA:-120}"; done
  [ -s "$f" ] || apoio bash -c "HOME=/tmp ESC=$ESC CRF=$CRF node src/cidade/ferramentas/render.mjs filme $C $a $b $f" 2>&1 | tail -2
  [ -s "$f" ] || { echo "FALTOU $f"; exit 1; }; echo "feito $a-$b $(date +%H:%M:%S)"; sleep "${ESFRIA:-45}"
done
[ -n "${4:-}" ] && ffmpeg -v error -y -f concat -safe 0 -i "$L" -c copy "$4" && ls -la "$4"; rm -f "$L"
