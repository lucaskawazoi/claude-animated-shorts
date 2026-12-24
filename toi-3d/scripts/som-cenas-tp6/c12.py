# Cena 12 · a virada. Primeiro, nada. Depois, a caixinha de música que estava na primeira noite.
poe(q("12a1", 0.6), vento(3.6, 300, 1400, 0.5), -27, nome="vento parando"); poe(q("12a2", 0.2), tum(40, 0.8, 0.25, 0.1), -15, nome="um pé no ar"); poe(q("12a3", 0.3), sopro(0.4), -19)
poe(q("12b1", 2.4), apito(1200, 1210, 0.9), -30, nome="vidro"); poe(q("12b2", 0.35), acorde([(0, 523), (0.35, 659), (0.7, 784)], 2.2), -12, nome="olho aberto", heroi=True); trilha("c27f926899", q("12b2", 1.2), q("12e", 1.9), 0.0, M + 3, 0.9, 0.5)
poe(W("12.7", "um") - 0.2, vento(0.25, 300, 3000, 0.8), -11); NH(W("12.7", "um") + 0.02, -5, 1.12); poe(W("12.8", "parou") - 0.35, vento(0.3, 300, 2600, 0.8), -11); NH(W("12.8", "parou") - 0.02, -5, 1.04); poe(W("12.9", "nao") - 0.3, vento(0.35, 150, 1800, 0.8), -10); NH(W("12.9", "nao") - 0.02, -4, 0.96)
for k, a in enumerate((0.35, 1.2, 2.05)): poe(q("12d1", a), nhec(1.0 + 0.06 * k, 0.4), -9 - k, nome="nhec dela")
for k in range(6): poe(q("12d2", 0.1 + 0.12 * k), xilo(NOTA((0, 4, 7, 12, 16, 19)[k]), 0.5), -17, pan=-0.6 + 0.24 * k, nome="cada noite")
poe(W("12.12", "dormir"), acorde([(0, 784), (0.12, 1046)], 1.4), -14, nome="abre os olhos"); poe(q("12d4", 0.95), toc(1500, 0.04, 0.3), -20, nome="pisca"); poe(q("12e", 0.4), esfrega(0.3, 5, (700, 3500)), -20)
