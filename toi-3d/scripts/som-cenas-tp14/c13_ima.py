# Cena 13 (613,4–645,8 s): no ímã. Vento alto, corrente que range, uma porta de geladeira. Nada de música até o abraço; o motor dele não toca nunca mais daqui para a frente.
def alto13(a, b, db=-25): poe(a, borda(faixa(ruido(b - a), 180, 1500) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.21 * T(b - a))), 0.15, 0.15), db, nome="vento no alto"); poe(a, borda(np.sin(2 * np.pi * 100 * T(b - a)) + 0.5 * np.sin(2 * np.pi * 200 * T(b - a)), 0.15, 0.15), db - 9, nome="o ímã zumbe")
def range13(t, d=0.7, db=-15, f0=230, f1=180, pan=0.0): poe(t, faixa(borracha(f0, f1, d), 90, 1900), db, pan=pan, nome="corrente range")
def porta13(t, db=-14, pan=0.4): poe(t, faixa(borracha(520, 610, 0.32), 250, 3200), db - 3, pan=pan, nome="porta de geladeira"); poe(t + 0.5, toc(180, 0.16, 1.4), db, pan=pan, nome="porta de geladeira")
def rinariz(t, db=-8):
    """a risada dela: escapa pelo nariz e sacode; a mesma na 11 e na 13"""
    poe(t, faixa(ruido(0.17) * np.hanning(int(0.17 * SR)), 900, 6500), db, nome="ri pelo nariz", heroi=True)
    for k, (d13, f13) in enumerate(((0.22, 1.0), (0.4, 0.94), (0.58, 0.9), (0.78, 0.84))): poe(t + d13, 0.8 * faixa(ruido(0.11) * np.hanning(int(0.11 * SR)), 700 * f13, 4200 * f13), db - 2 - 1.5 * k, nome="ri pelo nariz")
