#!/usr/bin/env bash
# bash prever.sh <arquivo.tsx em nm9> <export> <tempos a,b,c> <saida.jpg>
set -e
cd "$(dirname "$0")/../../.."
J=/home/lucaskawazoi/development/my-hub/.claude/worktrees/mundo-em-pecas-camadas/tmp/quadros/nm9-ab/prever.json
bun src/mep/nm9/prever.ts "src/mep/nm9/$1" "$2" "$3" > "$J"
uv run -q --with pillow python -I src/mep/nm9/prever.py "$J" "$4"
