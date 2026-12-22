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
