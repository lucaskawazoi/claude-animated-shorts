# Acha defeito que SÓ existe em movimento: compara cada quadro do filme com o MESMO quadro montado sozinho (previa.mjs com QUADROS=…, que monta a cena do zero).
# Os dois têm de ser iguais; diferença num bloco pequeno = peça que ficou com valor velho de um quadro para outro (mão sem dedos, traço que não aparece).
#   uv run --with numpy --with pillow python3 scripts/isolado-x-movimento.py <filme.mp4> <lista.json [[plano, quadro a 25 q/s], …]> <pasta das fotos f<quadro>.jpg> <quadro em que o filme começa> <folha.jpg> [quantos]
# A folha mostra os piores, à esquerda o movimento e à direita o isolado. Profundidade de campo e granulado só existem no filme cheio: ignore borrão liso.
import json,sys,subprocess,os
import numpy as np
from PIL import Image, ImageDraw
filme,lista,pasta,n0,saida=sys.argv[1:6]; n0=int(n0); Q=int(sys.argv[6]) if len(sys.argv)>6 else 28; W,H=640,360; B=20
L=json.load(open(lista)); quer={n-n0:(id,n) for id,n in L}; fs={round(float(x[1:-4]),2):x for x in os.listdir(pasta)}
sel="+".join(f"eq(n\\,{k})" for k in sorted(quer))
p=subprocess.Popen(["ffmpeg","-v","error","-i",filme,"-vf",f"select='{sel}',scale={W}:{H}:flags=area","-vsync","0","-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE); R=[]
for k in sorted(quer):
    b=p.stdout.read(W*H*3)
    if len(b)<W*H*3: print("faltou",k); break
    id,n=quer[k]; v=np.frombuffer(b,np.uint8).reshape(H,W,3); i=np.asarray(Image.open(f"{pasta}/{fs[round(float(n),2)]}").convert("RGB").resize((W,H),Image.BOX))
    d=np.abs(v.astype(int)-i).mean(2); bl=d.reshape(H//B,B,W//B,B).mean((1,3)); y,x=np.unravel_index(bl.argmax(),bl.shape); R.append((round(float(bl.max()),1),int((bl>25).sum()),id,n,(int(x)*B,int(y)*B),v.copy(),i))
R.sort(key=lambda r:-r[0]); print(len(R),"quadros;",[(r[2],r[3],r[0],r[1]) for r in R[:80]])
cel=[]
for m,c,id,n,(x,y),v,i in R[:Q]:
    x0=min(max(0,x-60),W-160); y0=min(max(0,y-50),H-120); S=Image.new("RGB",(480,180))
    for j,a in enumerate((v,i)): S.paste(Image.fromarray(a[y0:y0+120,x0:x0+160]).resize((240,180),Image.LANCZOS),(j*240,0))
    ImageDraw.Draw(S).text((4,4),f"{id} {n/25:.2f}s m{m}",fill=(255,0,0)); cel.append(S)
F=Image.new("RGB",(1920,180*((len(cel)+3)//4)))
for j,c in enumerate(cel): F.paste(c,((j%4)*480,(j//4)*180))
F.save(saida,quality=90)
