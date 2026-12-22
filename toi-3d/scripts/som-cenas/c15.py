# Efeitos e trilha da cena 15 (499,90–547,16). Instantes = corte do plano + o MESMO nome de cena15.tsx e cena15b.tsx.
# O som conta a altura: a feira some um barulho por vez até sobrar o vento; as palmas chegam lá em cima do tamanho de um grilo.
# Picos: o grito (15.8) e a mão no ar (15.17, silêncio). A música só volta nas palmas raladas (15.15).

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def longe(y, f=1400): return faixa(np.asarray(y, float), 60, f)
def violininho(d=0.9, f=1318):
    """violino bem pequeno: agudo, com vibrato, choroso"""
    t = T(d); v = f * (1 + 0.012 * np.sin(2 * np.pi * 6.2 * t) * np.clip(t / 0.25, 0, 1)) * (1 + 0.06 * np.clip((t - 0.45 * d) / (0.2 * d), 0, 1)); p = varre(v); return borda(faixa(sum(np.sin(k * p) / k for k in range(1, 9)), 900, 7000) * (0.5 + 0.5 * np.clip(t / 0.3, 0, 1)), 0.08, 0.16)
def gritinho(d=0.8):
    """grito de menina, que o vento leva: vogal aberta, trêmula, some no ar"""
    t = T(d); u = t / d; f = 760 * (1 + 0.34 * np.clip(u / 0.12, 0, 1) - 0.2 * u) * (1 + 0.035 * np.sin(2 * np.pi * 9.5 * t)); p = varre(f); y = sum(np.sin(k * p) * (1.0 / k ** 0.6) for k in range(1, 7)); a = faixa(y, 900, 1500) * 1.3 + faixa(y, 1700, 3600) + 0.1 * faixa(ruido(d)[: len(t)], 2000, 7000); a = pico(a) * np.where(u < 0.7, 1, (1 - u) / 0.3); e = np.zeros(len(a) + int(0.34 * SR)); e[: len(a)] += a; e[int(0.17 * SR) : int(0.17 * SR) + len(a)] += 0.3 * faixa(a, 300, 2600); e[int(0.33 * SR) : int(0.33 * SR) + len(a)] += 0.14 * faixa(a, 300, 1800); return borda(e, 0.012, 0.12)
def drone_(d, f0, f1):
    t = T(d); f = f0 * (f1 / f0) ** (t / d) * (1 + 0.012 * np.sin(2 * np.pi * 7 * t)); p = varre(f); return borda(faixa(sum(np.sin(k * p + k) / k ** 0.7 for k in range(1, 10)) * (0.7 + 0.3 * np.sin(2 * np.pi * 31 * t)), 150, 5200), 0.06, 0.08)
def trovao(f=1.0): return junta(0.9 * tum(46 * f, 0.4, 0.13, 0.2), 0.8 * faixa(ruido(0.34), 40, 260) * np.exp(-T(0.34) / 0.1))


