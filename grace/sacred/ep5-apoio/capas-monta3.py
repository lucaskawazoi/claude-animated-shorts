"""Capas com Tesla em preto e branco + Jesus com o rosto maior + uma pessoa (Lucas, Ilha FOURTH, 29/12 12h55).
Na pasta do episódio: uv run -q --with pillow python capas/monta3.py"""
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps
D = Path(__file__).parent; sys.path.insert(0, str(D))
from monta2 import AM, W, H, cena, circulo, k, salva, texto

def recorte(c, alt, dx, dy):   # a foto real de c. 1890, recortada, com contorno claro de colagem (molde das outras capas do canal)
    t = Image.open('/home/lucaskawazoi/.local/share/my-hub/fourth-watch/melhoria-2912/real/tesla1890-0-rec.png'); a = t.getchannel('A')
    b = ImageOps.expand(a, 60, 0); b = b.filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.MinFilter(31)).crop((60, 60, 60 + t.width, 60 + t.height)); a = ImageChops.lighter(a, b)   # fecha os furos do recorte (olho e colarinho)
    o = Image.open('/home/lucaskawazoi/.local/share/my-hub/fourth-watch/melhoria-2912/real/tesla1890-0.jpg').convert('L').resize(t.size, Image.LANCZOS)
    t, a = [i.resize((round(t.width * alt / t.height), alt), Image.LANCZOS) for i in (ImageOps.autocontrast(o, 1), a)]
    q = Image.new('L', (W, H), 0); q.paste(a, (dx, dy)); som = q.filter(ImageFilter.GaussianBlur(18)).point(lambda v: int(v * 0.85))
    c.paste((0, 0, 0), (8, 5), som); c.paste((245, 240, 228), (0, 0), q.filter(ImageFilter.MaxFilter(9))); f = Image.new('L', (W, H)); f.paste(t, (dx, dy)); c.paste(ImageEnhance.Contrast(f.convert('RGB')).enhance(1.08), (0, 0), q); return c

T = [('SET THESE', 88, 'white', None), ('3 ALARMS', 150, AM, None)]
if __name__ == '__main__':
    cr = (0, 0, 2048); g = 2048 / 2000
    c = cena('c1.png', *cr, 1.22); [circulo(c, *k(x * g, y * g, *cr), 34, i + 2) for i, (x, y) in enumerate(((1882, 270), (1737, 433), (1569, 267)))]
    salva(texto(recorte(c, 705, -112, 26), T, 466), 'jesus-a.jpg')
