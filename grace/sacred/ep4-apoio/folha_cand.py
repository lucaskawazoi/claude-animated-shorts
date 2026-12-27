"""Contact sheet of images: python folha_cand.py <saida.jpg> <colunas> <arquivos...>"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
s,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
w,h=1800//c,int(1800//c*.78); f=Image.new('RGB',(w*c,h*((len(fs)+c-1)//c)),(40,40,40)); d=ImageDraw.Draw(f)
for i,p in enumerate(fs):
    try: im=Image.open(p).convert('RGB')
    except Exception as e: print(p,e); continue
    t=f'{Path(p).stem} {im.width}x{im.height}'; im.thumbnail((w-6,h-20)); f.paste(im,(i%c*w+3,i//c*h+16)); d.text((i%c*w+4,i//c*h+2),t,fill=(255,255,0))
f.save(s,quality=84); print(len(fs))
