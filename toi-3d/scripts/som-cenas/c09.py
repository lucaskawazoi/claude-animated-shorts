# Efeitos e trilha da cena 9 (291,96–325,66). Instantes = corte do plano + o MESMO nome de cena09.tsx / cena09b.tsx.
# Ajudantes que outros lotes podem usar: `coro`, `bocejo`, `navio` (voz de gigante), `vidros`, `ossos` (samba), `giz`, `garoa` (chuva de giz), `qua` (pato), `risinho` (crianças), `glup`.

def _r(d): return ruido(d)[: len(T(d))]
def coro(d, f=98):
    """coro grave de boca aberta, cresce e some"""
    t = T(d); y = np.zeros(len(t))
    for i, (m, a) in enumerate(((1, 1), (1.5, 0.7), (2, 0.6), (3, 0.3))):
        for j in (-1, 1):
            p = varre(f * m * (1 + j * 0.004) * (1 + 0.006 * np.sin(2 * np.pi * (4.7 + 0.3 * i) * t + i + j)))
            for h in range(1, 9): y += a * np.sin(h * p) * np.exp(-(((h * f * m - 650) / 480) ** 2))
    return borda(y / 6 * np.sin(np.pi * t / d) ** 0.7, 0.05, 0.2)
def bocejo(d=1.0, f=92):
    """bocejo de gigante: o tom sobe e desaba, a boca abre e fecha"""
    t = T(d); u = t / d; f0 = f * (1 + 0.45 * np.sin(np.pi * np.clip(u * 1.25, 0, 1)) ** 2) * (1 - 0.3 * u); p = varre(f0); ab = np.sin(np.pi * u) ** 0.6; F = 320 + 560 * ab; y = np.zeros(len(t))
    for h in range(1, 13): y += np.sin(h * p) * (np.exp(-(((h * f0 - F) / (180 + 160 * ab)) ** 2)) + 0.25 * np.exp(-(((h * f0 - 1150) / 260) ** 2)))
    return borda(y * ab + 0.18 * faixa(_r(d), 400, 1800) * ab, 0.06, 0.18)
def navio(env, f=58):
    """buzina de navio com a forma da boca: env = [(instante, abertura 0..1)…]"""
    d = env[-1][0]; t = T(d); e = np.interp(t, [a for a, _ in env], [b for _, b in env]); p = varre(f * (1 + 0.012 * np.sin(2 * np.pi * 6 * t)))
    return borda(np.tanh(1.5 * e * sum(g * np.sin(h * p + h) for h, g in ((1, 1), (2, 0.8), (3, 0.6), (4, 0.45), (5, 0.28), (6, 0.2), (8, 0.1)))) * (0.2 + 0.8 * e), 0.02, 0.12)
def _semeia(d, hz, f, seed=7, treme=0.25, cai=99.0):
    r = np.random.RandomState(seed); y = np.zeros(int((d + 0.12) * SR))
    for k in range(int(d * hz)):
        n = f(r); a = int((k + treme * r.rand()) / hz * SR); y[a : a + len(n)] += n * (0.55 + 0.45 * r.rand()) * np.exp(-k / hz / cai)
    return borda(y, 0.005, 0.08)
def vidros(d, hz=19, cai=99.0): return _semeia(d, hz, lambda r: 0.6 * toc(1500 + 900 * r.rand(), 0.07, 0.5) + estalo(0.07, 2500, 8000, 0.006), 7, 0.25, cai)
def garoa(d, hz=34): return _semeia(d, hz, lambda r: toc(2500 + 1700 * r.rand(), 0.03, 0.25), 5, 0.95)
def ossos(d, passo=0.1047, toque="x.x.xx.x.x.x.xx."):
    """esqueleto no samba: tamborim de osso em semicolcheias"""
    y = np.zeros(int((d + 0.12) * SR))
    for k in range(int(d / passo)):
        if toque[k % len(toque)] == "x": n = toc((980, 1240, 1110)[k % 3], 0.08, 0.7); a = int(k * passo * SR); y[a : a + len(n)] += n * (1 if k % 4 == 0 else 0.7)
    return borda(y, 0.002, 0.04)
def giz(d, forte=1.0): t = T(d); y = 0.8 * faixa(_r(d), 2300, 9000) * (0.65 + 0.35 * np.sin(2 * np.pi * 47 * t)); k = toc(1700, 0.05, 0.7); y[: min(len(k), len(y))] += 1.6 * forte * k[: len(y)]; return borda(y, 0.001, 0.02)
def quac(f=310, d=0.17):
    t = T(d); f0 = f * (1 - 0.22 * t / d); p = varre(f0); return borda(sum(np.sin(h * p) * (np.exp(-(((h * f0 - 1150) / 330) ** 2)) + 0.5 * np.exp(-(((h * f0 - 2300) / 400) ** 2))) for h in range(1, 12)) * np.sin(np.pi * t / d) ** 0.5, 0.008, 0.03)
