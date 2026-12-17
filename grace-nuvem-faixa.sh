#!/bin/bash
# grace-nuvem-faixa.sh A B — renderiza os quadros A..B (inclusive) da amostra do Grace numa máquina temporária da nuvem:
# 8 renders separados × CONC=4 (arranjo medido em 12/12, features/render-na-nuvem.md do my-hub). Saída: out/f-<início>.mp4.
# Uso (do pacote enxuto): NUVEM_SESSAO=<id8> scripts/rodar-na-nuvem.sh out/grace-pacote -- bash grace-nuvem-faixa.sh 0 1112
# Depois, na VM: ffmpeg concat das faixas (ver grace/ferramentas/juntar-faixas.sh).
set -u
A=$1 B=$2 N=${N:-8}
mkdir -p out
export TMPDIR=$HOME/tmp-render REMOTION_TMP=$HOME/tmp-render; mkdir -p "$TMPDIR"
passo=$(( (B - A + N) / N ))
pids=()
for i in $(seq 0 $((N - 1))); do
  a=$((A + i * passo)); b=$((a + passo - 1)); [ $b -gt $B ] && b=$B; [ $a -gt $B ] && break
  ENTRY=src/grace/index.tsx COMP=GraceAmostra CONC=4 node scripts/render.mjs video "out/f-$(printf %05d $a).mp4" 1 18 "$a-$b" > "out/log-$a.txt" 2>&1 &
  pids+=($!)
done
falhou=0
for p in "${pids[@]}"; do wait "$p" || falhou=1; done
rm -rf "$TMPDIR"
ls -la out/
exit $falhou
