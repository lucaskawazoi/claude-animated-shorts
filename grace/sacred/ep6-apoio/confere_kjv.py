"""python3 confere_kjv.py — cada versículo do roteiro bate palavra por palavra com a KJV; e conta palavras, tempo e posição de cada sinal."""
import re,sys; sys.path.insert(0,'pesquisa'); from kjv import texto
n=lambda s: re.sub(r"[^a-z ]",'',re.sub(r"[’']",'',s.lower())).split()
R=[' '.join(p.split()) for p in open('roteiro.txt').read().split('\n\n') if p.strip()]
V={('Genesis',8,9):'But the dove found',('Jeremiah',8,7):'Yea, the stork',('1 Kings',17,4):'I have commanded',('Daniel',6,22):'My God hath',('2 Kings',6,16):'Fear not: for they',('2 Kings',6,17):'Lord, I pray thee',('Numbers',22,31):'Then the Lord opened',('Job',12,10):'In whose hand'}
for (b,c,v),ini in V.items():
    p=[x for x in R if x.startswith(ini)]; assert len(p)==1,(ini,len(p)); a=' '.join(n(p[0])); k=' '.join(n(texto(b,c,v)))
    assert a in k,(b,c,v,a,k); print('ok',b,f'{c}:{v}','inteiro' if a==k else 'trecho contínuo')
tot=sum(len(p.split()) for p in R); ac=0
for i,p in enumerate(R):
    m=re.search(r"[Tt]hat is the (first|second|third|fourth|fifth|sixth|seventh)|So that is seven|I'm Nathan Cole|warmest place on the table|through the ice",p)
    if m: print(f'p{i+1} {ac/tot*100:4.0f}% {ac/190:5.1f} min  {m[0]}')
    ac+=len(p.split())
print(len(R),'parágrafos',tot,'palavras ≈',round(tot/190,1),'min')
