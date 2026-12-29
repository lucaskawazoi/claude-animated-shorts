#!/bin/bash
# Capas do ep6 (regra do Lucas, Ilha FOURTH 29/12 12h55): Jesus com o rosto maior (o mesmo das outras, jesus.png), uma pessoa, o cão da promessa; o Tesla real entra depois, colado (monta.py).
cd "$(dirname "$0")" || exit 1
J=/home/lucaskawazoi/.local/share/my-hub/fourth-watch/melhoria-2912/real/jesus.png
FOTO='35mm film still from a quiet drama, full-frame camera, shallow depth of field, warm practical light, natural matte uneven skin with pores and small marks, real wool, linen and dog fur, slight film grain. It must look like a photograph of real people and a real dog: no painting, no illustration, no 3D, no halo, no rays, no glow, no HDR, no smooth skin. Mood: peace, comfort and love; nobody is afraid, never like a horror film.
The reference photo is Jesus: keep exactly the same man, the same face, hair, beard, cream linen robe and red wool mantle, the same calm, tender, compassionate look and faint smile, lips closed.'
FIM='The left 27 percent of the picture is only dark empty wall. The bottom right corner is plain and dark. Hands natural, nobody points with one finger. No text, no watermark, no border.'
cat > a.txt <<E
$FOTO
Wide picture, a living room at night with one warm lamp. JESUS IS BY FAR THE LARGEST THING: his face and hair fill the center of the picture, from 28 to 64 percent of the width, his head almost as tall as the picture, sharp, softly lit; he looks down toward the right, straight into the eyes of a dog. The dog, an old golden retriever with a white muzzle, sits at the right of him, clearly smaller than his face but easy to read, its head lifted, ears up, looking straight up into his eyes, trusting. Behind the dog, further back and smaller, at the right edge, a woman of about 65 with short grey hair and a blue cardigan sits in an armchair; she cannot see Jesus: she looks at her dog, wondering, gently surprised.
$FIM
E
cat > b.txt <<E
$FOTO
Wide picture, a living room at night with one warm lamp. JESUS IS BY FAR THE LARGEST THING: his face and hair fill the center of the picture, from 28 to 66 percent of the width, his head almost as tall as the picture, sharp, softly lit; he looks down toward the lower right, at a dog, with great tenderness, and his open hand rests on the dog's head. The dog, an old German shepherd with a grey muzzle, is in the lower right, seen from the chest up, looking up at him calmly. Behind the dog, smaller, at the right edge, a man of about 70 in a plaid shirt is asleep in an armchair under a blanket, at peace.
$FIM
E
cat > c.txt <<E
$FOTO
Wide picture, a kitchen at night with one warm lamp. JESUS IS BY FAR THE LARGEST THING: his face and hair fill the center of the picture, from 28 to 64 percent of the width, his head almost as tall as the picture, sharp, softly lit; he looks down toward the right with compassion. At the right, clearly smaller than his face, a woman of about 60 with greying brown hair and a wool sweater hugs her dog, her eyes closed, a tear on her cheek, comforted. The dog, a golden retriever, rests its chin on her shoulder with its eyes wide open and bright, looking up past her, straight at the face of Jesus. She does not know that he is there.
$FIM
E
for n in a b c; do for v in 1 2; do TAMANHO=2048x1152 /home/lucaskawazoi/development/my-hub/scripts/imagem-codex.sh $n$v.png $n.txt $J > $n$v.log 2>&1 & done; done; wait; cat ??.log
