# CENA 7 (448,3 a 517,5): a serenata desafinada a dez moedas por cabeça; a janela vazia, e a música some para não voltar. O PUM da cena 4 sem risada depois, a casa que se enche de volta num silêncio de televisão, e «plim».
def corda(f, d=1.4, brilho=0.5):
    """uma corda de náilon beliscada (Karplus-Strong)"""
    n = max(2, int(round(SR / f))); b = R.standard_normal(n); b = np.convolve(np.r_[b, b], np.ones(5) / 5, "same")[:n]; y = np.zeros(int(d * SR)); y[:n] = b; per = 0.996 - 0.002 * (1 - brilho)
    for k in range(n, len(y), n): z = y[k - n : k]; w = per * (0.5 * z + 0.5 * np.r_[z[-1], z[:-1]]); y[k : k + n] = w[: len(y) - k]
    return borda(faixa(y, 75, 4200), 0.0005, 0.25)
def violao(notas, d=1.4, rasga=0.022, seco=False):
    """o Breno: o acorde rasgado de cima para baixo"""
    y = np.zeros(int((d + 0.2) * SR))
    for i, s in enumerate(notas): c = corda(130.81 * 2 ** (s / 12), 0.16 if seco else d); a = int(i * rasga * SR); y[a : a + len(c)] += c[: len(y) - a] * (1.0 - 0.06 * i)
    return y
def canta(s, d=1.15, n=7, erra=0.0):
    """a rua cantando «ó» numa nota (semitons a partir do dó 3), cada um na sua afinação"""
    f = 130.81 * 2 ** (s / 12); return ohh(d, f * (0.965 + erra), f * 1.012, f * (0.99 + erra), n)
