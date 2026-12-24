# CENA 10 (635,2 a 713,6): a primeira corrida do filme. Um passo a cada PI/13 s, cinco moedas por passo, e a música corre junto; corte seco para a repartição muda; «Zero.» com nada em volta; a casa em quatro baques; uma moeda sozinha; a chuva; e o bolo corta tudo no meio.
A10 = em(10, 1, -0.2); B10 = em(10, 2, -0.16); V10 = pal(10, 2, "que") - 0.08; C10 = em(10, 3, -0.5)
# 10.1–10.2 correr
cama("4ec802dce8", A10, C10, 0.297, [(A10, -19), (em(10, 1), -21), (fim(10, 2, 0.15), -21.5), (fim(10, 2, 0.28), -14)], 0.01, 0.015, 0.4)
poe(A10 - 0.02, vento(0.35, 260, 4200, 0.3), -9, nome="sai"); correm(A10, A10, pal(10, 1, "Cinco", 3) - 0.1, -8); correm(pal(10, 1, "Cinco", 3) - 0.1, pal(10, 1, "Cinco", 3) - 0.1, B10, -8, pan=0.2); correm(B10, B10, V10, -10); correm(V10, V10, C10, -10)
w10 = C10 - V10; cobre(V10, borda(vento(w10 + 0.5, 200, 2400, 0.8, 0.9)[: int(w10 * SR)], 0.2, 0.012), -8, 7, nome="correr faz vento")
# 10.3–10.7 a repartição: nada. Uma cadeira, um chapéu, um carimbo lá no fundo
poe(pal(10, 4, "levanta") + 0.02, esfrega(0.25, 3, (150, 1200)), -18, pan=-0.3, nome="a cadeira"); poe(pal(10, 4, "troca") + 0.05, vento(0.2, 300, 2000), -17, nome="troca de chapéu"); poe(pal(10, 4, "chapéu") + 0.1, tum(180, 0.1, 0.03, 0.4), -18, nome="ajeita")
poe(pal(10, 4, "senta") + 0.3, toc(330, 0.14, 1.2), -15, pan=0.2, nome="senta no dois"); B(fim(10, 5, 0.2), "853cb454b8", -15, corta=0.25, some=0.1, pan=0.7); poe(pal(10, 6, "meia") + 0.05, esfrega(0.12, 5, (1800, 7000)), -18, pan=0.2, nome="o panfleto cortado no meio")
poe(fim(10, 7, 0.14), toc(1750, 0.05, 0.6), -16, pan=0.4, nome="tique da parede")
# 10.8–10.9 volta de uma vez; cinco, cinco, três, uma. Zero: tudo calado, até a música
H10 = em(10, 8, -0.3); Z10 = em(10, 9, -0.2); cama("4ec802dce8", H10, Z10 - 0.02, 8.297, -22, 0.01, 0.012, 0.4)
correm(H10, H10, Z10 - 0.06, -8, n=lambda t: (5, 5, 3, 1)[min(3, int((t - H10) / (Z10 - H10) * 4))])
# 10.10–10.13 quem paga é a casa: um passo, e um baque sem eco. Quatro
J10 = em(10, 11, -0.2); poe(J10 - 0.32, vento(0.3, 200, 1100, 0.7), -17, nome="o pé desce")
def sumiu(t, f, p): poe(t - 0.34, passo(0.8), -10, nome="um passo"); poe(t - 0.13, vento(0.14, 200, 3000, 0.92, 2.5), -12, nome="puxa"); poe(t, tum(f, 0.42, 0.11, 0.3), -4.5, pan=p, nome="PÁ, sumiu", heroi=True)
q1, q2, q3, q4 = pal(10, 11, "lá") - 0.1, pal(10, 12, "adeus") - 0.1, pal(10, 13, "televisão") + 0.15, pal(10, 13, "porta") + 0.1
for q, f, p in ((q1, 68, 0), (q2, 63, 0.1), (q3, 58, -0.1), (q4, 52, 0)): sumiu(q, f, p)
poe(q1 + 0.43, faixa(tum(120, 0.2, 0.05, 0.2), 60, 700), -13, nome="a almofada cai"); poe(q2 + 0.59, panela(700, 0.35), -13, nome="a panela, de pé"); poe(q2 + 0.72, catraca(7, 0.32, 1900), -19, nome="a tampa dança"); poe(q4 + 0.35, vento(0.95, 180, 1100, 0.5), -16, nome="o vento entra em casa")
# 10.14–10.16 uma moeda. Sozinha
def cai(t, db, pan=0.0, tom=1.0): B(t, "c3fd89bfe5", db, corta=1.1, some=0.5, pan=pan, tom=tom, heroi=True)
k10 = pal(10, 14, "cai") + 0.2; cai(k10, -9); poe(k10 + 0.39, GRAO[2], -13, nome="quica", heroi=True); poe(k10 + 0.72, GRAO[4], -17, nome="quica", heroi=True); B(k10 + 0.8, "31f4239223", -15, corta=1.15, some=0.12, de=3.35)
for t, i in ((em(10, 15, -0.14) + 0.62, 1), (em(10, 16, -0.16) + 0.92, 2), (em(10, "E1", -0.12) + 0.75, 3), (pal(10, "E1", "Cai", 2) + 0.6, 4)): cai(t, -13, (0, 0.25, -0.25, 0.35, -0.35)[i], 1.0 + 0.07 * i)
# 10.E2 quatro cofrinhos, um craque só
c10 = pal(10, "E2", "de") - 0.14 + 0.34; poe(pal(10, "E2", "cofrinhos") + 0.05, apito(1300, 520, 0.7, 1.2), -20, nome="caem juntos")
for i in range(4): poe(c10 + 0.022 * i, bib("9ca3977d48")[int(0.0 * SR) : int(0.5 * SR)], -9 - i, pan=-0.6 + 0.4 * i, tom=1.0 + 0.09 * i, nome="craque")
cobre(c10 + 0.06, borda(bib("db6686f97e")[: int(1.2 * SR)], 0.005, 0.5), -8, 5, nome="cofrinhos"); cobre(c10 + 0.3, borda(bib("9b20a267a5")[int(0.9 * SR) : int(2.1 * SR)], 0.02, 0.7), -5.5, 9, nome="esparrama")
# 10.17 e começa a chover: uma, três, dez, o céu
def chuva(d, a, b):
    y = np.zeros(int(d * SR) + SR); t = 0.0
    while t < d: g = GRAO[R.integers(7)]; i = int(t * SR); y[i : i + len(g)] += g * (0.25 + 0.75 * R.random()); t += R.exponential(1 / (a * (b / a) ** (t / d)))
    return y[: int(d * SR)]
