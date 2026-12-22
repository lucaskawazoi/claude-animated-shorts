# Efeitos e trilha da cena 5 (o café da manhã na casa da avó). Instantes = tt do plano em cena05.tsx, cena05b.tsx e cena05c.tsx.
# Ferramentas do lote 2 (servem também a c19.py, c20.py e c21.py): `l2(corte)` coloca pelo tempo do plano.
def l2(t0): return lambda tt, y, db, **k: poe(t0 + tt, bib(y) if isinstance(y, str) else y, db, **k)
def l2_sanfona(f, d=0.42):
    """palheta de sanfona: dois tons quase iguais que batem, entrada de fole"""
    t = T(d); y = sum(np.sin(2 * np.pi * f * k * m * t + k) / k ** 1.15 for k in range(1, 9) for m in (1.0, 1.006)); e = np.minimum(1, t / 0.07) * np.minimum(1, (d - t) / 0.12); return borda(faixa(y * e, 180, 4200), 0.004, 0.03)
def l2_gota(f=900, d=0.2):
    """pingo: tom que sobe rápido depois do estalo"""
    t = T(d); return borda(np.sin(varre(f * (1 + 1.5 * np.clip(t / 0.05, 0, 1) ** 1.6))) * np.exp(-t / 0.035) + 0.2 * estalo(d, 2500, 9000, 0.004)[: len(t)], 0.0006, 0.03)
def l2_havai(f0, f1, d=0.42):
    """guitarra de aço: nota que escorrega, tremida"""
    t = T(d); f = f0 + (f1 - f0) * np.clip(t / 0.16, 0, 1) ** 0.7; p = varre(f * (1 + 0.008 * np.sin(2 * np.pi * 6.5 * t))); return borda((np.sin(p) + 0.4 * np.sin(2 * p) + 0.2 * np.sin(3 * p)) * np.exp(-t / 0.3), 0.012, 0.08)
def l2_respira(d, entra=True):
    """ar que entra (fecha em cima) ou sai"""
    n = int(d * SR); u = np.arange(n) / n; e = u ** 1.4 * (1 - u) ** 0.25 if entra else (1 - u) ** 1.3 * np.minimum(1, u / 0.12); return borda(faixa(R.standard_normal(n), *((420, 3600) if entra else (260, 2400))) * e, 0.01, 0.03)

B(132.9, "7448021410", -31, corta=9.9, some=1.0); B(142.6, "7448021410", -31, corta=9.9, some=1.0); B(152.4, "7448021410", -31, corta=9.9, some=0.6)
# 5.1 o batente: régua, lápis e os dois coques
e = l2(132.92); e(0.20, passo(1.1), -10, nome="calcanhar no batente"); e(0.30, borracha(330, 620, 0.22), -13, nome="ergue os coques"); e(0.80, mola(520, 0.36, 0.45), -7, pan=-0.15, nome="cai o coque, boing"); e(1.00, esfrega(0.42, 9, (1400, 6000)), -7, pan=0.1, nome="lápis na madeira"); e(1.54, mola(640, 0.32, 0.45), -9, pan=0.15, nome="cai o outro")
e = l2(134.70); e(0.02, sininho(1568, 0.4), -12, nome="cresci!"); e(0.58, toc(520, 0.16, 1.3), -8, nome="é a mesma linha"); e(1.00, esfrega(0.66, 13, (900, 3600)), -10, pan=-0.1, nome="esfrega o dedo no risco"); e(1.70, sopro(0.12), -15, nome="disfarça")
# 5.2 a calça e o dedinho
e = l2(137.05); e(0.16, toc(330, 0.18, 1.6), -5, nome="pé no caixote"); e(0.34, borracha(240, 520, 0.24), -10, nome="puxa a calça"); e(1.26, apito(900, 380, 0.12), -11, nome="a calça escorrega"); e(1.42, borracha(260, 620, 0.12), -9, nome="puxa de novo")
e = l2(138.72); e(0.16, vento(0.46, 2600, 260, 0.6), -9, pico_em=0.28, nome="a câmera cai até ele"); e(0.94, tum(180, 0.08, 0.02, 0.4), -14, nome="se apoia"); e(1.12, mola(95, 0.24, 0.12) + 0.4 * esfrega(0.24, 21, (300, 1500))[: len(mola(95, 0.24, 0.12))], -8, nome="porta de garagem"); e(1.40, mola(120, 0.26, 0.12) + 0.4 * esfrega(0.26, 24, (300, 1700))[: len(mola(120, 0.26, 0.12))], -6, nome="porta de garagem sobe"); e(1.80, tum(190, 0.1, 0.025, 0.3), -10, nome="o dedo assenta no topete"); e(1.88, xilo(NOTA(24), 0.22), -12, nome="2 cm")
# 5.3 chuva de pneus
e = l2(140.74)
for k, (b, pa) in enumerate(((0.12, -0.5), (0.24, -0.1), (0.38, 0.2), (0.60, 0.5), (0.75, -0.6), (0.92, 0.6), (1.42, 0.1))):
    e(b, tum(88 + 11 * (k % 3), 0.2, 0.05, 0.5), (-3, -9, -4, -6, -8, -10, -5)[k], pan=pa, nome="pneu cai"); e(b + 0.2, tum(130 + 11 * (k % 3), 0.12, 0.03, 0.4), -15, pan=pa, nome="pneu quica")
