# Efeitos e trilha da cena 19 (a festa: o lugar guardado). Instantes = tt do plano em cena19.tsx e cena19b.tsx. Usa as ferramentas `l2…` de c05.py.
def l2_festa(a, b, db=-29, de=0.0):
    """conversa da festa ao fundo, em pedaços emendados (serve também à cena 20)"""
    t = a
    while t < b - 0.15:
        d = min(9.4 - de, b - t); B(t, "28f3c03443", db, de=de, corta=d, some=min(0.7, d / 3)); t += d - (0.5 if t + d < b - 0.2 else 0); de = 0.0
def l2_latido(t, db=-1.0):
    """o latido do Hajrudin no vidro (o de 5.10): cão, peito e vidro que treme"""
    poe(t, bib("c48b0966e1"), db, tom=0.74, pico_em=0.06, corta=0.42, some=0.16, nome="AU", heroi=True); poe(t, tum(58, 0.26, 0.08, 0.3), db - 6, nome="AU peito", heroi=True); poe(t + 0.02, catraca(4, 0.1, 1500), db - 11, pan=0.3, nome="o vidro treme")

# a festa conversa, segura a respiração quando o Teo aponta, e volta quando ele vai embora
l2_festa(638.07, 643.5, -26); l2_festa(654.2, 664.6, -28, 3.0); l2_festa(665.5, 673.1, -29, 1.5); l2_festa(674.95, 675.75, -27)
trilha("6bf2554c6e", 638.07, 643.5, 8.0, M - 1, sai=0.12)
trilha("7079b8db22", 655.08, 664.66, 14.0, M, sai=0.08); trilha("7079b8db22", 665.6, 668.9, 40.0, M - 2, sai=0.5)

# 19.1 o boné pousa na mesa feito uma nave
e = l2(638.07); e(0.05, "cccfeaa553", -13, corta=1.2, some=0.4, nome="festa"); e(0.95, "945e0d9ade", -19, pan=0.4, nome="colher no copo")
e = l2(639.56); e(0.10, vento(0.36, 240, 900, 0.7), -13, nome="o boné desce"); e(0.44, tum(74, 0.32, 0.1, 0.45), -2, nome="o boné pousa", heroi=True); e(0.46, "85eba69fb1", -14, corta=0.5, some=0.2, nome="os pratos tremem")
# 19.2 desce pela aba, e o dedo aponta
e = l2(641.15); e(0.14, esfrega(0.48, 7, (900, 4200)), -9, pan=-0.2, nome="escorrega na aba"); e(0.16, apito(1250, 520, 0.44, 1.2), -11, nome="uiii"); e(0.77, sininho(1568, 0.4), -9, nome="plim dos pés"); e(0.78, passo(1.6), -10, nome="cai em pé"); e(1.42, tum(68, 0.26, 0.08, 0.6), -4, pan=0.4, nome="o dedo do Teo")
for k, tt in enumerate((1.74, 1.88, 2.02)): e(tt, toc(260 + 20 * k, 0.12, 1.4), -9, pan=0.35, nome="aqui, ó")
# 19.3 «Ele está aí.» todo mundo segura o ar, a cadeira cai
e = l2(643.45); e(0.03, borracha(260, 640, 0.2), -11, nome="ela pula da cadeira"); e(0.06, "6d33871ddd", -13, corta=0.7, some=0.3, nome="a festa puxa o ar"); e(0.44, toc(240, 0.2, 1.8), -4, pan=-0.3, nome="a cadeira cai"); e(0.45, tum(82, 0.24, 0.07, 0.4), -9, nome="chão")
e = l2(643.90); e(0.46, "680eb8e03d", -13, corta=0.5, some=0.2, nome="a coroa pesa na mão")
# 19.4 a fila de copos passa por ele e não volta: o xilofone da turma desce e não freia
e = l2(644.77); e(0.36, "32e193449f", -15, corta=0.6, some=0.25, nome="papel da coroa")
e = l2(646.44)
for k, n in enumerate((19, 17, 16, 14, 12, 11, 9, 7, 5, 4, 2, 0)): e(0.10 + 0.094 * k, xilo(NOTA(n), 0.3), -11 - 0.35 * k, pan=0.5 - 0.09 * k, nome="a fila passa")
for tt in (0.28, 0.54, 0.80, 1.02): e(tt, passo(2.6), -15, nome="ele pula: aqui!")
for k in range(13): e(1.10 + 0.135 * k, passo(2.4), -16, pan=0.3 - 0.05 * k, nome="corre atrás")
e(2.42, toc(700, 0.14, 1.0), -10, nome="a coroa no prato"); e(2.44, "680eb8e03d", -14, corta=0.4, some=0.2, nome="papel"); e(2.66, esfrega(0.16, 8, (1800, 6000)), -17, nome="endireita a coroa")
# 19.6 a mão deitada no ar; só o relógio da cozinha
e = l2(650.01); e(0.0, "f55551dcc3", -15, corta=2.3, some=0.4, nome="relógio")
for tt, f in ((0.42, 150), (0.56, 162), (0.70, 176)): e(tt, tum(f, 0.12, 0.03, 0.9), -12, nome="deste tamanho")
e = l2(651.31); e(0.02, borracha(700, 980, 0.2), -17, nome="na ponta do pé"); e(0.56, passo(2.2), -13, nome="o calcanhar desce")
# 19.7 buzina, e o Teo leva a única pista
e = l2(652.31); e(0.10, "e597d12a19", -6, pan=0.5, corta=0.26, some=0.06, nome="bi"); e(0.42, "e597d12a19", -5, pan=0.5, corta=0.6, some=0.2, nome="biii"); e(0.62, toc(300, 0.16, 1.6), -7, nome="boné na cabeça"); e(1.34, sininho(1318, 0.4), -13, nome="continência")
e = l2(654.00); e(0.06, passo(2.4), -15, nome="corre"); e(0.18, passo(2.4), -15, nome="corre"); e(0.30, borracha(900, 420, 0.22), -10, nome="freia na beira"); e(0.50, passo(1.0), -12, pan=0.4, nome="Teo sai"); e(0.70, passo(1.0), -14, pan=0.5, nome="Teo sai"); e(0.84, "a335104898", -13, pan=0.5, corta=1.5, some=0.9, nome="o carro vai")

