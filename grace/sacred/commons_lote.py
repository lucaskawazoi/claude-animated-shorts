"""Fotos de arquivo do Commons em dois passos, com espera no 429 (o Commons limita rajada e às vezes devolve «too busy»).
  python3 commons_lote.py buscar <pasta> nome='<busca>' [...]     candidatas (só miniaturas de 320) → <pasta>/cand/<nome>-<i>.jpg + folha
  python3 commons_lote.py baixar <pasta> nome-i=<nome-final> [...]  baixa a escolhida em 1920 → <pasta>/<nome-final>.jpg + licencas.jsonl"""
import json, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
UA = {'User-Agent': 'archive-photo-research/1.0 (personal, low volume)'}
LIVRE = ('public domain', 'no known', 'pd', 'cc0', 'no restrictions', 'cc by', 'cc-by')

def abrir(url):
    for k in range(7):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503): raise
            time.sleep(min(int(e.headers.get('Retry-After') or 0) or 8 * (k + 1), 60))
    sys.exit(f'429 repetido: {url[:90]}')

def api(**q):
    for k in range(6):
        r = json.loads(abrir('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(q | dict(format='json', maxlag=5))))
        if 'error' not in r: return r
        time.sleep(10 * (k + 1))
    sys.exit(str(r['error'])[:200])

modo, pasta = sys.argv[1], Path(sys.argv[2]); cand = pasta / 'cand'; cand.mkdir(parents=True, exist_ok=True)
idx_f = cand / 'indice.json'; idx = json.loads(idx_f.read_text()) if idx_f.exists() else {}
for arg in sys.argv[3:]:
    nome, val = arg.split('=', 1)
    if modo == 'buscar':
        r = api(action='query', generator='search', gsrsearch=f'filetype:bitmap {val}', gsrnamespace=6, gsrlimit=12, prop='imageinfo',
                iiprop='url|extmetadata|size', iiurlwidth=320)
        n = 0
        for p in sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99)):
            ii = p['imageinfo'][0]; md = ii.get('extmetadata', {}); lic = md.get('LicenseShortName', {}).get('value', '')
            if not any(x in lic.lower() for x in LIVRE) or ii.get('width', 0) < 800 or n == 6: continue
            f = cand / f'{nome}-{n}.jpg'
            if not f.exists(): f.write_bytes(abrir(ii['thumburl'])); time.sleep(0.7)
            idx[f'{nome}-{n}'] = dict(titulo=p['title'], licenca=lic, pagina=ii.get('descriptionurl'), larg=ii['width']); n += 1
            print(f'{nome}-{n - 1}', ii['width'], lic, p['title'][5:95])
        idx_f.write_text(json.dumps(idx, ensure_ascii=False, indent=0)); time.sleep(1.5)
    else:
        i = idx[nome]; out = pasta / f'{val}.jpg'
        if out.exists(): print('cache', out.name); continue
        ii = next(iter(api(action='query', titles=i['titulo'], prop='imageinfo', iiprop='url', iiurlwidth=1920)['query']['pages'].values()))['imageinfo'][0]
        out.write_bytes(abrir(ii['thumburl'] if i['larg'] > 1920 else ii['url'])); time.sleep(1.5)
        with open(pasta / 'licencas.jsonl', 'a') as f: f.write(json.dumps(dict(arquivo=out.name, **i), ensure_ascii=False) + '\n')
        print('ok', out.name, out.stat().st_size // 1024, 'KB')
if modo == 'buscar':
    from PIL import Image, ImageDraw
    fs = sorted(cand.glob('*-[0-9].jpg')); c = 8; F = Image.new('RGB', (240 * c, 200 * ((len(fs) + c - 1) // c)), 'white')
    for k, f in enumerate(fs):
        im = Image.open(f).convert('RGB'); im.thumbnail((236, 180)); F.paste(im, (240 * (k % c), 200 * (k // c) + 14)); ImageDraw.Draw(F).text((240 * (k % c) + 2, 200 * (k // c)), f.stem, fill='red')
    F.save(cand / 'folha.jpg', quality=85); print('folha', len(fs))
