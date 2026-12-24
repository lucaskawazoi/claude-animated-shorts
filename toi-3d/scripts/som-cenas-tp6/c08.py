# Cena 8 · o dia três mil. De dia, piano quente; no pouso (8f1) a música cai no chão junto com ele; de noite, só grilo, ponteiro e um ronco.
trilha("d2bae705d0", q("8a", 0.5), q("8c1", 0.0), 20.0, M + 2, 0.4, 0.15); trilha("35d4d9451e", W("8.4", "ela") - 0.1, q("8f1", 0.2), 0.0, M + 4, 0.5, 0.05)
noite(q("8a"), q("8b1"), -34, 0.2); noite(q("8f1", 0.2), q("9a1"), -33, 0.4)
poe(q("8a", 0.0), bafo(1.8, 0.9), -22, nome="alguém embaixo da cama"); poe(q("8a", 0.28), apito(360, 620, 0.3), -15, nome="o dedo sobe"); poe(q("8a", 0.72), toc(900, 0.05, 0.6), -19, nome="pisca"); poe(q("8a", 0.95), borracha(560, 380, 0.4), -18, nome="reverência")
for k in range(3): poe(W("8.1", "hoje") + 0.27 + 0.433 * k, toc(1500 + 90 * k, 0.06, 0.5), -12, nome="palminha de dedo", heroi=k == 0)
# recreio: passarinho, bola longe, tênis no piso
for a, p in ((0.2, 0.6), (0.95, -0.5), (3.4, 0.5), (5.6, -0.6), (7.3, 0.4)): poe(q("8b1", a), apito(2700, 3300, 0.09), -26, pan=p, nome="passarinho"); poe(q("8b1", a + 0.14), apito(2900, 3400, 0.07), -27, pan=p)
for k in range(7): poe(q("8b1", 0.35 + 1.13 * k), tum(105, 0.14, 0.03, 0.5), -25, pan=-0.6 + 0.2 * (k % 5), nome="bola longe")
for k in range(6): poe(q("8b1", 0.12 + 0.25 * k), passo(1.05 - 0.04 * (k % 2)), -17, pan=0.6 - 0.1 * k, nome="a Duda chega")
poe(W("8.2", "senta") - 0.02, toc(300, 0.14, 1.3), -11, pan=0.2, nome="senta"); poe(W("8.2", "senta") + 0.03, mola(360, 0.22), -16, pan=0.2, nome="o banco balança")
poe(q("8b2", 0.14), toc(1300, 0.05, 0.4), -15, nome="um olho"); poe(q("8b2", 0.42), mola(880, 0.4), -9, nome="o topete levanta", heroi=True)
# o esforço: o olho seguro aberto na marra enquanto o dia corre
poe(q("8c1", 0.0), apito(1480, 1560, 1.9), -29, nome="olho seco"); poe(q("8c1", 0.1), vento(1.8, 160, 1100, 0.6), -19, nome="o sol passa por cima")
for k in range(5): poe(q("8c1", 0.42 * k), toc(1900 if k % 2 else 1600, 0.04, 0.35), -17, nome="o dia aos saltos")
for a in (0.55, 1.25): poe(q("8c1", a), borracha(520, 330, 0.12), -14, nome="a pálpebra cai"); poe(q("8c1", a + 0.17), mola(980, 0.18), -12, nome="e volta")
for a, p in ((0.04, 0.7), (0.2, 0.45), (0.37, 0.2), (1.18, -0.2), (1.32, -0.5)): poe(q("8c2", a), passo(0.8), -15, pan=p, nome="o Gil passa")
poe(q("8c2", 0.1), esfrega(0.3, 9, (1800, 6500)), -21, pan=0.4, nome="lápis"); poe(q("8c2", 0.55), acorde([(0, 659), (0.1, 880)], 0.6), -13, nome="levanta os olhos do caderno", heroi=True)
# a tangerina
poe(q("8d1", 0.05), esfrega(0.4, 7, (900, 4200)), -16, nome="descasca"); poe(W("8.4", "metade") + 0.02, estalo(0.12, 500, 5200, 0.022) + 0.5 * toc(520, 0.12), -7, nome="abre no meio", heroi=True)
for k in range(3): poe(W("8.4", "metade") + 0.1 + 0.05 * k, toc(2100 + 260 * k, 0.03, 0.3), -19, nome="pingo")
poe(W("8.4", "metade") + 0.12, esfrega(0.35, 4, (700, 3200)), -21, nome="o braço da Duda"); poe(W("8.4", "tangerina") + 0.37, apito(720, 1240, 0.24), -13, nome="mais um gomo"); poe(W("8.4", "tangerina") + 0.65, toc(980, 0.06), -14)
poe(q("8d2", 0.34), estalo(0.08, 900, 6500, 0.014), -10, nome="morde"); poe(q("8d2", 0.36), apito(1900, 900, 0.13), -15, nome="esguicho"); poe(q("8d2", 0.8), acorde([(0, 784), (0.09, 988), (0.18, 1175), (0.27, 1568)], 0.9), -12, nome="o sorriso")
for k in range(3): poe(q("8e", 0.1 + 0.55 * k), vento(0.42, 260, 1500, 0.4), -17, nome="passo no ar"); poe(q("8e", 0.15 + 0.55 * k), xilo(NOTA((4, 7, 12)[k]), 0.6), -13, nome="não encosta no chão")
# a conta
poe(q("8f1", 0.0), apito(900, 240, 0.24), -11, nome="cai um palmo"); poe(q("8f1", 0.24), tum(62, 0.5, 0.14, 0.5), -5, nome="o chão", heroi=True); poe(q("8f1", 0.26), toc(210, 0.16, 1.4), -10); poe(q("8f1", 0.55), apito(430, 250, 0.7), -18, nome="murcha")
poe(q("8f2", 1.15), esfrega(0.4, 4, (600, 3600)), -17, pan=0.4, nome="a Lia vira de costas")
poe(q("8g", 0.5), mola(230, 0.35), -13, nome="senta na beira"); poe(q("8g", 0.52), toc(260, 0.12, 1.2), -14); poe(W("8.8", "cama") + 0.32, sininho(1568, 0.7), -18, pan=0.4, nome="o gomo guardado"); poe(W("8.8", "chinelo") + 0.15, estalo(0.05, 600, 4500, 0.008), -13, nome="chinelo na mão")
# o relógio, ele; o relógio, ele
for k in range(5):
    if k != 1: poe(q("8h1", -0.6 + 0.5 * k), toc(1500 - 250 * (k % 2), 0.04, 0.4), -20, pan=0.3, nome="tique")
