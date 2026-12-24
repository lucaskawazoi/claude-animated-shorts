# Cena 19 (1075,42–1126,76 s): quatro mãos na mesma tampa. O filme inteiro cala para um clic.
CRU[0] = 2
cama(AG, 1075.4, 1084.6, -25, 90, 3600, ent=0.05, sai=0.3); B(1076.0, "daaedb3d2b", -24, corta=5.0, some=1.0)
poe(1077.3, apito(NOTA(0), NOTA(-9), 0.6, vib=0.02), -18, nome="tudo apagado"); poe(1078.9, tum(60, 0.6, 0.2, 0.2), -13, nome="ninguém")
range_(1081.1, 1.6, -9, "677d519cb0", 0.72, 0.1); poe(1081.1, borracha(100, 230, 1.55), -10, nome="de novo"); poe(1082.97, faixa(ruido(0.12), 800, 6000) * np.hanning(int(0.12 * SR)), -9, nome="as mãos escapam"); B(1083.0, "a4abebc87f", -14, corta=0.6, some=0.3); poe(1083.05, tum(80, 0.2), -9, nome="as mãos escapam")
# a testa na tampa: por baixo, um coro quase nada, e o silêncio
poe(1084.7, toc(280, 0.16, 1.8), -9, heroi=True, nome="a testa na lata"); cama(AG, 1084.6, 1099.0, -33, 80, 900, ent=0.3, sai=0.3)
poe(1090.35, sininho(NOTA(28), 0.5), -14, nome="o fiozinho verde"); fio(1090.4, 2.1, -21, 7, ent=0.8, sai=0.2)
arrebenta(1092.67, -6, 1.3); cama("7cc92e368a", 1093.25, 1094.35, -24, ent=0.05, sai=0.2); poe(1093.7, faixa(ruido(0.3), 700, 5000) * np.hanning(int(0.3 * SR)), -15, nome="o papel no chão")
for k in range(6): nasce(1094.4 + 0.24 * k, (0, 4, 7, 9, 12, 16)[k], -19, 0.7 * (-1) ** k)
poe(1095.9, apito(NOTA(12), NOTA(0), 0.6, vib=0.02), -19, nome="o dourado some")
# esse ia de mim para ela
trilha("8bb488cd95", 1096.3, 1108.4, 1.0, M - 8, 0.8, 0.6)
poe(1097.0, sininho(NOTA(16), 0.8), -14, nome="de você para a Lia"); fio(1097.1, 11.0, -20, 4, ent=0.6, sai=0.6)
B(1099.0, "f5ebde1f16", -15, corta=0.8, some=0.3, tom=0.8); poe(1100.2, borracha(180, 260, 0.4), -16, nome="sobe nos ombros"); poe(1101.2, borracha(200, 300, 0.35), -16, nome="sobe nos ombros")
for a in (1101.85, 1102.0): poe(a, tum(200, 0.09, 0.025, 0.4), -10, nome="duas mãos por baixo")
for a in (1102.25, 1103.05): B(a, "efa52d439c", -9, corta=0.6, some=0.15)
for k in range(4): poe(1104.3 + 0.36 * k, passo(1.6), -18, pan=-0.3 + 0.1 * k, nome="a mochila, sozinha")
for i, n in enumerate(MELODIA[:3]): poe(1106.5 + 0.42 * i, abafa(canta(n, 0.4, sala=0.8), 2200), -17, nome="para uma cadeira vazia")
# «Você. Nela.»
poe(1110.35, tum(52, 0.8, 0.25, 0.2), -12, nome="você"); poe(1111.85, sopro(0.8), -13, nome="ele respira")
trilha("0263f03d2c", 1112.0, 1118.2, 8.0, M + 10, 0.8, 0.25)
poe(1113.45, vento(0.7, 500, 3200, 0.5), -12, nome="o verde desce"); fio(1113.5, 4.8, -14, 7, ent=0.4, sai=0.25)
for k in range(9): poe(1113.7 + 0.155 * k, xilo(NOTA((0, 2, 4, 7, 9, 12, 14, 16, 19)[k]), 0.3), -14, pan=0.6 * np.cos(k * 0.9), nome="dá a volta na rosca")
nasce(1115.3, 16, -9)
for a, f in ((1116.62, 420), (1117.32, 560)): poe(a, mola(f, 0.55), -6, heroi=True, nome="tóim, a chiquinha"); poe(a, sininho(NOTA(16 if f < 500 else 19), 0.6), -14, nome="tóim, a chiquinha")
# «não mexe, não mexe»: só o metal, quase nada; 1120,9 a 1121,6 é silêncio
geme(1118.45, 0.7, -17, 0.9); geme(1119.8, 0.7, -16, 1.0)
poe(1121.66, clique(), 0, heroi=True, nome="CLIC"); poe(1121.68, sininho(1250, 1.0), -9, heroi=True, nome="CLIC")
for k in range(5): poe(1122.35 + 0.17 * k, toc(520 + 40 * k, 0.07, 0.9), -9, nome="gira sozinha"); poe(1122.35 + 0.17 * k, sininho(900 + 90 * k, 0.2), -16, nome="gira sozinha")
poe(1121.75, acorde([(0, NOTA(4)), (0.3, NOTA(7)), (0.6, NOTA(12)), (0.9, NOTA(16))], 2.2), -12, nome="rosa e verde pela fresta")
poe(1123.5, faixa(ruido(0.5), 600, 7000) * np.exp(-T(0.5) / 0.13), -6, heroi=True, nome="a tampa solta o ar"); poe(1123.55, toc(260, 0.3, 2.2), -7, nome="a tampa abre")
trilha("c27f926899", 1123.5, 1126.76, 0.5, M + 9, 0.1, 0.02); cama(AG, 1123.4, 1126.76, -25, 90, 4200, ent=0.1, sai=0.05); poe(1126.2, sopro(0.3), -14, nome="ri, ou chora"); poe(1126.45, sopro(0.22), -14, nome="ri, ou chora")
CRU[0] = False
