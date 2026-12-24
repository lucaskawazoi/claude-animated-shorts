# CENA 2 (32,8 a 69,9): a cidade que não corre. Valsa de padaria, e um som para cada regra: tic, moeda que cai, moeda que sobe, recibo.
trilha("c5f1b6e6de", em(2, 1, -0.35), em(2, 10, 0.1), 0.0, M + 3.5, 0.35, 0.25); trilha("c5f1b6e6de", em(2, 11, 0.05), fim(2, 11, 0.5), 33.0, M + 3, 0.2, 0.4)
ambr(em(2, 1, -0.3), em(2, 9, -0.1), -27)
# 2.1–2.2 o balão, os medidores, o cachorro
poe(em(2, 1, -0.2), vento(2.6, 160, 1600, 0.5), -16, nome="a câmera sobe com o balão"); poe(em(2, 1, 0.1), borracha(700, 900, 0.25), -19, nome="o balão range")
for i in range(6): tic(pal(2, 2, "medidor") + 0.42 * i - 0.1, -15, -0.5 + 0.2 * i)
for i in range(7): poe(pal(2, 2, "e") + 0.13 * i, faixa(ruido(0.09), 500, 3200) * np.exp(-T(0.09) / 0.03), -18, pan=0.2, nome="o cachorro arfa"); tic(pal(2, 2, "e") + 0.06 + 0.13 * i, -19, 0.2)
moe(pal(2, 2, "conta") + 0.1, -14, 0.1); moe(pal(2, 2, "ar") + 0.1, -14, 0.1, 1.1)
# 2.3 a margarida e a conta
poe(em(2, 3, 0.0), sopro(0.75), -13, nome="cheira a margarida"); poe(pal(2, 3, "sem") + 0.25, sininho(1318, 0.7), -19, nome="é de todo mundo"); trrr(pal(2, 3, "Mas") - 0.05, 22, 1.3, -12)
# 2.4 andar, correr
for i in range(3): tic(em(2, 4, 0.02) + 0.5 * i, -13); poe(em(2, 4) + 0.5 * i, passo(1.2), -16, nome="um passo")
moe(pal(2, 4, "barato") + 0.3, -14); pano(pal(2, 4, "Correr") - 0.15, 0.55, -13, -0.3)
for k, t in enumerate((pal(2, 4, "custa") - 0.1, pal(2, 4, "cinco") + 0.1)): poe(t, passo(0.8), -11, nome="correu"); moedas(t + 0.05, 0.7, -11, -0.2 + 0.4 * k, 1.0 + 0.08 * k)
poe(pal(2, 4, "por"), apito(520, 700, 0.25), -18, nome="fazendo a conta"); poe(fim(2, 4) - 0.1, passo(1.0), -17, nome="volta o pé")
# 2.5 rir custa vinte
r = pal(2, 5, "rá", 1, -0.05); B(r, "6115e03863", -9, corta=0.42, some=0.08, de=0.15); moedas(r + 0.08, 1.4, -10, 0.0, 1.08); poe(r + 0.36, estalo(0.08, 300, 2000, 0.02), -11, nome="a mão na boca do outro")
# 2.6 engole
poe(em(2, 6, -0.05), borracha(240, 460, 0.55), -15, nome="a bochecha enche"); B(em(2, 6, 0.1), "89e82501f1", -17, corta=0.5, some=0.15, de=0.6); glup(pal(2, 6, "ganha") - 0.12, -11)
w = pal(2, 6, "Plim"); poe(w - 0.1, acorde([(0, NOTA(24)), (0.07, NOTA(31))], 0.9), -9, nome="plim", heroi=True); moe(w + 0.16, -13)
# 2.7 o cobrador
poe(em(2, 7, 0.55), esfrega(0.5, 8, (700, 3400)), -17, nome="sacode a bolsinha"); poe(pal(2, 7, "moeda") + 0.3, toc(1900, 0.06, 0.6), -14, nome="cai um botão")
poe(pal(2, 7, "com") + 0.1, esfrega(0.9, 3, (400, 2400)), -17, nome="o fio do abajur arrasta"); poe(pal(2, 7, "com") + 0.25, toc(520, 0.1), -17, nome="bate no batente")
for i in range(3): poe(pal(2, 7, "cobrador") + 0.12 + 0.3 * i, esfrega(0.2, 5, (500, 3000)), -15, pan=0.15, nome="limpa a sola no capacho")
# 2.8 futebol andando
for i in range(4): poe(em(2, 8, 0.3) + 0.55 * i, passo(1.0), -17, pan=-0.3 + 0.2 * i, nome="o atacante, andando"); tic(em(2, 8, 0.33) + 0.55 * i, -17, -0.3 + 0.2 * i)
poe(pal(2, 8, "zero") - 0.1, tum(120, 0.2, 0.05, 0.4), -14, nome="a bola, devagarinho"); poe(pal(2, 8, "onze"), apito(900, 620, 0.5), -21, nome="a aranha desce")
# 2.9 a vela: tudo abafado, só a chama
poe(em(2, 9, 0.1), faixa(ruido(4.2), 300, 1500) * (0.6 + 0.4 * np.sin(T(4.2) * 9)), -30, nome="a chama"); poe(pal(2, 9, "sopra") - 0.25, sopro(0.3), -18, nome="ia soprar"); poe(pal(2, 9, "sopra") + 0.02, vento(0.2, 300, 2600, 0.7), -14, pico_em=0.13, nome="quatro mãos")
poe(pal(2, 9, "senta") + 0.05, tum(110, 0.25, 0.06, 0.4), -13, nome="sentam todos juntos")
for i in range(3): poe(pal(2, 9, "espera") + 0.42 * i, toc(1750, 0.05, 0.6), -17, nome="tique")
# 2.10 o suspiro
s = pal(2, 10, "suspirou"); poe(s - 0.75, sopro(0.6), -17, nome="o peito enche"); poe(s + 0.1, respira(1.2, 1.6), -9, nome="o suspiro", heroi=True); trrr(em(2, 10, 1.95), 22, 0.8, -10)
# 2.11 até hoje
trrr(em(2, 11, 0.0), 26, 1.5, -14, 0.2); moe(fim(2, 11) - 0.05, -12)
