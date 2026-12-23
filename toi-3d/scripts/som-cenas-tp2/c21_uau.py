# Plano único da janela, 545,05–563,27 s (`uau.tsx`): vento, uma caixinha de música, e as máquinas de costura chegando de longe.
B(545.0, "7448021410", -22, corta=5.5, some=3.0)
trilha("c27f926899", 545.2, 558.9, 0.5, M + 5, 1.2, 0.05)
poe(546.4, vento(6.0, 80, 620, 0.55, 1.0), -12, nome="atravessa a praça e sessenta e um anos"); poe(551.9, estalo(0.08, 500, 3800, 0.01), -18, nome="passa a janela")
def costura(d, hz=9.5):
    y = np.zeros(int(d * SR) + 4000); a = 0.0
    while a < d: c = 0.7 * toc(900, 0.04, 0.5) + 0.6 * estalo(0.04, 1500, 7000, 0.005); j = int(a * SR); y[j : j + len(c)] += c * (0.8 + 0.2 * ((a * hz) % 2 > 1)); a += 1 / hz
    return y[: int(d * SR)]
for k in range(4):
    y = costura(7.0, 8.4 + 0.7 * k); e = np.clip(T(7.0) / 5.0, 0, 1) ** 1.6; poe(551.9, faixa(y * e[: len(y)], 200, 3600), -19, pan=(-0.7, -0.3, 0.2, 0.6)[k], nome="máquinas")
B(558.90, "7d7969c329", -6, pico_em=0.15, heroi=True)
trilha("b047e0f269", 559.7, 563.2, 40.0, M + 4, 0.4, 0.5)
