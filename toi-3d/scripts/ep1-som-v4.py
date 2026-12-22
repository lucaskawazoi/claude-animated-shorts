#!/usr/bin/env python3
"""Som da v4 (cenas 1–4 do ep. 1, 0–133,96 s): narração aprovada + efeitos secos na ação + trilha baixa com silêncios escritos.
Uso: python3 scripts/ep1-som-v4.py <saida.wav> [pistas_dir]
Nada aqui chama API: ou é do acervo já pago, ou é sintetizado em numpy (xilofone, apito, mola, madeira, catraca, ronco, trombone…).
Régua medida no TOI (features): 25 respiros/min de pelo menos 0,25 s, piso ≈ 29 dB abaixo da voz. Níveis: dB em relação à voz (p90)."""
import json, subprocess, sys
from pathlib import Path
import numpy as np

SR, FIM = 48000, 133.96
A = Path.home() / ".local/share/my-hub/acervo-som"; V = Path.home() / ".local/share/my-hub/canal-toi/ep1/voz/johnny"
CAT = {c["id"]: A / c["arquivo"] for c in map(json.loads, open(A / "catalogo.jsonl"))}
R = np.random.default_rng(7)
N = int(FIM * SR)


def ler(p, ch=1):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ar", str(SR), "-ac", str(ch), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    y = np.frombuffer(b, np.float32).astype(np.float64)
    return y.reshape(-1, ch) if ch > 1 else y


# ------------------------------------------------------------------ síntese
T = lambda d: np.arange(int(d * SR)) / SR
def pico(y): return y / (np.abs(y).max() + 1e-9)
def borda(y, a=0.003, r=0.02):
    n = len(y); e = np.ones(n); i, j = min(n, int(a * SR)), min(n, int(r * SR)); e[:i] = np.linspace(0, 1, i); e[n - j:] *= np.linspace(1, 0, j); return y * e
def faixa(y, lo, hi, s=0.25):
    """passa-faixa suave por FFT (bordas em oitavas)"""
    F = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR) + 1e-6; o = np.log2(f)
    g = 1 / (1 + np.exp(-(o - np.log2(max(lo, 1))) / s * 4)) * 1 / (1 + np.exp((o - np.log2(hi)) / s * 4)); return np.fft.irfft(F * g, len(y))
def ruido(d): return R.standard_normal(int(d * SR))
def varre(f): return np.cumsum(f) / SR * 2 * np.pi
def xilo(f, d=0.5):
    t = T(d); y = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.11) + 0.42 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.045) + 0.16 * np.sin(2 * np.pi * 6.1 * f * t) * np.exp(-t / 0.02)
    y[: int(0.004 * SR)] += 0.35 * R.standard_normal(int(0.004 * SR)) * np.linspace(1, 0, int(0.004 * SR)); return borda(y, 0.0008, 0.05)
def sininho(f, d=0.9):
    t = T(d); return borda(sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / q) for k, a, q in ((1, 1, 0.3), (2.76, 0.5, 0.16), (5.4, 0.25, 0.07))), 0.0008, 0.1)
def acorde(pares, d):
    """notas de sininho somadas: [(atraso, freq)…]"""
    y = np.zeros(int(d * SR))
    for a, f in pares: n = sininho(f, d - a); i = int(a * SR); y[i : i + len(n)] += n[: len(y) - i]
    return y
def apito(f0, f1, d, c=1.0, vib=0.0):
    """apito de êmbolo: sobe ou desce"""
    t = T(d); u = t / d; f = f0 * (f1 / f0) ** (u ** c) * (1 + vib * np.sin(2 * np.pi * 7 * t)); p = varre(f); y = np.sin(p) + 0.16 * np.sin(2 * p) + 0.05 * np.sin(3 * p)
    return borda(y + 0.05 * faixa(ruido(d)[: len(t)], 1500, 6000), 0.012, min(0.06, d * 0.3))
def mola(f, d=0.5, prof=0.45):
    t = T(d); w = 2 * np.pi * (15 + 9 * np.exp(-t / 0.12)); fi = f * (1 + prof * np.exp(-t / 0.16) * np.sin(np.cumsum(w) / SR)); p = varre(fi)
    return borda((np.sin(p) + 0.5 * np.sin(2 * p) + 0.3 * np.sin(3.01 * p) + 0.14 * np.sin(5.02 * p)) * np.exp(-t / 0.17), 0.002, 0.05)
def toc(f=820, d=0.16, corpo=1.0):
    """madeira oca"""
    t = T(d); y = np.sin(2 * np.pi * f * t) * np.exp(-t / (0.028 * corpo)) + 0.6 * np.sin(2 * np.pi * f * 1.52 * t) * np.exp(-t / 0.017) + 0.35 * np.sin(2 * np.pi * f * 2.45 * t) * np.exp(-t / 0.009)
    k = int(0.003 * SR); y[:k] += 0.5 * R.standard_normal(k) * np.linspace(1, 0, k); return borda(y, 0.0005, 0.02)
def tum(f=70, d=0.35, q=0.09, suj=0.25):
    """baque: grave que cai de tom + corpo"""
    t = T(d); p = varre(f * (1 + 1.6 * np.exp(-t / 0.018))); y = np.sin(p) * np.exp(-t / q) + suj * faixa(ruido(d)[: len(t)], 120, 1800) * np.exp(-t / 0.03); return borda(y, 0.0008, 0.05)
def estalo(d=0.09, lo=900, hi=7000, q=0.012):
    t = T(d); return borda(faixa(ruido(d), lo, hi) * np.exp(-t / q), 0.0004, 0.01)
def clique(): return np.concatenate([estalo(0.03, 1500, 9000, 0.004), np.zeros(int(0.035 * SR)), 0.8 * estalo(0.07, 500, 5000, 0.009) + 0.5 * toc(420, 0.07)[: int(0.07 * SR)]])
def vento(d, lo, hi, sobe=0.5, forma=1.6):
    """whoosh: ruído com o pico no meio e o tom acompanhando"""
    n = int(d * SR); y = np.zeros(n); u = np.arange(n) / n
    for k in range(5):
        c = lo * (hi / lo) ** (k / 4); w = np.exp(-(((u - (sobe if k == 2 else sobe * (0.7 + 0.15 * k))) / 0.22) ** 2)); y += faixa(R.standard_normal(n), c * 0.75, c * 1.35) * w
    e = np.where(u < sobe, (u / sobe) ** forma, ((1 - u) / (1 - sobe)) ** forma); return borda(y * e, 0.004, 0.02)
