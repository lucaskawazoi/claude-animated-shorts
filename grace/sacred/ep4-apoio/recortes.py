"""Recortes do ep4: a chave sobre a rolha com fundo transparente (ia/sprite_*.png → img/chave-*.png). uv run --with pillow python recortes.py"""
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageChops
for n, esc, lim in (('tigela', 0.80, 243), ('balde', 0.62, 214)):
    im = Image.open(f'ia/sprite_{n}.png').convert('RGB'); g = ImageOps.grayscale(im); f = g.point(lambda v: 255 if v > lim else 0)
    for p in ((2, 2), (im.width - 3, 2), (2, im.height - 3), (im.width - 3, im.height - 3), (355, 470)): 
        if f.getpixel(p) == 255: ImageDraw.floodfill(f, p, 128)
    a = f.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    cor = ImageOps.colorize(ImageOps.autocontrast(g, 1), (18, 14, 10), (226, 206, 172)) if n == 'tigela' else ImageOps.colorize(ImageOps.autocontrast(g, 1), (10, 10, 10), (206, 204, 200))
    cor = Image.eval(cor, lambda v: int(v * esc))
    if n == 'tigela':   # a rolha saía cinza-clara, com cara de isopor; de lado ela é marrom: tinge só o que é claro (a chave é escura)
        cor = Image.composite(ImageChops.multiply(cor, Image.new('RGB', cor.size, (198, 150, 104))), cor, ImageOps.grayscale(cor).point(lambda v: max(0, min(255, (v - 45) * 4))).filter(ImageFilter.GaussianBlur(2)))
    cor.putalpha(a); b = a.point(lambda v: 255 if v > 40 else 0).getbbox(); m = 8
    cor.crop((b[0] - m, b[1] - m, b[2] + m, b[3] + m)).save(f'img/chave-{n}.png'); print(n, b)
