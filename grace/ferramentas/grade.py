# Folha dos recortes com grade de 10% (para ler a fração do rosto, da mão, da espada): python3 grade.py <saida.jpg> img...
import sys
from PIL import Image, ImageDraw
out, fs = sys.argv[1], sys.argv[2:]
H = 640
ims = []
for f in fs:
    i = Image.open(f).convert("RGBA"); i = i.resize((int(i.width * H / i.height), H))
    bg = Image.new("RGBA", i.size, (120, 60, 120, 255)); bg.alpha_composite(i)
    d = ImageDraw.Draw(bg)
    for k in range(1, 10):
        d.line([(0, H * k / 10), (i.width, H * k / 10)], fill=(255, 255, 0, 160), width=1)
        d.line([(i.width * k / 10, 0), (i.width * k / 10, H)], fill=(0, 255, 255, 160), width=1)
    d.text((4, 4), f.split("/")[-1][:-4], fill=(255, 255, 255, 255))
    ims.append(bg)
o = Image.new("RGB", (sum(i.width for i in ims) + 6 * len(ims), H), (0, 0, 0)); x = 0
for i in ims: o.paste(i, (x, 0)); x += i.width + 6
o.save(out, quality=85)
