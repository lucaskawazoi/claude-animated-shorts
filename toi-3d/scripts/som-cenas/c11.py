# Efeitos e trilha da cena 11 (357,37–394,78). Instantes = corte do plano + o MESMO nome de cena11.tsx / cena11b.tsx.
# O «quá» é dos patos (volta em 12, 23 a 28 e 31): `qua(tom)`; a mãe 0.95, filhote 1.7, o menorzinho 2.15, a Lia 1.22, o herói 0.62 (grave demais).
# As sete notas da contagem (`CONTA`) voltam em 27.10.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def plaf(f=1.0, d=0.07):
    """pé de pato no asfalto: tapinha molhado"""
    return borda(faixa(ruido(d), 260 * f, 2300 * f) * np.exp(-T(d) / 0.013) + 0.6 * np.sin(varre(190 * f * np.exp(-T(d) / 0.03) + 60)) * np.exp(-T(d) / 0.016), 0.001, 0.02)
def marcha(d, passo_, f=2.2, n=1):
    """n pares de pés no mesmo passo"""
    y = np.zeros(int((d + 0.1) * SR)); k = 0
    while k * passo_ < d:
        for j in range(n): c = plaf(f * (1 + 0.05 * j)); a = int((k * passo_ + 0.003 * j) * SR); y[a : a + len(c)] += c * (0.8 + 0.2 * (k % 2))
        k += 1
    return borda(y, 0.002, 0.03)
def qua(tom=1.0): y = bib("265ed3043f"); return np.interp(np.arange(0, len(y) - 1, tom), np.arange(len(y)), y)
def mastiga(d):
    """boca cheia de pão, sem abrir"""
    y = np.zeros(int((d + 0.1) * SR)); a = 0.0
    while a < d: c = faixa(ruido(0.09), 240, 1500) * np.hanning(int(0.09 * SR)); j = int(a * SR); y[j : j + len(c)] += c * R.uniform(0.6, 1); a += 0.15
    return borda(y, 0.005, 0.02)
CONTA = [0, 2, 4, 5, 7, 9, 12]

