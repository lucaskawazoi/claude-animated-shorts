# Efeitos e trilha da cena 12 (394,78–436,31). Traz também os ajudantes do túnel, que as cenas 25, 26 e 27 usam: `eco`, `leito`, `gota`, `pes_na_agua`.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def eco(y, atraso=0.21, n=4, k=0.5, f=1900):
    """dentro do cano: a batida volta, cada vez mais escura"""
    y = np.asarray(y, float); a = int(atraso * SR); z = np.zeros(len(y) + n * a)
    for i in range(n + 1): z[i * a : i * a + len(y)] += (faixa(y, 90, f / (1 + 0.5 * i)) if i else y) * k ** i
    return z
def leito(i, d, lo=60, hi=900, k=0.3, de=0.0):
    """som contínuo de `d` segundos: o clipe do acervo emendado nele mesmo, abafado entre lo e hi"""
    b = faixa(bib(i)[int(de * SR) :], lo, hi); k = int(k * SR); y = np.zeros(int(d * SR) + len(b)); e = np.ones(len(b)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); a = 0
    while a < d * SR: y[a : a + len(b)] += b * e; a += len(b) - k
    return y[: int(d * SR)]
def rio(a, b, db, hi=700, ent=0.3, sai=0.3, i="1857d6a781", de=0.0):
    """a água do túnel do segundo a ao b do filme"""
    poe(a, borda(leito(i, b - a, 60, hi, de=de), ent, sai), db, nome="a água do túnel")
gota = lambda f=1.0: eco(bib("6d4840a7aa")[: int(0.5 * SR)], 0.27, 4, 0.42)
def pes_na_agua(f=1.0): return junta(0.8 * faixa(bib("a4abebc87f")[: int(0.4 * SR)], 120, 3200), 0.4 * tum(80 * f, 0.16, 0.05))
def tique(f=2100): return toc(f, 0.03, 0.4)
def risada(n=6, f=560, passo_=0.125):
    """riso pelo nariz, de criança (o `risinho` da cena 6; a 9 usa esse nome para outra coisa)"""
    y = np.zeros(int((n * passo_ + 0.1) * SR))
    for i in range(n): d = 0.085; g = f * (1.12 - 0.05 * i); q = (0.7 * apito(g * 1.16, g, d) + 0.6 * faixa(ruido(d), 900, 4200) * np.hanning(int(d * SR))) * (1 - 0.11 * i); a = int(i * passo_ * SR); y[a : a + len(q)] += q
    return y
