# Cena 6 (264,66–358,55 s, no tempo do filme): vinte e nove fios, a porta que sai na mão, as 312 bolas, e o carro que cai porque o Teo falou por falar.
# A ideia: cada fio é uma nota; quando um deles apaga, o acorde inteiro cai junto com o carro.
CRU[0] = 2
RC = np.random.default_rng(6)
# 6.1 a turma inteira acredita: 29 estalinhos que viram acorde
cama("0a17feefc2", 264.7, 275.7, -26, 160, 6000, ent=0.2, sai=0.1); trilha("d2bae705d0", 264.75, 270.8, 0.0, M + 8, 0.1, 0.2)
ESC = (0, 2, 4, 7, 9, 12, 14, 16, 19)
for k in range(20): poe(266.3 + 0.075 * k, sininho(NOTA(ESC[k % 9] + 12 * (k > 8)), 0.35), -17 + 0.2 * k, pan=0.8 * (-1) ** k * (k / 20), nome="mais um fio")
fio(266.6, 4.0, -16, -5, ent=0.8, sai=0.5)
poe(268.05, toc(900, 0.05, 0.4), -14, nome="a caneta bate"); poe(268.4, faixa(estalo(0.05, 900, 5000), 900, 5000), -11, nome="a caneta para"); poe(269.65, xilo(NOTA(23), 0.6), -11, nome="presente"); poe(269.9, trombone([(0, 0.12, 131, 139)], 0.3), -15, pan=0.3, nome="o Gil aprova")
for k in range(6): poe(271.0 + 0.2 * k, xilo(NOTA(ESC[k]), 0.25), -14, pan=-0.5 + 0.2 * k, nome="ele conta")
poe(272.35, acorde([(0, NOTA(12)), (0.05, NOTA(16)), (0.1, NOTA(19))], 0.8), -13, nome="vinte e nove"); poe(273.45, sininho(NOTA(24), 0.3), -20, nome="a turma tem trinta"); poe(274.72, apito(NOTA(12), NOTA(5), 0.35, vib=0.02), -16, nome="falta uma")
# 6.4 a porta da escola
cama("7448021410", 275.8, 292.8, -27, ent=0.1, sai=0.2); poe(276.3, passo(1.0), -15, nome="passo"); poe(276.75, passo(1.05), -15, nome="passo"); poe(277.5, borracha(160, 300, 0.4), -15, nome="empurra")
for k, a in enumerate((279.0, 279.75, 280.5)): poe(a, vento(0.3, 200, 1300), -17, pan=0.4, nome="alguém passa"); poe(a + 0.32, toc(230, 0.12, 1.4), -14, pan=0.4, nome="a porta bate"); poe(a + 0.42, passo(1.3), -17, pan=0.1, nome="ele entra atrás")
poe(282.35, vento(0.5, 200, 1500, 0.4), -10, nome="a porta abre"); range_(282.3, 0.5, -13, "080a6b033b", 0.8, 0.2); poe(283.3, estalo(0.09, 500, 5000, 0.02), -4, heroi=True, nome="a dobradiça solta"); poe(283.34, toc(300, 0.15, 1.8), -6, nome="a dobradiça solta")
for k in range(4): poe(283.6 + 0.16 * k + 0.02 * k * k, sininho(2600 - 250 * k, 0.12), -15 - k, pan=0.3, nome="o parafuso quica")
poe(284.6, tum(66, 0.35, 0.1, 0.4), -8, nome="ele com a porta"); anda(285.35, 286.6, 4, -15, 1.2, (-0.5, 0.6)); poe(286.0, vento(0.4, 300, 1500), -18, pan=0.2, nome="ela passa"); poe(288.15, sininho(NOTA(4), 0.7), -20, nome="e só")
poe(288.55, toc(220, 0.14, 1.7), -13, nome="ele põe a porta de volta")
# 6.5 a bola que não volta: um enterro
for k, a in enumerate((289.0, 289.42, 289.78, 290.08, 290.3, 290.46)): quica(a, 180, -10 - 1.6 * k, -0.4 + 0.18 * k)
poe(290.9, tum(120, 0.16, 0.04, 0.5), -8, pan=0.5, nome="a mão grande pega"); trilha("8ce3affb1b", 291.2, 295.5, 0.0, M + 7, 0.1, 0.2); poe(291.75, trombone([(0, 0.3, 131, 131), (0.32, 0.6, 123, 123), (0.62, 1.0, 110, 104)], 1.1), -14, nome="enterro da bola")
cama("7cc92e368a", 292.8, 306.0, -31, 90, 2600, ent=0.2, sai=0.1); range_(293.1, 1.2, -13, "60791619e7", 0.7, 0.1); poe(294.0, borracha(90, 130, 0.9), -14, nome="a porta estufa"); poe(295.0, toc(260, 0.1), -14, nome="um rebite"); poe(295.15, sininho(1900, 0.25), -17, pan=0.4, nome="um rebite")
poe(296.0, tum(52, 0.6, 0.2, 0.3), -7, nome="o Caio"); poe(296.5, sininho(1500, 0.3), -15, pan=0.2, nome="a chave no dedo"); poe(296.9, sininho(1650, 0.3), -17, pan=0.2, nome="a chave no dedo")
poe(298.8, toc(700, 0.06, 0.6), -17, nome="com educação"); poe(300.2, trombone([(0, 0.2, 110, 98)], 0.35), -14, pan=0.2, nome="o Caio não"); poe(300.95, vento(0.3, 200, 1200), -14, nome="entram"); poe(301.3, tum(58, 0.5, 0.15, 0.5), -3, heroi=True, nome="porta de ferro"); poe(301.3, panela(260, 0.7), -8, nome="porta de ferro"); poe(301.75, clique(), -8, nome="tranca")
for k in range(7): poe(302.65 + 0.13 * k, tum(130 + 9 * k, 0.12, 0.03, 0.4), -12, pan=-0.6 + 0.2 * k, nome="mais um escora")
poe(304.5, borracha(180, 260, 0.3), -18, nome="ele levanta o punho"); poe(305.2, sopro(0.5), -17, nome="ele escolhe bater")
# 6.10 avalanche: toc… silêncio… rangido… e tudo
poe(306.4, toc(620, 0.12, 1.2), -2, heroi=True, nome="Toc."); poe(306.95, sininho(1200, 0.25), -21, nome="a poeira cai")
range_(307.35, 1.3, -8, "f8a3e98b8c", 0.6, 0.1); poe(308.0, borracha(70, 45, 0.7), -9, nome="a porta pende"); poe(308.72, tum(48, 0.8, 0.25, 0.7), 1, heroi=True, nome="a porta cai"); poe(308.72, panela(180, 0.9), -4, nome="a porta cai"); poe(309.35, estalo(0.04, 900, 5000), -15, nome="uma bolinha sai"); quica(309.5, 230, -13)
poe(309.75, faixa(ruido(3.4), 40, 420) * np.hanning(int(3.4 * SR)) ** 0.5, -5, nome="a onda"); B(309.7, "773ac8e76d", -8, corta=1.7, some=0.3, tom=0.8); B(311.2, "773ac8e76d", -9, corta=1.7, some=0.4, tom=0.9); trilha("0263f03d2c", 309.72, 316.2, 8.0, M + 11, 0.05, 0.3)
for k in range(70): a = 309.8 + 3.5 * (k / 70) ** 0.85; quica(a, 120 + 190 * RC.random(), -10 - 4 * RC.random(), 1.6 * RC.random() - 0.8)
poe(310.8, ohh(2.4, 260, 330, 210, 8), -12, nome="a oitava série por cima")
for a, p in ((312.7, -0.5), (313.0, 0.5), (313.3, 0.0)): poe(a, tum(150, 0.15, 0.04, 0.5), -5, pan=p, heroi=True, nome="ele pega uma"); poe(a, xilo(NOTA(12 + round(6 * (p + 0.5))), 0.4), -13, pan=p, nome="ele pega uma")
for k in range(9): quica(313.7 + 0.24 * k + 0.02 * k * k * 0.3, 150 + 20 * (k % 4), -14 - 0.8 * k, 0.6 * (-1) ** k)
quica(315.4, 200, -7, 0.1); poe(315.45, toc(520, 0.06), -15, nome="para no tênis")
# «Estava frouxa»
cama("7cc92e368a", 316.36, 324.3, -31, 90, 2600, ent=0.1, sai=0.1); poe(317.0, sininho(1700, 0.2), -16, pan=0.3, nome="um rebite cai"); poe(319.3, trombone([(0, 0.18, 104, 110)], 0.3), -18, pan=0.2, nome="o Caio olha"); poe(321.2, borracha(160, 210, 0.25), -18, pan=0.2, nome="a própria mão")
poe(323.2, acorde([(0, 1500), (0.05, 1900), (0.1, 1650)], 0.5), -9, heroi=True, nome="a chave"); poe(323.3, tum(160, 0.1), -14, nome="na mão dele")
# 6.12 o carro do Gil
cama("0a17feefc2", 324.36, 358.5, -26, 160, 6000, ent=0.2, sai=0.3)
for k in range(5): quica(324.9 + 0.3 * k, 190, -10 - k, -0.4 + 0.2 * k)
poe(326.5, rola(0.6), -13, pan=0.3, nome="rola para baixo do carro"); poe(327.2, esfrega(0.2, 9), -17, nome="ele procura onde pegar"); poe(327.75, borracha(80, 170, 0.8), -9, nome="o carro sobe"); range_(327.75, 0.9, -9, "60791619e7", 0.8, 0.1); poe(327.85, tum(46, 0.9, 0.3, 0.3), -5, heroi=True, nome="o carro sobe"); poe(328.5, sininho(2100, 0.3), -17, pan=0.2, nome="a calota")
for a in (329.3, 329.75, 330.4, 330.8, 331.3): B(a, "e7d9064f95", -14, corta=0.28, some=0.04)
poe(331.7, faixa(ruido(0.14), 2200, 8000) * np.hanning(int(0.14 * SR)), -15, nome="vira a prova"); B(332.2, "e7d9064f95", -13, corta=0.3, some=0.04); poe(334.05, toc(900, 0.05, 0.4), -14, nome="ponto final")
# «Não acredito!»: o fio apaga e o carro desce com o acorde
poe(334.4, estalo(0.06, 700, 5000, 0.01), -9, pan=-0.4, nome="o celular cai"); poe(334.55, toc(800, 0.07), -11, pan=-0.4, nome="o celular cai"); fio(334.2, 2.7, -14, 0, ent=0.4, sai=0.02)
apaga(336.9, 12, -6, -0.3); poe(337.0, zumbe(1.2, 0) * np.linspace(1, 0, int(1.2 * SR)), -16, nome="o acorde murcha"); poe(337.35, apito(620, 190, 1.0, 0.8), -10, nome="o carro desce"); poe(337.4, borracha(260, 90, 1.0), -9, nome="o carro desce"); poe(338.4, mola(150, 0.4, 0.4), -10, nome="para no joelho"); poe(338.45, tum(60, 0.3), -6, nome="para no joelho")
poe(339.72, trombone([(0, 0.08, 262, 294), (0.1, 0.18, 294, 330), (0.2, 0.34, 330, 294)], 0.4), -17, pan=-0.4, nome="é modo de falar"); nasce(341.2, 12, -8, -0.3); poe(341.6, apito(200, 640, 0.45), -11, nome="o carro volta"); poe(341.7, tum(52, 0.5, 0.15, 0.3), -6, nome="o carro volta")
for k, on in enumerate((342.6, 343.4, 344.2)): poe(on, sininho(NOTA(24), 0.2), -17, pan=-0.3, nome="o fio pisca"); poe(on + 0.4, sininho(NOTA(19), 0.2), -20, pan=-0.3, nome="o fio pisca")
poe(345.9, tum(45, 0.7, 0.25, 0.2), -9, nome="na hora")
# 6.15 desfile
trilha("d2bae705d0", 347.0, 356.4, 32.0, M + 9, 0.15, 0.5)
for k in range(18): poe(347.1 + 0.5 * k, passo(0.75), -13, pan=0.1 * (-1) ** k, nome="ele marcha"); poe(347.35 + 0.5 * k, passo(1.25), -19, pan=-0.5 + 0.05 * k, nome="a turma atrás")
B(347.2, "cefcc30a87", -16, corta=1.9, some=0.5)
for k in range(4): poe(351.32 + 0.5 * k, esfrega(0.16, 9, (2400, 8000)), -9, pan=0.15, heroi=k == 3, nome="mais uma prova"); poe(351.46 + 0.5 * k, xilo(NOTA((0, 4, 7, 12)[k]), 0.3), -14, pan=0.15, nome="mais uma prova")
poe(355.4, vento(0.4, 250, 1300), -16, pan=0.4, nome="passa por ela"); poe(356.5, faixa(zumbe(1.9, 0), 60, 900) * np.linspace(1, 0, int(1.9 * SR)), -19, nome="ela não ri"); poe(357.3, sininho(NOTA(5), 0.9), -19, pan=0.3, nome="ela não ri")
CRU[0] = False