def catraca(n, d, f=2300):
    y = np.zeros(int((d + 0.05) * SR))
    for i in range(n):
        c = toc(f * (1 + 0.05 * (i % 2)), 0.03, 0.35) + 0.4 * estalo(0.03, 2500, 9000, 0.003); a = int(d * (i / n) ** 0.92 * SR); y[a : a + len(c)] += c * (0.7 + 0.3 * i / n)
    return y
def asas(d, f=62, sobe=0.25):
    """batida de asa: zumbido com pulsação"""
    t = T(d); fr = f * (1 + sobe * t / d) * (1 + 0.02 * np.sin(2 * np.pi * 5.3 * t)); p = varre(fr); am = 0.55 + 0.45 * np.sign(np.sin(p / 2)) * np.abs(np.sin(p / 2)) ** 0.5
    return borda(faixa((np.sin(3 * p) + 0.6 * np.sin(4 * p) + 0.35 * np.sin(6 * p) + 0.5 * ruido(d)[: len(t)]) * am, 150, 2600), 0.06, 0.12)
def motorzinho(d, f=96, dopp=0.0):
    t = T(d); fr = f * (1 + dopp * (t / d - 0.5)) * (1 + 0.012 * np.sin(2 * np.pi * 11 * t)); p = varre(fr); y = sum(np.sin(k * p + k) / k for k in range(1, 12)); return borda(faixa(y * (0.75 + 0.25 * np.sin(p / 2)), 90, 2200), 0.08, 0.08)
def balao(d, tom=1.0):
    """balão murchando: beiço batendo, tom que escorrega"""
    t = T(d); u = t / d; f = tom * (150 + 120 * np.sin(2 * np.pi * (1.7 * t + 0.9 * t * t)) * (1 - 0.3 * u)) * (1.35 - 0.75 * u) * (1 + 0.03 * R.standard_normal(len(t)).cumsum() / np.sqrt(np.arange(1, len(t) + 1))); p = varre(np.clip(f, 40, 700))
    y = np.maximum(0, np.sin(p)) ** 6 + 0.35 * np.maximum(0, np.sin(2 * p + 1)) ** 6; y = y - y.mean() + 0.10 * ruido(d)[: len(t)] * (np.sin(p) > 0.2); return borda(faixa(y, 180, 4200) * (0.65 + 0.35 * (1 - u)), 0.008, 0.05)
def ronco(d=1.5):
    t = T(d); u = t / d; ins = np.sin(np.pi * np.clip(u / 0.62, 0, 1)) ** 0.8 * (u < 0.62); fr = 30 + 8 * u; p = varre(fr); pul = np.maximum(0, np.sin(p)) ** 4
    y = faixa((ruido(d)[: len(t)] * 0.6 + 1.2 * np.sin(varre(110 + 0 * t))) * pul, 90, 900) * ins; s = (u >= 0.68) * np.sin(np.pi * np.clip((u - 0.68) / 0.32, 0, 1)); return borda(y / (np.abs(y).max() + 1e-9) + 0.13 * s * np.sin(varre(1500 - 600 * np.clip((u - 0.68) / 0.32, 0, 1))), 0.03, 0.05)
def trombone(notas, d):
    """adulto falando ao longe: trombone com surdina, uá-uá, sem palavra"""
    out = np.zeros(int(d * SR))
    for a, L, f0, f1 in notas:
        t = T(L); u = t / L; p = varre(f0 * (f1 / f0) ** u * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))); y = sum(np.sin(k * p) / k for k in range(1, 14)); ab = faixa(y, 260, 700) * (1 - np.sin(np.pi * u) * 0.7) + 1.1 * faixa(y, 500, 1700) * np.sin(np.pi * u) ** 1.5; i = int(a * SR); y = borda(ab, 0.03, 0.05); out[i : i + len(y)] += y[: max(0, len(out) - i)]
    return out
def rufo(d, cres=1.0):
    y = np.zeros(int(d * SR) + 4000); a = 0.0; i = 0
    while a < d:
        c = faixa(ruido(0.05), 180, 5200) * np.exp(-T(0.05) / 0.012); g = 0.25 + 0.75 * (a / d) ** cres; j = int(a * SR); y[j : j + len(c)] += c * g * (0.85 + 0.15 * (i % 2)); a += 1 / 27; i += 1
    return borda(y, 0.01, 0.01)
def passo(f=1): return 0.8 * tum(150 * f, 0.09, 0.02, 0.5) + 0.35 * toc(640 * f, 0.09)
def esfrega(d, hz=11, f=(2200, 7000)):
    t = T(d); return borda(faixa(ruido(d)[: len(t)], *f) * np.abs(np.sin(np.pi * hz * t)) ** 1.6, 0.01, 0.03)
def borracha(f0, f1, d):
    """esticada de borracha: tom sobe com atrito"""
    t = T(d); u = t / d; p = varre(f0 * (f1 / f0) ** (u ** 1.4) * (1 + 0.03 * np.sin(2 * np.pi * 31 * t))); y = np.sin(p) + 0.5 * np.sin(2 * p) + 0.4 * np.sin(3 * p); return borda(y * (0.4 + 0.6 * u) + 0.12 * faixa(ruido(d)[: len(t)], 900, 4000), 0.02, 0.03)
def rola(d):
    t = T(d); return borda(faixa(ruido(d)[: len(t)], 35, 190) * (0.7 + 0.3 * np.sin(varre(5 + 9 * t / d))) * (t / d) ** 1.7, 0.05, 0.03)
def sopro(d): return borda(faixa(ruido(d), 500, 5200) * np.hanning(int(d * SR)) ** 0.7, 0.02, 0.05)


