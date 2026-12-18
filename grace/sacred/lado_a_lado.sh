#!/usr/bin/env bash
# Lado a lado dos primeiros 30 s: Sacred Signal (esquerda) × nosso (direita), duas voltas: 1ª com o som deles, 2ª com o nosso.
# Uso (no notebook, onde está o vídeo deles): lado_a_lado.sh <deles.mp4> <nosso.mp4> <saida.mp4>
set -euo pipefail
d=$1; n=$2; o=$3; T=30
F=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
nice -n 19 ffmpeg -v error -y -t $T -i "$d" -t $T -i "$n" -filter_complex "
[0:v]fps=30,scale=960:540,setsar=1,split[a1][a2];[1:v]fps=30,scale=960:540,setsar=1,split[b1][b2];
[a1][b1]hstack,drawtext=fontfile=$F:text='SACRED SIGNAL  (som deles)':x=24:y=24:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.6,drawtext=fontfile=$F:text='NOSSO':x=984:y=24:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.6[v1];
[a2][b2]hstack,drawtext=fontfile=$F:text='SACRED SIGNAL':x=24:y=24:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.6,drawtext=fontfile=$F:text='NOSSO  (nosso som)':x=984:y=24:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.6[v2];
[0:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-14[s1];[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-14[s2];
[v1][s1][v2][s2]concat=n=2:v=1:a=1[v][s]" -map '[v]' -map '[s]' -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$o"
echo ok "$o"