# 7.D1 a notícia anda de cabeça em cabeça, e todo mundo tira o chapéu
A7 = em(7, "D1", -0.3)
for i in range(4): poe(A7 + 0.3 + 0.36 * i, faixa(ruido(0.24), 1800, 6500) * np.hanning(int(0.24 * SR)) * (0.6 + 0.4 * np.sin(T(0.24) * 75)), -15, pan=-0.6 + 0.4 * i, nome="psst"); poe(A7 + 0.5 + 0.36 * i, vento(0.18, 300, 1800), -20, pan=-0.6 + 0.4 * i, nome="a cabeça vira")
Q7 = pal(7, "D1", "que") - 0.08; poe(Q7 + 0.1, vento(0.3, 220, 2600, 0.7), -13, pico_em=0.2, nome="todos de uma vez"); poe(Q7 + 0.72, vento(0.25, 300, 2200), -14, nome="tiram o chapéu"); poe(Q7 + 0.86, tum(150, 0.12, 0.03, 0.6), -15, nome="chapéus no peito"); poe(Q7 + 1.42, vento(0.22, 300, 1800), -18, nome="e põem de volta")
# 7.D2–D4 a serenata: batida de 0,604 s (a mão do Breno), uma nota da rua a cada duas; cada nota, dez moedas em fila
S7 = em(7, "D2", -0.2); P7 = 0.604; FIM7 = pal(7, "D5", "vem") - 0.1; ACORDES = [(0, 7, 12, 16, 19), (9, 16, 21, 24), (5, 12, 17, 21, 24), (7, 14, 19, 23)]; CANTO = [12, 16, 19, 16, 17, 21, 19, 14, 16, 12, 17, 19]
for i in range(int((FIM7 - S7) / P7) + 1):
    t = S7 + 0.05 + P7 * i; a = ACORDES[(i // 4) % 4]; some = np.clip((t - em(7, "D5", -0.3)) * 7, 0, 14)
    if i % 2 == 0: poe(t, violao(a[:1], 1.3), -14 - some, pan=0.25, nome="violão, o baixo")
    cobre(t + (0.0 if i % 2 else P7 / 2), violao(a[1:], 0.9), -11.5 - some, 3, pan=0.25, nome="violão")
    if i % 2 == 0 and i > 1: k = i // 2 - 1; cobre(t, canta(CANTO[k % 12], 1.22, 7, 0.03 * np.sin(k * 2.3)), -9.5 - some, 5, pan=-0.15, nome="a rua canta"); [poe(t + 0.09 * j, GRAO[(j + k) % 7], -19.5 - some, pan=-0.6 + 0.3 * j, nome="cantar custa") for j in range(5)]
# o menor segura a nota mais comprida, e não larga
n7 = pal(7, "D3", "Cada"); h7 = em(7, "D4", 0.1) - n7; t7 = T(h7); p7 = varre(659 * (1 + 0.012 * np.sin(2 * np.pi * 6 * t7) * np.clip(t7 / 0.6, 0, 1)) * (1 - 0.13 * np.clip((t7 - h7 + 0.22) / 0.2, 0, 1))); cobre(n7, borda(faixa(sum(np.sin(k * p7) / k ** 1.4 for k in range(1, 6)), 350, 1500) * (0.55 + 0.45 * t7 / h7), 0.08, 0.05), -11, 6, pan=0.1, nome="o Bento não larga a nota")
for i in range(9): risca9(em(7, "D4", 0.05) + 0.085 * i, -15 + 0.2 * (i % 3), -0.2)
poe(em(7, "D4", 0.95), esfrega(0.25, 4, (900, 5200)), -14, nome="vira o caderno"); poe(fim(7, "D4", 0.25), tum(170, 0.1, 0.03, 0.4), -17, nome="dá de ombros")
# 7.D5 a janela da Lia: a cortina, e mais nada. A música não volta nesta cena
pano(pal(7, "D5", "janela") + 0.35, 0.7, -15, 0.0, 250, 1500)
# 7.1 a mesma cadeira, o mesmo PUM
poe(em(7, 1, 0.45), toc(1980, 0.07, 0.7), -20, pan=0.5, nome="a colher da Lia"); SENTA7 = pal(7, 1, "senta") + 0.1; CAI7 = pal(7, 1, "lá") + 0.02; PUM7 = CAI7 + 0.56
poe(SENTA7, apito(420, 620, 0.2), -20, nome="o pulinho"); poe(SENTA7 + 0.36, borracha(300, 260, 0.12), -19, nome="senta no ar"); poe(CAI7 + 0.12, vento(0.44, 200, 2200, 0.8), -13, nome="some por baixo da mesa"); pum9(PUM7)
for i in range(3): poe(PUM7 + 0.1 + 0.21 * i, toc(1500 + 130 * (i % 2), 0.08, 0.8), -14 - 4 * i, pan=0.3 * (-1) ** i, nome="as tigelas")
# 7.2–7.3 ele espera a risada. O relógio da parede responde
poe(fim(7, 2, 0.32), toc(1750, 0.05, 0.6), -15, pan=0.3, nome="tique da parede"); poe(fim(7, 3, 0.35), toc(1750, 0.05, 0.6), -14, pan=0.3, nome="tique da parede")
pano(em(7, 4, 0.55), 0.3, -19)
# 7.7 a conta do tamanho de um selo, e os óculos
poe(pal(7, 7, "tão") + 0.05, catraca(3, 0.16, 2900), -16, nome="o recibo menor do mundo"); o7 = pal(7, 7, "óculos") - 0.25
for i in range(2): poe(o7 - 0.75 + 0.3 * i, esfrega(0.1, 9, (2500, 8000)), -21, nome="afasta, aproxima")
poe(o7 + 0.13, toc(1300, 0.06, 0.6), -14, nome="os óculos caem no nariz")
# 7.8 volta a cadeira, volta a televisão, volta o sofá: três baques, e um chapéu para cada
for i in range(2): poe(em(7, 8, 0.05) + 0.3 * i, passo(1.0), -18, pan=0.5 - 0.15 * i, nome="o carregador")
c7 = em(7, 8, -0.14) + 0.72; poe(c7, toc(380, 0.16, 1.3) + 0.6 * np.pad(tum(110, 0.15, 0.04, 0.5), (0, int(0.16 * SR) - int(0.15 * SR))), -11, pan=0.3, nome="a cadeira")
tv7 = pal(7, 8, "televisão") - 0.24; poe(tv7 + 0.72, tum(82, 0.35, 0.08, 0.4), -9, pan=0.4, nome="a televisão"); poe(tv7 + 0.86, clique(), -17, pan=0.4, nome="liga")
s7 = pal(7, 8, "sofá") - 0.24; poe(s7 - 0.05, esfrega(0.62, 3, (120, 900)), -14, pan=0.3, nome="o sofá arrasta"); poe(s7 + 0.64, tum(56, 0.5, 0.12, 0.35), -8, pan=0.1, nome="o sofá")
for q in (c7 + 0.12, tv7 + 1.0): poe(q, vento(0.2, 300, 2000), -19, pan=0.3, nome="o chapéu")
# 7.9–7.11 os quatro sentam juntos; a televisão fala sozinha, baixinho; e então nem ela
poe(em(7, 9, -0.1), tum(72, 0.35, 0.09, 0.4), -10, nome="sentam os quatro"); poe(em(7, 9, 0.0), mola(190, 0.5, 0.25), -16, nome="as molas")
TV7 = em(7, 10, -0.14); d7 = em(7, 11, -0.16) - TV7; k7 = T(d7); cobre(TV7, borda((0.5 * np.sin(2 * np.pi * 120 * k7) + 0.25 * np.sin(2 * np.pi * 240 * k7) + 0.3 * faixa(ruido(d7)[: len(k7)], 700, 2600) * (0.6 + 0.4 * np.sin(k7 * 9)))[: int(d7 * SR)], 0.15, 0.03), -24, 3, pan=0.6, nome="a televisão, sozinha")
# 7.12–7.16 a madrugada: grilo bem longe; ele acorda; «plim», o som mais delicado do filme, com o resto calado
G7 = bib("c31f8ca68e"); n7 = em(7, 13, -0.12)
cobre(em(7, 12, -0.1), borda(G7[: int((n7 - em(7, 12, -0.1)) * SR)], 0.8, 0.25), -29, 1, nome="grilo longe"); poe(pal(7, 12, "barulhinho") + 0.35, faixa(sininho(NOTA(24), 0.6), 200, 1800), -24, pan=0.3, nome="o barulhinho, do outro lado do sono"); pano(pal(7, 12, "acorda") + 0.1, 0.25, -21)
poe(pal(7, 13, "Plim") + 0.27, borda(acorde([(0, NOTA(24)), (0.09, NOTA(31))], 1.5), 0.006, 0.6), -12, nome="plim", heroi=True)
cobre(em(7, 14, -0.1), borda(G7[int(6 * SR) :][: int((em(8, 1, -0.45) - em(7, 14, -0.1)) * SR)], 0.8, 0.8), -29, 1, nome="grilo longe")
for i in range(3): poe(em(7, 14, -0.2) + 0.95 + 1.0 * i, sininho(NOTA((19, 21, 24)[i] + 5), 0.7), (-20, -20, -17)[i], nome="uma por uma")
for i in range(6): poe(em(7, 16, 0.15) + 0.36 * i, tum(170, 0.08, 0.02, 0.3), -21, pan=0.1 * i, nome="pé descalço, retinho")
pano(pal(7, 16, "feito") + 0.25, 0.4, -19, 0.4, 200, 1300)
