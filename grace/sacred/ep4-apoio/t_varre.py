"""Varre todos os quadros de giz e gira a cada 0,2 s (o quadro do meio não pega erro no começo do traço)."""
import json, sys; sys.argv = ['x']
import filme as F
P = json.loads(open('plano.json').read())['planos']; n = 0
for p in P:
    if p['molde'] in ('giz', 'gira'):
        for k in [*range(0, p['b'] - p['a'], 6), p['b'] - p['a'] - 1]: F.moldar(p, k); n += 1
print('ok', n, 'quadros')
