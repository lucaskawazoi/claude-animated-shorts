# TP6 · relógio e sons que o filme inteiro usa. `q("1d", .3)` = 0,3 s depois do começo do plano 1d; `W("1.2", "nao")` = instante da palavra. Regravou ou recortou, tudo anda junto.
# Antes de misturar: `bun scripts/tp6-quadros.tsx | python3 scripts/som-cenas-tp6/planos.py` refaz a lista de planos.
import re as _re, unicodedata as _u
_L6 = Path.home() / ".local/share/my-hub/topete-ep2/linha/tp6"; _PL = json.load(open(_L6 / "som-planos.json")); _FR = json.load(open(Path(sys.argv[0]).resolve().parent.parent / "src/tp6/tempos.json"))["frases"]
q = lambda i, s=0.0: _PL[i][0] + s
def qf(i, f): return _PL[i][0] + _PL[i][1] * f
_li = lambda s: _re.sub(r"[^a-z0-9]", "", _u.normalize("NFD", s.lower()))
def W(i, w, n=1):
    for p, a, b in _FR[i]["p"]:
        if _li(p) == _li(w):
            n -= 1
            if n == 0: return a
    raise SystemExit(f"palavra {w} não está em {i}")
def ini(i): return _FR[i]["a"]
def fim(i): return _FR[i]["b"]
def nhec(tom=1.0, d=0.62):
    """a cama da Lia: madeira que agarra e solta, duas notas (sobe e desce). É a assinatura do filme"""
    t = T(d); u = t / d; r = np.where(u < 0.55, 58 + 95 * (u / 0.55) ** 1.5, 120 - 70 * (u - 0.55) / 0.45) * tom; p = np.cumsum(r) / SR; k = np.diff(np.floor(p), prepend=0) > 0
    F = 640 * tom * (1 + 0.5 * np.sin(np.pi * np.clip(u / 0.55, 0, 1)) - 0.12 * (u > 0.55)); z = np.zeros(len(t)); n = int(0.05 * SR); tt = np.arange(n) / SR
    for i in np.flatnonzero(k):
        j = min(n, len(z) - i); v = 0.6 + 0.8 * R.random()
        for m, g, dec in ((1, 1, 0.012), (2.3, 0.6, 0.007), (3.9, 0.35, 0.004)): z[i : i + j] += v * g * np.sin(2 * np.pi * F[i] * m * tt[:j]) * np.exp(-tt[:j] / dec)
    return borda(z * np.where((u > 0.53) & (u < 0.6), 0.15, 1), 0.004, 0.08)
def bafo(d=1.6, tom=1.0):
    """respiração do monstro grande: ar grave com ronrom por dentro"""
    t = T(d); u = t / d; e = np.sin(np.pi * u) ** 0.8; return borda((faixa(ruido(d)[: len(t)], 60 * tom, 420 * tom) + 0.5 * faixa(ruido(d)[: len(t)], 25, 120) * (0.6 + 0.4 * np.sign(np.sin(varre(23 + 0 * t))))) * e, 0.05, 0.2)
def rosna(d=1.2, f0=58, f1=44, tom=1.0, ab=1.0):
    """rosnado de desenho: pulso grave com a boca abrindo"""
    t = T(d); u = t / d; f = tom * (f0 + (f1 - f0) * u) * (1 + 0.05 * np.sin(2 * np.pi * 9 * t) + 0.02 * R.standard_normal(len(t))); p = varre(f); y = sum(np.sin(k * p + k * k) / k ** 0.7 for k in range(1, 16)); w = np.sin(np.pi * np.clip(u * 1.15, 0, 1)) ** 0.6
    return borda((faixa(y, 90 * tom, 520 * tom) * (1 - 0.6 * w * ab) + faixa(y, 380 * tom, 1500 * tom) * w * ab + 0.12 * faixa(ruido(d)[: len(t)], 300, 2600) * w) * (0.3 + 0.7 * w), 0.03, 0.12)
def guincho(d=0.5, f0=1500, f1=2300):
    """a voz dele por dentro: fininha, de apito de borracha"""
    t = T(d); u = t / d; p = varre((f0 + (f1 - f0) * np.sin(np.pi * u) ** 1.4) * (1 + 0.03 * np.sin(2 * np.pi * 11 * t))); return borda(np.sin(p) + 0.35 * np.sin(2 * p) + 0.12 * faixa(ruido(d)[: len(t)], 2000, 7000), 0.012, 0.06)
def passao(f=34, d=0.9):
    """pé de trinta metros"""
    return tum(f, d, 0.22, 0.5) + 0.35 * rola(d)[::-1]
def quadro(t, db=-15): poe(t, vento(0.16, 500, 3600, 0.75), db, pico_em=0.12, nome="corte seco")
def noite(a, b, db=-36, ent=0.6):
    """grilo lá fora, casa dormindo"""
    y = bib("7cc92e368a"); n = int((b - a) * SR); poe(a, borda(np.tile(y, n // len(y) + 1)[:n], ent, ent), db, nome="noite")
def chinelo(t, db=-7, tom=1.0): poe(t, estalo(0.12, 700, 6000, 0.009) + 0.7 * toc(520 * tom, 0.12), db, nome="chinelo", heroi=True); poe(t, tum(130 * tom, 0.16, 0.035, 0.7), db - 2, nome="chinelo corpo")
def NH(t, db=-6, tom=1.0): poe(t, nhec(tom), db, nome="NHEC", heroi=True)
