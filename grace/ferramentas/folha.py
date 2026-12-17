# Junta imagens numa folha para olhar: python3 folha.py <saida.jpg> <altura_px> <colunas> img1 img2 ...
import sys
from PIL import Image
out, h, cols, fs = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
ims = [Image.open(f).convert("RGBA") for f in fs]
ims = [i.resize((max(1, int(i.width * h / i.height)), h)) for i in ims]
rows = [ims[k:k + cols] for k in range(0, len(ims), cols)]
W = max(sum(i.width for i in r) for r in rows)
o = Image.new("RGB", (W, h * len(rows)), (120, 60, 120))  # fundo roxo: mostra o que é transparente
for y, r in enumerate(rows):
    x = 0
    for i in r:
        o.paste(i, (x, y * h), i); x += i.width
o.save(out, quality=85)
