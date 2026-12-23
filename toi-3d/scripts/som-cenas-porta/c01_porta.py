# A porta pesada (`src/elenco/porta.tsx`), sem fala. Cada um tem o seu som: a Lia pisa e bate, o Teo fala sem parar (trombone), você assobia, a Duda pisa em notas.
I = dict(l1=0, l2=1.95, l3=3.8, l4=5.1, l5=6.65, t1=10.0, t2=11.9, t3=13.35, t4=14.5, t5=16.2, v1=18.15, v2=20.65, v3=22.65, d1=24.35, d2=26.7, v4=28.95, d3=30.15, v5=31.65, v6=33.4, v7=35.0, f1=37.25)
for a in (0, 9.2, 18.4, 27.6): B(a, "7448021410", -25, corta=min(10, 37.25 - a), some=0.8 if a < 27 else 0.1)
B(37.2, "0a17feefc2", -26, corta=4.05, some=0.3)
def anda(a, b, n, db, f=1.0, pan=(0, 0), tr=0.0):
    for k in range(n): u = k / max(1, n - 1); poe(a + (b - a) * u + tr * (k % 2), passo(f * (1 + 0.06 * (k % 2))), db, pan=pan[0] + (pan[1] - pan[0]) * u, nome="passo")
def range_(t, d, db, i="677d519cb0", tom=1.0, de=0.1): B(t, i, db, de=de, corta=d, some=0.08, tom=tom)
def bate(t, db, f=1.0): B(t, "f5052d1648", db, pico_em=0.01, tom=f, heroi=True); poe(t, tum(62 * f, 0.4, 0.11, 0.2), db - 4, nome="baque da porta")
def cocuruto(t, db): poe(t, toc(360, 0.2, 2.2), db, heroi=True, nome="testa"); poe(t, tum(95, 0.3, 0.07, 0.15), db - 3, nome="testa"); poe(t + 0.03, sopro(0.3), db - 12, nome="almofada")
def assobio(t, notas, db=-15, pan=0.45):
    for a, s, d, *r in notas: poe(t + a, apito(NOTA(s + 7), NOTA(s + 7 + (r[0] if r else 0)), d, vib=0.012), db, pan=pan, nome="assobio")
