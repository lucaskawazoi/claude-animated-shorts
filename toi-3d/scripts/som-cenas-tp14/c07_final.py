# Cena 7 (294,1–335,5 s): a final. Estádio vivo por baixo, a batida das ações maior e com palmas; tudo corta seco quando ele se vira.
ESTADIO = "550774dd39"; VIVA = "545f8f5e9f"
def palmada(t, db=-10, n=7):
    """a arquibancada bate palma junta, na batida"""
    for k in range(n): poe(t + 0.022 * _RT.random(), estalo(0.05, 700 + 260 * _RT.random(), 4200, 0.011), db - 3 * _RT.random(), pan=1.4 * _RT.random() - 0.7, nome="palma da arquibancada")
def multidao(a, b, db0, db1=None, lo=140, hi=5200, ent=0.1, sai=0.1):
    """o estádio do acervo, com volume que anda de db0 a db1 em degraus de 1 s"""
    db1 = db0 if db1 is None else db1; n = max(1, round(b - a)); p = (b - a) / n
    for k in range(n): cama(ESTADIO, a + k * p - (0.12 if k else 0), a + (k + 1) * p, db0 + (db1 - db0) * k / max(1, n - 1), lo=lo, hi=hi, de=(1.3 * k) % 3, ent=ent if k == 0 else 0.12, sai=sai if k == n - 1 else 0.12)
def gol(t, db=-4, d=2.4):
    """rede, e a arquibancada explode"""
    B(t + 0.12, VIVA, db, corta=d, some=0.8); palmada(t + 0.2, db - 4, 10)
