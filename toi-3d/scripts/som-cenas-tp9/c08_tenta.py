# CENA 8 (517,5 a 556,8): fazer a Lia rir é um serviço. Tango de quem vai desarmar uma bomba, que para no meio quando ela diz «Entendi». O resto é sala quieta, relógio e um grilo educado.
A8 = em(8, 1, -0.3); cama("b35088df71", A8 + 0.75, pal(8, 4, "Teo") + 0.3, 0.0, -21.5, 0.05, 0.05)
# 8.1–8.3 senta de uma vez, arruma o topete, aperta o olho, ensaia um sorriso
poe(A8 + 0.72, mola(260, 0.35, 0.35), -14, nome="senta feito porta que abre"); pano(A8 + 0.74, 0.3, -15)
for q in (1.2, 1.65): poe(A8 + q, tum(230, 0.1, 0.025, 0.4), -16, nome="topete em ordem")
poe(em(8, 2, 0.18), borracha(700, 780, 0.3), -19, nome="o olho aperta")
S8 = em(8, 3, -0.12)
for q, l, s in ((0.2, 0.22, 0), (1.12, 0.18, 120)): poe(S8 + q, borracha(260 + s, 560 + s, l), -14, nome="empurra a bochecha para cima"); poe(S8 + (0.88 if q < 1 else 1.74), apito(520, 170, 0.16, 0.8), -14, nome="cai tudo")
# 8.4 a piada, lida como bula de remédio: uma nota só
poe(em(8, 4, -0.05), esfrega(0.2, 5, (1200, 6000)), -17, nome="abre a folha"); cobre(em(8, 4, 0.12), trombone([(0.24 * i, 0.19, 233, 233 if i % 6 < 5 else 196) for i in range(9)], 2.4), -16, 5, pan=0.15, nome="lê a piada")
B(pal(8, 4, "do") + 0.5, "08d5bfb6c9", -14, corta=0.6, some=0.15)
# 8.5–8.6 «Entendi.» Dois educados, um relógio e um grilo
tq = lambda t, db=-15: poe(t, toc(1750, 0.05, 0.6), db, pan=0.35, nome="tique da parede")
tq(fim(8, 4, 0.28)); tq(fim(8, 5, 0.12), -16); cobre(fim(8, 5, 0.3), borda(bib("c31f8ca68e")[int(2 * SR) : int(2.36 * SR)], 0.02, 0.08), -13, 4, pan=-0.6, nome="um grilo")
F8 = pal(8, 6, "do") - 0.08; poe(F8 + 0.55, estalo(0.09, 300, 3500, 0.02) + 0.6 * toc(300, 0.09), -13, nome="fecha o caderno"); poe(pal(8, 6, "entendeu") - 0.1, apito(620, 330, 0.55), -19, nome="o topete desce um dedo"); tq(fim(8, 6, 0.2), -14)
# 8.7 cai. De novo, igualzinho. 8.8 na terceira, pof
def cadeira(t, db): poe(t - 0.3, vento(0.3, 220, 1700, 0.8), db - 8, nome="tomba feito estátua"); poe(t, tum(74, 0.4, 0.09, 0.4), db, nome="PUM da cadeira", heroi=True); poe(t + 0.02, toc(410, 0.2, 1.4), db - 5, nome="a cadeira", heroi=True); poe(t + 0.2, toc(520, 0.12), db - 11, nome="quica")
cadeira(em(8, 7, -0.14) + 0.8, -6); cadeira(pal(8, 7, "Duas") + 0.34, -6)
h8 = pal(8, 8, "almofada") - 0.02; poe(h8 - 0.3, vento(0.3, 220, 1700, 0.8), -14, nome="a mesma queda"); poe(h8, faixa(tum(95, 0.3, 0.07, 0.2), 50, 500) + 0.5 * faixa(ruido(0.3), 200, 1100) * np.exp(-T(0.3) / 0.06), -11, nome="pof"); poe(h8 + 0.1, sopro(0.35), -20, nome="a almofada murcha")
tq(fim(8, 8, 0.35), -15)
# 8.9–8.10 a consulta: o tango volta, só até o fim da pergunta
D8 = em(8, 9, -0.2); cama("b35088df71", D8, fim(8, 10, 0.05), 22.0, -21.5, 0.3, 0.06); ambr(D8, fim(8, 13, 0.6), -28, 3.0)
for i in range(3): poe(D8 + 0.1 + 0.34 * i, passo(1.05), -16, pan=-0.5 + 0.2 * i, nome="ele chega"); tic(D8 + 0.14 + 0.34 * i, -17, -0.5 + 0.2 * i)
for q in (1.2, 1.6): poe(D8 + q, tum(230, 0.1, 0.025, 0.4), -18, nome="topete: é assunto sério")
def funga(t, db=-12, pan=0.15): poe(t, faixa(ruido(0.1), 700, 4200) * np.exp(-T(0.1) / 0.035) + 0.25 * apito(520, 700, 0.1), db, pan=pan, nome="ri pelo nariz")
for i, q in enumerate((0.45, 0.62, 0.79)): funga(pal(8, 9, "que") - 0.06 + q, -11 - i); moe(pal(8, 9, "que") + 0.3 + q, -17, 0.2, 1.0 + 0.07 * i)
# 8.11–8.12 ela olha: sobe, desce, sobe. E desiste de contar
K8 = em(8, 11, -0.14)
for q, f0, f1 in ((0.2, 500, 900), (0.75, 900, 520), (1.1, 520, 980)): poe(K8 + q, apito(f0, f1, 0.28), -20, pan=0.15, nome="o olho da Duda")
poe(fim(8, 11, 0.0), borracha(380, 520, 0.36), -15, pan=0.15, nome="a boca treme sozinha"); poe(pal(8, 12, "explicar") + 0.35, sopro(0.25), -18, pan=0.15, nome="quase conta, desiste")
# 8.13 três sopros, três moedas, e ela vai embora andando
M8 = em(8, 13, -0.2)
for i, q in enumerate((0.22, 0.4, 0.58)): funga(M8 + q, -10 - 0.5 * i); moe(M8 + q + 0.5, -13, 0.25, 1.0 + 0.07 * i)
for i in range(3): poe(M8 + 1.0 + 0.34 * i, passo(1.2), -17, pan=0.3 + 0.2 * i, nome="a Duda sai"); tic(M8 + 1.04 + 0.34 * i, -18, 0.3 + 0.2 * i)
poe(fim(8, 13, 0.12), esfrega(0.3, 6, (2200, 8000)), -15, nome="ele cata as três")