FEIRA, GENTE, VENTO = "9287f20b9e", "d73036a5fb", "5863e28e52"
# ---------------- 15.1 em volta do mágico
B(499.9, FEIRA, -24, corta=3.15, some=0.12); p = em(499.9); p(0.0, rufo(1.15, 0.6), -17, tom=1.25, nome="rufo num balde"); [p(0.34 + 0.13 * k, esfrega(0.1, 3, (900, 4200)), -15 + k // 3, nome="o lenço que não acaba") for k in range(6)]; [p(a, passo(1.1), -19, pan=q, nome="para para ver") for a, q in ((0.1, -0.5), (0.24, -0.4), (0.5, 0.5), (0.62, 0.6))]
p = em(501.19); p(0.0, vento(0.7, 240, 1900, 0.7), -15, nome="sobe"); B(501.19, GENTE, -17, corta=1.86, some=0.1); p(0.1, pingos(1.4, 70, (240, 620), 21), -17, nome="duzentas pessoas chegando"); p(1.24, longe(ohh(0.7), 2400), -16, nome="ohhh"); p(1.5, vento(0.4, 1900, 300, 0.7), -12, nome="mergulha")
# ---------------- 15.2 só costas (abafado)
poe(503.07, longe(bib(GENTE)[: int(1.86 * SR)], 420), -17, nome="a plateia, abafada"); p = em(503.07)
for k, a in enumerate((0.36, 0.92)): p(a, borracha(260 + 60 * k, 620 + 90 * k, 0.16), -14, nome="pula"); p(a + 0.2, xilo(NOTA((12, 14)[k]), 0.25), -15, nome=("a ponta da cartola", "um guarda-chuva")[k]); p(a + 0.4, passo(1.5), -14, nome="cai: costas")
p(1.42, balao(0.18), -14, nome="bochecha cheia")
# ---------------- 15.3 o cadarço e os olhos
B(504.92, FEIRA, -27, corta=3.4, some=0.2); p = em(504.92); p(0.02, vento(0.3, 900, 200), -17, nome="um tênis do tamanho de um caminhão")
for a in (0.5, 1.0): p(a, junta(bib("384439e3a8")[int(0.4 * SR) : int(0.75 * SR)], 0.8 * borracha(130, 190, 0.2)), -15, nome="puxa a corda"); p(a + 0.03, junta(sininho(1046, 0.6), sininho(1318, 0.5)), -11, nome="sino de brinquedo"); p(a + 0.05, tum(58, 0.3, 0.09), -14, nome="o bico do tênis bate")
p = em(506.59); p(0.14, esfrega(0.2, 3, (900, 4600)), -16, nome="a cartola no peito"); p(0.42, violininho(0.85), -15, nome="um violino bem pequeno"); [p(0.5 + 0.13 * k, xilo(NOTA((12, 16, 19, 24, 28)[k]), 0.25), -18 + k, nome="os olhos crescem") for k in range(5)]
p = em(507.9); p(0.06, bib("be4a18a835"), -13, corta=0.75, some=0.3, nome="derreteu")
# ---------------- 15.4 e 15.5 o elevador
p = em(508.36); p(0.0, xilo(NOTA(7), 0.25), -18, nome="braços para o alto"); p(0.84, vento(0.5, 200, 900, 0.6), -13, nome="dois dedos entram")
p = em(509.72); p(0.28, bib("d80ad29ba4"), -13, corta=0.5, nome="a blusa estica"); p(0.5, bib("eface3c1db"), -11, corta=1.6, some=0.4, nome="ela ri"); p(0.52, apito(320, 620, 0.9), -17, nome="elevador")
p = em(511.14); p(0.0, vento(1.6, 260, 1300, 0.6), -13, nome="sobe, sobe"); p(0.2, junta(bib("2584d99476")[: int(0.5 * SR)], 0.4 * ruido(0.4)), -20, nome="os toldos"); p(0.62, revoada(0.5), -14, pan=0.2, nome="passa um pombo"); p(1.06, sininho(880, 0.4), -20, nome="a antena")
B(509.72, FEIRA, -24, corta=1.6, some=0.8); B(511.4, GENTE, -31, corta=1.6, some=1.0); B(511.3, VENTO, -24, corta=8.9, some=0.4); p = em(512.8); p(0.16, junta(toc(420, 0.08), 0.6 * tum(120, 0.15, 0.04)), -14, nome="pousa"); p(0.72, bib("93149ad970"), -11, corta=0.7, nome="olha entre os pés"); [p(a, toc(1900, 0.03, 0.4), -18, nome="só os olhos se mexem") for a in (1.08, 1.28)]
# ---------------- 15.6 um pontinho
p = em(514.32); p(0.36, longe(palmas(1.0), 900), -27, nome="palmas do tamanho de um grilo"); p(0.9, longe(ohh(0.5), 700), -30, nome="ohh, de longe")
p = em(515.71); p(0.02, vento(0.3, 220, 900, 0.8), -11, nome="o dedo entra"); p(0.34, tum(70, 0.3, 0.09), -13, nome="tapou a praça"); p(0.62, balao(0.1), -22, nome="desiste")
# ---------------- 15.7 o drone
p = em(516.79); p(0.0, drone_(0.95, 96, 176), -12, pan=0.5, nome="um helicóptero"); p(0.95, drone_(1.28, 176, 184), -12, pan=0.35, nome="para na frente dela"); p(0.97, vento(1.1, 500, 2600, 0.4), -17, nome="o vento da hélice"); p(1.0, bib("93149ad970"), -14, corta=0.6, tom=1.05, nome="ela")
p = em(519.03); p(0.0, bib("420f03b88b"), -14, corta=0.44, some=0.04, pan=0.3, nome="para ele, um mosquito"); p(0.42, junta(vento(0.36, 90, 520, 0.5), 0.8 * tum(50, 0.3, 0.1)), -7, nome="xô"); p(0.56, apito(1500, 300, 0.42), -17, pan=0.6, nome="o drone cai fora"); p(0.72, longe(palmas(0.55), 1200), -22, nome="a praça acha que é do show")
# ---------------- 15.8 o grito
p = em(520.3); p(0.24, junta(vento(0.62, 70, 700, 0.35), 0.8 * faixa(ruido(0.6), 40, 220) * np.hanning(int(0.6 * SR))), -5, nome="a mão passa como uma parede"); p(0.26, bib("7bced92f66"), -14, corta=0.4, nome="arranca a cartola"); p(0.34, esfrega(0.36, 2, (300, 1800)), -13, nome="escorrega")
p = em(521.04); p(0.2, junta(tum(130, 0.16, 0.04), 0.5 * borracha(300, 180, 0.12)), -11, nome="agarra"); p(0.22, gritinho(0.62), -9, nome="o grito, que o vento leva")
p = em(521.9); p(0.0, bib("7bced92f66"), -13, corta=0.48, nome="a cartola gira"); p(0.0, apito(1700, 420, 0.48), -17, nome="cai, cai"); p(0.0, vento(0.48, 1500, 300, 0.5), -16, nome="cai")
# ---------------- 15.9 e 15.10 a voz dele
B(522.38, VENTO, -23, corta=9.0, some=0.6, de=0.6); p = em(522.38); [p(a, trovao(0.9), -13, nome="a voz enche a cidade") for a in (0.02, 0.2, 0.47, 0.68)]
p = em(523.83)
for k, a in enumerate((0.0, 0.16, 0.36, 0.61)): p(a, trovao(1.0 + 0.05 * k), -6, nome="trovão por dentro do pano"); p(a + 0.03, junta(borracha(300 + 60 * k, 620, 0.1), 0.6 * toc(600, 0.06)), -14, nome="pula feito pipoca")
p(0.4, esfrega(0.42, 3, (300, 2200)), -14, nome="escorrega")
p = em(524.66); [p(a, trovao(1.1), -7, nome="trovão") for a in (0.07, 0.32, 0.54, 0.8)]; p(0.1, esfrega(0.3, 2, (400, 2600)), -13, nome="escorrega"); p(0.4, junta(clique(), sininho(1760, 0.5), 0.6 * toc(1500, 0.1)), -7, nome="os dedos nos dentes do zíper"); p(0.46, catraca(12, 0.42, 3300), -13, nome="trrr")
# ---------------- 15.11 dez minutos
p = em(525.99); [p(a, longe(palmas(0.5), 1100), -24, nome="as palmas de um lugar aonde ela não foi") for a in (0.12, 0.92, 1.72)]; p(0.5, bib("1dfdb0a212"), -15, corta=0.5, pan=-0.2, nome="o pombo pousa"); [p(a, arrulho(0.24), -17, pan=-0.2, nome="olha de um lado, olha do outro") for a in (0.9, 1.2)]; p(1.52, revoada(0.6), -15, pan=-0.4, nome="vai embora")
# ---------------- 15.12 e 15.13 bem baixinho
p = em(528.26); p(0.24, respira(0.34, 2.4), -19, nome="abre a boca"); p(0.5, bib("93149ad970"), -19, corta=0.4, nome="olha para baixo"); p(1.0, respira(0.3, 2.6), -18, nome="junta coragem")
p = em(529.58); p(0.92, xilo(NOTA(-5), 0.6), -19, nome="a pupila acha"); p(1.24, junta(xilo(NOTA(-8), 0.7), 0.4 * tum(60, 0.3, 0.1)), -16, nome="o sorriso cai")
# ---------------- 15.14 o chão
B(531.6, FEIRA, -30, corta=1.6, some=0.4); p = em(531.35); p(0.0, vento(0.6, 500, 160, 0.4), -15, nome="desce"); p(0.54, pesado(0.8), -13, nome="as mãos no chão"); [p(0.62 + 0.09 * k, passo(1.7), -20, nome="passinhos") for k in range(4)]; p(1.0, passo(1.3), -13, nome="pisa"); p(1.22, passo(1.35), -14, nome="pisa de novo"); p(1.1, borracha(220, 260, 0.4), -20, nome="pernas de gelatina")
# ---------------- 15.15 as marcas
p = em(533.15); p(0.16, bib("47115356b3"), -19, corta=0.5, nome="abre as mãos"); p(0.52, junta(xilo(NOTA(-9), 0.8), xilo(NOTA(-8), 0.8)), -15, nome="o desenho do zíper")
p = em(534.7); p(0.12, toc(1700, 0.04, 0.5), -19, nome="olha o próprio zíper"); p(0.36, tum(54, 0.5, 0.2, 0.05), -12, nome="entendeu"); p(0.34, vento(0.56, 140, 520, 0.6), -14, nome="o dedo vem"); p(1.14, vento(0.36, 520, 140, 0.3), -16, nome="o dedo volta"); p(1.2, esfrega(0.14, 2, (900, 3600)), -19, nome="esconde as mãos")
# ---------------- 15.16 o mágico vai embora
p = em(536.12); poe(536.12, bib("8de06b962b")[: int(1.92 * SR)], -20, pan=0.4, some=0.4, nome="a bicicleta"); p(0.3, bib("f484958a72"), -18, corta=1.0, pan=0.45, nome="um sininho"); p(0.3, esfrega(0.26, 4, (1200, 5200)), -17, nome="o papel amassado")
# ---------------- 15.17 a mão no ar (silêncio)
B(538.1, VENTO, -34, corta=1.95, some=0.3, de=3.0); em(538.04)(0.3, esfrega(0.14, 1, (700, 2600)), -24, nome="a manga")
# ---------------- 15.18 a 15.20 sozinha
B(540.05, VENTO, -26, corta=7.1, some=1.2, de=1.0); [em(540.05)(0.12 + 0.365 * k, passo(1.35), -15 - 0.8 * k, nome="passinhos que deviam ser baixos demais para ouvir") for k in range(5)]; em(540.05)(1.4, pesado(0.8), -14, nome="ele se mexe")
p = em(541.81); p(0.14, vento(0.36, 160, 700, 0.8), -14, nome="ergue o pé"); p(0.42, bib("c2c2c355eb"), -19, corta=1.2, some=0.5, nome="os toldos esperam"); p(0.98, respira(0.36, 0.8), -12, nome="vai chamar"); p(1.4, glup(), -15, nome="engole o nome"); p(1.84, bib("1dfdb0a212"), -16, corta=0.6, pan=-0.3, nome="o pombo no ombro vazio")
p = em(544.12); [p(a, junta(toc(700, 0.07), 0.6 * toc(1900, 0.03, 0.4)), -13 - k, pan=0.3, nome="tec, o cadarço no tênis") for k, a in enumerate((0.36, 1.07, 1.78, 2.5))]; p(0.86, toc(2300, 0.04, 0.5), -18, nome="um pingo de tinta seca"); p(2.1, junta(vento(0.9, 400, 70, 0.7), 0.7 * faixa(ruido(0.9), 40, 160)), -12, nome="a sombra desce")
trilha("8d26a0409a", 499.95, 511.6, 0.4, M + 1, 0.3, 1.4)
trilha("35d4d9451e", 533.6, 538.0, 0.3, M + 1.5, 0.8, 0.12)
trilha("35d4d9451e", 540.2, 547.1, 5.2, M + 1.5, 0.8, 0.7)
