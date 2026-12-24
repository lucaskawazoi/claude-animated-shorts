# Cena 11 (619,06–651,56 s): o topete no batente, a fila com potes, a conta do prefeito, três luzes que se apagam e o jantar de quatro pratos.
CRU[0] = 2
trilha("8ddcbf40ac", 619.0, 631.2, 0.0, M + 8, 0.3, 0.3); poe(619.0, faixa(borracha(120, 170, 0.18), 80, 1500), -16, nome="o topete dobra")
for k, a in enumerate((619.3, 619.9, 620.4, 620.9)): poe(a, tum(170 - 14 * k, 0.12, 0.035, 0.5), -11 + 0.5 * k, pan=-0.1, nome="cabelo no batente"); poe(a + 0.01, mola(300 + 40 * k, 0.25), -13, pan=-0.1, nome="cabelo no batente")
poe(621.2, faixa(esfrega(0.4, 5, (300, 2400)), 250, 3000), -13, nome="a Lia baixa com o rodo"); poe(621.6, vento(0.4, 260, 1900), -13, nome="ele passa")
poe(622.3, mola(420, 0.5, 0.6), -9, heroi=True, nome="o topete sobe de volta"); poe(622.36, faixa(sininho(1720, 0.7), 500, 6000), -14, pan=0.2, nome="o lustre")
for k in range(4): poe(622.6 + 0.24 * k, sininho(1500 + 120 * (k % 2), 0.25), -18 - 2 * k, pan=0.3 * (-1) ** k, nome="o lustre balança")
# a fila
cama("3c4163c922", 622.95, 629.4, -24, ent=0.2, sai=0.1); cama("d73036a5fb", 622.95, 629.4, -26, 200, 4000, ent=0.2, sai=0.1)
for k in range(6): poe(623.3 + 0.55 * k, estalo(0.05, 500, 4200, 0.009), -12 - 0.5 * (k % 2), pan=-0.3, nome="mais uma tampa"); poe(623.32 + 0.55 * k, xilo(NOTA((0, 2, 4, 5, 7, 9)[k]), 0.2), -17, pan=-0.3, nome="mais uma tampa")
for k in range(5): poe(625.25 + 0.3 * k, toc(500 + 160 * (k % 3), 0.07, 0.6), -15, pan=-0.6 + 0.3 * k, nome="o que cada um trouxe")
poe(626.95, borracha(130, 240, 0.8), -13, nome="o homem forte e a banana"); poe(628.15, estalo(0.09, 500, 4500, 0.02), -7, heroi=True, nome="a banana abre"); poe(628.3, ohh(0.75, 280, 380, 420, 7), -16, nome="ohhh")
# a conta do prefeito: a música para
for k in range(5): poe(629.5 + 0.17 * k, toc(1300 + 90 * k, 0.06, 0.6), -8 - 0.4 * k, pan=0.3 - 0.1 * k, nome="o ábaco")
poe(630.4, faixa(tum(210, 0.1, 0.03, 0.4), 90, 2000), -14, nome="bonequinho na mesa"); poe(630.75, faixa(tum(230, 0.1, 0.03, 0.4), 90, 2000), -14, nome="bonequinho na mesa"); trilha("7079b8db22", 631.2, 634.05, 0.0, M + 7, 0.1, 0.1)
for k in range(4): poe(631.45 + 0.14 * k, toc(760 - 50 * k, 0.07), -13, pan=-0.4 + 0.1 * k, nome="quatro de um lado")
poe(632.35, xilo(NOTA(12), 0.5), -10, pan=0.35, nome="um do outro"); poe(633.35, sopro(0.42), -7, heroi=True, nome="ele sopra os quatro")
for k in range(4): poe(633.62 + 0.09 * k, toc(900 - 120 * k, 0.06, 0.5), -14 - k, pan=-0.3 - 0.12 * k, nome="caem da mesa")
# três luzes: passos, um clique, escuro. Sem música
cama("c31f8ca68e", 634.0, 640.55, -31, 300, 7000, ent=0.1, sai=0.15)
for k in range(5): poe(634.2 + 0.24 * k, passo(0.8), -16, pan=-0.5 + 0.12 * k, nome="os bombeiros"); poe(634.32 + 0.24 * k, passo(1.9), -20, pan=-0.6 + 0.12 * k, nome="o cachorro atrás")
poe(635.05, panela(900, 0.25), -19, nome="a tigela dele")
for k, a in enumerate((635.4, 637.06, 639.65)): poe(a, clique(), -5, heroi=True, nome="a luz apaga"); poe(a + 0.02, tum(82 - 14 * k, 0.5, 0.14, 0.2), -8, nome="a luz apaga")
for k in range(4): poe(636.3 + 0.27 * k, passo(0.75), -16, pan=-0.05 * k, nome="o guincho")
poe(637.95, panela(1250, 0.2), -16, nome="a chave inglesa"); poe(638.4, faixa(ruido(0.12), 800, 5000) * np.hanning(int(0.12 * SR)), -17, nome="a chave inglesa"); poe(638.98, panela(240, 0.6), -7, heroi=True, nome="a porta de metal"); poe(639.0, tum(90, 0.35, 0.1, 0.5), -9, nome="a porta de metal")
# o jantar
cama("44d13a78c7", 640.45, 651.6, -26, ent=0.2, sai=0.15); trilha("c5f1b6e6de", 640.5, 646.3, 0.0, M + 8, 0.4, 0.25)
for k, a in enumerate((640.75, 641.15, 641.5, 642.05)): poe(a, sininho(1350 + 130 * k, 0.35), -13 - (0 if k == 3 else 2), pan=-0.4 + 0.27 * k, nome="quatro pratos")
for a in (643.15, 643.65, 644.0): poe(a, faixa(ruido(0.18), 300, 1800) * np.hanning(int(0.18 * SR)), -19, nome="as mãos sem lugar")
poe(644.8, toc(620, 0.08, 0.6), -14, nome="a concha"); poe(645.25, faixa(rola(0.3), 200, 2400), -18, nome="ele enche o prato dela"); poe(645.75, sininho(1420, 0.3), -15, nome="o prato na mesa")
# 646,3 a 648,2: só a panela
for k in range(9): poe(646.45 + 0.21 * k + 0.05 * (k % 3), tum(240 + 35 * (k % 4), 0.06, 0.018, 0.2), -20, pan=0.4, nome="só a panela borbulha")
poe(649.75, estalo(0.06, 500, 4200, 0.012), -12, nome="ele bate as mãos"); trilha("c5f1b6e6de", 649.4, 651.0, 8.0, M + 8, 0.2, 0.3); poe(651.15, sininho(NOTA(3), 0.7), -19, nome="a Lia viu o olhar")
CRU[0] = False