# ------------------------------------------------------------------ colocação: tudo pelo PICO (ou pelo começo) na hora exata
def rms50(y): n = 2400; k = max(1, len(y) // n); return np.sqrt((y[: k * n].reshape(k, -1) ** 2).mean(1) + 1e-14) if len(y) >= n else np.array([np.sqrt((y ** 2).mean() + 1e-14)])
narr = np.zeros(N)
for i, o in ((1, 0.0), (2, 36.521), (3, 61.756), (4, 93.131)):
    y = ler(V / f"c{i:02d}.mp3"); a = int(o * SR); narr[a : a + len(y)] += y[: N - a]
REF = np.percentile(rms50(narr), 90)  # a voz forte = 0 dB
fx = np.zeros((N + SR * 4, 2)); fxh = np.zeros((N + SR * 4, 2)); LOG = []
_cache = {}
def bib(i):
    if i not in _cache: _cache[i] = ler(CAT[i])
    return _cache[i].copy()
def poe(t, y, db, pan=0.0, pico_em=None, tom=1.0, corta=None, de=0.0, some=0.06, nome="", heroi=False):
    """t = instante do filme em que o som BATE; pico_em = onde, no clipe, está a batida (s; None = no começo do ataque)"""
    y = np.asarray(y, float)
    if de: y = y[int(de * SR) :]
    if corta: y = borda(y[: int(corta * SR)], 0.002, some)
    if tom != 1.0: y = np.interp(np.arange(0, len(y) - 1, tom), np.arange(len(y)), y)
    y = y / (rms50(y).max() + 1e-12) * REF * 10 ** (db / 20); p = (pico_em or 0.0) / tom; a = int(round((t - p) * SR)); s = 0
    if a < 0: s, a = -a, 0
    y = y[s : s + len(fx) - a]; bus = fxh if heroi else fx; g = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * np.sqrt(2); bus[a : a + len(y)] += y[:, None] * g; LOG.append((round(t, 2), nome or "sint", db, round(len(y) / SR, 2)))
def B(t, i, db, **k): poe(t, bib(i), db, nome=i, **k)

DO = 523.25; NOTA = lambda s: DO * 2 ** (s / 12)

# ================================================================== CENA 1 · o piloto debaixo do boné
B(0.0, "8248dd5bed", -27, corta=3.2, some=0.4)
poe(0.0, motorzinho(1.02, 92, 0.5), -13, pan=-0.5, nome="aviãozinho chega"); poe(1.02, toc(1250) + 0.6 * np.pad(sininho(1900, 0.16), (0, 0))[: len(toc(1250))], -3, pan=0.3, nome="peteleco"); poe(1.05, motorzinho(0.55, 150, -1.3) + 0.0, -12, pan=0.6, nome="aviãozinho some")
poe(1.60, apito(1500, 420, 0.24, 0.8), -7, nome="encolhe 1"); poe(1.84, bib("c7fc403710"), -7, pico_em=0.1, nome="pop"); poe(2.14, apito(2100, 640, 0.26, 0.8), -7, nome="encolhe 2"); poe(2.42, bib("c7fc403710"), -7, pico_em=0.1, tom=1.6, nome="pop fino")
poe(2.52, rola(0.78), -7, pan=-0.2, nome="bola rolando"); poe(3.26, vento(0.42, 250, 2600, 0.35), -5, pan=0.4, pico_em=0.15, nome="bola passa"); poe(3.56, tum(120, 0.2, 0.05, 0.6), -9, nome="cai de lado")
for k in range(4): poe(3.98 + 0.26 * k, passo(2.6), -17, pan=0.1, nome="passinho")
poe(4.12, esfrega(0.62, 19, (3000, 9000)), -23, pan=-0.4, nome="joaninha vem")
B(4.70, "4242375246", -12, tom=1.35, pico_em=0.05); poe(5.34, mola(620, 0.3, 0.3), -13, nome="monta")
poe(5.44, asas(2.1, 60, 0.7), -13, pan=-0.1, nome="decola")
poe(6.62, sininho(2350, 0.3), -17, pan=0.2, nome="olho segue"); poe(7.54, apito(700, 1500, 0.18), -13, nome="pula na aba"); poe(7.62, vento(0.34, 160, 1200, 0.45), -7, pan=0.3, pico_em=0.15, nome="mão espanta"); poe(8.0, sopro(0.16), -16, nome="entra"); poe(8.70, tum(140, 0.16, 0.035, 0.5), -8, nome="aba fecha"); poe(8.71, sopro(0.12), -14, nome="pano")
# o último escolhido: seis nomes sobem a escala, o balde desafina
for k, (t, n) in enumerate(zip((8.98, 9.20, 9.42, 9.64, 9.86, 10.08), (0, 2, 4, 5, 7, 9))): poe(t, xilo(NOTA(n + 12)), -9, pan=(-0.4 if k % 2 == 0 else 0.4), nome="escolhido"); poe(t + 0.12, vento(0.2, 300, 1800, 0.4), -20, pan=(-0.6 if k % 2 == 0 else 0.6), nome="sai correndo")
B(11.12, "116926813d", -10, pico_em=0.05); poe(11.24, toc(1150, 0.2, 2.2) + 0.5 * toc(1730, 0.2, 2.2), -12, pan=-0.2, nome="balde"); B(11.66, "9a42b5e4ea", -15, corta=0.44, some=0.08)
B(12.16, "7d7969c329", -9, pico_em=0.15); poe(12.50, vento(0.2, 400, 2400, 0.4), -11, pico_em=0.08, nome="chuta o vazio"); poe(12.60, apito(900, 1900, 0.2), -15, pan=0.3, nome="tênis voa")
B(12.86, "7d7969c329", -9, pico_em=0.15, tom=1.06); poe(13.20, tum(110, 0.14, 0.03, 0.5), -8, nome="chute"); poe(13.31, toc(1420, 0.4, 3.0) + 0.6 * np.pad(toc(980, 0.4, 3.0), (0, 0)), -5, pan=0.3, nome="trave"); poe(13.43, toc(520, 0.14), -8, nome="testa")
B(13.52, "7d7969c329", -9, pico_em=0.15, tom=1.12); poe(13.80, apito(1200, 480, 0.2), -12, nome="fura"); poe(14.02, tum(85, 0.24, 0.06, 0.5), -7, nome="cai sentado")
# dentro do boné: tudo abafado, rangidos de corda
poe(14.36, sopro(0.3), -20, nome="cabine")
for t in (14.62, 14.74): poe(t, estalo(0.05, 1200, 6000, 0.005) + 0, -17, nome="estala os dedos")
B(14.96, "809518eb48", -14, pan=-0.3, corta=0.35); B(15.36, "809518eb48", -13, pan=0.3, corta=0.35, tom=1.1); poe(15.92, motorzinho(0.45, 70, 0.4), -19, nome="motor pega")
poe(16.60, estalo(0.12, 700, 8000, 0.014), -6, nome="chicote das rédeas"); poe(16.60, borracha(180, 330, 0.16), -13, nome="rédea"); poe(16.80, apito(520, 1650, 0.14), -12, nome="sobrancelhas sobem"); poe(16.96, mola(700, 0.42, 0.35), -16, nome="sobrancelhas tremem")
poe(17.92, borracha(130, 300, 0.5), -9, pan=-0.3, nome="puxa a esquerda"); poe(18.76, borracha(300, 900, 0.16), -9, pan=-0.2, nome="pescoço estica")
for k in range(9): poe(19.0 + 0.105 * k, toc(330 + 60 * (k % 2), 0.08), -13, pan=0.2 - 0.05 * k, nome="corre")
poe(19.42, vento(0.36, 500, 3400, 0.3), -14, pan=0.3, nome="carrinho"); poe(19.99, borracha(1500, 900, 0.16), -13, pan=-0.3, nome="freia")
poe(20.74, borracha(150, 340, 0.45), -9, pan=0.3, nome="puxa a direita"); poe(21.42, sininho(2100, 0.35), -13, pan=0.1, nome="pisca")
poe(22.06, apito(600, 1250, 0.5, 1, 0.12), -13, nome="pirueta sobe"); poe(22.56, apito(1250, 520, 0.42, 1, 0.12), -13, nome="pirueta desce"); poe(22.44, vento(0.4, 200, 1500, 0.4), -13, pan=0.4, nome="goleiro mergulha"); poe(22.86, tum(80, 0.24, 0.06, 0.6), -9, pan=0.4, nome="goleiro no chão")
# o silêncio antes do chute: só o coração e o fio
poe(23.32, tum(58, 0.3, 0.08, 0.05), -8, nome="tum"); poe(23.50, tum(50, 0.3, 0.08, 0.05), -11, nome="tum"); poe(23.86, tum(58, 0.3, 0.08, 0.05), -7, nome="tum"); poe(24.04, vento(0.36, 180, 1100, 0.85), -13, pico_em=0.3, nome="perna sobe")
B(24.42, "84a3d2552b", 1, pico_em=0.03, corta=0.62, some=0.2, heroi=True); poe(24.42, estalo(0.14, 500, 6000, 0.02), -2, nome="chute", heroi=True); poe(24.50, vento(0.5, 400, 3800, 0.2), -7, pan=0.2, nome="bola rasga")
B(25.08, "c6e9243ff5", -2, pico_em=0.12); poe(25.10, esfrega(0.3, 23, (1800, 6000)), -13, nome="rede"); B(25.14, "545f8f5e9f", -11, corta=0.5, some=0.18)
poe(25.86, toc(610, 0.2, 1.4), -3, nome="cabeçada"); poe(26.00, tum(95, 0.2, 0.05, 0.6), -10, pan=0.3, nome="rede 2"); poe(26.18, vento(0.24, 350, 2600, 0.6), -10, pico_em=0.14, nome="bicicleta"); poe(26.38, tum(120, 0.18, 0.04, 0.6), -3, nome="chute 3"); poe(26.62, tum(95, 0.18, 0.05, 0.6), -11, pan=0.3, nome="rede 3"); B(26.72, "a33c59cf73", -13, corta=0.5, some=0.15, tom=0.92)
B(27.06, "cefcc30a87", -11, corta=1.5, some=0.4)
for k in range(8): poe(27.12 + 0.155 * k, passo(1.2), -16, nome="galope")
poe(28.44, apito(480, 1300, 0.3), -10, nome="voa no abraço"); B(28.72, "545f8f5e9f", -11, corta=1.1, some=0.5); B(28.96, "335b9cb4be", -10, pico_em=0.03)
poe(29.90, sininho(1568, 0.5), -10, pan=0.3, nome="brilho"); poe(30.06, sininho(2093, 0.6), -11, pan=0.35, nome="brilho 2"); poe(31.00, vento(0.16, 300, 1500, 0.4), -16, nome="corte para dentro"); poe(31.12, sininho(1864, 0.3), -14, nome="igual, só menor")
poe(31.50, bib("e95bf9ab30"), -4, tom=0.8, nome="rolha: sai o boné"); poe(31.52, vento(0.7, 180, 3000, 0.25), -8, nome="luz entra"); poe(32.34, vento(0.55, 300, 1800, 0.4), -14, nome="boné girando"); poe(32.92, sopro(0.2), -17, nome="fio cai")
for k in range(3): poe(33.36 + 0.62 * k, borracha(420, 520, 0.22), -19, pan=(-0.25 if k % 2 else 0.25), nome="pêndulo")
B(33.80, "cefcc30a87", -19, corta=1.5, some=0.3)
B(35.42, "ca919bffae", -9, corta=0.2, some=0.05, tom=1.25)  # e tudo para
poe(35.62, xilo(NOTA(24), 0.22), -14, nome="piscou"); poe(35.98, sopro(0.3), -5, nome="pfff"); poe(36.14, apito(900, 2600, 0.24), -9, nome="voa para a lente"); poe(36.30, tum(170, 0.2, 0.04, 1.4), -3, nome="plaft", heroi=True)

# ================================================================== CENA 2 · tampinha
poe(37.38, bib("c7fc403710"), -5, pico_em=0.1, tom=0.8, nome="abre a garrafa"); poe(37.42, apito(900, 1900, 0.58, 0.7), -13, nome="tampinha sobe"); poe(38.02, apito(1900, 850, 0.58, 1.5), -13, nome="tampinha desce"); poe(38.64, sininho(1318, 0.4), -6, nome="serviu"); poe(38.84, mola(430, 0.35, 0.25), -15, nome="assenta")
for k, n in enumerate((19, 17, 16, 14, 12, 11, 9, 7)): poe(39.56 + 0.082 * k, xilo(NOTA(n), 0.3), -11, pan=0.5 - 0.13 * k, nome="desce a fila")
poe(40.34, borracha(1300, 800, 0.14), -13, nome="freia"); poe(40.56, apito(500, 380, 0.14), -15, nome="volta")
poe(41.20, borracha(260, 780, 0.52), -10, nome="estica"); poe(41.80, toc(760, 0.18, 1.3), -5, nome="toc da régua", heroi=True); poe(41.86, mola(360, 0.4, 0.4), -10, nome="topete")
poe(42.62, borracha(120, 210, 0.7), -15, nome="sobe, sobe"); poe(43.64, toc(1900, 0.3, 2.6), -3, nome="testa na lente"); poe(43.64, tum(110, 0.16, 0.04, 0.3), -6, nome="lente")
poe(43.92, toc(420, 0.18, 1.5), -3, pan=-0.2, nome="batente"); poe(44.32, toc(980, 0.22, 2.4), -3, pan=0.2, nome="aro"); poe(44.70, toc(560, 0.16), -4, pan=-0.2, nome="galho"); poe(44.74, apito(1500, 2100, 0.1), -14, nome="gato"); B(45.09, "f5406b0c14", -2, corta=0.9, some=0.5)
for k in range(7): poe(45.58 + 0.13 * k, 0.8 * tum(130 + 14 * k, 0.12, 0.025, 0.7) + 0.4 * toc(380 + 45 * k, 0.12), -11, pan=0.1, nome="livro")
poe(46.41, passo(1.5), -13, nome="sobe"); poe(47.51, xilo(NOTA(12), 0.3), -12, nome="todos se ajeitam"); poe(47.76, borracha(500, 700, 0.18), -17, nome="equilibra")
B(48.36, "7d7969c329", -4, pico_em=0.15); poe(48.40, vento(0.3, 1500, 8000, 0.1), -14, nome="clarão"); poe(49.66, borracha(300, 420, 0.4), -15, nome="treme a pilha"); poe(50.24, apito(1400, 380, 0.38), -8, nome="cai"); B(50.66, "2017f966de", -6, pico_em=0.6, de=0.35, corta=0.6); poe(50.80, tum(100, 0.2, 0.05, 0.9), -9, nome="livros"); poe(50.92, tum(130, 0.16, 0.04, 0.9), -11, nome="livros 2")
for k in range(5): poe(51.12 + 0.155 * k, passo(1.1), -13, pan=-0.3 + 0.1 * k, nome="corre")
B(51.90, "ee5846a082", -1, pico_em=0.03, corta=0.5, some=0.3, heroi=True); poe(51.90, tum(64, 0.4, 0.12, 0.3), -3, nome="CLANG", heroi=True); B(51.90, "929b2ff971", -10, corta=0.9, some=0.6, tom=1.5); poe(51.98, asas(0.6, 22, -0.3), -14, pan=0.3, nome="passarinhos")
for k in range(3): poe(52.38 + 0.15 * k, sininho(2600 + 260 * k, 0.24), -17, pan=-0.2 + 0.2 * k, nome="estrelinhas")
poe(52.90, sininho(2900, 0.2), -13, pan=-0.4, nome="xícara treme")
for k in range(4): poe(53.10 + 0.5 * k, toc(2400 if k % 2 else 2050, 0.05, 0.5), -21, pan=-0.1, nome="relógio de bolso")
poe(53.96, bib("c7fc403710"), -11, pico_em=0.1, nome="pega o passarinho?"); poe(54.60, toc(900, 0.1), -17, pan=-0.4, nome="xícara pousa")
poe(55.74, tum(90, 0.2, 0.05, 0.4), -16, nome="abaixa"); poe(56.44, mola(300, 0.4, 0.5), -5, nome="catapulta"); poe(56.52, apito(420, 2100, 0.9, 0.7), -11, nome="sobe, sobe"); poe(57.62, sininho(1046, 0.6), -17, nome="lá no alto"); poe(57.86, apito(2100, 700, 0.6, 1.6), -13, nome="desce")
for t, n in ((58.74, 0), (59.45, 4), (60.18, 7)): poe(t, mola(NOTA(n) * 0.55, 0.5, 0.5), -5, nome="cama elástica"); poe(t + 0.04, apito(NOTA(n), NOTA(n + 9), 0.26), -14, nome="sobe")
poe(60.30, rufo(0.54), -13, nome="rufo"); poe(60.88, faixa(ruido(0.5), 3000, 14000) * np.exp(-T(0.5) / 0.12), -8, nome="prato"); poe(60.88, sininho(1568, 0.5), -10, nome="tcharam")

# ================================================================== CENA 3 · a barraca da dona Nora
poe(61.80, vento(0.55, 120, 700, 0.5), -10, pan=0.4, nome="arrasta o martelo"); poe(61.84, esfrega(0.5, 6, (300, 2200)), -13, pan=0.4, nome="arrasta"); B(62.44, "34a724f9a0", -7, corta=0.35, pan=-0.3); poe(62.74, borracha(500, 640, 0.14), -13, pan=-0.2, nome="vira de costas")
poe(63.06, borracha(120, 300, 0.32), -10, nome="ergue"); poe(63.38, apito(900, 300, 0.4), -9, pan=0.3, nome="o martelo leva ela"); B(63.77, "5b58c117cb", -3, pico_em=0.15, corta=0.6, some=0.3, heroi=True); poe(63.77, tum(75, 0.34, 0.1, 0.9), -2, pan=0.4, nome="PUM fora do quadro", heroi=True)
for k in range(3): poe(63.84 + 0.12 * k, toc(700 + 90 * k, 0.07), -14, pan=-0.3, nome="cofrinho balança")
poe(64.18, apito(1500, 700, 0.22), -13, pan=-0.3, nome="cai sozinho"); B(64.42, "9ca3977d48", -4, corta=0.6, some=0.3, pan=-0.3); B(64.46, "3f81642de8", -10, pico_em=0.1, corta=0.5, some=0.2)
poe(64.72, faixa(np.sin(varre(2600 + 500 * np.abs(np.sin(np.pi * 13 * T(0.36))))), 1500, 6000) * np.linspace(1, 0.6, len(T(0.36))), -17, nome="moeda gira"); poe(65.10, toc(1500, 0.14, 1.2) + 0.7 * sininho(3100, 0.14), -7, nome="plaft da mão")
for k in range(8): poe(65.32 + 0.045 * k, sininho(3000 + 60 * k, 0.12), -19, pan=-0.4 + 0.11 * k, nome="moedas")
poe(66.02, xilo(NOTA(16), 0.3), -11, nome="sete"); poe(66.10, xilo(NOTA(19), 0.4), -10, nome="sete 2"); poe(66.38, mola(520, 0.3, 0.2), -15, nome="balão 7")
poe(67.10, borracha(260, 380, 0.3), -15, nome="ergue o braço"); poe(67.80, tum(95, 0.22, 0.06, 0.5), -6, nome="braço cai"); poe(67.98, borracha(700, 1000, 0.1), -13, nome="pálpebra"); poe(68.40, borracha(1000, 700, 0.08), -15, nome="pálpebra volta"); poe(68.60, sopro(0.2), -15, nome="abraça o pé")
B(68.94, "7727f1c911", -26, corta=9.9, some=0.6); B(78.6, "7727f1c911", -26, corta=9.9, some=1.2)
poe(70.10, sopro(0.25), -15, pan=0.2, nome="espanador"); poe(70.44, xilo(NOTA(7), 0.3), -13, nome="chega"); poe(71.34, borracha(200, 330, 0.24), -14, nome="fica na ponta do pé"); poe(71.40, sininho(1760, 0.5), -12, nome="uau"); poe(71.56, sininho(2217, 0.5), -13, nome="uau 2")
poe(72.02, clique(), -5, nome="abre o relógio")
for k in range(3): poe(72.24 + 0.17 * k, toc(2600, 0.05, 0.5), -14, nome="tique")
poe(72.62, vento(0.24, 300, 1700, 0.4), -13, pan=-0.3, nome="zup"); B(73.40, "d2f1d739db", -10, corta=0.42, some=0.1); poe(73.42, apito(420, 1500, 0.5, 0.8), -11, nome="broto cresce"); poe(73.97, toc(1300, 0.12), -8, nome="tampa")
poe(74.98, faixa(ruido(0.7), 900, 7000) * np.linspace(0.1, 1, len(T(0.7))) ** 1.6, -12, nome="tempo volta")
for k, n in enumerate((12, 11, 9, 7, 5, 4, 2, 0)): poe(75.0 + 0.075 * k, xilo(NOTA(n), 0.2)[::-1][: int(0.12 * SR)], -15, nome="de trás para a frente")
# homenagem sem copiar a melodia: bipes próprios, onda quadrada
def bip(f, d=0.07): t = T(d); return borda(np.sign(np.sin(2 * np.pi * f * t)) * 0.6, 0.001, 0.01)
for k, n in enumerate((0, 5, 9)): poe(76.02 + 0.1 * k, faixa(bip(NOTA(n)), 200, 6000), -14, nome="bipe")
poe(76.52, faixa(np.sign(np.sin(varre(330 * 2 ** (1.4 * T(0.22) / 0.22)))) * 0.6, 200, 6000), -13, nome="pulo"); poe(76.98, tum(150, 0.12, 0.03, 0.4), -8, nome="pousa"); poe(76.98, mola(560, 0.3, 0.3), -12, nome="cogumelo afunda")
for k, n in enumerate((0, 4, 7, 12, 16)): poe(77.40 + 0.062 * k, faixa(bip(NOTA(n), 0.06), 200, 7000), -14, nome="cresce")
poe(77.68, borracha(420, 260, 0.16), -14, nome="cai a coisa"); poe(78.30, vento(0.24, 300, 1600, 0.4), -14, nome="corte")
poe(78.84, vento(0.7, 260, 900, 0.8, 0.6) * (0.6 + 0.4 * np.sin(varre(5.5 + 0 * T(0.7)))), -11, pan=-0.3, nome="laço gira"); poe(79.62, estalo(0.1, 900, 7000, 0.01), -6, pan=0.2, nome="laço pega"); poe(79.94, borracha(300, 500, 0.24), -13, nome="puxa"); poe(80.36, toc(700, 0.14), -10, pan=0.2, nome="lança"); poe(80.72, mola(480, 0.3, 0.2), -14, nome="empate")
poe(81.10, esfrega(0.6, 8, (500, 3000)), -13, pan=0.2, nome="remexe"); B(82.04, "726f6de71c", -5, corta=0.6, some=0.2); poe(82.06, acorde(((0, 1046.5), (0.05, 1318.5), (0.1, 1568)), 1.0), -8, nome="o despertador!"); poe(82.62, tum(110, 0.2, 0.05, 1.0), -9, pan=0.4, nome="pilha cai"); poe(82.78, toc(480, 0.16), -12, pan=0.4, nome="pilha cai 2"); poe(82.92, toc(760, 0.16), -14, pan=0.4, nome="pilha cai 3")
for k in range(9): poe(83.24 + 0.092 * k, sininho(2700 + 45 * k, 0.12), -17, pan=-0.3 + 0.07 * k, nome="conta")
for k in range(9): poe(84.84 + 0.036 * k, sininho(2900 + 45 * k, 0.1), -15, pan=0.3 - 0.07 * k, nome="conta de novo")
poe(85.24, toc(2100, 0.1, 0.8), -4, nome="morde a moeda"); poe(85.34, sininho(3500, 0.25), -13, nome="é boa")
poe(85.86, catraca(9, 0.7, 1800), -15, nome="ponteiro anda"); poe(86.84, sininho(1318, 0.5), -10, nome="ding"); poe(87.62, sopro(0.14), -16, nome="vira o rosto")
poe(88.60, borracha(280, 420, 0.3), -15, nome="bolha cresce"); poe(89.48, bib("c7fc403710"), -5, pico_em=0.1, tom=1.2, nome="bolha estoura")
B(91.26, "d50428e358", -8, pico_em=0.75, corta=2.0, some=0.6)
poe(91.30, apito(300, 620, 0.9, 1, 0.03), -19, nome="brilha"); B(92.70, "74fd2a370f", -9, pico_em=0.2, corta=0.5)

# ================================================================== CENA 4 · o despertador do tamanho
B(93.12, "722546d54d", -17, de=1.0, corta=1.7, some=0.2); poe(93.30, ronco(1.5), -14, pan=-0.2, nome="ronco")
B(94.92, "9cc02403ce", -6, corta=1.2, some=0.05); B(96.1, "9cc02403ce", -11, corta=1.45, some=0.05); B(97.5, "9cc02403ce", -13, corta=0.62, some=0.03)
poe(95.02, apito(500, 1700, 0.2), -9, nome="pula da cama"); poe(95.78, vento(0.3, 200, 1500, 0.5), -9, nome="mergulha"); poe(96.04, tum(100, 0.2, 0.05, 0.7), -7, nome="cai na cama"); poe(96.40, mola(420, 0.3, 0.4), -10, nome="agarra")
for t, n in ((97.06, 5), (97.50, 6), (97.86, 7)): poe(t, catraca(n, 0.24, 1500), -6, pan=0.1, nome="chave")
poe(98.10, toc(900, 0.14), -5, nome="parou")
poe(98.90, acorde(((0, 880), (0.14, 1174.7), (0.28, 1396.9), (0.42, 1760)), 1.7), -10, nome="mistério"); poe(98.92, apito(220, 440, 1.3, 1, 0.02), -18, nome="brilho verde")
for t in (101.12, 101.22, 101.34): poe(t, toc(2000, 0.05, 0.5), -13, nome="ponteiro")
for t in (101.86, 101.98, 102.10, 102.22): poe(t, toc(2200, 0.05, 0.5), -13, nome="ponteiro")
poe(102.02, sininho(1980, 0.3), -14, nome="hm?"); poe(103.0, toc(1800, 0.06, 0.5), -13, nome="ponteiro"); poe(103.12, toc(1800, 0.06, 0.5), -14, nome="ponteiro")
poe(103.92, apito(1300, 380, 0.4, 0.8), -9, nome="sombra encolhe"); poe(104.30, xilo(NOTA(24), 0.2), -13, nome="formiga"); B(104.98, "1b58edaa6c", -8, corta=1.0, some=0.3); poe(104.98, borracha(90, 260, 0.75), -9, nome="sombra cresce"); poe(105.74, tum(48, 0.5, 0.16, 0.2), -6, nome="30 metros")
poe(106.40, catraca(6, 0.3, 2000), -12, nome="volta para o 3"); poe(106.80, xilo(NOTA(7), 0.3), -11, nome="3"); poe(107.18, sopro(0.12), -18, nome="olha para um lado"); poe(107.52, sopro(0.12), -18, nome="olha para o outro"); poe(107.90, mola(520, 0.24, 0.2), -15, nome="dá de ombros")
poe(108.80, clique(), -3, nome="CLIQUE", heroi=True); poe(108.80, toc(300, 0.2, 1.6), -7, nome="clique corpo", heroi=True)
for k in range(5): poe(110.10 + 0.05 * k, toc(1500 + 60 * k, 0.05, 0.6), -13, nome="cutuca")
poe(110.42, esfrega(0.36, 14, (900, 4200)), -11, nome="morde"); poe(110.82, borracha(180, 420, 0.4), -9, nome="faz força com o pé"); B(111.24, "97c6904c4d", -12, corta=0.35, pico_em=0.25, tom=1.4)
for k, t in enumerate((111.60, 111.76, 111.92, 112.06)): poe(t, bib("d37c290e81"), -9 + k * 0.5, tom=1.25 - 0.17 * k, corta=0.3, nome="cresce um pedaço")
poe(112.28, bib("e95bf9ab30"), -5, nome="cabeça estoura para cima"); poe(112.48, tum(52, 0.5, 0.15, 0.6), 0, nome="BONC", heroi=True); poe(112.48, toc(300, 0.26, 2.4), -3, nome="BONC oco", heroi=True); B(112.52, "c1d9f7ff56", -7, pico_em=0.25, corta=1.0, some=0.4)
B(113.97, "d9e03751b2", -4, pico_em=0.03, corta=0.4); poe(113.97, toc(420, 0.16, 1.4), -4, nome="janela abre"); poe(114.0, vento(0.36, 200, 1500, 0.2), -8, nome="braço sai"); poe(114.30, toc(900, 0.1), -14, pan=0.3, nome="regador"); poe(114.60, asas(0.3, 26, -0.4), -14, pan=0.2, nome="pombo pousa")
poe(115.02, esfrega(0.34, 5, (150, 1500)), -9, pan=-0.3, nome="pé chega"); poe(115.36, tum(70, 0.3, 0.08, 0.6), -5, pan=-0.3, nome="pé para"); poe(115.68, tum(190, 0.1, 0.02, 0.7), -10, nome="tênis cai"); poe(114.98, esfrega(0.8, 9, (2600, 8000)), -17, pan=0.3, nome="escova"); poe(115.96, esfrega(0.6, 11, (2200, 7000)), -11, nome="faz cócega")
B(116.62, "f567a09fd7", -11, corta=1.1, some=0.3, tom=0.8); poe(117.5, borracha(110, 150, 0.4), -14, nome="a casa range"); poe(117.0, sininho(1174, 0.3), -17, pan=-0.4, nome="ufa")
poe(119.12, toc(2600, 0.06, 0.5) * 0.7, -14, nome="um grilo?"); poe(119.44, xilo(NOTA(24), 0.18), -12, nome="pisca"); poe(119.62, xilo(NOTA(24), 0.18), -13, nome="pisca de novo")
poe(120.62, toc(520, 0.12), -11, nome="escada encosta")
for k in range(4): poe(120.78 + 0.12 * k, passo(1.3 + 0.12 * k), -13, nome="sobe a escada")
poe(122.04, tum(130, 0.18, 0.04, 1.0), -7, nome="abre o livrão"); poe(122.62, faixa(ruido(0.18), 200, 1400) * np.hanning(int(0.18 * SR)), -13, nome="pigarro")
poe(122.90, trombone([(0.0, 0.16, 196, 185), (0.2, 0.13, 208, 196), (0.36, 0.2, 185, 165), (0.62, 0.14, 196, 196), (0.8, 0.14, 175, 185), (0.98, 0.3, 165, 147)], 1.35), -12, pan=0.3, nome="blá-blá-blá")
poe(124.72, apito(700, 260, 0.3, 1, 0.04), -13, nome="apaga"); poe(124.98, ronco(1.35), -9, pan=0.2, nome="Teo ronca"); poe(125.50, tum(90, 0.24, 0.06, 1.0), -6, nome="livro no chão"); B(125.6, "f567a09fd7", -12, corta=0.55, tom=1.25); poe(126.22, bib("c7fc403710"), -8, pico_em=0.1, tom=0.8, nome="pega ele")
for k, n in enumerate((12, 7, 0)): poe(126.90 + 0.27 * k, xilo(NOTA(n), 0.4), -13, nome="passa o dia")
poe(128.10, apito(420, 330, 0.24), -17, nome="fecha o olho"); poe(128.42, bib("c7fc403710"), -6, pico_em=0.1, nome="fura"); poe(128.44, balao(1.2), -8, nome="murcha voando"); poe(129.66, mola(300, 0.45, 0.5), -6, nome="colchão"); poe(129.86, sopro(0.24), -14, nome="edredom")
B(130.10, "44d13a78c7", -30, corta=3.8, some=0.3)
for t in (130.5, 131.7): poe(t, faixa(ruido(0.8), 200, 900) * np.hanning(int(0.8 * SR)) ** 1.5, -23, nome="respira")
poe(132.39, estalo(0.04, 1500, 7000, 0.004), -17, nome="lasca solta"); poe(132.40, apito(1900, 900, 0.42), -17, nome="lasca cai"); poe(132.86, sininho(2637, 0.4), -10, nome="no nariz"); poe(133.48, clique(), -5, nome="o botão sobe"); poe(133.52, sininho(1318, 0.42), -13, nome="fim")

# ------------------------------------------------------------------ trilha: baixa, calada nos silêncios escritos
def trilha(i, a, b, de, db, ent=0.25, sai=0.35):
    y = ler(CAT[i], 2)[int(de * SR) : int((de + b - a) * SR)]; r = np.sqrt((faixa(y.mean(1), 300, 4000) ** 2).mean()) + 1e-9; y = np.stack([faixa(y[:, c], 110, 9000) for c in (0, 1)], 1) / r * REF * 10 ** (db / 20); n = len(y); e = np.ones(n); k, j = int(ent * SR), int(sai * SR); e[:k] = np.linspace(0, 1, k); e[n - j :] *= np.linspace(1, 0, j); mus[int(a * SR) : int(a * SR) + n] += (y * e[:, None])[: N - int(a * SR)]
mus = np.zeros((N, 2)); M = -25.5
trilha("7079b8db22", 0.0, 10.95, 0.0, M, 0.05, 0.25)
trilha("7079b8db22", 12.1, 23.25, 12.1, M, 0.1, 0.06)
trilha("6bf2554c6e", 25.6, 35.42, 8.0, M + 1.5, 0.06, 0.02)
trilha("d2bae705d0", 37.0, 51.86, 0.0, M, 0.3, 0.03)
trilha("d2bae705d0", 52.95, 61.0, 16.0, M - 1.5, 0.3, 0.15)
trilha("7079b8db22", 61.76, 68.8, 24.0, M, 0.1, 0.3)
trilha("d2bae705d0", 68.94, 82.0, 28.0, M, 0.3, 0.05)
trilha("d2bae705d0", 83.2, 89.4, 42.0, M - 1.5, 0.3, 0.2)
trilha("32de89c085", 90.6, 93.0, 0.0, M + 1, 0.6, 0.2)
trilha("32de89c085", 98.8, 108.72, 8.0, M + 1, 0.8, 0.03)
trilha("7079b8db22", 113.5, 118.62, 36.0, M, 0.1, 0.05)
trilha("d2bae705d0", 120.4, 128.4, 56.0, M - 1, 0.3, 0.05)
trilha("32de89c085", 130.2, 133.4, 40.0, M - 3, 0.6, 0.3)
# a trilha abaixa 5 dB quando alguém fala
en = np.convolve(narr ** 2, np.ones(4800) / 4800, "same"); g = np.clip(np.sqrt(en) / (REF * 0.35), 0, 1); k = int(0.12 * SR); g = np.convolve(g, np.ones(k) / k, "same"); mus *= (10 ** (-5 * g / 20))[:, None]
fx[:N] *= (10 ** (-(2 + 4.5 * g) / 20))[:, None]  # detalhe cede à palavra; no respiro ele aparece

mix = np.stack([narr, narr], 1) * 1.0 + (fx[:N] + fxh[:N]) * 0.9 + mus
# limite macio só no que passa de −1,5 dB depois do ganho
out = Path(sys.argv[1]); tmp = out.with_suffix(".bruto.wav")
def grava(p, y): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_f32le", str(p)], input=y.astype(np.float32).tobytes(), check=True)
grava(tmp, mix)
lu = json.loads(subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp), "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr.rsplit("{", 1)[1].join(["{", ""]))
gd = -15 - float(lu["input_i"])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"volume={gd:.2f}dB,alimiter=limit=0.82:attack=3:release=60:level=disabled,afade=t=out:st={FIM - 0.12}:d=0.12", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], check=True); tmp.unlink()
if len(sys.argv) > 2:
    d = Path(sys.argv[2]); d.mkdir(parents=True, exist_ok=True); grava(d / "voz.wav", np.stack([narr, narr], 1)); grava(d / "efeitos.wav", fx[:N] + fxh[:N]); grava(d / "trilha.wav", mus); (d / "eventos.json").write_text(json.dumps(sorted(LOG), ensure_ascii=False))
print(out, f"{FIM} s · {len(LOG)} efeitos · integrado {lu['input_i']} LUFS → −15")
