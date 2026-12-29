#!/bin/bash
# 2ª rodada das cenas fotográficas: relógio maior e com o 3, o 6 e o 9 livres
cd "$(dirname "$0")" || exit 1
FOTO='A real unretouched documentary photograph, full-frame camera, 50mm lens, available light, natural colors, slight film grain, true skin with pores, wrinkles and spots, ordinary imperfect surroundings. It must look like a news photographer took it: no painting, no illustration, no glow effects, no halo, no rays, no HDR, no smooth skin.'
cat > p4.txt <<E
$FOTO
The same clock and the same green wall as in the reference photo, straight on, on the right half of the picture. The complete round clock is visible, its height is 78 percent of the picture height, its top just below the top edge: cream dial, scratches on the glass, plain black numerals 1 to 12 ALL fully visible and uncovered, exactly three o'clock: the short hour hand points at the 3 and the long minute hand points at the 12. Directly BELOW the clock, in the lowest fifth of the picture and not touching the dial, sharp: the weathered hands of an old man with the fingers interlaced in prayer, resting on a worn wooden kitchen table, a plain wedding band, frayed grey cuffs. Warm window light from the right. The left 40 percent is only the dim green wall, out of focus, empty. No text, no watermark, no border.
E
cat > p5.txt <<E
$FOTO
The same real woman, the same room and the same clock as in the reference photo, night, one bedside lamp. The clock is now much larger: a big old round wall clock in the center of the picture, straight on, its diameter 72 percent of the picture height, complete, cream dial, plain black numerals 1 to 12 ALL fully visible and uncovered, exactly three o'clock: the short hour hand points at the 3 and the long minute hand points at the 12. The woman sits at the far right, seen from the chest up, turned a little toward the clock, eyes closed, hands folded in prayer under her chin; her hair does not cover any numeral. The left 33 percent of the picture is only dark wall, empty. No text, no watermark, no border.
E
TAMANHO=2048x1152 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh p4.png p4.txt p2.png > p4.log 2>&1 &
TAMANHO=2048x1152 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh p5.png p5.txt p3.png > p5.log 2>&1 & wait; cat p4.log p5.log
