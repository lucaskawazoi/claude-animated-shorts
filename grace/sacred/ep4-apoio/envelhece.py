"""As 3 fotos de 1999 saem do gerador nítidas e saturadas: desbota, amolece e põe grão (original em ia-originais/)."""
import shutil
from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter
for n in ('velho_1999', 'cozinha_hoje', 'chave_rolha_hoje'):
    o = Path(f'ia-originais/{n}.png'); p = Path(f'ia/{n}.png')
    if not o.exists(): shutil.copy2(p, o)
    im = Image.open(o).convert('RGB').filter(ImageFilter.GaussianBlur(1.6)); im = ImageEnhance.Color(im).enhance(0.55); im = ImageEnhance.Contrast(im).enhance(0.80)
    im = Image.blend(im, Image.new('RGB', im.size, (196, 170, 128)), 0.16); g = Image.effect_noise(im.size, 26).convert('RGB'); Image.blend(im, ImageChops.overlay(im, g), 0.55).save(p)
