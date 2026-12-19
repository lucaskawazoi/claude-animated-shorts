"""Busca fotos de arquivo em domínio público no Wikimedia Commons e baixa as candidatas com a licença ao lado.
Uso: python3 commons.py <pasta> <nome>='<busca>' [...]   → <pasta>/<nome>-<i>.jpg + <pasta>/licencas.jsonl + <pasta>/<nome>-folha.jpg"""
import json, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

UA = {'User-Agent': 'camadas-teste/1.0 (personal video research)'}
API = 'https://commons.wikimedia.org/w/api.php?'
LIVRE = ('public domain', 'no known', 'pd', 'cc0', 'no restrictions', 'cc by', 'cc-by')

def api(**q):
    q |= dict(format='json')
    for tentativa in range(8):   # a busca do Commons responde «too busy» em rajada
        r = json.load(urllib.request.urlopen(urllib.request.Request(API + urllib.parse.urlencode(q), headers=UA), timeout=60))
        if 'error' not in r: return r
        time.sleep(15 * (tentativa + 1))
    sys.exit(f"busca falhou: {r['error'].get('code')}")

pasta = Path(sys.argv[1]); pasta.mkdir(parents=True, exist_ok=True)
for arg in sys.argv[2:]:
    nome, busca = arg.split('=', 1)
    r = api(action='query', generator='search', gsrsearch=f'filetype:bitmap {busca}', gsrnamespace=6, gsrlimit=12,
            prop='imageinfo', iiprop='url|extmetadata|size', iiurlwidth=1920)
    paginas = sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
    feitos = []
    for p in paginas:
        ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
        lic = md.get('LicenseShortName', {}).get('value', '')
        if not any(x in lic.lower() for x in LIVRE) or ii.get('width', 0) < 900: continue
        out = pasta / f'{nome}-{len(feitos)}.jpg'
        if not out.exists():
            for tentativa in range(6):   # o Commons devolve 429 em rajada: espera e tenta de novo
                try: raw = urllib.request.urlopen(urllib.request.Request(ii['thumburl'], headers=UA), timeout=120).read(); break
                except urllib.error.HTTPError as e:
                    if e.code != 429: raise
                    time.sleep(10 * (tentativa + 1))
            out.write_bytes(raw); time.sleep(2)
        feitos.append(out)
        with open(pasta / 'licencas.jsonl', 'a') as f:
            f.write(json.dumps(dict(arquivo=out.name, titulo=p['title'], licenca=lic, autor=md.get('Artist', {}).get('value', '')[:200], pagina=ii.get('descriptionurl'))) + '\n')
        if len(feitos) == 4: break
    if feitos:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *sum((['-i', str(f)] for f in feitos), []), '-filter_complex',
                        ''.join(f'[{i}:v]scale=480:320:force_original_aspect_ratio=decrease,pad=480:320:(ow-iw)/2:(oh-ih)/2[v{i}];' for i in range(len(feitos)))
                        + ''.join(f'[v{i}]' for i in range(len(feitos))) + f'hstack=inputs={len(feitos)}' if len(feitos) > 1 else '[0:v]scale=480:320:force_original_aspect_ratio=decrease',
                        str(pasta / f'{nome}-folha.jpg')], check=False)
    print(nome, len(feitos), [p['title'][5:60] for p in paginas[:4]])
