"""Folha de contato rápida: uv run --with pillow python ver.py <saida.jpg> <colunas> <nome|caminho> …  (nome solto = ia/<nome>.png)"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
E = Path(__file__).parent; out, c, ns = sys.argv[1], int(sys.argv[2]), sys.argv[3:]; W = 1920 // c; H = W * 2 // 3 + 16
f = Image.new('RGB', (W * c, H * ((len(ns) + c - 1) // c)), (40, 40, 40)); d = ImageDraw.Draw(f)
for i, n in enumerate(ns):
    p = E / (n if '/' in n else f'ia/{n}.png'); x, y = i % c * W, i // c * H; d.text((x + 4, y + 2), n, fill=(255, 255, 0))
    if p.exists(): im = Image.open(p).convert('RGB'); im.thumbnail((W - 4, H - 18)); f.paste(im, (x + 2, y + 16))
f.save(E / out, quality=88); print(out, f.size)
