# transcreve o rascunho inteiro e lista o que saiu diferente do texto
import sys,re,difflib; sys.path.insert(0,'/home/lucaskawazoi/development/my-hub/scripts')
import voz_azure as v, unicodedata
from pathlib import Path
P=Path(__file__).parent/sys.argv[1]; N=lambda s:re.sub(r"[^a-z0-9 ]","",unicodedata.normalize("NFD",s.lower().replace("-"," ")).encode("ascii","ignore").decode()).split()
a=v.le(str(P/"inteiro.wav")); T=60*48000; h=[]
for i in range(0,len(a),T): h+=[w["text"] for w in v.ouve(a[i:i+T],"pt-BR")]
A=N(" ".join((P/f"c{n:02d}.txt").read_text() for n in range(1,len(list(P.glob("c*.txt")))+1))); B=N(" ".join(h))
for o,i,j,k,l in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if o!="equal": print(" ".join(A[max(0,i-2):i]),"[",*A[i:j],"→",*B[k:l],"]")
