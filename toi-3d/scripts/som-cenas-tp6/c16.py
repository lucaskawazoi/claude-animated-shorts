# Cena 16 · tudo o que era de um passa a ser do outro. Pouca coisa e baixinha; a palma é a única pancada da cena, e é de carinho. O segredo não tem voz: tem a orelha se virando.
trilha("7079b8db22", q("16a1", 0.0), W("16.1", "nao") - 0.12, 0.0, M + 1.5, 0.1, 0.06); trilha("35d4d9451e", W("16.2", "mesmo") - 0.1, W("16.4", "entao") - 0.2, 0.0, M + 2.5, 0.5, 0.3); trilha("c27f926899", W("16.4", "diz") + 0.1, W("16.6", "esperando") - 0.1, 0.0, M + 2.5, 0.5, 0.3)
trilha("0f7a912ddb", q("16b6", 0.3), W("16.7", "presente") + 0.5, 0.0, M + 2.5, 0.6, 0.4); trilha("e91ac3544e", q("16d1", 0.1), W("16.8", "conta") - 0.15, 0.0, M + 2, 0.4, 0.4); trilha("c27f926899", q("16d3", 0.8), q("16d3", 2.55), 30.0, M + 2.5, 0.7, 0.5)
noite(q("16a1"), q("16b1"), -34, 0.3)
# 16a · a noite sem luta
poe(q("16a1", 0.05), rosna(0.55, 70, 60, 1.3), -15, nome="os dois em guarda, por costume"); poe(W("16.1", "nao") - 0.1, apito(620, 330, 0.4), -13, nome="o chinelo desce", heroi=True); poe(W("16.1", "nao") + 0.14, bafo(0.9, 1.6), -18, nome="as garras também")
for k in range(2): poe(q("16a1", 1.75 + 0.18 * k), toc(300 - 60 * k, 0.1), -16, nome="encostam no batente")
poe(q("16a2", 0.5), esfrega(0.32, 7, (2500, 8500)), -11, nome="um risco"); poe(q("16a2", 1.05), esfrega(0.32, 7, (2500, 8500)), -11, nome="o outro"); poe(W("16.2", "mesmo") - 0.05, sininho(1568, 1.0), -10, nome="o mesmo lugar", heroi=True)
poe(W("16.2", "tamanho") + 0.2, vento(0.12, 400, 2600, 0.9), -14); poe(W("16.2", "tamanho") + 0.32, estalo(0.1, 700, 5200, 0.014) + 0.5 * toc(420, 0.1), -4, nome="PALMA, de propósito", heroi=True)
# 16b · o banco
for k in range(6): poe(q("16b1", 0.2 + 1.9 * k), apito(2700 + 90 * (k % 3), 3300, 0.09), -27, pan=(-1) ** k * 0.6, nome="passarinho"); poe(q("16b1", 0.7 + 1.9 * k), tum(105, 0.14, 0.03, 0.5), -26, pan=0.4 - 0.15 * k, nome="bola longe")
poe(q("16b1", 0.35), apito(420, 640, 1.4), -20, nome="ela chega perto demais"); poe(q("16b1", 1.5), mola(700, 0.2), -13, nome="onde se põe o olho?"); poe(q("16b1", 2.1), toc(1300, 0.05, 0.4), -17)
poe(q("16b3", 0.35), mola(820, 0.45), -10, nome="o topete levanta", heroi=True); poe(q("16b3", 0.4), acorde([(0, 784), (0.1, 988), (0.2, 1175)], 0.8), -15)
poe(q("16b4", 0.12), apito(700, 300, 0.3), -14, nome="ela tomba"); poe(q("16b4", 0.42), tum(120, 0.16, 0.05, 0.3), -9, nome="no ombro", heroi=True); poe(q("16b4", 0.46), nhec(1.5, 0.3), -15, nome="ele congela feito nhec")
for k in range(3): poe(q("16b4", 0.9 + 1.7 * k), sopro(0.9), -21, nome="ela respira")
poe(q("16b5", 0.1), asas(0.6, 34), -15, nome="pombo vem"); poe(q("16b5", 0.72), toc(1250, 0.05, 0.5), -9, nome="pousa no topete", heroi=True); poe(q("16b5", 0.95), apito(420, 370, 0.15, vib=0.05), -18, nome="arrulha"); poe(q("16b5", 1.34), toc(1700, 0.03, 0.3), -19, nome="só o olho")
poe(q("16b6", 0.08), esfrega(0.3, 5, (700, 4000)), -16, nome="dobra uma"); poe(q("16b6", 0.58), esfrega(0.3, 5, (700, 4000)), -16, nome="dobra duas, com uma mão"); poe(q("16b6", 1.5), esfrega(0.25, 4, (300, 1900)), -13, nome="o casaco entra", heroi=True); poe(q("16b6", 1.75), acorde([(0, 659), (0.14, 880)], 1.0), -16, nome="o mesmo cuidado, devolvido")
# 16c · a luzinha
poe(q("16c", 0.2), vento(0.16, 500, 2600, 0.7), -16); poe(q("16c", 0.42), acorde([(0, 784), (0.1, 1046), (0.2, 1318)], 1.3), -10, nome="a luazinha, de laço", heroi=True); poe(W("16.7", "dele") + 0.3, toc(980, 0.06), -14, nome="mão com mão"); poe(W("16.7", "presente") + 0.45, apito(520, 700, 0.28), -17, nome="olha para o outro lado")
# 16d · a montanha escuta
for k in range(4): poe(q("16d1", 0.15 + 0.36 * k), esfrega(0.2, 6, (500, 2800)), -16, nome="ela escala")
poe(q("16d1", 0.72), toc(1500, 0.04, 0.3), -14, nome="um olho aberto"); poe(W("16.8", "sobe") + 0.2, mola(300, 0.28), -11, nome="senta no topo", heroi=True); poe(W("16.8", "sobe") + 0.6, toc(1300, 0.04, 0.3), -15, nome="os dois olhos")
poe(W("16.8", "conta") + 0.2, borracha(260, 520, 0.4), -12, nome="a orelha da meia sobe e vira", heroi=True); poe(W("16.8", "conta") + 0.62, sininho(2093, 0.5), -18)
# a boca dela se mexe e nós não ouvimos. O que se ouve é o rosto dele
for a, f in ((0.4, 988), (1.05, 784), (1.8, 1318)): poe(q("16d3", a), sininho(f, 0.9), -17, nome="o rosto muda")
