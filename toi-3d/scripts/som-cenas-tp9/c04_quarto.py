# CENA 4 (165,9 a 244,1): um riso para cada pessoa, em cima de uma musiquinha que some quando a Lia cai. Da pergunta da mãe em diante, nada de música: a cadeira que não está lá, PUM, «Qual é a graça?», a risada dela, e a OLHADA em silêncio inteiro.
# ---- ferramentas das cenas 4, 5 e 11 a 16
def _onde_fala():
    """1 enquanto alguém fala (de 10 em 10 ms), sem abrir em pausa menor que 0,45 s"""
    c = np.concatenate([[0], np.cumsum(narr ** 2)]); k = np.arange(0, N, 480); v = np.sqrt((c[np.minimum(k + 1200, N)] - c[np.maximum(k - 1200, 0)]) / 2400) > 0.08 * REF; i = np.flatnonzero(v)
    for a, b in zip(i[:-1], i[1:]):
        if 1 < b - a < 45: v[a:b] = True
    return np.convolve(np.convolve(v, np.ones(17), "same") > 0, np.ones(9) / 9, "same")
FALA9 = _onde_fala(); TFALA9 = DE + np.arange(len(FALA9)) / 100
def sobT(t, y, db, x=7, **k):
    """som comprido: `db` no silêncio (número ou curva [(segundo, db)…]) e `x` dB a menos enquanto alguém fala"""
    y = np.asarray(y, float)
    if t > ATE or t + len(y) / SR < DE: return
    y = y / (np.percentile(rms50(y), 95) + 1e-9); u = t + np.arange(len(y)) / SR; g = (db if np.isscalar(db) else np.interp(u, *zip(*db))) - x * np.interp(u, TFALA9, FALA9, 0, 0); y = y * 10 ** (g / 20); poe(t, y, 20 * np.log10(rms50(y).max() + 1e-9), **k)
def fita(ps, k=0.09):
    """pedaços do acervo num som só: (id, tom, de, até, …), no mesmo volume, emendados em `k` s"""
    y = np.zeros(0); n = int(k * SR); e = np.linspace(0, 1, n)
    for i, tom, de, ate in ps:
        p = bib(i)[int(de * SR) : int(ate * SR)]; p = np.interp(np.arange(0, len(p) - 1, tom), np.arange(len(p)), p); p = p / (np.percentile(rms50(p), 90) + 1e-9); p[:n] *= e; p[-n:] *= e[::-1]
        if len(y): z = np.zeros(len(y) + len(p) - n); z[: len(y)] = y; z[len(y) - n :] += p; y = z
        else: y = p
    return y
def nivel(y, k=0.7, j=1.2):
    m = y if y.ndim == 1 else np.sqrt((y ** 2).mean(1)); c = np.concatenate([[0], np.cumsum(m ** 2)]); h = int(j * SR / 2); i = np.arange(len(m)); e = np.sqrt((c[np.minimum(i + h, len(m))] - c[np.maximum(i - h, 0)]) / (2 * h) + 1e-14); g = np.maximum(e, 0.03 * e.max()) ** -k; return y * (g if y.ndim == 1 else g[:, None])
