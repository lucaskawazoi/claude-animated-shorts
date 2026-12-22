# Efeitos e trilha da cena 17 (580,62–617,85). Instantes = corte do plano + o MESMO nome de cena17.tsx / cena17b.tsx / cena17c.tsx.
# Ajudantes que outros lotes podem usar: `realejo` (caixinha de música de engrenagem), `pianinho` (piano de foto antiga), `abafa` (som visto de dentro do relógio), `rolha`, `dong` (sino de bronze de qualquer tamanho), `zumbido` (o apito fino que fica no ouvido), `plic` (gota), `piu` (passarinho), `ploc` (pálpebra).

def dong(f=220, d=1.2, cai=0.5):
    """sino de bronze: parciais desafinados que morrem em tempos diferentes"""
    t = T(d); y = sum(a * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t / (cai * q)) for k, a, q in ((0.5, 0.55, 1.6), (1, 1, 1), (1.19, 0.7, 0.9), (1.5, 0.35, 0.6), (2, 0.6, 0.5), (2.74, 0.35, 0.3), (3.76, 0.2, 0.2), (5.4, 0.12, 0.1)))
    y[: int(0.012 * SR)] += 0.6 * faixa(_r(0.012), 800, 6000)[: int(0.012 * SR)]; return borda(y, 0.0008, 0.12)
def zumbido(d, f=3150): t = T(d); return borda(np.sin(2 * np.pi * f * t) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.9 * t)) + 0.35 * np.sin(2 * np.pi * 1.5 * f * t), 0.12, 0.05)
def plic(f=900): return apito(f, 2.3 * f, 0.07, 1.0)
def piu(d=0.5):
    """passarinho satisfeito: três notas que escorregam"""
    return np.concatenate([apito(a, b, d * k, 1.0) * np.clip(np.sin(np.pi * T(d * k) / (d * k)) * 2, 0, 1) for a, b, k in ((3300, 4200, 0.22), (3000, 2500, 0.18), (3500, 4600, 0.28), (4200, 3100, 0.32))])
def ploc(): return borracha(520, 260, 0.08)
def abafa(y, hi=520): return faixa(y, 40, hi)
def rolha(): return junta(borracha(210, 980, 0.07), tum(120, 0.12, 0.03, 0.5))
def realejo(notas, d):
    """órgão de tubinho tocado por engrenagem: [(instante, semitom, duração)…]"""
    y = np.zeros(len(T(d)))
    for a, s, k in notas:
        t = T(k); f = NOTA(s); n = sum(g * np.sin(2 * np.pi * h * f * t + 0.25 * np.sin(2 * np.pi * 6.5 * t)) for h, g in ((1, 1), (2, 0.55), (3, 0.4), (4, 0.2), (6, 0.1))); i = int(a * SR); n = borda(n, 0.012, 0.05); y[i : i + len(n)] += n[: len(y) - i]
    return y
def pianinho(notas, d):
    """piano de foto antiga: duas cordas mal afinadas, disco que roda torto"""
    y = np.zeros(len(T(d)))
    for a, s, g in notas:
        k = min(1.4, d - a); t = T(k); f = NOTA(s) * (1 + 0.0035 * np.sin(2 * np.pi * 0.9 * (t + a))); p = varre(f); n = g * sum(q * np.sin(h * p * m) * np.exp(-t * (1.7 + 0.9 * h)) for h, q in ((1, 1), (2, 0.5), (3, 0.3), (4, 0.16), (5, 0.08)) for m in (1, 1.0036)); n[: int(0.006 * SR)] += 0.25 * faixa(_r(0.006), 900, 4000)[: int(0.006 * SR)]; i = int(a * SR); n = borda(n, 0.001, 0.06); y[i : i + len(n)] += n[: len(y) - i]
    return faixa(y, 260, 4200)

