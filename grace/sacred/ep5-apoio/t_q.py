"""Quadros soltos: t_q.py <saida.jpg> <t1> <t2> … (segundos do filme)"""
import os, sys
os.environ.setdefault('EP', 'ep5.py'); sys.argv, a = ['filme.py'], sys.argv[1:]
from PIL import Image, ImageDraw
import filme
F = Image.new('RGB', (640 * 3, 360 * ((len(a) + 1) // 3)))
for i, t in enumerate(a[1:]):
    n = int(float(t) * 30); q = next(filme.quadros(n, n + 1)).resize((640, 360)); ImageDraw.Draw(q).text((6, 4), t, fill=(255, 255, 0)); F.paste(q, (640 * (i % 3), 360 * (i // 3)))
F.save(a[0], quality=90)
