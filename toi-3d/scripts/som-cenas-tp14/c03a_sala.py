# Cena 3a (70–98,6 s): a sala de aula. A pergunta que trava, os passarinhos que pousam nos dois, «Quatro!», e a janela do outro lado.
P31 = Q("3.1") - 0.14; T31 = Q("3.1", "crescer") + 0.5; PAR = Q("3.2", "para"); P35 = Q("3.5") - 0.62; SOLTA = Q("3.7") - 0.1
cama(CANT, P31, Q("3.10") - 0.14, -31, lo=140, hi=4200, ent=0.1, sai=0.1); trilha(PIZZ, P31, T31, 30.0, M + 6, 0.15, 0.1)
for k in range(6): poe(P31 + 0.1 + 0.13 * k, esfrega(0.1, 12, (2600, 8200)), -21, nome="o lápis no caderno")
poe(P31 + 0.86, talher(2900, 0.12), -12, pan=0.15, nome="a Duda tira o clipe"); poe(Q("3.1", "O", 1) - 0.14, tum(150, 0.12), -17, nome="o professor se vira")
CR = Q("3.1", "crescer") + 0.02; poe(CR, borracha(210, 420, 0.4), -14, nome="crescer"); poe(CR + 0.1, sininho(NOTA(7), 0.6), -17, nome="crescer")
# a máquina para: o tique-taque dele desacelera e fica o silêncio
for k, d in enumerate((0.0, 0.16, 0.36, 0.62, 0.98)): poe(T31 + 0.12 + d, toc(1500 - 90 * k, 0.05, 0.4), -13 - k, nome="para")
poe(PAR + 0.02, catraca(5, 0.35, 1100), -15, nome="para"); poe(PAR + 0.3, tum(95, 0.3), -9, heroi=True, nome="para")
PA = Q("3.2", "lapis") - 0.06; poe(PA + 0.25, asas(0.7, 34), -15, pan=-0.3, nome="o passarinho vem"); poe(PA + 1.02, toc(1700, 0.04, 0.3), -14, nome="pousa no lápis"); passaro(PA + 1.25, -13, 0.1, 3)
for k in range(4): poe(Q("3.3") + 0.15 + 0.5 * k, toc(1900 if k % 2 else 1550, 0.03, 0.3), -23, pan=-0.6, nome="o relógio da parede")
poe(Q("3.3", "voce") + 0.05, borracha(170, 130, 0.5), -17, nome="todo mundo olha para outro lado"); assobia(Q("3.3", "trava") + 0.15, [(0, 4, 0.14), (0.17, 7, 0.12), (0.32, 5, 0.2)], -18, -0.5)
# o Teo salva: a cadeira, a mão no ar
S34 = Q("3.4") - 0.1; poe(S34, esfrega(0.16, 7, (300, 2200)), -11, pan=0.25, nome="a cadeira do Teo"); poe(S34 + 0.12, apito(420, 980, 0.18), -13, pan=0.25, nome="levanta a mão"); trilha(PIZZ, S34 + 0.3, P35 - 0.05, 44.0, M + 6, 0.1, 0.1); poe(Q("3.4", "pergunta") + 0.55, apito(760, 420, 0.4, vib=0.02), -17, pan=0.3, nome="e agora?")
# o professor também não sabe, e um passarinho pousa nele também
poe(P35, asas(0.35, 36), -16, pan=0.3, nome="outro passarinho"); poe(P35 + 0.3, toc(1500, 0.05, 0.4), -13, nome="pousa no professor"); poe(P35 + 0.42, sininho(NOTA(4), 0.4), -19, nome="pousa no professor")
trilha(TANGO, Q("3.5", "ele"), Q("3.6") - 0.1, 44.0, M + 7, 0.1, 0.15); poe(Q("3.5", "todo"), trombone([(0.15 * k, 0.12, 240 + 14 * k, 226 + 14 * k) for k in range(5)], 0.9), -14, nome="todo contente"); passaro(Q("3.5", "contente") + 0.35, -18, 0.3, 2)
# a Duda cochicha; lá dentro liga
poe(Q("3.6") - 0.16, vento(0.2, 900, 2600), -19, pan=-0.2, nome="a Duda chega perto"); TR = Q("3.7") - 0.42; poe(TR - 0.55, toc(900, 0.05, 0.4), -17, nome="falha"); poe(TR - 0.23, toc(960, 0.05, 0.4), -16, nome="falha"); poe(TR, clique(), -12, nome="liga"); poe(TR + 0.05, catraca(16, 0.42, 1900), -11, nome="as engrenagens correm")
poe(SOLTA, sininho(NOTA(12), 0.9), -7, heroi=True, nome="Quatro!"); poe(SOLTA, tum(130, 0.25), -5, nome="Quatro!"); poe(SOLTA + 0.05, asas(0.8, 40, 0.5), -15, pan=0.2, nome="o passarinho foge"); poe(SOLTA + 0.05, vento(0.5, 700, 3400, 0.3), -14, nome="os papéis voam")
QD = Q("3.7", "voce") + 0.12; poe(QD + 0.28, tum(120, 0.2), -7, nome="cai de bumbum"); poe(QD + 0.3, toc(420, 0.12, 1.2), -9, nome="a cadeira")
poe(QD + 0.3, palmas(1.5, 1500, 0.4), -17, nome="a sala aplaude"); B(QD + 0.25, "545f8f5e9f", -22, corta=1.6, some=0.6)
# por causa da janela
trilha("c5f1b6e6de", Q("3.8") + 0.3, Q("3.10") - 0.3, 12.0, M + 6, 0.4, 0.3)
poe(Q("3.8", "sempre"), xilo(NOTA(9), 0.5), -18, pan=-0.2, nome="ela troca a pergunta"); poe(Q("3.8", "senta") + 0.05, esfrega(0.2, 6, (300, 1800)), -15, pan=-0.3, nome="ela senta"); poe(Q("3.8", "janela") + 0.3, toc(900, 0.05, 0.5), -19, nome="morde o lápis")
poe(Q("3.9") - 0.1, vento(0.5, 260, 1300), -17, pan=0.4, nome="a sala inteira"); poe(Q("3.9", "outro") + 0.05, sininho(NOTA(16), 0.7), -17, pan=0.8, nome="a janela, lá longe"); passaro(Q("3.9", "lado") + 0.2, -19, 0.9, 2)