alto13(P("13.1a"), P("13.8")); alto13(P("13.10"), P("13.15b")); alto13(P("13.15b"), P("13.19a"), -27)
for t13, p13 in ((P("13.1a", 0.1), -0.3), (P("13.1b", 0.9), 0.4), (P("13.3b", 0.7), -0.4), (P("13.5", 0.2), 0.3), (P("13.7b", 1.6), -0.3), (P("13.11", 0.8), 0.4)): range13(t13, db=-19, pan=p13)
# «Acorda!» e nada
poe(P("13.1a", 0.55), sopro(0.3), -16, nome="o grito sopra o topete"); porta13(P("13.1b", 1.05), -15, 0.5); poe(P("13.3a", 0.12), estalo(0.05, 700, 5200, 0.014), -8, nome="ela bate a mão"); poe(P("13.3a", 0.46), estalo(0.05, 700, 5200, 0.014), -10, nome="ela bate a mão")
for k in range(16): poe(P("13.3b", 0.05 + 0.085 * k), passo(0.95 + 0.2 * _RT.random()), -20 + 3 * _RT.random(), pan=-0.5 + _RT.random(), nome="a cidade corre")
poe(P("13.4", 0.05), ronco(0.75), -13, tom=1.9, nome="o pombo ronca", heroi=True)
# ela para. A risada
poe(P("13.5", 0.95), xilo(NOTA(0), 0.6), -20, nome="ela olha para ele"); rinariz(P("13.6", 0.36)); poe(P("13.6", 0.36) + 0.95, 0.5 * respira(0.5), -20, nome="ela respira")
poe(P("13.7b", 0.16), esfrega(0.14, 7, (400, 2600)), -15, nome="vira a cara"); poe(P("13.7b", 1.78), toc(1500, 0.04, 0.3), -16, nome="o olho volta"); poe(P("13.7b", 2.3), toc(1300, 0.04, 0.3), -17, nome="o olho foge")
# lá dentro
poe(P("13.8", 0.0), tum(44, 1.6, 0.6, 0.1), -14, nome="lá dentro"); poe(P("13.8", 0.42), toc(260, 0.12, 1.3), -13, nome="sobe na gaveta"); poe(P("13.8", 0.55), talher(900, 0.3), -24, nome="o lampião balança"); poe(Q("13.8", "acha"), copo(1046.5, 1.3), -15, nome="a gaveta acesa")
poe(P("13.9", 0.02), esfrega(0.3, 7, (250, 2600)), -12, nome="a última gaveta"); poe(P("13.9", 0.34), toc(220, 0.14, 1.4), -11, nome="a última gaveta"); poe(P("13.9", 0.42), mola(420, 0.3, 0.3), -13, nome="o menino da caixa"); poe(P("13.9", 0.45), acorde([(NOTA(0), 1), (NOTA(4), 0.8), (NOTA(7), 0.7)], 1.6), -18, nome="sem fio nenhum"); poe(Q("13.9", "nenhum"), estalo(0.04, 300, 2200, 0.014), -14, nome="cruza os braços")
# não abre esse olho
for k in range(7): poe(P("13.10", 0.32 + 0.095 * k), toc(2300 + 160 * (k % 2), 0.02, 0.2), -21, nome="a pálpebra treme")
poe(P("13.10", 1.05), toc(900, 0.05, 0.5), -15, nome="fecha")
poe(Q("13.12", "abre") + 0.12, sininho(NOTA(12), 0.8), -9, nome="um olho acende", heroi=True); poe(Q("13.12", "abre") + 0.1, toc(1500, 0.04, 0.4), -12, nome="um olho acende")
poe(Q("13.14", "abre") + 0.12, sininho(NOTA(16), 0.9), -8, nome="o outro acende", heroi=True); poe(Q("13.14", "abre") + 0.1, toc(1700, 0.04, 0.4), -12, nome="o outro acende"); poe(Q("13.14", "abre") + 0.44, faixa(np.sin(varre(np.linspace(520, 380, int(0.26 * SR)))) * np.hanning(int(0.26 * SR)), 200, 2200), -15, nome="o pombo")
# o silêncio mais longo do filme: só o vento e uma porta
porta13(P("13.15b", 0.55), -20, -0.4)
# todo mundo olhando
for k in range(11): poe(P("13.16", 0.02 + 0.045 * k), passo(0.95 + 0.25 * _RT.random()), -15 - 0.5 * k, pan=-0.6 + 1.2 * _RT.random(), nome="a cidade para")
poe(P("13.16", 0.5), esfrega(0.25, 5, (300, 2600)), -13, nome="a cidade para"); susto_geral(P("13.16", 0.72), -15)
# os braços: rangem que nem navio
SO13 = Q("13.17", "descola") + 0.24
poe(P("13.17", 0.45), faixa(borracha(150, 72, SO13 - P("13.17", 0.45)), 50, 1500), -6, nome="range que nem navio", heroi=True); clang(SO13, -9, 0.62); poe(SO13 + 0.02, mola(150, 0.7, 0.3), -14, nome="a porta volta")
poe(P("13.18", 0.02), faixa(borracha(170, 96, 0.38), 50, 1700), -7, nome="range que nem navio"); clang(P("13.18", 0.4), -8, 0.74)
# e você abraça a sua mãe
trilha("313846f581", P("13.19a", 0.05), Q("14.1") + 0.25, 0.0, M + 7, 0.3, 0.2)
poe(P("13.19a", 0.24), esfrega(0.22, 5, (200, 1900)), -10, nome="abraço"); poe(P("13.19a", 0.26), tum(120, 0.2, 0.06), -10, nome="abraço"); poe(P("13.19b", 0.0), talher(1500, 0.8), -7, nome="ela solta a chave", heroi=True); poe(P("13.19b", 0.12), esfrega(0.2, 5, (200, 1700)), -12, nome="as mãos dela"); poe(P("13.19b", 0.38), apito(900, 300, 0.45, vib=0.02), -14, nome="caem")