O10 = em(10, 17, -0.2); T10 = em(10, 21, -0.2); M10 = fim(10, 17, 0.0); IMP = em(10, 24, -0.47)
for i, q in enumerate((0.12, 0.45, 0.6, 0.72)): moe(O10 + q, -13, (-0.4, 0.3, 0, 0.5)[i], 1.0 + 0.09 * i)
for p in (-0.75, 0.0, 0.75): z = chuva(em(10, 18, -0.02) - O10 - 0.6, 5, 60); cobre(O10 + 0.6, borda(z * np.linspace(0.25, 1, len(z)) ** 1.3, 0.05, 0.12), -11, 5, pan=p, nome="a chuva começa"); d = T10 - em(10, 18, -0.1); cobre(em(10, 18, -0.1), borda(chuva(d, 26, 34), 0.12, 0.25), -15, 6, pan=p, nome="a chuva de moedas")
cama("2f07adb31a", M10 + 0.2, IMP, 1.05, [(M10, -9.5), (em(10, 18, -0.4), -9.5), (em(10, 18, -0.15), -22), (fim(10, "E21", 0.12), -21.5), (fim(10, "E21", 0.3), -14), (T10 - 0.05, -15), (T10 + 0.12, -26), (em(10, 23, -0.2), -25), (em(10, 23, 0.05), -22), (fim(10, 23, 0.16), -22), (fim(10, 23, 0.36), -12), (IMP, -7)], 0.02, 0.012, 0.5)
# 10.18–10.20 a corrida por dentro da chuva
P10 = em(10, 18, -0.12); U10 = em(10, 20, -0.12); U20 = pal(10, 20, "Cinco", 2) - 0.1; S10 = em(10, "E21", -0.14)
correm(P10, P10, pal(10, 18, "via") - 0.1, -10); correm(U10, U10, U20, -9); correm(U20, U20, S10, -9); correm(S10, S10, T10, -11)
for q in (0.72, 1.0): poe(P10 + q, tum(150, 0.1, 0.03, 0.5), -13, nome="mata no peito, no ombro")
q10 = em(10, 19, -0.14) + 0.85; poe(q10, vento(0.35, 260, 3000, 0.4), -14, pan=0.3, nome="o velhinho joga a última"); cai(q10 + 0.6, -14, -0.2, 1.1)
# 10.E21 o placar não cabe no caderno
for i in range(12): risca9(S10 + 0.1 + 0.08 * i, -14, 0.25)
n10 = T10 - 0.75; poe(n10 - 0.05, vento(0.28, 260, 2800, 0.7), -12, nome="levanta o caderno"); poe(n10 + 0.18, acorde([(0, NOTA(12)), (0.08, NOTA(16)), (0.16, NOTA(19)), (0.24, NOTA(24))], 0.7), -11, nome="degrau")
# 10.21–10.22 na igreja: um passo, um passo; e ele vindo lá do fundo
f10 = pal(10, 21, "Finalmente") - 0.1
for q in (-1.7, -0.85, 0.0): poe(f10 + q, passo(1.0), -15 + (3 if q == 0 else 0), nome="a noiva, um passo"); tic(f10 + q + 0.03, -16)
poe(f10 + 0.05, sininho(NOTA(7), 1.4) + 0.6 * sininho(NOTA(0), 1.4), -15, nome="o sino"); poe(f10 + 0.7, respira(0.8, 1.6), -13, pan=-0.1, nome="ela solta o ar"); poe(f10 + 1.15, respira(0.6, 1.1), -15, pan=0.3, nome="o noivo também")
poe(pal(10, 22, "banda") + 0.1, rufo(0.32), -16, pan=-0.3, nome="o tambor"); poe(pal(10, 22, "banda") + 0.36, trombone([(0, 0.16, 233, 233)], 0.18), -15, pan=0.3, nome="a corneta")
for i, p in enumerate(("bolo", "três", "andares")): poe(pal(10, 22, p) + 0.12, sininho(NOTA((12, 16, 19)[i]), 0.6), -15, nome="andar por andar")
poe(fim(10, 22, 0.1), sininho(NOTA(28), 0.35), -13, nome="os noivinhos de açúcar")
X10 = em(10, 23, -0.14); correm(X10 - np.pi / 13 * 25, X10 - np.pi / 13 * 25, X10 - 0.02, lambda t: -21 + 9 * (t - X10 + 6.1) / 6.1, n=2, pan=-0.6, x=5); correm(X10, X10, pal(10, 23, "que") - 0.08, -9)
# 10.23 ninguém ensinou a frear
r10 = pal(10, 23, "que") - 0.08; f = IMP - r10; t7 = T(f); u7 = t7 / f; cobre(r10, borda(np.sin(varre((1250 - 500 * u7) * (1 + 0.05 * np.sin(2 * np.pi * 27 * t7)))) * (0.5 + 0.5 * np.abs(np.sin(t7 * 30))) + 0.7 * faixa(ruido(f)[: len(t7)], 1400, 8000), 0.05, 0.015), -9, 7, nome="o tênis freia")
for i in range(int(f / 0.09)): poe(r10 + 0.09 * i, toc(420 + 60 * (i % 3), 0.06, 0.8), -17 + 6 * i * 0.09 / f, pan=0.25 * (-1) ** i, nome="calcanhar, dedão, calcanhar")
poe(IMP - 0.03, vento(0.95, 180, 4600, 0.94, 2.2), -8, pico_em=0.88, nome="vindo, vindo"); a = int(0.115 * SR); poe(IMP, borda((tum(72, 0.3, 0.12, 0.5) * 1.2 + 1.1 * faixa(ruido(0.3), 120, 1500) * np.exp(-T(0.3) / 0.1))[:a], 0.0006, 0.008), -2, nome="o bolo", heroi=True)
# 10.24–10.25 silêncio inteiro. A caneta, e o tique da cena 1
x10 = em(10, 25, -0.2); poe(x10 + 0.92, toc(1500, 0.05, 0.5), -16, nome="pega a caneta")
for i in range(4): poe(x10 + 1.2 + 0.1 * i, toc(1500, 0.03, 0.3), -21, nome="a caneta treme")
poe(fim(10, 25, 0.08), toc(1750, 0.05, 0.6), -13, nome="tique da parede")
