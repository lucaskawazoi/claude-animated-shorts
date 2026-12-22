# Efeitos e trilha da cena 6 (171,92–218,68). Instantes = corte do plano + o MESMO nome de cena06.tsx / cena06b.tsx / cena06c.tsx.
# É o primeiro silêncio do filme: de 190,9 a 199,1 não há trilha. A linha entre os dois tem uma nota só dela (`corda`), que volta na cena 25.
# Ajudantes que outros lotes podem usar: `corda`, `cochicho`, `risinho`, `vime`, `bip`, `latido`, `QUA`.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def corda(f, d=1.1):
    """a linha de costura esticada: corda dedilhada (Karplus-Strong por período)"""
    L = int(SR / f); b = np.convolve(R.uniform(-1, 1, L), np.ones(9) / 9, "same"); y = np.zeros(int(d * SR)); i = 0
    while i < len(y): n = min(L, len(y) - i); y[i : i + n] = b[:n]; b = 0.994 * 0.5 * (b + np.roll(b, 1)); i += L
    return borda(y - y.mean(), 0.001, min(0.3, d * 0.4))
def cochicho(n=5, passo_=0.12):
    """segredo sem palavra: sílabas de ar"""
    y = np.zeros(int((n * passo_ + 0.05) * SR))
    for i in range(n): d = 0.07 + 0.03 * (i % 2); s = faixa(ruido(d), (1700, 2300, 1400)[i % 3], (5200, 7000, 4300)[i % 3]) * np.hanning(int(d * SR)) ** 0.7; a = int(i * passo_ * SR); y[a : a + len(s)] += s
    return y
def risinho(n=6, f=560, passo_=0.125):
    """riso pelo nariz, de criança: ar + um fio de voz que cai"""
    y = np.zeros(int((n * passo_ + 0.1) * SR))
    for i in range(n): d = 0.085; g = f * (1.12 - 0.05 * i); s = (0.7 * apito(g * 1.16, g, d) + 0.6 * faixa(ruido(d), 900, 4200) * np.hanning(int(d * SR))) * (1 - 0.11 * i); a = int(i * passo_ * SR); y[a : a + len(s)] += s
    return y
def vime(d=0.25, f=950):
    """palha trançada que range"""
    y = np.zeros(int((d + 0.05) * SR))
    for k in range(max(3, int(d * 42))): c = toc(f * R.uniform(0.7, 1.5), 0.035, 0.45) + 0.5 * estalo(0.035, 1500, 6000, 0.004); a = int(R.uniform(0, d) * SR); y[a : a + len(c)] += c * R.uniform(0.3, 1)
    return borda(y, 0.002, 0.03)
def bip(f=660, d=0.09):
    """«bip» feito com a boca"""
    t = T(d); p = varre(f * (1 + 0.01 * np.sin(2 * np.pi * 9 * t))); return borda(faixa(np.sin(p) + 0.5 * np.sin(2 * p) + 0.35 * np.sin(3 * p), f * 0.7, 2600), 0.012, 0.02)
def latido(d=0.16):
    t = T(d); p = varre(340 * (1.5 - 0.9 * t / d)); return borda((sum(np.sin(k * p) / k for k in range(1, 9)) + 0.5 * faixa(ruido(d), 400, 2600)) * np.exp(-t / 0.06), 0.004, 0.03)
QUA = lambda: bib("265ed3043f")
SIL = lambda *n: acorde([(0.07 * i, NOTA(k)) for i, k in enumerate(n)], 0.7 + 0.07 * len(n))