# ------------------------------------------------------------------ 17.1 acorda na faixa de pedestre; a manta vira deserto
B(580.62, "722546d54d", -30, corta=3.1, some=0.4)
q = em(580.62)
q(0.02, 0.8 * toc(1900, 0.2, 0.8) + 0.5 * toc(2550, 0.2, 0.6), -13, nome="despertador")
q(0.3, bib("e597d12a19"), -21, pan=0.6, corta=0.34, some=0.1, nome="buzina educada"); q(0.34, bocejo(0.28, 300), -13, nome="bocejo"); q(0.6, clique(), -15, nome="pega a chave")
for k, t in enumerate((0.76, 0.93)): q(t, catraca(4, 0.13, 2500 + 500 * k), -8, nome="a chave gira")
q(1.12, acorde([(0.03 * k, NOTA(24 - 3 * k)) for k in range(6)], 0.5), -11, nome="brilha"); q(1.14, bib("d7a7a50ab1"), -9, corta=0.5, some=0.15, nome="encolhe"); q(1.38, plic(1300), -10, nome="plim")
q = em(582.2)
q(0.0, vento(1.6, 260, 1500, 0.5, 0.6), -17, nome="vento de deserto")
for k in range(7): q(0.03 + 0.1 * k, passo(1.7), -17, pan=-0.2 + 0.04 * k, nome="passinhos")
q(0.72, estalo(0.05, 1500, 7000, 0.006), -13, nome="para, mão na testa"); q(0.86, apito(820, 430, 0.28, 0.7), -14, nome="ih, é longe"); q(1.1, navio([(0, 0), (0.18, 0.6), (0.4, 0.9), (0.48, 0)], 88), -13, nome="uma aba desce como nave")
# ------------------------------------------------------------------ 17.2 o capitão do boné
q = em(583.79)
for k in range(6): q(0.06 + 0.25 * k, passo(0.8 + 0.1 * (k % 2)), -15, nome="o Teo corre")
q(0.0, bib("f567a09fd7"), -20, corta=1.5, some=0.2, nome="convés range"); q(0.2, apito(420, 640, 0.09, 0.7), -15, nome="à frente!")
q(0.36, borracha(230, 420, 0.13), -9, pan=-0.2, nome="puxa os dois fios"); q(0.56, vento(0.34, 400, 3200, 0.4), -9, pan=0.5, pico_em=0.13, nome="o galho passa"); q(0.56, esfrega(0.2, 19, (2600, 9000)), -13, pan=0.6, nome="folhas")
q(0.88, borracha(260, 470, 0.13), -9, pan=0.3, nome="puxa a direita"); q(1.12, vento(0.3, 300, 2600, 0.4), -9, pan=-0.5, pico_em=0.12, nome="a placa passa"); q(1.14, dong(760, 0.4, 0.16), -13, pan=-0.6, nome="a placa treme"); q(1.26, bib("b0d48e0b1d"), -14, tom=1.5, corta=0.55, some=0.25, nome="apito de navio")
q = em(585.37)
B(585.37, "8248dd5bed", -20, corta=2.6, some=0.4)
q(0.18, apito(520, 1350, 0.24, 0.8), -11, nome="pula"); q(0.44, toc(980, 0.09, 0.7), -9, nome="pousa na palma"); q(0.52, risinho(0.3, 2, 5, 420), -17, nome="o Teo ri")
q(0.86, junta(tum(74, 0.36, 0.08, 0.6), 0.7 * toc(300, 0.3, 1.8), 0.4 * dong(255, 0.36, 0.2)), -6, heroi=True, nome="toc no portão"); q(1.0, estalo(0.1, 500, 3500, 0.012), -9, nome="mão na testa"); q(1.04, apito(760, 520, 0.2, 0.8), -12, nome="ai")
for k in range(3): q(1.06 + 0.07 * k, sininho(NOTA(19 + 5 * (k % 2)), 0.25), -19, pan=-0.2 + 0.2 * k, nome="estrelas")
# ------------------------------------------------------------------ 17.3 o dedo-trampolim; a rolha
q = em(586.68)
q(0.06, mola(150, 0.28, 0.3), -15, nome="o dedo enverga"); q(0.36, mola(300, 0.5, 0.6), -5, nome="trampolim"); q(0.38, apito(600, 1750, 0.2, 0.9), -11, nome="voa"); q(0.6, vento(0.2, 500, 3800, 1.3), -9, pico_em=0.14, nome="mergulha")
q = em(587.5)
q(0.2, vento(0.3, 300, 2400, 0.6), -13, pico_em=0.18, nome="a câmera vai atrás"); q(0.28, borracha(420, 150, 0.12), -7, nome="entala no peito")
for k in range(9): q(0.36 + 0.078 * k, passo(1.9), -16 + (k % 3), pan=0.1 * (-1) ** k, nome="as pernas se debatem")
q(0.62, arrulho(0.3, 330, 1.25), -13, pan=-0.4, nome="hã?"); q(1.1, apito(520, 380, 0.14, 0.6), -17, nome="desiste"); q(1.24, tum(96, 0.12, 0.04, 0.4), -10, nome="ponta do dedo"); q(1.26, borracha(130, 230, 0.18), -11, nome="empurra")
q(1.46, rolha(), 0, nome="ploc"); q(1.52, bib("cbb8793a17"), -13, corta=0.6, some=0.3, nome="ouro")
# ------------------------------------------------------------------ 17.4 roda-gigante de engrenagem: realejo que para num solavanco
_val = [(0, 0), (1, 4), (2, 7), (3, 9), (4, 7), (5, 4), (6, 5), (7, 9), (8, 12), (9, 11), (10, 9), (11, 7), (12, 12), (13, 16)]
q = em(589.4)
q(0.02, realejo([(0.143 * k, s, 0.13) for k, s in _val] + [(0.143 * k, b - 12, 0.1) for k, b in ((0, 0), (1, 7), (2, 7), (3, 0), (4, 7), (5, 7), (6, 5), (7, 9), (8, 9), (9, 7), (10, 11), (11, 11), (12, 0), (13, 7))], 2.02), -12, nome="realejo de engrenagem")
for k in range(14): q(0.02 + 0.143 * k, tiq(k), -19, pan=0.3 * (-1) ** k, nome="dentes")
q(0.42, risinho(0.5, 1, 9, 620), -15, nome="parque de diversões"); q(0.86, apito(1500, 640, 0.6, 0.5), -20, pan=0.4, nome="um parafuso desce")
q = em(591.09)
q(0.33, junta(tum(58, 0.4, 0.11, 0.7), 0.6 * toc(240, 0.3, 2)), -3, nome="a roda para"); q(0.34, apito(NOTA(16), NOTA(4), 0.3, 0.8), -11, nome="o realejo morre"); q(0.4, bib("f567a09fd7"), -12, tom=0.9, corta=0.85, some=0.2, nome="a cadeirinha balança"); q(0.87, vento(0.5, 60, 420, 0.5), -11, pico_em=0.25, nome="a máquina inteira")
q(0.8, TAC(0), -11, nome="tac"); q(1.08, TAC(1), -8, nome="tac"); q(1.17, tiq(1), -9, nome="tac")
# ------------------------------------------------------------------ 17.5 o relógio manca; o ombro; um compasso só, limpo
q = em(592.38)
for a, forte in ((0.34, 0), (1.06, 2)): q(a, TAC(0), -5 + forte, nome="tac"); q(a + 0.09, toc(470, 0.1, 1.4), -10 + forte, nome="ta-tac"); q(a, mola(170, 0.4, 0.4), -14, pan=0.4, nome="o dente escapa")
q(0.38, apito(500, 900, 0.09, 0.8), -14, nome="susto"); q(0.66, catraca(5, 0.3, 1500), -13, pan=0.4, nome="sobe o dente"); q(1.12, apito(700, 480, 0.16, 0.7), -13, nome="ui"); q(1.34, apito(330, 520, 0.1, 0.7), -13, nome="decidido")
q = em(593.97)
q(0.02, borracha(110, 190, 0.34), -9, nome="empurra: nada")
for k in range(3): q(0.43 + 0.06 * k, passo(1.2), -14, nome="toma distância")
q(0.64, apito(300, 460, 0.1, 0.7), -14, nome="mira")
for k in range(3): q(0.8 + 0.045 * k, passo(1.4), -11, nome="corre")
q(0.93, junta(tum(60, 0.46, 0.13, 0.9), 0.8 * toc(210, 0.4, 2.2), 0.6 * catraca(7, 0.3, 1100)), 0, nome="crrac")
q(1.38, dong(660, 0.8, 0.4), -6, nome="o dente senta no lugar"); q(1.5, acorde([(0.05 * k, NOTA(n)) for k, n in enumerate((0, 7, 12, 16))], 0.7), -12, nome="certo")
q(1.6, TAC(1), -7, nome="um compasso só, limpo")
# ------------------------------------------------------------------ 17.6 a orelha do lado de fora; o eclipse do lado de dentro
q = em(595.82)
B(595.82, "8248dd5bed", -24, corta=1.38, some=0.03)
q(0.05, bib("f567a09fd7"), -22, corta=0.4, some=0.1, nome="a escada range"); q(0.16, esfrega(0.16, 14, (1500, 6000)), -17, nome="encosta a orelha")
for k in range(3): q(0.12 + 0.476 * k, abafa(TAC(k), 480), -9, nome="bate certo, abafado")
q = em(597.2)
for k in range(4): q(0.12 + 0.476 * k, TAC(k), -13 - 2 * (k > 0), nome="compasso limpo")
q(0.0, esfrega(0.26, 9, (900, 4200)), -16, nome="lustra o dente"); q(0.48, vento(0.5, 40, 240, 0.45), -6, pico_em=0.22, nome="a orelha tapa o sol")
q(0.52, faixa(_r(0.42), 180, 900) * np.sin(np.pi * T(0.42) / 0.42), -11, nome="respira"); q(1.0, faixa(_r(0.5), 120, 620) * np.sin(np.pi * T(0.5) / 0.5) ** 0.7, -12, nome="respira"); q(1.02, apito(640, 1250, 0.08, 0.8), -12, nome="flagrado")
# ------------------------------------------------------------------ 17.7 «Tem alguém aí?»: o olho; as molas zunem
q = em(598.77)
for k in range(2): q(0.02 + 0.07 * k, passo(1.6), -13, nome="corre")
q(0.16, junta(tum(44, 0.6, 0.18, 0.4), 0.3 * dong(98, 0.6, 0.5)), -5, nome="o olho"); q(0.24, vento(0.36, 90, 700, 0.5), -13, nome="os cílios varrem")
for k, t in enumerate((0.2, 0.42, 0.64)): q(t, mola(140 + 50 * k, 0.55, 0.12), -18, pan=(-0.6, 0.5, -0.2)[k], nome="a voz faz a mola zunir")
q(1.02, sininho(NOTA(16), 0.35), -12, nome="tem uma ideia")
# ------------------------------------------------------------------ 17.8 «Ninguém.»: a palavra pequena, com eco de sino
q = em(599.97)
q(0.06, dong(523, 1.2, 0.8), -7, nome="eco de sino"); q(0.28, dong(784, 1.0, 0.7), -10, nome="eco de sino"); q(0.82, borracha(170, 70, 0.14), -5, nome="o olho pisca"); q(0.98, acorde([(0, NOTA(12)), (0.06, NOTA(16)), (0.12, NOTA(21))], 0.4), -13, nome="a melhor piada da vida")
# ------------------------------------------------------------------ 17.9 toc, toc: obrigado
q = em(601.29)
q(0.1, esfrega(0.3, 6, (900, 3800)), -20, pan=-0.4, nome="faz que sim")
for k, t in enumerate((0.98, 1.24)): q(t, junta(toc(290 + 25 * k, 0.24, 2.4), 0.6 * tum(105, 0.24, 0.05, 0.5)), -3, pan=-0.2, nome="toc")
q(1.3, garoa(0.5, 40), -13, pan=0.35, nome="poeira de ouro"); q(1.34, bib("cbb8793a17"), -18, corta=0.7, some=0.3, pan=0.35, nome="ouro"); q(1.66, apito(620, 880, 0.12, 0.7), -13, pan=0.4, nome="reverência")
# ------------------------------------------------------------------ 17.10 «tac». Um segundo de nada.
q = em(603.45)
q(0.2, TAC(0), 0, nome="tac"); q(0.2, tum(66, 0.3, 0.09, 0.3), -9, nome="os dois ponteiros se encontram")
# ------------------------------------------------------------------ 17.11 doze sinos, doze poses, sem música
q = em(604.42)
q(0.02, bib("f567a09fd7"), -13, tom=0.75, corta=0.26, some=0.05, nome="o martelo recua"); q(0.42, vento(0.2, 200, 1800, 1.1), -7, pico_em=0.18, nome="vem")
q = em(604.85); _b = 0.257
_piada = (borracha(700, 160, 0.09), apito(1200, 500, 0.14, 0.9), apito(420, 1100, 0.16, 0.8), dong(1760, 0.24, 0.3), dong(1320, 0.24, 0.3), sininho(NOTA(19), 0.2), faixa(np.sign(np.sin(2 * np.pi * 100 * T(0.18))) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 23 * T(0.18)))) + 0.5 * _r(0.18), 300, 7000), dong(2350, 0.24, 0.24), borracha(620, 210, 0.14), borracha(190, 760, 0.16), apito(900, 420, 0.14, 0.8))
for i in range(12):
    u = i == 11; q(_b * i, dong(147 if u else 165, 2.6 if u else 0.9, 1.3 if u else 0.42), -3 if u else (-5 if i == 0 else -5), heroi=(i == 0), nome="sino"); q(_b * i, tum(46, 0.3, 0.08, 0.6), -9 if i in (0, 11) else -11, nome="bate no peito")
    if not u: q(_b * i + 0.045, _piada[i], -12, pan=-0.15 + 0.08 * (i % 5), nome="a pose")
