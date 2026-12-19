"""Baixa do Commons pelo começo do nome do arquivo (lista do banco, não usa a busca, que cai com «too busy»).
Uso: python3 commons_nome.py <pasta> <nome>='<começo do título sem File:>' [...]   → <pasta>/<nome>-<i>.jpg + licencas.jsonl"""
import json, sys, time, urllib.parse, urllib.request
from pathlib import Path
UA = {'User-Agent': 'camadas-teste/1.0 (personal video research)'}
api = lambda **q: json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(q | dict(format='json')), headers=UA), timeout=60))
pasta = Path(sys.argv[1])
for arg in sys.argv[2:]:
    nome, pre = arg.split('=', 1)
    tit = [x['title'] for x in api(action='query', list='allimages', aifrom=pre, aiprefix=pre, ailimit=4).get('query', {}).get('allimages', [])]
    if not tit: print(nome, 0); continue
    pg = api(action='query', titles='|'.join(tit), prop='imageinfo', iiprop='url|extmetadata', iiurlwidth=1920)['query']['pages'].values()
    n = 0
    for p in pg:
        ii = p['imageinfo'][0]; lic = ii.get('extmetadata', {}).get('LicenseShortName', {}).get('value', '')
        out = pasta / f'{nome}-{n}.jpg'
        if not out.exists():
            out.write_bytes(urllib.request.urlopen(urllib.request.Request(ii['thumburl'], headers=UA), timeout=120).read()); time.sleep(2)
        with open(pasta / 'licencas.jsonl', 'a') as f: f.write(json.dumps(dict(arquivo=out.name, titulo=p['title'], licenca=lic, pagina=ii.get('descriptionurl'))) + '\n')
        n += 1
    print(nome, n, [t[5:70] for t in tit])
