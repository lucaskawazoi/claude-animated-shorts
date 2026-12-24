# Cena 2, trecho novo (46,72–62,9 s, em tempo de filme): o campeão, a escola onde nada abre, a tampa do ônibus, a porta e a chamada.
# A ideia do trecho: a chamada é uma escala, e a nota do menino é um buraco nela. Ele mesmo toca a nota que faltou.
CRU[0] = 2
# b2n.1 o talco; b2n.1b sobe tudo; a plateia sobe junto
cama(CANT, 46.72, 48.86, -26, ent=0.03, sai=0.02); ventila(46.72, 50.6)
trilha("d2bae705d0", 46.8, 48.98, 32.0, M + 8, 0.05, 0.02)
poe(47.05, faixa(tum(210, 0.2, 0.03, 0.6), 80, 3000), -5, heroi=True, nome="a palma"); poe(47.05, estalo(0.09, 500, 5000, 0.02), -9, nome="a palma"); poe(47.07, faixa(ruido(0.7), 900, 6500) * np.exp(-T(0.7) / 0.2), -15, nome="o talco")
range_(47.56, 0.3, -13, "bdae4c79b6", 0.75, 0.2); poe(47.55, borracha(90, 150, 0.32), -11, nome="ele agacha")
poe(47.76, tum(58, 0.4, 0.12, 0.4), -3, heroi=True, nome="a pedra sai"); B(47.77, "c54bf9c99d", -10, corta=0.5); poe(47.78, borracha(140, 420, 0.75), -12, nome="sobe")
poe(47.82, ohh(1.05, 200, 330, 330), -13, nome="a cantina sobe junto"); poe(48.46, tum(74, 0.3, 0.08, 0.3), -5, nome="em cima")
B(48.5, "c08544fdb3", -14, corta=0.48, some=0.03)
# b2n.2 a tampa fechada: o corte seca a festa, um grilo de silêncio, e a vaia
poe(48.92, sininho(NOTA(7), 0.5), -19, nome="o pote igual"); poe(49.02, trombone([(0, 0.16, 233, 228), (0.18, 0.34, 208, 176)], 0.55), -13, nome="ele percebe")
def vaia(d, f=300, fim=0.72):
    """criançada de mão em concha: «uuu» agudo que cai"""
    return faixa(ohh(d, f, f * 1.05, f * fim, 7), 260, 1300)
poe(49.14, vaia(1.0), -11, nome="a vaia"); B(49.16, "42e5ab3838", -15, corta=0.8, some=0.15, tom=1.55)
poe(48.98, vento(0.22, 700, 3500), -19, pan=0.4, nome="o papel voa"); poe(49.26, toc(1500, 0.05, 0.4), -10, pan=0.1, nome="o papel no cinto"); poe(49.52, mola(620, 0.2), -11, nome="a azeitona no cinto"); poe(49.78, mola(480, 0.14), -18, nome="quica")
# b2n.2b um cuidado enorme, e um menino que bate palma sozinho
poe(49.86, vaia(0.3, 270, 0.8), -18, nome="a vaia morre"); poe(50.26, faixa(tum(96, 0.18, 0.05, 0.2), 50, 700), -10, nome="põe no chão, de leve"); poe(50.28, toc(420, 0.06), -20, nome="põe no chão, de leve")
for k in range(5): poe(49.92 + 0.156 * k, faixa(estalo(0.05, 700, 4200, 0.009), 500, 5000), -14, pan=0.35, nome="ele bate palma")
# b2n.3 quatro puxões no mesmo compasso
trilha("d2bae705d0", 50.62, 55.14, 40.0, M + 8, 0.04, 0.02)
for k in range(4):
    a = 50.64 + 0.42 * k; g = -1.5 if k == 3 else 0
    poe(a, borracha(200 + 12 * k, 330 + 26 * k, 0.2), -13 + g, pan=-0.1, nome="o armário"); poe(a + 0.2, toc(260, 0.09, 1.4), -12 + g, pan=0.05, nome="o armário")
    poe(a + 0.02, esfrega(0.16, 14, (2400, 8000)), -17, pan=0.45, nome="o zíper no dente"); poe(a + 0.03, faixa(ruido(0.15), 2600, 9000) * np.hanning(int(0.15 * SR)), -19, pan=-0.3, nome="o pacote"); poe(a + 0.12, clique(), -21, pan=-0.6, nome="o guarda-chuva do Gil")
