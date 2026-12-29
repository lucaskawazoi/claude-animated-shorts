#!/bin/bash
# confere.sh <filme.mp4> [parágrafos p1,p2…]: transcrição × roteiro, preto, travado, volume, mão de um dedo, folha. Rodar na pasta do episódio.
f=$1; n=$(basename "$f" .mp4)
uv run -q --with numpy --with faster-whisper --with 'av<14' python confere_fala.py "$f" roteiro.txt "conf/$n-fala.txt" $2 > "conf/$n-fala.log" 2>&1
NA_VM=1 apoio ffmpeg -hide_banner -nostats -i "$f" -vf "blackdetect=d=0.3:pix_th=0.08,freezedetect=n=0.0004:d=2" -af "loudnorm=I=-14:print_format=summary,silencedetect=n=-45dB:d=1.5" -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_duration|silence_start|silence_duration|Input" > "conf/$n-tecnico.log"
python3 /home/lucaskawazoi/development/my-hub/scripts/gesto-do-dedo.py "$f" > "conf/$n-dedo.log" 2>&1
tail -n 40 conf/$n-*.log
