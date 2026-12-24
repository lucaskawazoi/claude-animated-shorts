# Sons que se repetem no TP2. O fio de quem acredita tem um som só, em todo o filme: um zumbido morno de corda + sininho. Lia = agudo, Gil = grave.
exec((Path(__file__).parent / "som-cenas-tp2/c00_ajudantes.py").read_text(), globals())
def zumbe(d, n=0, ent=0.25, sai=0.3):
    """o fio aceso: acorde de corda morna, com um tremular lento"""
    t = T(d); y = sum(a * np.sin(2 * np.pi * NOTA(n + k) / 2 * t * (1 + 0.0008 * i) + i) for i, (k, a) in enumerate([(0, 1), (0.06, 0.8), (7, 0.55), (12, 0.4), (19, 0.16)])) * (0.78 + 0.22 * np.sin(2 * np.pi * 5.2 * t)); return borda(y, ent, sai)
def fio(t, d, db, n=0, pan=0.0, **k): poe(t, zumbe(d, n, **k), db, pan=pan, nome="fio aceso")
def nasce(t, n=12, db=-12, pan=0.0): poe(t, acorde([(0, NOTA(n)), (0.07, NOTA(n + 7)), (0.15, NOTA(n + 12))], 0.9), db, pan=pan, nome="o fio nasce")
def apaga(t, n=12, db=-13, pan=0.0): poe(t, apito(NOTA(n), NOTA(n - 9), 0.42, vib=0.02), db, pan=pan, nome="o fio apaga"); poe(t + 0.02, sopro(0.3), db - 6, pan=pan, nome="o fio apaga")
def arrebenta(t, db=-6, tom=1.0, pan=0.0): B(t, "62740c448c", db, tom=tom, pan=pan, corta=0.8, some=0.3); poe(t, estalo(0.05, 1800, 9000, 0.005), db - 5, pan=pan, nome="arrebenta")
def range_(t, d, db, i="677d519cb0", tom=1.0, de=0.1, pan=0.0): B(t, i, db, de=de, corta=d, some=0.08, tom=tom, pan=pan)
def anda(a, b, n, db, f=1.0, pan=(0, 0)):
    for k in range(n): u = k / max(1, n - 1); poe(a + (b - a) * u, passo(f * (1 + 0.06 * (k % 2))), db, pan=pan[0] + (pan[1] - pan[0]) * u, nome="passo")
def agua(a, b, db, lo=300, hi=5200, ent=0.04, sai=0.05):
    """torneira aberta, do segundo a ao b"""
    y = bib("fecabe33bb"); m = y[int(0.5 * SR) : int(2.1 * SR)]; k = int(0.2 * SR); n = int((b - a) * SR); o = np.zeros(n + len(m)); e = np.ones(len(m)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); i = 0
    while i < n: o[i : i + len(m)] += m * e; i += len(m) - k
    poe(a, borda(faixa(o[:n], lo, hi), ent, sai), db, nome="água")
def cama(i, a, b, db, lo=90, hi=9000, de=0.0, ent=0.2, sai=0.2):
    """ambiente do acervo, emendado do segundo a ao b"""
    y = bib(i)[int(de * SR) :]; k = int(0.5 * SR); n = int((b - a) * SR); o = np.zeros(n + len(y)); e = np.ones(len(y)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); j = 0
    while j < n: o[j : j + len(y)] += y * e; j += len(y) - k
    poe(a, borda(faixa(o[:n], lo, hi), ent, sai), db, nome="cama " + i)

# A linha do filme: a cena 2 ganhou 16,3 s em 46,6 (o campeão, a tampa do ônibus, a chamada). As cenas escrevem no tempo antigo, como a imagem (`anda` em Ep.tsx). CRU[0] = 2 escreve no tempo do filme.
_anda_t = anda_t
def anda_t(t):
    if CRU[0] == 2: return t
    t = _anda_t(t); return t if t < 46.6 else 62.9 + (t - 46.6) / 0.7212 if t < 48.05 else t + 16.88
