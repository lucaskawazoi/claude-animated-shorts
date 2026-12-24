# Cena 14 (645,8–711,3 s): o guindaste. Tambor enquanto a cidade corre; tudo some em «Então não foi o motor»; volta em «Não sei!», com a orquestra. O *toc* da roda é seco, sozinho.
def geme14(a, b, db=-10, f0=96, f1=62): poe(a, borda(faixa(borracha(f0, f1, b - a), 38, 1300), 0.06, 0.12), db, nome="o guindaste geme")
def rangem14(a, b, db=-20):
    for k in range(int((b - a) / 0.9)): poe(a + 0.9 * k + 0.3 * _RT.random(), faixa(borracha(210 + 40 * _RT.random(), 170, 0.6), 90, 1800), db - 2 * _RT.random(), pan=0.5 * (-1) ** k, nome="corrente range")
VOA14 = Q("14.12", "voa") - 0.12; RISCA14 = Q("14.11") - 0.1; SOBE14 = Q("14.14", "começa") - 0.12; POUSA14 = Q("14.16", "chão") - 0.14; TOC14 = Qf("14.19") + 1.06; FREIA14 = Q("14.2", "freia") - 0.02
alto13(P("14.1a"), P("14.24b"), -30)
# o sofá
poe(P("14.1a", 0.05), tum(82, 0.5, 0.16), -5, nome="pof no sofá", heroi=True); poe(P("14.1a", 0.07), esfrega(0.3, 4, (150, 1400)), -13, nome="pof no sofá")
for s14, f14 in ((0.42, 210), (0.86, 250)): poe(P("14.1a", s14), mola(f14, 0.45, 0.35), -13, nome="a mola devolve")
rinariz(P("14.1b", 0.55), -11)
# o motorista
trilha(PIZZ, P("14.2a", 0.0), P("14.2c", 0.15), 14.0, M + 1, 0.05, 0.05); poe(P("14.2a", 0.1), catraca(20, 1.2, 420), -21, nome="motor do caminhão"); poe(P("14.2b", 0.05), xilo(NOTA(4), 0.5), -14, nome="no espelho")
for k in range(14): poe(P("14.2b", 0.03 + 0.085 * k), passo(0.95 + 0.2 * _RT.random()), -19 + 2 * _RT.random(), pan=-0.4 + 0.8 * _RT.random(), nome="a cidade corre")
poe(P("14.2c", 0.2), apito(520, 210, 0.5, vib=0.03), -15, nome="a nota morre"); poe(P("14.2c", 0.5), toc(420, 0.08, 0.7), -15, nome="o fone escorrega")
poe(FREIA14, borda(sum(np.sin(varre(np.linspace(f, 0.72 * f, int(0.85 * SR)))) / (k + 1) for k, f in enumerate((1180, 1765, 2390))) * np.linspace(0.4, 1, int(0.85 * SR)), 0.03, 0.1), -11, nome="freia", heroi=True); poe(FREIA14 + 0.72, tum(58, 0.5, 0.16), -7, nome="para")
# as geladeiras, e o tombo
trilha(TAMBOR, P("14.3a", 0.1), P("14.9", 0.12), 6.0, M + 7, 0.3, 0.5)
for k in range(9): poe(P("14.3a", 0.08 + 0.17 * k), toc(170 + 30 * (k % 4), 0.14, 1.4), -13 - 2 * _RT.random(), pan=-0.6 + 0.15 * k, nome="as portas batem palma")
rangem14(P("14.3a", 0.2), P("14.4"), -17); geme14(P("14.3b", 0.1), P("14.3c", 0.0), -7); poe(P("14.3b", 0.9), vento(1.0, 120, 900), -14, nome="duas rodas saem do chão"); trilha(PIZZ, P("14.3c", 0.1), P("14.4", 0.0), 18.0, M - 1, 0.05, 0.05)
geme14(P("14.4", 0.05), P("14.5", 0.0), -12, 88, 58); susto_geral(P("14.4", 0.1), -13)
# ele já está segurando
clang(P("14.5", 0.0), -3, 0.52); poe(P("14.5", 0.0), tum(48, 0.8, 0.26), -7, nome="ele segura", heroi=True); geme14(P("14.5", 0.35), P("14.6a", 0.4), -17, 70, 60)
poe(P("14.6a", 0.0), esfrega(0.2, 5, (200, 1900)), -14, nome="ela de joelhos no sofá")
for k in range(10): poe(P("14.6a", 0.1 + 0.11 * k), passo(0.95), -18 - 0.4 * k, pan=-0.5 + 0.1 * k, nome="a cidade chega")
for s14, n14 in ((0.98, 0), (1.3, 2)): poe(P("14.6b", s14), copo(NOTA(n14), 0.6), -19, nome="dois saquinhos no ar")
poe(P("14.7", 0.3), toc(1500, 0.04, 0.3), -17, nome="a conta passa"); poe(P("14.7", 0.62), toc(1300, 0.04, 0.3), -18, nome="a conta passa"); poe(P("14.8b", 0.1), vento(1.5, 90, 700), -14, nome="as vinte toneladas"); geme14(P("14.8b", 0.5), P("14.9", 0.0), -13, 74, 56)
# «Então não foi o motor.» Nada; só o vento e uma nota
poe(Qf("14.9") + 0.28, copo(NOTA(0), 1.3), -15, nome="ele entendeu", heroi=True); poe(Qf("14.9") + 0.62, 0.6 * respira(0.7), -20, nome="ele respira")
# você não larga
poe(P("14.10", 0.12), esfrega(0.14, 9, (300, 2600)), -11, nome="os dedos fecham"); poe(P("14.10", 0.3), tum(64, 0.4, 0.14), -10, nome="mais fortes"); geme14(P("14.10", 0.5), RISCA14, -13, 60, 72)
poe(RISCA14 + 0.1, faixa(ruido(0.62) * np.linspace(1, 0.5, int(0.62 * SR)), 900, 7000), -13, nome="os pés riscam", heroi=True); poe(RISCA14 + 0.72, faixa(ruido(0.66) * np.linspace(1, 0.3, int(0.66 * SR)), 700, 6500), -12, nome="os pés riscam"); geme14(RISCA14 + 0.1, RISCA14 + 1.5, -10, 84, 58)
for a14, b14, n14 in ((P("14.12a", 0.25), P("14.12b", -0.05), 13), (P("14.12b", 0.05), VOA14 - 0.05, 22)):
    for k in range(n14): poe(a14 + (b14 - a14) * k / n14, talher(1500 + 260 * (k % 2), 0.07), -17 + 6 * k / n14, pan=0.2 * (-1) ** k, nome="o parafuso chacoalha")
