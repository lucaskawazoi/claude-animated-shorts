#!/usr/bin/env python3
"""O que na cidade ainda é desenho antigo: peças e funções feitas só de bola, caixa e cilindro, sem ramo da arte 2 (`o.v2`).
uso: python3 src/cidade/ferramentas/falta.py [pedaço do nome do arquivo]   (número = quantas formas simples; < 3 não conta)"""
import glob, re, sys
FORMA = r"o\.(?:esf|cil|cx|geo|barra)\(|\brb\("
def bloco(s, k):
    d = 0
    for j in range(k, len(s)):
        d += (s[j] == "{") - (s[j] == "}")
        if d == 0: return s[k:j]
    return s[k:]
tot = 0
for f in sorted(glob.glob("src/cidade/lugares/*.tsx") + glob.glob("src/cidade/*.ts*")):
    if len(sys.argv) > 1 and sys.argv[1] not in f: continue
    s, R = open(f).read(), []
    for m in re.finditer(r'<(?:Peca|Vida|Repete)[^>]*?nome=(?:"([^"]+)"|\{`([^`]+)`\}|\{([^}]+)\})', s):
        k = s.find("f={", m.end() - 1)
        if 0 <= k <= m.end() + 200: R.append((m[1] or m[2] or m[3], bloco(s, k + 2)))
    for m in re.finditer(r"(?:^|\n|; ?)(?:export )?const (\w+)[^=\n]{0,80}= (?:\([^)]*\)[^=]{0,12}=> )*\(o: Obra[^)]*\) => ", s):
        R.append((m[1] + "()", bloco(s, m.end()) if s[m.end()] == "{" else s[m.end():m.end() + 300]))
    L = [(n, len(re.findall(FORMA, b))) for n, b in R if "v2" not in b]; L = [f"{n} {q}" for n, q in L if q >= 3]; tot += len(L)
    if L: print(f"{f[11:]} ({len(L)}): " + " · ".join(L))
print("faltam", tot)
