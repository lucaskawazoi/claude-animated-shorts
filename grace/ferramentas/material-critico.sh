#!/usr/bin/env bash
# Material do crítico de fora: só o filme. Quadros a cada 0,5 s nos primeiros 6 s e a cada 1,5 s depois (com o tempo no
# nome), e a transcrição com tempos (da verificação). bash material-critico.sh <final.mp4> <verificacao.json> <pasta>
set -euo pipefail
V=$1; J=$2; O=$3; mkdir -p "$O/q"
ffmpeg -v error -y -i "$V" -t 6 -vf "fps=2,scale=960:-1" "$O/q/a-%03d.jpg"
ffmpeg -v error -y -ss 6 -i "$V" -vf "fps=2/3,scale=960:-1" "$O/q/b-%03d.jpg"
i=0; for f in "$O"/q/a-*.jpg; do mv "$f" "$O/q/t$(printf %05.1f "$(echo "$i*0.5" | bc)")s.jpg"; i=$((i+1)); done
i=0; for f in "$O"/q/b-*.jpg; do mv "$f" "$O/q/t$(printf %05.1f "$(echo "6+$i*1.5" | bc)")s.jpg"; i=$((i+1)); done
python3 -c "import json,sys; d=json.load(open(sys.argv[1])); print('\n'.join(f\"{w['a']:6.2f}-{w['b']:6.2f} {w['w']}\" for w in d['palavras']))" "$J" > "$O/transcricao.txt"
ls "$O/q" | wc -l
