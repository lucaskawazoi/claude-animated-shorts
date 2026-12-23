#!/usr/bin/env python3
"""Coro do teatro por código: seis vozes que entram uma a uma e seguram o acorde. Uso: python3 coro.py <saida.wav> [tom em semitons acima de lá 220] [duração]"""
import subprocess, sys
import numpy as np
SR = 48000; out = sys.argv[1]; tom = float(sys.argv[2]) if len(sys.argv) > 2 else 3; dur = float(sys.argv[3]) if len(sys.argv) > 3 else 3.2
n = int(dur * SR); t = np.arange(n) / SR; R = np.random.default_rng(7); y = np.zeros((n, 2))
F = [(760, 90, 1.0), (1180, 110, 0.55), (2750, 170, 0.22), (3500, 220, 0.12)]  # vogal «a»
for i, s in enumerate([0, 4, 7, 12, 16, 19]):  # acorde maior aberto, uma voz por nota do desenho
    ini = 0.13 * i; f0 = 220 * 2 ** ((tom + s - (12 if s > 12 else 0) * 0) / 12)
    for k in range(3):  # cada nota são três gargantas
        vib = 1 + 0.006 * np.sin(2 * np.pi * (5.2 + R.uniform(-.5, .5)) * t + R.uniform(0, 6)) * np.clip((t - ini) * 2, 0, 1); f = f0 * (1 + R.uniform(-.004, .004)) * vib * (1 - 0.05 * np.exp(-np.clip(t - ini, 0, 9) * 18)); ph = 2 * np.pi * np.cumsum(f) / SR; v = np.zeros(n)
        for h in range(1, 26):
            hf = f0 * h
            if hf > 9000: break
            v += np.sin(ph * h + R.uniform(0, 6)) * h ** -1.0 * (0.05 + sum(g / (1 + ((hf - c) / b) ** 2) for c, b, g in F))
        e = np.clip((t - ini) / 0.09, 0, 1) ** 1.5 * np.clip((dur - 0.05 - t) / 0.7, 0, 1); p = (i - 2.5) / 3.2 + R.uniform(-.1, .1); y += (v * e)[:, None] * [np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)] * 0.8 ** (i / 3)
for d, g in ((0.031, .3), (0.057, .25), (0.091, .2), (0.143, .15), (0.21, .1)): k = int(d * SR); y[k:] += y[:-k][:, ::-1] * g  # sala
y /= np.abs(y).max() * 1.1; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", out], input=y.astype(np.float32).tobytes(), check=True)