# ------------------------------------------------------------------ 6.1 a mão dela é um avião
B(171.92, "27c0154c31", -27, corta=9.9, some=0.6)  # casa à noite
q = em(171.92)
for k, t in enumerate((0.15, 0.748, 1.346)): q(t, bip(620 + 30 * k), -11, nome="bip com a boca")
q(0.24, vento(0.5, 80, 420), -14, pan=-0.3, pico_em=0.2, nome="a mão entra"); q(0.86, vento(0.2, 90, 380), -19, pan=-0.3, pico_em=0.1, nome="desce um palmo"); q(1.30, vento(0.2, 90, 380), -19, pan=-0.3, pico_em=0.1, nome="desce mais um")
q(1.50, bip(830, 0.07), -11, nome="à esquerda"); q(1.62, bip(830, 0.07), -11, nome="à esquerda"); q(2.02, bip(1108, 0.3), -7, nome="PARA")
q(2.56, sininho(1568, 0.5) + 0.8 * np.pad(toc(1300, 0.12), (0, int(0.5 * SR) - int(0.12 * SR))), -8, nome="o dedal pousa"); q(2.57, tum(78, 0.26, 0.06, 0.3), -12, nome="a mesa sente"); q(2.76, sopro(0.3), -14, pan=-0.3, nome="ela solta o ar"); q(2.96, SIL(12, 16, 19), -16, nome="chefe de obra orgulhoso")
# ------------------------------------------------------------------ 6.2 canoa e paraquedas
q = em(175.22)
q(0.34, toc(330, 0.3, 3.4) + 0.6 * tum(110, 0.3, 0.05, 0.4), -5, nome="a casca pousa"); q(0.36, apito(700, 1500, 0.16), -16, nome="o capacete voa")
for k, t in enumerate((0.60, 0.84, 1.30, 1.52)): q(t, toc((290, 360)[k % 2], 0.2, 3.0), -15 - 2 * (k % 2), pan=(-0.15, 0.15)[k % 2], nome="balança como canoa")
q(0.86, apito(420, 860, 0.18), -13, nome="pula"); q(0.94, toc(1900, 0.06), -16, pan=0.3, nome="o capacete cai"); q(1.08, toc(270, 0.28, 3.2) + 0.6 * mola(230, 0.28, 0.35), -7, nome="cai sentado")
q = em(176.69)
for k, n in enumerate((24, 21, 19, 16, 14, 12)): q(0.02 + 0.115 * k, sininho(NOTA(n), 0.7), -14 - 0.4 * k, nome="caixinha de ninar desce com a pétala")
q(0.66, bib("e1caf5366b"), -17, corta=0.35, nome="cobre ele"); q(0.86, bib("c7fc403710"), -12, nome="cabeça para fora"); q(1.06, sopro(0.28), -11, pan=-0.35, nome="ela sopra a ponta"); q(1.2, sininho(NOTA(19), 0.4), -19, nome="ajeitou")
# ------------------------------------------------------------------ 6.3 a faixa de luz
q = em(178.01)
q(0.0, bib("677d519cb0"), -12, corta=0.62, some=0.08, nome="a porta vem fechando"); q(0.52, sininho(NOTA(24), 0.4), -16, nome="um dedo"); q(0.88, bib("00ef6ab5ae"), -12, corta=0.5, some=0.1, nome="volta um palmo")
q(0.98, bib("ac94cbfa0d"), -20, corta=1.1, some=0.4, nome="a luz é morna"); q(1.62, bib("7d3c280e80"), -16, corta=0.55, some=0.3, nome="segura a luz pela mão")
# ------------------------------------------------------------------ 6.4 o casaco e os três nós
q = em(180.21)
q(0.0, bib("35cb8cebdc"), -13, corta=1.35, some=0.12, nome="o escuro"); q(0.18, vime(0.5, 420), -16, pan=-0.5, nome="o casaco range"); q(0.30, xilo(196, 0.5), -13, pan=-0.4, nome="dois botões"); q(0.52, xilo(185, 0.6), -13, pan=-0.4, nome="dois botões")
q(0.80, vento(0.22, 300, 2600), -10, pico_em=0.1, nome="puxa o pé"); q(0.90, tum(96, 0.22, 0.05, 0.4), -12, nome="de volta na luz")
q = em(181.61)
for k, t in enumerate((0.10, 0.26, 0.42)): q(t, bib("c1f9309f90"), -12, corta=0.13, tom=1.6 + 0.16 * k, nome="nó")
q(0.66, corda(98, 0.5), -7, pan=0.2, nome="ele puxa: tum"); q(0.92, corda(131, 0.8), -7, pan=-0.2, nome="ela puxa de volta: tum")
# ------------------------------------------------------------------ 6.5 migalhas de sombra, migalhas de cereal
q = em(182.83)
for i in range(7): q(0.24 + 0.2 * i, toc(1700 + 90 * (i % 3), 0.05, 0.6), -17, pan=-0.2 + 0.08 * i, nome="migalha")
for t, f in ((0.30, 2100), (0.62, 2400), (0.95, 2000), (1.06, 2500), (1.38, 2200)): q(t, apito(f, f * 1.35, 0.05), -18, pan=-0.35, nome="passarinho de sombra")
q = em(184.45)
q(0.06, passo(1.6), -14, nome="passo sério"); q(0.40, passo(1.7), -15, nome="passo sério"); q(0.50, toc(2100, 0.06, 0.7) + 0.4 * sininho(2637, 0.06), -11, nome="plic"); q(0.66, toc(2300, 0.05, 0.6), -17, nome="plic de volta")
q(0.62, vento(0.52, 250, 1700), -12, pico_em=0.26, pan=-0.2, nome="segue o rastro para trás")
for k, t in enumerate((1.12, 1.42, 1.70)): q(t, bib("f59931462b"), -9, corta=0.17, tom=0.75, de=0.1 * k, nome="nhac"); q(t + 0.02, tum(150, 0.1, 0.03, 0.4), -14, nome="focinho no chão")
q(1.98, apito(620, 1080, 0.12), -12, pan=0.4, nome="hein?"); q(2.03, tum(82, 0.24, 0.06, 0.4), -10, pan=-0.3, nome="senta depressa")
for k, (n, d) in enumerate(((19, 0.10), (21, 0.08), (19, 0.16))): q(2.18 + 0.12 * k, apito(NOTA(n) / 2, NOTA(n) / 2 * 1.02, d), -18, pan=-0.3, nome="assobia, olhando para o teto")
q = em(187.01)
for k in range(15): q(0.02 + 0.66 * (k / 15) ** 0.9, estalo(0.02, 2400, 9000, 0.003) + 0.5 * toc(2300 + 40 * k, 0.02, 0.3)[: int(0.02 * SR)], -17, pan=-0.5 + 0.07 * k, nome="risco de lápis pontilhando")
q(0.74, SIL(24, 28), -13, pan=0.4, nome="viu?"); q(1.22, clique(), -8, nome="apaga a luz")
# ------------------------------------------------------------------ 6.7 a orelha
B(188.39, "27c0154c31", -26, corta=9.9, some=0.9)
q = em(188.39)
for k, t in enumerate((0.08, 0.24, 0.40, 0.55)): q(t, passo(2.4 + 0.1 * (k % 2)), -17, pan=0.25, nome="passinho na palma")
q(0.12, vento(0.6, 70, 380), -18, pico_em=0.32, nome="chega perto"); q(0.80, cochicho(5), -9, pan=0.12, nome="cochicho"); q(1.47, risinho(7), -8, pan=-0.1, nome="faz cócega"); q(1.47, borracha(180, 270, 0.12), -17, nome="o ombro sobe"); q(1.62, mola(520, 0.4, 0.3), -15, pan=0.3, nome="ele se agarra na orelha")
# ------------------------------------------------------------------ 6.8 a casa inteira quieta: só o coração dele
q = em(190.89)
q(0.0, vento(0.62, 60, 260), -19, pico_em=0.3, nome="a palma anda"); q(0.86, sininho(NOTA(12), 1.4), -21, nome="ele, dentro do olho")
for t, g in ((1.58, 0), (1.80, -3), (2.34, 0), (2.56, -3)): q(t, tum(50, 0.3, 0.07, 0.04), -15 + g, nome="coração")
# ------------------------------------------------------------------ 6.9 toc, toc, em porta de casa conhecida
q = em(193.87)
q(0.70, SIL(0, 4, 7), -20, nome="a bochecha sobe"); q(0.98, toc(400, 0.12, 1.8), -9, pan=0.2, nome="toc"); q(1.10, toc(400, 0.12, 1.8), -9, pan=0.2, nome="toc")
# ------------------------------------------------------------------ 6.10 e 6.11 a linha, o dedo, o grilo, nada
q = em(195.14)
q(0.33, tum(74, 0.32, 0.08, 0.3), -9, pan=0.4, nome="o dedo pousa"); q(0.47, corda(98, 1.0), -9, pan=0.1, nome="a linha: tum")
q = em(196.15)
for k, t in enumerate((0.60, 0.78, 0.95, 1.11, 1.28)): q(t, passo(2.2 + 0.1 * (k % 2)), -17, pan=-0.2 + 0.08 * k, nome="passinho no pano")
q(1.58, bib("7d3c280e80"), -12, corta=1.3, some=0.4, nome="o abraço"); q(1.60, tum(60, 0.4, 0.1, 0.06), -13, nome="encosta a testa"); q(2.08, SIL(7, 12, 16), -18, nome="sai do chão"); q(2.46, bib("9a42b5e4ea"), -20, corta=0.34, some=0.08, nome="um grilo")
# ------------------------------------------------------------------ 6.12 esconde-esconde
B(199.11, "9ce4f86b38", -24, corta=7.8, some=0.2)
q = em(199.11)
for k in range(4): q(0.02 + 0.2 * k, toc(620 if k % 2 else 540, 0.08, 1.2), -13, nome="conta com o corpo")
q(0.68, apito(480, 820, 0.1), -13, nome="abre um olho"); q(0.98, toc(1500, 0.05), -18, nome="espia")
q = em(200.36)
for t in (0.04, 0.13, 0.22, 0.31): q(t, passo(1.8), -12, pan=0.5 - 1.2 * t, nome="corre")
q(0.34, esfrega(0.14, 30, (900, 4000)), -14, nome="freia"); q(0.60, toc(1300, 0.05), -17, nome="pensa"); q(0.86, SIL(24, 31), -12, nome="ideia genial")
for t in (0.92, 1.00, 1.08): q(t, passo(1.8), -12, pan=-0.2, nome="corre")
q(1.14, apito(420, 1000, 0.2), -11, pan=-0.3, nome="mergulha"); q(1.34, tum(88, 0.3, 0.07, 0.5), -7, pan=-0.35, nome="dentro"); q(1.34, vime(0.3), -8, pan=-0.35, nome="vime")
for t in (1.52, 1.76): q(t + 0.12, passo(1.1) + np.pad(vime(0.04), (0, max(0, len(passo(1.1)) - len(vime(0.04)))))[: len(passo(1.1))], -9, pan=-0.35, nome="o cesto dá um passinho")
q = em(202.06)
q(0.14, sopro(0.42), -6, nome="suspiro")
# ------------------------------------------------------------------ 6.13 quá, quá… quá
q = em(202.50)
q(0.28, toc(1200, 0.05), -17, nome="procura"); q(0.54, sopro(0.24), -13, nome="enche o peito"); q(0.85, QUA(), -11, tom=0.82, pan=0.3, nome="quá"); q(0.94, apito(700, 1500, 0.1), -14, pan=-0.4, nome="a manga some"); q(0.96, vime(0.12), -13, pan=-0.4, nome="vime")
q = em(203.71)
q(0.01, QUA(), -13, tom=0.86, corta=0.5, nome="quá, de dentro do cesto"); q(0.03, vime(0.2), -11, nome="o cesto treme"); q(0.25, borracha(230, 560, 0.95), -14, nome="a bochecha enche")
for t in (0.40, 0.62, 0.84, 1.02, 1.16): q(t, tum(64, 0.16, 0.04, 0.05), -14, nome="coração rápido")
q = em(204.97)
q(0.03, vime(0.18), -11, nome="a tampa sobe um dedo"); q(0.22, toc(1700, 0.05), -15, pan=-0.2, nome="olha"); q(0.40, toc(1900, 0.05), -15, pan=0.2, nome="olha"); q(0.53, QUA(), -5, tom=1.22, nome="QUÁ", heroi=True); q(0.55, mola(620, 0.3, 0.3), -13, nome="a tampa pula")
q(0.90, estalo(0.08, 700, 5000, 0.01) + 0.8 * tum(150, 0.08, 0.02, 0.4), -6, nome="tapa a boca"); q(1.58, apito(720, 360, 0.22), -13, nome="desce"); q(1.80, toc(230, 0.22, 2.8), -6, nome="tampa fecha")
# ------------------------------------------------------------------ 6.14 toda vez (pico 2)
for k, corte in enumerate((206.98, 207.34, 207.70)):
    q = em(corte); q(0.03, tum(52, 0.34, 0.09, 0.5), -7, nome="tampa voa"); q(0.08, QUA(), -5, tom=(1.15, 1.34, 1.0)[k], corta=0.2, some=0.04, nome="QUÁ", heroi=True); q(0.21, estalo(0.07, 700, 5000, 0.009) + 0.8 * tum(150, 0.07, 0.02, 0.4), -8, nome="tapa a boca")
