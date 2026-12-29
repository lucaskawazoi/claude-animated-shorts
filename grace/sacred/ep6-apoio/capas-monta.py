"""Capas do ep6 (regra do Lucas, Ilha FOURTH, 29/12 12h55: Tesla em preto e branco + Jesus com o rosto maior + uma pessoa). Na pasta do episódio: uv run -q --with pillow python capas/monta.py"""
import sys
from pathlib import Path
D = Path(__file__).parent; sys.path.insert(0, str(D))
from monta2 import AM, cena, salva, texto
from monta3 import recorte
from PIL import Image
def faz(img, saida, l1, t1, l2, t2, corte=(0, 0, 2048), luz=1.32, y=None, alt=664, dx=-126, dy=62):
    c = cena(img, *corte, luz); recorte(c, alt, dx, dy)
    salva(texto(c, [(l1, t1, 'white', None), (l2, t2, AM, None)], y or 452), saida)
faz('a1.png', 'A.jpg', 'YOUR DOG', 92, 'SEES HIM', 142)
faz('b2.png', 'B.jpg', 'WHILE', 92, 'YOU SLEEP', 142)
faz('c1.png', 'C.jpg', 'SENT', 92, 'TO YOU', 142)
f = Image.new('RGB', (1290, 1130), 'white')
for i, n in enumerate('ABC'):
    f.paste(Image.open(D / f'{n}.jpg').resize((640, 360)), ((i % 2) * 650, (i // 2) * 370)); f.paste(Image.open(D / f'{n}-168.png'), (20 + i * 190, 760))
f.crop((0, 0, 1290, 870)).save(D / '_folha3.jpg', quality=88)
