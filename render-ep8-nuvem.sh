#!/usr/bin/env bash
# Filme inteiro do ep. 8 em DUAS máquinas da nuvem ao mesmo tempo (metade cada, 8 faixas × CONC=4), emendado na VM.
#   bash render-ep8-nuvem.sh   → ~/.local/share/my-hub/glaube-de/camadas/saida/ep8/ep8-mudo.mp4
set -uo pipefail
AQUI=$(cd "$(dirname "$0")" && pwd); HUB=/home/lucaskawazoi/development/my-hub/.claude/worktrees/glaube-de-rde7
S=$HOME/.local/share/my-hub/glaube-de/camadas/saida/ep8; mkdir -p "$S"
rm -f "$AQUI/out/ep8-a.mp4" "$AQUI/out/ep8-b.mp4"
E=(env ENTRY=src/glaube/ep8/index.tsx COMP=KonradEp8)
NUVEM_SESSAO=d78ee225 bash "$HUB/scripts/rodar-na-nuvem.sh" --horas 2 "$AQUI" -- "${E[@]}" bash render-faixas.sh 0 2508 out/ep8-a.mp4 8 > "$S/nuvem-a.log" 2>&1 &
a=$!
sleep 20   # as duas máquinas não pedem a vaga no mesmo segundo
NUVEM_SESSAO=d78ee225 bash "$HUB/scripts/rodar-na-nuvem.sh" --horas 2 "$AQUI" -- "${E[@]}" bash render-faixas.sh 2509 5017 out/ep8-b.mp4 8 > "$S/nuvem-b.log" 2>&1 &
b=$!
wait $a; ra=$?; wait $b; rb=$?
echo "metade A: $ra · metade B: $rb"; tail -n 2 "$S/nuvem-a.log" "$S/nuvem-b.log"
[ $ra = 0 ] && [ $rb = 0 ] || exit 1
printf "file '%s'\nfile '%s'\n" "$AQUI/out/ep8-a.mp4" "$AQUI/out/ep8-b.mp4" > "$S/lista.txt"
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$S/lista.txt" -c copy "$S/ep8-mudo.mp4"
echo "$S/ep8-mudo.mp4: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$S/ep8-mudo.mp4") quadros (esperado 5018)"
