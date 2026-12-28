import re,collections,sys
c=collections.Counter(); s=collections.Counter()
for l in open('/home/lucaskawazoi/.local/share/my-hub/topete-ep2/arte-primeiro/estudio/estudio.log'):
    m=re.match(r'(\d\d):(\d)\d:\d\d .*fotos ([\d já]+)\]',l)
    if m:
        k=m[1]+':'+m[2]+'0'; n=len([x for x in m[3].split() if x!='já']); c[k]+=n; s[k]+='mesma aba' in l
for k in list(c)[-9:]: print(k,c[k],'fotos ·',s[k],'pedidos na mesma aba')
