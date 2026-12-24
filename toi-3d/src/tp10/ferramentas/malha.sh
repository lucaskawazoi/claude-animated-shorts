#!/bin/bash
# malha.sh ids momentos saida.png
cd "$(dirname "$(realpath "$0")")/../../.."; V=${3%.png}.svg; o=$(timeout ${LIM:-150} ~/.local/bin/bun src/tp10/ferramentas/malha.ts "$1" "$V" "$2" 2>&1 | grep -E "quadros|rror"); echo "$o"; L=$(echo "$o" | grep quadros | awk '{print $NF}'); node /tmp/claude-1500/m06/png.cjs "$V" "$3" 0 $((L/270)); ls -la "$V" "$3" | awk '{print $5,$9}'; rm -f "$V"
