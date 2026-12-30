"""Divide parágrafos do roteiro sem regravar a voz: roteiro.txt e voz/secoes.json passam a ter um parágrafo a mais por divisão, no tempo exato da palavra.
Parte sempre dos originais (pesquisa/roteiro-69.txt e voz/secoes-69.json). Uso: python3 dividir.py"""
import json, re
from pathlib import Path
E = Path(__file__).parent
ANTES = ['Put one hand on its back. Take', 'And then, a long way down', 'If you are the one who']   # a divisão cai antes destas frases
n = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
P = [' '.join(b.split()) for b in re.split(r'\n\s*\n', (E / 'pesquisa/roteiro-69.txt').read_text()) if b.strip()]
S = json.loads((E / 'voz/secoes-69.json').read_text()); W = json.loads((E / 'voz/palavras.json').read_text()); assert len(P) == len(S)
oP, oS = [], []
for t, s in zip(P, S):
    a = next((x for x in ANTES if x in t), None)
    if not a: oP.append(t); oS.append(dict(s)); continue
    t1, t2 = t[:t.index(a)].strip(), t[t.index(a):]; k = [n(x) for x in a.split()]
    ws = [w for w in W if s['start'] - 0.01 <= w['start'] < s['end']]; i = next(i for i in range(len(ws)) if [n(w['text']) for w in ws[i:i + len(k)]] == k)
    corte = (ws[i - 1]['end'] + ws[i]['start']) / 2; print(a, '|', ws[i - 1], ws[i], '→', round(corte, 3))
    oP += [t1, t2]; oS += [dict(s, end=min(corte, ws[i - 1]['end'] + 0.12)), dict(s, start=max(corte, ws[i]['start'] - 0.08))]
for i, s in enumerate(oS, 1): s['secao'] = f'p{i}'
assert len(oP) == len(P) + len(ANTES)
(E / 'roteiro.txt').write_text('\n\n'.join(oP) + '\n'); (E / 'voz/secoes.json').write_text(json.dumps(oS)); print(len(oP), 'parágrafos')
