# radio.py <versão>: roteiro inteiro em voz de rascunho (Azure caio, o mesmo da cena aprovada) + os sons que contam a história.
# linha entre parênteses: som conhecido entra ali; «(silêncio…)» vira pausa; o resto é direção e não soa.
import json,re,subprocess,sys,wave,array,math
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
D=Path(__file__).parent; L=D.parents[1]; v=sys.argv[1]; so=sys.argv[2:]; P=D/v; P.mkdir(exist_ok=True); TX=48000
V="/home/lucaskawazoi/development/my-hub/scripts/voz_azure.py"
s15=lambda n:L/f"tp15/som/fx-{n}.wav"; s=lambda t,n:L/f"{t}/som/fx-{n}.wav"
SOM={ # nome: (arquivo, dB, segundos que segura a fala, corta em)
 "fóm longe":(s("tp11","buzina"),-19,.9,None),"fóm":(s("tp11","buzina"),-6,.75,None),"crec":(s("tp13","lapis-quebra"),7,.8,.8),"plá":(s15("palma"),0,.55,None),"plaf":(s15("tapinha"),14,.6,None),
 "blém":(s("tp3","sino"),-6,2.2,4),"varre":(s15("varre"),-8,.5,None),"motor":(s("tp11","motor"),-12,1.3,2.2),"racha":(s("tp13","asfalto-racha"),-8,1.2,2.9),"porta":(s15("porta-sai"),-6,1.0,2.5),
 "torre":(s15("torre-range"),-6,1.6,5),"encosta":(s15("poste"),-5,1.2,3),"escada":(s15("tijolo-1"),-5,.7,None),"ferro":(s15("ferro-geme"),-5,1.0,None),"passo":(s15("passo-a"),14,.35,None),"passos":(s("tp13","pes-no-chao"),-3,.9,None)}
C=[]
for c in re.split(r"(?m)^# ",(D.parent/f"roteiro/{v}.txt").read_text())[1:]:
    t,b=c.split("\n",1); ev=[]; o=[]   # ev: (depois da palavra n, som)
    for l in filter(None,(x.strip() for x in b.split("\n"))):
        if l[0]!="(": ev.append((len(o),"linha")) if o and (not ev or ev[-1][0]!=len(o)) else None; o+=l.split(); continue
        n=next((k for k in ["tlec",*SOM] if l[1:].startswith(k) and re.match(r"[);,\s]",l[1+len(k):])),None)
        if n: ev.append((len(o),n))
        elif l.startswith("(sil"): ev.append((len(o),"pausa"))
    C.append((t," ".join(o),ev))
def um(c):
    f=P/f"c{int(c[0].split()[0]):02d}.txt"; 
    if f.exists() and f.read_text()==c[1] and f.with_suffix(".json").exists(): return f.stem+" igual"
    f.write_text(c[1]); r=subprocess.run(["python3",V,"falar","--voz","caio","--estilo","excited","--ritmo","+32%","--altura","160","--arquivo",str(f),"--saida",str(f.with_suffix(".mp3")),"--palavras",str(f.with_suffix(".json"))],capture_output=True,text=True)
    return f.stem+" "+(r.stdout+r.stderr).strip()[-200:]
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(um,C): print(r,flush=True)
def le(f,corta):
    r=subprocess.run(["ffmpeg","-nostdin","-v","error","-i",str(f),*(["-t",str(corta),"-af",f"afade=t=out:st={corta*.6}:d={corta*.4}"] if corta else []),"-ac","1","-ar",str(TX),"-f","s16le","-"],capture_output=True,check=True); return array.array("h",r.stdout)
FX={k:le(a[0],a[3]) for k,a in SOM.items()}
XIC=array.array("h",bytes(2*int(1.3*TX)))
for j,(g,f) in enumerate([(.8,1),(1,1.03),(.7,.98)]):   # porcelana
    for k in range(int(.35*TX)):
        x=k/TX; y=sum(m*math.sin(2*math.pi*h*f*x)*math.exp(-x*d) for m,h,d in((.5,2350,28),(.35,3980,40),(.25,6120,60),(.15,8300,90))); i=int((.1+.38*j)*TX)+k; XIC[i]=max(-32767,min(32767,XIC[i]+int(8000*g*y*min(1,x*2000))))
def quieto(a,i,j):
    i,j=max(0,i),min(len(a)-480,j); return min(range(i,max(j,i+1),240),key=lambda x:max(map(abs,a[x:x+240]),default=0))+120
voz=array.array("h"); efe=[]; srt=[]; cenas=[]; k=0
ts=lambda s:"%02d:%02d:%02d,%03d"%(s//3600,s//60%60,s%60,round(s%1*1000)%1000)
for t,o,ev in C:
    n=int(t.split()[0]); W=json.loads((P/f"c{n:02d}.json").read_text()); assert len(W)==len(o.split()),(n,len(W),len(o.split()))
    with wave.open(str(P/f"c{n:02d}.azure.wav")) as w: a=array.array("h",w.readframes(w.getnframes()))
    cenas.append((round(len(voz)/TX,1),t)); c0=0; dsl=[]   # dsl: (palavra, deslocamento em s até ela)
    base=len(voz)/TX; dsl.append((0,base))
    for p,q in ev:
        z=len(a) if p>=len(W) else 0 if p==0 else quieto(a,int((W[p-1]["end"]-.08)*TX),int((W[p]["start"]+.08)*TX))
        voz+=a[c0:z]; c0=z; at=len(voz)
        if q=="linha": dur=max(0,.42-(W[p]["start"]-W[p-1]["end"]))   # respiro entre falas: completa até 0,42 s
        elif q=="pausa": dur=.8
        elif q=="tlec": efe.append((at,XIC,1)); dur=1.3
        else: efe.append((at,FX[q],10**(SOM[q][1]/20))); dur=SOM[q][2]
        voz+=array.array("h",bytes(2*int(dur*TX))); dsl.append((p,len(voz)/TX-z/TX))
    voz+=a[c0:]
    fr=[]
    for i,w in enumerate(W):
        d=[x for p,x in dsl if p<=i][-1]; w["start"]+=d; w["end"]+=d; fr.append(w)
        if re.search(r"[.!?…]»?$",w["text"]) or i==len(W)-1: k+=1; srt.append(f"{k}\n{ts(fr[0]['start'])} --> {ts(fr[-1]['end'])}\n{' '.join(x['text'] for x in fr)}\n"); fr=[]
    voz+=array.array("h",bytes(2*int(.8*TX)))
voz+=array.array("h",bytes(2*TX))
for at,f,g in efe:
    for i in range(min(len(f),len(voz)-at)): voz[at+i]=max(-32767,min(32767,int(voz[at+i]+f[i]*g)))
with wave.open(str(P/"inteiro.wav"),"wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(TX); w.writeframes(voz.tobytes())
(P/"inteiro.srt").write_text("\n".join(srt)); (P/"cenas.json").write_text(json.dumps(cenas,ensure_ascii=False,indent=0))
subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",str(P/"inteiro.wav"),"-af","loudnorm=I=-16:TP=-1.5","-ar","48000","-b:a","96k",str(P/"inteiro.mp3")],check=True)
print("total",round(len(voz)/TX/60,2),"min"); print(*[f"{int(a//60)}:{int(a%60):02d} {t}" for a,t in cenas],sep="\n")
