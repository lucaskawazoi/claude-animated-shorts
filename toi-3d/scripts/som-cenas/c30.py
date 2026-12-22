# Efeitos e trilha da cena 30 (980,83–1001,63). Instantes = corte do plano + o MESMO nome de cena30.tsx. É a cena 15 com o ombro certo:
# os mesmos sons, um palmo acima do chão. Picos: a mão no ombro (30.4, silêncio) e o pombo (30.8).
def passaro(t, d=0.5, db=-13, **k): poe(t, revoada(d), db, nome="asas do pombo", **k)
# ---------------- 30.1 os mesmos tripés
B(980.83, FEIRA, -25, corta=1.55, some=0.2); p = em(980.83); p(0.0, rufo(1.0, 0.6), -18, tom=1.25, nome="rufo num balde"); [p(0.3 + 0.12 * k, esfrega(0.1, 3, (900, 4200)), -17, nome="o lenço que não acaba") for k in range(4)]; [p(a + 0.28, passo(1.1), -17 + k // 2, pan=(-0.5, 0.5, -0.3, 0.3, -0.1, 0.1)[k], nome="costas") for k, a in enumerate((0.5, 0.62, 0.74, 0.86, 0.98, 1.08))]
poe(982.33, longe(bib(GENTE)[: int(1.4 * SR)], 420), -18, nome="a plateia, abafada"); p = em(982.33)
for k, a in enumerate((0.1, 0.5)): [p(a + 0.03 * i, borracha((250, 330)[i] + 60 * k, (600, 780)[i] + 90 * k, 0.15), -15, pan=(0.25, -0.25)[i], nome="pulam os dois") for i in (0, 1)]; p(a + 0.36, passo(1.5), -15, nome="caem"); p(a + 0.4, passo(1.9), -16, nome="caem")
p(0.92, balao(0.16), -15, pan=0.2, nome="bochecha cheia"); p(1.0, balao(0.13, 1.4), -16, pan=-0.2, nome="bochecha cheia, igual")
# ---------------- 30.2 de mão em mão
B(983.62, FEIRA, -28, corta=4.3, some=1.6); p = em(983.62); p(0.3, esfrega(0.4, 7, (500, 3000)), -16, nome="remexe o bolso"); p(0.92, junta(toc(1300, 0.06), 0.7 * esfrega(0.14, 5, (1500, 6000))), -13, nome="uma bolinha de papel")
[p(1.18 + 0.156 * k, esfrega(0.12, 3, (1400, 6000)), -15 - k, pan=-0.2, nome="alisa na coxa") for k in range(3)]; p(1.66, xilo(NOTA(7), 0.3), -15, nome="47"); p(2.36, vento(0.2, 600, 2000, 0.5), -20, nome="de mão em mão"); p(2.84, junta(sininho(1760, 0.6), 0.6 * sininho(2217, 0.5)), -11, nome="plim"); p(3.14, junta(tum(130, 0.18, 0.05), 0.6 * toc(500, 0.1)), -8, nome="tum, carimbou")
p = em(987.1); p(0.12, esfrega(0.2, 4, (1300, 6500)), -14, nome="abre em dois"); p(0.46, esfrega(0.24, 4, (1100, 6500)), -14, nome="abre em um")
# ---------------- 30.3 o desenho (a feira sumiu)
p = em(988.07); p(0.06, xilo(NOTA(12), 0.9), -18, nome="do mesmo tamanho"); p(0.95, toc(420, 0.06, 0.6), -22, nome="o polegar"); p(1.32, esfrega(0.7, 1, (700, 2800)), -19, nome="alisa a dobra gasta")
# ---------------- 30.4 a mão no ombro (silêncio)
p = em(990.63); p(0.08, bib("7bced92f66"), -20, corta=0.3, nome="a folha desce"); p(0.22, borracha(230, 130, 0.26), -16, nome="ele se abaixa"); p(0.86, xilo(NOTA(4), 0.6), -20, nome="se olham"); p(0.92, xilo(NOTA(7), 0.6), -20, nome="se olham")
p = em(991.99); p(0.43, junta(tum(78, 0.24, 0.07, 0.05), 0.5 * esfrega(0.12, 1, (300, 1600))), -14, nome="a mão pousa"); p(0.8, esfrega(0.2, 1, (300, 1500)), -22, nome="o pano do moletom")
# ---------------- 30.5 sobe
p = em(993.25); p(0.04, borracha(95, 185, 0.6), -13, nome="levanta"); p(0.06, mola(300, 0.8, 0.5), -17, nome="perna de bezerro"); [p(a, passo(1.0), -14, pan=x, nome="para um lado, para o outro") for a, x in ((0.3, 0.3), (0.55, -0.3), (0.86, 0.0))]; p(0.9, xilo(NOTA(12), 0.3), -15, nome="firmou")
B(994.45, FEIRA, -19, corta=1.9, some=0.6); p = em(994.45); [p(0.04 + 0.19 * k, sininho(NOTA((12, 16, 19, 16, 21, 19, 24, 28)[k]), 0.6), -14, nome="caixinha de música") for k in range(8)]; p(0.84, vento(0.2, 500, 2200, 0.5), -16, nome="ele tira a cartola"); p(1.2, sininho(2637, 0.4), -14, nome="pisca para ela")
# ---------------- 30.6 e 30.7
p = em(996.08); [p(a, junta(toc(520, 0.16, 1.7), 0.5 * tum(150, 0.12, 0.03, 0.2)), -7, nome="toc") for a in (0.6, 0.88)]; p(1.04, borracha(330, 560, 0.12), -17, nome="olha para cima"); p(1.36, xilo(NOTA(19), 0.4), -15, nome="aprovado")
poe(998.1, longe(bib(GENTE)[: int(1.38 * SR)], 500), -24, some=0.4, nome="a plateia, atrás do casaco")
# ---------------- 30.8 o pombo
poe(999.02, rufo(0.44, 0.7), -16, tom=1.25, nome="rufo num balde"); p = em(999.48); p(0.12, bib("c7fc403710"), -6, pico_em=0.1, tom=0.8, nome="POP da cartola"); passaro(999.64, 0.5, -10); passaro(1000.06, 0.55, -14, pan=0.2); p(0.24, ohh(0.7, 200, 270, 230), -13, nome="ohh"); p(1.0, ohh(1.0, 190, 300, 210), -9, nome="ohhh, desta vez para os dois"); p(1.14, bib("1dfdb0a212"), -11, corta=0.4, nome="pousa no topete"); p(1.34, arrulho(0.26), -14, nome="o de sempre"); B(1000.5, GENTE, -18, corta=1.2, some=0.5); p(1.16, palmas(0.95, 5200), -15, some=0.35, nome="palmas"); p(1.6, sopro(0.3), -24, nome="uma pena")
trilha("8d26a0409a", 980.9, 988.0, 0.4, M + 1, 0.3, 0.8)
trilha("35d4d9451e", 992.6, 994.4, 0.3, M + 1.5, 0.6, 0.3)
trilha("35d4d9451e", 996.2, 1001.6, 8.0, M + 2.5, 0.5, 0.4)
