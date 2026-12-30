"""Folhas do filme inteiro: um quadro do meio de cada plano, com tempo, parágrafo e a frase falada. → pesquisa/prova/f<n>.jpg (30 por folha)"""
import os, json, sys; from concurrent.futures import ProcessPoolExecutor
os.environ.setdefault('EP','ep6.py'); import filme; from PIL import Image, ImageDraw
P=json.load(open('plano.json'))['planos']
def um(i):
    p=P[i]; n=p['a']+int((p['b']-p['a'])*0.62); return i, next(filme.quadros(n,n+1)).resize((480,270))
if __name__=='__main__':
    os.makedirs('pesquisa/prova',exist_ok=True); c,l=5,6
    with ProcessPoolExecutor(6) as ex: Q=dict(ex.map(um,range(len(P))))
    for f in range(0,len(P),c*l):
        o=Image.new('RGB',(480*c,300*l),(15,15,15)); d=ImageDraw.Draw(o)
        for k,i in enumerate(range(f,min(f+c*l,len(P)))):
            x,y=k%c*480,k//c*300; o.paste(Q[i],(x,y+30)); p=P[i]; d.text((x+4,y+8),f"{p['a']//1800}:{p['a']/30%60:04.1f} ({(p['b']-p['a'])/30:.1f}s) {p['id']} «{p.get('frase','Nathan')}»",fill=(255,255,120),font_size=17)
        o.save(f'pesquisa/prova/f{f//(c*l)+1:02d}.jpg',quality=82)
    print(len(P))