poe(52.06, sopro(0.14), -18, nome="todos soltam o ar")
# b2n.4 a rosca que não acaba
B(52.18, "080a6b033b", -27, corta=3.0, some=0.05, tom=1.1)
for k in range(11):
    a = 52.2 + 0.27 * k; sob = 1 + 0.035 * k
    poe(a, faixa(borracha(620 * sob, 980 * sob, 0.17), 400, 5200), -15 - 0.35 * k, pan=0.15, nome="a rosca gira"); poe(a + 0.01, catraca(3, 0.16, 2100), -19, pan=0.15, nome="a rosca gira"); poe(a + 0.18, toc(1050, 0.03, 0.4), -23, pan=0.15, nome="a mão volta")
for k, n in enumerate((12, 16, 14, 19, 17, 16, 21, 19)): poe(52.36 + 0.33 * k, apito(NOTA(n), NOTA(n) * 1.01, 0.2, vib=0.02), -26, pan=0.2, nome="a Lia cantarola")
# b2n.5 a porta: ele patina; a pequena empurra com uma mão
cama("6ff992b2cc", 55.2, 57.6, -27, 300, 9000, ent=0.03, sai=0.03)
range_(55.22, 0.5, -10, "bdae4c79b6", 1.0, 0.2)
for k, a in enumerate((55.25, 55.4, 55.54, 55.68)): poe(a, esfrega(0.1, 9, (1500, 6500)), -13, nome="os pés patinam"); poe(a, borracha(700 + 90 * k, 1000 + 90 * k, 0.08), -18, nome="os pés patinam")
poe(55.8, sopro(0.18), -17, nome="desiste"); anda(55.66, 56.18, 6, -19, 1.9, (0.7, 0.25)); poe(55.9, sininho(NOTA(21), 0.25), -22, pan=0.5, nome="o picolé")
poe(56.26, toc(1300, 0.04, 0.3), -13, nome="uma mão só"); poe(56.28, vento(0.32, 200, 1500, 0.4), -9, heroi=True, nome="a porta abre"); B(56.3, "809518eb48", -17, corta=0.4, some=0.15, tom=0.8)
poe(56.52, acorde([(0, NOTA(12)), (0.07, NOTA(16))], 0.5), -18, nome="ele olha para nós")
anda(56.82, 57.36, 7, -15, 1.4, (-0.3, 0.2)); poe(56.98, vento(0.45, 180, 1100, 0.9), -14, nome="a porta volta"); poe(57.5, tum(62, 0.45, 0.13, 0.5), -2, heroi=True, nome="a porta fecha"); poe(57.5, toc(210, 0.12, 1.6), -7, nome="a porta fecha")
# b2n.6 a chamada: cada mão é uma nota; a dele é o buraco
ESC = (0, 2, 4, 5, 7, 9)
for k, n in enumerate(ESC): poe(57.7 + 0.13 * k, xilo(NOTA(n + 12), 0.4), -11, pan=-0.6 + 0.2 * k, nome="uma mão"); poe(57.69 + 0.13 * k, esfrega(0.07, 10, (900, 4000)), -23, pan=-0.6 + 0.2 * k, nome="uma mão")
for k in range(6): poe(57.74 + 0.13 * k, faixa(ruido(0.05), 2500, 8000) * np.hanning(int(0.05 * SR)), -23, pan=0.4, nome="a caneta")
poe(58.6, borracha(500, 700, 0.12), -23, nome="ele se ajeita")
poe(59.2, faixa(ruido(0.16), 2200, 8000) * np.hanning(int(0.16 * SR)), -15, pan=-0.3, nome="a caneta passa"); poe(59.42, xilo(NOTA(24), 0.45), -12, pan=0.4, nome="o de trás")
# b2n.7 ele toca a nota que faltou
poe(60.84, xilo(NOTA(23), 0.9), -10, heroi=True, nome="presente"); poe(60.86, sininho(NOTA(23), 1.0), -17, nome="presente")
poe(61.04, faixa(ruido(0.06), 900, 5200) * np.hanning(int(0.06 * SR)), -20, pan=-0.6, nome="a Duda larga o canudo")
for a in (62.2, 62.56): poe(a, faixa(borracha(420, 640, 0.26), 500, 3500), -21, nome="gira a tampa que não está lá")
CRU[0] = False
