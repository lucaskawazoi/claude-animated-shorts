#!/usr/bin/env python3
"""A fala por cima da música, nos filmes do TOPETE (nasceu no TP11, 25/12: a música cobria «Trezentas pessoas estão dançando», 18 dB acima).
No mixa.py do filme, depois de calcular a voz já com ganho (V) e a soma de música e efeitos (res), as duas em N×2 a 48 kHz:
    import sys, os; sys.path.insert(0, os.path.expanduser("~/.local/share/my-hub/topete-ep2/arte-primeiro/ferramentas/som")); from cede import cede, mede
    res = cede(V, res); mede(V, res, FR)      # FR = {"1.6": {"a": início, "b": fim}, …} em segundos da mistura
    mix = V + res
Sem mixa.py: apoio python3 cede.py voz.wav resto.wav saida.wav [tempos.json]   ·   teste: python3 cede.py teste"""
import sys, json, subprocess, numpy as np
SR, W = 48000, 960  # janelas de 20 ms
def _faixa(x):
    n = int(np.ceil(len(x) / W)); y = np.zeros(n * W, np.float32); y[: len(x)] = x.mean(1); return (np.abs(np.fft.rfft(y.reshape(-1, W), axis=1)[:, 6:81]) ** 2).sum(1) / W / W * 2  # 300 a 4000 Hz
def _liso(x, n): return np.convolve(np.pad(x, n // 2, mode="edge"), np.ones(n) / n, "valid")
def cede(V, res, folga=6.0, fundo=.2):
    """devolve `res` abaixado onde for preciso para a fala ficar `folga` dB acima, no máximo até `fundo` (−14 dB). Abaixa 0,1 s antes da fala e segura 0,5 s depois: a última sílaba não é engolida e a música não bombeia entre frases"""
    ev, er = _liso(_faixa(V), 15), _liso(_faixa(res), 15); g = np.where(ev > 4e-5, np.clip(np.sqrt(ev / (er + 1e-12)) * 10 ** (-folga / 20), fundo, 1), 1.)
    g = _liso(np.min(np.lib.stride_tricks.sliding_window_view(np.pad(g, (28, 5), mode="edge"), 34), 1), 13)
    print(f"cede à fala em {(g < .9).sum() * W / SR:.1f} s; mais fundo {20 * np.log10(g.min()):.1f} dB"); return res * np.interp(np.arange(len(res)), np.arange(len(g)) * W + W / 2, g)[:, None].astype(np.float32)
def mede(V, res, frases, ini=0.0, mostra=12):
    """quanto cada frase fica acima do resto, em dB. Abaixo de +3 a fala luta com a música"""
    ev, er = _faixa(V), _faixa(res); L = []
    for k, p in frases.items():
        a, b = int((p["a"] - ini) * SR / W), int((p["b"] - ini) * SR / W); v, r = ev[max(0, a):b], er[max(0, a):b]
        if len(v) and (f := v > v.max() * .02).sum() > 4 and v.max() > 4e-5: L.append((10 * np.log10(v[f].mean() / (r[f].mean() + 1e-12)), k, p["a"], p["b"]))
    L.sort(); d = [x[0] for x in L]; print(f"{len(L)} frases · abaixo de 0 dB: {sum(x < 0 for x in d)} · 0 a 3: {sum(0 <= x < 3 for x in d)} · mediana {np.median(d):.1f} dB" if L else "nenhuma frase")
    for x, k, a, b in L[:mostra]: print(f"{x:6.1f} dB  {k:8} {a:7.1f} a {b:.1f} s")
    return L
def _le(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
if __name__ == "__main__":
    if sys.argv[1:] == ["teste"]:
        t = np.arange(SR * 6) / SR; som = lambda f, a: np.stack([a * np.sin(2 * np.pi * f * t)] * 2, 1).astype(np.float32); V = som(700, .1); V[: SR * 2] = 0; V[SR * 4 :] = 0; m = som(900, .4); fr = {"x": {"a": 2.1, "b": 3.9}}
        antes, depois = mede(V, m, fr)[0][0], mede(V, (r := cede(V, m)), fr)[0][0]; assert -13 < antes < -11 and depois > 1.5, (antes, depois)  # −12 dB, com o fundo de −14 sobe a ≈ +2
        assert np.allclose(r[: SR], m[: SR]) and np.allclose(r[-SR // 2 :], m[-SR // 2 :], atol=1e-3); q = cede(V, som(900, .02)); assert np.abs(q).max() > .0195 and np.abs(q[SR * 2 : SR * 4]).reshape(-1, 960).max(1).min() > .012  # música já baixa quase não muda (só −4 dB nas pontas da fala)
        print("certo"); sys.exit()
    if len(sys.argv) < 4: sys.exit(__doc__)
    V, r = _le(sys.argv[1]), _le(sys.argv[2]); n = min(len(V), len(r)); V, r = V[:n], r[:n]; q = cede(V, r); FR = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}; FR = FR.get("frases", FR); FR and (mede(V, r, FR), mede(V, q, FR))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", sys.argv[3]], input=(V + q).tobytes(), check=True)
