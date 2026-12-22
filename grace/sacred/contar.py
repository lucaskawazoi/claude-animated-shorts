"""Posição (%) de cada parágrafo do roteiro, contra a régua da ficha (DNA §4). Uso: python3 contar.py <roteiro.txt>"""
import re, sys
P = [' '.join(x.split()) for x in re.split(r'\n\s*\n', open(sys.argv[1]).read()) if x.strip()]
N, c = sum(len(p.split()) for p in P), 0
for i, p in enumerate(P):
    n = len(p.split()); print(f'p{i + 1:<3} {100 * c / N:5.1f}% {n:4} {p[:70]}'); c += n
print(N, 'palavras,', sum(map(len, P)), 'caracteres,', round(N / 190, 1), 'min a 190/min')
