"""Sons do ep6 feitos por conta, custo zero: vento na ponte, gelo quebrando lá embaixo, freio do trem. python3 sons.py → som/*.wav"""
import numpy as np, wave
from pathlib import Path
R = 44100; rng = np.random.default_rng(6); D = Path(__file__).parent / 'som'
def banda(x, a, b, suav=0.25):   # filtro de banda pela transformada, com beira suave
    f = np.fft.rfftfreq(len(x), 1 / R); X = np.fft.rfft(x); l = np.log2(np.maximum(f, 1)); g = 1 / (1 + np.exp(-(l - np.log2(a)) / suav * 2)) / (1 + np.exp((l - np.log2(b)) / suav * 2)); return np.fft.irfft(X * g, len(x))
def grava(n, x, pico=0.8):
    x = x / np.abs(x).max() * pico
    with wave.open(str(D / n), 'wb') as w: w.setparams((1, 2, R, 0, 'NONE', '')); w.writeframes((x * 32767).astype('<i2').tobytes())
def eco(x, s, k=0.5):
    n = int(s * R); h = rng.standard_normal(n) * np.exp(-np.arange(n) / R * 5 / s); h = banda(h, 90, 2600); h /= np.sqrt((h ** 2).sum()); L = len(x) + n; return np.pad(x, (0, n)) + k * np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(h, L), L)
t = np.arange(int(14 * R)) / R; b = rng.standard_normal(len(t))
raj = lambda f, p: 0.5 + 0.5 * np.sin(2 * np.pi * f * t + p)
v = banda(b, 90, 420) * (0.5 + 0.5 * raj(0.13, 0)) + 0.55 * banda(rng.standard_normal(len(t)), 420, 1100, 0.15) * raj(0.21, 1) ** 2 + 0.22 * banda(rng.standard_normal(len(t)), 640, 760, 0.05) * raj(0.17, 2) ** 3
grava('vento.wav', v * np.clip(t / 1.2, 0, 1) * np.clip((14 - t) / 2.5, 0, 1), 0.6)
n = int(1.6 * R); g = np.zeros(n); u = np.arange(n) / R
for q, a, d in ((0, 1, .012), (.045, .5, .02), (.11, .75, .015), (.19, .35, .03), (.33, .4, .02), (.52, .22, .03)):
    i = int(q * R); e = np.exp(-u[:n - i] / d); g[i:] += a * e * banda(rng.standard_normal(n), 500, 5200)[:n - i] / 0.4
g += 1.5 * np.sin(2 * np.pi * (70 - 18 * u) * u) * np.exp(-u / 0.16) + 0.5 * banda(rng.standard_normal(n), 120, 900) * np.clip((u - .1) / .1, 0, 1) * np.exp(-np.clip(u - .1, 0, 9) / .35)
g += 0.22 * np.sin(2 * np.pi * (1500 * u - 1500 * u ** 2)) * np.exp(-u / 0.12) * (u > .02)
grava('gelo.wav', banda(eco(g, 2.6, 0.9), 40, 3200), 0.8)
n = int(3.0 * R); u = np.arange(n) / R; f0 = 2350 - 260 * u; q = sum(a * np.sin(2 * np.pi * np.cumsum(f0 * m) / R + 3 * np.sin(2 * np.pi * 23 * u)) for m, a in ((1, .5), (1.51, .25), (2.03, .12)))
s = (0.30 * q * (0.6 + 0.4 * banda(rng.standard_normal(n), 4, 18) / 0.02 * 0.1) + 0.5 * banda(rng.standard_normal(n), 1700, 3200)) * np.clip(u / .25, 0, 1) * np.clip((2.2 - u) / 1.4, 0, 1) ** 1.3 + 2.2 * banda(rng.standard_normal(n), 35, 160) * np.clip(u / .1, 0, 1) * np.exp(-u / 1.1)
s += 2.4 * np.sin(2 * np.pi * 48 * u) * np.exp(-np.clip(u - 1.9, 0, 9) / .12) * (u > 1.9)
grava('freio.wav', eco(s, 0.8, 0.35)[:n + R // 2], 0.7); print('ok')