poe(VOA14, estalo(0.05, 900, 7000, 0.01), -6, nome="ploc", heroi=True); poe(VOA14, mola(620, 0.4, 0.4), -12, nome="ploc"); poe(VOA14 + 0.05, apito(900, 2100, 0.55, vib=0.01), -18, nome="voa"); poe(Qf("14.12") + 0.02, sopro(0.26), -12, nome="tchibum"); poe(Qf("14.12") + 0.02, toc(300, 0.14, 1.0), -11, nome="tchibum")
# «Você aguenta?»
poe(P("14.13", 1.5), esfrega(0.14, 7, (500, 3000)), -17, nome="a gravata"); geme14(SOBE14, SOBE14 + 1.5, -15, 52, 78); poe(SOBE14, vento(1.6, 200, 1600, 0.9), -17, nome="o pé sobe")
for k in range(5): poe(P("14.14b", 0.1 + 0.16 * k), toc(500 + 90 * k, 0.05, 0.4), -20, nome="o pé sobe")
poe(P("14.14c", 0.15), sopro(0.24), -15, nome="a Duda abre a boca"); poe(P("14.14c", 0.75), toc(900, 0.05, 0.5), -17, nome="e não troca")
# «Não sei!»: volta tudo
trilha("313846f581", P("14.15a", 0.05), TOC14 - 0.12, 24.0, M + 9, 0.08, 0.06); trilha(TAMBOR, P("14.16", 0.4), P("14.19b", 0.3), 6.0, M + 4, 0.1, 0.8)
poe(P("14.15b", 0.35), sininho(NOTA(7), 0.8), -15, nome="o professor sorri")
poe(POUSA14, tum(46, 0.8, 0.24), -3, nome="o pé volta", heroi=True); poe(POUSA14 + 0.02, estalo(0.12, 300, 3800, 0.03), -8, nome="o asfalto cede"); geme14(POUSA14 + 0.05, POUSA14 + 0.9, -12, 66, 52)
# uma mão, outra mão
for i14, s14, n14 in (("14.17a", 0.75, 0), ("14.17b", 0.45, 4), ("14.17c", 0.45, 7), ("14.18b", 0.35, 12)): poe(P(i14, s14), toc(230, 0.1, 1.1), -9, nome="mais uma mão"); poe(P(i14, s14), esfrega(0.16, 6, (300, 2400)), -14, nome="mais uma mão"); poe(P(i14, s14 + 0.03), xilo(NOTA(n14), 0.7), -13, nome="mais uma mão")
poe(P("14.18a", 0.0), sopro(0.45), -13, nome="o ônibus ajoelha")
for k in range(5): poe(P("14.18a", 0.3 + 0.24 * k), tum(78, 0.22, 0.07), -11, pan=0.2 * (-1) ** k, nome="os gigantes")
poe(P("14.18b", 0.55), sopro(0.16), -10, nome="pof das bochechas")
for k in range(26): poe(P("14.19a", 0.05 + 0.06 * k), toc(210 + 50 * _RT.random(), 0.09, 1.0), -17 + 2 * _RT.random(), pan=(-1) ** k * min(0.9, 0.06 * k), nome="a corrente chega nas margens")
ohh14 = ohh(1.1); poe(P("14.19a", 0.6), ohh14, -15, nome="as duas cidades puxam"); geme14(P("14.19a", 0.5), TOC14 - 0.4, -13, 58, 88)
poe(Qf("14.19") + 0.3, copo(NOTA(12), 0.9), -16, nome="a dobra dos dedos")
poe(TOC14, toc(190, 0.2, 1.6), -3, nome="toc: a roda encosta", heroi=True); poe(TOC14, tum(56, 0.4, 0.12), -8, nome="toc: a roda encosta")
# vento
poe(P("14.20", 0.4), toc(420, 0.07, 0.6), -15, nome="tira o fone"); poe(P("14.20", 0.95), toc(480, 0.07, 0.6), -15, nome="tira o fone"); passaro(P("14.20b", 0.35), -19)
for k in range(9): poe(P("14.22", 0.1 + 0.1 * k), esfrega(0.1, 6, (400, 2600)), -21 + 0.7 * k, pan=0.7 - 0.15 * k, nome="a onda de cabeças")
poe(P("14.23", 0.95), apito(1250, 760, 0.9, vib=0.06), -23, nome="uma folha cai, reta"); trilha(TANGO, P("14.24a", 0.0), P("15.1", 0.0), 0.0, M + 7, 0.05, 0.25)
for k in range(24): poe(P("14.24a", 0.08 + 0.022 * k + 0.02 * _RT.random()), toc(420 + 200 * _RT.random(), 0.05, 0.6), -14 - 3 * _RT.random(), pan=-0.7 + 1.4 * _RT.random(), nome="seguram o chapéu")
poe(P("14.24b", 0.25), toc(700, 0.05, 0.5), -14, nome="a touca do bebê"); poe(P("14.24b", 0.6), apito(420, 520, 0.14, vib=0.05), -17, nome="o pombo segura o ovo")
