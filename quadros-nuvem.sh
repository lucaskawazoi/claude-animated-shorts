#!/usr/bin/env bash
# Quadros parados do ep. 7 na máquina da NUVEM que a sessão do canal deixou ligada (a VM está sobrecarregada: nada de render aqui).
#   bash quadros-nuvem.sh <cap 1-6|filme> <pasta/prefixo LOCAL> <quadro,quadro,…> [escala=0.4]
# Envia src/glaube e public/glaube, renderiza lá (até 4 ao mesmo tempo, fila por trava), traz <prefixo><quadro>.jpg de volta.
# IP da máquina em ~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem-ip (a sessão do canal escreve). Saída 9 = máquina fora.
set -euo pipefail
cap=$1; pre=$(realpath -m "$2"); quadros=$3; esc=${4:-0.4}
AQUI=$(cd "$(dirname "$0")" && pwd)
IP=$(cat ~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem-ip 2>/dev/null) || { echo "sem máquina na nuvem" >&2; exit 9; }
K=~/.local/share/my-hub/glaube-de/camadas/tmp/nuvem.known_hosts
S="ssh -i $HOME/.ssh/id_render_nuvem -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=$K -o ConnectTimeout=10 -o ServerAliveInterval=20"
[ "$cap" = filme ] && ENTRADA=src/glaube/ep${EP:-7}/index.tsx || ENTRADA=src/glaube/ep${EP:-7}/so-cap$cap.tsx
tag=q$$-$RANDOM; mkdir -p "$(dirname "$pre")"
rsync -a -e "$S" "$AQUI/src/glaube/" maquina@$IP:trabalho/src/glaube/ || exit 9
rsync -a -e "$S" "$AQUI/public/glaube/" maquina@$IP:trabalho/public/glaube/ || exit 9
$S maquina@$IP "mkdir -p q/$tag && cd trabalho && flock /tmp/quadros.lock.$((RANDOM % 4)) env CONC=6 ENTRY=$ENTRADA COMP=KonradEp${EP:-7} bash render-glaube.sh still ~/q/$tag/f $quadros $esc" >&2
rsync -a -e "$S" maquina@$IP:q/$tag/ "$(dirname "$pre")/.$tag/"
for f in "$(dirname "$pre")/.$tag/"f*; do mv "$f" "$pre${f##*/f}"; done; rmdir "$(dirname "$pre")/.$tag"
$S maquina@$IP "rm -rf q/$tag"
ls "$pre"* | head -50
