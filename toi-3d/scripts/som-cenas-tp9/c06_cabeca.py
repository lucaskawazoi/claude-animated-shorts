# CENA 6 (364,1 a 448,3): o tênis cheio e a escada que falta. Marimba até ele lembrar, no ar, e ela morre ali. Queda, PUM, TUM, silêncio inteiro na pergunta, a maior risada do mundo, a caixinha enquanto ele paga, e depois de «A dela.» mais nada.
# ---- ferramentas das cenas 6 a 10
def cobre(t, y, db, x=7, **k):
    """som comprido que passa por cima de fala: `db` no silêncio, `x` dB a menos enquanto alguém fala, e volta no respiro"""
    y = np.asarray(y, float); y = y / (rms50(y).max() + 1e-9); u = t + np.arange(len(y)) / SR; h = np.zeros(len(y))
    for l in _L.values():
        if l["b"] > t - 0.3 and l["a"] < u[-1] + 0.3: h = np.maximum(h, np.clip((u - l["a"] + 0.1) / 0.1, 0, 1) * np.clip((l["b"] + 0.12 - u) / 0.12, 0, 1))
    z = y * 10 ** (-x * h / 20); poe(t, z, db + 20 * np.log10(rms50(z).max() + 1e-9), **k)
def emenda(ps, k=0.1):
    """pedaços do acervo num som só: (id, tom, de, até), no mesmo volume, com um beijo de `k` s entre um e outro"""
    y = np.zeros(0); n = int(k * SR); e = np.linspace(0, 1, n)
    for i, tom, de, ate in ps:
        p = bib(i)[int(de * SR) : int(ate * SR)]; p = np.interp(np.arange(0, len(p) - 1, tom), np.arange(len(p)), p); p = p / (np.percentile(rms50(p), 90) + 1e-9); p[:n] *= e; p[-n:] *= e[::-1]
        if len(y): z = np.zeros(len(y) + len(p) - n); z[: len(y)] = y; z[len(y) - n :] += p; y = z
        else: y = p
    return y
def nivela(y, k=0.7, j=0.8):
    """segura o volume no lugar: o que sobe demais desce, o que some volta (só `k` do caminho)"""
    m = y if y.ndim == 1 else np.sqrt((y ** 2).mean(1)); w = int(j * SR / 2); s = np.r_[0, np.cumsum(m ** 2)]; i = np.arange(len(m)); p, q = np.maximum(i - w, 0), np.minimum(i + w, len(m)); e = np.sqrt((s[q] - s[p]) / (q - p) + 1e-14); e = np.maximum(e, 0.03 * e.max()); g = e ** -k; return y * (g if y.ndim == 1 else g[:, None])
