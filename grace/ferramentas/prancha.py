# Prancha dos quadros parados com o tempo de cada um: python3 prancha.py <saida.jpg> <colunas> <pasta>/f*.jpg
import re, sys
from PIL import Image, ImageDraw
out, cols, fs = sys.argv[1], int(sys.argv[2]), sorted(sys.argv[3:], key=lambda p: int(re.findall(r"(\d+)\.jpg$", p)[0]))
ims = [Image.open(f).convert("RGB") for f in fs]
w, h = ims[0].size
o = Image.new("RGB", (cols * w, ((len(ims) + cols - 1) // cols) * h), (0, 0, 0))
for k, (f, im) in enumerate(zip(fs, ims)):
    x, y = (k % cols) * w, (k // cols) * h
    o.paste(im, (x, y))
    q = int(re.findall(r"(\d+)\.jpg$", f)[0])
    d = ImageDraw.Draw(o); d.rectangle([x, y, x + 120, y + 22], fill=(0, 0, 0)); d.text((x + 4, y + 4), f"{q} · {q / 30:.2f}s", fill=(255, 255, 0))
o.save(out, quality=82)
