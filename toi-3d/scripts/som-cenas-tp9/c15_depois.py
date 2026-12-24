# CENA 15 (994,4 a 1040,9): sem tique nenhum. Violão para o casaco; batucada na corrida, que para no tropeço, espera a pergunta, e volta aberta na chegada; tudo some para a Duda, na mesma caixinha de música do balão; e oito velas.
def bolha(t, db=-15, pan=0.0, f=1.0): poe(t, apito(900 * f, 2100 * f, 0.05, 0.8), db, pan=pan, nome="bolha de sabão")
# 15a–b a sala sai rindo; bolha
sobT(em(15, "H1", 0.35), abafa(fita([("6115e03863", 1.0, 0.1, 1.9), ("d2dbf3e680", 1.0, 0.8, 3.4), ("d2dbf3e680", 1.05, 0.8, 3.4)], 0.3), 3200), [(em(15, "H1"), -16), (fim(15, "H1"), -10), (fim(15, "H2"), -20)], 6, pan=0.3, nome="saem tropeçando de rir")
for i, q in enumerate((0.1, 0.32, 0.6)): bolha(fim(15, "H1", q), -14, -0.3 + 0.3 * i, 1 + 0.1 * i)
bolha(fim(15, "H2", 0.08), -7, 0.0, 1.15); sobT(fim(15, "H2", 0.2), ri4(em(15, 1, -0.05) - fim(15, "H2", 0.2), 0), -5, 7, pan=0.35, nome="a Lia dobra", heroi=True)
# 15c–f o carrinho, correndo; e o casaco
leito("53d28095b6", em(15, 1, -0.15), fim(15, 3, 0.35), 0.0, -21.5, 0.1, 0.35); sobT(em(15, 1, -0.2), rola(2.4)[::-1] + 0.3 * rola(2.4), -13, 5, nome="o carrinho desce")
for i in range(15): poe(em(15, 1, -0.1) + 0.19 * i, passo(0.8 + 0.15 * (i % 2)), -16, pan=-0.4 + 0.05 * i, nome="o cobrador CORRE")
for i in range(5): poe(em(15, 1, 0.0) + 0.55 * i, apito(1350, 1650, 0.1, 0.8), -18, pan=-0.3 + 0.12 * i, nome="a rodinha")
poe(pal(15, 1, "carrinho") + 0.4, tum(100, 0.25, 0.06, 0.6), -11, nome="freia na porta"); pano(pal(15, 2, "casaco") + 0.05, 0.5, -13); poe(fim(15, 2, 0.2), respira(0.5, 1.8), -12, nome="a mãe"); 
sobT(em(15, 3, 0.1), faixa(ruido(1.9), 4200, 7600) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 21 * T(1.9)))), -24, 3, pan=0.5, nome="cigarra"); poe(pal(15, 3, "graus") + 0.38, tum(320, 0.09, 0.025, 0.3), -13, pan=0.3, nome="o picolé pinga"); pano(pal(15, 3, "veste"), 0.4, -15)
for i in range(3): poe(pal(15, 3, "dia") + 0.32 * i, vento(0.26, 200, 1500), -16, nome="abana com a tampa do bolo")
# 15g–i corre, e atrás dele a cidade
C15 = em(15, 4, -0.1); TROP = pal(15, 5, "tropeça") - 0.02; leito("4ec802dce8", C15, TROP + 0.02, 0.0, [(C15, -21), (fim(15, 4), -20), (TROP, -20)], 0.01, 0.02)
for i in range(int((TROP - C15) / 0.25)): poe(C15 + 0.25 * i, passo(0.95 + 0.1 * (i % 2)), -13, nome="ele corre"); poe(C15 + 0.12 + 0.25 * i, passo(0.7 + 0.12 * (i % 3)), -17, pan=0.4 * (-1) ** i, nome="a cidade corre")
sobT(C15 + 1.0, bib("d9114b61ea")[: int((TROP - C15 - 1.0) * SR)], [(C15 + 1, -22), (TROP, -12)], 6, nome="a cidade vem")
poe(TROP, borracha(300, 640, 0.14), -10, nome="o pé engancha"); poe(TROP + 0.12, apito(1100, 480, 0.36, 1.1), -13, nome="plana, muito sério"); poe(TROP + 0.52, tum(90, 0.35, 0.09, 0.5), -8, nome="aterrissa", heroi=True); poe(TROP + 0.55, esfrega(0.4, 3, (700, 4200)), -12, nome="escorrega")
for i in range(6): poe(TROP + 0.6 + 0.045 * i, esfrega(0.12, 8, (900, 5200)), -16, pan=-0.6 + 0.24 * i, nome="trinta sapatos freiam")
# «Qual é a graça?»: a cidade calada. «E não aguenta»
ABRE = fim(15, 6, 0.04); poe(pal(15, 6, "não") - 0.02, abafa(ele(0, 0.8), 640), -12, nome="preso"); poe(ABRE, ele(1, 0.74), -4, nome="RÁ", heroi=True); sobT(ABRE + 0.2, ri_ele(fim(15, 7, 0.38) - ABRE - 0.2, 1), [(ABRE, -5), (em(15, 7), -7), (fim(15, 7), -8)], 7, nome="ele ri, correndo", heroi=True)
sobT(ABRE + 0.12, borda(nivel(fita([("d2dbf3e680", 1.0, 0.6, 3.3), ("d2dbf3e680", 1.06, 0.8, 3.4)], 0.3))[: int((fim(15, 7, 0.38) - ABRE - 0.12) * SR)], 0.01, 0.04), [(ABRE, -8), (em(15, 7), -11), (fim(15, 7), -11)], 7, pan=-0.3, nome="a cidade desaba junto")
FEST = fim(15, 7, 0.4); leito("4ec802dce8", ABRE + 0.02, FEST, 16.0, [(ABRE, -13), (em(15, 7, -0.45), -13), (em(15, 7, -0.15), -20), (fim(15, 7, -0.05) - 0.4, -19.5), (fim(15, 7, -0.05), -19), (fim(15, 7, 0.2), -9), (FEST, -9)], 0.01, 0.03, 0.4)
F15 = pal(15, 7, "chega") + 0.1; sobT(F15, bib("545f8f5e9f")[int(0.3 * SR) : int((0.3 + FEST - F15) * SR)], [(F15, -8), (fim(15, 7), -10), (FEST, -6)], 7, nome="a ponte inteira"); poe(F15 + 0.02, vento(0.35, 400, 5200, 0.3), -11, nome="a fita")
# 15n o barulho some. A Duda, de mãos vazias
leito("1bc8c73c4a", em(15, "I2", -0.1), fim(15, "I5", 0.1), 24.0, -22.5, 0.5, 0.5); moe(fim(15, "I2", 0.18), -13); poe(fim(15, "I4", -0.55) - 0.9, tum(230, 0.12, 0.03, 0.25), -17, nome="fecha a mão dele")
D15 = fim(15, "I4", 0.03); sobT(D15, borda(bib("059b758c69")[int(1.25 * SR) : int(2.3 * SR)], 0.01, 0.25), -5, 7, tom=0.87, pan=0.1, nome="o riso que ela pagou", heroi=True)
poe(pal(15, "I5", "zero") + 0.42, estalo(0.09, 300, 3500, 0.02) + 0.6 * toc(300, 0.09), -9, nome="o caderno fecha")
# 15t as oito velas
V15 = fim(15, "I5", 0.42); poe(V15 - 0.3, sopro(0.28), -16, nome="as bochechas de todo mundo"); poe(V15, sopro(0.6), -5, nome="fuuu", heroi=True); poe(V15 + 0.42, bib("cefcc30a87"), -8, corta=0.95, some=0.3, nome="viva", heroi=True)
