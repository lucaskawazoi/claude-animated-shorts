# Cena 10 (448,9–505 s): o parafuso. Noite, grilos, piano e violoncelo bem baixos. Ele não faz som nenhum: o clec sumiu. Tudo que se ouve é dos outros.
PIANO = "70e0334384"
def grilos(a, b, db=-27, pan=0.4):
    """noite de verão, por código"""
    t = a
    while t < b - 0.2:
        for k in range(3): poe(t + 0.055 * k, faixa(np.sin(2 * np.pi * (4300 + 90 * k) * T(0.04)) * np.hanning(int(0.04 * SR)), 2500, 8000), db + 1.5 * _RT.random(), pan=pan, nome="grilos")
        t += 0.62 + 0.25 * _RT.random(); pan = -pan
def rangido(t, d, db, f0=210, f1=170, pan=0.0): poe(t, faixa(borracha(f0, f1, d), 90, 1600), db, pan=pan, nome="cabo range longe")
grilos(P("10.1a"), P("10.3"), -28); trilha(PIANO, P("10.1a", 0.1), P("10.6", 0.1), 2.0, M + 5, 0.8, 0.5)
poe(P("10.1a", 0.7), toc(1500, 0.06, 0.2), -20, nome="pinga do uniforme"); poe(P("10.1a", 1.0), esfrega(0.3, 5, (300, 1800)), -18, nome="ela apoia o pé dele")
# da outra vez: um dia e uma noite
for k in range(7): poe(P("10.1b", 0.3 + 0.16 * k), passo(0.9), -17, pan=-0.6 + 0.18 * k, nome="a praça corre")
poe(P("10.1b", 0.85), 0.5 * asas(0.3), -17, nome="o pombo pousa"); poe(P("10.1b", 1.0), vento(1.7, 300, 1500), -20, nome="o dia passa"); poe(P("10.1b", 1.4), esfrega(0.12, 6, (400, 2200)), -20, nome="ela cochila"); poe(P("10.1b", 2.2), esfrega(0.12, 6, (400, 2200)), -20, nome="ela cochila"); poe(P("10.1b", 2.5), 0.6 * asas(0.35), -17, nome="o pombo voa")
poe(P("10.1c", 0.62), sininho(NOTA(12), 0.7), -13, nome="o olho acende"); poe(P("10.1c", 1.03), toc(300, 0.1, 1.2), -13, nome="o pé no chão"); poe(P("10.1c", 1.17), estalo(0.05, 300, 2200, 0.016), -14, nome="aperto de mão"); poe(P("10.1c", 1.35), xilo(NOTA(7), 0.5), -16, nome="ela ri chorando")
poe(P("10.1d", 1.15), clique(), -11, nome="a pecinha encaixa"); plim(P("10.1d", 1.35), -14)
# vinte homens
B(P("10.2a", 0.1), "746a520987", -10, corta=1.6, some=0.3); poe(P("10.2a", 0.05), esfrega(1.4, 9, (250, 2200)), -11, nome="pés patinando na lama")
for k, s in enumerate((0.30, 0.34, 0.42, 0.50, 0.56, 0.62, 0.75)): poe(P("10.2b", s + 0.17), tum(110 + 12 * k, 0.16, 0.05, 0.6), -11, pan=0.6 * (-1) ** k, nome="cai na lama"); poe(P("10.2b", s + 0.17), estalo(0.06, 250, 1800, 0.02), -14, pan=0.6 * (-1) ** k, nome="cai na lama")
poe(P("10.2b", 1.02 + 0.17), tum(72, 0.4, 0.12, 0.6), -6, nome="o Caio na lama", heroi=True)
# lá dentro
poe(P("10.3", 0.0), tum(44, 1.4, 0.5, 0.1), -14, nome="lá dentro"); cama("550774dd39", P("10.3"), P("10.5a"), -37, lo=40, hi=320, ent=0.3, sai=0.2)
poe(P("10.3", 0.89), estalo(0.05, 1800, 7000, 0.008), -11, nome="o lampião"); poe(P("10.3", 0.97), estalo(0.04, 1800, 7000, 0.006), -14, nome="o lampião pisca"); poe(P("10.3", 0.95), sininho(NOTA(0), 1.2), -18, nome="o lampião")
gaveta = lambda t, d=0.32, db=-11, pan=0.0: (poe(t, esfrega(d, 7, (250, 2600)), db, pan=pan, nome="gaveta"), poe(t + d, toc(220, 0.14, 1.4), db + 1, pan=pan, nome="gaveta"))
gaveta(P("10.4a", 0.08)); poe(P("10.4a", 1.05), mola(180, 0.5, 0.2), -14, nome="o fio esticado"); gaveta(P("10.4b", 0.02), 0.2); poe(P("10.4b", 0.86), toc(200, 0.16, 1.5), -9, nome="gaveta fecha"); gaveta(P("10.4b", 0.96), 0.2, -10, 0.3)
poe(P("10.4c", 0.1), catraca(14, 1.5, 1300), -18, nome="o motor, longe"); poe(P("10.4c", 1.2), copo(1046.5, 1.2), -19, nome="a gaveta acesa que ele não vê")
# a Duda cochicha
grilos(P("10.5a"), P("10.9", 0.8), -26); poe(P("10.6", 0.1), toc(1500, 0.05, 0.2), -20, nome="nada")
trilha(PIANO, P("10.7a", 0.1), P("10.9", 0.86), 34.0, M + 4, 0.6, 0.25)
poe(P("10.7a", 0.65), esfrega(0.14, 10, (1800, 8000)), -12, nome="o papel sai"); poe(P("10.7b", 0.72), esfrega(0.1, 9, (1500, 7000)), -13, nome="o papel na palma")
for k, s in enumerate((1.76, 1.92, 2.08, 2.24)): poe(P("10.7b", s), toc(620 + 60 * k, 0.05, 0.6), -11, heroi=k == 3, nome="um dedo fecha"); poe(P("10.7b", s), xilo(NOTA((0, 4, 7, 12)[k]), 0.7), -17, nome="um dedo fecha")
poe(P("10.8c", 0.6), esfrega(0.3, 5, (300, 2000)), -18, nome="ela senta do lado")
for k in range(4): poe(P("10.9", 0.06 + 0.2 * k), toc(1900, 0.03, 0.2), -17, pan=0.3, nome="agulhas de tricô")
# silêncio: só o cabo do guindaste, longe
poe(P("10.10a", 1.47), 0.5 * asas(0.25), -14, nome="o pombo pousa nele"); poe(P("10.10a", 1.72), toc(900, 0.04, 0.4), -17, nome="o pombo pousa nele")
rangido(P("10.10b", 0.05), 1.3, -14, 200, 150, 0.6); cama("f8ac6844f2", P("10.10b"), P("10.11a", 0.4), -30, lo=40, hi=420, ent=0.3, sai=0.4)
grilos(P("10.11a"), P("10.14b"), -28); poe(P("10.11b", 0.42), catraca(3, 0.24, 1700), -14, nome="um quarto de volta, no ar"); poe(P("10.13", 0.2), tum(50, 1.0, 0.35, 0.1), -12, nome="para sempre")
# a chave encosta
poe(P("10.14a", 0.6), esfrega(0.14, 6, (500, 3000)), -17, nome="ela ergue a chave"); poe(P("10.14b", 0.20), talher(1500, 0.6), -4, nome="metal no metal", heroi=True); poe(P("10.14b", 0.20), tum(180, 0.2, 0.05), -10, nome="metal no metal")
for k in range(20): poe(P("10.14b", 0.45 + 0.1 * k + 0.02 * _RT.random()), talher(1700 + 260 * _RT.random(), 0.09), -19 + 3 * _RT.random(), nome="a chave treme na mão dela")
poe(P("10.15", 0.2), 0.4 * respira(1.4), -19, nome="ela respira")
poe(P("10.16", 0.50), talher(1900, 0.5), -9, nome="ela tira a chave"); poe(P("10.16", 1.20), toc(260, 0.12, 1.2), -13, nome="a mão pousa nas costas dele")
trilha(PIANO, P("10.17a", 0.05), Q("11.1") + 0.3, 60.0, M + 7, 0.5, 0.8); poe(P("10.17b", 0.67), xilo(NOTA(7), 0.5), -18, nome="ela ri pelo nariz"); poe(P("10.17b", 0.7), 0.5 * sopro(0.3), -17, nome="ela ri pelo nariz"); grilos(P("10.17a"), Q("11.1"), -28)
