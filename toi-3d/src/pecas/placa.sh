#!/usr/bin/env bash
# src/pecas/placa.sh fotos|filme|vista … : o placa.sh da cidade, com o acervo (public/tx e public/md) guardado uma vez só no notebook, para ninguém reenviar 100 MB. FILA=nome dá fila própria (só a gestora).
#   ESC=1 ABAS=2 ./placa.sh filme VOO1 0 28 /caminho/voo1-mudo.mp4        LEVE=1 ./placa.sh fotos VOO1 0-28@2 /caminho/pasta
# Sai 3 se o notebook não responde: use `apoio`.
set -uo pipefail
cd "$(dirname "$(realpath "$0")")/../.."; HUB=/home/lucaskawazoi/development/my-hub; NB=lucaskawazoi@lucaskawazoi-dell-g15-5515; R=topete-pecas-${FILA:-geral}; BUN=~/.local/bin/bun
S="ssh -o BatchMode=yes -o ConnectTimeout=25 -o ServerAliveInterval=15 -o ServerAliveCountMax=4 -o ControlMaster=auto -o ControlPath=$HOME/.ssh/cid-%C -o ControlPersist=300 -i $HOME/.ssh/id_canais_notebook"
exec 7>/tmp/topete-${FILA:-cidade}-placa.lock; flock 7
$S $NB "mkdir -p $R/saida $R/public topete-acervo/tx topete-acervo/md; for d in tx md; do [ -L $R/public/\$d ] || { rm -rf $R/public/\$d; ln -sfn ~/topete-acervo/\$d $R/public/\$d; }; done; ln -sfn ~/topete-placa/node_modules $R/node_modules" || exit 3
[ -d public/tx ] && { rsync -a -e "$S" public/tx/ $NB:topete-acervo/tx/; rsync -a -e "$S" public/md/ $NB:topete-acervo/md/; }
rsync -az --delete --exclude=node_modules --exclude=/saida --exclude=/public/tx --exclude=/public/md --exclude='.env*' -e "$S" ./ $NB:$R/ || exit 3
id=cid-$(date +%m%d-%H%M%S)-$$; A=("$@"); n=$(( $# - 1 )); fora=${A[$n]}; A[$n]=saida/$id$([ "$1" = filme ] && echo .mp4)
{ printf 'NB_VAGA= NB_VAGAS=3 NB_GPU=\n'; cat $HUB/scripts/notebook/vaga.sh $HUB/scripts/notebook/placa.sh; printf 'cd ~/%q || exit 1\n[ "$RENDER_GPU" = 1 ] || exit 75\n' $R; printf '%q ' env ENTRADA="${ENTRADA:-src/pecas/index.ts}" JPG="${JPG:-}" LEVE="${LEVE:-}" ESC="${ESC:-1}" ABAS="${ABAS:-}" CRF="${CRF:-19}" node src/cidade/ferramentas/render.mjs "${A[@]}"; printf '\nr=$?; [ -d saida/%s ] && tar -C saida/%s -cf saida/%s.tar .; echo $r > /tmp/%s.rc\n' $id $id $id $id; } | $S $NB "cat > /tmp/$id.sh && tmux new-session -d -s $id 'nice -n 19 ionice -c 3 bash -l /tmp/$id.sh > /tmp/$id.log 2>&1; [ -f /tmp/$id.rc ] || echo 75 > /tmp/$id.rc'" || exit 3
rc=x; k=0; while [ "$rc" = x ]; do rc=$($S $NB "for i in \$(seq 1 60); do [ -f /tmp/$id.rc ] && { cat /tmp/$id.rc; exit 0; }; sleep 2; done; echo x" 2>/dev/null); [ -n "$rc" ] || { rc=x; k=$((k+1)); [ $k -ge 40 ] && exit 4; sleep 10; }; done
$S $NB "tail -n ${LINHAS:-12} /tmp/$id.log" | cut -c1-600; [ "$rc" = 0 ] || exit "$rc"
v=saida/$id$([ "$1" = filme ] && echo .mp4 || echo .tar); u=$($BUN run $HUB/scripts/notebook/atalho.ts vaga $id) && printf '%s\n' "$u" | $S $NB "read -r U; curl -sf -X PUT -H 'x-ms-blob-type: BlockBlob' -T $R/$v \"\$U\"" && $BUN run $HUB/scripts/notebook/atalho.ts baixar $id "/tmp/$id.volta" || rsync -az -e "$S" $NB:$R/$v /tmp/$id.volta || exit 5
if [ "$1" = filme ]; then mkdir -p "$(dirname "$fora")"; mv /tmp/$id.volta "$fora"; else rm -rf "$fora"; mkdir -p "$fora"; tar -xf /tmp/$id.volta -C "$fora"; rm /tmp/$id.volta; fi; $S $NB "rm -rf $R/saida/$id $R/$v"; echo "$fora"
