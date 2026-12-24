# CENA 12 (767,3 a 855,8): o riso dele aparece nos buracos da fala, feito portão velho; sem música até «Pegou». O jantar e os quatro anos em violão; «Não pegou» e o placar vazio em silêncio; um piano quando ela ri COM ele; e a resposta dele sem nada embaixo.
def portao(d=0.4, f0=20, f1=46):
    """dobradiça enferrujada: gruda e solta"""
    t = T(d); u = t / d; g = np.maximum(0, np.sin(varre(f0 + (f1 - f0) * u))) ** 14; k = 1 + 0.25 * u; return borda(faixa(g * (np.sin(varre(610 * k)) + 0.8 * np.sin(varre(1190 * k)) + 0.5 * np.sin(varre(2380 * k))) + 0.05 * g * ruido(d)[: len(t)], 380, 4200), 0.02, 0.05)
def treme_bolo(t, n=5, db=-18):
    for i in range(n): poe(t + 0.08 * i, toc(1000 + 70 * (i % 3), 0.04, 0.5), db, pan=0.25 * (-1) ** i, nome="o bolo treme")
# 12a–c ninguém conhece esse som: o riso da 11 continua, por baixo da fala
sobT(em(12, 1, -0.02), ri_ele(fim(12, 1) - em(12, 1) - 0.9, 0), [(em(12, 1), -4), (pal(12, 1, "som"), -7), (fim(12, 1, -0.9), -11)], 8, nome="ele ri, pela primeira vez", heroi=True)
for i in range(5): poe(em(12, 1, 0.05) + 0.11 * i, toc(900 + 90 * i, 0.05, 0.5), -19, pan=-0.5 + 0.25 * i, nome="uma cabeça tomba")
poe(fim(12, 1, 0.05), portao(0.26), -9, nome="enferrujado"); poe(fim(12, 1, 0.2), ele(0, 0.74), -6, nome="e outro", heroi=True)
poe(fim(12, 2, 0.04), portao(0.32, 24, 60), -8, nome="o portão velho", heroi=True); poe(fim(12, 2, 0.3), ele(1, 0.78), -5, nome="é ele", heroi=True); treme_bolo(fim(12, 2, 0.32), 4)
# 12d a tabela: não tem preço
poe(pal(12, 3, "abre") + 0.05, esfrega(0.3, 4, (900, 4600)), -15, pan=0.3, nome="abre a tabela")
for w, k in (("Procura", 1), ("Procura", 2)): poe(pal(12, 3, w, k) + 0.1, esfrega(0.42, 4, (1500, 6000)), -16, pan=0.3, nome="a mão desce a lista")
poe(pal(12, 3, "página") + 0.15, esfrega(0.24, 2, (900, 5200)), -13, pan=0.3, nome="vira a página")
# 12e–f outro pfff, um rá, e a cara inteira abre
poe(pal(12, 4, "sai") - 0.02, abafa(ele(0, 0.8), 560), -13, nome="preso"); treme_bolo(pal(12, 4, "pfff") + 0.05, 6); poe(fim(12, 4, 0.04), ele(1, 0.74), -3, nome="RÁ", heroi=True)
r = pal(12, 5, "Rindo") - 0.42; sobT(r, ri_ele(pal(12, 6, "caneta") - r - 0.1, 0), [(r, -7), (fim(12, 5), -4), (em(12, 6), -6), (pal(12, 6, "caneta") - 0.1, -12)], 8, nome="ele ri", heroi=True)
# 12h a caneta. «Pegou», e depois dela, nada
for i, q in enumerate((0.12, 0.38, 0.54, 0.64)): poe(pal(12, 6, "cai") + q, toc(1700 + 60 * i, 0.06, 0.5), -10 - 2.5 * i, nome="a caneta quica")
poe(pal(12, 6, "mão") + 0.05, esfrega(0.5, 12, (2500, 8000)), -19, nome="e rola")
# 12j–m quando você tinha sete anos
leito("7c47827de5", em(12, 8, -0.15), em(12, 17, -0.02), 0.5, -21.5, 0.35, 0.08)
sobT(pal(12, 8, "riu") - 0.05, fita([("483142aff9", 0.95, 0.7, 1.05), ("483142aff9", 0.97, 2.25, 2.7), ("483142aff9", 0.95, 0.7, 1.05)]), -7, 5, nome="ele, com sete anos"); poe(pal(12, 8, "macarrão") + 0.1, borracha(500, 420, 0.35), -17, nome="o macarrão balança"); poe(fim(12, 8, 0.0), ele(1, 0.95), -9, nome="com sete anos")
sobT(pal(12, 9, "casa"), abafa(bib("d2dbf3e680"), 2400)[int(0.5 * SR) : int(2.3 * SR)], -10, 6, nome="a casa inteira")
# 12n–q o casaco
pes(pal(12, 10, "cobrador"), pal(12, 10, "casaco") + 0.1, 0.42, -16, 0.2, True, 0.75); chap(pal(12, 10, "casaco") + 0.55, -16, 0.3); poe(fim(12, 10, 0.12), tum(90, 0.35, 0.08, 0.5), -11, pan=0.3, nome="a porta fecha")
for i in range(3): poe(fim(12, 11, 0.02) + 0.17 * i, toc(1500 - 60 * i, 0.06, 0.6), -16 - 2 * i, nome="o cabide vazio balança")
poe(fim(12, 12, 0.08), tum(75, 0.4, 0.1, 0.2), -14, nome="a boca fecha")
for i in range(2): poe(fim(12, 13, 0.06) + 0.26 * i, tum(230, 0.1, 0.025, 0.4), -15, nome="tapinha no topete")
# 12t–w ela estuda a boca dele, e ri o mais alto que pode
poe(pal(12, 15, "coisa") + 0.05, borracha(260, 520, 0.3), -16, nome="empurra o canto para cima"); poe(pal(12, 15, "risada") + 0.32, apito(520, 200, 0.2), -13, nome="desce de volta"); poe(fim(12, 15, 0.12), sininho(NOTA(19), 0.6), -16, nome="a ideia")
for i in range(3): poe(pal(12, 16, "chegou") + 0.2 * i, passo(1.4), -16, nome="ela chega perto")
sobT(pal(12, 16, "riu") - 0.02, np.interp(np.arange(0, int(2.9 * SR), 1.12), np.arange(int(2.9 * SR)), ri4(2.9, 0)), -4, 7, pan=0.15, nome="a Lia, com quatro anos", heroi=True); pano(pal(12, 16, "alto"), 0.4, -15)
# «Não pegou.» Nada. Depois outro dia, e outro: cada vez menor
leito("7c47827de5", em(12, 18, -0.1), fim(12, 18, 0.45), 31.0, -23, 0.3, 0.4)
for i, (t, d) in enumerate(((pal(12, 18, "novo") + 0.38, 0.42), (pal(12, 18, "outro", 2) + 0.36, 0.36), (pal(12, 18, "outro", 3) + 0.3, 0.32))): sobT(t, ri4(d, (0, 3, 1)[i]), -8 - 2.5 * i, 4, pan=0.15, nome="ela tenta de novo")
# 12F vinte, quarenta, sessenta, a televisão, a escada, o sofá
for i, w in enumerate(("Vinte", "Quarenta", "Sessenta")): moedas(pal(12, "F1", w) + 0.32, 0.4 + 0.1 * i, -15 + i, -0.2 + 0.2 * i)
for i, (w, f) in enumerate((("televisão", 95), ("escada", 84), ("sofá", 72))): poe(pal(12, "F1", w) + 0.38, tum(f, 0.35, 0.08, 0.4), -12 + i, nome="vai embora")
poe(em(12, "F2", -0.42), esfrega(0.26, 2, (900, 5200)), -13, nome="vira a página do Teo")
# «Você nunca pôs isso no placar»: dois segundos sem nada, e a frase seguinte também
# 12G–L de mentira; de verdade; quatro anos
leito("35d4d9451e", em(12, 19, -0.05), em(12, 23, 0.35), 0.0, -21.5, 0.5, 0.6)
for i in range(3): poe(pal(12, 19, "mentira") + 0.34 + 0.2 * i, borda(ri4(0.14, 0), 0.004, 0.03), -11, nome="ha de papelão")
sobT(pal(12, 19, "engraçado") + 0.1, ri4(1.25, 1), -7, 7, pan=0.2, nome="esta é de verdade")
for i in range(2): poe(pal(12, 20, "diz") + 0.22 + 0.24 * i, tum(180, 0.14, 0.035, 0.4), -10, nome="um punho na barriga")
k = pal(12, 21, "ri"); sobT(k - 0.02, ri4(em(12, 23) - k + 0.1, 0), [(k, -6), (fim(12, 21), -4), (fim(12, 22), -6), (em(12, 23), -12)], 8, pan=0.3, nome="ela gasta COM ele", heroi=True); j = pal(12, 22, "ri"); sobT(j, ri_ele(em(12, 23) - j + 0.3, 2), [(j, -7), (fim(12, 22), -4), (em(12, 23), -9)], 8, pan=-0.25, nome="e ele ri da dela", heroi=True)
poe(fim(12, 22, 0.12), tum(120, 0.25, 0.06, 0.3), -12, nome="o bolo escorrega um andar"); treme_bolo(pal(12, 22, "risada"), 5, -19)
sobT(em(12, 23, 0.35), ri4(1.0, 4), -15, 5, pan=0.3, nome="sem ar"); poe(fim(12, 23, 0.03), ele(0, 0.76), -9, pan=-0.2, nome="um último rá")
# «Tem graça, Lia. Sempre teve.»: nada