def cama(i, a, b, de=0.0, db=-21.5, ent=0.25, sai=0.35, k=0.7):
    """trilha nivelada: `db` no respiro (número, ou curva [(segundo do filme, db)…]); a mistura tira mais 5 dela debaixo da voz (≈ −26 sob fala)"""
    if b < DE or a > ATE: return
    y = ler(CAT[i], 2)[int(de * SR) : int((de + b - a) * SR)]; y = nivela(np.stack([faixa(y[:, c], 110, 9000) for c in (0, 1)], 1), k, 1.2); n = len(y); m = int(0.4 * SR); r = np.sqrt((y[: n // m * m] ** 2).mean(1).reshape(-1, m).mean(1)); y = y / (np.percentile(r, 95) + 1e-9) * REF * 10 ** ((db if np.isscalar(db) else np.interp(a + np.arange(n) / SR, *zip(*db))[:, None]) / 20)
    e = np.ones(n); p, q = int(ent * SR), int(sai * SR); e[:p] = np.linspace(0, 1, p); e[n - q :] *= np.linspace(1, 0, q); soma(mus, int((a - DE) * SR), y * e[:, None])
def ri_lia(d, j=0):
    """a Lia rindo de verdade, `d` segundos sem repetir o começo (`j` = por onde entra)"""
    P = [("eface3c1db", 1.0, 0.0, 1.85), ("059b758c69", 0.92, 0.0, 3.6), ("860f2e53bd", 1.28, 0.15, 2.05), ("eface3c1db", 1.05, 0.7, 1.85), ("059b758c69", 0.96, 1.2, 3.9), ("860f2e53bd", 1.33, 1.3, 2.05)]
    y = nivela(emenda([P[(j + i) % 6] for i in range(int(d / 1.4) + 2)]), 0.6, 0.35); return borda(y[: int(d * SR)], 0.01, min(0.3, d * 0.3))
def pum9(t, db=-5):
    """O PUM: ele senta no chão. O mesmo nas cenas 4, 6 e 7"""
    poe(t, tum(58, 0.55, 0.13, 0.35), db, nome="PUM", heroi=True); poe(t + 0.01, tum(140, 0.16, 0.035, 0.7), db - 7, nome="PUM, a madeira")
def plim9(t, db=-9): poe(t, acorde([(0, NOTA(24)), (0.07, NOTA(31))], 0.9), db, nome="plim", heroi=True)
def correm(t0, a, b, db, n=5, pan=0.0, lado=0.0, x=6):
    """a corrida dele, da passada de cena10.tsx: um passo a cada PI/13 s desde `t0`; em cada um, UM tic e `n` moedas"""
    p = np.pi / 13
    for m in range(int(np.ceil((a - t0) / p - 1e-6)), int((b - t0) / p) + 1):
        t = t0 + m * p; q = n(t) if callable(n) else n; fala = any(l["a"] - 0.05 < t < l["b"] for l in _L.values()); g = (db(t) if callable(db) else db) - (x if fala else 0) - 1.2 * (m % 2)
        if t >= b: break
        poe(t, passo(0.75 + 0.1 * (m % 2)), g + 1, pan=pan, nome="corre"); tic(t, g - 1, pan)
        for i in range(q): poe(t + 0.02 + 0.033 * i, GRAO[(m * 5 + i * 3) % len(GRAO)], g - 1 - 0.5 * i, pan=float(np.clip(pan + lado + 0.22 * ((i * 2 + m) % 5 - 2), -0.9, 0.9)), nome="moeda da corrida")
_g = bib("c3fd89bfe5"); GRAO = [borda(np.interp(np.arange(0, int(0.3 * SR), tom), np.arange(len(_g)), _g)[: int(0.16 * SR)], 0.001, 0.08) for tom in (1.0, 1.12, 1.26, 1.06, 1.19, 1.34, 1.5)]

# ---- 6.1–6.2 a última moeda, e o troféu
moe(em(6, 1, 0.45), -11, 0.1); poe(em(6, 1, 0.5), esfrega(0.5, 9, (2500, 8000)), -20, nome="a moeda dança na beirada"); poe(pal(6, 1, "Plim") - 0.42, vento(0.2, 300, 1800), -19, nome="a mão empurra")
plim9(pal(6, 1, "Plim") + 0.02, -10); moe(pal(6, 1, "Plim") + 0.36, -15)
poe(em(6, 2, -0.08), vento(0.45, 250, 3000, 0.7), -14, pico_em=0.3, nome="ergue"); poe(em(6, 2, 0.3), acorde([(0, NOTA(12)), (0.09, NOTA(16)), (0.18, NOTA(19)), (0.27, NOTA(24))], 1.3), -15, nome="troféu")
for i in range(3): moe(em(6, 2, 0.9) + 0.22 * i, -17, -0.3 + 0.3 * i, 1.0 + 0.08 * i)
C6 = em(6, 5, -0.12); cama("6bf2554c6e", em(6, 2, -0.1), C6, 0.0, -21, 0.12, 0.03)
# 6.3 abraça, dispara, desce
D = pal(6, 3, "desce") - 0.12; pano(pal(6, 3, "abraça"), 0.35, -14); moedas(pal(6, 3, "abraça") + 0.08, 0.5, -17); poe(D - 0.42, vento(0.45, 300, 3800, 0.6), -12, pan=-0.4, nome="disparou")
for i in range(5): poe(D + 0.12 + 0.34 * i, toc(300 - 14 * i, 0.12, 1.1), -11, pan=0.12 * (-1) ** i, nome="degrau"); moe(D + 0.16 + 0.34 * i, -15, 0.3, 1.0 + 0.06 * i)
E6 = pal(6, 3, "para") - 0.14
for i in range(6): poe(E6 + 0.1 + 0.34 * i, toc(250 - 8 * i, 0.1, 1.0), -17, pan=-0.15, nome="degrau, lá em cima")
# 6.4 o buraco
poe(em(6, 4, 0.05), borracha(120, 170, 0.7), -18, nome="a escada range"); poe(pal(6, 4, "metade") + 0.1, rola(0.4)[::-1], -21, nome="um pó cai lá embaixo"); B(fim(6, 4, -0.35), "89e82501f1", -17, corta=0.55, some=0.2, de=0.05, pan=0.3)
# 6.5 no ar: a perna corre sozinha, para; ele olha para baixo; olha para nós; cai
G6 = C6
for i in range(9): poe(G6 + 0.06 + 0.055 * i * (1 + 0.09 * i), toc(900 - 45 * i, 0.05, 0.5), -17 - 0.4 * i, pan=0.2 * (-1) ** i, nome="a perna corre no ar")
poe(G6 + 1.35, sininho(2637, 0.8), -23, nome="o tênis sobe, sem peso"); poe(G6 + 2.12, toc(1750, 0.05, 0.6), -15, nome="ele olha para nós")
poe(em(6, 6, -0.5), apito(1500, 260, 1.12, 1.2), -17, nome="caindo")
# 6.6–6.7 PUM. A bacia. E o tênis, que demora
P6 = pal(6, 6, "chega") + 0.12; pum9(P6, -4)
for i, q in enumerate((0.35, 0.7, 1.05, 1.4, 1.68, 1.88)): poe(P6 + q, panela(520 + 14 * i, 0.4), -7 - 2 * i, pan=0.5, nome="a bacia", heroi=True)
T6 = pal(6, 7, "cabeça") - 0.12; poe(T6 - 0.62, apito(1300, 420, 0.6, 1.3), -20, nome="o tênis vem vindo")
poe(T6, tum(105, 0.35, 0.07, 0.6), -5, nome="TUM", heroi=True); poe(T6 + 0.01, toc(330, 0.18, 1.6), -9, nome="na cabeça", heroi=True); cobre(T6 + 0.2, borda(bib("9b20a267a5")[int(0.8 * SR) : int(2.7 * SR)], 0.01, 0.7), -5.5, 9, nome="as moedas espalham")
# 6.8 levanta com toda a dignidade
pano(em(6, 8, 0.15), 0.5, -16); 
for i in range(3): poe(em(6, 8, 0.3) + 0.2 * i, GRAO[i], -19, pan=0.3 * (i - 1), nome="uma moeda escorre da calça")
a6 = pal(6, 8, "Arruma") + 0.1
for i, q in enumerate((0.05, 0.4)): poe(a6 + q, borracha(520 - 60 * i, 640 - 60 * i, 0.16), -14, nome="arruma o tênis achando que é o topete")
k6 = pal(6, 8, "tênis"); poe(k6 + 0.2, tum(190, 0.14, 0.03, 0.5), -16, nome="a língua cai"); poe(k6 + 0.34, esfrega(0.4, 8, (2500, 8000)), -21, nome="escorrega"); poe(k6 + 0.8, sininho(NOTA(31), 0.5), -14, nome="uma só")
# 6.9 «Qual é a graça?»: nada. Depois, nada. Depois, a bochecha
b6 = em(6, 10, -0.62); poe(b6, borracha(240, 560, 0.34), -13, nome="a bochecha enche"); poe(b6 + 0.32, borracha(560, 930, 0.24), -10, nome="não cabe")
# 6.10 A MAIOR RISADA DO MUNDO, e ela não para até o cobrador falar das camas
R6 = em(6, 10, -0.06); STOP = pal(6, 13, "Ou") - 0.1; poe(R6, estalo(0.09, 300, 3500, 0.02), -8, nome="explode", heroi=True); cobre(R6, ri_lia(STOP - R6, 0), -3.5, 7.5, nome="a Lia ri", heroi=True); poe(fim(6, 10, 0.03), ri_lia(0.42, 3), -4, nome="e mais alto", heroi=True)
cobre(R6 + 0.35, np.tile(emenda([("9b20a267a5", 1.08, 0.1, 1.9), ("9b20a267a5", 0.96, 0.2, 1.9)], 0.3), 2)[: int(4.6 * SR)], -13, 5, nome="cada rá, moeda no chão")
x6 = em(6, 11, -0.06); poe(x6 - 0.5, tum(150, 0.12, 0.03, 0.7), -11, nome="bate a mão no chão"); poe(x6 - 0.11, tum(80, 0.3, 0.07, 0.4), -9, nome="cai de costas"); moedas(x6 - 0.06, 0.6, -13)
for i in range(7): poe(x6 + 0.12 + 0.165 * i, borracha(210 + 12 * (i % 2), 250, 0.09), -17, pan=-0.6, nome="a cadeira da avó sacode")
v6 = pal(6, 11, "O") - 0.05; cobre(v6, borda(bib("2d06d94d24")[: int(2.2 * SR)], 0.02, 0.6), -9, 6, pan=0.4, nome="o vizinho"); q6 = pal(6, 11, "A", 3) - 0.08; cobre(q6, borda(bib("d2dbf3e680")[int(0.35 * SR) : int(3.9 * SR)], 0.05, 1.6), -6.5, 6, nome="a rua inteira"); cobre(em(6, 12), abafa(bib("d2dbf3e680"), 700)[int(0.6 * SR) : int(4.4 * SR)] * np.linspace(1, 0.35, int(3.8 * SR)), -16, 4, pan=0.5, nome="a rua, pela porta")
# 6.12 o pé no tapete que não está mais lá
poe(em(6, 12, 0.0), esfrega(3.0, 2.7, (500, 3000)), -15, pan=0.35, nome="limpa o pé"); poe(em(6, 13, -0.15), esfrega(0.3, 6, (1500, 6000)), -17, nome="o recibo"); trrr(pal(6, 13, "mil"), 14, 0.7, -17, 0.2)
# «Ou as quatro camas»: o riso para no meio. Uma moeda termina de cair
poe(STOP + 0.02, estalo(0.05, 300, 1600, 0.012), -14, nome="param todos"); moe(fim(6, 13, 0.32), -14, -0.2)
# 6.14 ela tenta parar, igual à cena 1
B(em(6, 14, 0.1), "89e82501f1", -14, corta=0.8, some=0.2, de=0.05); poe(pal(6, 14, "morde") + 0.12, borracha(300, 420, 0.22), -15, nome="morde a manga")
for i in range(4): poe(pal(6, 14, "manga") + 0.05 + 0.11 * i, estalo(0.04, 500, 2600, 0.008), -19, nome="ombro sacode")
poe(pal(6, 14, "Olha") + 0.05, apito(500, 900, 0.35), -17, nome="olha para o teto"); B(fim(6, 14, 0.0), "89e82501f1", -12, corta=0.4, some=0.1, de=1.45)
# 6.15 a caixinha: ele paga
FIM6 = em(6, 19, 0.22); cama("c27f926899", em(6, 15, 0.2), FIM6 + 0.05, 12.0, -21.5, 0.8, 0.04)
poe(pal(6, 15, "ajoelha"), tum(100, 0.25, 0.06, 0.4), -13, nome="o joelho"); poe(pal(6, 15, "cata") - 0.03, esfrega(0.4, 7, (2500, 8000)), -17, nome="a mão no ouro"); poe(pal(6, 15, "cata") + 0.62, GRAO[1], -13, nome="pega uma")
for i, t in enumerate([pal(6, 15, "e") - 0.08 + q for q in (0.62, 1.25)] + [pal(6, 15, "Uma") - 0.08 + q for q in (0.2, 0.52, 0.84)]): moe(t, -12, -0.15, 1.0 + 0.05 * i); tic(t + 0.07, -13, -0.15); cobre(t + 0.12, ri_lia(0.5 if i < 4 else 1.2, i + (i > 2)), -10, 6, pan=-0.25, nome="cada moeda, ela ri")
# 6.16–6.17 quanto mais sério, mais ela ri
poe(em(6, 16, 0.5), borracha(330, 360, 0.5), -20, nome="uma sobrancelha"); q1 = pal(6, 17, "mais"); q2 = pal(6, 17, "mais", 2)
cobre(q1 - 0.05, ri_lia(1.15, 2), -13, 5, pan=-0.2, nome="mais"); cobre(q2 - 0.02, ri_lia(em(6, 18, 0.1) - q2, 0), -5, 9, nome="ela ri", heroi=True)
# 6.18 o ouro some em três pulos, a risada vai ficando rouca
cobre(em(6, 18, 0.05), ri_lia(3.6, 4) * np.linspace(1, 0.3, int(3.6 * SR)), -11, 6, pan=-0.15, nome="quatro anos")
for i in range(3): B(em(6, 18, -0.14) + 0.97 * (i + 1), "77e7d14063", -12, corta=0.7, some=0.3, tom=1.0 + 0.08 * i)
# 6.19 «A dela.» a última, e o ponteiro para. Daqui até o fim, nada de música
B(FIM6, "c3fd89bfe5", -13, corta=0.9, some=0.4, heroi=True); tic(FIM6 + 0.1, -10); poe(fim(6, 19, 0.45), respira(0.75, 1.7), -16, nome="ela recupera o ar"); poe(pal(6, 20, "enxuga") + 0.05, esfrega(0.3, 4, (500, 2600)), -21, nome="enxuga o olho")
# a olhada: silêncio. O tênis vazio: um toc de sola, e não cai nada
poe(em(6, 21, -0.18), toc(240, 0.2, 1.5) + 0.4 * tum(95, 0.2, 0.05, 0.3), -14, nome="sola no chão limpo")
