# Cena 10 (559,41–619,06 s): o trem sem freio. Um peso só, contínuo, que cresce até o ferro gritar; depois ele some e ficam uma nota, as janelas e o silêncio.
CRU[0] = 2
def trem(a, b, db0, db1, f=46, hi=700):
    """o trem que vem: rodas nas emendas do trilho (tum-tum … tum-tum) por cima de um ronco que cresce"""
    d = b - a; t = T(d); u = t / d; y = faixa(ruido(d)[: len(t)], 35, hi) * (0.75 + 0.25 * np.sin(2 * np.pi * 9.4 * t)) * 10 ** ((db0 + (db1 - db0) * u) / 20); poe(a, borda(y, 0.05, 0.04), max(db0, db1), nome="o trem")
    k = a
    while k < b - 0.2: v = (k - a) / d; [poe(k + e, tum(f * 1.5 + 20 * v, 0.14, 0.04, 0.6), db0 + (db1 - db0) * v - 3, nome="emenda do trilho") for e in (0, 0.11)]; k += 0.42 - 0.1 * v
trem(559.41, 562.45, -13, -10); poe(559.45, faixa(vento(1.0, 90, 700, 0.8), 60, 1200), -9, nome="o túnel"); poe(560.2, vento(0.7, 200, 2600, 0.4), -6, heroi=True, nome="por cima da câmera"); poe(560.35, faixa(acorde([(0, 311), (0.0, 370), (0.0, 466)], 0.75), 200, 3000), -12, nome="o apito"); poe(561.5, panela(700, 0.5), -12, pan=0.4, nome="a sineta da vaca"); poe(561.8, panela(700, 0.4), -15, pan=0.4, nome="a sineta da vaca")
trem(562.45, 566.6, -18, -12, 44, 420); cama("d73036a5fb", 562.6, 566.6, -24, 200, 4000, ent=0.4, sai=0.05); trilha("ba0582e5e5", 562.6, 576.68, 0.0, M + 1, 0.6, 0.04)
for k in range(9): poe(565.5 + 0.12 * k, sininho(1900 + 90 * (k % 2), 0.12), -17 + 0.6 * k, pan=-0.2, nome="o vasinho tilinta")
B(566.7, "392f0e138b", -13, corta=1.7, some=0.4, pan=0.3)
for k in range(16): poe(566.75 + 0.11 * k, passo(0.9 + 0.35 * (k % 4) / 3), -15 - 0.2 * k, pan=0.1 + 0.05 * k, nome="todo mundo corre")
for k in range(9): poe(568.6 + 0.155 * k, passo(1.2), -13, pan=0.4 - 0.1 * k, nome="ele corre para o outro")
poe(569.2, faixa(ruido(0.14), 400, 2600) * np.hanning(int(0.14 * SR)), -14, nome="devolve o chapéu"); poe(570.02, toc(300, 0.1, 1.2), -13, nome="pula no trilho")
poe(570.25, vento(2.6, 110, 900, 0.7), -19, nome="só o vento"); trem(570.25, 573.0, -26, -20, 44, 420); trem(573.0, 576.7, -20, -8, 44, 520); fio(571.6, 1.3, -23, 0, ent=0.3, sai=0.3)
B(573.7, "916db6e5a5", -10, corta=0.5, some=0.1); poe(574.4, tum(120, 0.1, 0.03, 0.4), -13, nome="as mãos na frente"); poe(574.55, tum(120, 0.1, 0.03, 0.4), -13, nome="as mãos na frente"); poe(576.0, borracha(120, 90, 0.35), -12, nome="dobra o joelho"); poe(576.35, faixa(ruido(0.1), 200, 2200) * np.hanning(int(0.1 * SR)), -13, nome="o pé firma")
# o ferro grita
poe(576.72, tum(40, 0.9, 0.2, 0.7), -1, heroi=True, nome="o encontro"); B(576.72, "ee5846a082", -5, corta=1.4, some=0.6); B(576.98, "1edd5cd908", -4, corta=1.5, some=0.5, heroi=True); poe(577.8, borracha(210, 130, 0.5), -10, nome="o ferro amassa")
trem(577.75, 585.2, -10, -20, 40, 480); poe(578.6, faixa(ruido(4.6), 1800, 6500) * np.linspace(1, 0.25, int(4.6 * SR)) * (0.7 + 0.3 * np.sin(2 * np.pi * 21 * T(4.6))), -16, nome="a sola no trilho")
for k in range(16): poe(578.9 + 0.25 * k, estalo(0.04, 1800, 9000, 0.006), -13 - 0.3 * k, pan=0.4 * (-1) ** k, nome="faísca")
risca(580.55, -8); poe(580.7, faixa(ruido(2.1), 300, 2600) * np.hanning(int(2.1 * SR)) ** 0.5 * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * T(2.1))), -17, nome="o tênis pega fogo")
dois_nos(584.2, 584.75, -7)
# dentro do vagão: quase nada
cama("f8ac6844f2", 585.45, 594.7, -29, 60, 900, ent=0.3, sai=0.5); poe(587.0, respira(1.1, 1.4), -18, nome="ela respira"); poe(588.6, respira(0.6, 2.6), -20, nome="o bebê respira"); poe(590.6, sininho(NOTA(4), 0.8), -20, nome="nunca te viu")
nasce(591.6, 9, -9); fio(591.7, 5.4, -14, 0, ent=0.3, sai=0.3); poe(592.3, sininho(NOTA(24), 0.6), -14, nome="atravessa o vidro"); trilha("0263f03d2c", 592.9, 602.42, 8.0, M + 10, 0.6, 0.03)
for k in range(9): poe(593.14 + 0.16 * k, xilo(NOTA((0, 2, 4, 5, 7, 9, 11, 12, 14)[k]), 0.5), -8, pan=-0.6 + 0.15 * k, nome="janela, uma nota cada")
for k in range(5): poe(594.6 + 0.07 * k * k, passo(1.0), -13 - k, pan=0.3, nome="os passos param")
for k in range(10): poe(594.95 + 0.1 * k, sininho(NOTA((0, 4, 7, 12)[k % 4] + 12), 0.35), -14, pan=0.7 * (-1) ** k, nome="a estação")
poe(596.05, vento(1.3, 160, 3200, 0.95), -9, nome="a cidade")
for k in range(22): poe(596.1 + 0.055 * k, sininho(NOTA((0, 4, 7, 9, 12)[k % 5] + 12 * (k // 8)), 0.3), -15, pan=0.85 * (-1) ** k, nome="a cidade")
poe(597.38, zumbe(1.3, 12, ent=0.03, sai=0.5), -7, heroi=True, nome="o topete abre"); poe(597.36, vento(0.5, 240, 3000, 0.25), -6, nome="o topete abre")
B(598.3, "b6394e3a85", -9, corta=2.2, some=0.7, de=1.0) if len(bib("b6394e3a85")) > 3.3 * SR else poe(598.4, sopro(1.6), -10, nome="vapor"); poe(598.7, tum(52, 0.6, 0.16, 0.4), -4, heroi=True, nome="o trem para"); poe(599.9, sininho(1300, 0.18), -13, nome="o farol no nariz")
for k in range(6): poe(601.3 + 0.17 * k + 0.02 * k * k, toc(1500, 0.04, 0.5), -14 - 1.4 * k, nome="o vasinho balança e para")
# 602,42 a 603,8: ninguém respira
for k in range(4): poe(603.85 + 0.24 * k, faixa(borracha(560 + 40 * k, 700 + 40 * k, 0.16), 400, 3600), -12, nome="a janelinha desce")
poe(605.3, toc(760, 0.06), -14, nome="a janelinha"); poe(605.3, xilo(NOTA(7), 0.4), -13, nome="aviso da estação"); poe(605.4, xilo(NOTA(4), 0.5), -14, nome="aviso da estação"); cama("d73036a5fb", 606.7, 619.0, -25, 200, 4200, ent=0.4, sai=0.4); trilha("d2bae705d0", 606.6, 619.0, 20.0, M + 7, 0.3, 0.4)
poe(606.88, sopro(0.4), -11, nome="as portas"); poe(607.1, toc(260, 0.12, 1.4), -11, nome="as portas")
for k in range(9): poe(607.3 + 0.23 * k, passo(0.9 + 0.25 * (k % 3)), -16, pan=-0.3 + 0.07 * k, nome="desembarcam")
for a in (609.7, 610.4, 611.0): poe(a, faixa(ruido(0.16), 300, 2000) * np.hanning(int(0.16 * SR)), -17, nome="ele escorrega para o lado")
poe(611.6, clique(), -8, heroi=True, nome="a alavanca"); poe(611.68, panela(880, 0.4), -12, nome="a alavanca"); poe(613.1, apito(1500, 2300, 0.08), -13, nome="a piscada"); poe(614.35, sininho(NOTA(16), 0.4), -17, nome="flagrado")
for a, b in ((614.72, 614.9), (615.35, 615.47), (615.9, 615.9)): poe(a, estalo(0.05, 900, 5200, 0.009), -9, pan=0.1, nome="o bebê bate palma"); poe(b, tum(330, 0.05, 0.014, 0.2), -13, pan=0.1, nome="o bebê bate palma")
B(616.15, "fe2dcbf9ba", -12, corta=1.2, some=0.4); poe(618.55, acorde([(0, NOTA(0)), (0.08, NOTA(4)), (0.16, NOTA(9))], 0.9), -14, nome="sorriso de quem não foi visto")
CRU[0] = False
