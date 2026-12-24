#!/bin/bash
# previa.sh "<ids ou prefixo*>" [momentos] <saida.png>
cd "$(dirname "$(realpath "$0")")/../../.." && S=$(realpath -m "$3") && V=${S%.png}.svg && L=$(~/.local/bin/bun src/tp10/ferramentas/previa.ts "$1" "$V" "$2" 2>&1 | grep -E "quadros|rror" | tee /dev/stderr | grep -o "[0-9]* [0-9]*$" | cut -d" " -f2) && node /tmp/claude-1500/m06/png.cjs "$V" "$S" 0 $((L / 270)) && rm -f "$V"
