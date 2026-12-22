# Efeitos e trilha da cena 8 (257,11–291,96). Instantes = corte do plano + o MESMO nome de cena08.tsx / cena08b.tsx.
# Ajudantes que outros lotes podem usar: `em(corte)`, `arrulho`, `revoada`, `assobio`, `tiq` (relógio de bolso), `TAC` (relógio da torre).

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def arrulho(d=0.4, f=300, sobe=1.12):
    """pombo: gargarejo grave de boca fechada"""
    t = T(d); p = varre(f * sobe ** np.sin(np.pi * t / d) * (1 + 0.02 * np.sin(2 * np.pi * 26 * t))); return borda((np.sin(p) + 0.35 * np.sin(2 * p) + 0.12 * np.sin(3 * p)) * (0.55 + 0.45 * np.sin(2 * np.pi * 26 * t)) * np.sin(np.pi * t / d) ** 0.6, 0.02, 0.06)
def revoada(d=0.6, hz=11, morre=0.35):
    """asas de pombo: pancadas de ar que ficam mais fracas com a distância"""
    y = np.zeros(int((d + 0.12) * SR)); k = 0
    while k / hz < d:
        n = faixa(ruido(0.09), 260 if k % 2 else 420, 2600) * np.exp(-T(0.09) / 0.022); a = int(k / hz * SR); y[a : a + len(n)] += n * np.exp(-(k / hz) / morre) * (0.75 + 0.25 * (k % 2)); k += 1
    return borda(y, 0.002, 0.05)
def assobio(notas, vib=0.012):
    """alguém assobiando: [(duração, semitom de saída, semitom de chegada)…]"""
    return np.concatenate([apito(NOTA(a), NOTA(b), d, 1.0, vib if d > 0.2 else 0) * np.clip(np.sin(np.pi * T(d) / d) * 2.2, 0, 1) for d, a, b in notas])
def tiq(k=0): return estalo(0.025, 3600, 9500, 0.003) + 0.7 * toc(3300 if k % 2 else 2850, 0.025, 0.3)[: int(0.025 * SR)]
def TAC(k=0): return 0.9 * toc(720 if k % 2 else 610, 0.16, 2.2) + 0.5 * tum(150, 0.16, 0.03, 0.4)
def clac(): return clique()
def corre_elos(d, n=9): return catraca(n, d, 4200)