q(_b * 11 + 0.02, zumbido(10.1), -26, nome="o apito que não vai embora")
# ------------------------------------------------------------------ 17.12 a praça inteira aplaude, por baixo do apito
_pal = bib("ef7be773ff"); _ova = bib("545f8f5e9f")
q = em(608.19)
q(0.0, faixa(_ova[: int(1.5 * SR)], 60, 700), -12, some=0.2, nome="palmas atrás do apito"); q(0.55, _ova[int(0.5 * SR) :], -14, corta=2.3, some=0.6, nome="a praça"); q(0.7, bib("c08544fdb3"), -17, corta=1.9, some=0.6, nome="êêê")
q(0.12, acorde([(0.04 * k, NOTA(n)) for k, n in enumerate((0, 4, 7, 12))], 0.6), -13, nome="agradece"); q(0.8, xilo(NOTA(16), 0.3), -14, nome="agradece do outro lado"); q(1.22, estalo(0.05, 1200, 6000, 0.008), -12, nome="beijo")
q = em(609.58)
q(0.58, vento(0.36, 200, 2600, 0.85), -9, pico_em=0.3, nome="da praça para ele"); q(0.6, bib("4d25459af2"), -8, corta=0.3, some=0.1, nome="papel picado é um lençol"); q(0.78, bib("e1caf5366b"), -11, corta=0.3, some=0.1, nome="escorrega"); q(0.98, apito(460, 380, 0.18, 0.6), -13, nome="ah, tudo bem")
# ------------------------------------------------------------------ 17.13 uma lágrima só; a praça longe
q = em(610.71)
q(0.0, abafa(_pal, 1500), -22, corta=1.9, some=0.6, nome="a praça longe"); q(0.3, clique(), -14, nome="tira os óculos"); q(0.54, esfrega(0.4, 8, (1200, 5200)), -14, nome="a gravata enxuga"); q(1.02, clique(), -13, nome="óculos tortos")
q(0.94, asas(0.34, 38), -12, pan=0.4, nome="o pombo chega"); q(1.42, arrulho(0.3, 300, 1.1), -13, pan=0.3, nome="olha para ele"); q(1.74, plic(700), -13, nome="uma lágrima")
# ------------------------------------------------------------------ 17.14 «Doze anos.»
q = em(612.59)
q(0.08, corre_elos(0.22, 9), -10, nome="a corrente"); q(0.3, toc(1500, 0.12, 0.8), -9, nome="cai na palma")
for k in range(4): q(0.42 + 0.2 * k, tiq(k), -17, nome="tique-taque do bolso")
q(1.2, esfrega(0.16, 9, (1200, 5000)), -14, nome="guarda"); q(1.32, clac(), -12, nome="no bolso")
for k in range(2): q(1.42 + 0.2 * k, borracha(360 + 60 * k, 820, 0.09), -13, pan=0.2 * (-1) ** k, nome="os dois tufos sorriem")
q(0.5, arrulho(0.2, 280, 0.8), -16, pan=0.3, nome="o pombo confere também"); q(1.44, asas(0.28, 42), -11, pan=0.2, nome="voa para a lente")
q(1.7, bib("7d7969c329"), -3, corta=0.6, some=0.2, pico_em=0.03, nome="flash")
# ------------------------------------------------------------------ 17.15 a foto antiga; o pontinho dá tchau; o apito continua
q = em(614.36)
q(0.44, esfrega(0.3, 7, (2600, 8200)), -13, nome="a caneta circula")
q(0.12, pianinho([(0.0, 0, 1), (0.0, -12, 0.8), (0.3, 7, 0.6), (0.6, 7, 0.6), (0.9, 9, 1), (0.9, -7, 0.8), (1.2, 5, 0.6), (1.5, 5, 0.6), (1.8, 7, 1), (1.8, -12, 0.8), (2.1, 4, 0.6), (2.4, 4, 0.6), (2.7, 12, 1), (2.7, -5, 0.8), (2.95, 7, 0.6)], 3.35), -11, nome="piano de foto antiga")
q(0.3, arrulho(0.26, 340, 1.3), -12, pan=0.4, nome="o pombo na frente da lente"); q(0.7, toc(2100, 0.06, 0.4), -13, pan=0.4, nome="bica o vidro")
q = em(615.41)
q(1.0, vento(1.3, 120, 900, 0.7), -15, pico_em=0.9, nome="entra na foto"); q(1.22, apito(620, 1150, 0.09, 0.8), -11, nome="achou a câmera"); q(1.42, acorde([(0.05 * k, NOTA(n)) for k, n in enumerate((12, 16, 19, 24))], 0.7), -12, nome="feliz da vida")
for k in range(4): q(1.5 + 0.22 * k, xilo(NOTA((24, 28)[k % 2]), 0.16), -17, nome="tchau")

# ------------------------------------------------------------------ trilha: festa até a rolha; realejo e relógio no lugar dela; nada nos sinos; conto de cidade para o professor
trilha("6bf2554c6e", 580.95, 588.94, 32.54, M, 0.3, 0.02)       # corta seco no «ploc»
trilha("32de89c085", 597.5, 600.0, 72.0, M - 1, 0.2, 0.03)      # suspense do olho; corta no «Ninguém»
trilha("d2bae705d0", 601.3, 603.64, 48.0, M - 1, 0.25, 0.02)    # corta no «tac»
trilha("6bf2554c6e", 608.9, 610.75, 81.35, M + 1, 0.6, 0.4)     # a banda por baixo das palmas
trilha("d2bae705d0", 610.9, 614.28, 88.0, M, 0.3, 0.06)         # some no flash
