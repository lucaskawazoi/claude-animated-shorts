"""Põe ponteiros nas fotos em que o relógio saiu sem eles (a referência não tem ponteiros). uv run --with pillow python ponteiros_foto.py
centro (x, y), raios (rx, ry) do mostrador em px da foto 1536x1024, hora decimal. Guarda o original em ia/<nome>_sem.png."""
import math, shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
E = Path(__file__).parent / 'ia'
F = {}   # preenchido abaixo depois de medir
exec((Path(__file__).parent / 'ponteiros_medidas.py').read_text())
for n, (cx, cy, rx, ry, h, cor) in F.items():
    o = E / f'{n}_sem.png'
    if not o.exists(): shutil.copy(E / f'{n}.png', o)
    im = Image.open(o).convert('RGB'); S = 4; m = Image.new('L', (im.width * S, im.height * S), 0) if False else None
    x0, y0, x1, y1 = int(cx - rx * 1.1), int(cy - ry * 1.1), int(cx + rx * 1.1), int(cy + ry * 1.1); l = Image.new('L', ((x1 - x0) * S, (y1 - y0) * S), 0); d = ImageDraw.Draw(l)
    for g, comp, lw in ((30 * (h % 12), 0.54, 0.052), (360 * (h % 1), 0.84, 0.036)):
        a = math.radians(g - 90); p = lambda k: ((cx - x0 + k * rx * math.cos(a)) * S, (cy - y0 + k * ry * math.sin(a)) * S); d.line([p(-0.12), p(comp)], fill=255, width=max(4, int(lw * min(rx, ry) * S * 1.6)))
    d.ellipse([(cx - x0 - rx * .06) * S, (cy - y0 - ry * .06) * S, (cx - x0 + rx * .06) * S, (cy - y0 + ry * .06) * S], fill=255)
    l = l.resize((x1 - x0, y1 - y0), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8)).point(lambda v: int(v * 0.92)); im.paste(Image.new('RGB', l.size, cor), (x0, y0), l); im.save(E / f'{n}.png'); print(n)