e(0.80, apito(620, 1250, 0.2), -13, nome="pula por cima"); e(1.12, passo(2.2), -14, nome="cai em pé")
e = l2(142.72)
for k in range(11): e(0.02 + 0.062 * k, sininho(2300 + 170 * (k * 5 % 7), 0.07) * 0.6 + toc(2100 + 90 * (k * 3 % 5), 0.07)[: len(sininho(2300, 0.07))], -17 + 2 * (k % 3 == 0), pan=0.15 - 0.03 * k, nome="tlic na tigela")
e(0.84, toc(360, 0.16, 1.2), -7, pan=0.2, nome="caixa na mesa"); e(0.94, estalo(0.07, 1800, 9000, 0.008), -7, nome="fita de um lado"); e(1.22, estalo(0.07, 2200, 9500, 0.008), -8, nome="fita do outro")
# 5.4 «o seu avô também jurava»: leite, moldura que pende, sanfona de duas notas
e = l2(144.34); e(0.06, "e74013313d", -17, corta=0.72, some=0.2, tom=1.25, pan=0.1, nome="leite na tigela")
e = l2(145.12); e(0.30, toc(700, 0.12, 1.8), -13, pan=0.1, nome="o retrato pende"); e = l2(145.84); e(0.08, l2_sanfona(NOTA(-5), 0.17), -10, nome="sanfona 1"); e(0.24, l2_sanfona(NOTA(-10), 0.26), -10, nome="sanfona 2")
# 5.5 a linha dele fica bem acima
e = l2(146.24)
for tt, n in ((0.42, 0), (0.62, 4), (0.90, 9), (1.18, 16)): e(tt, xilo(NOTA(n), 0.36), -8, nome="sobe de risco em risco")
e(1.45, vento(0.9, 300, 1100, 0.5), -16, nome="vento lá em cima")
e = l2(148.01); e(0.0, vento(1.3, 260, 900, 0.5), -15, nome="vento no prédio"); e(0.86, borracha(420, 700, 0.18), -15, nome="o pescoço estica")
e = l2(149.25); e(0.30, apito(1000, 420, 0.32), -11, nome="vai para trás"); e(0.67, tum(105, 0.2, 0.05, 0.6), -5, nome="cai sentado"); e(0.88, toc(1500, 0.1, 0.8), -8, nome="grão na cabeça")
# 5.6 o risquinho rente ao chão: guindaste e trem
e = l2(150.40); e(0.10, tum(75, 0.24, 0.07, 0.5), -10, pan=0.2, nome="ela deita no chão"); e(0.62, xilo(NOTA(14), 0.2), -13, nome="fica reto"); e(1.06, sininho(1760, 0.24), -16, nome="mede no olho")
e = l2(151.86); e(0.0, motorzinho(0.52, 58, 0.25), -11, pan=0.4, nome="guindaste desce"); e(0.50, tum(62, 0.24, 0.07, 0.8), -6, nome="a ponta encosta")
for k in range(6): e(0.53 + 0.095 * k, toc(420 + 60 * (k % 2), 0.07, 0.9) + 0.5 * esfrega(0.07, 20, (600, 3000))[: len(toc(420, 0.07))], -8, pan=0.4 - 0.15 * k, nome="trem no trilho")
e(0.66, mola(780, 0.24, 0.3), -14, nome="o topete deita"); e(1.32, sopro(0.16) + 0, -4, nome="atchim"); e(1.34, apito(1500, 700, 0.12), -10, nome="atchim fininho")
# 5.7 «você encolheu.» a mão deitada no ar desce, desce
e = l2(153.48); e(0.10, apito(1100, 320, 0.52, 1.2), -15, nome="assobio que desce")
for tt, f in ((0.66, 150), (0.85, 180), (1.02, 220)): e(tt, tum(f, 0.11, 0.028, 1.0), -10, nome="puf")
e(1.36, vento(0.24, 500, 2600, 0.5), -12, pan=-0.5, nome="a fita passa")
# 5.8 cipó, cabo, ploc e barbatana
e = l2(155.14); e(0.10, vento(0.5, 260, 2100, 0.45), -5, pan=-0.3, pico_em=0.2, nome="cipó vai"); e(0.16, borracha(240, 300, 0.4), -16, nome="a fita range"); e(0.62, vento(0.42, 300, 2300, 0.4), -7, pan=0.3, pico_em=0.16, nome="cipó volta"); e(0.90, borracha(1500, 800, 0.2), -9, nome="as mãos escorregam")
e = l2(156.29); e(0.16, mola(250, 0.4, 0.5) + 0.4 * sininho(1300, 0.4)[: len(mola(250, 0.4, 0.5))], -4, nome="toing no cabo", heroi=True); e(0.24, apito(700, 1700, 0.32), -11, pan=0.1, nome="escorrega no cabo"); e(0.63, "9b833e25f1", -3, corta=0.4, some=0.2, tom=1.5, pico_em=0.08, nome="ploc no leite"); e(0.64, l2_gota(500, 0.24), -5, nome="ploc")
e = l2(157.03)
for tt, f in ((0.06, 65.4), (0.24, 69.3), (0.40, 65.4), (0.53, 69.3)): e(tt, tum(f, 0.2, 0.09, 0.05) + 0.3 * faixa(np.sign(np.sin(varre(f * 2 + 0 * T(0.2)))), 80, 700)[: int(0.35 * SR)] * np.exp(-T(0.2) / 0.08), -7 + 2 * tt, nome="barbatana")
e(0.69, toc(900, 0.12, 1.5), -7, pan=0.1, nome="toc no anel"); e(0.76, "5772efe6d9", -7, corta=0.3, some=0.12, tom=1.4, nome="a cabeça sai do leite")
# 5.9 férias na boia; a colher sobe
e = l2(157.97); e(0.06, l2_havai(NOTA(4), NOTA(7), 0.44), -10, pan=-0.2, nome="piscina"); e(0.46, l2_havai(NOTA(9), NOTA(7), 0.4), -11, pan=0.2, nome="piscina 2"); e(0.62, tum(44, 0.5, 0.2, 0.1), -11, nome="a sombra da colher")
e = l2(159.11); e(0.22, motorzinho(1.35, 52, 0.5), -13, nome="elevador"); e(0.24, "2aa3ac318f", -15, corta=0.9, some=0.4, nome="o leite escorre"); e(0.56, xilo(NOTA(3), 0.2), -14, nome="hum?"); e(1.00, borracha(90, 170, 0.5), -9, nome="a boca abre"); e(1.02, "93149ad970", -14, tom=1.7, corta=0.4, some=0.15, nome="susto dele")
# 5.10 o Hajrudin
e = l2(161.11); e(0.30, apito(420, 760, 0.3, 1, 0.05), -14, pan=-0.4, nome="bocejo"); e(0.60, apito(760, 300, 0.24, 1, 0.05), -15, pan=-0.4, nome="fim do bocejo"); e(1.02, xilo(NOTA(12), 0.2), -11, pan=-0.4, nome="orelha em pé"); e(1.62, l2_respira(0.3), -8, pan=-0.4, nome="enche o peito")
for tt in (0.18, 0.52): poe(163.05 + tt, "c48b0966e1" and bib("c48b0966e1"), 1, tom=0.74, pico_em=0.06, corta=0.42, some=0.16, nome="AU", heroi=True); poe(163.05 + tt, tum(58, 0.26, 0.08, 0.3), -5, nome="AU peito", heroi=True); poe(163.07 + tt, catraca(4, 0.1, 1500), -10, pan=0.3, nome="o vidro treme")
e = l2(163.95); e(0.04, bib("c48b0966e1"), -9, tom=0.74, pico_em=0.06, corta=0.36, some=0.14, pan=-0.5, nome="au abafado"); e(0.08, sininho(1900, 0.34) * (0.6 + 0.4 * np.sign(np.sin(varre(26 + 0 * T(0.34))))), -14, nome="a colher treme"); e(0.56, borracha(80, 190, 0.34), -7, nome="a boca vem")
# 5.11 UM DEDO: tudo para. Só a respiração, e uma gota.
e = l2(164.91); e(0.46, l2_respira(0.52), -5, nome="a avó puxa o ar"); e(1.16, l2_respira(0.42, False), -7, nome="a avó solta"); e(1.36, l2_gota(760, 0.26), -6, pan=0.05, nome="uma gota", heroi=True)
e = l2(166.66); e(0.34, xilo(NOTA(1), 0.2), -13, nome="vesga"); e(0.46, apito(1300, 700, 0.16), -13, nome="o óculos desce"); e(0.66, sininho(1318.5, 0.4), -9, nome="achou"); e(0.88, sininho(1760, 0.4), -11, nome="sorri"); e(0.80, esfrega(0.3, 8, (1800, 6000)), -19, nome="bom dia")
# 5.12 «come, que cresce.»
e = l2(167.90); e(0.12, rola(0.46), -11, pan=0.3, nome="o anel rola até ele"); e(0.56, tum(140, 0.12, 0.03, 0.5), -11, nome="o anel para"); e(0.78, estalo(0.05, 1300, 7000, 0.006), -11, nome="continência"); e(1.12, borracha(420, 520, 0.12), -13, nome="abraça o anel")
# 5.13 a mordida, e a régua dele
e = l2(169.27); e(0.24, vento(0.12, 500, 2400, 0.7), -12, nome="o anel desce"); e(0.30, "c7fc403710", -7, pico_em=0.1, tom=0.8, nome="veste a boia"); e(0.55, "13e104b3c4", -1, pico_em=0.12, corta=0.5, some=0.2, nome="NHAC", heroi=True); e(0.56, tum(120, 0.16, 0.04, 1.2), -6, nome="NHAC corpo", heroi=True)
e = l2(170.22); e(0.06, "f59931462b", -15, corta=0.5, some=0.15, pan=0.3, nome="a Lia mastiga"); e(0.52, toc(1250, 0.1), -10, nome="mede na colher"); e(0.90, apito(620, 1300, 0.2), -11, nome="ponta do pé"); e(1.18, apito(1000, 520, 0.26, 1, 0.03), -10, nome="não, né"); e(1.34, vento(0.34, 300, 1700, 0.6), -13, nome="passa pelo anel")
# a sanfona da casa: café da manhã. Calada no latido e no dedo.
trilha("c5f1b6e6de", 134.7, 144.26, 0.6, M, 0.4, 0.3)
trilha("c5f1b6e6de", 146.3, 151.8, 12.2, M - 1, 0.2, 0.2)
trilha("c5f1b6e6de", 155.2, 156.92, 21.0, M + 1, 0.05, 0.04)
trilha("c5f1b6e6de", 159.2, 162.9, 25.0, M, 0.2, 0.12)
trilha("c5f1b6e6de", 166.9, 171.8, 33.0, M, 0.35, 0.3)
