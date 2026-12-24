#!/usr/bin/env python3
"""Som da v4 (cenas 1–4 do ep. 1, 0–133,96 s): narração aprovada + efeitos secos na ação + trilha baixa com silêncios escritos.
Uso: python3 scripts/ep1-som-v4.py <saida.wav> [pistas_dir] [--de=257.1 --ate=325.7 --ganho=1.6 --cenas=4] [--narr=narracao-da-dublagem.wav]
--cenas=4 = só a narração até a cena 4 (a amostra de 2 min passa 1 s do começo da cena 5).
Os efeitos de cada cena moram em scripts/som-cenas/cNN*.py; este arquivo é a biblioteca e a mistura.
Nada aqui chama API: ou é do acervo já pago, ou é sintetizado em numpy (xilofone, apito, mola, madeira, catraca, ronco, trombone…).
Régua medida no TOI (features): 25 respiros/min de pelo menos 0,25 s, piso ≈ 29 dB abaixo da voz. Níveis: dB em relação à voz (p90)."""
import json, subprocess, sys
from pathlib import Path
import numpy as np

SR = 48000; ARGS = [a for a in sys.argv[1:] if not a.startswith("--")]; OPT = dict(a[2:].split("=") for a in sys.argv[1:] if a.startswith("--"))
DE, ATE = float(OPT.get("de", 0)), float(OPT.get("ate", 133.96)); FIM = ATE - DE  # janela do filme, em segundos
A = Path.home() / ".local/share/my-hub/acervo-som"; V = Path.home() / ".local/share/my-hub/canal-toi/ep1/voz/johnny"
PASTA = "som-cenas-" + OPT["ep"] if "ep" in OPT else "som-cenas"  # --ep=tp2: outra pasta de cenas, e a narração inteira vem de --voz=<wav na linha do tempo do filme>
CAT = {c["id"]: A / c["arquivo"] for c in map(json.loads, open(A / "catalogo.jsonl"))}
R = np.random.default_rng(7)
N = int(FIM * SR); OFF = {1: 36.521, 2: 25.235, 3: 31.375}  # as cenas 1 a 3 já estão animadas nestes tempos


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
narr = np.zeros(N); o = 0.0
def soma(bus, a, y):
    """soma y em bus a partir da amostra a (pode começar antes ou acabar depois da janela)"""
    s = max(0, -a); a = max(0, a); y = y[s : s + max(0, len(bus) - a)]
    if len(y): bus[a : a + len(y)] += y
if "voz" in OPT: y = ler(OPT["voz"])[int(DE * SR) :][:N]; narr[: len(y)] = y
for i in range(1, 0 if "voz" in OPT or "semvoz" in OPT else int(OPT.get("cenas", 31)) + 1):  # cenas emendadas com 0,55 s de respiro, como no roteiro aprovado
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(V / f"c{i:02d}.mp3")], capture_output=True, text=True).stdout)
    if o < ATE and o + d > DE: soma(narr, int((o - DE) * SR), ler(V / f"c{i:02d}.mp3"))
    o += OFF.get(i, d + 0.55)
    if o > ATE: break
REF = np.percentile(rms50(narr), 90)  # a voz forte = 0 dB
if "semvoz" in OPT: REF = 0.1  # cena sem fala: a referência é fixa (o volume final é acertado em -15 LUFS)
if "narr" in OPT:  # dublagem: outra narração no mesmo nível da original; trilha e efeitos abaixam para ela, não para o português
    y = ler(OPT["narr"])[int(DE * SR) :][:N]; narr = np.zeros(N); narr[: len(y)] = y * REF / np.percentile(rms50(y), 90)
DESL = [float(x) for x in OPT["desl"].split(":")] if "desl" in OPT else None; CRU = [False]  # --desl=125.65:4.24 = um plano novo entrou no filme aí: tudo que vem depois anda (a cena escreve no tempo antigo; com CRU[0] = True escreve no tempo final)
def anda_t(t): return t + DESL[1] if DESL and not CRU[0] and t >= DESL[0] else t
fx = np.zeros((N + SR * 4, 2)); fxh = np.zeros((N + SR * 4, 2)); LOG = []
_cache = {}
def bib(i):
    if i not in _cache: _cache[i] = ler(CAT[i])
    return _cache[i].copy()
def poe(t, y, db, pan=0.0, pico_em=None, tom=1.0, corta=None, de=0.0, some=0.06, nome="", heroi=False):
    """t = instante do filme em que o som BATE; pico_em = onde, no clipe, está a batida (s; None = no começo do ataque)"""
    t = anda_t(t)
    if t > ATE + 0.5 or t < DE - 8: return
    t -= DE; y = np.asarray(y, float)
    if de: y = y[int(de * SR) :]
    if corta: y = borda(y[: int(corta * SR)], 0.002, some)
    if tom != 1.0: y = np.interp(np.arange(0, len(y) - 1, tom), np.arange(len(y)), y)
    y = y / (rms50(y).max() + 1e-12) * REF * 10 ** (db / 20); p = (pico_em or 0.0) / tom; a = int(round((t - p) * SR)); bus = fxh if heroi else fx; g = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * np.sqrt(2); soma(bus, a, y[:, None] * g); LOG.append((round(t + DE, 2), nome or "sint", db, round(len(y) / SR, 2)))
