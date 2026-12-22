# Efeitos e trilha da cena 22 (736,19–771,92). Instantes = corte do plano + o MESMO nome de cena22.tsx / cena22b.tsx.
# Casa brigada: sem música até o bolso (22.8). O clique (22.6) não tem nada depois. 22.11 é silêncio de verdade.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def ohh(d=1.2, f0=190, f1=250, f2=200, n=9):
    """rua inteira fazendo «ohhh»: vozes desafinadas com a boca em O"""
    t = T(d); u = t / d; y = np.zeros(len(t))
    for i in range(n):
        f = (f0 + (f1 - f0) * np.sin(np.pi * np.clip(u * 1.1, 0, 1)) + (f2 - f0) * u) * (1 + 0.035 * np.sin(i * 2.1)) * (2 if i % 3 == 0 else 1); p = varre(f * (1 + 0.006 * np.sin(2 * np.pi * (4.5 + 0.3 * i) * t + i))); y += sum(np.sin(k * p) / k ** 1.3 for k in range(1, 7)) * np.clip((u - 0.03 * i) * 9, 0, 1)
    return borda(faixa(y, 260, 950) * np.hanning(len(t)) ** 0.5 + 0.05 * faixa(ruido(d)[: len(t)], 500, 1800), 0.05, 0.2)
def cereal(n=14, d=0.6, f=2600):
    """anéis secos caindo num bolso"""
    y = np.zeros(int((d + 0.1) * SR)); r = np.random.default_rng(22)
    for i in range(n): c = toc(f * (0.7 + 0.7 * r.random()), 0.03, 0.4) * (0.4 + 0.6 * r.random()); a = int(d * (i + 0.6 * r.random()) / n * SR); y[a : a + len(c)] += c[: len(y) - a]
    return y
abafa = lambda y, f=900: faixa(np.asarray(y, float), 90, f)
def palmas(d, f=1300, de=0.3):
    """palmas da rua por trás do vidro, emendadas até `d` segundos"""
    b = abafa(bib("ef7be773ff"), f)[int(de * SR) :]; b = b[: int(2.4 * SR)]; k = int(0.25 * SR); y = np.zeros(int(d * SR) + len(b)); a = 0; e = np.ones(len(b)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k)
    while a < d * SR: y[a : a + len(b)] += b * e; a += len(b) - k
    return y[: int(d * SR)]

