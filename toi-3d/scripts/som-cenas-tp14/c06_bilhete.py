# Cena 6 (259,3–294,1 s): o correio da escola. Pizzicato leve, papel por toda parte; uma nota só quando a Duda guarda o dela.
papel = lambda t, db=-12, pan=0.0, d=0.12: poe(t, esfrega(d, 10, (1800, 8500)), db, pan=pan, nome="papel")
AULA = "8248dd5bed"
cama(AULA, P("6.1a"), P("6.5"), -27, ent=0.1, sai=0.1); trilha(PIZZ, P("6.1a", 0.1), P("6.4b", 0.2), 0.0, M + 8, 0.1, 0.1)
papel(P("6.1a", 0.42)); poe(P("6.1a", 0.55), toc(330, 0.08), -13, nome="cai na caixa"); poe(P("6.1a", 1.1), vento(0.24, 900, 3600), -14, pan=0.5, nome="arremesso"); poe(P("6.1a", 1.36), toc(360, 0.08), -12, nome="cai na caixa")
for s in (1.72, 2.02): poe(P("6.1a", s), esfrega(0.1, 9, (500, 2600)), -14, nome="empurra-empurra")
poe(P("6.1b", 1.02), vento(0.16, 1400, 500), -15, pan=-0.3, nome="a Duda esconde o dela"); poe(P("6.1b", 1.1), xilo(NOTA(9), 0.8), -13, pan=-0.3, nome="a Duda esconde o dela"); papel(P("6.1b", 1.62), -12, 0.3)
poe(P("6.2a", 0.3), toc(260, 0.14, 1.4), -7, nome="a caixa vira")
for k in range(16): papel(P("6.2a", 0.34 + 0.065 * k), -14 - 0.2 * k, 0.6 * (-1) ** k, 0.08)
poe(P("6.2a", 0.5), apito(900, 1500, 0.9, vib=0.04), -20, pan=0.4, nome="aviãozinho")
for k, s in enumerate((0.14, 0.29, 0.45, 0.60)): poe(P("6.2b", s), xilo(NOTA(k * 2), 0.25), -12, nome="um, dois, três, quatro"); papel(P("6.2b", s), -15)
poe(P("6.2b", 0.98), borracha(300, 520, 0.3), -13, nome="vê a torre")
for k in range(20): t6 = P("6.2c", 0.02 + 0.055 * k); poe(t6, xilo(NOTA(-5 + k), 0.12), -16 + 0.2 * k, nome="a torre sobe"); papel(t6, -20, 0.3 * (-1) ** k, 0.05)
poe(P("6.2c", 1.16), sininho(NOTA(16), 0.5), -14, nome="trinta e um")
# «erraram o nome»: devolve, e volta voando
poe(P("6.3a", 0.44), xilo(NOTA(4), 0.3), -15, nome="é seu?"); poe(P("6.3a", 0.94), xilo(NOTA(5), 0.3), -15, nome="é seu?"); assobia(P("6.3a", 1.06), [(0, 4, 0.12), (0.14, 7, 0.1), (0.26, 5, 0.18)], -18, 0.4)
for a6, b6, p6 in ((0.24, 0.60, -0.4), (0.82, 1.18, 0.4)): papel(P("6.3b", a6), -13, p6); poe(P("6.3b", b6), vento(0.2, 900, 3800), -13, pan=p6, nome="o bilhete volta voando")
poe(P("6.3b", 1.02), estalo(0.04, 700, 5000, 0.01), -13, pan=0.5, nome="o Teo apara")
poe(P("6.4a", 0.42), estalo(0.05, 500, 3800, 0.012), -9, nome="a capitã devolve"); poe(P("6.4b", 0.26), tum(150, 0.14, 0.04), -8, nome="fecha os dedos dele", heroi=True); poe(P("6.4c", 0.4), borracha(380, 640, 0.4), -15, nome="ele cora")
# o fiozinho de fumaça e o bolo
poe(P("6.5", 0.18), faixa(ruido(1.5) * np.linspace(0.2, 1, int(1.5 * SR)), 3500, 9500), -21, nome="chiadinho"); poe(P("6.5", 0.2), apito(1900, 2500, 1.3, vib=0.02), -21, nome="chaleira pequena")
poe(P("6.5", 0.5), estalo(0.03, 1500, 7000, 0.004), -13, nome="a Duda vê"); poe(P("6.5", 0.94), estalo(0.03, 1500, 7000, 0.004), -13, pan=0.4, nome="o Teo vê"); poe(P("6.5", 1.42), sopro(0.2), -17, nome="ele fareja"); poe(P("6.5", 1.68), sopro(0.2), -17, nome="ele fareja")
trilha(TANGO, P("6.6a"), P("6.7a", 0.05), 2.0, M + 8, 0.04, 0.12)
poe(P("6.6a", 0.02), estalo(0.12, 250, 4500, 0.03), -7, nome="a porta"); [poe(P("6.6a", 0.1 + 0.16 * k), passo(1.1), -11, nome="a dona Nora corre") for k in range(6)]
for k in range(5): poe(P("6.6b", 0.05 + 0.24 * k), vento(0.2, 500, 2200), -13, pan=0.4 * (-1) ** k, nome="abana o pano")
for k in range(4): poe(P("6.6b", 0.34 + 0.2 * k), sopro(0.16), -17, pan=0.6 * (-1) ** k, nome="a sala fareja")
# o Bento: a caixa vazia
cama(AULA, P("6.7a"), P("6.10", 0.2), -29, ent=0.1, sai=0.4); poe(P("6.7a", 0.86), esfrega(0.22, 8, (300, 1800)), -12, nome="a mão no fundo da caixa"); poe(P("6.7a", 1.42), xilo(NOTA(0), 0.7), -15, nome="nenhum"); poe(P("6.7b", 0.18), xilo(NOTA(4), 0.8), -16, nome="ele vê")
trilha(VALSA, P("6.8a"), P("6.9a", 1.2), 3.0, M + 6, 0.2, 0.3)
poe(P("6.8a", 0.02), esfrega(0.84, 8, (1200, 5200)), -12, nome="o lápis"); [papel(P("6.8a", s), -11) for s in (0.94, 1.24, 1.44)]; papel(P("6.8b", 0.02), -11, d=0.2); poe(P("6.8b", 0.3), sininho(NOTA(12), 0.6), -16, nome="joga no meu time")
poe(P("6.8c", 0.34), vento(0.26, 1200, 300), -14, nome="a mochila escorrega"); poe(P("6.8c", 0.62), tum(120, 0.25), -4, nome="a mochila no chão", heroi=True); poe(P("6.8c", 0.8), borracha(300, 620, 0.25), -13, nome="ele pula")
# a Duda guarda o dela
poe(P("6.9b", 0.95), borracha(320, 250, 0.3), -17, nome="os ombros"); papel(P("6.10", 0.24), -14, 0.4); poe(P("6.10", 0.5), xilo(NOTA(5), 0.9), -15, nome="o sorriso dela cai"); poe(P("6.10", 0.95), xilo(NOTA(2), 0.9), -16, nome="o sorriso dela cai")
papel(P("6.11", 0.62), -10, d=0.3); poe(P("6.11", 1.02), tum(170, 0.1, 0.03), -13, nome="tapinha no bolso"); poe(P("6.11", 1.42), xilo(NOTA(9), 1.2), -11, nome="uma nota só", heroi=True); poe(P("6.11", 2.28), toc(1700, 0.05, 0.4), -14, nome="a tachinha")
