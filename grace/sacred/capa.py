"""Capa no molde das maiores do Sacred Signal: Tesla em P&B à esquerda, esboço a lápis num papel à direita, faixa amarela com
3–5 palavras em letra condensada preta. Uso: python3 capa.py <tesla.png> <esboco.png> "<TEXTO>" <saida.jpg>
Também grava <saida>-168.png (o tamanho da capa na lista do celular) para conferir a leitura."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
tesla, esboco, texto, out = sys.argv[1:5]
W, H = 1280, 720
t_ = ImageOps.autocontrast(ImageOps.grayscale(Image.open(tesla)), 1).convert('RGB')
t_ = t_.resize((round(t_.width * H / t_.height), H), Image.LANCZOS)
c = Image.new('RGB', (W, H), (14, 14, 14)); x0 = -int(t_.width * 0.11)   # Tesla à esquerda: o papel não cobre o rosto
mt = Image.new('L', t_.size, 255); g_ = Image.linear_gradient('L').rotate(90, expand=True).resize((240, H))   # a borda direita da foto some no preto (sem emenda)
mt.paste(g_ if g_.getpixel((0, 0)) > 128 else g_.transpose(Image.FLIP_LEFT_RIGHT), (t_.width - 240, 0)); c.paste(t_, (x0, 0), mt)
# papel do esboço, levemente torto, com sombra
e = ImageOps.grayscale(Image.open(esboco)).convert('RGB'); e = ImageOps.crop(e, e.height // 22); e = ImageOps.fit(e, (560, 510), Image.LANCZOS)
p = Image.new('RGB', (e.width + 24, e.height + 24), (238, 234, 224)); p.paste(e, (12, 12))
p = p.rotate(-3, Image.BICUBIC, expand=True, fillcolor=(0, 0, 0)); m = Image.new('L', p.size, 0)
ImageDraw.Draw(m).polygon([(0, 0), (p.width, 0), (p.width, p.height), (0, p.height)], fill=255)
m = p.convert('L').point(lambda v: 255 if v > 6 else 0)
sombra = Image.new('L', (p.width + 60, p.height + 60), 0); sombra.paste(m, (30, 30)); sombra = sombra.filter(ImageFilter.GaussianBlur(14))
x, y = W - p.width - 40, 12
c.paste(Image.new('RGB', sombra.size, 0), (x - 20, y - 10), sombra.point(lambda v: int(v * 0.7)))
c.paste(p, (x, y), m)
# faixa amarela com o texto
d = ImageDraw.Draw(c); bh = 132
d.rectangle((0, H - bh, W, H), fill=(255, 221, 0))
t = 150
while True:
    f = ImageFont.truetype('/home/lucaskawazoi/development/cutfile/assets/fonts/Anton-Regular.ttf', t)
    l, tp, r, b = d.textbbox((0, 0), texto, font=f)
    if r - l <= W - 210 and b - tp <= bh - 22: break
    t -= 2
d.text(((W - 150) / 2, H - bh / 2), texto, font=f, fill=(12, 12, 12), anchor='mm')
c.save(out, quality=92)
c.resize((168, 94), Image.LANCZOS).resize((336, 188), Image.NEAREST).save(out.replace('.jpg', '-168.png'))
print('ok', out, 'fonte', t)
