"""Capas com cara de foto + o Tesla real (Lucas, Ilha FOURTH, 29/12 11h20: «Falta o elemento ultra realistas e tesla»).
Na pasta do episódio: uv run -q --with pillow python capas/monta2.py"""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps
D = Path(__file__).parent; F = '/home/lucaskawazoi/development/cutfile/assets/fonts/Anton-Regular.ttf'; W, H = 1280, 720; AM, VM = (255, 221, 0), (214, 24, 20)

def cena(nome, x0, y0, larg, luz=1.0):   # recorte da cena em px do original 2048×1152, na proporção da capa
    im = Image.open(D / nome).convert('RGB').crop((x0, y0, x0 + larg, y0 + round(larg * 9 / 16))).resize((W, H), Image.LANCZOS)
    return ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(luz)).enhance(1.12)

def tesla(c, alt=760, dx=-70, dy=-14, some=250, ate=560):   # foto real de 1890, em preto e branco, desmanchando na parede
    t = ImageOps.autocontrast(ImageOps.grayscale(Image.open(D.parent / 'arquivo/nt-0.jpg')), 1).convert('RGB'); t = t.resize((round(t.width * alt / t.height), alt), Image.LANCZOS)
    m = Image.new('L', t.size, 255); g = Image.linear_gradient('L').rotate(90, expand=True).resize((some, alt)); g = g if g.getpixel((0, 0)) > 128 else g.transpose(Image.FLIP_LEFT_RIGHT)
    lim = min(t.width, ate - dx); m.paste(0, (lim, 0, t.width, alt)) if lim < t.width else None; m.paste(g, (lim - some, 0)); c.paste(t, (dx, dy), m); return c

def circulo(c, cx, cy, r, sem):   # o lápis vermelho do filme: volta e pouco, traço irregular
    random.seed(sem); S = 3; l = Image.new('L', (W * S, H * S), 0); d = ImageDraw.Draw(l); a0 = random.uniform(-2.6, -2.0); P = []
    for i in range(121):
        k = i / 120; a = a0 + k * 2 * math.pi * 1.13; q = r * (1 + 0.05 * math.sin(2 * a + sem) + 0.07 * k); P.append(((cx + q * 1.06 * math.cos(a)) * S, (cy + q * math.sin(a)) * S))
    d.line(P, fill=255, width=9 * S, joint='curve'); [d.ellipse((x - 4.5 * S, y - 4.5 * S, x + 4.5 * S, y + 4.5 * S), fill=255) for x, y in (P[0], P[-1])]
    c.paste(Image.new('RGB', (W, H), VM), (0, 0), l.resize((W, H), Image.LANCZOS)); return c

def texto(c, linhas, y, x=30, passo=30):
    d = ImageDraw.Draw(c)
    for t, tam, cor, fundo in linhas:
        f = ImageFont.truetype(F, tam); l, tp, r, b = d.textbbox((0, 0), t, font=f)
        if fundo: d.rectangle((x - 12, y - 8, x + r - l + 14, y + b - tp + 16), fill=fundo); d.text((x - l, y - tp + 4), t, font=f, fill=cor)
        else: d.text((x - l, y - tp), t, font=f, fill=cor, stroke_width=9, stroke_fill=(0, 0, 0))
        y += b - tp + passo
    return c

def salva(c, nome): c.save(D / nome, quality=93); c.resize((168, 94), Image.LANCZOS).save(D / nome.replace('.jpg', '-168.png'))
T2 = [('SET THESE', 94, 'white', None), ('3 ALARMS', 160, AM, None)]

def k(px, py, x0, y0, larg): return ((px - x0) * W / larg, (py - y0) * W / larg)   # px do original → px da capa
def feita(nome, saida, corte, nums, r, luz=1.0, **kt):
    c = tesla(cena(nome, *corte, luz), **kt)
    for i, (px, py) in enumerate(nums): circulo(c, *k(px, py, *corte), r, i + 2)
    salva(texto(c, T2, 442), saida)
if __name__ == '__main__':
    feita('p4.png', 'foto-4.jpg', (300, 0, 1748), ((1761, 401), (1501, 662), (1229, 395)), 44, 1.18)
    feita('p5.png', 'foto-5.jpg', (0, 0, 2048), ((1352, 475), (1077, 788), (758, 471)), 46, 1.28, dx=-128, ate=420, some=130)