def leito(i, a, b, de=0.0, db=-21.5, ent=0.25, sai=0.35, k=0.7):
    """trilha nivelada: `db` no respiro (número ou curva); a mistura tira mais 5 dela debaixo da voz (≈ −26 sob fala)"""
    if b < DE or a > ATE: return
    y = ler(CAT[i], 2)[int(de * SR) : int((de + b - a) * SR)]; y = nivel(np.stack([faixa(y[:, c], 110, 9000) for c in (0, 1)], 1), k); n = len(y); m = int(0.4 * SR); r = np.sqrt((y[: n // m * m] ** 2).mean(1).reshape(-1, m).mean(1)); y = y / (np.percentile(r, 95) + 1e-9) * REF * 10 ** ((db if np.isscalar(db) else np.interp(a + np.arange(n) / SR, *zip(*db))[:, None]) / 20)
    e = np.ones(n); p, q = int(ent * SR), int(sai * SR); e[:p] = np.linspace(0, 1, p); e[n - q :] *= np.linspace(1, 0, q); soma(mus, int((a - DE) * SR), y * e[:, None])
def _roda(P, d, j, passo_=1.4): y = nivel(fita([P[(j + i) % len(P)] for i in range(int(d / passo_) + 2)]), 0.6, 0.35); return borda(y[: int(d * SR)], 0.01, min(0.3, d * 0.3))
LIA_P = [("eface3c1db", 1.0, 0.0, 1.85), ("059b758c69", 0.92, 0.0, 3.6), ("860f2e53bd", 1.28, 0.15, 2.05), ("eface3c1db", 1.05, 0.7, 1.85), ("059b758c69", 0.96, 1.2, 3.9), ("860f2e53bd", 1.33, 1.3, 2.05)]
def ri4(d, j=0): return _roda(LIA_P, d, j)                                                        # a Lia, a mesma da cena 6
def ele(q=0, tom=0.74): a, b = ((0.72, 1.03), (2.27, 2.68), (0.0, 0.2))[q]; y = bib("483142aff9")[int(a * SR) : int(b * SR)]; return borda(np.interp(np.arange(0, len(y) - 1, tom), np.arange(len(y)), y), 0.006, 0.05)   # UM «rá» dele: este menino só existe da 11 em diante
def ri_ele(d, j=0): return _roda([("483142aff9", 0.74, 2.27, 2.68), ("98739d3d51", 1.12, 0.0, 0.95), ("483142aff9", 0.78, 0.72, 1.03), ("98739d3d51", 1.15, 1.5, 2.15), ("98739d3d51", 1.1, 3.0, 3.6)], d, j, 0.5)
def pum4(t, db=-5): poe(t, tum(58, 0.55, 0.13, 0.35), db, nome="PUM", heroi=True); poe(t + 0.01, tum(140, 0.16, 0.035, 0.7), db - 7, nome="PUM, a madeira")   # o mesmo da 6
def fung(t, db=-12, pan=0.15): poe(t, faixa(ruido(0.1), 700, 4200) * np.exp(-T(0.1) / 0.035) + 0.25 * apito(520, 700, 0.1), db, pan=pan, nome="ri pelo nariz")
def pes(a, b, p=0.5, db=-16, pan=0.0, tique=True, f=1.05):
    """alguém anda do segundo a ao b: um passo e um tique a cada `p`"""
    for i in range(int((b - a) / p) + 1): poe(a + p * i, passo(f), db, pan=pan, nome="passo"); tique and tic(a + p * i + 0.03, db - 2, pan)
def chap(t, db=-15, pan=0.0): poe(t - 0.12, vento(0.18, 300, 1900), db - 3, pan=pan, nome="tira o chapéu"); poe(t + 0.06, toc(260, 0.12, 0.9), db, pan=pan, nome="chapéu na cabeça")

# ---- música: do muro da escola até ela cair; volta com as moedas e morre na escada
leito("918ba11145", em(4, 3, -0.2), pal(4, 10, "Cai") - 0.02, 0.0, -21.5, 0.2, 0.05); leito("918ba11145", em(4, 12, 0.0), fim(4, 17, 0.12), 29.0, -21.5, 0.15, 0.06)
# 04a–b a coberta treme, e cai
sobT(em(4, 1, -0.2), abafa(bib("89e82501f1"), 1100)[: int(0.7 * SR)], -12, 5, pan=0.3, nome="debaixo da coberta")
for i in range(5): poe(em(4, 1, 0.5) + 0.19 * i, estalo(0.05, 400, 2200, 0.012), -20, pan=0.3, nome="a coberta sacode")
pano(pal(4, 2, "Lia") - 0.12, 0.35, -14, 0.2); sobT(pal(4, 2, "Lia") + 0.05, ri4(em(4, 3) - pal(4, 2, "Lia") - 0.1, 2), -8, 7, pan=0.25, nome="ela ri dele")
# 04c cada um do jeito que dá
g = em(4, 3, 0.15); fung(g + 0.35, -14, -0.4); poe(g + 0.8, sopro(0.25), -17, pan=-0.2, nome="sopra a franja"); poe(g + 1.2, borracha(300, 460, 0.25), -17, nome="bochecha cheia"); poe(g + 1.6, apito(1500, 900, 0.18), -20, pan=0.2, nome="só lágrima"); sobT(fim(4, 3, -0.25), ri4(0.5, 1), -11, 5, pan=0.4, nome="e a última")
# 04d a Duda, metade
for i, q in enumerate((0.3, 0.46)): fung(pal(4, 4, "nariz") + q, -9 - i)
moe(pal(4, 4, "metade") + 0.12, -14); poe(pal(4, 4, "metade") + 0.42, toc(900, 0.07, 0.6), -17, nome="a outra ela guarda")
# 04e a dona Nora: um «rá», e outro no mês que vem
NORA_RA = borda(bib("bd2e2fe146")[int(0.18 * SR) : int(0.62 * SR)], 0.005, 0.08)
poe(em(4, 5, 0.9), borracha(260, 300, 0.4), -19, nome="o beiço treme"); poe(pal(4, 5, "rá", 1) + 0.12, NORA_RA, -12, nome="rá"); moe(pal(4, 5, "hoje") + 0.45, -11); poe(pal(4, 5, "vem") + 0.14, NORA_RA, -12, tom=1.04, nome="o outro rá"); moe(fim(4, 5, 0.03), -12)
# 04f–g o Teo escreve; e às três da manhã, sozinho
for i in range(5): risca9(pal(4, 6, "anota") + 0.13 * i, -15 + 0.4 * i, 0.2)
poe(pal(4, 6, "piada") + 0.2, esfrega(0.22, 4, (900, 5200)), -14, pan=0.2, nome="vira o caderno"); poe(pal(4, 6, "só") + 0.02, clique(), -14, nome="lanterna"); poe(pal(4, 6, "três") - 0.05, borda(bib("2813ce45c9")[: int(0.55 * SR)], 0.005, 0.1), -13, nome="RÁ!, sozinho"); poe(fim(4, 6, 0.1), clique(), -11, nome="apaga")
# 04h a avó: as agulhas, e depois NADA. Só o novelo pula
for i in range(5): poe(em(4, 7, -0.1) + 0.17 * i, toc(2600, 0.04, 0.4), -18, pan=-0.2, nome="agulha")
for i in range(5): poe(pal(4, 7, "Só") + 0.1 + 0.3 * i, tum(230, 0.1, 0.025, 0.3), -16, pan=0.1, nome="o novelo pula na barriga")
# 04i a mãe vira a bolsa: só cai a chave inglesa
poe(em(4, 8, 0.0), esfrega(0.7, 7, (600, 3200)), -16, nome="enfia a mão na bolsa"); poe(pal(4, 8, "dela") - 0.2, esfrega(0.4, 5, (600, 3200)), -16, nome="revira"); poe(fim(4, 8, 0.1), panela(900, 0.55), -8, nome="chave inglesa no chão")
# 04j a Lia: o corpo inteiro. Bate a mão, cai, meio segundo de espanto, e ri de ter caído
CAIU = pal(4, 10, "sentada") + 0.36; sobT(em(4, 9, 0.35), ri4(CAIU - em(4, 9, 0.35), 0), -7, 7, nome="a Lia ri")
for i in range(6): moe(em(4, 9, 0.5) + 0.42 * i, -16, 0.2 * (-1) ** i, 1.0 + 0.04 * i)
for i in range(3): poe(pal(4, 10, "joelho") - 0.05 + 0.24 * i, tum(210, 0.1, 0.03, 0.6), -12, nome="a mão no joelho")
poe(CAIU, tum(100, 0.35, 0.08, 0.5), -8, nome="cai sentada", heroi=True); sobT(em(4, 11, 0.1), ri4(em(4, 12, -0.02) - em(4, 11, 0.1), 1), -4.5, 8, nome="ri de ter caído", heroi=True)
# 04m vinte, quarenta, sessenta
for i, w in enumerate(("Vinte", "quarenta", "sessenta")): moedas(pal(4, 12, w) + 0.1, 0.4 + 0.12 * i, -15 + 1.5 * i, -0.2 + 0.2 * i, 1.0 + 0.05 * i)
# 04n–o a risada pega: a avó (sem som), o vizinho (pela parede)
sobT(em(4, 13, -0.15), ri4(2.6, 4), -13, 5, pan=-0.4, nome="ela, no sofá")
for i in range(3): poe(pal(4, 13, "avó") - 0.1 + 0.3 * i, tum(230, 0.1, 0.025, 0.3), -17, nome="a barriga")
for i in range(3): poe(pal(4, 13, "vizinho") + 0.05 + 0.18 * i, tum(95, 0.18, 0.05, 0.4), -16 + i, pan=0.5, nome="a parede treme")
sobT(pal(4, 13, "pega", 3) - 0.1, abafa(bib("2d06d94d24"), 1000)[: int(1.25 * SR)], -10, 5, pan=0.55, nome="o vizinho")
for i in range(5): moe(pal(4, 14, "paga") + 0.05 + 0.2 * i, -13 - 0.6 * i, 0.1, 0.94 + 0.02 * i)
# 04q–s vão embora a televisão, a cadeira, a escada
poe(pal(4, 15, "levaram") - 0.1, estalo(0.07, 900, 7000, 0.01), -14, nome="tira da tomada"); 
for i in range(4): poe(pal(4, 15, "levaram") + 0.12 + 0.3 * i, passo(0.75), -15, pan=0.15 * i, nome="o carregador")
sobT(pal(4, 16, "riu") - 0.1, ri4(0.75, 3), -12, 6, pan=-0.3, nome="ela ri"); poe(pal(4, 16, "cadeira") + 0.05, toc(410, 0.2, 1.4), -13, nome="a cadeira no ombro"); poe(fim(4, 16, -0.2), passo(1.0), -15, nome="o tênis chega, e para")
for i in range(6): poe(em(4, 17, 0.02) + 0.2 * i, toc(620 - 52 * i, 0.14, 1.1), -13, pan=0.3 - 0.1 * i, nome="some um degrau")
sobT(em(4, 17, 0.2), ri4(1.7, 2), -13, 5, pan=0.35, nome="ela, no corrimão")
# 04t–v «Quem começou?» Sem música daqui até o fim
for i in range(2): poe(pal(4, 18, "toda") - 0.06 + 0.05 * i, vento(0.2, 300, 2600, 0.6), -15, pan=-0.3 + 0.6 * i, nome="viram um para o outro")
pano(em(4, 19, -0.14), 0.22, -14, -0.2); pano(em(4, 20, -0.12), 0.22, -14, 0.2)
poe(fim(4, 20, 0.08), borracha(240, 330, 0.35), -17, pan=0.2, nome="a bochecha dela começa")
# 04y ele senta no ar. Nada. Nada. PUM
poe(pal(4, 23, "não") + 0.08, apito(900, 300, 0.42, 1.2), -19, nome="some por baixo da mesa"); pum4(fim(4, 23, 0.42), -4)
# 04z–A levanta, arruma, e o topete obedece
poe(pal(4, 24, "levanta") + 0.05, borracha(200, 330, 0.4), -18, nome="sobe o topete, amassado"); poe(pal(4, 24, "topete") + 0.42, tum(230, 0.1, 0.025, 0.4), -13, nome="a mão no topete"); poe(pal(4, 24, "topete") + 0.55, mola(620, 0.3, 0.35), -13, nome="obedece"); pano(pal(4, 24, "pergunta") + 0.1, 0.35, -17)
# 04B a pergunta: nada embaixo, nada depois. 04C estoura
R4 = pal(4, 26, "ela") - 0.02; poe(R4 - 0.42, borracha(260, 760, 0.4), -13, nome="pega no tranco"); poe(R4, estalo(0.09, 300, 3500, 0.02), -9, nome="estoura", heroi=True); sobT(R4, ri4(fim(4, 26, 0.16) - R4, 0), -4, 8, nome="a Lia ri", heroi=True); poe(R4 + 0.1, tum(150, 0.12, 0.03, 0.7), -11, nome="a mão na mesa"); moedas(R4 + 0.15, 0.75, -12)
# 04D A OLHADA nº 1: silêncio inteiro
