# Cenas 5 e 5c (187,98–264,66 s, no tempo do filme): a festa que o cheiro desliga, a aliança, o lugar vazio; em casa, a faca, a noite no hall e os dois nós.
# A ideia do trecho: os «dois nós» têm duas notas (sol, dó) e uma corda que aperta. Voltam iguais no cabo da ponte, na bota do campeão e na bota de bronze.
CRU[0] = 2
def beijo(t, db=-11, pan=0.0): poe(t, np.concatenate([apito(1500, 2700, 0.06), estalo(0.04, 1200, 7000, 0.006)]), db, pan=pan, nome="beijo")
def no(t, n, db=-9): poe(t - 0.22, borracha(230, 420, 0.22), db - 5, nome="o cadarço corre"); B(t, "809518eb48", db - 6, corta=0.4, some=0.15, tom=1.3); poe(t, xilo(NOTA(n), 0.8), db, heroi=True, nome="um nó")
def dois_nos(t1, t2, db=-9): no(t1, 7, db); no(t2, 12, db)
# 5 · o gol
B(187.98, "c08544fdb3", -9, corta=2.6, some=0.5); B(188.1, "cefcc30a87", -10, corta=1.9, some=0.4, pan=-0.3); poe(188.1, ohh(1.5, 260, 420, 400, 12), -9, heroi=True, nome="gol")
cama("0a17feefc2", 188.0, 193.1, -19, 160, 7000, ent=0.02, sai=0.01); trilha("d2bae705d0", 188.0, 193.1, 32.0, M + 9, 0.03, 0.01)
for k in range(8): poe(188.3 + 0.42 * k, tum(120 + 12 * (k % 3), 0.14, 0.04, 0.5), -14, pan=0.5 * (-1) ** k, nome="a turma pula")
beijo(189.5, -10, 0.2); beijo(189.8, -10, 0.2); poe(190.55, borracha(180, 110, 0.4), -13, pan=-0.2, nome="o abraço da dona Nora"); poe(190.95, sopro(0.18), -15, pan=-0.2, nome="o Gil sem ar")
poe(191.45, vento(0.4, 250, 1900), -10, nome="erguem ele"); poe(191.8, mola(420, 0.35), -12, nome="erguem ele")
# o cheiro desliga a festa
poe(191.95, balao(0.9, 0.7), -13, nome="o cheiro"); poe(192.3, faixa(ruido(0.8), 200, 900) * np.hanning(int(0.8 * SR)), -13, nome="o cheiro"); poe(192.95, trombone([(0, 0.16, 233, 220), (0.16, 0.4, 196, 150)], 0.6), -9, nome="nojo")
B(193.1, "300776a697", -7, corta=0.35); poe(193.5, apito(1500, 500, 0.85, 0.8), -12, nome="ele cai"); poe(194.4, tum(70, 0.4, 0.12, 0.6), -1, heroi=True, nome="cai feito tábua"); poe(194.4, toc(240, 0.16, 1.8), -5, nome="cai feito tábua"); B(194.42, "bd6fb4c737", -9, corta=0.5); poe(194.75, toc(900, 0.05, 0.4), -15, pan=0.3, nome="o celular firme")
# dentro do pote: tudo abafado
poe(195.12, vento(0.5, 1800, 240, 0.4), -9, nome="mergulha"); B(195.25, "f5ebde1f16", -10, corta=0.9, some=0.3, tom=0.7); poe(195.2, faixa(ruido(2.7), 50, 330) * 0.8, -15, nome="fundo do pote")
for k in range(11): poe(195.85 + 0.1 * k, faixa(xilo(NOTA(-5 + k), 0.4), 150, 1500), -13, pan=-0.5 + 0.1 * k, nome="azeitona")
poe(197.15, acorde([(0, NOTA(24)), (0.09, NOTA(28))], 1.2), -10, heroi=True, nome="a aliança")
cama(CANT, 197.95, 204.5, -27, ent=0.05, sai=0.02); poe(198.7, panela(520, 0.4), -12, nome="a concha entra"); B(198.75, "e8f2e9fb1e", -18, corta=0.5) if "e8f2e9fb1e" in CAT else None
poe(200.2, sininho(2350, 0.8), -10, heroi=True, nome="tilim"); poe(200.36, sininho(2350, 0.5), -16, nome="tilim")
poe(201.12, acorde([(0, NOTA(12)), (0.06, NOTA(16))], 0.5), -14, nome="achei"); poe(201.86, acorde([(0, NOTA(12)), (0.06, NOTA(16))], 0.5), -12, nome="achei")
beijo(203.1, -10); beijo(203.7, -10)
# o marido, doze anos descascando
for a in (204.72, 205.3, 205.9, 206.5): poe(a, faixa(ruido(0.3), 1600, 7000) * np.hanning(int(0.3 * SR)), -17, pan=0.25, nome="descasca"); poe(a + 0.34, toc(480, 0.05, 0.6), -19, pan=0.25, nome="a casca cai")
poe(206.95, toc(620, 0.09, 1.2), -10, pan=0.2, nome="a faca para"); B(207.9, "773ac8e76d", -30, corta=0.1); poe(208.0, esfrega(0.4, 18, (1800, 7000)), -11, nome="o pudim chega"); poe(208.4, toc(380, 0.1), -9, nome="o pudim freia")
for k in range(5): poe(208.45 + 0.13 * k, mola(210 - 12 * k, 0.16, 0.3), -14 - 2 * k, nome="o pudim treme")
trilha("c5f1b6e6de", 207.7, 212.9, 0.0, M + 7, 0.15, 0.3); poe(210.85, trombone([(0, 0.13, 196, 196), (0.15, 0.3, 175, 165)], 0.5), -15, pan=-0.3, nome="do chão"); poe(212.2, toc(300, 0.1), -15, pan=-0.3, nome="a cabeça volta ao chão")
# ele vira; a festa some
cama("0a17feefc2", 207.7, 215.7, -23, 160, 5200, ent=0.4, sai=0.02); poe(213.1, vento(0.45, 260, 1700), -11, nome="ele vira"); poe(213.55, acorde([(0, NOTA(12)), (0.07, NOTA(16)), (0.14, NOTA(19))], 0.7), -15, nome="o sorriso pronto")
poe(215.7, faixa(ohh(1.25, 230, 230, 200, 9), 90, 700) * np.linspace(1, 0, int(1.25 * SR)), -17, nome="a festa vai embora"); poe(216.95, sininho(NOTA(5), 1.0), -20, nome="o lugar vazio")
cama("7cc92e368a", 215.7, 225.3, -34, 90, 2500, ent=0.6, sai=0.3); poe(218.9, faixa(sopro(0.16), 900, 5000), -20, pan=0.3, nome="o canudo ainda balança"); poe(219.05, toc(1600, 0.03, 0.4), -20, pan=0.3, nome="o canudo ainda balança")
poe(220.55, faixa(acorde([(0, NOTA(0)), (0.2, NOTA(3)), (0.4, NOTA(7))], 1.6), 100, 1800), -18, nome="ela na fila"); poe(222.3, borracha(260, 520, 0.7), -13, pan=0.5, nome="a porta range"); range_(222.3, 0.7, -13, "080a6b033b", 0.8, 0.2, 0.5)
poe(223.15, toc(230, 0.12, 1.4), -12, pan=0.5, nome="a porta encosta"); anda(223.3, 224.7, 4, -22, 1.2, (0.5, 0.9))
# 5c · a mesa: a força de um professor inteiro, e a carne em cubinho
cama("faac81e33e", 225.3, 237.35, -26, ent=0.1, sai=0.05); trilha("c5f1b6e6de", 225.35, 231.5, 12.0, M + 7, 0.2, 0.3); poe(226.1, faixa(panela(780, 0.3), 300, 5000), -16, nome="o prato pousa")
for k in range(9): a = 227.25 + 0.42 * k; poe(a, faixa(ruido(0.16), 2400, 8500) * np.hanning(int(0.16 * SR)), -17, pan=-0.15, nome="a faca"); poe(a + 0.17, toc(1250 - 30 * k, 0.05, 0.5), -13, pan=-0.15, nome="a faca no prato")
range_(230.0, 0.55, -10, "080a6b033b", 1.5, 0.2, 0.3); poe(230.02, apito(1250, 620, 0.5), -14, pan=0.3, nome="o garfo entorta"); poe(230.62, sininho(1750, 0.35), -14, pan=0.3, nome="ele esconde o garfo")
poe(231.65, toc(1100, 0.05, 0.4), -18, nome="a faca para"); poe(233.55, acorde([(0, NOTA(4)), (0.12, NOTA(7)), (0.24, NOTA(12))], 1.2), -15, nome="claro que acredito")
for k in range(3): poe(235.75 + 0.36 * k, toc(700, 0.07, 0.9), -12, pan=-0.15, nome="a batata também"); poe(235.72 + 0.36 * k, faixa(ruido(0.09), 1500, 6000) * np.hanning(int(0.09 * SR)), -18, pan=-0.15, nome="a batata também")
# o hall é um relógio: ela sai, a noite passa, ela volta
trilha("f07febb64a", 237.45, 245.9, 0.0, M + 8, 0.1, 0.3); poe(237.7, toc(210, 0.14, 1.6), -9, pan=0.4, nome="a porta da rua"); poe(237.72, tum(88, 0.2, 0.05, 0.4), -8, pan=0.4, nome="a porta da rua"); anda(237.95, 238.8, 4, -20, 0.8, (0.5, 0.9))
cama("578bf16ce3", 237.7, 240.4, -24, ent=0.3, sai=0.2); poe(239.0, clique(), -11, pan=-0.3, nome="o interruptor")
for k in range(11): poe(238.2 + 0.32 * k * (1 - 0.03 * k), toc(1500 if k % 2 else 1200, 0.03, 0.4), -21, nome="o relógio corre")
cama("722546d54d", 240.2, 244.2, -26, ent=0.3, sai=0.3); poe(240.3, toc(210, 0.14, 1.6), -9, pan=0.4, nome="ela volta"); poe(240.3, tum(82, 0.2, 0.05, 0.4), -9, pan=0.4, nome="ela volta"); anda(240.7, 242.0, 4, -18, 0.75, (0.4, 0.0)); poe(241.3, faixa(sininho(1300, 0.2), 700, 6000), -20, pan=0.2, nome="as chaves")
poe(242.1, mola(500, 0.3), -12, nome="o topete levanta"); poe(243.0, vento(0.3, 200, 900), -18, nome="ele se vira")
poe(244.3, ronco(1.2), -12, pan=0.1, nome="ela dorme em pé"); poe(245.55, faixa(estalo(0.05, 300, 2500, 0.01), 200, 2500), -15, nome="acorda")
# dois nós: sem música, a casa inteira ouvindo
cama("722546d54d", 245.9, 257.6, -30, 200, 6000, ent=0.4, sai=0.3); poe(246.35, borracha(130, 90, 0.4), -16, nome="ela se abaixa"); poe(246.8, tum(110, 0.14, 0.04, 0.3), -16, nome="o joelho no chão"); poe(247.6, respira(1.1, 0.8), -21, nome="morta de sono")
for a in (248.1, 248.7): poe(a, faixa(borracha(500, 760, 0.18), 500, 4500), -18, nome="o cadarço")
dois_nos(249.4, 251.1)
poe(254.2, borracha(240, 560, 0.4), -10, nome="ela puxa o laço"); poe(254.62, estalo(0.05, 700, 5000, 0.01), -9, nome="ela puxa o laço"); poe(254.9, acorde([(0, NOTA(19)), (0.03, NOTA(24)), (0.06, NOTA(31))], 0.45), -13, heroi=True, nome="um brilho, e acabou")
poe(256.6, toc(260, 0.08, 1.2), -17, nome="dois tapinhas"); poe(256.82, toc(280, 0.08, 1.2), -17, nome="dois tapinhas")
# a mochila de pedra
cama("7448021410", 257.6, 264.66, -26, ent=0.2, sai=0.2); trilha("8ddcbf40ac", 257.75, 264.6, 0.0, M + 7, 0.2, 0.2); B(259.1, "a10dc03504", -5, corta=0.8); poe(259.1, tum(64, 0.4, 0.12, 0.6), -3, heroi=True, nome="a mochila no chão")
for k, n in enumerate((0, 4, 2)): poe(260.7 + 0.24 * k, toc(420 + 60 * n, 0.12, 1.3), -11, pan=0.25, nome="pedra com pedra")
poe(261.2, toc(330, 0.14, 1.6), -9, pan=0.3, nome="mais uma pedra"); poe(261.9, sininho(NOTA(16), 0.6), -16, pan=0.3, nome="a preferida dela")
poe(262.2, borracha(110, 260, 0.45), -10, nome="ele ergue"); poe(262.5, vento(0.35, 220, 1500), -10, nome="a mochila sobe"); poe(262.85, tum(95, 0.18, 0.05, 0.5), -9, nome="nas costas"); anda(263.3, 264.5, 4, -14, 0.8, (0.0, 0.4))
CRU[0] = False
