# Tira o aro cinza-claro que o gerador desenha em volta do cabelo (contorno de «figurinha»): perto da borda do recorte
# (até BANDA px) e só na parte de cima (até TOPO da altura), pixel cinza e claro vira transparente; a franja que sobra
# escurece. python3 tirar-aro.py <entrada.png> <saida.png> [banda=40] [topo=0.6]
import sys
import numpy as np
from PIL import Image, ImageFilter
ent, sai = sys.argv[1], sys.argv[2]
BANDA = int(sys.argv[3]) if len(sys.argv) > 3 else 40
TOPO = float(sys.argv[4]) if len(sys.argv) > 4 else 0.6
im = Image.open(ent).convert("RGBA")
a = np.array(im.getchannel("A"))
rgb = np.array(im.convert("RGB")).astype(float) / 255
mx, mn = rgb.max(2), rgb.min(2)
sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-3), 0)
dentro = Image.fromarray((a > 128).astype(np.uint8) * 255)
miolo = np.array(dentro.filter(ImageFilter.MinFilter(2 * (BANDA // 2) + 1))) > 0  # ≈ BANDA px para dentro da borda
banda = (a > 0) & ~miolo
banda[int(TOPO * a.shape[0]):] = False
aro = banda & (sat < 0.2) & (mx > 0.42)
aro = np.array(Image.fromarray(aro.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(3))) > 0
a2 = np.where(aro, 0, a).astype(np.uint8)
a2 = np.array(Image.fromarray(a2).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.0)))
perto = banda & ~aro
rgb[perto] *= 0.8
out = Image.fromarray((rgb * 255).clip(0, 255).astype(np.uint8)); out.putalpha(Image.fromarray(a2))
out.save(sai)
print(sai, "aro:", int(aro.sum()), "px")
