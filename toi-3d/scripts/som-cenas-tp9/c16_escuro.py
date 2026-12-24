# CENA 16 (1040,9 a 1079,1): o silêncio que a mãe escuta é silêncio mesmo. Um «pfff», «foi ela», «foi ele», e a mãe ri com a MESMA risada da Lia, num corpo maior. No fim, os três, até a risada ficar maior do que a casa.
def mae(d, j=0): return _roda([("eface3c1db", 0.76, 0.0, 1.85), ("860f2e53bd", 0.92, 0.15, 2.05), ("eface3c1db", 0.79, 0.7, 1.85), ("860f2e53bd", 0.96, 1.3, 2.05)], d, j)   # as mesmas gravações da Lia, mais graves
poe(pal(16, 1, "para") + 0.02, portao(0.22, 24, 34), -21, nome="a mesma tábua")
# «Não tem mais tic»: e não tem mesmo. Nada até a bochecha dela
P16 = em(16, 5); poe(P16 - 0.78, borracha(200, 330, 0.34), -17, pan=0.3, nome="a bochecha da Lia"); poe(P16 - 0.36, borracha(330, 470, 0.3), -14, pan=0.3, nome="não cabe")
sobT(fim(16, 5, 0.02), abafa(ri4(0.5, 0), 850), -9, 4, pan=0.35, nome="um monte de coberta"); poe(fim(16, 5, 0.14), abafa(ele(0, 0.74), 850), -10, pan=-0.35, nome="o outro"); poe(fim(16, 5, 0.1), estalo(0.06, 300, 1800, 0.014), -14, nome="a coberta sacode")
pano(fim(16, 6, 0.06), 0.28, -13, -0.3); poe(em(16, 7, -0.05), mola(240, 0.3, 0.3), -17, pan=-0.3, nome="pula sentado"); pano(fim(16, 7, 0.1), 0.28, -13, 0.3); poe(em(16, 8, -0.05), mola(270, 0.3, 0.3), -17, pan=0.3, nome="pula sentada")
# 16j o silêncio dela; a boca trava; 16k escapa
R16 = pal(16, 9, "ri") - 0.03; poe(em(16, 9, -0.62), borracha(170, 260, 0.36), -14, nome="a bochecha da mãe"); poe(em(16, 9, -0.2), borracha(260, 420, 0.24), -12, nome="não cabe")
SENTOU = pal(16, 10, "sentada") + 0.36; poe(R16 - 0.02, estalo(0.09, 260, 3000, 0.02), -11, nome="escapa", heroi=True); sobT(R16, mae(SENTOU - R16, 0), -4, 8, nome="a mãe ri", heroi=True)
for i in range(3): poe(pal(16, 10, "joelho") - 0.05 + 0.24 * i, tum(190, 0.1, 0.03, 0.6), -12, nome="a mão no joelho")
poe(SENTOU, tum(88, 0.38, 0.09, 0.5), -8, nome="cai sentada", heroi=True)
# 16m igualzinha à Lia: o mesmo riso, no mesmo compasso
sobT(em(16, 11, 0.12), ri4(em(16, 12, -0.12) - em(16, 11, 0.12), 0), -4.5, 8, nome="a Lia, igual", heroi=True); sobT(pal(16, 11, "Lia") + 0.45, ele(0, 0.76), -11, 4, pan=-0.35, nome="ele, vendo")
# 16n–p a mãe; depois os três; depois, maior do que a casa
FIM16 = 1079.13; G16 = fim(16, 12, 0.04); T16 = G16 + 3.96; apaga16 = lambda y, r=1.3: borda(y, 0.02, r)
sobT(pal(16, 12, "perguntam") - 0.1, apaga16(mae(FIM16 - pal(16, 12, "perguntam") + 0.1, 1)), [(em(16, 12), -8), (G16 + 0.1, -4), (T16, -5), (FIM16, -7)], 6, nome="a mãe ri", heroi=True)
sobT(T16 - 0.4, apaga16(ri4(FIM16 - T16 + 0.4, 1)), [(T16 - 0.4, -16), (T16 + 0.8, -6), (FIM16, -6)], 6, pan=0.4, nome="a Lia", heroi=True); sobT(T16 + 0.5, apaga16(ri_ele(FIM16 - T16 - 0.5, 0)), [(T16 + 0.5, -10), (T16 + 1.6, -5), (FIM16, -6)], 6, pan=-0.4, nome="e ele", heroi=True)
sobT(T16 + 1.6, apaga16(abafa(nivel(fita([("d2dbf3e680", 1.0, 0.6, 3.4), ("d2dbf3e680", 0.95, 0.9, 3.5)], 0.35)), 1400)[: int((FIM16 - T16 - 1.6) * SR)], 1.2), [(T16 + 1.6, -26), (FIM16 - 1.2, -11), (FIM16, -11)], 6, nome="maior do que a casa")
leito("0263f03d2c", T16, FIM16, 6.0, [(T16, -24), (T16 + 2, -17), (FIM16, -15)], 0.8, 1.3)