multidao(P("7.1a"), P("7.4a"), -23, -21, ent=0.05)
poe(P("7.1a", 0.2), clique(), -13, nome="o Teo liga o microfone"); poe(P("7.1a", 0.32), apito(1500, 2100, 0.3), -22, nome="microfonia")
# os cinco gigantes descem: cada pé, um tom mais grave
for k, s in enumerate((0.24, 0.72, 1.10, 1.46, 1.92)): poe(P("7.1b", s - 0.2), mola(340 - 40 * k, 0.24, 0.3), -15, nome="a mola do ônibus"); poe(P("7.1b", s), tum(84 - 9 * k, 0.45, 0.13, 0.5), -5 + 0.7 * k, nome="um gigante pisa", heroi=k == 4)
poe(P("7.2a", 1.42), toc(300, 0.12, 1.2), -13, nome="senta no fim do banco")
poe(P("7.2b", 0.62), talher(2600, 0.4), -6, nome="a medalha gruda nele", heroi=True); poe(P("7.2b", 0.95), borracha(260, 420, 0.38), -14, nome="o prefeito puxa"); poe(P("7.2b", 1.34), clique(), -9, nome="a medalha solta"); poe(P("7.2b", 1.36), talher(3000, 0.3), -13, nome="a medalha solta")
poe(P("7.3a", 0.42), toc(1100, 0.07), -10, nome="a lâmpada do placar"); poe(P("7.3a", 0.44), estalo(0.04, 1500, 7000, 0.006), -12, nome="a lâmpada do placar"); poe(P("7.3a", 0.7), panela(420, 0.3), -13, nome="soquinho no placar")
for k in range(3): poe(P("7.3b", 0.53 + 0.24 * k), toc(900, 0.05), -12, nome="toque no pulso: a hora")
poe(P("7.3b", 0.2), 0.6 * respira(1.2), -15, nome="o Caio sem fôlego")
# ele faz uma coisa que nunca fez: o estádio vai baixando
multidao(P("7.4a"), P("7.6a"), -24, -31); poe(P("7.4a", 0.55), xilo(NOTA(2), 0.7), -16, nome="o Caio olha"); poe(P("7.4b", 0.35), xilo(NOTA(4), 0.5), -16, nome="eu?"); poe(P("7.4b", 0.8), xilo(NOTA(7), 0.6), -16, nome="você")
poe(P("7.5a", 1.34), esfrega(0.14, 8, (500, 2600)), -13, nome="a mão fecha"); poe(P("7.5b", 0.12), vento(0.4, 300, 1500), -13, nome="a mão sobe", heroi=True); poe(P("7.5b", 0.5), tum(62, 0.7, 0.2, 0.1), -9, nome="a mão no alto")
for k in range(3): poe(P("7.5c", 0.08 + 0.3 * k), passo(0.75), -11, nome="o Caio sai do campo")
# a gangorra
multidao(P("7.6a"), P("7.8a"), -23, -21); poe(P("7.6b", 0.30), tum(66, 0.4, 0.12, 0.5), -3, nome="o Caio senta", heroi=True); poe(P("7.6b", 0.35), mola(260, 0.6, 0.6), -9, nome="o banco vira gangorra"); poe(P("7.6b", 0.36), apito(420, 1150, 0.32), -11, nome="ele voa"); poe(P("7.6b", 0.68), apito(1150, 460, 0.26), -12, nome="ele voa"); poe(P("7.6b", 0.95), tum(120, 0.22, 0.05), -7, nome="ele pousa"); poe(P("7.6b", 0.45), esfrega(0.45, 14, (500, 2400)), -14, pan=-0.4, nome="o Bento escorrega")
for k in range(5): poe(P("7.7a", 0.1 + 0.13 * k), trombone([(0, 0.1, 210 - 14 * k, 180 - 14 * k)], 0.12), -14, pan=0.3 * (-1) ** k, nome="os gigantes riem")
poe(P("7.7b", 0.3), esfrega(0.22, 10, (900, 4200)), -13, nome="o goleiro ajeita a luva"); poe(P("7.7b", 0.62), estalo(0.05, 400, 2600, 0.014), -10, nome="soquinho na luva")
# um toquinho; e a rede e o alambrado furados. Silêncio
multidao(P("7.8a"), P("7.8b", 0.24), -25, sai=0.03); poe(P("7.8a", 0.42), toc(980, 0.09, 0.5), -9, nome="um toquinho na bola"); poe(P("7.8a", 0.5), vento(0.5, 500, 5200, 0.95), -8, nome="a bola vira um risco")
poe(P("7.8b", 0.19), esfrega(0.16, 26, (1500, 8000)), -3, nome="a rede fura", heroi=True); poe(P("7.8b", 0.19), estalo(0.08, 500, 6000, 0.018), -3, nome="a rede fura"); poe(P("7.8b", 0.24), panela(900, 0.6), -5, nome="o alambrado fura", heroi=True); poe(P("7.8b", 0.62), 0.5 * talher(3400, 0.5), -20, nome="um arame balança")
B(P("7.9", 0.05), VIVA, -13, corta=1.9, some=0.6); poe(P("7.9", 0.5), 0.6 * toc(500, 0.06), -18, nome="o juiz mede o furo"); poe(P("7.9", 1.1), passo(1.0), -11, nome="o juiz se inclina"); poe(P("7.9", 1.35), xilo(NOTA(0), 0.4), -15, nome="rede velha")
# a batida das ações entra com o segundo gol e não para
bate(P("7.9", 1.6), P("7.13a"), 0.25, -15, 7.0)
for k in range(int((P("7.13a") - P("7.10a")) / 0.5)): palmada(P("7.10a", 0.25 + 0.5 * k), -15 + 0.25 * k)
multidao(P("7.10a"), P("7.13a"), -22, -13)
poe(P("7.10a"), esfrega(0.52, 15, (400, 3000)), -8, nome="o goleiro arrastado"); poe(P("7.10a", 0.5), esfrega(0.14, 24, (1500, 7500)), -7, nome="rede"); gol(P("7.10a", 0.45), -11, 1.6)
poe(P("7.10b", 0.42), borracha(240, 420, 0.14), -13, nome="ele puxa o goleiro"); poe(P("7.10b", 0.54), apito(300, 900, 0.44), -10, nome="o gigante voa"); poe(P("7.10b", 1.04), tum(60, 0.5, 0.14, 0.5), -3, nome="o gigante cai em pé", heroi=True)
poe(P("7.11a", 0.1), vento(0.3, 400, 1800), -13, nome="a parede abre"); poe(P("7.11a", 0.36), clique(), -13, nome="a presilha solta"); tec(P("7.11a", 0.6), -8, 1.35)
poe(P("7.11b", 0.98), vento(0.12, 900, 4800, 0.9), -9, pan=0.4, nome="a bola fora do quadro"); poe(P("7.11b", 1.02), esfrega(0.14, 24, (1500, 7500)), -6, pan=0.4, nome="a rede do terceiro"); gol(P("7.11b", 1.0), -8, 3.4)
poe(P("7.12a", 0.44), toc(1100, 0.07), -8, nome="a lâmpada do placar"); poe(P("7.12a", 0.46), xilo(NOTA(12), 0.6), -11, nome="três a três"); poe(P("7.12b", 0.5), esfrega(0.2, 9, (400, 2400)), -15, nome="a mãe aperta o casaco")
poe(P("7.12c", 0.1), vento(1.75, 200, 2600, 0.95), -7, nome="a onda sobe"); poe(P("7.12c", 0.1), ohh(1.9, 170, 330, 300, 12), -6, nome="duas mil pessoas de pé"); poe(P("7.12c", 0.2), rufo(1.8, 1.0), -12, nome="a onda sobe")
# ele olha para trás: corta tudo, menos a rede
poe(P("7.13a", 0.45), vento(0.4, 260, 1100), -17, nome="ele se vira"); poe(P("7.13b", 0.5), esfrega(0.3, 5, (1400, 5200)), -24, nome="só a rede balança")
poe(P("7.13c", 0.82), tum(74, 0.35, 0.1, 0.1), -10, nome="a mão no peito", heroi=True); poe(P("7.13c", 0.95), acorde([(0, NOTA(4)), (0.12, NOTA(7)), (0.24, NOTA(12))], 1.1), -13, nome="é para você")
poe(P("7.14", 0.46), vento(0.3, 300, 1300, 0.3), -12, nome="puf: a nuvem"); poe(P("7.14", 0.5), balao(0.14, 1.6), -20, nome="puf: a nuvem"); poe(P("7.14", 1.0), apito(900, 1500, 0.13, vib=0.05), -16, nome="o bebê ri"); poe(P("7.14", 1.16), apito(1000, 1700, 0.14, vib=0.05), -16, nome="o bebê ri")
B(P("7.14", 0.95), "975bbbea2b", -20, tom=0.7)
