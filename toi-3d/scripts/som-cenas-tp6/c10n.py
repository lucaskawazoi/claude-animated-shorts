# Cena 10 · planos novos: três mil risquinhos. A trilha só entra quando ele entende
trilha("0263f03d2c", q("10n1", 0.2), W("10.9c", "voce") - 0.1, 20.0, M + 4.5, 0.6, 0.12)
poe(q("10n1", 0.05), vento(1.1, 240, 1500, 0.6), -17, nome="a câmera desce")
_a, _b = q("10n2", 0.1), W("10.9a", "perdeu")
for k in range(12): poe(_a + (_b - _a) * (k / 12) ** 0.8, toc(1500 - 40 * k, 0.03, 0.4), -18 + 0.4 * k, pan=-0.5 + 0.08 * k, nome="um risquinho por noite")
poe(W("10.9b", "mil") - 0.05, acorde([(0, 118), (0, 236), (0, 354)], 1.0), -17, nome="o abajur zune"); poe(W("10.9b", "mil"), tum(48, 0.8, 0.12, 0.2), -10, nome="três mil", heroi=True)
poe(W("10.9c", "empatado") + 0.42, vento(1.0, 300, 1700, 0.5), -15, nome="vento seco"); poe(W("10.9c", "empatado") + 0.7, esfrega(0.4, 5, (1800, 6000)), -19, nome="uma folha")
