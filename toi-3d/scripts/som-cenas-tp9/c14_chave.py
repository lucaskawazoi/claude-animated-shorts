# CENA 14 (883,1 a 994,4): a sala ri por trás do vidro e uma máquina ronrona o tempo todo, sem ninguém reparar: é ela que vai faltar. Nenhum tique de medidor. Música só na calçada de quarenta anos atrás; a primeira moeda; a piada contada de novo, em sala quieta; o riso dele. A chave gira, e não sobra NADA.
GIRA = pal(14, 36, "desliga") + 0.12; ZERO = fim(14, 36, 0.42)
def maquina(a, b, db=-31):
    """a companhia do ar trabalhando: um ventilador grande e um relé. Quando a chave gira, ela perde o fôlego"""
    d = b - a; t = T(d); q = np.clip((a + t - GIRA) / (ZERO - GIRA), 0, 1); f = 1 - 0.75 * q ** 1.3; p = varre(58 * f); y = (np.sin(2 * p) + 0.6 * np.sin(3 * p) + 0.4 * np.sin(5 * p)) * (0.8 + 0.2 * np.sin(varre(4.2 * f))) + 0.9 * faixa(ruido(d)[: len(t)], 220, 1500) * (0.75 + 0.25 * np.sin(varre(8.4 * f))); y *= (1 - q) ** 0.6; soma(fx, int((a - DE) * SR), (borda(y / (np.percentile(rms50(y), 90) + 1e-9), 1.5, 0.02) * REF * 10 ** (db / 20))[:, None] * np.ones(2)); LOG.append((round(a, 2), "a máquina do ar", db, round(d, 2)))
if DE < ZERO and ATE > em(14, 1, -0.2): maquina(em(14, 1, -0.2), ZERO)
def soma14(t, n=5, db=-14):
    for i in range(n): poe(t + 0.085 * i, toc((1250, 1100, 1350)[i % 3], 0.05, 0.6), db, pan=0.15, nome="a tecla da conta")
