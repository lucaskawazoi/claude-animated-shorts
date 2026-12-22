# Efeitos e trilha da cena 16 (547,16–580,62). Instantes = corte do plano + o MESMO nome de cena16.tsx.
# Noite: a canção de ninar da Lia (c27f926899) cala na pergunta (16.7) e no abraço (16.11). O giz e a unha no vidro são os sons da cena.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def respira(d=1.3, f=1.0): return borda(faixa(ruido(d), 90 * f, 620 * f) * np.hanning(int(d * SR)) ** 1.2, 0.05, 0.1)


B(547.16, "c31f8ca68e", -23, corta=3.95, some=0.3); B(551.06, "27c0154c31", -29, corta=14.4, some=0.4); B(565.5, "c31f8ca68e", -27, corta=2.5, some=0.4); B(568.0, "27c0154c31", -30, corta=7.2, some=0.3, de=6.0); B(575.2, "c31f8ca68e", -26, corta=1.6, some=0.4, de=8.0); B(576.8, "27c0154c31", -27, corta=3.9, some=0.5, de=12.0)
# ---------------- 16.1 deita na rua
p = em(547.16); p(0.0, junta(esfrega(0.85, 3, (260, 2200)), 0.5 * bib("2584d99476")[: int(0.9 * SR)]), -12, nome="a avó puxa a manta de cem cobertores"); [p(0.06 + 0.13 * k, passo(1.5), -21, nome="a avó corre") for k in range(6)]; p(0.95, borracha(70, 110, 0.36), -17, nome="o braço"); p(1.5, clique(), -6, nome="tlec, apaga o poste"); p(1.7, respira(1.2), -14, nome="respiração dele")
p = em(549.3); p(0.72, junta(pesado(0.9), 0.4 * respira(0.7)), -13, nome="o queixo na calçada"); p(0.86, xilo(NOTA(7), 0.4), -17, nome="a luz no olho"); [p(0.1 + 0.16 * k, toc(300, 0.06), -20, pan=-0.4, nome="o cachorro chega") for k in range(5)]; p(1.1, tum(100, 0.2, 0.05), -18, pan=-0.2, nome="deita"); p(1.2, respira(0.5, 1.6), -20, nome="suspira")
# ---------------- 16.2 e 16.3 o risco
p = em(551.06); p(0.44, toc(300, 0.08), -17, nome="calcanhar no chão"); p(1.0, toc(1700, 0.04, 0.5), -19, nome="pega o lápis"); p(2.42, esfrega(0.34, 2, (2400, 7600)), -9, nome="o lápis, sozinho")
p = em(554.74); p(0.44, toc(1500, 0.06, 0.7), -15, nome="pendura"); [p(0.62 + 0.34 * k, toc(1300, 0.04, 0.5), -20 - 2 * k, nome="balança") for k in range(3)]; p(0.98, clique(), -8, nome="apaga a luz do batente"); [p(1.2 + 0.2 * k, passo(1.7), -20, pan=0.4 - 0.18 * k, nome="passa") for k in range(5)]
# ---------------- 16.4 e 16.5 o sábado
p = em(556.91); [p(a, passo(1.7), -20, nome="chega") for a in (0.1, 0.28)]; p(0.62, toc(1500, 0.04, 0.4), -18, nome="ponta do pé")
for k in range(3): em(558.3)(0.483 * k, esfrega(0.46, 2.2, (650, 3600)), -12 + k, pan=0.15 * (-1) ** k, nome="giz de cera em volta do sábado")
for k in range(8): em(560.2)(0.21 * k, esfrega(0.13, 1, (900, 4200)), -13, nome="uma velinha"); em(560.2)(0.21 * k + 0.12, xilo(NOTA((0, 2, 4, 5, 7, 9, 11, 12)[k]), 0.16), -18, nome="conta as velinhas")
p = em(562.12); p(0.0, esfrega(0.26, 1.4, (900, 4200)), -13, nome="o reloginho"); p(0.34, toc(2200, 0.05, 0.6), -14, nome="às quatro")
p = em(562.62); p(0.24, bib("1b58edaa6c"), -13, corta=0.3, nome="crec, a bochecha na janela"); p(0.3, xilo(NOTA(16), 0.4), -15, nome="ele já está na festa")
# ---------------- 16.6 e 16.7 do lugar dele
p = em(563.25); p(0.04, toc(420, 0.1, 1.1), -16, nome="banquinho"); p(0.34, junta(toc(360, 0.1), 0.6 * bib("dede91b9bf")[: int(0.3 * SR)]), -13, nome="papel no vidro"); p(1.02, esfrega(0.22, 3, (1500, 6000)), -18, nome="afasta um palmo"); p(1.26, sininho(1568, 0.5), -18, nome="em foco"); [p(1.74 + 0.2 * k, borracha(900, 1350, 0.1), -17, nome="limpa o vidro") for k in range(2)]
p = em(565.57); p(0.3, toc(1500, 0.04, 0.4), -21, nome="ponta do pé"); p(1.95, sopro(0.26), -21, nome="espera")
# ---------------- 16.8 a 16.10 o teatrinho no vidro
p = em(567.89); p(0.08, junta(respira(0.8, 1.4), 0.8 * sopro(0.8)), -10, nome="ele bafeja"); p(0.98, esfrega(0.42, 1.6, (1700, 6200)), -16, nome="a unha no vidro")
p = em(569.3); p(0.0, esfrega(0.46, 1.6, (1700, 6200)), -16, nome="a unha no vidro"); p(0.56, toc(2300, 0.05, 0.6), -14, nome="tic"); p(0.72, toc(1900, 0.05, 0.6), -14, nome="tac"); p(0.88, xilo(NOTA(12), 0.2), -14, nome="o homenzinho"); p(1.14, toc(500, 0.05), -20, nome="um")
p = em(570.69); p(0.0, esfrega(0.54, 1.8, (1700, 6200)), -16, nome="a unha no vidro"); p(0.66, ronco(0.5), -19, tom=1.7, nome="ronquinho"); p(1.08, apito(900, 1300, 0.2), -21, nome="assobio"); p(0.98, toc(500, 0.05), -21, nome="dois")
p = em(572.07); p(0.18, bib("c7fc403710"), -8, corta=0.3, nome="a bolha estoura"); p(0.24, borracha(320, 620, 0.14), -14, nome="acorda"); p(0.42, esfrega(0.48, 1.8, (1700, 6200)), -17, nome="desenha a menina"); p(1.22, junta(borracha(220, 700, 0.2), 0.6 * balao(0.1)), -9, nome="pop, do tamanho dela"); p(1.34, xilo(NOTA(12), 0.4), -13, nome="os dois iguais"); p(1.42, xilo(NOTA(16), 0.5), -13, nome="os dois iguais"); p(1.56, toc(500, 0.05), -21, nome="três")
p = em(574.17); [p(0.04 + 0.12 * k, esfrega(0.1, 3, (1300, 5000)), -16, nome="o dedo dela no vidro") for k in range(4)]; p(0.58, junta(toc(2200, 0.05, 0.6), 0.7 * sininho(1568, 0.7)), -11, nome="festa às quatro"); [p(0.7 + 0.08 * k, xilo(NOTA(12 + 2 * k), 0.12), -18, nome="a pupila dança") for k in range(4)]
# ---------------- 16.11 o abraço
p = em(575.23); p(0.0, bib("7fc0f6f460"), -26, corta=1.0, some=0.4, nome="a menor voz de um gigante"); p(0.34, tum(70, 0.25, 0.06), -17, nome="o dedo no peitoril"); p(0.62, esfrega(0.18, 2, (300, 1500)), -17, nome="abraça"); p(0.92, xilo(NOTA(12), 1.0), -18, nome="fecham os olhos")
# ---------------- 16.12 seca enquanto a gente olha
p = em(576.73); [p(0.87 + 0.17 * k, esfrega(0.14, 1.4, (800, 4000)), -14, nome="giz") for k in range(9)]; p(2.36, junta(xilo(NOTA(12), 0.9), xilo(NOTA(12), 0.9)), -14, nome="do mesmo tamanho")
p = em(579.34); p(0.1, respira(0.9), -15, nome="ele dorme"); p(0.6, bib("d7a7a50ab1"), -25, corta=0.6, tom=0.7, nome="encolhe"); p(0.74, sopro(0.6), -15, nome="a manta murcha")
trilha("c27f926899", 551.2, 565.4, 0.5, M + 0.5, 0.8, 0.5)
trilha("c27f926899", 568.6, 575.15, 22.0, M + 1.5, 0.6, 0.3)
trilha("c27f926899", 577.0, 580.6, 44.0, M + 1, 0.8, 0.6)
