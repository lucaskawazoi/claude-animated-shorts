#!/bin/bash
# apaga.sh <tpN> <pasta> <de s> <até s>: joga fora os quadros do trecho, aqui e na máquina, para o filme.sh refazer
L=$HOME/.local/share/my-hub/topete-ep2/linha/$1; IP=$(cat "$L/maquina/ip" 2>/dev/null); N=$(python3 -c "import math,sys; a,b=map(float,sys.argv[1:]); print(' '.join(f'q{f:05d}.jpg' for f in range(math.ceil(a*25),math.ceil(b*25))))" $3 $4)
cd "$L/quadros/$2" || exit 1; rm -f $N
[ -n "$IP" ] && ssh -i $HOME/.ssh/id_render_nuvem -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=/tmp/$1-hosts maquina@$IP "cd trabalho/$2 && rm -f $N"; echo "apagados $(echo $N | wc -w)"
