# Cena 8 (409,58–484,43 s): o banheiro é a sala de concerto dela. Seis notas; a sétima é uma batida na porta. Depois o Teo, o cachorro, a manga de pulseiras.
CRU[0] = 2
def banho(a, b, db=-31): cama("7cc92e368a", a, b, db, 200, 3000, ent=0.1, sai=0.15)
banho(409.58, 434.2); banho(434.2, 449.7, -35)
for k in range(30): poe(409.8 + 0.8 * k, apito(1000 + 130 * (k % 3), 1700, 0.06), -24, pan=0.5, nome="a torneira pinga")
poe(410.0, faixa(vento(0.3, 300, 1900), 300, 2500), -14, nome="a capa de toalha"); poe(410.5, toc(900, 0.05, 0.4), -14, nome="a escova vira microfone"); poe(411.0, np.concatenate([canta(-5, 0.22, sala=0.4), canta(0, 0.3, sala=0.4)]), -15, nome="aquece a voz")
poe(412.2, borracha(400, 620, 0.2), -17, nome="ela limpa o espelho"); poe(414.35, vento(0.9, 150, 1300, 0.6), -15, nome="o teatro do outro lado"); cama("578bf16ce3", 414.3, 416.9, -26, ent=0.1, sai=0.1); poe(415.2, acorde([(0, NOTA(-12)), (0.1, NOTA(-5)), (0.2, NOTA(0))], 1.4), -15, nome="grande")
poe(417.9, sopro(0.2), -19, nome="ela engole"); poe(419.0, sininho(NOTA(16), 0.6), -17, nome="só para você"); poe(421.0, toc(1100, 0.05, 0.4), -15, nome="abaixa a escova"); poe(423.0, trombone([(0, 0.12, 330, 262)], 0.25), -19, nome="todo mundo"); poe(424.35, acorde([(0, NOTA(4)), (0.06, NOTA(7)), (0.12, NOTA(12))], 0.8), -14, nome="você não erra"); nasce(425.6, 16, -13, 0.2)
# a voz enche a casa
for i, (a, n, d) in enumerate(((427.1, -5, 0.5), (427.65, 0, 0.7), (428.5, 2, 0.45), (429.0, 4, 1.1), (430.9, 2, 0.45), (431.4, 4, 0.9))): poe(a, canta(n, d, sala=0.45), -16, pan=0.1, nome="ela ensaia")
poe(431.2, mola(620, 0.3), -14, pan=-0.2, nome="maria-chiquinha"); poe(431.45, mola(700, 0.3), -14, pan=0.2, nome="maria-chiquinha"); poe(433.6, sopro(0.35), -14, nome="ela toma ar")
# as seis notas, cada uma acende uma bolha; a sétima é a porta
NOTAS6 = (434.5, 435.3, 436.1, 436.9, 437.7, 438.5); cantiga(NOTAS6, -4, 0.82, sala=0.5); trilha("c27f926899", 434.3, 439.4, 10.2, M + 3, 0.6, 0.02)
for k, a in enumerate(NOTAS6): poe(a + 0.05, sininho(NOTA(MELODIA[k] + 12), 0.9), -15, pan=-0.4 + 0.16 * k, nome="a bolha acende"); poe(a - 0.12, apito(400 + 60 * k, 900 + 60 * k, 0.1), -21, pan=-0.4 + 0.16 * k, nome="a bolha sai")
for k in range(3): poe(439.45 + 0.17 * k, toc(300, 0.12, 1.7), -4 + k, heroi=k == 2, pan=0.4, nome="a porta")
poe(440.3, vento(0.35, 240, 1500), -13, pan=0.3, nome="ele levanta"); anda(440.6, 442.0, 5, -14, 1.1, (0.0, 0.7)); poe(443.7, toc(230, 0.13, 1.5), -10, pan=0.6, nome="a porta fecha")
poe(445.2, sopro(0.25), -19, nome="ela ia cantar"); poe(445.57, estalo(0.05, 1200, 9000, 0.006), -7, heroi=True, nome="a sétima estoura"); poe(445.6, apito(1900, 1200, 0.08), -16, nome="a sétima estoura")
poe(448.0, faixa(canta(0, 1.2, sala=0.6), 120, 520), -21, pan=-0.3, nome="atrás da porta, a sétima nota")
# o Teo, capitão
cama("0a17feefc2", 449.9, 463.6, -26, 160, 6000, ent=0.1, sai=0.2); quica(450.3, 190, -11, -0.3); quica(450.72, 190, -13, -0.2); poe(451.0, apito(1500, 1900, 0.18), -14, pan=-0.2, nome="assobio"); trilha("d2bae705d0", 449.95, 458.7, 0.0, M + 8, 0.1, 0.3)
for k in range(5): poe(452.0 + 0.32 * k, xilo(NOTA(12 - 2 * k), 0.25), -14, pan=-0.6 + 0.3 * k, nome="escolhem um, escolhem outro")
poe(453.75, toc(520, 0.08), -11, pan=0.3, nome="escolhem o cone"); poe(454.0, trombone([(0, 0.16, 220, 208), (0.18, 0.4, 196, 165)], 0.6), -13, nome="até o cone"); poe(455.5, borracha(400, 800, 0.22), -13, nome="a braçadeira"); poe(455.75, estalo(0.05, 500, 4000, 0.01), -12, nome="a braçadeira"); poe(456.0, acorde([(0, NOTA(7)), (0.07, NOTA(12)), (0.14, NOTA(16))], 0.8), -12, nome="capitão")
poe(457.1, tum(150, 0.12, 0.04, 0.4), -12, nome="eu te escolho"); poe(460.4, sininho(NOTA(16), 0.5), -19, nome="um dia antes da Lia")
for a, f in ((462.35, 210), (462.7, 240), (463.08, 180)): poe(a, estalo(0.06, 500, 5000, 0.012), -9, nome="o aperto de mão deles"); poe(a, tum(f, 0.1), -12, nome="o aperto de mão deles")
# o cachorro espera a estrela
cama("578bf16ce3", 463.6, 469.35, -24, ent=0.2, sai=0.2)
for k in range(7): poe(463.7 + 0.12 * k, passo(1.7), -17, pan=-0.6 + 0.09 * k, nome="patinhas")
quica(464.75, 210, -13); poe(465.2, faixa(respira(0.5, 2.2), 400, 3000), -18, nome="ele ofega"); poe(465.99, vento(0.5, 300, 3600, 0.3), -5, heroi=True, nome="você joga"); poe(466.3, apito(500, 2600, 0.85, 0.7), -14, nome="sobe"); poe(467.12, acorde([(0, NOTA(31)), (0.05, NOTA(36))], 0.9), -11, heroi=True, nome="mais uma estrela"); poe(467.95, tum(130, 0.14), -13, nome="ele senta"); poe(468.5, esfrega(0.5, 6, (300, 2000)), -19, nome="o rabo no chão")
# pulseiras: cada fio, uma nota; o braço some
cama("0a17feefc2", 469.35, 484.4, -26, 160, 6000, ent=0.15, sai=0.4); trilha("8ddcbf40ac", 469.4, 482.3, 0.0, M + 5, 0.15, 0.4)
for k in range(7): poe(470.0 + 0.34 * k, faixa(borracha(500 + 30 * k, 800 + 40 * k, 0.16), 500, 4500), -17, pan=-0.3 + 0.1 * k, nome="trançam linha")
for k, a in enumerate((472.0, 472.7, 473.4)): poe(a, xilo(NOTA((0, 4, 7)[k]), 0.4), -11, nome="uma pulseira")
poe(474.2, acorde([(0, NOTA(7)), (0.06, NOTA(12))], 0.6), -13, nome="para você")
for k in range(16): poe(474.7 + 0.11 * k, xilo(NOTA((0, 2, 4, 7, 9)[k % 5] + 12 * (k // 5 % 2)), 0.18), -14, pan=0.5 * (-1) ** k, nome="mais, mais, mais")
poe(477.45, borracha(140, 100, 0.5), -14, nome="o braço não dobra"); poe(478.6, toc(420, 0.09), -13, nome="bate no armário"); poe(479.4, faixa(vento(0.7, 900, 3200), 800, 5000), -22, nome="a orelha pega fogo"); poe(481.0, faixa(borracha(320, 480, 0.4), 300, 2600), -14, pan=0.3, nome="ela puxa o fio da manga"); poe(482.6, sininho(NOTA(5), 1.0), -17, pan=0.3, nome="ela guarda")
CRU[0] = False
