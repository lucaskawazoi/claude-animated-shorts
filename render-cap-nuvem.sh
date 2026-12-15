#!/usr/bin/env bash
# Renderiza UM capítulo do ep. 7 na máquina da nuvem já ligada (IP em ~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem-ip),
# em B faixas paralelas (padrão 8 × CONC=4, o arranjo medido em features/render-na-nuvem.md), emenda as faixas e traz o mp4.
#   bash render-cap-nuvem.sh <cap 1-6> [faixas=8]   → ~/.local/share/my-hub/glaube-de/camadas/saida/ep${EP:-7}/caps/ep7-c<N>.mp4
# Quadros do capítulo = Q[N-1] … Q[N]-1 de src/glaube/ep${EP:-7}/comum.tsx (o último capítulo vai até o fim do filme).
set -euo pipefail
N=$1; B=${2:-8}
AQUI=$(cd "$(dirname "$0")" && pwd)
IP=$(cat ~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem-ip)
K=~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem.known_hosts
S="ssh -i $HOME/.ssh/id_render_nuvem -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=$K -o ConnectTimeout=10 -o ServerAliveInterval=20"
read -r A Z < <(python3 -c "import re,sys; q=list(map(int,re.search(r'export const Q = \[([^\]]*)\]',open('$AQUI/src/glaube/ep${EP:-7}/comum.tsx').read()).group(1).split(','))); print(q[$N-1], q[$N]-1)")
FX=$(python3 -c "a,z,b=$A,$Z,$B; n=z-a+1; s=[a+round(i*n/b) for i in range(b+1)]; print(' '.join(f'{s[i]}-{s[i+1]-1}' for i in range(b)))")
echo "cap $N: quadros $A–$Z em $B faixas: $FX" >&2
rsync -a -e "$S" "$AQUI/src/glaube/" maquina@$IP:trabalho/src/glaube/
rsync -a -e "$S" "$AQUI/public/glaube/" maquina@$IP:trabalho/public/glaube/
$S maquina@$IP "cd trabalho && mkdir -p out/e${EP:-7}c$N && rm -f out/e${EP:-7}c$N/*.mp4 && i=0; for r in $FX; do i=\$((i+1)); \
  CONC=4 ENTRY=src/glaube/ep${EP:-7}/so-cap$N.tsx COMP=KonradEp${EP:-7} bash render-glaube.sh video out/e${EP:-7}c$N/b\$(printf %02d \$i).mp4 \$r > out/e${EP:-7}c$N/b\$i.log 2>&1 & done; wait; \
  ls out/e${EP:-7}c$N/b*.mp4 | wc -l; for f in out/e${EP:-7}c$N/b*.mp4; do echo \"file '\$(basename \$f)'\"; done > out/e${EP:-7}c$N/lista.txt; \
  cd out/e${EP:-7}c$N && ffmpeg -nostdin -v error -y -f concat -safe 0 -i lista.txt -c copy ../ep${EP:-7}-c$N.mp4 && ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 ../ep${EP:-7}-c$N.mp4"
D=~/.local/share/my-hub/glaube-de/camadas/saida/ep${EP:-7}/caps; mkdir -p "$D"
rsync -a -e "$S" maquina@$IP:trabalho/out/ep${EP:-7}-c$N.mp4 "$D/"
echo "esperado: $((Z - A + 1)) quadros · $D/ep${EP:-7}-c$N.mp4"
