"""Capas do ep5. Na pasta do episódio: uv run -q --with pillow python capas/monta.py
nova = cena em cor com a promessa (molde fourth-watch/capa4); velha = molde das maiores do nicho (foto P&B de Tesla, esboço, faixa amarela)."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps
D = Path(__file__).parent; F = '/home/lucaskawazoi/development/cutfile/assets/fonts/Anton-Regular.ttf'; W, H = 1280, 720
def base(nome, top=0.5, zoom=1.0, cx=0.5):
    im = Image.open(D / nome).convert('RGB'); im = ImageOps.fit(im, (round(W * zoom), round(H * zoom)), Image.LANCZOS, centering=(0.5, top))
    x = round((im.width - W) * cx); y = round((im.height - H) * top); im = im.crop((x, y, x + W, y + H))
    return ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.08)).enhance(1.05)
def texto(c, linhas, y, x=30, passo=34):
    d = ImageDraw.Draw(c)
    for t, tam, cor, fundo in linhas:
        f = ImageFont.truetype(F, tam); l, tp, r, b = d.textbbox((0, 0), t, font=f)
        if fundo: d.rectangle((x - 12, y - 8, x + r - l + 14, y + b - tp + 16), fill=fundo); d.text((x - l, y - tp + 4), t, font=f, fill=cor)
        else: d.text((x - l, y - tp), t, font=f, fill=cor, stroke_width=9, stroke_fill=(0, 0, 0))
        y += b - tp + passo
    return c
def salva(c, nome): c.save(D / nome, quality=93); c.resize((168, 94), Image.LANCZOS).save(D / nome.replace('.jpg', '-168.png'))
AM = (255, 221, 0)
if (D / 'a.png').exists(): salva(texto(texto(base('a.png'), [('SET THESE', 118, 'white', None), ('3 ALARMS', 172, AM, None)], 372), [('FOR 9 DAYS', 66, 'white', (200, 16, 16))], 34), 'nova-a.jpg')
if (D / 'b.png').exists(): salva(texto(texto(base('b.png'), [('SET THESE', 100, 'white', None), ('3 ALARMS', 176, AM, None)], 418, passo=30), [('FOR 9 DAYS', 66, 'white', (200, 16, 16))], 34), 'nova-b.jpg')
