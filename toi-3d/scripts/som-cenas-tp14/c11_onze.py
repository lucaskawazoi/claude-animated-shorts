# Cena 11 (505,25–560,5 s): onze anos antes. A ponte de noite, o rio e um ferro que aperta. A caixinha de música é dele menino: toca com a pergunta, para seca no «Não.», volta quando ela fica toda orgulhosa, e some de vez em «Ele nunca obedeceu».
CX11 = "1bc8c73c4a"
def range11(t, d, db, f0=210, f1=165, pan=0.0): poe(t, faixa(borracha(f0, f1, d), 90, 1700), db, pan=pan, nome="a chave range")
grilos(P("11.1a"), P("11.3a"), -27)
poe(P("11.1a", 0.35), toc(620, 0.05, 0.6), -17, nome="fecha a mão"); poe(P("11.1b", 0.9), esfrega(0.12, 7, (400, 2400)), -18, nome="vira para ela"); poe(P("11.2", 0.55), 0.4 * respira(0.6), -20, nome="ela respira")
# onze anos atrás: corte casado, o parafuso volta a rodar
grilos(P("11.3a"), P("11.9a"), -29); cama("f8ac6844f2", P("11.3a"), P("11.9a"), -34, lo=40, hi=600, ent=0.3, sai=0.4)
for k in range(3): poe(P("11.3a", 0.2 + 0.5 * k), catraca(5, 0.3, 1500), -10, nome="a catraca da chave", heroi=k == 0); range11(P("11.3a", 0.24 + 0.5 * k), 0.28, -17)
poe(P("11.3b", 0.2), talher(1200, 0.5), -20, nome="longe, na ponte"); poe(P("11.3b", 0.7), talher(1240, 0.5), -21, nome="longe, na ponte")
poe(P("11.3c", 0.1), ronco(0.8), -15, tom=1.35, nome="dorme em pé"); poe(P("11.3c", 0.92), estalo(0.03, 900, 5000, 0.006), -15, nome="a bolha")
# na ponta do pé
for k in range(9): poe(P("11.4a", 0.1 + 0.115 * k), passo(1.1 + 0.1 * _RT.random()), -22, pan=-0.5 + 0.1 * k, nome="na ponta do pé")
poe(P("11.4a", 1.12), faixa(borracha(300, 250, 0.3), 150, 2600), -9, nome="a tábua range", heroi=True); poe(P("11.4a", 2.07), toc(190, 0.16, 1.4), -13, nome="a caixa pousa")
for s in (0.24, 0.75): poe(P("11.4b", s), toc(240, 0.12, 1.3), -11, nome="a caixa pula", heroi=True); poe(P("11.4b", s), mola(380, 0.2, 0.3), -17, nome="a caixa pula")
poe(P("11.4c", 1.03), talher(900, 0.9), -5, nome="a chave cai", heroi=True); poe(P("11.4c", 1.03), toc(170, 0.14, 1.4), -10, nome="a chave cai"); poe(P("11.4c", 1.2), 0.6 * sopro(0.25), -14, nome="ela acorda")
# a caixa abre: a caixinha de música
trilha(CX11, P("11.5a", 0.2), P("11.8", 0.0), 0.0, M + 8, 0.25, 0.02)
poe(P("11.5a", 0.22), esfrega(0.5, 7, (250, 2600)), -11, nome="a tampa corre"); plim(P("11.5b", 0.38), -11)
poe(P("11.6", 0.05), talher(1000, 0.6), -11, nome="a chave chega"); range11(P("11.6", 0.9), 0.3, -19)
poe(P("11.7", 1.05), 0.8 * sopro(0.4), -12, nome="enche o peito")
# «Não.» : tudo para
poe(P("11.8", 0.10), estalo(0.05, 300, 2400, 0.016), -9, nome="cruza os braços", heroi=True); poe(P("11.8", 0.14), esfrega(0.2, 8, (900, 6000)), -17, nome="a palha voa")
rinariz(P("11.9a", 0.44), -7); poe(P("11.9a", 0.98), respira(0.4), -16, nome="ela ri")
for k, s in enumerate((0.12, 0.3, 0.46, 0.7)): poe(P("11.9b", s), 0.8 * asas(0.3), -13, pan=(-0.5, 0.4, -0.2, 0.6)[k], nome="os patos"); poe(P("11.9b", s + 0.04), faixa(borracha(430 + 40 * k, 330, 0.16), 350, 2600), -11, pan=(-0.5, 0.4, -0.2, 0.6)[k], nome="quá")
# de manhã, a porta da avó
for k in range(4): passaro(P("11.10a", 0.15 + 0.9 * k), -21, 0.5 * (-1) ** k, 2)
for k in range(3): poe(P("11.10a", 0.06 + 0.17 * k), toc(1900, 0.03, 0.2), -17, pan=0.3, nome="agulhas de tricô")
poe(P("11.10b", 0.62), esfrega(0.1, 6, (400, 2400)), -16, nome="vira a cara"); poe(P("11.11a", 0.5), toc(1300, 0.04, 0.3), -18, nome="faz que sim"); poe(P("11.11a", 0.9), toc(1300, 0.04, 0.3), -19, nome="faz que sim")
trilha(CX11, Q("11.11", "toda"), Q("11.12") + 0.2, 13.0, M + 7, 0.15, 0.5); poe(P("11.11b", 0.85), esfrega(0.16, 5, (200, 1600)), -15, nome="a cabeça encosta")
# de volta ao campo: o manual
grilos(P("11.12a"), P("11.17a"), -28); poe(P("11.12a", 0.3), esfrega(0.16, 10, (1600, 8000)), -12, nome="o manual abre"); poe(P("11.12a", 0.65), sopro(0.4), -13, nome="sopra a poeira"); poe(P("11.12b", 0.6), 0.5 * sopro(0.25), -17, nome="espirro preso")
for k in range(4): poe(P("11.13a", 0.2 + 0.2 * k), esfrega(0.07, 9, (1500, 7000)), -18, nome="o dedo na linha")
poe(P("11.13b", 0.59), esfrega(0.16, 11, (1800, 7000)), -13, nome="risca"); poe(P("11.13b", 1.17), toc(330, 0.08, 1.0), -12, nome="um saco de açúcar"); poe(P("11.13b", 1.45), toc(300, 0.08, 1.0), -11, nome="dois sacos de açúcar")
poe(P("11.13c", 0.5), esfrega(0.3, 9, (1500, 7500)), -14, nome="vira o manual para todos"); susto_geral(P("11.13c", 1.0), -17)
poe(P("11.14", 0.9), toc(500, 0.05, 0.6), -18, nome="o Caio e o braço"); poe(P("11.15", 0.75), copo(1568, 0.4), -20, nome="a campainha da bicicleta"); poe(P("11.16", 1.5), toc(1500, 0.05, 0.2), -21, nome="nada")
# «Ele.» daqui em diante, nada além da noite
for s in (0.6, 0.95): poe(P("11.17a", s), toc(170, 0.1, 1.0), -14, nome="a mão no peito dele")
grilos(P("11.17a"), P("11.19"), -32); poe(P("11.17c", 0.7), tum(50, 1.2, 0.4, 0.1), -13, nome="ele nunca obedeceu")
poe(P("11.18b", 0.4), vento(1.6, 250, 1200), -27, nome="a cidade respira")
