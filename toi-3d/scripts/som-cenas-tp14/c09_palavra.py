# Cena 9 (398,7–448,9 s): a palavra. Só chuva; nada de música até a luz apagar. A chuva entra nas lembranças e acaba com o olho dele.
OLHO = P("9.20", 1.42)
def motor(a, b, db0, db1, f0=1.0, f1=1.0):
    """o motorzinho dele: um tique que gira, e que pode frear"""
    t = a;
    while t < b: u = (t - a) / (b - a); f = f0 + (f1 - f0) * u; poe(t, 0.6 * toc(1500 * (0.8 + 0.2 * f), 0.03, 0.3) + 0.0, db0 + (db1 - db0) * u, nome="o motor dele"); t += 0.11 / max(0.18, f)
cama(CHUVA, P("9.1"), P("9.4a"), -19, ent=0.05, sai=0.15, hi=11000)
poe(P("9.1", 0.5), toc(1700, 0.05, 0.2), -17, nome="uma gota"); poe(P("9.2a", 0.7), clique(), -14, nome="a portinha"); poe(P("9.2b", 0.7), esfrega(0.16, 8, (500, 2400)), -15, nome="olha embaixo do pé"); poe(P("9.3", 0.6), xilo(NOTA(0), 0.8), -18, nome="ele olha para eles")
# mil cabeças sobem juntas: um roçar de pano só
poe(P("9.4a", 0.05), esfrega(0.57, 5, (300, 3800)), -4, nome="mil cabeças sobem", heroi=True); poe(P("9.4a", 0.05), vento(0.6, 200, 1500, 0.8), -7, nome="mil cabeças sobem"); poe(P("9.4a", 0.62), tum(58, 0.6, 0.16, 0.1), -7, nome="mil cabeças sobem")
cama(CHUVA, P("9.4a", 0.5), P("9.6"), -23, ent=0.3, sai=0.2, hi=11000)
for k in range(10): poe(P("9.4b", 0.1 + 0.22 * k), toc(1900 + 60 * (k % 3), 0.03, 0.2), -20, pan=-0.5, nome="agulhas de tricô")
poe(P("9.4b", 0.2), esfrega(0.7, 7, (1600, 6000)), -19, pan=0.3, nome="a colher no pano"); poe(P("9.4b", 0.6), faixa(ruido(1.6), 900, 4000), -25, pan=0.5, nome="a xícara transborda"); assobia(P("9.4b", 0.9), [(0, 5, 0.14), (0.2, 4, 0.12), (0.36, 7, 0.3)], -20, 0.4)
poe(P("9.5", 0.4), xilo(NOTA(-3), 1.1), -15, nome="não tem teto")
# as palavras viram azuis: cada uma acende com a nota da pecinha
for k, s in enumerate((0.26, 0.49, 0.78, 0.92, 0.98, 1.36)): poe(P("9.6", s), copo(2093.0 * (1.0, 1.122, 0.944, 1.189, 1.059, 1.335)[k], 0.7), -13, pan=0.5 * (-1) ** k, nome="a palavra vira a certa")
poe(P("9.6", 1.5), vento(0.35, 3200, 500, 0.4), -10, nome="entram no ouvido"); poe(P("9.6", 1.86), tum(70, 0.5, 0.14, 0.1), -8, nome="entram no ouvido", heroi=True)
# as lembranças, com chuva dentro
cama(CHUVA, P("9.7"), P("9.11"), -20, ent=0.1, sai=0.1, lo=200, hi=5200); cama(CANT, P("9.7"), P("9.8a"), -30, ent=0.1, sai=0.05, hi=2200)
for q9 in ("9.7", "9.8a", "9.8b", "9.9a", "9.9b", "9.9c", "9.10a", "9.10b"): poe(P(q9), vento(0.16, 1800, 400, 0.3), -14, nome="lembrança"); poe(P(q9, 0.01), tum(84, 0.25, 0.07, 0.1), -13, nome="lembrança")
poe(P("9.9a", 0.16), estalo(0.2, 200, 3600, 0.05), -5, nome="a mesa racha"); poe(P("9.9a", 0.18), tum(80, 0.4, 0.12), -6, nome="a mesa racha"); poe(P("9.9b", 0.12), faixa(borracha(170, 300, 0.6), 90, 2600), -7, nome="o cabo")
for k, s in enumerate((0.13, 0.40, 0.66, 0.93)): poe(P("9.9c", s), esfrega(0.12, 24, (1500, 7500)), -8, pan=0.4 * (-1) ** k, nome="rede"); poe(P("9.9c", s), tum(96 - 8 * k, 0.2, 0.06), -8, nome="rede")
# as cadeiras somem; ele some; o motor freia
cama(CHUVA, P("9.11"), P("9.14", 1.9), -23, ent=0.1, sai=0.6, hi=9000); poe(P("9.11", 0.01), tum(50, 0.9, 0.3, 0.1), -9, nome="não foi você")
for s in (0.23, 0.53, 1.12): poe(P("9.11", s), sopro(0.22), -13, nome="nove cadeiras somem"); poe(P("9.11", s), xilo(NOTA(7 - int(6 * s)), 0.4), -17, nome="nove cadeiras somem")
poe(P("9.11", 1.40), sopro(0.5), -11, nome="ele some"); motor(P("9.11", 1.45), P("9.11", 2.6), -14, -19, 1.2, 0.2)
poe(P("9.12", 0.1), faixa(ruido(2.4) * np.hanning(int(2.4 * SR)), 80, 500), -24, nome="ele procura no escuro"); motor(P("9.12", 0.4), P("9.14", 1.6), -24, -26, 0.5, 0.5)
# «menino»: a chuva quase para, e a pecinha não toca
cama(CHUVA, P("9.14", 1.5), P("9.15a"), -29, ent=0.4, sai=0.2, hi=7000); cama(CHUVA, P("9.15a"), OLHO, -21, ent=0.15, sai=0.02, hi=11000)
poe(P("9.15b", 0.3), toc(1500, 0.05, 0.25), -15, nome="o casaco pinga"); poe(P("9.15b", 0.8), toc(1350, 0.05, 0.25), -16, nome="o casaco pinga")
# «Robô tem mãe?»: a boca dela abre e fecha
poe(P("9.17", 0.47), 0.5 * respira(0.5), -17, nome="ela abre a boca"); poe(P("9.17", 2.01), 0.5 * respira(0.4), -18, nome="ela abre a boca"); poe(P("9.18b", 0.2), esfrega(0.5, 4, (300, 1800)), -17, nome="ela aperta o casaco")
motor(P("9.18c"), P("9.19", 0.43), -17, -12, 0.9, 0.35); poe(P("9.19", 0.20), passo(0.8), -9, nome="o último passo"); poe(P("9.19", 0.43), clique(), -3, nome="trava", heroi=True); poe(P("9.19", 0.45), tum(52, 0.8, 0.25, 0.1), -7, nome="trava")
for s, d9 in ((0.74, -15), (1.17, -13)): B(P("9.20", s), "3c921b45fa", d9, corta=0.3, some=0.1)
poe(OLHO, clique(), -4, nome="a luz apaga", heroi=True); poe(OLHO, apito(620, 90, 0.8), -15, nome="a luz apaga"); poe(P("9.20", 1.84), toc(1650, 0.08, 0.2), -9, nome="a última gota")
