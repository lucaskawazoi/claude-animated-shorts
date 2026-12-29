#!/bin/bash
# cenas com cara de FOTOGRAFIA (Lucas, Ilha FOURTH, 29/12 11h20: «Falta o elemento ultra realistas e tesla»). O Tesla entra depois, foto real.
cd "$(dirname "$0")" || exit 1
FOTO='A real unretouched documentary photograph, full-frame camera, 50mm lens, available light, natural colors, slight film grain, true skin with pores, wrinkles, spots and stubble, ordinary imperfect surroundings. It must look like a news photographer took it: no painting, no illustration, no glow effects, no halo, no rays, no HDR, no smooth skin.'
cat > p1.txt <<E
$FOTO
A plain American kitchen early in the morning. On the wall in the upper right, very large in the frame, sharp and seen straight on, an old round electric kitchen wall clock with a cream dial and plain black numerals 1 to 12, all twelve numerals fully visible, showing exactly three o'clock: the short hour hand points at the 3 and the long minute hand points at the 12. Below it at the right, seen from the chest up, a real American man of about sixty-five in a worn grey work shirt sits at the table with his hands folded in prayer against his chin and his eyes closed, one wet track on his cheek, window light from the right on his face. He does not cover the clock. The left 45 percent of the picture is only the dim, out-of-focus kitchen wall, empty. No text, no watermark, no border.
E
cat > p2.txt <<E
$FOTO
Close view of an old round electric kitchen wall clock, cream dial slightly yellowed, thin scratches on the glass, plain black numerals 1 to 12 all fully visible, exactly three o'clock: the short hour hand points at the 3 and the long minute hand points at the 12. The clock is on the right half of the picture, straight on, and fills almost the full height of the frame. In front of it at the bottom center, sharp and large, the weathered hands of an old man folded in prayer, dirt in the lines of the skin, a plain wedding band, a frayed grey cuff. Warm early window light from the right. The left 40 percent is only the dim wall with old green paint, out of focus, empty. The hands do not cover any numeral. No text, no watermark, no border.
E
cat > p3.txt <<E
$FOTO
Night in a small American bedroom lit only by one bedside lamp. At the right, seen from the chest up and large in the frame, a real American woman of about sixty with short grey hair and a faded blue cardigan sits on the edge of the bed, eyes closed, her hands folded in prayer. On the wall just behind and to the left of her head, large and sharp, an old round wall clock with a cream dial and plain black numerals 1 to 12, all fully visible, showing exactly three o'clock: short hour hand at the 3, long minute hand at the 12. The left 40 percent of the picture is only dark wall, empty. No text, no watermark, no border.
E
for x in p1 p2 p3; do TAMANHO=2048x1152 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh $x.png $x.txt > $x.log 2>&1 & done; wait; cat p?.log
