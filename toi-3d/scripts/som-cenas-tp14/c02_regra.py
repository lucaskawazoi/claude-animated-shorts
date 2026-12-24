# Cena 2 (25,85–70 s): a pecinha que troca a palavra, a moça nova, ninguém deixa ele fazer força, a fila do time, nenhuma cadeira.
RB = Q("2.1", "robo"); O = Q("2.1", "orelha"); PL = Q("2.1", "plim")
cama(CANT, 25.75, Q("2.6") - 0.1, -26, ent=0.05, sai=0.2); trilha(TANGO, 25.8, PL - 0.1, 26.0, M + 8, 0.1, 0.05)
poe(RB, sininho(NOTA(2), 0.35), -15, nome="a bolinha azul sai"); poe(RB + 0.1, vento(1.2, 500, 2600, 0.7), -15, nome="a bolinha viaja"); poe(30.2, mola(620, 0.22), -9, nome="ploc: entra na orelha"); poe(31.12, vento(0.6, 300, 1500, 0.6), -13, nome="desce o tubo"); poe(31.88, catraca(18, 0.7, 1700), -11, nome="a pecinha gira")
plim(PL, -3); poe(33.0, trombone([(0, 0.16, 520, 640)], 0.9), -14, nome="a corneta solta a amarela"); poe(Q("2.1", "menino"), sininho(NOTA(9), 0.5), -14, nome="menino")
trilha(TANGO, Q("2.1", "menino") + 0.3, Q("2.4") - 0.2, 33.0, M + 7, 0.15, 0.1)
poe(Q("2.2", "pilha"), toc(700, 0.08), -13, pan=-0.4, nome="pilha"); poe(Q("2.2", "tomada") + 0.05, clique(), -12, pan=0.4, nome="tomada"); G2 = 36.42
susto_geral(G2, -9); poe(G2 + 0.25, vento(0.25, 500, 2600), -14, nome="a concha tampa a boca dela"); poe(G2 + 0.3, toc(1050, 0.1), -12, nome="a concha"); plim(38.74, -6)
for k, t in enumerate((36.88, 37.22, 37.58)): poe(t, toc(1500 - 160 * k, 0.05, 0.6), -13, pan=0.3, nome="a concha pinga")
RI = 40.74; poe(RI, trombone([(0.15 * k, 0.12, 330 - 10 * k, 300 - 10 * k) for k in range(4)], 0.8), -13, nome="ele ri por educação")
for k in range(5): poe(RI + 0.32 + 0.05 * k, trombone([(0.13 * j, 0.1, 210 + 40 * k - 8 * j, 190 + 40 * k) for j in range(5)], 0.8), -16, pan=0.35 * (k - 2), nome="todos riem também")
F4 = Q("2.4"); poe(42.92, vento(0.25, 300, 2400), -11, nome="seis mãos"); poe(43.14, toc(360, 0.12, 1.3), -9, nome="seis mãos no caixote"); clec(43.2, -11); poe(43.48, borracha(150, 240, 0.3), -14, nome="levantam o caixote"); tec(44.6, -12, 1.5, -0.2); poe(Q("2.5") + 0.15, esfrega(0.5, 6, (300, 2400)), -12, nome="levam a cadeira")
# jogar uma final
cama(DIA, Q("2.6") - 0.15, Q("2.10") - 0.12, -24, ent=0.2, sai=0.1); trilha("c5f1b6e6de", Q("2.6"), Q("2.7") - 0.2, 0.0, M + 8, 0.3, 0.3); B(Q("2.6", "jogar") + 0.1, "550774dd39", -17, corta=2.2, some=0.8); poe(Q("2.6", "final") + 0.1, tum(110, 0.25), -10, nome="chuta no sonho")
W7 = Q("2.7"); trilha(PIZZ, W7, Q("2.9") - 0.1, 6.0, M + 7, 0.1, 0.1)
for k in range(5): poe(W7 + 0.05 + 0.27 * k, passo(1.1 + 0.05 * k), -12, pan=0.5 - 0.25 * k, nome="um a menos na fila")
for i, (p, f) in enumerate((("bento", 640), ("voce", 480))): poe(Q("2.7", p), mola(f, 0.35), -12, pan=0.3 * (-1) ** i, nome="sobram dois")
poe(55.28, talher(900, 0.4), -9, pan=0.4, nome="o tapa na trave"); poe(55.48, palmas(0.8, 1500, 0.4), -17, pan=0.3, nome="palmas para a trave"); poe(Q("2.8") + 1.1, apito(700, 380, 0.4), -16, nome="acha que é fraco"); tec(57.25, -9, 1.45, 0.1); poe(Q("2.9", "contrario") + 0.05, tum(70, 0.5, 0.15), -3, nome="é o contrário", heroi=True); poe(Q("2.9", "contrario") + 0.12, borracha(120, 260, 0.45), -9, nome="o apito puxa"); poe(Q("2.9", "contar") + 0.1, apito(1900, 1500, 0.12), -13, nome="disfarça")
# a cantina: o vão fecha, a cadeira gruda
C = Q("2.10") - 0.12; cama(CANT, C, 70.1, -25, ent=0.05, sai=0.1); trilha(PIZZ, C, Q("2.12") - 0.1, 14.0, M + 6, 0.2, 0.2); poe(Q("2.10", "guarda") + 0.38, esfrega(0.2, 8, (300, 2000)), -9, nome="o vão fecha"); poe(Q("2.10", "guarda") + 0.42, tum(130, 0.16), -7, nome="o vão fecha")
for k in range(7): poe(Q("2.11") + 0.2 + 0.27 * k, toc(520 + 30 * (k % 3), 0.06), -17, pan=0.3, nome="a cadeira quer ir"); poe(Q("2.11") + 0.3 + 0.27 * k, talher(1300, 0.1), -20, pan=0.3, nome="a cadeira quer ir")
K = Q("2.12", "gruda") + 0.04
for k in range(9): poe(K - 0.95 + 0.1 * k, esfrega(0.09, 11, (500, 3600)), -15 + k, pan=-0.6 + 0.06 * k, nome="a cadeira vem de ré")
clang(K, 1, 1.25)
for k in range(5): poe(Q("2.12", "e", 1) + 0.05 + 0.24 * k, passo(1.0), -13, nome="vai embora com ela"); clec(Q("2.12", "e", 1) + 0.12 + 0.24 * k, -14)
passaro(Q("2.12", "embora") + 0.1, -14, 0.1, 3)
S13 = Q("2.13") - 0.12; poe(S13, vento(0.4, 300, 1500), -15, nome="de cima"); poe(Q("2.13", "nenhuma") + 0.5, xilo(NOTA(-3), 0.6), -13, nome="nenhuma"); poe(Qf("2.13") + 0.12, mastiga(2, 0.2), -13, nome="come em pé")
