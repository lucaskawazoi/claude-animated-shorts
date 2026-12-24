# Sons que voltam no TP14. Três contam a história: plim (o ouvido troca a palavra), clec (o parafuso frouxo), tec/clang (metal que gruda nele).
exec((Path(__file__).parent / "som-cenas-tp2/c00_ajudantes.py").read_text(), globals())
import re as _re, unicodedata
_FR = json.load(open(Path(__file__).parent.parent / "src/tp14/tempos.json"))["frases"]; _FR = _FR if isinstance(_FR, dict) else {x["id"]: x for x in _FR}
_lim = lambda s: _re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
def Q(i, pal=None, n=0):
    """segundo do filme em que começa a frase i (ou a n-ésima vez da palavra nela)"""
    f = _FR[i]; return f["a"] if pal is None else [t for w, t in f["w"] if _lim(w) == _lim(pal)][n]
def Qf(i): return _FR[i]["b"]
CANT = "8d734490b0"; DIA = "c92f207749"; TANGO = "b35088df71"; PIZZ = "d591c7d694"
def cama(i, a, b, db, lo=90, hi=9000, de=0.0, ent=0.2, sai=0.2):
    """ambiente do acervo, emendado do segundo a ao b"""
    y = bib(i)[int(de * SR) :]; k = int(0.5 * SR); n = int((b - a) * SR); o = np.zeros(n + len(y)); e = np.ones(len(y)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); j = 0
    while j < n: o[j : j + len(y)] += y * e; j += len(y) - k
    poe(a, borda(faixa(o[:n], lo, hi), ent, sai), db, nome="cama " + i)
def copo(f=2093.0, d=1.3):
    """uma nota de copo, sempre a mesma"""
    t = T(d); return borda(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.42) + 0.28 * np.sin(2 * np.pi * f * 2.32 * t) * np.exp(-t / 0.2) + 0.1 * np.sin(2 * np.pi * f * 4.25 * t) * np.exp(-t / 0.08), 0.0012, 0.2)
def plim(t, db=-4, pan=0.0, heroi=True): poe(t, copo(), db, pan=pan, heroi=heroi, nome="plim")
def clec1(f=1.0): return np.concatenate([0.9 * toc(1250 * f, 0.035, 0.5) + 0.5 * estalo(0.035, 1800, 8000, 0.004), 0.6 * toc(980 * f, 0.05, 0.6)])
def clec(t, db=-9, pan=0.0, f=1.0): poe(t, clec1(f), db, pan=pan, nome="clec")
def talher(f=2600, d=0.35): return borda(sum(a * np.sin(2 * np.pi * f * k * T(d)) * np.exp(-T(d) / q) for k, a, q in ((1, 1, 0.09), (1.48, 0.7, 0.06), (2.31, 0.5, 0.04), (3.7, 0.25, 0.02))), 0.0004, 0.03)
def tec(t, db=-3, tom=1.0, pan=0.0):
    """colher que gruda"""
    y = talher(2300 * tom, 0.4); g = tum(210, 0.2); y[: len(g)] += 0.8 * g; poe(t, y, db, pan=pan, heroi=True, nome="tec"); poe(t, estalo(0.04, 2500, 10000, 0.004), db - 4, pan=pan, nome="tec")
def clang(t, db=0, tom=1.0, pan=0.0):
    """coisa grande de ferro que gruda: o mesmo som, maior"""
    d = 1.4; u = T(d); y = sum(a * np.sin(2 * np.pi * 430 * tom * k * u) * np.exp(-u / q) for k, a, q in ((1, 1, 0.4), (1.48, 0.8, 0.3), (2.31, 0.6, 0.2), (3.7, 0.4, 0.1), (5.1, 0.25, 0.06))); g = tum(90, 0.35); y[: len(g)] += 1.6 * g
    poe(t, borda(y, 0.0006, 0.2), db, pan=pan, heroi=True, nome="clang"); poe(t, estalo(0.06, 1200, 9000, 0.008), db - 4, pan=pan, nome="clang")
_RT = np.random.default_rng(14)
def chacoalha(a, d, n, db, pan=0.0):
    """as colheres nas costas dele tilintando juntas"""
    for k in range(n): poe(a + d * k / max(1, n) + 0.02 * _RT.random(), talher(2100 + 1500 * _RT.random(), 0.14), db + 3 * _RT.random() - 1.5, pan=pan + 0.3 * _RT.random() - 0.15, nome="colheres")
def susto_geral(t, db=-6):
    """a sala inteira puxa o ar"""
    for k in range(5): poe(t + 0.02 * k, borda(faixa(ruido(0.34), 700 + 180 * k, 3600 + 300 * k) * np.linspace(0.1, 1, int(0.34 * SR)) ** 2, 0.02, 0.02), db - k, pan=0.25 * (k - 2), nome="puxa o ar")
def assobia(t, notas, db=-15, pan=0.0):
    """alguém disfarça assobiando: [(atraso, nota, duração)…]"""
    for a, s, d in notas: poe(t + a, apito(NOTA(s) * 2, NOTA(s) * 2.02, d, vib=0.012), db, pan=pan, nome="assobio")
def passaro(t, db=-18, pan=0.4, n=3):
    for k in range(n): poe(t + 0.13 * k, apito(3300 + 240 * k, 4300 - 160 * k, 0.09, vib=0.03), db - (k % 2), pan=pan, nome="passarinho")
def rinariz(t, db=-8):
    """a risada dela: escapa pelo nariz e sacode; a mesma na 11 e na 13"""
    poe(t, faixa(ruido(0.17) * np.hanning(int(0.17 * SR)), 900, 6500), db, nome="ri pelo nariz", heroi=True)
    for k, (d13, f13) in enumerate(((0.22, 1.0), (0.4, 0.94), (0.58, 0.9), (0.78, 0.84))): poe(t + d13, 0.8 * faixa(ruido(0.11) * np.hanning(int(0.11 * SR)), 700 * f13, 4200 * f13), db - 2 - 1.5 * k, nome="ri pelo nariz")
