#!/bin/bash
# tp2-monta.sh <tp2b.mp4> <tp2m.mp4> <tp2v.mp4> <saida.mp4>: os 2 minutos na ordem final. TP2B [0,99) + mochila (60 q) + TP2B [159,3083) + voo (165 q) + TP2B [3142, fim), e o som com 4,24 s a mais em 125,68 s.
set -euo pipefail
B=$1 M=$2 V=$3 S=$4; D=$(dirname "$S"); R=$(cd "$(dirname "$0")/.." && pwd); VOZ=~/.local/share/my-hub/topete-ep2/acredita/dois/voz/abertura.mp3; mkdir -p "$D"
ffmpeg -v error -y -i "$VOZ" -filter_complex "[0]asplit[a][b];[a]atrim=0:125.65,asetpts=N/SR/TB[x];[b]atrim=125.65,asetpts=N/SR/TB[y];aevalsrc=0:s=44100:d=4.24[z];[x]aformat=sample_rates=44100:channel_layouts=mono[x1];[y]aformat=sample_rates=44100:channel_layouts=mono[y1];[x1][z][y1]concat=n=3:v=0:a=1" -ar 48000 "$D/voz-final.wav"
[ "${SO_SOM:-}" ] || ffmpeg -v error -y -i "$B" -i "$M" -i "$V" -filter_complex "[0]split=3[a][b][c];[a]trim=start_frame=0:end_frame=99,setpts=PTS-STARTPTS[a1];[b]trim=start_frame=159:end_frame=3083,setpts=PTS-STARTPTS[b1];[c]trim=start_frame=3142,setpts=PTS-STARTPTS[c1];[1]trim=end_frame=60,setpts=PTS-STARTPTS[m];[2]trim=end_frame=165,setpts=PTS-STARTPTS[v];[a1][m][b1][v][c1]concat=n=5:v=1,fps=25,format=yuv420p" -c:v libx264 -preset slow -crf 15 -an "$D/mudo.mp4"
FIM=${FIM:-$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/mudo.mp4")}
cd "$R" && python3 scripts/ep1-som-v4.py "$D/som.wav" "$D/pistas" --ep=tp2b --voz="$D/voz-final.wav" --desl=125.65:4.24 --de=0 --ate=$FIM
[ "${SO_SOM:-}" ] || ffmpeg -v error -y -i "$D/mudo.mp4" -i "$D/som.wav" -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$S"
