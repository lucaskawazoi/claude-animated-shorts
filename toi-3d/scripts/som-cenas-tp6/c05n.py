# Cena 5 · planos novos: a mão da mãe e o calo de lápis. Ternura com uma mentira dentro
trilha("c27f926899", q("5n1", 0.1), W("5.7b", "que") - 0.05, 0.0, M + 3, 0.3, 0.1); trilha("c27f926899", q("5n5", 0.1), q("5n6", 2.0), 30.0, M + 3, 0.4, 0.4)
poe(W("5.7a", "pega") - 0.02, estalo(0.08, 350, 1800, 0.02), -13, nome="mão na mão", heroi=True); poe(W("5.7a", "igual") - 0.05, acorde([(0, 1318), (0.12, 1318)], 0.7), -15, nome="os dois calos")
poe(W("5.7b", "que") + 0.3, acorde([(0, 233), (0.03, 247)], 0.8), -13, nome="a mãe examina"); poe(W("5.7c", "lapis") + 0.02, xilo(622, 0.4), -14, nome="sininho torto"); poe(W("5.7c", "lapis") + 0.1, xilo(587, 0.4), -15)
for k in range(3): poe(W("5.7d", "conta") + 0.16 * k, acorde([(0, 520), (0.0, 1310)], 0.25), -15, nome="tapinha no ferro da ponte")
poe(W("5.7d", "estudioso") + 0.5, borracha(95, 140, 0.7), -16, nome="a ponte acha graça", heroi=True)
