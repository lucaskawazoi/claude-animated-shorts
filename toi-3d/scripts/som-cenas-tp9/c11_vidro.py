# CENA 11 (713,6 a 767,2): a companhia do ar. Celesta miúda até a pergunta; a pergunta de verdade num piano só; do vidro em diante, NADA; e o som mais importante do filme: o primeiro riso dele, preso, preso, e aberto.
leito("8d26a0409a", em(11, 2, -0.1), pal(11, 6, "pergunta") - 0.1, 0.0, -21.5, 0.2, 0.25); leito("8d26a0409a", pal(11, 8, "quer"), fim(11, 11, 0.15), 27.5, -22, 0.6, 0.7)
def ploc(t, db=-14): poe(t, tum(210, 0.1, 0.03, 0.5) + 0.3 * estalo(0.1, 400, 2000, 0.02), db, nome="ploc de glacê")
# 11a–b a porta, e quinze cabeças
poe(em(11, 1, -0.2), vento(0.7, 160, 1400, 0.5), -14, nome="a folha de vidro gira"); poe(em(11, 1, 0.05), sininho(1760, 0.7), -18, nome="o vidro tine"); poe(pal(11, 1, "porta") + 0.15, passo(1.05), -14, nome="um tênis no granilite"); ploc(fim(11, 1, 0.08), -10)
for i in range(7): poe(fim(11, 1, 0.22) + 0.07 * i, toc(1200 - 60 * i, 0.04, 0.4), -18, pan=-0.6 + 0.2 * i, nome="uma cabeça vira")
poe(em(11, 2, 0.1), esfrega(0.7, 9, (2200, 7000)), -17, nome="a caneta corre"); poe(pal(11, 2, "vê") - 0.05, toc(1500, 0.05, 0.4), -14, nome="e para")
# 11f–i as mesmas defesas da cena 1
poe(pal(11, 4, "morde") + 0.2, borracha(300, 420, 0.22), -15, nome="morde a manga"); poe(pal(11, 4, "teto") + 0.02, apito(500, 900, 0.35), -17, nome="olha para o teto"); poe(pal(11, 4, "dentista") + 0.38, mola(900, 0.4, 0.3), -14, nome="arrepio do dentista")
for i in range(4): poe(fim(11, 4, 0.18) + 0.11 * i, estalo(0.04, 500, 2600, 0.008), -17, nome="ombro sacode")
pes(em(11, 6, -0.12), pal(11, 6, "perto"), 0.36, -14, 0.0, True); ploc(pal(11, 6, "perto") + 0.36, -13); poe(pal(11, 6, "cara") + 0.3, tum(200, 0.12, 0.03, 0.4), -16, nome="a mão no creme")
# «Qual é a graça?»: nada. 11r–s não pode abrir a boca; o cobrador encheu junto
poe(pal(11, 10, "boca") + 0.3, borracha(240, 420, 0.32), -13, nome="a bochecha dela"); poe(fim(11, 10, 0.02), borracha(190, 300, 0.26), -14, pan=0.4, nome="a do cobrador, junto"); glup(fim(11, 10, 0.34), -11, 0.4)
for w in ("mostra", "porta"): poe(pal(11, 11, w) + 0.1, apito(620, 780, 0.12), -18, nome="com o queixo")
pano(pal(11, 12, "vira") - 0.1, 0.45, -15)
# 11w–z o vidro. Só um toque por andar do bolo, e o noivo
for i, w in enumerate(("bolo", "casamento", "cabeça")): poe(pal(11, 15, w) + 0.02, xilo(NOTA((0, 4, 7)[i]), 0.5), -15 + i, nome="um andar do bolo")
poe(pal(11, 16, "noivo") + 0.12, sininho(NOTA(24), 1.0), -15, nome="o noivo de açúcar"); poe(fim(11, 16, 0.12), toc(1900, 0.05, 0.4), -20, nome="ele balança")
# depois de «a mesma cara que você»: um segundo e meio de nada
# 11aa–ab um canto da boca sobe; ele puxa; sobe outra vez. E ninguém segura
F11 = em(11, 19); preso = lambda q, tom, f: abafa(ele(q, tom), f)
poe(pal(11, 18, "coisa") + 0.05, borracha(330, 390, 0.18), -17, nome="um canto da boca"); poe(pal(11, 18, "na") + 0.02, apito(400, 300, 0.14), -18, nome="puxa de volta"); poe(pal(11, 18, "boca") + 0.02, borracha(330, 460, 0.26), -15, nome="sobe de novo")
for q, d_, db, f in ((2, -0.74, -15, 500), (0, -0.52, -12, 520), (1, -0.27, -9.5, 640)): poe(F11 + d_, preso(q, 0.8, f), db, nome="preso", heroi=True)
for i in range(7): poe(F11 - 0.5 + 0.09 * i + 0.01 * i * i, toc(1000 + 70 * (i % 3), 0.04, 0.5), -21 + 0.5 * i, pan=0.25 * (-1) ** i, nome="o bolo treme")
A11 = fim(11, 19, 0.02); poe(A11, estalo(0.06, 300, 3000, 0.012), -11, nome="abre", heroi=True); poe(A11 + 0.01, ele(1, 0.74), -2.5, nome="O PRIMEIRO RISO DELE", heroi=True)
