#!/usr/bin/env python3
"""amostra.py <pasta de quadros> <saida.jpg> [quantos=16]: folha com quadros espalhados do que já foi renderizado; no canto, o segundo do filme."""
import sys, glob, os
from PIL import Image, ImageDraw
F = sorted(glob.glob(os.path.join(sys.argv[1], "q*.jpg"))); n = int(sys.argv[3]) if len(sys.argv) > 3 else 16; assert F, "sem quadros"
S = [F[round(i * (len(F) - 1) / max(1, n - 1))] for i in range(n)]; c = 4; o = Image.new("RGB", (c * 640, -(-n // c) * 360))
for i, f in enumerate(S):
    im = Image.open(f); im.draft("RGB", (960, 540)); im = im.convert("RGB").resize((640, 360), 3); d = ImageDraw.Draw(im); d.rectangle((0, 0, 70, 16), fill="black"); d.text((4, 2), f"{int(os.path.basename(f)[1:6]) / 25:.1f} s", fill="white"); o.paste(im, (i % c * 640, i // c * 360))
o.save(sys.argv[2], quality=90); print(len(F), "quadros")
