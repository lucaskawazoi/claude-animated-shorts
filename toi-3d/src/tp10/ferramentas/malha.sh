#!/bin/bash
# malha.sh ids momentos saida.png
cd /home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts--tp10/toi-3d; V=${3%.png}.svg; o=$(timeout 150 ~/.local/bin/bun /tmp/tp10sub/previa2.ts "$1" "$V" "$2" 2>&1 | grep -E "quadros|rror"); echo "$o"; L=$(echo "$o" | grep quadros | awk '{print $NF}'); node /tmp/claude-1500/m06/png.cjs "$V" "$3" 0 $((L/270)); ls -la "$V" "$3" | awk '{print $5,$9}'; rm -f "$V"
