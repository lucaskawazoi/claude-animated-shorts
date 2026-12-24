# Cena 3b (98,6–144,5 s): a quadra e a queda de braço. O tango afina, para em «Já começou?», e só volta em «Cupim».
A0 = Q("3.10") - 0.14; cama(DIA, A0, Q("3.26") - 0.1, -24, ent=0.05, sai=0.1)
passaro(A0 + 0.3, -17, 0.6); passaro(Q("3.12") + 1.2, -19, -0.5, 2)
trilha(TANGO, A0, Q("3.13") - 0.2, 21.0, M + 7, 0.1, 0.3)
poe(Q("3.11"), tum(58, 0.5, 0.16), -5, nome="o Caio, de baixo"); poe(Q("3.11", "oitava"), talher(1500, 0.3), -15, nome="as chaves"); poe(Q("3.11", "chegou") + 0.1, vento(0.4, 240, 1700, 0.6), -14, nome="a câmera sobe"); poe(Q("3.11", "ontem") + 0.1, mola(520, 0.4), -13, nome="a meia de urso")
for k in range(9): poe(Q("3.11", "unico") - 0.1 + 0.17 * k, vento(0.13, 700, 3200), -17, pan=0.6 * (-1) ** k, nome="que não, que não")
poe(Q("3.12", "segurando") + 0.3, borracha(330, 260, 0.3), -15, nome="aperta a bola")
for k in range(8): poe(Q("3.13") - 0.1 + 0.27 * k, passo(0.9), -14 + 0.4 * k, nome="passo"); clec(Q("3.13") - 0.02 + 0.27 * k, -19)
# o Caio ri: trombone de barriga
L15 = Q("3.15", "ri") - 0.1; poe(L15, trombone([(0.16 * k, 0.13, 150 - 8 * k, 120 - 8 * k) for k in range(5)], 0.95), -8, nome="o Caio ri")
B15 = Q("3.15", "ganha") - 0.12 + 0.42; poe(B15, tum(105, 0.3), 0, nome="o cotovelo na mesa", heroi=True); poe(B15 + 0.01, toc(330, 0.12, 1.4), -5, nome="o cotovelo na mesa"); poe(B15 + 1.35, estalo(0.06, 500, 3800, 0.015), -9, nome="as mãos se pegam")
trilha(PIZZ, Q("3.15", "ganha"), Q("3.17") - 0.1, 0.0, M + 7, 0.1, 0.1)
# a força sobe em três degraus
E17, E18, E19 = Q("3.17", "empurra"), Q("3.18"), Q("3.19"); FIMF = Q("3.20") - 0.42
poe(E17 - 0.1, borracha(110, 170, 0.8), -8, nome="empurra"); poe(E18, borracha(130, 230, 1.0), -6, nome="com as duas"); poe(E19, borracha(150, 330, 1.35), -5, nome="com o corpo inteiro")
poe(E18 + 0.1, toc(300, 0.1, 1.2), -10, nome="a outra mão"); rufa = rufo(FIMF - E17, 1.6); poe(E17, faixa(rufa, 120, 3800), -13, nome="rufo")
for k in range(9): poe(E19 + 0.15 + 0.14 * k, esfrega(0.12, 9, (900, 4200)), -11 + 0.4 * k, pan=0.3, nome="o tênis patina")
# 3.20: silêncio. Cai uma folha
F20 = Q("3.20"); poe(FIMF + 0.02, estalo(0.03, 1500, 7000, 0.004), -13, nome="para tudo"); X = Qf("3.20"); poe(X + 0.35, vento(0.35, 900, 2600), -19, pan=-0.3, nome="a folha"); poe(X + 0.75, vento(0.35, 900, 2400), -20, pan=0.3, nome="a folha"); poe(X + 1.2, estalo(0.03, 1200, 5000, 0.006), -17, nome="a folha pousa")
# encosta, como quem põe um ovo na mesa
D21 = Q("3.21") - 0.2; poe(D21 + 0.35, borracha(240, 170, 1.9), -15, nome="deita a mão dele"); poe(Q("3.21", "devagar") + 0.6, toc(700, 0.07), -10, heroi=True, nome="encosta")
RC = Q("3.22", "racha")
for k in range(7): poe(RC - 0.62 + 0.075 * k, estalo(0.05, 500, 6500, 0.008) + 0.6 * toc(760 - 40 * k, 0.05, 0.6), -10 + k, nome="a rachadura corre")
poe(RC, tum(75, 0.5, 0.14, 0.6), 0, heroi=True, nome="a mesa racha"); poe(RC, estalo(0.2, 250, 5000, 0.05), -3, nome="a mesa racha"); poe(RC + 0.05, faixa(borracha(90, 60, 0.7), 60, 900), -9, nome="as metades abrem"); poe(RC + 0.76, tum(66, 0.45, 0.13, 0.5), -2, pan=-0.3, nome="tomba"); poe(RC + 0.8, tum(72, 0.4, 0.12, 0.5), -3, pan=0.3, nome="tomba")
for k in range(9): poe(RC + 0.85 + 0.06 * k, estalo(0.03, 900, 6000, 0.005), -17 - k * 0.5, pan=0.5 * (-1) ** k, nome="pedrinhas")
# «Cupim»
poe(Q("3.23") - 0.14, apito(500, 1300, 0.16), -11, nome="ela surge"); poe(Q("3.23") + 0.02, sininho(NOTA(12), 0.5), -15, nome="a lupa"); trilha(TANGO, Q("3.23", "diz"), Q("3.26") - 0.2, 0.0, M + 9, 0.1, 0.1)
for k in range(3): poe(Q("3.24") + 0.62 + 0.24 * k, tum(170, 0.1, 0.03), -16, nome="que sim, que sim")
poe(Q("3.25") + 0.1, vento(0.3, 300, 1500), -16, nome="agacha")
for k in range(6): poe(Q("3.25") + 0.55 + 0.1 * k + 0.03 * (k % 2), toc(2300 + 90 * k, 0.025, 0.3), -20, nome="cupim nenhum")
# a mesa de cima: duas
C26 = Q("3.26") - 0.14; cama(CANT, C26, 144.6, -25, ent=0.05, sai=0.1); D = Q("3.26", "duas")
for k, t in enumerate((D - 0.05, D + 0.25)): poe(t, esfrega(0.22, 7, (400, 2600)), -12, pan=0.6 * (-1) ** (k + 1), nome="a cadeira chega"); poe(t + 0.2, toc(420 + 60 * k, 0.12, 1.3), -7, pan=0.5 * (-1) ** (k + 1), nome="a cadeira chega")
trilha("c5f1b6e6de", D, 144.5, 0.0, M + 8, 0.3, 0.2)
poe(Q("3.27") + 0.1, xilo(NOTA(9), 0.5), -14, pan=-0.3, nome="uma"); poe(Q("3.28") + 0.1, xilo(NOTA(4), 0.5), -13, pan=0.3, nome="outra"); assobia(Q("3.28") + 0.45, [(0, 0, 0.14), (0.17, 4, 0.12), (0.32, 2, 0.26)], -16, 0.4)
