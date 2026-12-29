"""Mapas da Library of Congress: python3 mapas.py '<busca>' (lista) · python3 mapas.py baixar <id do item> <largura> <saida.jpg>"""
import json, sys, urllib.parse, urllib.request
UA = {'User-Agent': 'archive-photo-research/1.0'}
pega = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
if sys.argv[1] != 'baixar':
    r = json.loads(pega('https://www.loc.gov/maps/?' + urllib.parse.urlencode(dict(q=sys.argv[1], fo='json', c=25, at='results'))))
    for x in r['results']: print(x.get('date'), (x.get('title') or '')[:95], x.get('id'), (x.get('image_url') or [''])[-1][:140])
else:
    r = json.loads(pega(sys.argv[2].replace('http:', 'https:') + '?fo=json'))
    u = [x for x in r['item'].get('image_url') or r['resources'][0].get('image') and [r['resources'][0]['image']] if 'iiif' in x][-1].split('#')[0]
    u = u.split('/full/')[0] + f'/full/{sys.argv[3]},/0/default.jpg'; d = pega(u); open(sys.argv[4], 'wb').write(d); print(u, len(d), r['item'].get('title'))
