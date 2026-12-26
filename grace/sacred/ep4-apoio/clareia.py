"""Cenas de neblina: o gerador entrega um cinza escuro e chapado, ilegível no celular; estica o contraste (guarda o original em ia-originais/)."""
import shutil, sys
from pathlib import Path
from PIL import Image, ImageOps
Path('ia-originais').mkdir(exist_ok=True)
for n in sys.argv[1:]:
    o = Path(f'ia-originais/{n}.png'); p = Path(f'ia/{n}.png')
    if not o.exists(): shutil.copy2(p, o)
    im = Image.open(o).convert('RGB'); a = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=(0.5, 0.5)).point(lambda v: int(255 * (v / 255) ** 0.86 * 0.93)); a = ImageOps.colorize(a, (8, 8, 9), (246, 243, 236))
    Image.blend(im, a, 0.78).save(p)