# ------------------------------------------------------------------ 11.1 embarque, cinto, mordida
q = em(357.37)
B(357.37, "3c4163c922", -26, corta=4.9, some=0.4)  # bairro de manhã
q(0.02, catraca(5, 0.2, 1500), -12, nome="gira a chave"); q(0.30, clique(), -6, nome="clique"); q(0.42, apito(1500, 420, 0.28, 0.7), -8, nome="encolhe"); q(0.74, toc(1500, 0.08), -11, nome="pousa, do tamanho de um lápis"); q(0.94, apito(620, 900, 0.1), -16, nome="mede")
q(1.06, SIL(12, 19) if "SIL" in globals() else acorde([(0, NOTA(12)), (0.07, NOTA(19))], 0.6), -13, nome="plim: apertem os cintos")
q = em(358.58)
for k in range(5): q(0.20 + 0.42 * k, passo(0.8), -20, nome="o Teo andando, lá fora")
q(0.12, borracha(320, 520, 0.3), -16, nome="puxa o elástico"); q(0.46, clique(), -9, nome="cinto fechado"); q(0.84, vento(0.2, 300, 1500), -18, pico_em=0.1, nome="reclina"); q(1.42, toc(1200, 0.06), -17, nome="pega o pão")
for t in (1.70, 1.90, 2.08, 2.26): q(t, mastiga(0.12), -14, nome="mastiga")
q = em(360.99)
for t in (0.05, 0.50, 0.95): q(t, passo(0.9), -17, nome="passo do Teo")
q(0.32, estalo(0.08, 600, 4000, 0.012), -11, nome="nhac no ar"); q(0.44, apito(700, 480, 0.14), -13, nome="falta um pedaço"); q(0.64, vento(0.12, 300, 1400), -17, pico_em=0.05, nome="olha para trás"); q(0.86, vento(0.12, 300, 1400), -17, pico_em=0.05, nome="olha para o lado"); q(1.06, apito(480, 760, 0.12), -14, nome="olha para o céu")
# ------------------------------------------------------------------ 11.2 a cidade apaga, som por som
q = em(362.34)
q(0.0, motorzinho(1.44, 58), -13, pan=-0.4, nome="ônibus ligado"); q(0.0, bib("3c4163c922"), -20, corta=1.5, some=0.1, nome="rua"); q(0.50, apito(2300, 2350, 0.16, vib=0.03), -15, pan=0.5, nome="apito do guarda"); q(0.94, apito(2300, 2350, 0.16, vib=0.03), -15, pan=0.5, nome="apito do guarda")
q(1.30, toc(760, 0.1, 1.4) + 0.4 * estalo(0.1, 1500, 7000, 0.006), -7, pan=0.4, nome="vira: 6 e 52"); q(1.42, balao(0.3, 0.35), -12, pan=-0.4, nome="o motor suspira e dorme"); q(1.46, sopro(0.3), -10, pan=-0.4, nome="pssss"); q(1.58, passo(0.9), -13, pan=0.15, nome="pé no chão"); q(1.66, clique(), -14, pan=-0.35, nome="abre o café")
q = em(364.93)
q(0.13, plaf(1.0, 0.09), -4, pan=-0.2, nome="plaf: o pezinho"); q(0.45, plaf(1.1, 0.09), -7, nome="plaf")
for t in (0.77, 1.09, 1.41, 1.72, 2.03): q(t, plaf(1.05, 0.08), -9, nome="passo de mãe")
q(1.02, marcha(1.15, 0.088, 2.3, 3), -14, pan=-0.3, nome="seis pares de pés"); q(1.36, esfrega(0.1, 30, (900, 3800)), -15, pan=-0.5, nome="o Teo para")
# ------------------------------------------------------------------ 11.3 desfile
q = em(367.13)
for k in range(9): q(0.02 + 0.26 * k, plaf(1.0, 0.08), -9, pan=0.15, nome="passo de mãe")
q(0.0, marcha(2.4, 0.145, 2.2, 5), -12, pan=-0.2, nome="cinco no mesmo passo"); q(0.80, plaf(1.7, 0.09) + 0.5 * np.pad(toc(900, 0.06), (0, int(0.09 * SR) - int(0.06 * SR))), -8, pan=-0.5, nome="tropeça de bico"); q(0.92, qua(2.3)[: int(0.16 * SR)], -13, pan=-0.5, nome="pânico de quem ficou")
q(1.14, marcha(0.62, 0.062, 2.8), -10, pan=-0.5, nome="corre atrás"); q(1.80, apito(900, 1200, 0.1), -16, pan=-0.4, nome="alívio de fila"); q(0.62, borracha(300, 240, 0.1), -18, pan=0.5, nome="tira o capacete")
# ------------------------------------------------------------------ 11.4 o barranco e o pão
q = em(369.56)
q(0.22, vento(0.3, 120, 700), -16, pico_em=0.16, nome="se dobra para ver"); q(0.52, catraca(14, 0.12, 3600), -7, nome="o zíper cede"); q(0.64, rola(0.7), -10, nome="barranco")
for t, f in ((1.14, 300), (1.22, 1500), (1.31, 620), (1.38, 1900)): q(t, toc(f, 0.14, 1.6), -10, pan=0.2, nome="cai tudo")
q(0.98, apito(1500, 380, 0.62), -10, nome="ele vem em cima")
q = em(371.19)
q(0.10, tum(110, 0.26, 0.05, 0.6), -4, nome="puf de pão", heroi=True); q(0.12, sopro(0.2), -12, nome="farelo"); q(0.66, toc(1250, 0.07, 0.9), -10, pan=0.2, nome="bico no nariz")
# ------------------------------------------------------------------ 11.5 sete cabeças, a mesma nota
q = em(372.22)
q(0.0, vento(0.74, 260, 1500), -19, pico_em=0.4, nome="corre por cima das cabeças")
for t in (0.144, 0.227, 0.30, 0.364, 0.43, 0.50): q(t, xilo(NOTA(7), 0.35), -10, nome="todas na mesma nota")
q(0.60, xilo(NOTA(7), 0.6), -6, nome="e a dele, igual"); q(0.98, mola(420, 0.2, 0.12), -17, nome="volta nele")
for t in (1.44, 1.88): q(t, toc(1000, 0.08), -11, nome="igual"); q(t + 0.05, sininho(NOTA(19), 0.4), -15, nome="igual")
q(1.30, vento(0.12, 400, 1700), -18, pico_em=0.06, nome="mão na cabeça"); q(1.76, vento(0.12, 400, 1700), -18, pico_em=0.06, nome="confere"); q(2.14, acorde([(0, NOTA(7)), (0.06, NOTA(12)), (0.12, NOTA(16))], 0.7), -13, nome="alegria")
# ------------------------------------------------------------------ 11.6 e 11.7 a contagem: só os bicos; o silêncio antes do sete
q = em(374.66)
for t in (0.30, 0.56, 0.82, 1.05): q(t, plaf(1.0, 0.08), -13, pan=-0.6 + 0.2 * t, nome="ela vem voltando")
for i, t in enumerate((1.37, 1.84, 2.17, 2.58, 2.90, 3.28)): q(t, toc(1150 + 40 * i, 0.06, 0.8), -9, pan=-0.5 + 0.17 * i, nome="plic"); q(t + 0.005, xilo(NOTA(CONTA[i]), 0.6), -8, pan=-0.5 + 0.17 * i, nome="conta")
q(2.92, borracha(260, 520, 0.12), -15, pan=0.5, nome="bochecha de pato"); q(3.64, vento(0.16, 180, 700), -18, pico_em=0.08, pan=0.5, nome="olha de um olho"); q(3.88, vento(0.16, 180, 700), -18, pico_em=0.08, pan=0.5, nome="olha do outro")
q(4.14, toc(1400, 0.06, 0.8), -6, pan=0.4, nome="PLIC"); q(4.145, xilo(NOTA(12), 1.0) + 0.5 * sininho(NOTA(24), 1.0), -3, pan=0.3, nome="SETE", heroi=True); q(4.42, apito(520, 760, 0.1), -15, pan=0.3, nome="abre um olho"); q(4.62, acorde([(0, NOTA(12)), (0.07, NOTA(16)), (0.14, NOTA(19))], 0.6), -13, pan=0.2, nome="contaram comigo")
# ------------------------------------------------------------------ 11.8 empurra e penteia
q = em(379.58)
q(0.14, balao(0.22, 1.3), -8, pan=0.2, nome="fom"); q(0.18, esfrega(0.4, 16, (600, 3200)), -14, nome="desliza no asfalto"); q(0.56, toc(700, 0.08), -13, nome="no lugar")
for a, b in ((0.90, 1.16), (1.36, 1.62)): q(a, esfrega(0.2, 9, (1500, 6000)), -13, nome="penteia"); q(b, mola(640, 0.34, 0.5), -8, nome="boing do topete")
q(1.90, marcha(0.3, 0.1, 2.0), -14, nome="segue a fila")
# ------------------------------------------------------------------ 11.9 quá, quá… quá… (quá)
q = em(381.77)
for k in range(5): q(0.05 + 0.31 * k, plaf(1.0, 0.08), -13, nome="passo de mãe")
q(0.0, marcha(1.48, 0.13, 2.2, 6), -17, pan=-0.3, nome="sete atrás"); q(0.49, qua(0.95), -9, corta=0.24, nome="QUÁ"); q(0.79, qua(0.92), -9, corta=0.28, nome="quá")
q = em(383.26)
for i in range(5): q(0.12 + 0.085 * i, apito(NOTA(CONTA[i]) , NOTA(CONTA[i]) * 1.06, 0.07), -14, pan=0.4 - 0.2 * i, nome="tubo de órgão"); q(0.80 + 0.012 * i, qua(1.58 + 0.07 * i), -10, corta=0.24, pan=0.4 - 0.2 * i, nome="cinco quás")
q(1.14, borracha(420, 900, 0.22), -15, nome="concentração enorme"); q(1.38, qua(2.2), -6, corta=0.2, nome="um quá fininho"); q(1.60, vento(0.14, 200, 900), -18, pico_em=0.07, nome="ela faz que sim")
# ------------------------------------------------------------------ 11.10 o código da Lia
q = em(385.25)
q(0.18, borracha(300, 480, 0.1), -14, nome="a bochecha enche"); q(0.30, qua(0.62), -4, corta=0.42, nome="QUÁ grave demais", heroi=True); q(0.67, estalo(0.08, 700, 5000, 0.01) + 0.8 * tum(150, 0.08, 0.02, 0.4), -8, nome="tapa a boca"); q(1.07, vento(0.14, 200, 900), -18, pico_em=0.07, pan=0.4, nome="para ele também")
poe(386.55, bib("bf50916f5c"), -20, corta=1.9, some=0.6, nome="lembrança")
q = em(387.49)
q(0.0, marcha(1.0, 0.14, 2.1, 5), -18, pan=0.3, nome="a fila de outro dia"); q(0.10, passo(1.8), -15, nome="pé de pato da Lia"); q(0.50, qua(1.22), -5, corta=0.3, nome="o quá dela, igual"); q(0.70, passo(1.8), -15, nome="pé de pato da Lia")
# ------------------------------------------------------------------ 11.11 e 11.12 o motorista
q = em(388.61)
q(0.0, bib("9ce4f86b38"), -26, corta=2.0, some=0.1, nome="dentro do ônibus"); q(0.0, mastiga(1.2), -11, pan=-0.3, nome="mastiga")
for i, t in enumerate((0.12, 0.28, 0.44, 0.60, 0.76, 0.92)): q(t, toc(1000 + 40 * i, 0.05, 0.6), -15, nome="conta com o dedo")
q(1.18, toc(1500, 0.06, 0.8), -10, nome="sete?"); q(1.30, sininho(NOTA(12), 0.5), -15, nome="para de mastigar"); q(1.64, apito(560, 430, 0.16), -14, nome="desconfia do café")
q = em(390.61)
q(0.06, bib("39fa00742c"), -10, corta=0.4, some=0.06, tom=1.15, nome="escreve o 7"); q(0.42, toc(900, 0.06), -14, nome="ponto final")
q = em(391.15)
q(0.12, toc(1600, 0.05), -15, nome="lápis atrás da orelha"); q(0.26, toc(760, 0.1, 1.4), -8, nome="o letreiro vira para 7"); q(0.44, motorzinho(0.42, 58), -11, nome="o ônibus acorda"); q(0.46, bib("3c4163c922"), -18, corta=0.32, some=0.05, nome="a rua acende")
# ------------------------------------------------------------------ 11.13 o lago
q = em(391.90)
q(0.0, bib("edbfd91769"), -17, corta=2.9, some=0.15, nome="água"); q(0.0, vento(2.6, 160, 620, 0.6, 0.8), -20, pico_em=1.5, nome="vento"); q(0.30, bib("9b833e25f1"), -16, corta=0.6, some=0.2, nome="remada")
q = em(393.29)
q(0.34, vento(0.4, 260, 1600), -12, pico_em=0.16, nome="abre os braços"); q(0.40, qua(1.9), -17, corta=0.16, pan=-0.4, nome="filhote contente"); q(1.34, toc(1900, 0.09, 1.0) + 0.7 * sininho(2093, 0.09), -9, nome="um pingo na lente")
# ------------------------------------------------------------------ trilha
trilha("d2bae705d0", 357.40, 362.30, 8.0, M, 0.1, 0.06)       # embarque de avião; o relógio corta
trilha("8ddcbf40ac", 364.98, 370.06, 0.0, M + 1.5, 0.05, 0.03) # marcha pomposa; o zíper corta
trilha("53d28095b6", 379.60, 385.50, 0.0, M, 0.2, 0.03)        # no lugar dele; o «quá» corta
trilha("b047e0f269", 391.92, 394.78, 67.0, M + 7, 0.2, 0.12)   # a música abre