def risinho(d=0.6, gente=5, seed=3, f=430):
    """crianças rindo baixo"""
    r = np.random.RandomState(seed); y = np.zeros(int((d + 0.25) * SR)); t = T(0.085)
    for g in range(gente):
        b = f + 330 * r.rand(); a0 = 0.12 * r.rand(); hz = 6.5 + 2 * r.rand(); k = 0
        while a0 + k / hz < d:
            p = varre(b * (1.12 - 0.22 * t / 0.085) * (1 - 0.03 * k)); n = (np.sin(p) + 0.5 * np.sin(2 * p) + 0.3 * np.sin(3 * p) + 0.3 * faixa(_r(0.085), 900, 4000)) * np.sin(np.pi * t / 0.085) ** 0.8; a = int((a0 + k / hz) * SR); y[a : a + len(n)] += n * (0.55 + 0.45 * r.rand()); k += 1
    return borda(y / gente ** 0.6, 0.005, 0.1)
def glup(): return apito(170, 430, 0.1)

# ------------------------------------------------------------------ 9.1 o tênis entalado, a mão que chega atrasada
B(291.96, "8248dd5bed", -27, corta=2.55, some=0.05)  # pátio de escola; cala no primeiro «poc»
q = em(291.96)
for t, k in ((0.02, 1.0), (0.28, 1.08), (0.63, 0.92)): q(t, bib("f567a09fd7"), -11, de=0.2, corta=0.24, tom=k, some=0.08, pan=0.25, nome="batente range"); q(t + 0.08, tum(74, 0.2, 0.05, 0.6), -8, pan=0.25, nome="empurra")
q = em(292.74)
for k, t in enumerate((0.04, 0.15, 0.26, 0.62, 0.71)): q(t, toc(560 + 70 * (k % 2), 0.09, 1.2), -9, pan=-0.35 + 0.12 * k, nome="passinho de dedo")
q(0.36, apito(420, 900, 0.2, 0.7), -14, nome="pula a mochila")
q = em(293.48)
q(0.10, tum(110, 0.18, 0.05, 0.4), -9, nome="senta"); q(0.12, bib("8ff776594f"), -13, corta=0.2, some=0.06, nome="cadeira arrasta"); q(0.34, borracha(380, 560, 0.12), -17, nome="cruza as pernas"); q(0.43, apito(700, 1250, 0.18, 0.6), -17, pan=0.2, nome="borracha voa"); q(0.62, toc(620, 0.08, 0.9), -12, nome="pega")
# ------------------------------------------------------------------ 9.2 quatro dedos no muro; o coro que era um bocejo
q = em(294.37)
for k, t in enumerate((0.2, 0.52, 0.84, 1.18)): q(t, tum(60 - 4 * k, 0.36, 0.1, 0.7) + 0.35 * estalo(0.36, 500, 5200, 0.05), -5 + k, pan=(-0.3, -0.1, 0.12, 0.32)[k], nome="poc")
for t in (0.36, 0.7): q(t, toc(300, 0.1, 1.6), -17, pan=0.2, nome="a bola segue sozinha")
q = em(296.27)
q(0.0, coro(1.0), -9, nome="coro baixo"); q(0.0, sopro(1.1), -17, nome="vapor"); q(0.6, bocejo(0.98), -5, heroi=True, nome="bocejo")
# ------------------------------------------------------------------ 9.3 a chamada; escurece; «tic»
q = em(297.76)
for k in range(15): q(0.1 + 0.112 * k, esfrega(0.05, 30, (2600, 9000)) + 0.5 * toc(1500, 0.05, 0.4)[: len(T(0.05))], -15, pan=0.1, nome="risca um nome")
q(0.75, vento(0.95, 60, 330, 0.8), -9, pico_em=0.7, nome="a sala escurece")
q = em(299.81)
q(0.38, corre_elos(0.08, 3), -17, nome="puxa a correntinha"); q(0.52, clique(), -8, nome="tic do abajur")
# ------------------------------------------------------------------ 9.4 o maior sussurro do mundo
q = em(301.07)
q(0.03, navio([(0, 0), (0.05, 0.1), (0.13, 0.7), (0.25, 0.4), (0.39, 1), (0.6, 0.9), (0.7, 0.45), (0.82, 0.8), (1.0, 0.2), (1.12, 0)]), -4, heroi=True, nome="presente, de navio"); q(0.12, vidros(1.0), -15, nome="vidraças")
for k in range(8): q(0.16 + 0.085 * k, toc(420 + 60 * (k % 2), 0.05, 0.7), -18, pan=-0.3 + 0.09 * k, nome="cadernos marcham")
q = em(302.12)
q(0.02, vidros(0.55, 26, 0.25), -15, pan=0.1, nome="copo treme"); q(0.2, rola(0.4), -14, nome="lápis rola na mesa")
# ------------------------------------------------------------------ 9.5 a sala samba; tlec, tlec; a mão no ombro
q = em(302.8)
q(0.0, vidros(1.15, 17), -13, pan=-0.2, nome="vidro de gelatina"); q(0.3, ossos(0.9), -9, pan=0.25, nome="esqueleto samba")
q = em(304.0)
q(0.0, ossos(0.95), -12, pan=0.1, nome="esqueleto samba"); q(1.08, toc(760, 0.1, 1.6), -10, pan=0.15, nome="mão de osso no ombro")
for t in (0.3, 0.72): q(t + 0.37, toc(1450, 0.09, 1.0) + 0.5 * toc(2300, 0.09, 0.6), -8, pan=-0.1, nome="tlec")
q(1.27, toc(700, 0.07, 0.8) + 0.4 * estalo(0.07, 900, 5000, 0.008), -10, pan=-0.1, nome="pega o terceiro"); q(1.64, sininho(1850, 0.25), -20, pan=0.15, nome="olha quem é")
# ------------------------------------------------------------------ 9.6 bigode de diapasão; os ossos desabam
q = em(306.02)
q(0.0, np.sin(2 * np.pi * 440 * T(0.36)) * np.interp(T(0.36), [0, 0.02, 0.28, 0.36], [0, 1, 0.55, 0]) * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * T(0.36))), -14, nome="bigode-diapasão"); q(0.36, estalo(0.04, 700, 4000, 0.008), -14, nome="segura")
q = em(306.98)
q(0.12, bib("666bf61d1f"), -6, corta=0.46, some=0.05, tom=0.82, nome="ossos desabam"); q(0.55, toc(520, 0.14, 1.8), -9, nome="a caveira por último")
# ------------------------------------------------------------------ 9.7 o morro, o riacho, o túnel, o lago
q = em(307.59)
for k in range(4): q(0.05 + 0.27 * k, giz(0.2, 0.8), -13, pan=-0.35, nome="risca o morro")
q(0.72, giz(0.7, 0.4), -16, pan=-0.2, nome="risca o riacho"); q(0.78, bib("af8a85cf3f"), -19, corta=1.0, some=0.3, pan=-0.2, nome="a água corre")
q = em(309.2)
q(0.12, borracha(230, 330, 0.5), -14, pan=-0.2, nome="a pupila acompanha")
q = em(310.09)
q(0.0, giz(0.2, 1.0), -11, nome="um arco"); q(0.22, giz(0.2, 1.0), -11, nome="outro arco"); q(0.42, giz(0.42, 0.5), -14, pan=0.3, nome="o lago"); q(0.84, bib("c7fc403710"), -13, pico_em=0.1, pan=0.35, nome="nasce o pato"); q(0.94, quac(), -9, pan=0.35, nome="quá")
# ------------------------------------------------------------------ 9.8 1 metro e 40
q = em(311.33)
q(0.2, toc(420, 0.2, 2.0), -7, nome="régua encosta"); q(0.32, giz(0.3, 0.8), -15, nome="anota")
for k in range(5): q(0.34 + 0.13 * k, tiq(k), -15, pan=-0.2 + 0.04 * k, nome="o homem de giz anda")
q(1.0, toc(640, 0.3, 2.6), -5, nome="bonc"); q(1.02, mola(420, 0.36, 0.3), -14, nome="treme"); q(1.12, sininho(1700, 0.4), -18, nome="estrelinha")
q = em(312.75)
for t in (0.42, 0.56): q(t, toc(1900, 0.04, 0.4), -18, nome="olho vira")
q(0.86, esfrega(0.22, 9, (900, 4200)), -15, nome="esfrega a testa")
# ------------------------------------------------------------------ 9.9 nove minutos: chove giz, a água engrossa, o relógio dispara; tudo cala no corte
q = em(313.79)
q(0.12, estalo(0.06, 900, 5200, 0.01) + 0.5 * toc(1250, 0.06, 0.6), -7, nome="estala os dedos"); q(0.14, giz(0.34, 0.6), -15, pan=-0.35, nome="nuvem"); q(0.5, garoa(2.5), -14, pan=-0.3, nome="chuva de giz")
q(0.9, bib("7f2e85d852"), -9, corta=2.11, some=0.02, nome="água grossa"); q(1.07, giz(0.24, 0.8), -16, nome="relógio")
for k in range(9): q(1.4 + 0.128 * k, TAC(k) + 0.3 * toc(500 + 45 * k, 0.16, 1.0), -9 + 0.5 * k, nome="nove riscos")
for k in range(4): q(2.05 + 0.13 * k, quac(330 + 25 * k, 0.11), -11, pan=0.35 + 0.1 * k, nome="o pato foge")
# ------------------------------------------------------------------ 9.10 o X, o giz quebra, silêncio
q = em(316.81)
q(0.03, giz(0.15, 2.2), -3, pan=-0.05, nome="um traço"); q(0.24, giz(0.15, 2.2), -2, pan=0.05, nome="outro traço"); q(0.39, estalo(0.12, 1200, 8000, 0.018) + 0.8 * toc(1650, 0.12, 0.8), -5, nome="o giz quebra")
for k, t in enumerate((0.62, 0.74, 0.83, 0.90, 0.95, 0.99)): q(t, toc(1500 + 60 * k, 0.05, 0.5), -13 - 1.5 * k, pan=0.1 + 0.05 * k, nome="o toco pula e para")
# ------------------------------------------------------------------ 9.11 a mão que bate na lâmpada
q = em(318.23)
q(0.05, glup(), -9, nome="gulp da turma"); q(0.39, toc(330, 0.5, 4.5) + 0.6 * toc(890, 0.5, 3.0), -5, nome="tonc na lâmpada"); q(0.4, mola(190, 0.2, 0.2), -16, nome="balança"); q(0.62, estalo(0.05, 500, 3000, 0.012), -13, nome="segura")
q(0.95, borracha(820, 640, 0.18), -17, pan=0.2, nome="corrente range"); q(1.08, assobio([(0.1, 4, 4), (0.12, 7, 5)]), -14, nome="não fui eu")
# ------------------------------------------------------------------ 9.12 «Nem o tampinha?»
q = em(319.55)
q(0.3, esfrega(0.3, 38, (500, 2600)), -15, pan=-0.2, nome="segura o riso"); q(0.72, borracha(210, 420, 0.26), -11, pan=0.3, nome="o olho arregala"); q(0.98, acorde([(0, NOTA(16)), (0.05, NOTA(23))], 0.5), -13, nome="cara de anjo"); q(1.2, borracha(700, 560, 0.14), -20, nome="corrente range")
# ------------------------------------------------------------------ 9.13 «Nem o tampinha.»
q = em(321.05)
q(0.1, borracha(640, 780, 0.14), -20, nome="corrente range"); q(0.5, tum(52, 0.4, 0.12, 0.4), -9, pan=0.2, nome="olho zangado"); q(0.76, risinho(0.6), -10, nome="a turma ri"); q(0.78, borracha(780, 620, 0.14), -20, nome="corrente range")
# ------------------------------------------------------------------ 9.14 nhec, nhec; a taturana; dentro da pupila
q = em(322.57)
q(0.06, sopro(0.26), -14, nome="vidro embaça"); q(0.4, borracha(620, 980, 0.18), -7, nome="nhec"); q(0.63, borracha(1040, 600, 0.17), -7, nome="nhec"); q(0.42, bib("680eb8e03d"), -15, corta=0.55, some=0.2, pan=0.3, nome="folhas voam")
q = em(323.55)
q(0.17, estalo(0.12, 600, 6500, 0.03) + 0.6 * tum(190, 0.12, 0.03, 0.4), -6, nome="folha gruda na cara"); q(0.28, risinho(0.34, 5, 11), -12, nome="risinho"); q(0.46, esfrega(0.26, 14, (1800, 7000)), -16, nome="folha escorrega"); q(0.7, sininho(1500, 0.2), -15, nome="opa")
q = em(324.4)
for k, t in enumerate((0.02, 0.19, 0.36)): q(t, borracha(300 - 30 * k, 210 - 20 * k, 0.12), -9, pan=0.3 - 0.14 * k, nome="passo de taturana")
q(0.54, mola(150, 0.3, 0.15), -11, nome="dobra ofendida"); q(0.72, vento(0.54, 55, 420, 0.9), -7, pico_em=0.5, nome="para dentro da pupila")

trilha("d2bae705d0", 292.0, 294.56, 64.0, M, 0.15, 0.03)    # manhã na escola; cala no primeiro «poc»
trilha("7079b8db22", 297.76, 301.05, 48.0, M, 0.05, 0.05)   # a chamada, na ponta dos pés
trilha("32de89c085", 307.6, 316.8, 24.0, M + 1, 0.3, 0.02)  # a aula séria; corta seco no X
trilha("7079b8db22", 319.5, 322.55, 60.0, M, 0.1, 0.1)      # o tampinha
