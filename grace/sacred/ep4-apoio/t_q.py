"""Quadros soltos do filme em tempos dados: python t_q.py <saida.jpg> <colunas> t1 t2 …  (EP=ep4.py)"""
import sys; a = sys.argv[1:]; sys.argv = ['x']
import filme as F
from PIL import Image, ImageDraw
c = int(a[1]); ts = [float(x) for x in a[2:]]; S = Image.new('RGB', (640 * c, 360 * -(-len(ts) // c)))
for i, t in enumerate(ts):
    n = int(t * 30); q = next(F.quadros(n, n + 1)).resize((640, 360)); ImageDraw.Draw(q).text((6, 4), str(t), fill=(255, 255, 0)); S.paste(q, (640 * (i % c), 360 * (i // c)))
S.save(a[0], quality=88)