# ---------------- 22.1 ele já estava acordado
p = em(736.19)
for k in range(4): p(1.05 + 0.5 * k, tiq(k), -19, nome="tique")
p(2.93, bib("9cc02403ce")[int(0.12 * SR) :], -5, corta=0.21, some=0.02, nome="toca"); p(3.13, clique(), -8, nome="um dedo"); p(3.36, bib("9cc02403ce")[int(0.12 * SR) :], -17, corta=0.15, some=0.05, tom=1.25, nome="trim estranhando")
# ---------------- 22.2 a chave, devagar
p = em(739.86)
for a, n in ((0.18, 4), (0.66, 4), (1.14, 4)): p(a, catraca(n, 0.32, 1900), -8, nome="crrrc")
p(0.6, acorde([(0.0, NOTA(0)), (0.16, NOTA(7)), (0.34, NOTA(14))], 1.5), -19, nome="a luz sobe")
# ---------------- 22.3 a rua bate palma
p = em(741.77)
for k, a in enumerate((0.5, 0.66, 0.79)): p(a, borda(faixa(ruido(0.05), 700, 4200) * np.exp(-T(0.05) / 0.012), 0.001, 0.02), -12 + k, pan=0.2, nome="o primeiro bate palma")
p(0.86, palmas(1.0, 3200), -9, some=0.1, nome="a rua inteira")
em(743.5)(0.0, palmas(8.5, 1000), -17, some=0.03, nome="palmas atrás do vidro")
em(743.5)(0.24, xilo(NOTA(12), 0.2), -17, nome="quase um sorriso"); em(743.5)(0.64, xilo(NOTA(5), 0.3), -18, nome="desce")
# ---------------- 22.4 a maior e a menor
p = em(744.52)
for k, a in enumerate((0.36, 0.62, 0.86, 1.1)): p(a, toc(1500 + 260 * k, 0.05, 0.6), -13, nome="passa um boneco")
p(0.3, apito(150, 620, 0.9, 0.8), -15, nome="cresce"); p(1.2, tum(52, 0.6, 0.14, 0.4), -10, nome="bate no teto"); p(1.16, ohh(1.3), -13, pan=0.35, nome="ohhh da rua"); p(1.7, apito(600, 240, 0.5, 0.6), -18, nome="solta")
p = em(746.74); p(0.04, apito(1500, 420, 0.36, 0.8), -14, nome="encolhe"); p(0.44, sininho(2960, 0.22), -15, pan=0.3, nome="ponto no rodapé"); p(0.8, tum(80, 0.18, 0.05, 0.3), -18, nome="lembrou da vela")
# ---------------- 22.5 o risco sem boneco
p = em(748.03)
for k, a in enumerate((0.17, 0.6, 0.76)): p(a, toc(1300 + 200 * k, 0.05, 0.6), -14, nome="passa")
p(0.8, catraca(5, 0.32, 1700), -12, nome="crrrc devagar"); p(1.14, toc(640, 0.14, 1.6), -8, nome="para"); p(1.6, toc(3300, 0.04, 0.4), -10, nome="grão no vidro"); p(1.72, toc(3700, 0.03, 0.4), -17, nome="quica")
p = em(750.22); p(0.1, esfrega(0.3, 4, (900, 4200)), -16, nome="lápis de longe"); p(1.02, sininho(1568, 0.7), -15, nome="a luz passa na linha"); p(1.2, sininho(2093, 0.7), -18, nome="brilho")
# ---------------- 22.6 clique
p = em(752.02); p(0.1, clique(), 0, nome="CLIQUE", heroi=True); p(0.1, tum(70, 0.3, 0.07, 0.6), -5, nome="CLIQUE grave")
# ---------------- 22.7 a cortina
p = em(752.72); p(0.0, bib("74fd2a370f"), -5, de=0.2, corta=0.34, some=0.06, nome="argolas"); p(0.3, tum(110, 0.18, 0.04, 0.5), -11, nome="encosta as costas"); p(0.5, sopro(0.32), -13, nome="alívio")
p = em(753.42); p(-0.1, ohh(0.8, 230, 210, 150, 7), -14, pan=0.2, nome="ah…"); p(0.3, sopro(0.14), -10, nome="fecha o guarda-chuva"); p(0.44, toc(760, 0.07, 0.8), -11, nome="trava")
# ---------------- 22.8 o bolso
p = em(754.07)
for k in range(2): p(0.1 + 0.5 * k, tiq(k) + 0.4 * toc(900, 0.025, 0.4)[: int(0.025 * SR)], -9, nome="tique claro")
p(0.62, esfrega(0.24, 5, (500, 3000)), -13, nome="pano"); p(0.88, tum(130, 0.16, 0.04, 0.6), -9, nome="cai no bolso"); p(1.16, tum(150, 0.1, 0.03, 0.5), -16, nome="mão por cima")
for k in range(3): p(1.1 + 0.5 * k, abafa(toc(520 if k % 2 else 460, 0.1, 1.6), 700), -10, nome="tique na barriga")
# ---------------- 22.9 cento e doze
p = em(756.5)
p(0.58, toc(330, 0.1, 1.4), -12, nome="calcanhar no chão"); p(0.64, toc(300, 0.1, 1.4), -15, nome="o outro")
for k in range(5): p(0.04 + 0.2 * k, 0.8 * passo(0.9) + 0.4 * toc(300, 0.1, 1.2)[: len(passo(0.9))], -19 + 0.6 * k, pan=0.35, nome="desce a escada")
for k in range(3): p(1.1 + 0.2 * k, passo(1.1), -16 + k, pan=0.4, nome="ele chega")
p(1.42, esfrega(0.5, 5, (1200, 5200)), -9, nome="risca")
# ---------------- 22.10 ela mede
p = em(759.63)
for k, a in enumerate((0.06, 0.24, 0.4)): p(a, passo(1.15), -13, pan=0.2 - 0.1 * k, nome="passo")
p(0.47, tum(120, 0.16, 0.04, 0.6), -10, nome="costas na tábua"); p(0.7, borracha(300, 430, 0.22), -16, nome="vontade de esticar"); p(1.0, sopro(0.26), -15, nome="desiste"); p(1.0, esfrega(0.2, 12, (300, 2400)), -11, pan=-0.3, nome="banquinho"); p(1.22, toc(420, 0.09, 1.2), -11, pan=-0.3, nome="sobe"); p(1.4, toc(380, 0.09, 1.2), -13, pan=-0.3, nome="sobe 2")
p = em(761.56); p(0.2, 0.8 * esfrega(1.12, 4, (260, 2300)) + 0.7 * faixa(ruido(1.12), 110, 420)[: len(T(1.12))] * np.hanning(len(T(1.12))) ** 0.4, -5, nome="o lápis no sulco"); p(1.32, toc(520, 0.1, 1.5), -11, nome="fim da linha"); p(0.27, mola(330, 0.34), -13, pan=-0.2, nome="o topete volta")
# ---------------- 22.11 nada
p = em(763.38); p(0.06, esfrega(0.28, 3, (700, 2600)), -21, nome="dedo na linha"); p(1.02, toc(360, 0.1, 1.3), -14, pan=-0.3, nome="desce")
# ---------------- 22.12 conversa de bolsos
p = em(764.61); p(0.1, cereal(16, 0.62), -8, pan=-0.2, nome="cereal no bolso"); p(1.21, apito(1500, 800, 0.2), -16, nome="um cai"); p(1.42, borda(faixa(ruido(0.05), 500, 2600) * np.exp(-T(0.05) / 0.014), 0.001, 0.02), -10, nome="cata"); p(1.76, toc(2300, 0.04, 0.5), -10, pan=-0.2, nome="devolve"); p(2.08, sininho(2637, 0.9), -4, pan=0.2, nome="tlim no relógio"); p(2.09, sininho(3520, 0.5), -13, pan=0.2, nome="tlim 2")
# ---------------- 22.13 come, que cresce
p = em(767.01); p(0.0, esfrega(0.24, 3, (400, 2600)), -10, pan=0.2, nome="tigela desliza"); p(0.24, toc(980, 0.12, 1.0), -9, nome="para na frente dele"); p(0.45, toc(3000, 0.03, 0.4), -13, pan=-0.2, nome="pinça o torrão"); p(0.82, xilo(NOTA(19), 0.2), -14, pan=0.2, nome="prova"); p(0.96, sininho(1760, 0.18), -12, nome="colher na tigela"); p(1.14, sininho(1480, 0.14), -15, nome="colher"); p(1.3, cereal(6, 0.2, 1800), -14, nome="mastiga")
# ---------------- 22.14 uma vela nova
p = em(768.47)
for k in range(6): p(0.14 + 0.26 * k, borda(faixa(ruido(0.05), 2200, 8000) * np.hanning(int(0.05 * SR)), 0.002, 0.01), -18, pan=0.4, nome="guardanapo")
p(0.9, tum(105, 0.2, 0.05, 0.3), -11, nome="bolo na caixa"); p(1.04, sopro(0.24), -17, pan=-0.2, nome="a tampa vem"); p(1.33, tum(150, 0.12, 0.03, 0.5), -11, nome="tampa encaixa"); p(1.36, toc(560, 0.07, 1.0), -14, nome="papelão")
p = em(770.3); p(0.52, xilo(NOTA(12), 0.2), -15, nome="está reta"); p(0.86, sininho(1318, 0.5), -12, nome="a vela é sua"); p(1.0, clique(), -11, pan=0.4, nome="trinco"); p(1.02, borracha(150, 210, 0.3), -17, pan=0.4, nome="porta"); p(1.04, bib("9ce4f86b38"), -13, corta=0.62, some=0.3, pan=0.3, nome="passarinhos entram")
B(771.0, "9ce4f86b38", -24, corta=1.2, some=0.5)
# ---------------- trilha: violão macio, do bolso em diante; cala no sulco e no silêncio dela
trilha("e91ac3544e", 755.0, 761.7, 0.0, M + 1, 0.6, 0.5)
trilha("e91ac3544e", 764.7, 771.92, 12.0, M + 1.5, 0.4, 0.4)
