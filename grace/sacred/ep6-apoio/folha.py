"""Folha de conferência das imagens: python3 folha.py saida.jpg nome…"""
import sys
from PIL import Image, ImageDraw
ns=sys.argv[2:]; c=6; w,h=400,267; o=Image.new('RGB',(c*w,-(-len(ns)//c)*(h+18)))
for i,n in enumerate(ns):
    try: im=Image.open(f'ia/{n}.png').convert('RGB').resize((w,h))
    except Exception: continue
    x,y=i%c*w,i//c*(h+18); o.paste(im,(x,y+18)); ImageDraw.Draw(o).text((x+4,y+3),n,fill=(255,255,0))
o.save(sys.argv[1],quality=85)
