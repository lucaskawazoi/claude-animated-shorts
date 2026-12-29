"""python3 kjv.py "Numbers 22:21-34" … — imprime os versículos da KJV (Gutenberg). texto(livro,cap,v)"""
import re,sys,os
T=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ep5/pesquisa/kjv.txt'),encoding='utf-8-sig').read().replace('\r','')
NOMES={'Genesis':'The First Book of Moses: Called Genesis','Numbers':'The Fourth Book of Moses: Called Numbers','2 Samuel':'The Second Book of Samuel','1 Samuel':'The First Book of Samuel','1 Kings':'The First Book of the Kings','2 Kings':'The Second Book of the Kings','Job':'The Book of Job','Psalms':'The Book of Psalms','Proverbs':'The Proverbs','Isaiah':'The Book of the Prophet Isaiah','Jeremiah':'The Book of the Prophet Jeremiah','Daniel':'The Book of Daniel','Hosea':'Hosea','Jonah':'Jonah','Matthew':'The Gospel According to Saint Matthew','Mark':'The Gospel According to Saint Mark','Luke':'The Gospel According to Saint Luke','John':'The Gospel According to Saint John','Romans':'The Epistle of Paul the Apostle to the Romans','Exodus':'The Second Book of Moses: Called Exodus'}
def livro(b):
    n=NOMES[b]; ks=[m.end() for m in re.finditer('^'+re.escape(n)+r'\s*$',T,re.M)]
    i=ks[-1]; fim=min([m.start() for x in NOMES.values() for m in re.finditer('^'+re.escape(x)+r'\s*$',T,re.M) if m.start()>i] or [len(T)])
    return ' '.join(T[i:fim].split())
def texto(b,c,v):
    m=re.search(rf'(?<!\d){c}:{v} (.*?)(?= \d+:\d+ |$)',livro(b)); return m and m[1]
if __name__=='__main__':
    for r in sys.argv[1:]:
        b,c,a,z=re.fullmatch(r'(.+) (\d+):(\d+)(?:-(\d+))?',r).groups()
        for v in range(int(a),int(z or a)+1): print(f'{b} {c}:{v}  {texto(b,c,v)}')
