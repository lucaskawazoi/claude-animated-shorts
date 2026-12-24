#!/usr/bin/env python3
"""Voz do TP14 -> src/tp14/tempos.json e voz.json. O filme começa PRE segundos antes da voz (o voo da colher)."""
import json, os
V = '/home/lucaskawazoi/.local/share/my-hub/topete-ep2/linha/tp14/voz/'
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'tp14')
PRE = 2.4
d = json.load(open(V + 'narracao.json')); e = json.load(open(V + 'voz.json'))
F = {f"{int(l['c'])}.{l['n']}": {'a': round(l['a'] + PRE, 3), 'b': round(l['b'] + PRE, 3), 'x': l['x'], 'w': [[w, round(t + PRE, 3)] for w, t in l['w']]} for l in d['linhas']}
assert len(F) == len(d['linhas']) and all(f['b'] > f['a'] for f in F.values())
json.dump({'pre': PRE, 'fim': round(d['fim'] + PRE, 3), 'frases': F}, open(os.path.join(D, 'tempos.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump([0] * round(PRE * 50) + e, open(os.path.join(D, 'voz.json'), 'w'), separators=(',', ':'))
print(len(F), 'frases', d['fim'] + PRE)
