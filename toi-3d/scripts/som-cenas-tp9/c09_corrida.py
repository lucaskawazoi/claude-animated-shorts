# CENA 9 (556,8 a 635,2): o relógio manda. Festa baixinho, tesoura, «Preparar.» no vazio, o relógio da guerra enquanto a Duda não chega, um buraco de silêncio na frase dele, e a largada para o lado errado.
A9 = em(9, 1, -0.3)
# 9.1–9.2 quatro anos: uma moeda de cada vez. Doze dias: uma metralhadora
cama("f07febb64a", em(9, 1, 0.1), em(9, 3, -0.35), 6.0, -21.5, 0.2, 0.05)
for i in range(5): moe(A9 + 0.28 + 0.62 * i, -14, 0.1 * (-1) ** i); poe(A9 + 0.34 + 0.62 * i, toc((1500, 1250)[i % 2], 0.05, 0.6), -18, nome="um dia, uma noite")
B9 = em(9, 2, -0.1); n9 = int((em(9, 3, -0.49) - B9) / 0.105)
for i in range(n9): poe(B9 + 0.3 + 0.105 * i, GRAO[(i * 3) % 7], -19 + 4 * i / n9, pan=0.3 * np.sin(i * 1.7), nome="a Lia enche")
poe(fim(9, 2, 0.12), tum(80, 0.3, 0.07, 0.4), -11, nome="cheio"); 
# 9.3 «Agora você corre.» Sem música
poe(pal(9, 3, "corre") - 0.1, esfrega(0.35, 7, (2500, 8000)), -18, nome="o tênis pesa"); poe(pal(9, 3, "ela") + 0.05, tum(110, 0.2, 0.05, 0.4), -17, nome="ele pega")
# 9.4–9.7 a cidade inteira, e ninguém fala; a banda tocando baixinho
D9 = em(9, 4, -0.3); cobre(D9, borda(abafa(bib("8248dd5bed"), 1500)[: int(4.8 * SR)], 0.6, 0.5), -21, 3, nome="a cidade cochicha"); poe(D9 + 0.2, vento(2.6, 140, 1300, 0.6), -19, nome="a câmera desce")
for i in range(4): poe(em(9, 5, 0.2) + 0.14 * i, toc(260 + 30 * i, 0.12, 1.2), -17, pan=-0.5 + 0.3 * i, nome="a arquibancada range")
P9 = pal(9, 5, "Tem", 2) - 0.1
for i, q in enumerate((0.35, 1.1)): poe(P9 + q, estalo(0.06, 500, 6000, 0.01) + 0.7 * apito(300, 900, 0.06), -8, pan=0.2 * (-1) ** i, nome="estoura uma"); poe(P9 + q + 0.12, vento(0.16, 300, 1900), -17, nome="a fila inteira olha")
F9 = pal(9, 5, "Tem", 3) - 0.1; cama("8ddcbf40ac", F9 + 0.1, em(9, 8, -0.2), 0.0, -22.5, 0.2, 0.05)
for i in range(5): poe(F9 + 0.25 + 0.997 * i, faixa(ruido(0.12), 900, 5200) * np.exp(-T(0.12) / 0.04) + 0.5 * tum(95, 0.12, 0.05, 0.1), -18, pan=-0.4, nome="tambor de vassourinha")
# 9.6 mil e duzentas pela fenda, e o ponteiro sobe
cobre(em(9, 6, 0.0), borda(bib("9b20a267a5")[int(0.1 * SR) : int(2.0 * SR)], 0.1, 0.3), -12.5, 5, nome="as moedas todas"); 
for i in range(9): tic(em(9, 6, 0.1) + 0.22 * i, -18)
N9 = pal(9, 6, "Mil") - 0.12
for i in range(7): poe(N9 + 0.14 * i, toc(1300 * 2 ** (i / 7), 0.05, 0.5), -15 + 0.5 * i, nome="o ponteiro sobe")
poe(N9 + 1.0, sininho(NOTA(24), 0.5), -14, nome="cheio"); poe(N9 + 1.02, catraca(6, 0.25, 2600), -19, nome="treme lá no fim")
# 9.7 nhec, nhec; a ponta pula fora; pop
G9 = em(9, 7, -0.14)
for i, q in enumerate((0.45, 0.88)): B(G9 + q, "53a7cf7487", -9 - i, corta=0.3, some=0.1); poe(G9 + q - 0.14, esfrega(0.14, 7, (1800, 7000)), -17, nome="nhec")
C9 = pal(9, 7, "e") - 0.06; poe(C9 - 0.32, borracha(700, 1100, 0.1), -12, nome="a ponta pula"); poe(C9 - 0.1, toc(700, 0.08), -17, nome="e rola"); poe(C9 + 0.05, borracha(200, 420, 0.42), -15, nome="o pé entra")
pop = pal(9, 7, "dedão") - 0.12; poe(pop, apito(260, 1300, 0.07) + 0.0, -9, nome="pop"); B(pop + 0.02, "596abf09f7", -13, corta=0.5, some=0.2, tom=1.25)
for i in range(3): poe(pop + 0.5 + 0.3 * i, toc(900 + 160 * (i % 2), 0.05, 0.6), -20, pan=0.4 * (-1) ** i, nome="o dedão olha em volta")
poe(fim(9, 7, 0.05), acorde([(0, NOTA(12)), (0.09, NOTA(19))], 0.6), -14, nome="serviu")
# 9.8–9.11 dez para as cinco: só o relógio da praça, um segundo de cada vez; e ele para em «Preparar.»
def praca(t, db=-12, k=0): poe(t, toc((560, 470)[k % 2], 0.16, 1.5) + 0.35 * toc(2100, 0.16, 0.4), db, nome="o relógio da praça")
t = em(9, 8, -0.15); i = 0
while t < em(9, 9, -0.1): praca(t, -12 if not any(l["a"] < t < l["b"] for l in _L.values()) else -16, i); t += 0.75; i += 1
poe(pal(9, 8, "levanta") + 0.05, vento(0.4, 250, 2400, 0.7), -15, nome="a mão sobe ao céu"); poe(pal(9, 8, "mão") + 0.1, vento(0.3, 200, 1300), -19, nome="cem queixos sobem")
coracao = lambda t, db=-10: (poe(t, tum(48, 0.22, 0.06, 0.05), db, nome="o coração"), poe(t + 0.17, tum(42, 0.22, 0.06, 0.05), db - 3, nome="o coração"))
coracao(fim(9, 9, 0.12), -9); coracao(pal(9, 10, "A") - 0.35, -11); coracao(fim(9, 10, 0.14), -9)
coracao(fim(9, 11, 0.16), -9); poe(fim(9, 11, 0.5), esfrega(0.16, 6, (2500, 8000)), -20, pan=0.3, nome="o saquinho de pipoca, sozinho")
# 9.12–9.14 um pontinho azul: tic, tic, tic, cada vez mais perto
W9 = em(9, 12, -0.05); cama("cdd41916c8", W9, pal(9, 19, "sempre") - 0.05, 20.0, -21.5, 0.4, 0.04, 0.6)
X9 = em(9, 14, -0.14); m = int((X9 - W9 - 0.3) / 0.27)
for i in range(m): t = W9 + 0.3 + 0.27 * i; u = i / m; poe(t, passo(1.25), -27 + 11 * u, pan=-0.8 + 0.7 * u, nome="a Duda, o mais depressa que dá"); tic(t + 0.03, -27 + 12 * u, -0.8 + 0.7 * u)
for i in range(16): poe(X9 + 0.35 + 0.092 * i, toc(1500, 0.03, 0.3), -22 + 0.25 * i, pan=0.3, nome="o braço do Gil treme")
f9 = fim(9, 14)
for i in range(3): poe(f9 + 0.12 + 0.24 * i, passo(1.15), -13, pan=-0.3 + 0.12 * i, nome="ela chega"); tic(f9 + 0.15 + 0.24 * i, -14, -0.3)
for i in range(2): poe(f9 + 0.86 + 0.3 * i, faixa(ruido(0.2), 500, 2600) * np.hanning(int(0.2 * SR)), -13, pan=-0.05, nome="sem ar")
# 9.15–9.20 o recado. A música cai em «Para sempre», e a frase dele fica sem nada em volta
poe(fim(9, 17, 0.02), tum(52, 0.5, 0.13, 0.15), -10, nome="cancelar"); poe(pal(9, 19, "sempre") + 0.02, tum(46, 0.7, 0.18, 0.1), -9, nome="para sempre", heroi=True)
# 9.21 lá no alto, a vassoura, a plaquinha, o relógio de bolso
H9 = em(9, 21, -0.2); cama("cdd41916c8", H9, fim(9, 24, 0.0), 50.0, [(H9, -22.5), (fim(9, 24), -20.5)], 0.3, 0.03, 0.6)
for i in range(3): poe(H9 + 0.1 + 0.571 * i, faixa(ruido(0.34), 1200, 6500) * np.hanning(int(0.34 * SR)), -19, pan=-0.3 + 0.2 * i, nome="varre a soleira")
poe(pal(9, 21, "cinco") + 0.1, toc(620, 0.1), -16, nome="vira a plaquinha"); poe(fim(9, 21, 0.1), clique(), -16, nome="fecha o relógio de bolso")
# 9.22–9.24 à direita, a festa; à esquerda, o vento
mur = lambda t, d, db, pan: cobre(t, borda(faixa(bib("8248dd5bed"), 250, 3200)[int(1.0 * SR) : int((1.0 + d) * SR)], 0.25, 0.3), db, 3, pan=pan, nome="a festa, à direita"); ven = lambda t, d, db, pan: cobre(t, vento(d, 150, 900, 0.5, 0.8), db, 3, pan=pan, nome="o vento na ladeira")
mur(em(9, 22, 0.0), 1.9, -14, 0.8); ven(pal(9, 22, "A", 3) - 0.1, 3.7, -13, -0.8); mur(em(9, 23, -0.1), 1.7, -13, 0.85); ven(em(9, 24, -0.1), 1.4, -12, -0.85)
coracao(fim(9, 24, 0.14), -8); coracao(fim(9, 24, 0.5), -7)
# 9.25 a largada: a mão desce feito machado, a rua estoura… e ninguém passa
J9 = em(9, 25); poe(J9 + 0.02, vento(0.24, 260, 4200, 0.6), -11, nome="a mão desce"); poe(J9 + 0.12, tum(62, 0.4, 0.1, 0.4), -8, nome="já", heroi=True); poe(J9 + 0.45, vento(0.6, 300, 4600, 0.35), -13, pan=-0.6, nome="ele já foi")
Z9 = em(9, 27, -0.24); cr = emenda([("d9114b61ea", 1.0, 0.7, 2.6), ("545f8f5e9f", 1.0, 0.0, 2.6)], 0.4); cr = cr[: int((pal(9, 26, "correr") + 0.35 - J9 - 0.5) * SR)]; cobre(J9 + 0.5, borda(cr * np.linspace(1, 0.45, len(cr)), 0.25, 0.12), -3, 10.5, nome="a cidade inteira comemora")
poe(em(9, 26, 0.12), vento(0.24, 260, 2600, 0.7), -14, pan=0.6, nome="todos olham para a direita"); poe(Z9 + 0.16, vento(0.24, 260, 3200, 0.7), -10, pan=-0.6, nome="e todos para a esquerda")
for i in range(5): poe(Z9 + 0.34 + 0.2417 * i, GRAO[i], -17 - 1.5 * i, pan=-0.8, nome="a corrida, já longe"); tic(Z9 + 0.33 + 0.2417 * i, -17 - 1.5 * i, -0.8)
B(fim(9, 27, 0.02), "6d33871ddd", -8, corta=0.4, some=0.12)