poe(W("8.9", "oito") - 0.05, toc(640, 0.1, 1.1) + 0.0, -6, nome="cinquenta e oito", heroi=True); poe(W("8.9", "oito") - 0.03, sininho(1175, 0.4), -20); poe(q("8h2", 0.24), mola(760, 0.18), -13, nome="arregala")
poe(W("8.10", "nove") - 0.05, toc(520, 0.13, 1.3), -4, nome="cinquenta e nove", heroi=True); poe(W("8.10", "nove") - 0.03, sininho(988, 0.5), -18); poe(q("8h4", 0.42), borracha(420, 240, 0.35), -16, nome="o olho pesa"); poe(q("8h4", 0.84), mola(620, 0.14), -15, nome="segura"); poe(q("8h4", 1.02), apito(380, 170, 0.32), -14, nome="a cabeça cai")
# o ronco
poe(q("8i1", 0.0), ronco(1.35), -12, pan=-0.4, nome="ronco atrás da parede")
for k in range(7): poe(q("8i1", 0.06 + 0.12 * k), toc(760 + 60 * (k % 3), 0.05, 0.6), -18, pan=0.5, nome="o retrato bate na parede")
poe(q("8i1", 1.0), acorde([(0, 523), (0.13, 659)], 0.7), -15, nome="a avó sorri"); poe(q("8i1", 1.2), sininho(2200, 0.25), -23, nome="dente no copo")
poe(q("8i2", -0.05), ronco(1.45), -7, nome="é ELE", heroi=True); poe(q("8i2", 0.86), apito(1100, 420, 0.24), -14, nome="o chinelo escorrega"); poe(q("8i2", 1.14), mola(300, 0.3), -12, nome="um dedo apara", heroi=True); poe(q("8i2", 1.4), esfrega(0.28, 5, (500, 2600)), -19, nome="desce devagarinho")
