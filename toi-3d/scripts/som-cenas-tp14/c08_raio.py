# Cena 8 (335,5–398,7 s): o raio. Chuva o tempo todo; a batida volta quando ele não obedece; o chute apaga tudo; o som volta com a rede.
CHUVA = "b2f19346ae"; CHUVAG = "7baeae18f4"; TROVAO = "975bbbea2b"; FAISCA = "5e3ff0b0e8"
def raio(t, db=-1, tom=0.75, pan=0.0):
    """estalo seco, faísca, e o trovão que rola atrás"""
    poe(t, estalo(0.16, 700, 11000, 0.03), db - 1, pan=pan, heroi=True, nome="raio"); B(t, FAISCA, db - 5, pan=pan, corta=0.7, some=0.2); B(t + 0.03, TROVAO, db - 1, tom=tom, pan=pan, heroi=True); poe(t + 0.05, tum(44, 1.3, 0.4, 0.5), db - 3, nome="o chão treme"); poe(t + 0.12, faixa(ruido(1.6) * np.exp(-T(1.6) / 0.5), 40, 420), db - 9, nome="o trovão rola")
def faisca(a, b, db=-14, pan0=0.0, pan1=0.0):
    """o raio-cachorro correndo: patinhas de faísca"""
    n = int((b - a) / 0.085)
    for k in range(n): u = k / max(1, n - 1); poe(a + 0.085 * k + 0.012 * _RT.random(), estalo(0.04, 1800, 10000, 0.007) + 0.4 * toc(1500 + 500 * _RT.random(), 0.04)[: int(0.04 * SR)], db + 2 * _RT.random(), pan=pan0 + (pan1 - pan0) * u, nome="o raio corre")
