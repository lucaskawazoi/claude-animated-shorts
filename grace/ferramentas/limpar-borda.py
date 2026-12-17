# Tira o contorno claro que o recorte deixa no cabelo (sobra do fundo cinza) dos closes: encolhe a máscara alguns px e
# escurece a franja que sobra. python3 limpar-borda.py <png> [px=4]   (sobrescreve; guarda <png>.orig.png na 1ª vez)
import shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
p, px = Path(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 4
orig = p.with_suffix(".orig.png")
if not orig.exists(): shutil.copy(p, orig)
im = Image.open(orig).convert("RGBA")
a = im.getchannel("A").filter(ImageFilter.MinFilter(2 * px + 1)).filter(ImageFilter.GaussianBlur(1.2))
rgb = np.array(im.convert("RGB")).astype(float)
borda = np.array(im.getchannel("A").filter(ImageFilter.MinFilter(4 * px + 1))).astype(float) / 255  # miolo
rgb *= (0.55 + 0.45 * borda)[..., None]  # a franja (fora do miolo) escurece
out = Image.fromarray(rgb.clip(0, 255).astype(np.uint8)); out.putalpha(a)
out.save(p)
print("borda limpa", p.name)
