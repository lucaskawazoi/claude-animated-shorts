#!/bin/bash
# 3ª rodada (Lucas, Ilha FOURTH 29/12 12h55): Tesla em preto e branco + Jesus com o rosto maior, calmo e compassivo + uma pessoa. O rosto é o mesmo das outras capas do canal (jesus.png).
cd "$(dirname "$0")" || exit 1
J=/home/lucaskawazoi/.local/share/my-hub/fourth-watch/melhoria-2912/real/jesus.png
FOTO='35mm film still from a quiet biblical drama, full-frame camera, shallow depth of field, warm practical light, natural matte uneven skin with pores and small marks, real wool and linen, slight film grain. It must look like a photograph of real people: no painting, no illustration, no halo, no rays, no glow, no HDR, no smooth skin.'
cat > c1.txt <<E
$FOTO
The first reference photo is Jesus: keep exactly the same man, the same face, hair, beard, cream linen robe and red wool mantle, the same calm, tender, compassionate look and faint smile. The second reference photo shows a woman and a wall clock: keep the same woman (short grey hair, blue cardigan) and the same clock.
Wide picture. JESUS IS BY FAR THE LARGEST THING: his face and hair fill the center of the picture, from 28 to 66 percent of the width, his head almost as tall as the picture, sharp, softly lit; he looks down toward the lower right, at the woman. The woman is much smaller, in the lower right corner, seen from the chest up, eyes closed, at peace, hands folded in prayer. Above her, in the upper right corner on the dark wall, the complete round clock, its diameter 46 percent of the picture height, plain black numerals 1 to 12 all fully visible and uncovered, exactly three o'clock: short hour hand on the 3, long minute hand on the 12. The woman does not touch the clock. The left 27 percent of the picture is only dark empty wall. No text, no watermark, no border.
E
cat > c2.txt <<E
$FOTO
The first reference photo is Jesus: keep exactly the same man, the same face, hair, beard, cream linen robe and red wool mantle, the same calm, tender, compassionate look and faint smile. The second reference photo shows a woman: keep the same woman (short grey hair, blue cardigan).
Wide picture, a bedroom at night with one lamp. JESUS IS BY FAR THE LARGEST THING: his face and hair fill the center of the picture, from 28 to 68 percent of the width, his head almost as tall as the picture, sharp, softly lit; he looks down toward the lower right, at the woman. The woman is much smaller, at the right edge, from the chest up, eyes closed, at peace, one hand on her heart; with the other hand she holds a modern smartphone upright, its flat screen facing the camera straight on, the phone 40 percent of the picture height, its screen completely black and switched off, not covered by fingers. The left 27 percent of the picture is only dark empty wall. No text, no watermark, no border.
E
for n in c1 c2; do TAMANHO=2048x1152 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh $n.png $n.txt $J p5.png > $n.log 2>&1 & done; wait; cat c1.log c2.log
