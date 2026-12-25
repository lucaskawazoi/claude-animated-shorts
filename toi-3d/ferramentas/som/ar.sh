#!/bin/bash
# ar.sh <entra.wav> <sai.wav>: põe um ar de ambiente a −54 dB por baixo de tudo (as 37 pausas caíam em silêncio absoluto, até 1,5 s). Do TP11, 25/12.
ffmpeg -v error -y -i "$1" -f lavfi -i "anoisesrc=c=brown:r=48000:a=1:s=11,highpass=f=70,lowpass=f=1400[e];anoisesrc=c=brown:r=48000:a=1:s=12,highpass=f=70,lowpass=f=1400[d];[e][d]join=inputs=2:channel_layout=stereo,volume=-38.1dB,afade=t=in:d=0.3" \
 -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:normalize=0" -c:a pcm_s16le "$2"
