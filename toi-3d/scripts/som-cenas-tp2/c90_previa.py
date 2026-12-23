# PRÉVIA, 131,8–740,3 s: trilha do acervo por cena e só os sons que contam a história. O som final de cada cena entra depois, em arquivo próprio.
def tri(i, a, b, de=0.0, db=1.0, ent=0.4, sai=0.4): trilha(i, a, b, de, M + db, ent, sai)
def chao(t, d=8.0, db=-25): B(t, "7448021410", db, corta=d, some=2.0)
def anda_(t, n=6, p=0.3, db=-16):
    for k in range(n): poe(t + p * k, passo(1.0 if k % 2 else 0.86), db, pan=-0.3 + 0.1 * (k % 6), nome="passos")
def sopro_vela(t): poe(t, sopro(0.3), -9, nome="sopro"); ap(t + 0.12); poe(t + 0.2, bib("c7fc403710"), -5, pico_em=0.1, nome="puf")
# 5 · o parque
tri("6bf2554c6e", 131.9, 150.3, 0.0, 1.5, 0.05); tri("35d4d9451e", 155.2, 157.5, 2.0, 1); chao(131.9, 9)
poe(132.0, rola(1.8), -11, nome="roda-gigante"); poe(134.6, tum(70, 0.4, 0.1, 0.6), -6, nome="assenta")
for k in range(7): poe(135.3 + 0.13 * k, sininho(1300 + 110 * k, 0.3), -13, nome="lâmpada do dia")
for t in (144.4, 151.1): poe(t, vento(0.25, 300, 2400, 0.8), -12, nome="cancela"); poe(t + 0.25, toc(300, 0.18, 1.6), -6, nome="cancela bate")
anda_(145.3, 7, 0.24); poe(152.1, rola(2.2), -9, nome="carrinho"); poe(152.6, vento(1.6, 200, 2600, 0.5), -10, nome="passa"); poe(156.2, asas(0.3, 150, 0.4), -18, nome="pombo")
# 6 · zero
tri("d2bae705d0", 157.6, 165.9, 14.0); tri("d2bae705d0", 168.0, 174.4, 28.0); plim(161.2, -13); poe(163.3, clique(), -12, nome="ideia"); sopro_vela(163.92); poe(164.95, estalo(0.3, 200, 1500, 0.08), -9, nome="moletom desaba")
# 7 · cinco
tri("1cf872bd33", 174.7, 198.6, 0.0, 1.5); sopro_vela(175.3); poe(176.8, borracha(200, 520, 0.6), -12, nome="ela cresce"); poe(183.1, clique(), -9, nome="lanterna"); poe(184.0, asas(0.6, 140, 0.3), -16, pan=0.5)
for t in (188.0, 188.5): poe(t, trombone([(0, 0.25, 300, 300)], 0.26), -15, pan=0.4, nome="buzina")
poe(194.7, estalo(0.08, 700, 6000, 0.01), -5, nome="toca aqui"); poe(195.9, vento(0.3, 300, 2600), -11); poe(196.2, rola(1.2), -8, nome="bolinhas")
for k in range(12): poe(196.2 + 0.09 * k, toc(700 + 130 * (k * 5 % 7), 0.05, 0.5), -15, pan=-0.6 + 0.1 * k, nome="bolinha")
# 8 · o balão
tri("e91ac3544e", 199.1, 212.8, 0.0, 1); chao(199.0, 13); poe(200.0, estalo(0.05, 900, 5000, 0.006), -10, nome="barbante"); poe(200.3, apito(400, 1100, 1.6, 1, 0.2), -15, nome="sobe"); poe(204.3, estalo(0.12, 400, 3000, 0.02), -9, nome="galho")
# 9 · quarenta
tri("b35088df71", 213.4, 224.8, 0.0, 1.5); tri("b35088df71", 227.1, 238.7, 12.0, 1.5); tri("35d4d9451e", 241.0, 245.5, 0.0, 2); sopro_vela(218.5); poe(219.4, borracha(180, 420, 0.4), -10, nome="barba")
for t in (222.6, 223.6, 224.6): poe(t, estalo(0.03, 2500, 9000, 0.004), -11, nome="alfinete")
poe(232.2, toc(220, 0.4, 3.0), -9, nome="entala"); poe(233.4, estalo(0.12, 300, 2600, 0.03), -10, nome="folha dura")
# 10 · o chute
tri("2f07adb31a", 245.7, 252.9, 0.0, 2); tri("d2bae705d0", 256.0, 265.0, 32.0); poe(246.9, rola(0.9), -12, nome="bola"); poe(247.8, toc(300, 0.1), -10); poe(251.0, vento(1.9, 90, 1400, 0.8), -9, nome="prepara"); poe(253.0, bib("c6b3697f9a"), -10, corta=0.4, nome="murcha")
for k in range(9): poe(256.3 + 0.36 * k, borracha(900, 700, 0.12), -16, nome="freio")
# 11 · as xícaras
tri("c5f1b6e6de", 265.4, 272.8, 0.0, 1); tri("7079b8db22", 281.0, 290.5, 4.0, 1); poe(270.2, toc(1500, 0.12, 1.2), -8, nome="xícara"); poe(271.85, toc(1350, 0.12, 1.2), -8, nome="xícara do avô"); sopro_vela(279.9); poe(282.0, toc(200, 0.5, 3.2), -9, nome="joelho"); poe(282.9, toc(170, 0.4, 3.2), -9)
for k in range(5): poe(286.7 + 0.14 * k, toc(260 + 20 * k, 0.1), -12, pan=-0.5 + 0.25 * k, nome="levantam")
poe(289.4, toc(240, 0.12), -9)
# 12 · «ai»
chao(290.8, 20, -24); tri("53d28095b6", 304.0, 311.3, 30.0, 1.5)
for t in (294.16, 296.08, 297.8): poe(t, toc(190, 0.35, 3.0), -7, nome="banco range"); poe(t + 0.1, asas(0.4, 130, 0.4), -14, nome="pombos")
poe(306.9, mola(700, 0.4, 0.4), -8, nome="dentadura"); poe(307.5, toc(900, 0.1), -7, nome="pega")
# 13 · dominó
tri("b35088df71", 311.6, 333.0, 0.0, 1.5); tri("b047e0f269", 335.3, 354.0, 20.0, 2); poe(313.5, toc(520, 0.16, 1.4), -4, nome="peça bate")
for t in (326.0, 327.5, 327.8): poe(t, tum(140, 0.14, 0.04, 0.6), -5, nome="chute")
for k in range(9): poe(329.45 + 0.17 * k, toc(520 + 25 * k, 0.12, 1.2), -7, nome="nove partidas")
poe(337.0, faixa(ruido(0.5) * np.exp(-T(0.5) / 0.14), 300, 4500), -14, nome="mergulho lembrado"); chao(333.0, 20, -27)
# 14 · dois fósforos
tri("d2bae705d0", 354.3, 363.6, 0.0, 1); poe(354.6, esfrega(0.4, 5, (900, 4500)), -14, nome="gaveta"); poe(355.2, toc(1100, 0.06), -14); poe(355.35, toc(1000, 0.06), -14)
for k in range(9): poe(363.95 + 0.5 * k, toc(1300 - 200 * (k % 2), 0.05, 0.4), -14 , nome="tique")
poe(369.6, toc(420, 0.12), -9, nome="troca"); sopro_vela(370.4); poe(372.1, xilo(NOTA(24), 0.3), -8, nome="plim do fio")
# 15 · a montanha-russa
tri("6bf2554c6e", 374.8, 381.0, 20.0, 1.5)
for k in range(52): poe(381.05 + 0.27 * k, toc(420 + 6 * k, 0.07, 0.8), -11 - 0.06 * k, nome="catraca da subida")
tri("b047e0f269", 383.0, 396.9, 0.0, 2, 1.0); poe(398.72, vento(0.7, 200, 3400, 0.7), -8, nome="desce"); chao(395.9, 4.5, -24)
# 16 · a foto
poe(403.2, estalo(0.06, 1200, 9000, 0.006), -5, nome="flash"); poe(407.4, catraca(20, 1.9, 1700), -12, nome="o relógio corre"); poe(410.65, passo(1), -9); tri("35d4d9451e", 409.8, 424.9, 0.0, 2.5, 1.0, 1.5); poe(421.9, toc(620, 0.12), -8, nome="a peça na mão")
# 17 · a caixa de costura
tri("c27f926899", 425.5, 448.8, 16.0, 2, 1.0, 0.8); poe(426.8, toc(230, 0.4, 3.0), -12, nome="tampa"); poe(428.6, esfrega(0.3, 6, (900, 4000)), -13, nome="foto")
for k in range(10): poe(430.8 + 0.12 * k, toc(900 + 30 * k, 0.05, 0.4), -14, nome="máquina")
# 18 · a oficina
poe(454.2, sininho(1700, 0.3), -11, nome="chave"); poe(457.0, toc(700, 0.05), -11); poe(457.35, toc(700, 0.05), -11); poe(458.3, toc(200, 0.5, 3.2), -10, nome="porta"); poe(459.3, vento(0.8, 200, 1800), -13, nome="lençol"); poe(462.7, toc(260, 0.2, 2.0), -10, nome="caixote")
tri("c27f926899", 463.8, 471.9, 44.0, 3, 1.5, 0.4)
# 19 · o um repetido
tri("d2bae705d0", 474.4, 484.3, 0.0, 1.5); poe(473.0, toc(1100, 0.06), -12, nome="um fósforo"); poe(485.9, toc(420, 0.12), -9); poe(486.7, xilo(NOTA(12), 0.3), -10, nome="o um repetido"); poe(492.6, esfrega(1.0, 3, (500, 2600)), -11, nome="o prato desliza"); tri("b047e0f269", 489.4, 496.9, 40.0, 1.5)
poe(497.25, sopro(0.35), -8, nome="ela sopra"); ap(497.4)
# 20 · Rosa
poe(497.62, bib("c7fc403710"), -3, pico_em=0.1, tom=0.9, nome="puf", heroi=True); poe(498.55, estalo(0.3, 150, 1200, 0.08), -10, nome="avental"); plim(499.4, -14, (12, 16, 19, 24, 28)); tri("e91ac3544e", 504.2, 509.0, 0.0, 1.5, 0.6)
anda_(510.2, 5, 0.12, -10); poe(511.0, borracha(1300, 700, 0.35), -9, nome="freia"); chao(513.0, 7.5, -27); tri("e91ac3544e", 519.9, 524.3, 60.0, 3, 0.6)
# 21 · o muro
tri("1cf872bd33", 524.7, 531.8, 0.0, 1); poe(529.7, passo(0.9), -9)
for a, b in ((530.7, 531.95), (533.25, 534.25)): poe(a, vento(0.4, 250, 2400), -10, nome="sobe"); poe(a + 0.4, esfrega(0.7, 8, (900, 5000)), -12, nome="pés no tijolo"); poe(b - 0.3, apito(900, 300, 0.3), -12, nome="cai"); poe(b, tum(85, 0.3, 0.09, 0.8), -3, nome="em cima dele")
poe(535.2, vento(0.4, 250, 2400), -10); poe(535.7, esfrega(0.7, 8, (900, 5000)), -12); tri("c27f926899", 536.3, 544.8, 50.0, 3, 0.5, 0.5); chao(537.0, 8, -23)
for k in range(4): poe(540.3 + 0.34 * k, vento(0.26, 350, 1500, 0.5), -21, nome="tchau")
poe(543.1, esfrega(0.7, 4, (400, 2600)), -13, nome="a cortina abre")
# 22 · a árvore
tri("6bf2554c6e", 563.4, 573.9, 40.0, 2, 0.1)
for t in (564.0, 564.4, 564.8, 565.5, 566.1, 566.7, 572.0): poe(t, esfrega(0.3, 9, (1500, 7000)), -12, nome="folhas")
poe(572.6, tum(110, 0.2, 0.05, 0.6), -7, nome="pouso")
# 23 · a ladeira
tri("7079b8db22", 574.5, 586.0, 0.0, 1.5); tri("2f07adb31a", 586.2, 608.4, 8.0, 3, 0.1, 0.05); tri("2f07adb31a", 613.2, 617.7, 40.0, 3, 0.1, 0.1)
for k in range(4): poe(576.8 + 0.7 * k, panela(560 + 70 * k), -9, nome="panela na cabeça")
poe(582.9, estalo(0.12, 300, 3000, 0.03), -5, nome="arranca o freio"); poe(585.0, rola(2.0), -13)
for k in range(9): poe(587.0 + 3.3 * k, rola(3.5), -10, nome="rodas")
poe(588.6, panela(500), -6, nome="a panela desce")
for t in (593.9, 597.9, 598.2): poe(t, tum(140, 0.14, 0.04, 0.6), -4, nome="chute")
poe(596.4, vento(0.4, 300, 3600), -7, nome="raspa na barraca"); poe(601.4, vento(0.5, 200, 3000), -7, nome="por baixo da mesa"); anda_(603.6, 9, 0.24, -13); poe(608.7, estalo(0.12, 500, 6000, 0.02), -3, nome="a corda", heroi=True)
for t in (613.3, 613.9): poe(t, vento(0.25, 500, 3800), -10, nome="volta")
poe(614.7, borracha(300, 900, 0.3), -7, nome="puxão")
# 24 · o píer
tri("2f07adb31a", 617.7, 632.7, 44.0, 3.5, 0.05, 0.05); poe(622.0, rola(3.5), -10); poe(626.4, bib("c7fc403710"), -3, pico_em=0.1, tom=0.7, nome="nas bolinhas")
for k in range(36): poe(626.4 + 0.14 * k, toc(600 + 130 * (k * 5 % 7), 0.05, 0.5), -12, pan=-0.7 + 1.4 * (k * 3 % 7) / 7, nome="bolinha")
poe(628.9, rola(2.7), -7, nome="onda de bolinhas"); poe(633.1, sininho(2100, 1.6), -16, nome="ninguém pesa nada")
poe(636.85, faixa(ruido(1.1) * np.exp(-T(1.1) / 0.3), 150, 5000), -2, nome="TCHIBUM", heroi=True); poe(636.85, tum(60, 0.5, 0.14, 0.5), -3)
tri("b047e0f269", 638.3, 651.6, 30.0, 2.5, 0.8)
# 25 · dez da noite
poe(652.2, catraca(30, 3.6, 1500), -17, nome="365 janelas"); chao(658.0, 33, -30); tri("e91ac3544e", 664.7, 676.6, 8.0, 0.5, 1.2, 1.2); tri("c27f926899", 680.0, 697.6, 0.5, 2, 1.5, 1.5)
# 26 · segunda
tri("d2bae705d0", 698.2, 720.3, 0.0, 1.5); poe(699.4, esfrega(0.3, 5, (900, 4500)), -13, nome="caixa vazia"); poe(703.3, estalo(0.2, 200, 2200, 0.05), -9, nome="a prova"); poe(706.0, toc(1500, 0.12, 1.2), -9); poe(708.2, toc(1350, 0.12, 1.2), -9); poe(720.4, toc(520, 0.16, 1.4), -7, nome="pode")
chao(721.5, 18.5, -23); tri("c27f926899", 730.5, 740.0, 0.5, 3, 1.0, 2.5)
for k in range(4): poe(731.0 + 0.34 * k, vento(0.26, 350, 1500, 0.5), -20, nome="tchau")
