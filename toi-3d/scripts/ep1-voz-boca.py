#!/usr/bin/env python3
"""Curva da voz que mexe a boca (`src/v4/voz.json`): 50 valores por segundo, 0..99, do episódio inteiro.

A primeira versão só ia até 134 s (a amostra) e, dali em diante, quem falava ficava de boca parada. Os primeiros 134 s não mudam.
Uso: python3 scripts/ep1-voz-boca.py        # reescreve o JSON e confere que toda fala tem voz por baixo"""
import json, re, subprocess
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; V = Path.home() / ".local/share/my-hub/canal-toi/ep1/voz/johnny"; SR = 48000; FIM = 1026.6; J = R / "src/v4/voz.json"
OFF = {int(a): float(b) for a, b in re.findall(r"(\d+): ([\d.]+)", re.search(r"OFF = \{(.*?)\}", (R / "scripts/ep1-som-v4.py").read_text()).group(1))}
dur = lambda f: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True, check=True).stdout)
ler = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(f), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
y = np.zeros(int((FIM + 2) * SR), np.float64); o = 0.0
for i in range(1, 32):
    f = V / f"c{i:02d}.mp3"; a = ler(f); k = int(o * SR); a = a[: len(y) - k]; y[k : k + len(a)] += a; o += OFF.get(i, dur(f) + 0.55)
P = np.concatenate([[0], np.cumsum(y ** 2)]); H = SR // 50; n = int(FIM * 50) + 2; a = (np.arange(n) - 1).clip(0) * H; r = np.sqrt((P[(a + 2400).clip(0, len(y))] - P[a]) / 2400)
nova = (np.clip(r / np.percentile(r[:6700], 98), 0, 1) ** 0.75 * 99).round().astype(int).tolist(); velha = json.loads(J.read_text())[:6700]
erro = float(np.abs(np.array(nova[:6700]) - np.array(velha)).mean()); assert erro < 5, f"a receita não reproduz a amostra: erro {erro:.1f}"
J.write_text(json.dumps(velha + nova[6700:], separators=(",", ":"))); print(f"{n} valores, erro na amostra {erro:.1f}/99")
# toda janela de fala escrita nas cenas precisa ter voz por baixo
ruim = 0; todos = velha + nova[6700:]
for f in sorted((R / "src/v4").glob("cena*.tsx")):
    for a, b in re.findall(r"\[(\d{2,4}\.\d+), (\d{2,4}\.\d+)\]", f.read_text()):
        a, b = float(a), float(b)
        if 0.2 < b - a < 9 and b < FIM:
            q = np.array(todos[int(a * 50) : int(b * 50)]); ok = (q > 12).mean() if len(q) else 0
            if ok < 0.4: ruim += 1; print(f"  {f.name} {a}-{b}: só {ok:.0%} com voz")
print("falas sem voz:", ruim)
