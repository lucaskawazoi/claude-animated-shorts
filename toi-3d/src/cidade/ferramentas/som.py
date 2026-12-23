#!/usr/bin/env python3
"""Som de um voo da cidade, sem API: ambientes do acervo que se trocam com o lugar, vento que nasce da velocidade da câmera, e um efeito por deixa.
Uso: python3 src/cidade/ferramentas/som.py <curva.json> <folha-de-som.py> <saida.wav>
A folha define AMB = [(id, de, ate, ganho_dB)], FX = [(quando, id, ganho_dB, {pan, tom, de, dur, rev})] e MUS = [(id, de_no_filme, ate, ganho_dB, começo_no_arquivo)].
Na folha, `T("quem.faz", 0.3)` dá o segundo de uma deixa e `FIM` o tamanho do voo: escreva os ambientes com eles e nada sai do lugar quando a rota muda.
`quando` = segundo do voo ou "quem.faz" (a hora e o lado saem da folha de direção), com atraso opcional ("quem.faz", 0.2)."""
import json, runpy, subprocess, sys
from pathlib import Path
import numpy as np
SR = 48000; A = Path.home() / ".local/share/my-hub/acervo-som"; CAT = {c["id"]: A / c["arquivo"] for c in map(json.loads, open(A / "catalogo.jsonl"))}
cv = json.load(open(sys.argv[1])); F = runpy.run_path(sys.argv[2], init_globals={"cv": cv, "T": lambda q, a=0.0: cv["deixas"][q]["t"] + a, "FIM": cv["dur"]}); N = int(cv["dur"] * SR); R = np.random.default_rng(3); mix = np.zeros((N + 4 * SR, 2)); dB = lambda g: 10 ** (g / 20)
def ler(i):
    p = CAT[i] if i in CAT else Path(i)
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ar", str(SR), "-ac", "2", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float).reshape(-1, 2)
def nivel(y):  # volume percebido: rms dos trechos que soam
    m = np.sqrt((y ** 2).mean(1)); b = m[: len(m) // 960 * 960].reshape(-1, 960); r = np.sqrt((b ** 2).mean(1)); r = r[r > r.max() * 0.15] if len(r) else np.array([1e-6]); return float(np.sqrt((r ** 2).mean())) + 1e-9
def poe(y, t, g=1.0, pan=0.0):
    i = int(t * SR);
    if i < 0: y = y[-i:]; i = 0
    y = y[: max(0, len(mix) - i)]; e, d = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414; mix[i : i + len(y), 0] += y[:, 0] * g * e; mix[i : i + len(y), 1] += y[:, 1] * g * d
def borda(y, a, r):
    n = len(y); e = np.ones(n); i, j = min(n, int(a * SR)), min(n, int(r * SR))
    if i: e[:i] = np.sin(np.linspace(0, np.pi / 2, i)) ** 2
    if j: e[n - j:] *= np.cos(np.linspace(0, np.pi / 2, j)) ** 2
    return y * e[:, None]
def laco(y, d):  # repete com emenda cruzada
    n = int(d * SR); x = int(0.4 * SR); o = y.copy()
    while len(o) < n: k = min(x, len(y) // 3); w = np.linspace(0, 1, k)[:, None]; o = np.vstack([o[:-k], o[-k:] * (1 - w) + y[:k] * w, y[k:]])
    return o[:n]
for i, a, b, g in F["AMB"]: y = laco(ler(i), b - a); poe(borda(y / nivel(y) * 0.05, min(0.9, (b - a) / 3), min(0.9, (b - a) / 3)), a, dB(g))
# vento da câmera: ruído filtrado cujo volume e brilho seguem a velocidade; giro joga de um lado para o outro
C = np.array(cv["curva"]); ts = np.arange(N) / SR; v = np.interp(ts, C[:, 0], C[:, 1]); gi = np.interp(ts, C[:, 0], C[:, 2]); k = 1 - np.exp(-v / 60)
for lado in (0, 1):
    r = R.standard_normal(N); S = np.fft.rfft(r); f = np.fft.rfftfreq(N, 1 / SR) + 1; faixa = lambda lo, hi: np.fft.irfft(S * np.exp(-((np.log2(f / np.sqrt(lo * hi))) ** 2) / (2 * (np.log2(hi / lo) / 2.4) ** 2)), N)
    g, m, a = faixa(120, 420), faixa(400, 1500), faixa(1400, 5200); g, m, a = [q / (np.sqrt((q ** 2).mean()) + 1e-9) for q in (g, m, a)]; w = g * k ** 0.9 + m * k ** 1.6 * 0.9 + a * k ** 2.4 * 0.7; w *= 1 + np.clip((1 if lado else -1) * gi * 0.35, -0.6, 0.6); mix[:N, lado] += w * 0.05 * dB(F.get("VENTO", -3))
for x in F["FX"]:
    q, i, g = x[:3]; o = x[3] if len(x) > 3 else {}; at = 0.0
    if isinstance(q, tuple): q, at = q
    if isinstance(q, str):
        d = cv["deixas"].get(q)
        if not d or d["t"] > cv["dur"]: print("sem hora:", q); continue
        t, pan = d["t"], d["pan"] * 0.7
    else: t, pan = q, 0.0
    y = ler(i); y = y[int(o.get("de", 0) * SR):]
    if "dur" in o: y = y[: int(o["dur"] * SR)]
    if o.get("tom", 1) != 1: z = np.arange(0, len(y) - 1, o["tom"]); y = np.stack([np.interp(z, np.arange(len(y)), y[:, c]) for c in (0, 1)], 1)
    y = borda(y / nivel(y) * 0.1, 0.004, min(0.12, len(y) / SR / 3)); pan = o.get("pan", pan); poe(y, t + at, dB(g), pan)
    if o.get("rev"): # eco curto de corredor ou vale
        for n, (dt, ga) in enumerate([(0.09, .4), (0.19, .26), (0.33, .16), (0.52, .1)]): poe(y, t + at + dt * o["rev"], dB(g) * ga, pan * (-1) ** n)
# na espiada (câmera quase parada) a música recua e fica abafada: ouve-se a pessoa
vc = np.convolve((C[:, 1] < 4.5).astype(float), np.ones(15) / 15, "same"); resp = np.interp(np.arange(N + 4 * SR) / SR, C[:, 0], vc)[:, None] * F.get("RESPIRA", 0.55)
def abafa(y): Z = np.fft.rfft(y, axis=0); f = np.fft.rfftfreq(len(y), 1 / SR)[:, None]; return np.fft.irfft(Z / np.sqrt(1 + (f / 900) ** 4), len(y), axis=0)
for i, a, b, g, de in F.get("MUS", []): y = ler(i)[int(de * SR):][: int((b - a) * SR)]; q = resp[int(a * SR):][: len(y)]; y = y * (1 - q) + abafa(y) * q * 0.8; poe(borda(y / nivel(y) * 0.07, F.get("MUS_ENTRA", 0.6), 1.4), a, dB(g))
y = mix[:N]; y[-int(0.5 * SR):] *= np.linspace(1, 0, int(0.5 * SR))[:, None] ** 0.7; p = np.abs(y).max(); y = np.tanh(y / max(p, 1e-6) * 1.5) / np.tanh(1.5) * 0.89
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.2:LRA=11", "-ar", str(SR), sys.argv[3]], input=y.astype(np.float32).tobytes(), check=True); print(sys.argv[3])
