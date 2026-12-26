"""Candidatas do Commons por CATEGORIA (lista do banco: não cai com «too busy» como a busca). Miniaturas de 330 px.
Uso: python3 commons_cat.py <pasta> nome='<Categoria>' […]  (a escolhida baixa com commons_lote.py baixar: mesmo indice.json)"""
import json, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
UA = {'User-Agent': 'archive-photo-research/1.0 (personal, low volume)'}
def abrir(u):
    for k in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503): raise
            time.sleep(6 * (k + 1))
        except OSError: time.sleep(3)
    return b''
cand = Path(sys.argv[1]) / 'cand'; ix = cand / 'indice.json'; I = json.loads(ix.read_text()) if ix.exists() else {}
for arg in sys.argv[2:]:
    nome, cat = arg.split('=', 1); n = 0
    r = json.loads(abrir('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(dict(action='query', generator='categorymembers', gcmtitle='Category:' + cat, gcmtype='file', gcmlimit=30, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=330, format='json'))) or b'{}')
    for p in r.get('query', {}).get('pages', {}).values():
        ii = p['imageinfo'][0]; lic = ii.get('extmetadata', {}).get('LicenseShortName', {}).get('value', '')
        if n == 12 or 'image/' not in ii.get('mime', '') or 'svg' in ii['mime'] or ii.get('width', 0) < 700 or 'thumburl' not in ii: continue
        f = cand / f'{nome}-{n}.jpg'; d = abrir(ii['thumburl'])
        if not d: continue
        f.write_bytes(d); I[f'{nome}-{n}'] = dict(titulo=p['title'], licenca=lic, pagina=ii.get('descriptionurl'), larg=ii['width']); print(f'{nome}-{n}', ii['width'], lic[:22], p['title'][5:100], flush=True); n += 1; time.sleep(.4)
    if not n: print(nome, 'nada em', cat, flush=True)
    ix.write_text(json.dumps(I, ensure_ascii=False, indent=0))
print('FIM')