# ------------------------------------------------------------------ 8.1 o freio, o «ufa», o portão
B(257.11, "7448021410", -27, corta=7.6, some=0.6)  # manhã de cidade pequena
q = em(257.11)
q(0.02, tum(48, 0.4, 0.12, 0.6), -8, nome="passo do gigante"); q(0.20, tum(48, 0.4, 0.12, 0.6), -7, nome="passo do gigante"); q(0.30, esfrega(0.3, 24, (300, 2600)), -10, pan=0.2, nome="freia de sola"); q(0.46, tum(40, 0.5, 0.16, 0.8), -3, nome="para rente ao portão", heroi=True)
q(0.42, revoada(0.7, 12), -13, pan=0.4, nome="dois pombos fogem"); q(0.76, sopro(0.3), -12, nome="ufa"); q(0.98, borracha(300, 420, 0.1), -20, nome="puxa o casaco"); q(1.44, esfrega(0.24, 70, (2500, 9000)), -15, pico_em=0.1, nome="pente")
q = em(259.00)
q(0.10, toc(480, 0.4, 2.6) + 0.7 * toc(1310, 0.4, 2.0), -4, pan=-0.1, nome="portão bate"); q(0.14, toc(260, 0.18, 2.4), -6, nome="bonc na testa"); q(0.16, mola(520, 0.4, 0.4), -13, nome="treme"); q(0.24, vento(0.3, 240, 1600), -18, pico_em=0.12, nome="câmera sai")
q(0.50, apito(620, 980, 0.14), -16, nome="mostra a tampa"); q(0.72, mola(380, 0.32, 0.2), -19, nome="não, não"); q(1.28, clac(), -8, nome="fecha o relógio")
# ------------------------------------------------------------------ 8.2 a pedra, a corrente, o coelho de sombra
q = em(260.42)
q(0.34, passo(1.5), -10, nome="sola na pedra"); q(0.64, passo(1.35), -10, nome="outra sola"); q(0.84, esfrega(0.2, 30, (900, 4200)), -15, nome="rebolada nos sulcos")
for k, t in enumerate((1.10, 1.24, 1.38)): q(t, passo(1.8 + 0.2 * k), -15, nome="tapinha")
q = em(261.95)
q(0.10, corre_elos(0.28), -15, nome="corrente corre"); q(0.42, mola(1150, 0.24, 0.3), -17, nome="balança"); q(0.63, clac(), -7, nome="clac da tampa")
for k in range(8): poe(262.70 + 0.25 * k, tiq(k), -17, nome="tique de bolso")
q = em(263.33)
q(0.52, sininho(2100, 0.2), -19, nome="susto"); q(0.60, mola(860, 0.2, 0.4), -12, pan=0.2, nome="o coelho pula"); q(0.78, toc(900, 0.08), -15, pan=0.3, nome="pousa"); q(1.16, vento(0.3, 120, 700), -14, pico_em=0.12, nome="a sombra grande")
# ------------------------------------------------------------------ 8.3 duelo de faroeste: assobio nosso, caneladas de olhar, plim
q = em(264.85)
q(0.10, assobio([(0.34, -1, -1), (0.16, 4, 4), (0.16, 7, 7), (0.62, 6, 6)]), -18, pan=-0.2, nome="assobio de duelo"); q(0.46, toc(210, 0.2, 2.6), -14, nome="vira")
q = em(265.85)
for k, t in enumerate((0.14, 0.46, 0.76)): q(t, tum(92 + 14 * k, 0.24, 0.06, 0.3), -9, pan=(-0.3, 0.3, 0)[k], nome="tambor do olhar")
q(0.56, assobio([(0.2, 2, 2), (0.26, -1, -1)]), -20, pan=0.2, nome="assobio responde")
q = em(266.94)
q(0.02, vento(0.56, 200, 1500, 0.7), -15, pico_em=0.36, nome="câmera recua"); q(0.54, apito(900, 420, 0.14), -13, nome="encolhe a barriga"); q(0.72, tum(80, 0.2, 0.05, 0.3), -11, nome="pose"); q(0.84, acorde([(0, NOTA(24)), (0.05, NOTA(31))], 0.7), -10, pan=0.2, nome="plim no vidro")
# ------------------------------------------------------------------ 8.4 quatro minutos, quatro notas
for t, n in ((268.70, 0), (269.15, 4), (269.87, 7), (270.75, 12)): poe(t, toc(560, 0.18, 2.6) + 0.5 * tum(130, 0.18, 0.03, 0.4), -6, nome="ponteiro"); poe(t + 0.01, xilo(NOTA(n), 0.7), -8, nome="escada de notas")
q = em(269.45)
q(0.12, esfrega(0.3, 40, (1500, 6000)), -17, pan=0.3, nome="unhas do pombo no metal"); q(0.44, revoada(0.5, 13), -12, pan=0.4, nome="pombo voa")
q = em(270.65)
q(0.14, mola(300, 0.3, 0.12), -16, nome="passou do ponto"); q(0.54, toc(820, 0.1, 1.2), -9, nome="volta um risquinho"); q(0.78, borracha(420, 300, 0.12), -15, nome="pombo pousa no topete")
# ------------------------------------------------------------------ 8.5 dois tiques que viram um
q = em(271.68)
for k in range(4): q(0.12 + 0.3 * k, tiq(k), -12, pan=-0.35, nome="tique de bolso")
for k in range(3): q(0.30 + 0.3 * k, TAC(k), -14, pan=0.35, nome="tique da torre")
for k in range(5): q(1.16 + 0.3 * k, tiq(k), -11, nome="os dois juntos"); q(1.16 + 0.3 * k, TAC(k), -12, nome="os dois juntos")
q(1.05, apito(500, 760, 0.12), -21, nome="orelha em pé"); q(1.50, vento(0.6, 90, 620, 0.6), -13, pico_em=0.36, nome="o gigante nasce"); q(1.40, apito(1500, 1100, 0.12), -19, nome="tufo cai"); q(1.74, apito(1350, 980, 0.12), -19, nome="tufo cai")
q(1.80, revoada(0.34, 13), -18, pan=0.4, nome="outro pombo chega"); q(2.46, clac(), -5, nome="fecha")
# 8.6: silêncio escrito (só a voz dele)
# ------------------------------------------------------------------ 8.7 a mesma escada, ao contrário e murchando
q = em(275.32)
q(0.02, assobio([(0.14, 0, 0), (0.14, 4, 4), (0.14, 7, 7), (0.24, 12, 12)]), -12, pan=-0.3, nome="Gil assobia a escada"); q(0.80, corre_elos(0.14, 5), -17, nome="corrente"); q(0.98, clac(), -8, nome="abre")
q = em(276.45)
for t, n in ((0.12, 12), (0.28, 7), (0.44, 4), (0.60, 0)): q(t, toc(430, 0.18, 2.8) + 0.6 * tum(105, 0.18, 0.04, 0.5), -5, nome="tuc para trás"); q(t + 0.01, assobio([(0.15, n - 0.3, n - 1.4)]), -13, nome="assobio murcha")
q = em(277.35)
q(0.10, assobio([(0.5, -1.2, -8)], 0.03), -12, nome="desafina até o fim"); q(0.40, sopro(0.14), -20, nome="cai uma pétala"); q(0.56, passo(1.3), -11, pan=0.3, nome="degrau entra"); q(0.76, toc(300, 0.22, 2.6), -7, pan=0.3, nome="escada encosta")
# ------------------------------------------------------------------ 8.8 consulta médica: toc, toc, toc; lá dentro, um relógio manco
q = em(278.30)
for k in range(5): q(0.04 + 0.17 * k, passo(1.9 + 0.12 * k), -13, nome="degrau")
for k, t in enumerate((1.16, 1.42, 1.68)): q(t, toc(230 + 14 * k, 0.22, 3.0) + 0.4 * tum(95, 0.22, 0.05, 0.3), -6, nome="toc na parede")
q(0.72, revoada(0.34, 12), -17, pan=0.4, nome="o pombo vem ver"); q(1.36, arrulho(0.26, 340), -19, pan=0.4, nome="hum?")
q = em(280.27)
for k, t in enumerate((0.25, 0.60, 0.98, 1.12)): q(t, TAC(k % 2 + (k == 3)) + 0.5 * tum(70, 0.16, 0.05, 0.5)[: len(TAC(0))], (-7, -7, -8, -3)[k], nome="tac manco")
q(1.12, mola(150, 0.5, 0.2), -13, nome="dente torto")
# ------------------------------------------------------------------ 8.9 o furinho
q = em(281.91)
q(0.10, borracha(260, 210, 0.08), -11, nome="o mindinho não cabe"); q(0.40, toc(1500, 0.07, 0.8) + 0.5 * estalo(0.07, 1800, 7000, 0.006), -6, nome="tic do lápis")
q = em(282.49)
q(0.50, tum(62, 0.3, 0.08, 0.4), -13, nome="alguém atrás"); q(0.68, apito(600, 1500, 0.14), -9, nome="pulo"); q(0.70, mola(700, 0.26, 0.35), -14, nome="treme")
# ------------------------------------------------------------------ 8.10 o pano dos 100
q = em(283.40)
q(0.02, bib("e1caf5366b"), -10, corta=0.5, some=0.12, nome="pano abre"); q(0.42, tum(90, 0.3, 0.07, 0.5), -8, nome="pano estica"); q(0.56, bib("c7fc403710"), -8, pico_em=0.1, tom=0.9, nome="cabeça no zero"); q(0.90, sopro(0.24), -17, nome="conformado")
q(1.16, trombone([(0.0, 0.34, 392, 415)], 0.36), -8, pan=-0.5, nome="corneta de teste"); q(1.50, apito(1300, 700, 0.12), -15, pan=-0.5, nome="corneta enrola"); q(2.0, vento(0.24, 130, 800), -12, pan=0.4, pico_em=0.1, nome="o olho chega")
# ------------------------------------------------------------------ 8.11 um tantinho assim
q = em(285.80)
q(0.14, borracha(700, 1150, 0.12), -14, nome="mede com os dedos"); q(0.86, vento(0.2, 700, 3000), -17, pico_em=0.1, nome="passa na frente do furinho"); q(1.02, acorde([(0, NOTA(19)), (0.06, NOTA(24))], 0.5), -11, nome="cabe")
q = em(287.41)
q(0.18, tum(66, 0.3, 0.08, 0.4), -9, nome="eu?"); q(0.54, borracha(240, 420, 0.14), -13, nome="junta os dedos dele"); q(0.60, revoada(0.3, 12), -17, pan=0.4, nome="chega o terceiro"); q(0.88, arrulho(0.24, 320), -17, pan=0.3, nome="pousa"); q(1.0, xilo(NOTA(7), 0.3) , -14, nome="honrado"); q(1.1, xilo(NOTA(12), 0.5), -13, nome="honrado")
# ------------------------------------------------------------------ 8.12 o «sim» de guindaste, a ventania, três pombos ofendidos
q = em(288.78)
q(0.14, bib("f567a09fd7"), -13, de=0.2, corta=0.5, tom=0.6, some=0.1, nome="porta de catedral"); q(0.44, vento(0.75, 90, 1200, 0.72), -6, pico_em=0.5, nome="o sim desce"); q(0.52, bib("2584d99476"), -13, corta=0.62, some=0.05, nome="o pano bate")
q = em(289.91)
q(0.0, tum(42, 0.6, 0.16, 0.7), -1, nome="VENTANIA", heroi=True); q(0.0, vento(0.85, 200, 3800, 0.2, 1.0), -5, pico_em=0.16, nome="rajada"); q(0.02, bib("2584d99476"), -9, de=0.6, corta=0.72, some=0.1, tom=0.8, nome="Gil bandeira"); q(0.1, apito(1500, 700, 0.5, 1.0, 0.05), -15, pan=-0.3, nome="lá vai a flor")
q = em(290.65)
for k, t in enumerate((0.10, 0.24, 0.38)): q(t, revoada(0.95 - 0.12 * k, 9 + k, 0.5), -7, pan=(0, -0.6, 0.6)[k], nome="pombo levanta voo"); q(t + 0.1, arrulho(0.3, (430, 380, 470)[k], 1.35), -9, pan=(0, -0.5, 0.5)[k], nome="arrulho bravo")
q(0.74, borracha(420, 240, 0.16), -14, nome="ops")
# ------------------------------------------------------------------ trilha
trilha("d2bae705d0", 257.3, 264.8, 32.0, M, 0.3, 0.1)     # conto de cidade pequena
trilha("32de89c085", 278.3, 283.1, 12.0, M + 1, 0.3, 0.06)  # investigação (tique-taque de quebra-cabeça)
trilha("6bf2554c6e", 283.42, 289.86, 0.0, M + 0.5, 0.05, 0.05)  # sábado de festa; a ventania corta