# 19.8 lâmpada e persiana: cada velhinho puxa a cor para o lado dele
def l2_lampada(e, tt, pan=0.0): e(tt, clique(), -5, pan=pan, nome="a lâmpada acende"); e(tt + 0.06, mola(310, 0.5, 0.12) * 0.7, -16, pan=pan, nome="a lâmpada range")
def l2_persiana(e, tt, pan=0.0): e(tt - 0.05, catraca(9, 0.2, 1700), -10, pan=pan, nome="a persiana corre"); e(tt + 0.13, toc(420, 0.12, 1.2), -10, pan=pan, nome="a persiana bate")
e = l2(655.08); l2_lampada(e, 0.40, -0.4); l2_persiana(e, 0.95, 0.4); l2_lampada(e, 1.45, -0.4); e(0.88, l2_respira(0.34, False), -16, nome="a Lia suspira")
e = l2(656.90); e(0.04, borracha(240, 200, 0.3), -14, nome="bochecha com bochecha"); l2_persiana(e, 0.30, 0.4); l2_lampada(e, 0.72, -0.4); e(0.90, vento(0.36, 300, 2600, 0.8), -9, nome="para dentro do olho")
# 19.9 e 19.10 o mesmo «plim», meio tom abaixo
e = l2(658.16); e(0.02, sininho(1568, 0.7), -7, nome="plim"); e(0.30, toc(1500, 0.06, 0.6), -17, nome="aperta o olho")
e = l2(658.75); e(0.26, sininho(2093, 0.3), -13, pan=-0.3, nome="perfeito"); e(0.32, borracha(500, 260, 0.26), -12, pan=0.5, nome="o outro quase cai")
e = l2(659.84); e(0.02, sininho(1480, 0.7), -7, nome="plim, meio tom abaixo"); e(0.30, toc(1420, 0.06, 0.6), -17, nome="aperta o olho")
e = l2(660.35); e(0.08, borracha(180, 420, 0.26), -11, nome="os dois se levantam"); e(0.38, toc(620, 0.2, 1.8), -2, nome="chifre com chifre", heroi=True); e(0.40, tum(90, 0.2, 0.06, 0.4), -8, nome="testa"); e(0.50, catraca(7, 0.22, 3000), -16, pan=0.5, nome="a fita métrica"); e(0.82, vento(0.24, 1800, 300, 0.7), -11, nome="desce pelo vestido")
# 19.11 a parede de cordas
e = l2(661.39); e(0.48, mola(116, 0.7, 0.1) + 0.5 * xilo(NOTA(-3), 0.7)[: len(mola(116, 0.7, 0.1))], -6, nome="corda azul"); e(0.60, passo(2.6), -18, nome="ponta do pé"); e(0.72, mola(98, 0.7, 0.1) + 0.5 * xilo(NOTA(-6), 0.7)[: len(mola(98, 0.7, 0.1))], -6, nome="corda preta"); e(0.98, xilo(NOTA(12), 0.3), -11, nome="já sei"); e(1.10, xilo(NOTA(16), 0.4), -10, nome="já sei")
e = l2(662.74); e(0.10, sininho(2093, 0.3), -15, nome="o sininho do cadarço"); e(0.28, "d4ae73b33c", -7, tom=1.35, nome="a corda estica"); e(0.32, "d80ad29ba4", -12, corta=0.75, some=0.12, tom=1.2, nome="o fio range")
for tt in (0.30, 0.46, 0.62, 0.78, 0.92): e(tt, passo(2.1), -12, nome="reboca")
e(1.02, borracha(380, 900, 0.16), -12, nome="vira"); e(1.06, "93149ad970", -15, tom=1.75, corta=0.4, some=0.15, nome="a vozinha dele")
e = l2(664.39); e(0.08, vento(0.36, 90, 620, 0.7), -6, pico_em=0.2, pan=-0.2, nome="xô", heroi=True); e(0.28, tum(52, 0.32, 0.1, 0.4), -3, nome="as costas da mão", heroi=True)
e = l2(664.85); e(0.0, apito(1500, 620, 0.2), -9, pan=-0.2, nome="voa"); e(0.20, tum(120, 0.2, 0.05, 1.0), -5, pan=0.1, nome="puf na canela"); e(0.22, sopro(0.42), -9, nome="a nuvem")
# 19.12 o sétimo biscoito
e = l2(665.49)
for k, tt in enumerate((0.34, 0.48, 0.62)): e(tt, l2_gota(520 + 70 * k, 0.16), -8, pan=0.2, nome="pingo de glacê")
e(0.98, toc(1700, 0.06, 0.6), -13, nome="abre um olho"); e(1.12, toc(2000, 0.06, 0.6), -13, nome="abre o outro"); e(1.20, xilo(NOTA(7), 0.14), -15, pan=-0.3, nome="olha"); e(1.36, xilo(NOTA(4), 0.14), -15, pan=0.3, nome="olha"); e(1.42, tum(48, 0.5, 0.2, 0.1), -9, nome="a sombra dos dedos"); e(1.62, clique(), -10, nome="biscoito")
e = l2(667.44); e(0.12, tum(150, 0.12, 0.03, 0.6), -8, pan=-0.3, nome="este?"); e(0.34, tum(165, 0.12, 0.03, 0.6), -8, pan=-0.1, nome="este?"); e(0.62, borracha(320, 560, 0.12), -7, pan=0.1, nome="este."); e(0.70, vento(0.24, 400, 1900, 0.6), -12, nome="sobe"); e(0.84, toc(980, 0.14, 1.4), -6, pan=-0.05, nome="o biscoito tomba"); e(0.92, toc(1180, 0.08, 0.9), -13, nome="toc")
e = l2(668.34); e(0.0, tum(41, 0.9, 0.4, 0.08), -11, nome="o poço branco"); e(0.24, toc(1700, 0.06, 0.6), -13, nome="abre um olho"); e(0.40, xilo(NOTA(9), 0.2), -11, nome="leite?"); e(0.52, xilo(NOTA(8), 0.2), -11, nome="leite."); e(0.60, catraca(9, 0.3, 2600), -15, nome="treme"); e(0.86, borracha(520, 300, 0.24), -12, nome="de pé")
# 19.13 o latido de 5.10, igual
e = l2(669.47); e(0.05, borracha(900, 760, 0.28), -17, pan=-0.3, nome="focinho no vidro"); e(0.52, apito(700, 1500, 0.1), -10, pan=-0.3, nome="orelha em pé"); e(0.80, l2_respira(0.24), -9, pan=-0.3, nome="enche o peito"); l2_latido(670.52); l2_latido(670.87, -2.0)
e = l2(671.07); e(0.02, l2_gota(700, 0.2), -13, nome="o leite faz roda"); e(0.16, l2_gota(560, 0.2), -16, nome="o leite faz roda")
# 19.14 ganhou um chapéu
e = l2(671.68); e(0.42, estalo(0.07, 2000, 9000, 0.007), -4, pan=0.1, nome="tlec do elástico"); e(0.43, mola(560, 0.3, 0.4), -9, pan=0.1, nome="tlec do elástico"); e(0.50, "c3e7791d93", -17, corta=0.4, some=0.2, pan=0.1, nome="sacode a orelha")
e = l2(672.45); e(0.04, xilo(NOTA(12), 0.2), -12, nome="isso, você!"); e(0.34, borracha(520, 230, 0.34), -12, nome="não adianta"); e(0.40, "c84a520e56", -16, corta=0.5, some=0.25, pan=-0.3, nome="o cachorro chora baixinho")
# 19.15 um dedo do leite: tudo para no vão. Só um pingo
e = l2(673.13); e(0.18, tum(46, 0.4, 0.14, 0.15), -6, nome="para"); e(1.06, l2_gota(1150, 0.24), -7, nome="um pingo")
e = l2(674.75); e(0.02, toc(1900, 0.14, 0.9), -10, nome="a beira do prato"); e(0.32, vento(0.22, 900, 260, 0.6), -17, nome="a mão some"); e(0.56, l2_respira(0.3, False), -5, nome="respira tudo de uma vez"); e(0.74, xilo(NOTA(9), 0.2), -13, nome="levanta a cabeça"); e(0.84, xilo(NOTA(16), 0.3), -12, nome="a irmã")
