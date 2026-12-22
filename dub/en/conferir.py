"""conferir.py: cada frase da dublagem está no lugar e diz o que o texto diz? (transcrição × linhas.txt pelo tempo do encaixe.json)"""
import json, re, difflib, unicodedata
from pathlib import Path
D = Path(__file__).parent; R = json.loads((D / 'encaixe.json').read_text()); O = json.loads((D / 'ouvido.json').read_text()); W = [w for s in O for w in s['palavras']]
NUM = {'2': 'two', '3': 'three', '10': 'ten', '30': 'thirty', '47': 'forty seven', '38': 'thirty eight', '12': 'twelve', '40': 'forty', '9': 'nine', '15': 'fifteen', '50': 'fifty', '100': 'a hundred', '7': 'seven', '8': 'eight', '4': 'four', '6': 'six', '1': 'one', '28': 'twenty eight', '29': 'twenty nine', '200': 'two hundred', '56': 'fifty six', '138': 'one meter thirty eight', '112': 'one meter twelve'}
def n(t):
    t = unicodedata.normalize('NFKD', t.lower()).replace('’', "'"); t = re.sub(r"(\d+)[:.](\d+)", r"\1 \2", t); t = re.sub(r"[^\w\s']", ' ', t); t = re.sub(r'\d+', lambda m: NUM.get(m.group(), m.group()), t); return re.sub(r'\s+', ' ', t.replace('theo', 'theo').replace('leah', 'lia').replace('broggy', 'brogy').replace('dory', 'dorry').replace('gil ', 'gill ')).strip()
usadas = set(); ruins = []; sims = []
for z in R:
    ks = [i for i, (a, b, w) in enumerate(W) if z['s'] - 0.25 <= (a + b) / 2 <= z['e'] + 0.25]; usadas.update(ks); h = n(' '.join(W[i][2].strip() for i in ks)); r = n(z['texto']); s = difflib.SequenceMatcher(None, r, h, autojunk=False).ratio(); sims.append(s)
    if s < 0.86: ruins.append((round(s, 2), z['k'], round(z['s'], 1), r, h))
print('frases', len(R), 'semelhança média', round(sum(sims) / len(sims), 3), 'abaixo de 0,86:', len(ruins)); [print(*x, sep=' | ') for x in sorted(ruins)]
sol = [W[i] for i in range(len(W)) if i not in usadas]; print('palavras fora de qualquer frase:', [(round(a, 1), w) for a, b, w in sol][:30])
