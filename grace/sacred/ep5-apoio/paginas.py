"""Páginas de época com as palavras a circular (recurso novo do ep5): acha a palavra, rende a página e grava as caixas.
  uv run --with pymupdf python paginas.py ee          → arquivo/ee1919.jpg (Electrical Experimenter, fev/1919, «divisible by three»)
  uv run --with pymupdf python paginas.py bible <item> → procura as frases da hora num livro do Internet Archive"""
import json, re, sys, urllib.parse, urllib.request
from pathlib import Path
E = Path(__file__).parent; UA = {'User-Agent': 'archive-photo-research/1.0'}
pega = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
if sys.argv[1] == 'ee':
    import fitz
    d = fitz.open(E / 'pesquisa/ee191902.pdf'); print(len(d), 'páginas')
    for i, p in enumerate(d):
        t = p.get_text(); ach = [w for w in ('divisible', 'by three') if w in t]
        if ach: print('página', i, ach, p.rect, p.search_for('divisible'))
else:
    it = sys.argv[2]; m = json.loads(pega(f'https://archive.org/metadata/{it}')); srv, dr = m['server'], m['dir']
    djvu = [f['name'] for f in m['files'] if f['name'].endswith('_djvu.xml')]; print(srv, dr, djvu)
    for q in sys.argv[3:]:
        u = f'https://{srv}/fulltext/inside.php?item_id={it}&doc={it}&path={dr}&q=' + urllib.parse.quote(f'"{q}"')
        r = json.loads(pega(u)); print('##', q, len(r.get('matches', [])))
        for x in r.get('matches', [])[:8]:
            pr = x['par'][0]; print(pr['page'], pr.get('page_width'), pr.get('page_height'), [(b['l'], b['t'], b['r'], b['b']) for b in pr['boxes'][:4]], x['text'][:160].replace('\n', ' '))