# LIA
anda(0.12, 1.42, 7, -9, 0.75, (-0.7, 0)); B(0.1, "36d866d94d", -20, corta=1.5, some=0.2)
range_(I["l2"] + 0.18, 0.9, -13, "60791619e7", 1.25, 0); poe(I["l2"] + 0.25, esfrega(1.15, 7.5, (900, 5200)), -14, nome="tênis no chão"); poe(I["l2"] + 0.95, borracha(260, 520, 0.5), -21, nome="força"); poe(I["l2"] + 1.52, sopro(0.28), -14, nome="solta o ar")
poe(I["l3"] + 0.02, toc(240, 0.2, 2), -13, nome="encara"); poe(I["l3"] + 0.64, acorde([(0, NOTA(12)), (0.09, NOTA(19))], 0.7), -13, nome="ideia"); poe(I["l3"] + 0.98, vento(0.34, 300, 1500), -15, nome="vira"); B(I["l3"] + 1.05, "36d866d94d", -20, de=0.7, corta=0.5)
anda(I["l4"] + 0.06, I["l4"] + 0.24, 2, -14, 0.8); anda(I["l4"] + 0.34, I["l4"] + 0.8, 7, -9, 0.85, (-0.5, 0)); poe(I["l4"] + 0.32, vento(0.55, 200, 1700, 0.9), -13, nome="corrida")
X = I["l4"] + 0.85; bate(X, 1, 0.8); poe(X, tum(48, 0.7, 0.2, 0.3), 3, heroi=True, nome="BUM"); B(X + 0.02, "c1d9f7ff56", -7, de=0.2, corta=1.2, some=0.4); poe(X + 0.12, apito(500, 1500, 0.38), -17, pan=0.1, nome="voa"); poe(X + 0.56, faixa(tum(80, 0.3), 40, 900), -12, nome="cai lá dentro")
range_(I["l5"] + 0.02, 0.74, -12, tom=1.15); bate(I["l5"] + 0.8, -3); poe(I["l5"] + 0.97, estalo(0.05, 1500, 6000), -14, nome="solta")
X = I["l5"] + 1.36; B(X, "c3fd89bfe5", -1, pico_em=0.25, corta=1.0, heroi=True); poe(X + 0.24, sininho(2300, 0.3), -17, nome="quica"); poe(X + 0.38, sininho(2100, 0.2), -21, nome="quica")
range_(I["l5"] + 1.5, 0.35, -16, "bdae4c79b6"); poe(I["l5"] + 1.92, sininho(2500, 0.25), -18, nome="pega"); poe(I["l5"] + 2.24, clique(), -9, heroi=True, nome="encaixa"); poe(I["l5"] + 2.36, toc(620, 0.1), -10, nome="tapinha"); poe(I["l5"] + 2.56, toc(660, 0.1), -10, nome="tapinha"); B(I["l5"] + 3.12, "37738498f2", -10, pico_em=0.22)
# TEO: fala sem parar; a testa responde
FALA = [(0.05, 0.16, 300, 340), (0.24, 0.12, 350, 330), (0.40, 0.2, 320, 390), (0.68, 0.12, 360, 340), (0.83, 0.12, 340, 350), (0.98, 0.26, 370, 300), (1.34, 0.14, 310, 350), (1.52, 0.2, 350, 400), (1.8, 0.14, 340, 320), (1.98, 0.13, 350, 380), (2.15, 0.22, 380, 420), (2.42, 0.22, 400, 460)]
poe(I["t1"], trombone(FALA, 2.75), -9, nome="Teo narra"); poe(I["t1"] + 0.02, np.concatenate([sininho(1900, 0.09), np.zeros(2400), sininho(1900, 0.12)]), -18, nome="grava"); anda(I["t1"] + 0.15, I["t1"] + 1.8, 6, -14, 1.05, tr=0.03)
range_(I["t2"] + 0.24, 0.62, -14); X = I["t2"] + 1.0; cocuruto(X, 0); poe(X + 0.05, mola(210, 0.6), -11, nome="mola")
for k in range(6): poe(I["t3"] + 0.02 + 0.17 * k, sininho(NOTA(24 - 2 * (k % 3)), 0.3), -17, pan=0.6 * np.sin(k * 2.1), nome="estrela")
poe(I["t3"] + 0.05, apito(620, 470, 1.0, vib=0.05), -20, nome="tonto")
mini = faixa(np.concatenate([pico(toc(360, 0.2, 2.2)), np.zeros(1200), 0.7 * pico(mola(210, 0.4))]), 900, 3400); poe(I["t4"] + 0.36, mini, -12, pan=0.2, nome="a batida no celular"); B(I["t4"] + 0.74, "059b758c69", -5, corta=2.7, some=1.0)
anda(I["t5"] + 0.4, I["t5"] + 0.72, 2, -14); X = I["t5"] + 0.84; cocuruto(X, -1); range_(I["t5"] + 1.24, 0.46, -13, tom=1.2); bate(I["t5"] + 1.7, -5)
# VOCÊ: sozinho ele é outro
anda(I["v1"] + 0.06, I["v1"] + 1.72, 10, -11, 1.1); poe(I["v1"] + 1.8, mola(300, 0.35), -14, nome="a porta"); poe(I["v1"] + 2.16, apito(980, 330, 0.34), -15, nome="o topete cai")
range_(I["v2"] + 0.2, 0.9, -13, "60791619e7", 0.95, 0); poe(I["v2"] + 0.5, esfrega(1.4, 3.2, (700, 4200)), -13, nome="escorrega"); poe(I["v2"] + 0.5, borracha(180, 420, 1.35), -19, nome="força")
for k, a in enumerate((0.02, 0.31, 0.6)): poe(I["v3"] + a, faixa(passo(1.3), 100, 2600), -15 + k, pan=-0.6, nome="alguém vem")
poe(I["v3"] + 0.09, mola(420, 0.3), -11, nome="susto"); poe(I["v3"] + 0.45, vento(0.24, 400, 2600), -13, pan=0.3, nome="zás"); poe(I["v3"] + 0.67, toc(300, 0.15, 1.6), -9, pan=0.4, nome="encosta")
assobio(I["v3"] + 0.9, [(0, 0, 0.15), (0.2, 4, 0.15), (0.4, 7, 0.32)]); assobio(I["d1"] + 0.25, [(0, 5, 0.15), (0.2, 4, 0.15), (0.4, 2, 0.3), (1.0, 0, 0.15), (1.2, 4, 0.15), (1.4, 7, 0.3)], -20, 0.6); assobio(I["d2"] + 0.1, [(0, 9, 0.15), (0.2, 7, 0.15), (0.4, 5, 0.26), (0.9, 7, 0.5, -9)], -14, 0.5)
# DUDA: cada junta é uma nota
for k in range(6): X = I["d1"] + 0.23 + 0.29 * k; poe(X, passo(1.35), -14, nome="junta"); poe(X, xilo(NOTA([0, 2, 4, 7, 9, 12][k]), 0.5), -11, nome="junta")
B(I["d1"] + 1.98, "95ef254644", -9, corta=0.5); anda(I["d2"] + 0.08, I["d2"] + 0.6, 3, -16, 1.3); poe(I["d2"] + 0.86, sininho(NOTA(16), 0.5), -16, pan=-0.3, nome="ela olhou"); poe(I["d2"] + 1.4, faixa(tum(130, 0.2), 60, 900), -9, nome="encosta as costas"); range_(I["d2"] + 1.44, 0.7, -14); B(I["d2"] + 1.95, "95ef254644", -14, corta=0.8, tom=1.1)
poe(I["v4"] + 0.04, mola(380, 0.3), -13, nome="a porta!"); range_(I["v4"] + 0.1, 1.1, -13, "b5fa40a917", 1.3, 0.3)
for k in range(9): X = I["v4"] + 0.32 + 0.1 * k; poe(X, xilo(NOTA(k), 0.2), -14, nome="ponta do pé"); poe(X, passo(1.5), -16, nome="ponta do pé")
B(I["d3"] + 0.3, "db20536cae", -1, pico_em=0.4, heroi=True); poe(I["d3"] + 0.3, tum(110, 0.25, 0.06), -6, nome="a mão segura"); B(I["d3"] + 0.92, "95ef254644", -12, corta=0.6)
poe(I["v5"] + 0.24, apito(420, 1050, 0.2), -14, nome="o topete sobe"); poe(I["v5"] + 0.85, acorde([(0, NOTA(12)), (0.12, NOTA(16)), (0.24, NOTA(19))], 1.0), -17, nome="ele entendeu")
anda(I["v6"] + 0.1, I["v6"] + 0.72, 5, -14, 1.2); range_(I["v6"] + 0.78, 0.4, -15, tom=1.2); B(I["v6"] + 1.22, "37738498f2", -4, pico_em=0.22, heroi=True); poe(I["v6"] + 1.24, mola(520, 0.35), -14, pan=0.3, nome="ficou preso")
for k in range(3): poe(I["v7"] + 0.06 + 0.14 * k, borracha(500 + 60 * k, 760 + 60 * k, 0.11), -14, pan=0.2, nome="mexe")
poe(I["v7"] + 0.5, borracha(420, 700, 0.2), -13, pan=0.2, nome="estica")
V8 = I["v7"] + 0.75  # do lado de dentro
anda(V8 + 0.03, V8 + 0.4, 4, -13, 1.2, (0.4, 0.2)); poe(V8 + 0.1, borracha(300, 620, 0.34), -16, pan=0.2, nome="o topete fica"); poe(V8 + 0.42, mola(260, 0.35), -10, pan=0.2, nome="tranco")
poe(V8 + 0.6, borracha(420, 1500, 0.48), -8, pan=0.2, nome="puxa"); poe(V8 + 0.6, esfrega(0.46, 9, (900, 5200)), -13, nome="tênis no chão")
B(V8 + 1.08, "f8901a1690", 0, heroi=True); poe(V8 + 1.09, estalo(0.06, 900, 7000), -4, heroi=True, nome="POC"); poe(V8 + 1.12, mola(620, 0.5), -9, nome="o topete volta"); poe(V8 + 1.4, clique(), -10, pan=0.3, nome="a maçaneta cedeu")
# OS QUATRO
X = I["f1"] + 0.42; B(X, "c3fd89bfe5", 3, pico_em=0.25, corta=0.9, heroi=True); poe(X + 0.26, sininho(2300, 0.3), -15, nome="quica"); poe(X + 0.42, sininho(2100, 0.2), -19, nome="quica"); poe(X + 0.5, rola(0.45)[::-1], -14, nome="rola até eles"); poe(I["f1"] + 0.44, mola(330, 0.3), -12, nome="pulam")
for k, a in enumerate((0.42, 0.66, 0.88)): poe(I["f1"] + 1.55 + a - 0.05, faixa(ruido(0.13), 900, 5200) * np.hanning(int(0.13 * SR)), -11 + 2 * k, pan=0.5, nome="pelo nariz")
B(I["f1"] + 2.42, "059b758c69", -6, corta=1.6, some=0.25, pan=-0.5, tom=0.94); B(I["f1"] + 2.6, "eface3c1db", -11, de=0.75, corta=1.2, some=0.2, pan=0.4)
poe(I["f1"] + 3.1, toc(480, 0.12), -13, nome="fui eu que consertei")
# trilha: cada um com a sua, e cala antes de cada batida
trilha("d2bae705d0", 0.0, 3.75, 0.0, M + 9, 0.05, 0.1); trilha("7079b8db22", 4.42, 5.9, 0.0, M + 9, 0.05, 0.03); trilha("d2bae705d0", 8.85, 9.95, 8.0, M + 8, 0.1, 0.15)
trilha("6bf2554c6e", 10.0, 12.88, 0.0, M + 7, 0.05, 0.02); trilha("6bf2554c6e", 15.3, 17.0, 6.0, M + 6, 0.1, 0.03)
trilha("8ddcbf40ac", 18.15, 19.93, 0.0, M + 4, 0.03, 0.03); trilha("7079b8db22", 23.35, 24.3, 4.0, M + 7, 0.05, 0.1); trilha("7079b8db22", 29.2, 30.42, 8.0, M + 9, 0.05, 0.02)
trilha("b047e0f269", 32.3, 34.6, 0.0, M + 10, 0.3, 0.15); trilha("d2bae705d0", 39.3, 41.25, 0.0, M + 10, 0.2, 0.35)
