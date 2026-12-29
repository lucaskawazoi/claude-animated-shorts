"""Arte feita aqui: o pôster «3 6 9» (o clichê que o vídeo desmente) e a pintura do terremoto sem a margem branca; copia as páginas da Bíblia.
uv run --with pillow python apoio_arte.py"""
import random, shutil
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps
E = Path(__file__).parent; A = E / 'arquivo'
for n in (1176, 1203, 1283, 1285, 1295):
    if not (A / f'biblia-{n}.jpg').exists(): shutil.copy(E / f'pesquisa/biblia-{n}.jpg', A)
t = Image.open(A / 'terremoto-0.jpg').convert('RGB'); t.crop((12, 20, t.width - 12, t.height - 24)).save(A / 'terremoto-limpo.jpg', quality=95)
W, H = 1536, 1024; random.seed(3)
b = Image.composite(Image.new('RGB', (W, H), (78, 34, 128)), Image.new('RGB', (W, H), (8, 6, 26)), ImageOps.invert(Image.radial_gradient('L').resize((W, H))))
n = Image.effect_noise((24, 16), 90).resize((W, H), Image.BICUBIC); b = Image.blend(b, ImageChops.multiply(b, ImageOps.colorize(ImageOps.autocontrast(n), (40, 30, 90), (255, 190, 255))), 0.5); d = ImageDraw.Draw(b)
for _ in range(420): x, y, r = random.random() * W, random.random() * H, random.choice((1, 1, 1, 2)); d.ellipse((x - r, y - r, x + r, y + r), fill=(random.randint(150, 255),) * 3)
f = Image.open(A / 'nt-0.jpg').convert('L'); f = f.crop((int(f.width * .22), int(f.height * .06), f.width, int(f.height * .80))); f = ImageOps.contain(f, (760, 860)); c = ImageOps.colorize(f, (14, 8, 40), (236, 214, 255))
m = Image.new('L', f.size, 0); ImageDraw.Draw(m).ellipse((40, 30, f.width - 40, f.height - 10), fill=255); b.paste(c, (30, 110), m.filter(ImageFilter.GaussianBlur(38)))
fo = lambda s: (lambda q: (q.set_variation_by_axes([800]), q)[1])(ImageFont.truetype(str(E / 'fontes/Montserrat.ttf'), s))
g = Image.new('RGB', (W, H), 0); d = ImageDraw.Draw(g)
for i, (s, y) in enumerate((('3', 262), ('6', 512), ('9', 762))): d.text((1130 + (i % 2) * 90, y), s, font=fo(272), fill=(190, 120, 255), anchor='mm')
b = ImageChops.screen(ImageChops.screen(b, g.filter(ImageFilter.GaussianBlur(42))), g.filter(ImageFilter.GaussianBlur(10))); d = ImageDraw.Draw(b)
for i, (s, y) in enumerate((('3', 262), ('6', 512), ('9', 762))): d.text((1130 + (i % 2) * 90, y), s, font=fo(272), fill=(250, 240, 255), anchor='mm')
b.save(A / 'poster369.jpg', quality=93); print('ok')
