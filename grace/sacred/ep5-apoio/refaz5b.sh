#!/bin/bash
# complemento da 6ª leva: a mãe cuida da moça ao lado da MESMA máquina verde das outras cenas
cd "$(dirname "$0")" || exit 1
echo "Edit the first reference photo: the same bedroom at dusk, the same woman seen from behind in the flowered housecoat bending over the same young woman in bed, the same window, but the machine on the night table is the one in the second reference photo: a larger pale green metal box with one round gauge, a black rubber bellows and two black knobs, its grey ribbed hose going under the pink blanket. Keep the look of a genuine color snapshot from 1977: faded warm colors, visible grain, slightly soft. No lettering, no watermark, no border." > ia/_r5/carmen_cuida2.txt
TAMANHO=1536x1024 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh ia/_r5/carmen_cuida2.png ia/_r5/carmen_cuida2.txt ia/carmen_cuida.png ia/maquina.png > ia/_r5/carmen_cuida2.log 2>&1; tail -1 ia/_r5/carmen_cuida2.log
