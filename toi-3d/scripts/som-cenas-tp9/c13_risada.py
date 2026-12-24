# CENA 13 (855,8 a 883,1): a risada é a música. Um soluço, uma senhora, um vizinho, a porta, a ladeira; a batucada entra com o noivo e para no suspiro do professor Gil; a barriga da avó, uma chaleira, e a cidade inteira.
def mar(tom, de0, pan, a, b, curva, x=9):
    """uma camada de gente rindo, do segundo a ao b"""
    P = [("d2dbf3e680", tom, 0.55, 3.0), ("d2dbf3e680", tom * 1.05, 1.0, 3.5), ("d2dbf3e680", tom * 0.96, 0.7, 3.2)]; y = nivel(fita([P[(i + de0) % 3] for i in range(int((b - a) / 1.9) + 2)], 0.35), 0.6, 0.6)[: int((b - a) * SR)]; sobT(a, borda(y, 0.4, 0.08), curva, x, pan=pan, nome="a cidade ri")
def solta(t, i, d, db, tom=1.0, de=0.0, pan=0.0, x=7): sobT(t, borda(bib(i)[int(de * SR) : int((de + d * tom) * SR)], 0.008, 0.12), db, x, tom=tom, pan=pan, nome="ri " + i[:4])
hic = lambda t, db=-8, pan=-0.2: poe(t, apito(480, 980, 0.1, 0.6) + 0.5 * estalo(0.1, 500, 3000, 0.01)[: int(0.1 * SR)], db, pan=pan, nome="soluço")
S13 = pal(13, 7, "professor") - 0.35; FIM13 = em(14, 1, -0.2); VO = pal(13, 8, "som")
# 13a–c a senhora do soluço
hic(pal(13, 1, "senhora") + 0.42, -9); hic(pal(13, 1, "soluço") + 0.62, -8); poe(pal(13, 1, "soluço") + 0.7, borracha(210, 250, 0.09), -17, nome="a cadeira pula")
sobT(pal(13, 1, "olha"), ri4(em(13, 2) - pal(13, 1, "olha") + 0.4, 3), -9, 6, pan=0.25, nome="a Lia, no chão"); sobT(pal(13, 1, "olha") + 0.2, ri_ele(em(13, 2) - pal(13, 1, "olha") + 0.2, 1), -9, 6, pan=0.05, nome="ele, no chão")
hic(pal(13, 2, "pega") - 0.22, -9); solta(pal(13, 2, "pega") + 0.12, "4210232f9e", 1.45, -5, 0.96, 0.1, -0.3); solta(fim(13, 2, 0.1), "2d06d94d24", 1.3, -7, 1.0, 0.0, 0.1); solta(fim(13, 2, 0.42), "789c9a1349", 1.0, -8, 1.0, 0.2, 0.5)
# 13d a porta, a ladeira, o noivo, a noiva
leito("3a96b21283", em(13, 3, -0.12), S13, 0.0, -21, 0.05, 0.06); poe(em(13, 3, -0.6), vento(3.6, 180, 2600, 0.45), -15, pico_em=0.5, nome="a risada sai pela porta")
CID = [(em(13, 3, -0.6), -26), (em(13, 3), -17), (em(13, 4), -13), (em(13, 5), -11), (em(13, 6), -9.5), (S13 - 0.2, -8), (S13 + 0.15, -26), (VO, -26), (fim(13, 8, 0.1), -15), (fim(13, 9), -8), (FIM13 + 0.25, -6)]
mar(1.0, 0, -0.5, em(13, 3, -0.6), FIM13, CID); mar(0.9, 1, 0.5, em(13, 4, -0.2), FIM13, [(t, d - 1.5) for t, d in CID]); mar(1.12, 2, 0.0, em(13, 6, -0.3), FIM13, [(t, d - 2.5) for t, d in CID])
solta(pal(13, 3, "pega") + 0.12, "57ea7aecf4", 0.9, -6, 0.9, 0.0, -0.3); solta(pal(13, 3, "pega", 2) + 0.2, "d1d6001efd", 1.3, -6, 1.05, 0.2, 0.35)
# 13e o Teo ri na hora; e o gol, no gol vazio
solta(pal(13, 4, "hora") + 0.12, "2813ce45c9", 0.85, -5, 1.05, 0.0, -0.2); poe(pal(13, 4, "cheio") + 0.28, tum(120, 0.2, 0.05, 0.4), -12, pan=0.4, nome="a bola, sozinha"); poe(fim(13, 4, 0.06), faixa(ruido(0.3), 900, 5200) * np.exp(-T(0.3) / 0.08), -14, pan=0.4, nome="a rede")
# 13f a dona Nora, à vista
poe(pal(13, 5, "dona") + 0.12, tum(130, 0.2, 0.05, 0.6), -11, nome="o tapa na bancada"); moedas(pal(13, 5, "dona") + 0.14, 0.6, -13); solta(pal(13, 5, "ri") + 0.05, "bd2e2fe146", 1.7, -5, 1.0, 0.18, -0.2)
# 13g a Duda, de boca aberta; e as três
q = pal(13, 6, "ri") + 0.05; solta(q, "059b758c69", 2.6, -5, 0.85, 1.25, 0.1); 
for i, (c, tom, de) in enumerate((("eface3c1db", 0.93, 0.0), ("860f2e53bd", 1.12, 0.2), ("2813ce45c9", 1.2, 0.0))): solta(fim(13, 6, -0.25) + 0.12 * i, c, 0.62 - 0.1 * i, -7, tom, de, -0.5 + 0.5 * i)
# 13h o professor suspira. De graça. Duas vezes
s = pal(13, 7, "suspira"); poe(s - 0.55, sopro(0.5), -17, nome="o peito enche"); poe(s + 0.42, respira(0.62, 1.5), -7, nome="o suspiro", heroi=True); poe(fim(13, 7, 0.02), respira(0.68, 1.35), -6, nome="e outro, porque quis", heroi=True)
# 13i a barriga dá um pulinho, outro… e sai uma chaleira
for i, w in enumerate(("barriga", "avó", "finalmente")): poe(pal(13, 8, w) + 0.12, tum(230 - 20 * i, 0.12, 0.03, 0.3), -13 + i, nome="a barriga pula")
def chaleira(d, f0=880, f1=2050):
    t = T(d); u = t / d; f = f0 * (f1 / f0) ** np.clip(1.5 * u, 0, 1) * (1 + 0.035 * np.sin(2 * np.pi * 6.5 * t)); am = 0.72 + 0.28 * np.sin(2 * np.pi * 6.5 * t + 1); p = varre(f); return borda((np.sin(p) + 0.25 * np.sin(2 * p) + 0.35 * faixa(ruido(d)[: len(t)], 1800, 6500)) * am, 0.08, 0.1)
sobT(VO + 0.12, chaleira(FIM13 - VO - 0.12), [(VO, -13), (fim(13, 8, 0.05), -8), (fim(13, 9), -8), (FIM13, -10)], 9, nome="a avó: uma chaleira", heroi=True); solta(fim(13, 9, 0.02), "add6daeeb3", 0.75, -8, 1.0, 0.0, -0.1); sobT(fim(13, 9, -0.1), ri4(FIM13 - fim(13, 9, -0.1), 0), -8, 6, pan=0.4, nome="a Lia, no meio de todos")