# 14a–d todo mundo ri, menos um
sobT(em(14, 1, -0.2), abafa(borda(nivel(fita([("d2dbf3e680", 1.0, 0.6, 3.4), ("d2dbf3e680", 0.95, 0.9, 3.5), ("d2dbf3e680", 1.05, 0.6, 3.4), ("d2dbf3e680", 1.0, 0.9, 3.5)], 0.35)), 0.03, 1.2), 1500), [(em(14, 1), -9), (fim(14, 1), -13), (em(14, "G1", 1.0), -17), (fim(14, "G1", 0.4), -26), (em(14, 3), -34)], 7, nome="a sala ri")
soma14(fim(14, 1, 0.02), 6, -12); soma14(pal(14, 2, "somando") + 0.42, 6, -12); trrr(em(14, 2, -0.35), 8, 0.3, -12, 0.15)
trrr(pal(14, 2, "fita"), 26, 1.7, -14, 0.1); poe(pal(14, 2, "sai") - 0.1, vento(1.2, 300, 3000, 0.5), -15, pan=-0.2, nome="a fita passa por baixo da porta"); soma14(fim(14, 2, 0.15), 4, -13)
poe(pal(14, 3, "Quem") - 0.35, toc(700, 0.08), -13, nome="larga a caneta")
# 14i–l quem começou? Os dois querem
pano(pal(14, 4, "olha") - 0.05, 0.3, -15, -0.2); pano(pal(14, 4, "olha", 2) - 0.05, 0.3, -15, 0.2)
pano(em(14, 5, -0.12), 0.22, -15, -0.2); poe(em(14, 6, -0.1), passo(1.4), -14, pan=0.2, nome="na ponta do pé")
for i, t in enumerate((fim(14, 6, 0.12), fim(14, 6, 0.4), pal(14, 7, "vida"), pal(14, 7, "querem"), fim(14, 7, 0.08), fim(14, 7, 0.3))): poe(t, tum(190 + 25 * (i % 2), 0.12, 0.03, 0.5), -13, pan=0.2 * (-1) ** i, nome="ombro no ombro")
# 14m–p a Lia sobe no balcão
for i, w in enumerate(("sobe", "balcão")): poe(pal(14, 8, w) + 0.1, tum(140, 0.16, 0.04, 0.5), -12, nome="um joelho no balcão")
poe(pal(14, 8, "balcão") + 0.3, esfrega(0.35, 7, (1500, 6500)), -15, nome="o papel amassa"); poe(pal(14, 8, "medidor") + 0.05, toc(980, 0.12, 0.9), -14, nome="a mão no latão")
# 14q–r os chapéus acabam
chap(pal(14, 10, "chapéu") + 0.25, -12); chap(pal(14, 12, "novo") + 0.1, -12)
for i, q in enumerate((0.1, 0.55, 0.95, 1.3)): poe(pal(14, 14, "mão") + q, toc(1650 + 90 * i, 0.12, 1.0), -14 + i, pan=-0.3 + 0.2 * i, nome="um gancho vazio")
poe(fim(14, 14, 0.36), toc(1980, 0.16, 1.2), -11, pan=0.35, nome="o último gancho balança")
# «Fui eu»: só a máquina. 14t–v a calçada de quarenta anos atrás
leito("9a9b065792", em(14, 17, -0.1), fim(14, 18, 0.1), 0.0, -21.5, 0.3, 0.04); poe(pal(14, 17, "mesinha") + 0.15, toc(300, 0.16, 1.2), -14, nome="a mesinha"); poe(pal(14, 17, "vazia") - 0.02, toc(210, 0.14, 0.9), -14, nome="a caixa"); poe(pal(14, 17, "cima") + 0.12, esfrega(0.22, 3, (500, 3200)), -14, nome="abre as abas"); poe(fim(14, 17, 0.1), sopro(0.3), -14, nome="nada dentro")
for i in range(4): poe(pal(14, 18, "Olha", 2) - 0.1 + 0.3 * i, passo(1.0), -17, pan=-0.5 + 0.2 * i, nome="dois passantes")
# 14w a olhada dele: ninguém. 14y a primeira moeda da cidade
PL = pal(14, 21, "Pagaram") - 0.06; poe(PL, acorde([(0, NOTA(24)), (0.07, NOTA(31))], 1.1), -9, nome="o primeiro plim da cidade", heroi=True); moe(PL, -12); poe(fim(14, 21, 0.1), toc(2400, 0.05, 0.4), -16, nome="a moeda assenta")
# 14z–ab a fila, o medidor, o monte, o chapéu
leito("9a9b065792", em(14, 22, 0.4), pal(14, 22, "contar") + 0.05, 36.0, -23.5, 0.8, 0.25)
for i in range(4): poe(em(14, 22, 0.05) + 0.36 * i, passo(1.0), -16, nome="ele chega para explicar")
for i in range(6): poe(pal(14, 22, "fila") + 0.3 + 0.1 * i, passo(0.9 + 0.08 * (i % 3)), -17, pan=-0.5 + 0.2 * i, nome="a fila anda")
poe(pal(14, 22, "medidor") + 0.42, clique(), -12, nome="prende o primeiro medidor"); moedas(pal(14, 22, "Aí") - 0.05, 1.0, -15); poe(fim(14, 22, 0.06), toc(260, 0.14, 0.9), -11, nome="o primeiro chapéu")
# 14ac–ai a piada, contada de novo: sala quieta. Em volta: o ar
poe(fim(14, 29, 0.2), faixa(ruido(0.95), 260, 2600) * np.hanning(int(0.95 * SR)), -19, nome="o ar, em volta")
# 14aj–am a Lia entende
poe(pal(14, 30, "tremer") + 0.1, borracha(260, 430, 0.4), -14, nome="a boca treme"); poe(fim(14, 30, 0.06), borracha(430, 700, 0.42), -11, nome="não cabe")
L14 = fim(14, 31, 0.03); poe(L14, estalo(0.09, 300, 3500, 0.02), -9, nome="explode", heroi=True); sobT(L14, ri4(pal(14, 33, "aranha") - L14, 0), [(L14, -3.5), (fim(14, 32), -6), (em(14, 33), -9), (pal(14, 33, "teia"), -24)], 8, pan=-0.15, nome="a Lia ri", heroi=True)
for i in range(2): poe(L14 + 0.3 + 0.24 * i, tum(150, 0.12, 0.03, 0.7), -11, nome="a mão no tampo")
sobT(pal(14, 32, "piada"), ri_ele(em(14, 33) - pal(14, 32, "piada") + 0.4, 0), [(em(14, 32), -8), (fim(14, 32), -6), (em(14, 33), -10), (em(14, 33, 0.5), -22)], 7, pan=0.25, nome="o irmão pega")
# 14an a teia arrebenta
for i, w in enumerate(("peito", "teia")): poe(pal(14, 33, w) + 0.1, tum(110, 0.2, 0.05, 0.3), -14 + 2 * i, nome="o peito sacode")
X = pal(14, 33, "arrebenta"); poe(X - 0.42, borracha(420, 1100, 0.44), -12, nome="a teia estica"); poe(X + 0.02, toc(620, 0.1, 0.6) + 0.5 * estalo(0.1, 900, 6000, 0.008)[: int(0.1 * SR)], -8, nome="ploc", heroi=True)
for i in range(4): poe(fim(14, 33, -0.05) + 0.11 * i, toc(2300 - 160 * i, 0.03, 0.3), -17, nome="a aranha vai embora")
# 14ao–ap quarenta anos de uma vez, e a sala volta a rir com ele
E14 = pal(14, 34, "ri") + 0.02; COB = lambda d: _roda([("21f53128fc", 0.98, 0.18, 1.1), ("43cae1f093", 1.08, 0.2, 1.5), ("21f53128fc", 0.95, 1.95, 2.5), ("43cae1f093", 1.04, 0.2, 1.7)], d, 0, 0.8)
sobT(E14, COB(em(14, 36, -0.1) - E14), [(E14, -3), (em(14, 35), -4), (fim(14, 35), -7), (em(14, 36), -14)], 9, pan=0.05, nome="o cobrador ri", heroi=True)
sobT(em(14, 35, -0.4), nivel(fita([("d2dbf3e680", 1.0, 0.6, 3.4), ("d2dbf3e680", 0.95, 0.9, 3.5), ("d2dbf3e680", 1.05, 0.6, 3.4)], 0.35))[: int((GIRA + 0.3 - em(14, 35, -0.4)) * SR)] * 1.0, [(em(14, 35, -0.4), -22), (fim(14, 35), -10), (em(14, 36), -13), (GIRA, -15), (GIRA + 0.3, -40)], 7, nome="a sala ri com ele")
# 14aq–as a chave. O ponteiro desce, três tiques cada vez mais longe, e mais nada: nem ar
poe(pal(14, 36, "chave") + 0.05, acorde([(0, 2093), (0.12, 2637)], 0.8), -14, nome="a chave"); poe(em(14, 36, 0) + (GIRA - em(14, 36)) - 0.32, clique(), -9, nome="gira", heroi=True)
for i, q in enumerate((0.18, 0.5, 0.98)): poe(GIRA + q * (ZERO - GIRA), toc(2300, 0.05, 0.5) + 0.5 * estalo(0.05, 3000, 9000, 0.004)[: int(0.05 * SR)], -12 - 1.5 * i, nome="o último tique")
# daqui até a primeira palavra do Breno: zero
