# Efeitos da cena 21 (o tamanho certo na hora errada). Instantes = tt do plano em cena21.tsx e cena21b.tsx. Usa as ferramentas `l2…` de c05.py, c19.py e c20.py. Sem trilha: aqui o silêncio trabalha.
def l2_vidro(d=0.5):
    """vidro que estala sob pressão: dois rangidos curtos e um caco fino"""
    t = T(d); y = np.zeros(len(t))
    for a, f in ((0.0, 2300), (0.05, 3100), (0.09, 4200)): k = int(a * SR); y[k:] += np.sin(2 * np.pi * f * t[:len(t) - k]) * np.exp(-t[:len(t) - k] / 0.02)
    return borda(y + 0.5 * faixa(ruido(d), 2500, 9000) * np.exp(-t / 0.05), 0.001, 0.05)
def l2_chiado(d, a=0.15, f=(2600, 9500)):
    """açúcar que cai como neve: chiado que entra e some"""
    t = T(d) / d; return faixa(ruido(d), *f) * np.minimum(1, t / a) * (1 - t) ** 0.7

# 21.1 dentro do vidro: tudo abafado, só o dedo e o bafo são nossos
for tt, k in ((709.44, "13e104b3c4"), (711.12, "f59931462b")): poe(tt, l2_abafa(bib(k), 560), -12, corta=1.15, some=0.3, nome="mastiga do outro lado do vidro"); poe(tt - 0.14, l2_abafa(toc(900, 0.12, 1.0), 700), -14, nome="nhac"); poe(tt + 0.36, l2_abafa(bib("f7ca1fcfeb"), 1100), -20, corta=0.3, some=0.15, nome="o garfo no prato")
poe(708.52, l2_abafa(bib("90280b23c0"), 380), -20, corta=1.6, some=1.0, nome="o fim da festa, abafado")
e = l2(708.52); e(1.38, l2_respira(0.2), -13, nome="enche o peito"); e(1.62, l2_respira(0.36, False), -5, nome="bafeja no vidro", heroi=True)
e(2.03, esfrega(0.40, 6, (1900, 6800)), -7, nome="o dedo range: um bonequinho"); e(2.55, esfrega(0.35, 7, (2100, 7200)), -7, nome="o dedo range: o outro")
for k, tt in enumerate((3.0, 3.13, 3.26)): e(tt, toc(1900, 0.12, 1.1), -5 + k, nome="bate no vidro")
e(3.50, l2_respira(0.26, False), -17, nome="murcha"); e(3.64, l2_abafa(faixa(ruido(0.46), 500, 6000) * np.hanning(int(0.46 * SR)), 1400), -7, nome="a vassourinha passa")
# 21.2 a última coisa que se mexe; a lâmpada; o sono
B(712.7, "f55551dcc3", -21, corta=3.0, some=0.3); B(713.9, "27c0154c31", -25, corta=2.6, some=0.4)
e = l2(712.53); e(0.06, "680eb8e03d", -14, corta=0.42, some=0.16, pan=-0.3, nome="desvira a coroa"); e(0.58, toc(700, 0.1, 0.8), -14, pan=-0.3, nome="pousa no prato dele"); e(1.36, clique(), -6, pan=-0.1, nome="apaga a lâmpada")
for k, tt in enumerate((1.78, 2.22, 2.66)): e(tt, passo(0.9), -21 - 2 * k, pan=0.1 + 0.2 * k, nome="ela vai embora")
e(1.52, l2_respira(0.42), -17, nome="respira"); e(2.02, l2_respira(0.5, False), -17, nome="respira"); e(2.62, l2_respira(0.46), -13, nome="puxa o ar e para no alto")
e(2.12, "c66130bd48", -10, corta=0.46, some=0.2, nome="o montinho escorrega como coberta")
# 21.3 estala, estala, estala: puf
e = l2(715.75)
for k, tt in enumerate((0.09, 0.29, 0.49)): e(tt, borracha(150 + 50 * k, 380 + 90 * k, 0.12), -9 + 2 * k, nome="cresce num solavanco"); e(tt + 0.01, l2_vidro(0.3), -10 + 2 * k, nome="o vidro reclama"); e(tt + 0.05, toc(1700 + 150 * k, 0.08, 0.9), -10 + 2 * k, nome="a tampa pula")
poe(716.5, vento(0.62, 50, 1500, 0.06, 1.3), 0, nome="puf", heroi=True); poe(716.5, tum(54, 0.5, 0.16, 0.25), -3, nome="puf"); poe(716.5, bib("c7fc403710"), -7, nome="a tampa voa")
for i, (a, s) in enumerate(((0.16, 24), (0.23, 28), (0.33, 21), (0.47, 31), (0.62, 26))): poe(716.5 + a, sininho(NOTA(s), 0.8), -17 - i, pan=-0.4 + 0.2 * i, nome="cacos como balas")
poe(716.72, l2_chiado(3.4), -19, nome="neve de açúcar")
# 21.4 acorda: a mão, a outra; o riso começa e para no eco
B(718.4, "44d13a78c7", -27, corta=9.9, some=1.2)
e = l2(717.40); e(0.20, faixa(ruido(0.07), 900, 4000), -15, nome="franze o nariz"); e(0.30, xilo(NOTA(9), 0.14), -13, nome="abre um olho"); e(0.50, "93149ad970", -8, corta=0.5, some=0.2, nome="a mão!"); e(0.88, borracha(420, 900, 0.14), -12, nome="a outra!")
RISO = 3.05  # começo limpo da risada do menino no arquivo
e = l2(718.57); e(0.0, borracha(260, 720, 0.18), -8, nome="senta num pulo"); e(0.20, tum(84, 0.22, 0.06, 0.4), -7, nome="na mesa")
for k, a in enumerate((0.0, 0.27, 0.54, 0.81)): e(0.50 + a, "059b758c69", -5 - 7 * k, de=RISO, corta=0.62, some=0.12, pan=(0, -0.35, 0.35, -0.2)[k], nome="ri" if not k else "o eco da cozinha vazia")
e(1.92, "c66130bd48", -13, corta=1.0, some=0.5, nome="shhh, o açúcar escorre do capuz"); e(2.70, "f8a3e98b8c", -8, corta=0.5, some=0.2, tom=1.1, pan=0.4, nome="um degrau range")
# 21.5 pés descalços; crec; e nada
e = l2(721.54)
for k, tt in enumerate((0.02, 0.38, 0.74)): e(tt, tum(118 - 6 * k, 0.14, 0.04, 0.5), -9, pan=0.35 - 0.1 * k, nome="pé descalço no degrau"); e(tt, faixa(ruido(0.06), 300, 1800), -19, pan=0.3, nome="pele na madeira")
for k, tt in enumerate((1.04, 1.28, 1.50, 1.70)): e(tt, passo(1.0), -13, pan=0.1, nome="pé descalço no chão")
e(1.90, "c66130bd48", -2, corta=0.2, some=0.08, nome="crec", heroi=True); e(1.90, estalo(0.08, 2200, 9000, 0.012), -5, nome="crec"); e(2.02, "9d147e66f1", -18, nome="a água balança")
# 21.6 a voz baixa, do tamanho certo, tarde
e = l2(724.58); e(0.52, tum(112, 0.14, 0.04, 0.3), -13, nome="o polegar chega no peito"); e(1.34, toc(3300, 0.04, 0.5), -17, nome="um grão cai do topete")
# 21.8 a mão no fim da trilha
e = l2(727.75); e(0.68, tum(92, 0.2, 0.06, 0.25), -15, nome="a mão pousa onde ele estava")
e = l2(728.70); e(0.10, l2_respira(0.3), -13, nome="entende tudo")
# 21.9 o copo, sete degraus e uma porta
e = l2(729.29); e(0.12, toc(1180, 0.14, 1.0), -7, nome="o copo na mesa"); e(0.16, "9d147e66f1", -17, nome="a água assenta")
for k in range(7): t0 = 729.80 + 0.362 * k; poe(t0, tum(118 + 5 * k, 0.14, 0.04, 0.5), -9 - 1.8 * k, pan=-0.1 - 0.05 * k, nome="um degrau de cada vez"); poe(t0 + 0.05, bib("f8a3e98b8c"), -20 - 1.5 * k, corta=0.22, some=0.1, tom=1.05 + 0.05 * k, pan=-0.2, nome="a madeira range")
poe(732.44, toc(260, 0.24, 1.3), -15, pan=-0.3, nome="uma porta, lá em cima")
e = l2(729.75); e(0.30, l2_respira(0.3), -12, nome="vai falar"); e(0.90, l2_respira(0.34, False), -16, nome="não tem o que explicar")
# 21.10 a bochecha na toalha; o relógio; a coroa; o último grão
poe(731.22, tum(78, 0.26, 0.08, 0.3), -7, nome="a cabeça cai na toalha"); B(731.5, "f55551dcc3", -20, corta=3.0, some=0.2); B(734.4, "f55551dcc3", -20, corta=1.8, some=0.2); B(731.4, "27c0154c31", -29, corta=4.8, some=0.6)
e = l2(731.20); e(1.56, "680eb8e03d", -10, corta=0.5, some=0.2, nome="levanta a coroa com um dedo"); e(2.18, "08d5bfb6c9", -11, corta=0.3, some=0.14, pan=-0.3, nome="a coroa deita de costas"); e(2.40, "08d5bfb6c9", -18, corta=0.2, some=0.1, pan=-0.3, tom=1.15, nome="um quique")
e(3.25, xilo(NOTA(26), 0.5), -14, nome="o último grão pousa no pavio"); e(3.31, "06aa729962", -13, corta=0.5, some=0.3, tom=0.9, nome="a vela acende sozinha"); e(3.36, sininho(NOTA(14), 1.4), -20, nome="uma vela só")
