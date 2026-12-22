# Efeitos e trilha da cena 25 (845,36–882,27). Instantes = corte do plano + o MESMO nome de cena25.tsx.
# O túnel é barulhento até o «quá» dela; o rio some quando a luz sobe no rosto (25.10) e só volta no fim do abraço (25.14).

def queixo(d=1.2):
    """dente batendo de medo"""
    y = np.zeros(int((d + 0.05) * SR)); a = 0.0
    while a < d: c = toc(2500 * R.uniform(0.9, 1.1), 0.03, 0.4); i = int(a * SR); y[i : i + len(c)] += c * R.uniform(0.5, 1); a += R.uniform(0.055, 0.085)
    return y
def argola(d=0.5, f=1): return borda(faixa(sum(np.sin(varre(k * 520 * f * (1 + 0.12 * np.sin(2 * np.pi * 1.1 * T(d) + k)))) / k for k in (1, 2.7, 4.2)) + 0.3 * ruido(d)[: len(T(d))], 480, 4200) * np.hanning(len(T(d))), 0.02, 0.05)
# ---------------- 25.1 dois buracos: um eco fundo, outro curto
rio(845.36, 858.4, -21, 760, 0.5, 0.8); p = em(845.36); [p(a, pes_na_agua(), -14, nome="passo na água") for a in (0.0, 0.42, 0.84)]
p(0.62, eco(toc(520, 0.1), 0.34, 5, 0.6), -15, pan=-0.55, nome="o eco fundo, da esquerda"); p(1.5, eco(toc(760, 0.08), 0.09, 3, 0.45), -15, pan=0.55, nome="o eco curto, da direita"); p(1.18, toc(1700, 0.03, 0.5), -18, nome="olha para um lado, para o outro")
# ---------------- 25.2 anéis
p = em(848.17); [p(a, toc(f, 0.07, 0.8), -13, nome="toc, um anel bate na boia") for a, f in ((0.3, 980), (0.74, 1100), (1.16, 920))]; p(1.34, vento(0.5, 200, 600, 0.6), -19, nome="o olho sobe pela fila"); p(1.86, xilo(NOTA(7), 0.5), -14, nome="entendeu")
# ---------------- 25.3 seis filhotes comendo
p = em(850.73); [p(0.34 + 0.32 * i, bib("13e104b3c4"), -15 - 0.5 * i, tom=1.75 + 0.05 * i, corta=0.2, pan=0.4 - 0.13 * i, nome="nhac") for i in range(6)]; [p(0.1 + 0.27 * k, pingos(0.2, 5, (700, 1500), k), -21, nome="pezinhos") for k in range(8)]; p(2.36, QUA(), -14, tom=1.75, corta=0.3, nome="o menorzinho vê")
p = em(853.33); [p(0.12 + 0.12 * k, xilo(NOTA((0, 2, 4, 5, 7, 9)[k]), 0.2), -15, nome="conta") for k in range(6)]; p(0.86, tum(56, 0.5, 0.18, 0.05), -11, nome="falta uma")
# ---------------- 25.4 a direita é parede: a corda solta
p = em(854.54); p(0.0, apito(1500, 420, 0.7), -19, nome="lembrança: a colher escorrega"); p(0.34, vento(0.5, 1500, 300, 0.6), -14, nome="cai"); p(0.92, junta(tum(120, 0.14, 0.04), toc(330, 0.12)), -9, nome="paf, a parede")
p = em(855.66); p(0.0, vento(0.3, 300, 900, 0.5), -17, nome="volta para ele"); p(0.46, toc(420, 0.12, 1.4), -15, nome="já sabe")
p = em(856.67); p(0.0, pes_na_agua(), -13, nome="vai"); p(0.2, esfrega(0.18, 2, (300, 1600)), -17, nome="a corda corre"); p(0.36, bib("d4ae73b33c"), -9, corta=0.24, some=0.05, nome="a corda estica: tum"); p(0.58, junta(clique(), 0.5 * sininho(1500, 0.3)), -8, nome="o nó solta"); p(0.74, bib("36e0bec58c")[: int(0.5 * SR)], -13, pan=-0.4, nome="chicote na água"); p(0.9, pes_na_agua(0.9), -13, nome="corre")
# ---------------- 25.5 e 25.6 «quá, quá»… «quá» (o barulho cai para a resposta passar)
rio(857.9, 860.3, -23, 620, 0.4, 0.5); rio(861.4, 869.9, -24, 620, 0.5, 1.2); p = em(857.84); [p(a, eco(faixa(QUA(), 300, 1500), 0.3, 5, 0.62), -21, corta=1.6, some=0.8, nome="o chamado vai, bate e some") for a in (1.02, 1.5)]
p(2.24, gota(), -17, nome="uma gota"); p(2.76, eco(faixa(QUA(), 260, 1900), 0.24, 4, 0.5), -10, tom=1.28, corta=1.5, some=0.7, nome="a resposta: um quá pequeno, molhado, longe"); p(2.5, faixa(ruido(0.4), 300, 1200) * np.hanning(int(0.4 * SR)), -26, nome="ondinha"); [p(3.3 + 0.16 * k, pes_na_agua(1.05), -10 - 0.5 * k, nome="corre na água") for k in range(4)]
# ---------------- 25.7 e 25.8 a mão na argola
p = em(861.65); [p(a, pes_na_agua(0.95), -12 - 2 * k, nome="freia") for k, a in enumerate((0.0, 0.2, 0.44))]; [p(a, respira(0.3, 2.4), -20, nome="a respiração dela, curta") for a in (0.7, 1.1, 1.5, 1.9, 2.3)]; p(1.02, xilo(NOTA(-5), 0.7), -15, nome="uma mão pequena")
p = em(864.54); p(0.0, argola(0.5), -14, nome="a argola balança"); em(865.05)(0.34, toc(300, 0.1, 1.4), -18, nome="o mesmo degrau")
# ---------------- 25.9 de olhos fechados, bolso vazio
p = em(866.35); p(0.4, gota(), -17, nome="gota"); [p(a, cochicho(1), -17, nome="quá, sem voz") for a in (1.5, 1.86, 2.62, 2.98)]; p(1.95, queixo(0.6), -21, nome="dente batendo"); p(2.9, queixo(0.5), -22, nome="dente batendo"); [p(a, respira(0.28, 2.6), -21, nome="respira curto") for a in (0.9, 2.3, 3.3)]
# ---------------- 25.10 a luz verde sobe (o rio vai embora; fica a nota do mistério, agora mansa, e o tique-taque)
p = em(869.96); p(0.3, vento(0.7, 120, 420, 0.6), -19, nome="ergue o despertador"); p(0.5, acorde(((0, 440), (0.6, 587.3), (1.2, 698.5), (1.9, 880)), 3.2), -13, nome="a nota do mistério, sem mistério"); [p(0.2 + 0.5 * k, tique(2100 if k % 2 else 1800), -19 + (k > 4), nome="tique-taque") for k in range(8)]
# ---------------- 25.11 um olho
p = em(873.91); p(0.12, gota(), -19, nome="um pingo"); p(0.22, toc(1500, 0.03, 0.5), -19, nome="um risco"); p(0.52, xilo(NOTA(12), 0.6), -14, nome="abre")
# ---------------- 25.14 os cordões (e a argola, cada vez mais devagar)
p = em(878.22); p(0.6, esfrega(0.14, 2, (600, 2600)), -13, nome="agarra os cordões"); p(0.86, junta(esfrega(0.2, 2, (300, 1500)), 0.5 * tum(90, 0.16, 0.05)), -11, nome="puxa ele"); p(1.0, bib("7d3c280e80"), -14, corta=1.3, some=0.6, nome="o abraço"); [p(a, argola(d, f), -18 - 1.5 * k, nome="a argola, mais devagar") for k, (a, d, f) in enumerate(((0.9, 0.36, 1.05), (1.45, 0.45, 1.0), (2.15, 0.55, 0.95), (3.0, 0.65, 0.9)))]; p(1.7, bib("d0bfa1dfdd")[: int(0.7 * SR)], -22, nome="funga"); p(2.55, respira(0.6, 1.4), -18, nome="solta o ar")
rio(880.9, 882.4, -20, 700, 1.0, 0.1)
trilha("c27f926899", 872.7, 881.4, 0.5, M + 2, 1.0, 1.2)  # o ninar dos dois
