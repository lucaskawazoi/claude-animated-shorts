# Efeitos e trilha da cena 29 (968,92–980,83). Instantes = corte do plano + o MESMO nome de cena29.tsx.
# Rima com a cena 6: a mesma canção de ninar (c27f926899), a mesma dobradiça; o tique do relógio agora é dela.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)


B(968.92, "27c0154c31", -27, corta=9.9, some=0.6)  # casa à noite (6.1)
B(970.1, "9a42b5e4ea", -19, corta=0.34, some=0.08); B(970.62, "9a42b5e4ea", -19, corta=0.24, some=0.06); em(968.92)(1.98, mola(520, 0.2), -17, pan=-0.3, nome="o grilo pula"); B(979.9, "9a42b5e4ea", -21, corta=0.34, some=0.08)  # o grilo
for k in range(16): em(968.92)(0.12 + 0.5 * k, tiq(k), -20 if k > 6 else -16, nome="tique dela")
# ---------------- 29.1 a mão ajeita a casca
p = em(968.92); p(2.28, toc(2600, 0.04, 0.5), -12, nome="pega a casca"); p(2.3, esfrega(0.24, 3, (900, 4200)), -17, nome="arrasta"); p(2.58, toc(1500, 0.05, 0.8), -13, nome="solta")
for k in range(4): p(2.72 + 0.23 * k, toc(1700 - 60 * k, 0.04, 0.6), -17 - 2 * k, nome="balança")
p(2.9, sopro(0.16), -19, nome="estica a pétala")
# ---------------- 29.2 quem escolhe
p = em(972.56)
for k, (a, n) in enumerate(((0.12, 0), (0.3, 2), (0.46, 4), (0.62, 7), (0.78, 9), (1.12, 7), (1.24, 4), (1.36, 2))): p(a, xilo(NOTA(n + 12), 0.14), -15, pan=-0.3 + 0.08 * k, nome="o olho passa")
p(1.5, esfrega(0.14, 2, (300, 1800)), -13, nome="a colcha desce"); p(1.56, sininho(1568, 0.8), -9, nome="achou")
for k in range(5): p(0.72 + 0.13 * k, esfrega(0.08, 3, (300, 1500)), -20, nome="os dedos do pé")
# ---------------- 29.3 o palmo de sempre
p = em(974.67); p(0.02, bib("677d519cb0"), -12, corta=0.6, some=0.08, pan=0.4, nome="a porta vem fechando (6.3)"); p(0.62, toc(420, 0.08, 1.0), -14, pan=0.4, nome="para no palmo"); p(0.72, sopro(0.18), -19, pan=0.5, nome="aceno")
em(975.72)(0.1, xilo(NOTA(7), 0.3), -17, nome="a faixa chega na mão")
# ---------------- 29.4 pode fechar
p = em(976.41); p(0.42, borda(faixa(ruido(0.05), 500, 3000) * np.exp(-T(0.05) / 0.014), 0.001, 0.02), -13, nome="a porta de mãos fecha")
p = em(977.16); p(0.22, xilo(NOTA(12), 0.4), -13, nome="entendeu"); p(0.36, xilo(NOTA(16), 0.5), -14, nome="orgulho")
# ---------------- 29.5 o fio verde
p = em(977.69); p(0.0, bib("677d519cb0"), -11, corta=0.72, some=0.05, pan=0.3, nome="a porta fecha de vez"); p(0.72, clique(), -8, pan=0.3, nome="trinco")
p = em(978.74); p(0.32, acorde([(0.0, NOTA(12)), (0.1, NOTA(19)), (0.22, NOTA(24))], 1.5), -12, nome="o fio verde"); p(0.66, sininho(2093, 0.8), -17, pan=0.2, nome="anda até o tênis"); p(1.24, sopro(0.26), -17, nome="cobertor"); p(1.5, catraca(2, 0.16, 1900), -14, pan=-0.3, nome="tic de chave lá dentro")
trilha("c27f926899", 969.0, 976.3, 0.5, M + 1.5, 0.6, 0.2)
trilha("c27f926899", 979.0, 980.83, 22.0, M + 2, 0.4, 0.4)
