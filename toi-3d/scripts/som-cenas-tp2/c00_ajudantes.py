# Sons que várias cenas usam. Roda antes das cenas (ordem do nome do arquivo).
abafa = lambda y, f=900: faixa(np.asarray(y, float), 90, f)
def ohh(d=1.2, f0=190, f1=250, f2=200, n=9):
    """rua inteira fazendo «ohhh»: vozes desafinadas com a boca em O"""
    t = T(d); u = t / d; y = np.zeros(len(t))
    for i in range(n):
        f = (f0 + (f1 - f0) * np.sin(np.pi * np.clip(u * 1.1, 0, 1)) + (f2 - f0) * u) * (1 + 0.035 * np.sin(i * 2.1)) * (2 if i % 3 == 0 else 1); p = varre(f * (1 + 0.006 * np.sin(2 * np.pi * (4.5 + 0.3 * i) * t + i))); y += sum(np.sin(k * p) / k ** 1.3 for k in range(1, 7)) * np.clip((u - 0.03 * i) * 9, 0, 1)
    return borda(faixa(y, 260, 950) * np.hanning(len(t)) ** 0.5 + 0.05 * faixa(ruido(d)[: len(t)], 500, 1800), 0.05, 0.2)
def palmas(d, f=1300, de=0.3):
    """palmas da rua por trás do vidro, emendadas até `d` segundos"""
    b = abafa(bib("ef7be773ff"), f)[int(de * SR) :]; b = b[: int(2.4 * SR)]; k = int(0.25 * SR); y = np.zeros(int(d * SR) + len(b)); a = 0; e = np.ones(len(b)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k)
    while a < d * SR: y[a : a + len(b)] += b * e; a += len(b) - k
    return y[: int(d * SR)]
def respira(d=1.3, f=1.0): return borda(faixa(ruido(d), 90 * f, 620 * f) * np.hanning(int(d * SR)) ** 1.2, 0.05, 0.1)

def ovni(d, f0=520, f1=980):
    """disco voador de brinquedo: teremim com vibrato"""
    t = T(d); u = t / d; p = varre((f0 + (f1 - f0) * np.sin(np.pi * u) ** 1.5) * (1 + 0.035 * np.sin(2 * np.pi * 7.5 * t))); return borda((np.sin(p) + 0.18 * np.sin(2 * p)) * np.sin(np.pi * u) ** 0.6, 0.05, 0.1)
def mastiga(n=4, p=0.2): 
    y = np.zeros(int((n * p + 0.1) * SR))
    for i in range(n): c = faixa(ruido(0.07), 250, 2400) * np.exp(-T(0.07) / 0.02) + 0.4 * tum(180, 0.07, 0.02, 0.4); a = int(i * p * SR); y[a : a + len(c)] += c[: len(y) - a] * (0.8 + 0.2 * (i % 2))
    return y
def panela(f=620, d=0.5):
    """panela no chão: metal oco"""
    t = T(d); return borda(sum(a * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t / q) for k, a, q in ((1, 1, 0.12), (1.71, 0.7, 0.1), (2.93, 0.5, 0.07), (4.6, 0.35, 0.04))) + 0.7 * estalo(d, 600, 7000, 0.012)[: len(t)], 0.0006, 0.06)
def ap(t, db=-12, pan=0.0, nome="apaga"): B(t, "c6b3697f9a", db, corta=0.5, some=0.2, pan=pan)
def risca(t, db=-9, pan=0.0): B(t, "344f538d1c", db, corta=0.8, some=0.3, pan=pan)
def plim(t, db=-14, n=(12, 16, 19), pan=0.0): poe(t, acorde([(0.05 * i, NOTA(k + 12)) for i, k in enumerate(n)], 0.9), db, pan=pan, nome="plim")