poe(207.82, latido(), -6, pan=0.4, nome="au")
# ------------------------------------------------------------------ 6.15 a respiração dela é o mar
q = em(208.08)
q(0.0, bib("27c0154c31"), -26, corta=1.42, some=0.05, nome="noite"); q(0.11, vento(0.70, 140, 900, 0.5, 1.0), -9, pico_em=0.35, nome="ela solta o ar: a onda sobe"); q(0.82, vento(0.60, 320, 1700, 0.5, 1.0), -14, pico_em=0.3, nome="puxa: a onda volta"); q(0.99, esfrega(0.14, 14), -16, nome="puxa o lençol"); q(1.36, toc(170, 0.2, 2.8), -10, nome="um estalo no escuro")
# ------------------------------------------------------------------ 6.16 um metro e trinta e oito
q = em(209.50)
q(0.12, bib("5e0b09b90b"), -13, corta=1.3, some=0.3, pan=0.3, nome="galo"); q(0.12, borracha(210, 290, 0.12), -16, nome="abre um olho, gruda"); q(0.46, bib("c7fc403710"), -14, tom=0.7, nome="abre")
B(209.95, "9ce4f86b38", -24, corta=7.9, some=0.6)
q = em(210.37)
q(0.10, balao(0.24, 0.9), -20, nome="bocejo"); q(0.56, toc(1800, 0.05), -16, nome="olha"); q(0.78, toc(2000, 0.05), -16, nome="olha"); q(1.00, apito(480, 980, 0.14), -11, nome="ah")
q = em(211.58)
q(0.02, tum(54, 0.45, 0.12, 0.5), -7, nome="o tamanho é a surpresa"); q(0.44, vime(0.1, 500), -15, nome="a cama geme"); q(0.86, mola(150, 0.9, 0.6), -3, nome="BOING", heroi=True); q(1.00, toc(880, 0.12) + 0.5 * sininho(1046, 0.12), -12, pan=0.4, nome="o abajur-pato balança"); q(1.24, mola(210, 0.4, 0.3), -15, nome="boing pequeno")
# ------------------------------------------------------------------ 6.17 a notícia
q = em(213.52)
q(0.06, corda(131, 0.6), -7, nome="a linha: tum"); q(0.14, vento(0.28, 380, 2300), -13, pico_em=0.16, nome="a noz voa"); q(0.40, toc(400, 0.16, 2.6), -9, pan=0.2, nome="na mão dela"); q(0.22, apito(300, 500, 0.18), -16, nome="a cabeça sobe"); q(0.44, borracha(300, 420, 0.07), -14, nome="abre um olho só")
for k, (a, b, d) in enumerate(((19, 20, 0.09), (17, 17, 0.07), (18.4, 16.8, 0.16))): q(0.98 + 0.12 * k, apito(NOTA(a), NOTA(b), d), -20, pan=0.5, nome="passarinho desafinado")
q(1.30, apito(420, 230, 0.2), -16, nome="desce de novo"); q(1.52, tum(84, 0.2, 0.05, 0.3), -13, nome="testa no chão")
# ------------------------------------------------------------------ 6.18 a cama vazia, os dois no chão
q = em(215.17)
q(0.14, ronco(1.1), -14, tom=1.5, pan=0.3, nome="ronco pequeno"); q(1.00, bib("e1caf5366b"), -12, corta=0.6, nome="rola"); q(1.36, tum(92, 0.2, 0.05, 0.4), -13, pan=0.3, nome="rola")
q(1.52, mola(140, 0.36, 0.2), -16, pan=-0.3, nome="sai da cama"); q(1.70, passo(0.9), -11, pan=-0.1, nome="pé no chão"); q(1.98, passo(1.0), -14, nome="passo leve"); q(2.22, passo(1.0), -14, nome="passo leve")
q(2.56, tum(68, 0.32, 0.08, 0.4), -11, nome="deita do lado"); q(2.74, sopro(0.4), -13, nome="ufa"); q(3.00, corda(98, 1.0), -11, nome="a linha encosta no chão")
# ------------------------------------------------------------------ trilha
trilha("c27f926899", 172.0, 180.18, 0.5, M + 1.5, 0.5, 0.05)   # ninar; o casaco corta
trilha("c27f926899", 181.66, 184.42, 10.2, M + 1, 0.2, 0.05)
trilha("1cf872bd33", 184.45, 188.22, 0.0, M, 0.04, 0.04)       # de dia: rastro de cereal; o clique apaga
trilha("c27f926899", 188.45, 190.75, 20.0, M + 1, 0.3, 0.5)    # e daqui a 199,1: nada
trilha("8d26a0409a", 199.15, 206.92, 0.0, M + 0.5, 0.05, 0.05) # esconde-esconde
trilha("b047e0f269", 215.3, 218.68, 0.0, M + 2, 0.5, 0.4)      # os dois no chão