def B(t, i, db, **k): poe(t, bib(i), db, nome=i, **k)

DO = 523.25; NOTA = lambda s: DO * 2 ** (s / 12)
mus = np.zeros((N, 2)); M = -25.5  # M = nível padrão da trilha
# ------------------------------------------------------------------ trilha: baixa, calada nos silêncios escritos
def trilha(i, a, b, de, db, ent=0.25, sai=0.35):
    """música i do acervo, do segundo a ao b do filme, a partir do segundo `de` da música"""
    a, b = anda_t(a), anda_t(b)
    if b < DE or a > ATE: return
    y = ler(CAT[i], 2)[int(de * SR) : int((de + b - a) * SR)]; r = np.sqrt((faixa(y.mean(1), 300, 4000) ** 2).mean()) + 1e-9; y = np.stack([faixa(y[:, c], 110, 9000) for c in (0, 1)], 1) / r * REF * 10 ** (db / 20); n = len(y); e = np.ones(n); k, j = int(ent * SR), int(sai * SR); e[:k] = np.linspace(0, 1, k); e[n - j :] *= np.linspace(1, 0, j); soma(mus, int((a - DE) * SR), y * e[:, None])
for arq in sorted((Path(__file__).parent / PASTA).glob("c*.py")): exec(compile(arq.read_text(), str(arq), "exec"), globals())
# a trilha abaixa 5 dB quando alguém fala
en = np.convolve(narr ** 2, np.ones(4800) / 4800, "same"); g = np.clip(np.sqrt(en) / (REF * 0.35), 0, 1); k = int(0.12 * SR); g = np.convolve(g, np.ones(k) / k, "same"); mus *= (10 ** (-5 * g / 20))[:, None]
fx[:N] *= (10 ** (-(2 + 4.5 * g) / 20))[:, None]  # detalhe cede à palavra; no respiro ele aparece
if "abaixa" in OPT:  # --abaixa=9: enquanto há palavra, a soma de efeito e trilha fica pelo menos 9 dB embaixo dela (até 14 dB de corte); fora da palavra nada muda
    h = SR // 50; nq = N // h; r = lambda y: np.sqrt((y[: nq * h].reshape(nq, -1) ** 2).mean(1) + 1e-14); v = r(narr); v = np.maximum.reduce([np.roll(v, k) for k in range(-3, 6)]); resto = r((fx[:N] + fxh[:N]) * 0.9 + mus)
    q = np.where(v > REF * 10 ** (-16 / 20), np.clip(v * 10 ** (-float(OPT["abaixa"]) / 20) / resto, 10 ** (-14 / 20), 1), 1); q = np.minimum.reduce([np.roll(q, k) for k in range(-2, 3)]); q = np.convolve(np.pad(q, 3, "edge"), np.ones(7) / 7, "valid")
    q = np.interp(np.arange(N), (np.arange(nq) + 0.5) * h, q)[:, None]; fx[:N] *= q; fxh[:N] *= q; mus *= q

mix = np.stack([narr, narr], 1) * 1.0 + (fx[:N] + fxh[:N]) * 0.9 + mus
# limite macio só no que passa de −1,5 dB depois do ganho
out = Path(ARGS[0]); tmp = out.with_suffix(".bruto.wav")
def grava(p, y): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_f32le", str(p)], input=y.astype(np.float32).tobytes(), check=True)
grava(tmp, mix)
lu = json.loads(subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp), "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr.rsplit("{", 1)[1].join(["{", ""]))
gd = float(OPT["ganho"]) if "ganho" in OPT else -15 - float(lu["input_i"])  # --ganho=… para emendar janelas no mesmo volume
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"volume={gd:.2f}dB,alimiter=limit=0.82:attack=3:release=60:level=disabled,afade=t=out:st={FIM - 0.12}:d=0.12", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], check=True); tmp.unlink()
if len(ARGS) > 1:
    d = Path(ARGS[1]); d.mkdir(parents=True, exist_ok=True); grava(d / "voz.wav", np.stack([narr, narr], 1)); grava(d / "efeitos.wav", fx[:N] + fxh[:N]); grava(d / "trilha.wav", mus); (d / "eventos.json").write_text(json.dumps(sorted(LOG), ensure_ascii=False))
print(out, f"{FIM} s · {len(LOG)} efeitos · integrado {lu['input_i']} LUFS, ganho {gd:.2f} dB")
