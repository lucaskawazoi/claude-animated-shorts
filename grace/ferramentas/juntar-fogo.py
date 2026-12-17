# A fogueira do pátio saiu partida entre duas fatias (chamas em p3, brasa em p4): com a câmera perto, a paralaxe separa as
# duas. Põe a fogueira inteira (pixels da pintura original, borda suave) na fatia de trás e tira da da frente.
#   python3 juntar-fogo.py <pintura.png> <fatia-tras.png> <fatia-frente.png> x0 y0 x1 y1
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, tras, frente = sys.argv[1:4]
x0, y0, x1, y1 = map(int, sys.argv[4:8])
orig = np.array(Image.open(src).convert("RGBA")).astype(float)
T = np.array(Image.open(tras).convert("RGBA")).astype(float)
Fr = np.array(Image.open(frente).convert("RGBA")).astype(float)
m = Image.new("L", (orig.shape[1], orig.shape[0]), 0)
ImageDraw.Draw(m).ellipse([x0, y0, x1, y1], fill=255)
m = np.array(m.filter(ImageFilter.GaussianBlur(14))).astype(float)[..., None] / 255
T[..., :3] = np.where(T[..., 3:] > 0, T[..., :3] * (1 - m) + orig[..., :3] * m, orig[..., :3])  # cor da pintura na elipse
T[..., 3:] = np.maximum(T[..., 3:], m * 255)
Fr[..., 3:] = Fr[..., 3:] * (1 - m)
Image.fromarray(T.clip(0, 255).astype(np.uint8)).save(tras)
Image.fromarray(Fr.clip(0, 255).astype(np.uint8)).save(frente)
print("fogo junto em", tras)