cama(CHUVA, P("8.1a"), P("8.12a", 0.1), -22, ent=0.4, sai=0.3, hi=11000)
poe(P("8.1a", 0.36), toc(1900, 0.06, 0.2), -10, nome="a gota no nariz"); poe(P("8.1a", 0.60), apito(2300, 2350, 0.6, vib=0.06), -7, nome="o apito"); multidao(P("8.1a", 0.7), P("8.3a"), -21, -30)
for k in range(9): poe(P("8.1b", 0.1 + 0.2 * k), passo(1.1 - 0.04 * k), -13 - 0.3 * k, pan=0.6 * (-1) ** k, nome="os times saem correndo")
poe(P("8.2", 0.7), esfrega(0.2, 9, (500, 2600)), -14, nome="o juiz cobre dois"); poe(P("8.2", 0.98), xilo(NOTA(0), 0.4), -15, nome="falta um")
poe(P("8.3a", 0.1), vento(0.24, 500, 1800), -15, nome="a mãe se joga na grade"); poe(P("8.3a", 0.3), panela(700, 0.4), -14, nome="a grade"); poe(P("8.4", 0.6), xilo(NOTA(2), 0.9), -17, nome="ela também está certa")
poe(P("8.5a", 0.35), toc(520, 0.1), -13, nome="o pé na bola"); poe(P("8.5b", 0.3), esfrega(0.4, 6, (1400, 5200)), -19, nome="a rede vazia"); poe(P("8.6", 0.5), 0.6 * respira(1.1), -15, nome="ele respira")
# «Você não obedece.» O parafuso vira ritmo
poe(P("8.7a", 0.64), vento(0.4, 400, 3600, 0.8), -9, nome="ele arranca", heroi=True); poe(P("8.7a", 0.64), estalo(0.1, 300, 3000, 0.03), -9, nome="a água espirra")
for s in (0.26, 0.66, 1.06): poe(P("8.7b", s), clec1(1.0), -2, heroi=True, nome="clec"); poe(P("8.7b", s), tum(88, 0.22, 0.06), -8, nome="batida")
bate(P("8.8"), P("8.10a", 0.9), 0.2, -12, 5.0)
raio(P("8.8", 1.0), -2, 0.8, -0.4); raio(P("8.9", 0.92), 0, 0.68, 0.3)
poe(P("8.10a", 0.4), faixa(ruido(0.9) * np.linspace(0.3, 1, int(0.9 * SR)), 60, 500), -11, nome="a nuvem acha"); poe(P("8.10b", 0.5), apito(700, 1500, 0.9, vib=0.05), -18, nome="o topete é puxado"); poe(P("8.10b", 0.55), faixa(ruido(1.3) * np.linspace(0.1, 1, int(1.3 * SR)), 3000, 11000), -18, nome="o ar chia")
# a cidade desce
poe(P("8.11a", 0.05), rufo(1.0, 1.0), -8, nome="a cidade pula a grade"); poe(P("8.11a", 0.1), panela(500, 0.5), -10, nome="a grade"); bate(P("8.11a"), P("8.12a", 0.9), 0.2, -9, 3.0)
for k in range(22): poe(P("8.11a", 0.1 + 0.11 * k), passo(0.7 + 0.6 * _RT.random()), -13 + 2 * _RT.random(), pan=1.6 * _RT.random() - 0.8, nome="duas mil pessoas correm")
for k in range(16): t8 = P("8.12a", 0.15 + 0.075 * k); poe(t8, tum(150 + 90 * _RT.random(), 0.12, 0.03), -12 + 0.4 * k, pan=1.4 * _RT.random() - 0.7, nome="guarda-chuva abre"); poe(t8, estalo(0.05, 500, 3600, 0.012), -14 + 0.3 * k, pan=1.4 * _RT.random() - 0.7, nome="guarda-chuva abre")
poe(P("8.12a", 1.45), tum(66, 0.6, 0.18), -4, nome="o casco fecha", heroi=True)
cama(CHUVAG, P("8.12a", 1.3), P("8.17c", 0.6), -17, ent=0.25, sai=0.2); cama(CHUVA, P("8.12c"), P("8.17c", 0.6), -25, ent=0.2, sai=0.2)
trilha(TANGO, P("8.12c"), P("8.16", 1.4), 0.0, M + 7, 0.1, 0.05)
for k in range(6): poe(P("8.12c", 0.2 + 0.28 * k), 0.7 * passo(0.6), -13, nome="a tartaruga anda")
# assadeira, frigideira, e o raio vai atrás feito cachorro
poe(P("8.13a", 0.94), vento(0.4, 500, 2600, 0.7), -9, nome="a assadeira voa"); poe(P("8.13b", 0.25), esfrega(0.5, 22, (900, 6500)), -9, nome="o raio freia"); poe(P("8.13b", 0.8), apito(700, 1300, 0.18), -13, nome="o raio repara"); faisca(P("8.13b", 1.05), P("8.13b", 1.55), -11, -0.5, 0.5); B(P("8.13b", 1.55), FAISCA, -7, corta=0.35, some=0.1, pan=0.5); poe(P("8.13b", 1.55), panela(640, 0.5), -6, pan=0.5, nome="morde a assadeira", heroi=True)
poe(P("8.14a", 0.3), talher(1900, 0.4), -13, nome="a dona Nora saca a frigideira"); poe(P("8.14a", 0.92), vento(0.4, 400, 2200, 0.7), -9, nome="a frigideira voa"); poe(P("8.14b", 0.15), panela(380, 0.4), -12, pan=0.6, nome="a frigideira"); faisca(P("8.14b", 0.1), P("8.14b", 1.4), -11, -0.7, 0.7)
faisca(P("8.15a", 0.1), P("8.15a", 0.35), -14); poe(P("8.15a", 0.55), borracha(520, 700, 0.25), -13, nome="o raio se atrapalha"); poe(P("8.15a", 0.9), xilo(NOTA(4), 0.3), -14, nome="hã?"); faisca(P("8.15b", 0.05), P("8.15b", 1.6), -10, 0.7, -0.7); [poe(P("8.15b", 0.05 + 0.17 * k), passo(1.25), -11, pan=0.6 - 0.13 * k, nome="o professor Gil corre") for k in range(9)]; B(P("8.15b", 1.1), TROVAO, -12, tom=1.5)
assobia(P("8.16", 0.3), [(0, 7, 0.14), (0.18, 5, 0.12), (0.34, 9, 0.24)], -15, -0.4); assobia(P("8.16", 0.85), [(0, 4, 0.12), (0.15, 2, 0.2)], -17, 0.5)
# o vento leva um. Dez. Todos
poe(P("8.17a", 0.05), vento(1.3, 160, 1300, 0.8), -11, nome="o vento chega"); poe(P("8.17a", 0.43), tum(140, 0.16, 0.04), -7, nome="o guarda-chuva vira"); poe(P("8.17a", 0.80), apito(500, 1500, 0.6), -11, nome="um voa")
for k in range(10): poe(P("8.17b", 0.47 + 0.035 * k), tum(150 + 60 * _RT.random(), 0.12, 0.03), -9, pan=1.4 * _RT.random() - 0.7, nome="dez voam"); poe(P("8.17b", 0.5 + 0.035 * k), apito(500 + 60 * k, 1400 + 80 * k, 0.4), -20, pan=1.4 * _RT.random() - 0.7, nome="dez voam")
poe(P("8.17c"), vento(0.88, 200, 4200, 0.9), -3, nome="todos voam", heroi=True); poe(P("8.17c", 0.1), rufo(0.75, 1.0), -9, nome="todos voam")
# o chute apaga o som do mundo
cama(CHUVA, P("8.17c", 0.5), P("8.18", 0.42), -26, ent=0.1, sai=0.02); poe(P("8.18", 0.1), vento(0.32, 300, 2400, 0.95), -10, nome="a perna vem"); poe(P("8.18", 0.42), tum(64, 0.6, 0.15, 0.3), -1, nome="ele chuta", heroi=True); poe(P("8.18", 0.42), estalo(0.1, 300, 4200, 0.03), -5, nome="a coroa de água")
poe(P("8.18", 0.5), sininho(3100, 2.4), -27, nome="só um apito no ouvido")
poe(P("8.19b", 0.35), 0.4 * tum(56, 0.4, 0.1, 0.05), -14, nome="o coração dela")
# café forte
poe(P("8.20a", 0.0), faixa(ruido(1.55) * (0.6 + 0.4 * np.sin(2 * np.pi * 50 * T(1.55))), 700, 6000), -22, nome="ele brilha"); poe(P("8.20a", 0.1), catraca(16, 1.3, 2200), -15, nome="as engrenagens"); poe(P("8.20b", 0.1), apito(700, 1500, 0.7, vib=0.03), -19, nome="chaleira"); poe(P("8.20b", 0.85), acorde([(0, NOTA(7)), (0.06, NOTA(11)), (0.12, NOTA(14)), (0.18, NOTA(19))], 0.9), -9, nome="café forte", heroi=True); poe(P("8.20b", 0.85), vento(0.4, 1500, 7000, 0.2), -14, nome="vapor")
poe(P("8.21a", 0.2), copo(2093.0, 0.5), -14, nome="a pecinha esquenta"); poe(P("8.21a", 0.6), copo(1870.0, 0.3), -14, nome="a pecinha esquenta"); poe(P("8.21a", 0.77), tum(210, 0.16, 0.04, 0.2), -6, nome="pof", heroi=True); poe(P("8.21a", 0.78), sopro(0.5), -9, nome="pof"); poe(P("8.21b", 0.3), borracha(420, 620, 0.2), -16, nome="ele acha graça")
# a bola na rede, e o som do mundo volta
poe(P("8.22", 0.5), rola(0.7), -15, nome="a bola vem rolando"); poe(P("8.22", 1.22), esfrega(0.2, 24, (1500, 8000)), -4, nome="rede", heroi=True); poe(P("8.22", 1.22), tum(80, 0.4, 0.12), -4, nome="gol"); B(P("8.22", 1.25), VIVA, -5, corta=3.4, some=1.0); cama(CHUVA, P("8.22", 1.22), P("8.24e", 1.5), -23, ent=0.03, sai=0.05); multidao(P("8.22", 1.3), P("8.24d", 0.45), -17, -15, ent=0.05, sai=0.04)
poe(P("8.23a", 0.3), faixa(ruido(0.5), 800, 4200) * np.linspace(0.05, 1, int(0.5 * SR)) ** 2, -13, nome="o Teo puxa o ar"); poe(P("8.23b", 1.2), apito(1900, 2600, 0.35, vib=0.05), -16, nome="microfonia")
for q8, s8 in (("8.24a", 0.08), ("8.24b", 0.02), ("8.24c", 0.09)): poe(P(q8, s8), faixa(trombone([(0, 0.3, 330, 420)], 0.34), 500, 2600), -14, nome="o alto-falante na rua")
# «Gol do robô»: a palavra cai, e o estádio cala
B(P("8.24d", 0.45), "4aac442bb5", -12, corta=2.0, some=0.6); poe(P("8.24e", 0.5), esfrega(0.12, 9, (500, 2600)), -16, nome="mão na boca"); poe(P("8.24e", 0.96), balao(0.16, 1.4), -12, nome="as bochechas")
