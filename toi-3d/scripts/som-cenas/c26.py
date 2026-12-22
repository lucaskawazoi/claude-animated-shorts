# Efeitos e trilha da cena 26 (882,27–909,05). Instantes = corte do plano + o MESMO nome de cena26.tsx.
# O som mais alto do filme é o «Quá!» dos oito (901,25); logo depois, o mais fino (903,37): o do menorzinho, sozinho.

# ---------------- 26.1 a água na cintura
rio(882.27, 886.6, -15, 1100, 0.2, 0.3); p = em(882.27); p(0.1, faixa(bib("c8a2e5a7e2"), 60, 1500), -14, corta=1.8, some=0.4, nome="a água engrossa"); p(0.42, vento(0.24, 200, 800, 0.5), -15, nome="ergue o relógio"); [p(0.1 + 0.42 * k, tique(1900 + 200 * (k % 2)), -13, nome="o tique mais alto do que devia") for k in range(4)]; p(1.3, respira(0.4, 2.2), -17, nome="sobe até a cintura")
# ---------------- 26.2 contra ela, não dá
p = em(884.25); [p(0.08 + 0.25 * k, junta(esfrega(0.16, 1, (200, 900)), pes_na_agua(0.8)), -12, nome="o tênis raspa no fundo") for k in range(8)]; p(1.02, vento(0.5, 200, 700, 0.5), -17, pan=0.4, nome="passa um anel"); p(1.28, toc(1500, 0.03, 0.5), -17, nome="ele vê para onde o anel vai")
# ---------------- 26.3 a folha (a água abafa)
rio(886.5, 887.3, -24, 380, 0.1, 0.1); p = em(886.48); p(0.04, apito(760, 1080, 0.62, 1, 0.01), -18, nome="a folha dá uma volta"); p = em(887.23); poe(887.23, bib("af8a85cf3f"), -19, corta=0.9, some=0.2, nome="o lago de quinta"); p(0.1, risada(4, 900, 0.1), -13, nome="ele ria"); p(0.34, xilo(NOTA(16), 0.4), -16, nome="passarinho da lembrança")
# ---------------- 26.4 não é por onde entrou
rio(888.13, 890.5, -17, 900, 0.15, 0.2); p = em(888.13); p(0.1, eco(faixa(ruido(0.7), 60, 300) * np.hanning(int(0.7 * SR)), 0.3, 4, 0.6), -15, pan=-0.3, nome="o ronco vem da entrada"); p(0.95, junta(xilo(NOTA(-5), 0.6), tum(60, 0.3, 0.1)), -13, nome="larga a porta com os olhos")
# ---------------- 26.5 por onde a água vai (de cima, como um mapa)
rio(890.47, 892.1, -21, 700, 0.1, 0.1); p = em(890.47); [p(0.12 + 0.13 * k, toc(700 + 90 * k, 0.07), -13, nome="toc, toc, cada vez mais longe") for k in range(6)]
p = em(891.41); p(0.0, pes_na_agua(), -13, nome="a água puxa"); p(0.2, xilo(NOTA(12), 0.5), -14, nome="é ali")
# ---------------- 26.6 a ponta vazia (passarinho, e a corda na pedra)
B(892.1, "3c4163c922", -24, corta=3.3, some=0.3); poe(892.1, borda(leito("1857d6a781", 3.3, 80, 1500), 0.1, 0.1), -20, nome="o riacho cheio"); p = em(892.1); [p(a, junta(bib("384439e3a8")[int(0.4 * SR) : int(0.7 * SR)], esfrega(0.2, 1, (200, 1100))), -13, nome="a corda na pedra") for a in (0.1, 0.55, 0.95)]; p(1.25, junta(vento(0.26, 300, 1500, 0.4), 0.7 * bib("e303176813")[: int(0.4 * SR)]), -11, nome="a corda vem solta"); p(1.36, junta(pesado(0.9), 0.5 * esfrega(0.3, 2, (300, 1200))), -12, nome="cem pessoas sentam no chão"); p(2.02, toc(500, 0.09), -15, nome="pega a ponta"); p(2.6, junta(xilo(NOTA(-8), 0.8), xilo(NOTA(-13), 0.9)), -14, nome="ninguém na ponta")
# ---------------- 26.7 a água come a voz
rio(895.39, 898.6, -13, 1300, 0.1, 0.3); p = em(895.39); p(0.04, respira(0.28, 1.2), -13, nome="enche o peito"); p(0.32, eco(faixa(QUA(), 300, 2600), 0.2, 4, 0.55), -13, corta=0.9, some=0.4, tom=0.95, nome="grita"); p(0.96, faixa(bib("6edff9597e"), 80, 1900), -10, corta=0.9, some=0.3, nome="a espuma engole"); [p(1.0 + 0.09 * k, bib("c7fc403710"), -15 - k, corta=0.12, tom=0.8 + 0.12 * k, nome="o grito vira bolha") for k in range(6)]
poe(897.18, borda(leito("1857d6a781", 1.4, 80, 1500), 0.05, 0.1), -19, nome="lá em cima: só água"); em(897.18)(0.5, bib("93149ad970"), -20, corta=0.5, tom=0.85, nome="nada")
# ---------------- 26.8 os oito, juntos (sobe de um em um; em «Quá!» tudo ao mesmo tempo)
p = em(898.57); p(0.08, esfrega(0.12, 2, (700, 2600)), -14, nome="ela puxa o cordão"); p(0.62, xilo(NOTA(4), 0.4), -13, nome="ela"); [p(1.2 + 0.05 * k, xilo(NOTA(7 + 2 * k), 0.25), -15, pan=-0.4 + 0.16 * k, nome="os seis") for k in range(6)]; p(1.52, tum(90, 0.2, 0.06), -12, nome="um"); p(2.02, tum(96, 0.2, 0.06), -11, nome="dois"); p(2.24, respira(0.4, 1.6), -10, nome="todos enchem o peito")
rio(898.6, 900.9, -20, 700, 0.2, 0.3); p = em(901.25)
for k, (f, d, g) in enumerate(((0.92, 0.0, 0), (1.2, 0.01, -1), (1.62, 0.02, -5), (1.7, 0.03, -5), (1.78, 0.015, -6), (1.66, 0.04, -6), (1.86, 0.03, -7), (1.95, 0.05, -7))): p(d, eco(QUA(), 0.19, 4, 0.5, 2600), 1 + g, tom=f, corta=1.1, some=0.5, pan=(-0.2, 0.2, -0.6, -0.35, -0.1, 0.1, 0.35, 0.6)[k], nome="QUÁ", heroi=True)
p(0.02, junta(tum(64, 0.5, 0.16), vento(0.6, 300, 2600, 0.2)), -5, nome="a parede treme"); p(0.46, apito(420, 1500, 0.6, 0.8), -15, nome="a corda de vozes corre pelo teto"); p(0.46, vento(0.7, 400, 2400, 0.6), -12, nome="voa")
# ---------------- 26.9 o menorzinho (silêncio em volta)
poe(902.45, borda(leito("1857d6a781", 0.7, 60, 500), 0.05, 0.3), -27, nome="lá na boca, quase nada"); em(902.45)(0.12, esfrega(0.3, 3, (500, 1800)), -18, nome="a corda de vozes puída")
p = em(903.05); p(0.12, respira(0.16, 3.2), -20, nome="o menorzinho enche"); p(0.32, QUA(), -5, tom=2.1, corta=0.5, nome="um quá só, pequeno, limpo", heroi=True); p(0.86, toc(1300, 0.05, 0.5), -19, nome="ele mesmo se espanta")
p = em(904.11); p(0.02, apito(900, 1900, 0.42, 0.8), -16, nome="o fio corre rente ao teto"); p(0.42, sininho(1760, 0.6), -16, nome="a luz da boca"); p = em(904.74); p(0.0, vento(0.12, 800, 2600, 0.7), -17, nome="sai para o sol"); p(0.12, junta(xilo(NOTA(19), 0.5), toc(900, 0.05)), -11, nome="bate no trevo: tic")
# ---------------- 26.10 a mãe pata ouve primeiro
B(904.74, "3c4163c922", -25, corta=4.4, some=0.4, de=2.0); p = em(905.15); p(0.0, bib("13e104b3c4"), -19, corta=0.15, tom=1.3, nome="ciscava"); p(0.4, toc(1100, 0.06), -12, nome="o pescoço sobe"); [p(a, toc(1500, 0.03, 0.5), -17, nome="vira a cabeça") for a in (0.78, 1.24)]; p(1.6, QUA(), -9, tom=0.96, corta=0.5, nome="são eles")
p = em(907.01); [p(0.06 + 0.13 * k * (1 - 0.012 * k), junta(toc(620 + 40 * (k % 2), 0.05), 0.4 * esfrega(0.05, 1, (900, 3000))), -13 + 0.2 * k, pan=-0.4 + 0.06 * k, nome="pés de pata na grama") for k in range(15)]; p(0.7, QUA(), -13, tom=1.0, corta=0.4, nome="quá"); p(1.3, QUA(), -14, tom=1.05, corta=0.4, nome="quá"); p(1.5, revoada(0.4), -16, nome="asas")
trilha("7079b8db22", 906.9, 909.0, 24.0, M + 1, 0.1, 0.1)
