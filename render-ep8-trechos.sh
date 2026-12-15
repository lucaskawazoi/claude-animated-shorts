#!/usr/bin/env bash
# Rodada 1 depois do render inteiro: refaz SÓ os trechos que mudaram (cap. 2 inteiro e o pouso de Justiniano no cap. 5) numa
# máquina da nuvem e emenda no filme mudo já pronto.   bash render-ep8-trechos.sh  → …/saida/ep8/ep8-mudo-r1.mp4
set -uo pipefail
AQUI=$(cd "$(dirname "$0")" && pwd); HUB=/home/lucaskawazoi/development/my-hub/.claude/worktrees/glaube-de-rde7
S=$HOME/.local/share/my-hub/glaube-de/camadas/saida/ep8
for f in out/ep8-c2.mp4 out/ep8-c5.mp4; do [ -e "$AQUI/$f" ] && mv "$AQUI/$f" "$AQUI/$f.velho-$(date +%s)"; done
NUVEM_SESSAO=d78ee225 bash "$HUB/scripts/rodar-na-nuvem.sh" --horas 1 "$AQUI" -- bash -c \
  "env ENTRY=src/glaube/ep8/index.tsx COMP=KonradEp8 bash render-faixas.sh 581 1295 out/ep8-c2.mp4 8 && env ENTRY=src/glaube/ep8/index.tsx COMP=KonradEp8 bash render-faixas.sh 2760 2939 out/ep8-c5.mp4 6" \
  > "$S/nuvem-trechos.log" 2>&1 || { tail -n 5 "$S/nuvem-trechos.log"; exit 1; }
tail -n 3 "$S/nuvem-trechos.log"
M=$S/ep8-mudo.mp4
ffmpeg -nostdin -v error -y -i "$M" -i "$AQUI/out/ep8-c2.mp4" -i "$AQUI/out/ep8-c5.mp4" -filter_complex \
 "[0:v]trim=start_frame=0:end_frame=581,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];\
[0:v]trim=start_frame=1296:end_frame=2760,setpts=PTS-STARTPTS[c];[2:v]setpts=PTS-STARTPTS[d];\
[0:v]trim=start_frame=2940:end_frame=5018,setpts=PTS-STARTPTS[e];[a][b][c][d][e]concat=n=5:v=1:a=0,fps=30[v]" \
 -map "[v]" -c:v libx264 -preset medium -crf 14 -pix_fmt yuv420p "$S/ep8-mudo-r1.mp4"
echo "$S/ep8-mudo-r1.mp4: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$S/ep8-mudo-r1.mp4") quadros (esperado 5018)"
