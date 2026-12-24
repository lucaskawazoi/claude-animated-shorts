# Cena 7 · a luta grande, «sem um barulho». O trilho é a piada: a trilha corre, o AR zune antes de cada golpe, e na pancada não sai o estrondo que devia: sai um «toc» de brinquedo (`_golpe`).
# Som grave de verdade só existe onde eles erram de propósito. O nhec (7h) corta tudo a zero.
def _golpe(t, ar=0.4, som=None, db=-9, nome="golpe mudo", grave=900):
    """ar que cresce por `ar` segundos e morre 0,03 s antes da pancada; na pancada, só o `som` pequenino"""
    poe(t - 0.03, vento(ar, 140, grave, 0.96), -7, pico_em=ar * 0.96, nome="o ar do golpe"); poe(t, toc(1500, 0.05, 0.5) if som is None else som, db, nome=nome, heroi=True)
trilha("7079b8db22", q("7a", 0.1), W("7.1", "muda") - 0.2, 0.0, M + 2, 0.3, 0.04); trilha("8d26a0409a", q("7b1", 0.1), W("7.3", "puxar") - 0.05, 0.0, M + 2, 0.3, 0.05); trilha("d2bae705d0", q("7c", 0.0), W("7.4", "janela") - 0.1, 12.0, M + 1.5, 0.2, 0.25)
trilha("47fa77b715", q("7d1", 0.0), W("7.5", "com", 2) - 0.12, 0.0, M + 3, 0.1, 0.06); trilha("47fa77b715", q("7d3", 1.05), W("7.6", "vale") - 0.12, 8.0, M + 3, 0.1, 0.05); trilha("47fa77b715", W("7.6", "tudo") + 0.2, q("7e6", 0.0), 24.0, M + 4.5, 0.05, 0.08)
trilha("47fa77b715", q("7e7", 0.0), q("7e8", 0.0), 40.0, M + 4.5, 0.03, 0.04); trilha("47fa77b715", q("7e9", 0.1), q("7e11", 0.72), 46.0, M + 4.5, 0.03, 0.03); trilha("47fa77b715", q("7f", 0.05), q("7h", 0.0), 60.0, M + 4, 0.05, 0.012)
trilha("d2bae705d0", q("7j1", 0.1), W("7.12", "costas") - 0.1, 0.0, M + 2.5, 0.3, 0.15); trilha("8d26a0409a", W("7.13", "tem"), q("7m1", 0.0), 6.0, M + 1.5, 0.5, 0.5); trilha("c27f926899", q("7m1", 0.1), q("7m4", 0.5), 44.0, M + 2, 0.5, 0.5)
noite(q("7a"), q("7e1"), -33, 0.3); noite(q("7h"), q("7j1"), -31, 0.02); noite(q("7m1"), q("7m4", 1.3), -34, 0.3)
# 7a · não passa na porta
for k in range(5):
    if q("7a", 0.18 + 0.62 * k) < W("7.1", "muda") - 0.2: poe(q("7a", 0.18 + 0.62 * k), borracha(90, 150 + 12 * k, 0.32), -10, nome="ele empurra, a porta segura"); poe(q("7a", 0.22 + 0.62 * k), nhec(0.55 + 0.04 * k, 0.28), -17, nome="batente")
poe(W("7.1", "muda") - 0.12, estalo(0.12, 300, 4200, 0.02) + apito(300, 1100, 0.12), -4, nome="ROLHA", heroi=True); poe(W("7.1", "muda") + 0.08, mola(190, 0.7), -9, nome="ele balança no quintal"); poe(W("7.1", "rua") + 0.15, toc(900, 0.06), -15, nome="chinelo no elástico")
# 7b · aos pedaços
for k in range(3): poe(q("7b1", 0.62 + 0.84 * k), rola(0.4), -14, nome="empurra por baixo"); poe(q("7b1", 0.8 + 0.84 * k), nhec(0.9, 0.22), -19, nome="a cama levanta um dedo")
poe(q("7b1", 0.1), acorde([(0, 311), (0.1, 330)], 0.6), -16, nome="olhos espremidos")
for w, n, f in (("orelha", 1, 620), ("braco", 1, 380), ("orelha", 2, 760)): poe(W("7.2", w, n) - 0.02, estalo(0.1, 500, 4200, 0.008) + 0.8 * toc(f, 0.1), -6, nome="plop", heroi=n == 1); poe(W("7.2", w, n) + 0.03, mola(f, 0.45), -11)
for k in range(5): poe(W("7.2", "braco") + 0.42 + 0.157 * k, tum(120, 0.1, 0.03, 0.5), -17, nome="a mão apalpa o chão")
for k in range(3): poe(q("7b3", 0.15 + 0.7 * k), borracha(150, 260 + 30 * k, 0.6), -11, nome="puxa")
poe(W("7.3", "puxar") + 0.02, estalo(0.12, 300, 4000, 0.02), -5, nome="sai inteiro", heroi=True); poe(W("7.3", "puxar") + 0.18, tum(62, 0.5, 0.14, 0.5), -8); poe(W("7.3", "puxar") + 0.24, mola(210, 0.6), -11, nome="gelatina")
# 7c · o giz
poe(q("7c", 0.05), esfrega(W("7.4", "longe") - q("7c", 0.05), 5, (2600, 8500)), -15, nome="giz no asfalto")
for k in range(6): poe(q("7c", 0.08 + 0.3 * k), passo(1.2), -21, nome="ele acompanha")
poe(W("7.4", "longe") + 0.08, toc(1300, 0.07), -12, nome="ponto final"); poe(W("7.4", "janela") + 0.08, vento(0.12, 500, 3000, 0.8), -14); poe(W("7.4", "janela") + 0.12, toc(480, 0.1), -9, nome="tapa no pé que passou", heroi=True); poe(W("7.4", "janela") + 0.2, guincho(0.16, 1500, 2000), -19)
# 7d · a geladeira
poe(q("7d1", 0.0), esfrega(0.75, 4, (160, 1400)), -9, nome="geladeira arrasta")
for k in range(6): poe(q("7d1", 0.08 + 0.11 * k), sininho(1900 + 230 * (k % 3), 0.14), -20, nome="vidro lá dentro")
poe(W("7.5", "metros") + 0.12, toc(240, 0.16, 1.3), -8, nome="para"); poe(W("7.5", "arma") - 0.05, rosna(0.5, 60, 72), -14, nome="ele arma")
_golpe(q("7d2", 0.3), 0.34, toc(330, 0.16, 1.4) + 0.4 * sininho(1300, 0.16), -5, "amassa sem estrondo"); poe(q("7d2", 0.34), nhec(1.3, 0.25), -13, nome="a porta abre"); poe(q("7d2", 0.45), esfrega(0.35, 5, (200, 1700)), -14, nome="ela escorrega")
poe(q("7d3", 0.0), mola(150, 0.9, 0.7), -8, nome="o pudim treme", heroi=True); poe(q("7d3", 0.45), mola(130, 0.5, 0.5), -13); poe(q("7d3", 0.87), sopro(0.2), -16, nome="parou. os dois soltam o ar"); poe(q("7d3", 1.2), clique(), -9, nome="fecha com cuidado"); poe(q("7d3", 1.3), vento(0.3, 200, 1800, 0.9), -10, nome="e volta a briga")
# 7e1 · vinte metros
poe(q("7e1", 0.05), rola(1.3), -13, nome="as orelhas sobem atrás da laje"); poe(q("7e1", 0.3), apito(180, 420, 1.0), -21, nome="e continuam subindo"); poe(q("7e1", 1.02), toc(520, 0.08), -17, nome="guarda o chinelo"); poe(q("7e1", _PL["7e1"][1] - 0.42), estalo(0.08, 900, 6000, 0.012) + 0.6 * sininho(1450, 0.08), -7, nome="arranca a antena", heroi=True)
# os doze golpes
_golpe(q("7e2", 0.42), 0.4, sininho(2349, 0.35), -6, "a antena apara: tlim"); poe(q("7e2", 0.45), esfrega(0.4, 9, (500, 3200)), -15, nome="os pés cavam a laje")
for k in range(10): poe(q("7e3", 0.05 + 0.13 * k), tum(150 + 9 * k, 0.09, 0.025, 0.3), -14, pan=-0.3 + 0.06 * k, nome="corre no braço")
poe(q("7e3", 0.1), apito(380, 760, 1.2), -22, nome="ele acompanha até ficar vesgo"); poe(q("7e4", 0.22), catraca(7, 0.45, 1700), -9, nome="a pálpebra é persiana", heroi=True); poe(q("7e4", 0.7), toc(420, 0.09), -12, nome="fechou")
_golpe(q("7e5", 0.24), 0.22, toc(230, 0.2, 1.5), -8, "o cotovelo acha a caixa-d'água"); poe(q("7e5", 0.3), vento(0.42, 200, 1500, 0.8), -11, nome="ela cai"); poe(q("7e5", 0.72), toc(980, 0.07), -8, nome="na ponta da garra", heroi=True); poe(q("7e5", 0.76), borda(faixa(ruido(0.6), 250, 2200) * np.abs(np.sin(T(0.6) * 11)), 0.05, 0.2), -17, nome="água balança")
# 6: a pausa de cavalheiros. A trilha saiu
poe(q("7e6", 0.34), tum(90, 0.25, 0.08), -10, nome="segura aí"); poe(q("7e6", 0.4), catraca(9, 0.55, 640), -14, nome="os joelhos"); poe(q("7e6", 0.4), apito(520, 560, 0.6, vib=0.05), -19, nome="equilíbrio"); poe(q("7e6", 1.0), vento(0.4, 200, 1300, 0.6), -14, nome="devolve"); poe(q("7e6", 1.45), toc(260, 0.14, 1.4), -13, nome="no lugar"); poe(q("7e6", 1.65), toc(1700, 0.05, 0.4), -5, nome="UMA gota", heroi=True)
poe(q("7e7", 0.12), nhec(0.5, 0.2), -18, nome="arranca o poste"); _golpe(q("7e7", 0.42), 0.3, estalo(0.06, 500, 3800, 0.01), -8, "agarra a ponta"); poe(q("7e7", 0.5), borracha(110, 210, 0.42), -9, nome="o poste verga"); poe(q("7e7", 0.98), mola(260, 0.5, 0.7), -6, nome="LANÇA", heroi=True); poe(q("7e7", 1.0), apito(300, 1500, 0.28), -14)
poe(q("7e8", 0.0), vento(1.08, 500, 1500, 0.5), -21, nome="a lua: só o ar"); poe(q("7e8", 0.15), acorde([(0, 1046), (0.22, 1318), (0.44, 1568)], 0.9), -16, nome="silhueta")
_golpe(q("7e9", 0.1), 0.12, tum(95, 0.22, 0.05, 0.3), -8, "a palma apara: pof"); poe(q("7e9", 0.62), vento(0.32, 300, 2600, 0.6), -9, nome="lençol"); poe(q("7e9", 0.9), sopro(0.3), -8, nome="fantasma", heroi=True); poe(q("7e9", 1.05), apito(500, 420, 0.3, vib=0.08), -17)
for k in range(5): poe(q("7e9", 0.66 + 0.05 * k), toc(1500 + 90 * k, 0.04), -17, nome="pregador")
poe(q("7e10", 0.0), apito(1500, 420, 0.55), -11, nome="a antena cai"); poe(q("7e10", 0.05), esfrega(0.5, 8, (400, 2600)), -15, nome="ele escorrega de barriga"); poe(q("7e10", 0.56), estalo(0.04, 700, 4000, 0.006), -10, nome="pegaram, os dois", heroi=True); poe(q("7e10", 1.05), sopro(0.28), -13, nome="nada. soltam o ar")
for k in range(6): poe(q("7e11", 0.02 + 0.12 * k), passo(1.2), -13, nome="corre")
poe(q("7e11", 0.72), borracha(300, 420, 0.14), -9, nome="pelo colarinho", heroi=True); poe(q("7e11", 0.95), apito(420, 300, 0.25), -17, nome="ah, não"); poe(q("7e11", 1.0), vento(0.35, 160, 1200, 0.9), -10, nome="gira o braço")
# 7f · por cima de três telhados: ele passa em cima de quem dorme
poe(q("7f", 0.0), vento(0.7, 300, 3200, 0.2), -8, nome="arremesso", heroi=True); poe(q("7f", 0.4), vento(2.2, 260, 1500, 0.4), -16, nome="voa"); poe(q("7f", 0.55), ronco(0.8), -17, nome="o velho e o gato"); poe(q("7f", _PL["7f"][1] * 0.6), esfrega(0.14, 10, (900, 4000)), -14, nome="raspa na rede"); poe(q("7f", _PL["7f"][1] * 0.62 + 0.1), nhec(1.4, 0.3), -17, nome="a rede balança"); poe(q("7f", 2.35), sopro(0.3), -20, nome="ninguém acordou")
# 7g · os varais: cada corda é uma nota, subindo
for k in range(9): poe(q("7g1", 0.255 * k + 0.02), xilo(NOTA((0, 2, 4, 7, 9, 12, 14, 16, 19)[k]) * 0.75, 0.35), -11, pan=0.3 - 0.07 * k, nome="corda de varal"); poe(q("7g1", 0.255 * k + 0.02), mola(300 + 25 * k, 0.16), -17)
poe(q("7g1", 0.765), vento(0.22, 400, 3400, 0.6), -9, nome="o lençol vira capa", heroi=True)
for k in range(11): poe(q("7g1", 0.12 + 0.255 * k), sininho(1700 + 210 * (k % 3), 0.12), -21, nome="geladeira nas costas")
for k in range(4): poe(q("7g2", 0.1 + 0.25 * k), xilo(NOTA((12, 14, 16, 19)[k]) * 0.75, 0.35), -12, nome="corda de varal")
poe(q("7g2", 1.15), borracha(130, 420, 0.57), -7, nome="o último varal estica", heroi=True); poe(q("7g2", 1.98), mola(330, 0.4, 0.7), -6, nome="solta"); poe(q("7g2", 2.0), vento(0.66, 300, 3600, 0.9), -7, nome="pula"); poe(q("7g2", 2.1), rosna(0.55, 60, 84), -15, nome="a mão vem")
# 7h · nhec. Nada mais: nem trilha, nem vento, nem grilo por um segundo
NH(q("7h", 0.02), -1, 1.0); poe(q("7h", 0.4), acorde([(0, 1318), (0.08, 1480)], 0.4), -21, nome="dois brilhinhos na janela")
poe(q("7h2", 0.55), toc(1900, 0.03, 0.3), -21, nome="o olho dele"); poe(q("7h2", 1.35), toc(1700, 0.03, 0.3), -21, nome="o olho do outro"); poe(q("7h2", 2.2), toc(1500, 0.05, 0.4), -15, nome="gota de suor")
# 7i · o guarda-noturno
for k in range(6): poe(q("7i1", -0.35 + 0.42 * k), passo(0.8), -14 + 0.5 * k, pan=-0.5 + 0.12 * k, nome="sapato de guarda")
for k, f in enumerate((784, 880, 988, 784)): poe(q("7i1", 0.0 + 0.27 * k), apito(f, f * 1.02, 0.2), -19, pan=-0.4, nome="assobia")
poe(W("7.10", "olha") - 0.1, clique(), -11, nome="lanterna para cima", heroi=True); poe(W("7.10", "bonita") - 0.15, acorde([(0, 659), (0.12, 784)], 0.7), -14, nome="gostou"); poe(W("7.10", "bonita") + 0.72, passo(0.8), -17); poe(q("7i3", 0.1), catraca(5, 0.35, 900), -17, nome="a garra não aguenta mais")
# 7j a 7l · de manhã
for k in range(5): poe(q("7j1", 0.2 + 0.75 * k), apito(2700 + 100 * (k % 2), 3300, 0.09), -25, pan=(-1) ** k * 0.5, nome="passarinho")
poe(q("7j1", 0.62), toc(190, 0.2, 1.4), -9, nome="o poste encaixa", heroi=True); poe(q("7j1", 0.7), catraca(12, 1.2, 1500), -15, nome="atarraxa"); poe(q("7j2", 0.42), toc(280, 0.12, 1.2), -11, nome="a caixa no lugar"); poe(q("7j2", 0.86), apito(600, 420, 0.25), -13, nome="quase")
for k in range(4): poe(q("7k", 0.2 + 0.8 * k), apito(420, 370, 0.14, vib=0.05), -20, pan=-0.4, nome="pombo")
poe(W("7.12", "costas") + 0.1, toc(700, 0.07), -14, nome="o pombo vira a cabeça"); poe(W("7.12", "desde") + 0.15, clique(), -10, nome="foto", heroi=True)
poe(q("7l", 0.2), apito(260, 620, 3.2), -23, nome="os risquinhos sobem o prédio")
for k in range(16): poe(q("7l", 0.25 + 0.2 * k), esfrega(0.06, 16, (2600, 8500)), -21, pan=-0.2, nome="lápis")
poe(W("7.13", "ninguem") - 0.1, esfrega(0.4, 8, (1500, 5200)), -14, nome="o pintor coça a cabeça"); poe(W("7.13", "explicar") + 0.35, apito(420, 300, 0.3), -17, nome="desiste")
# 7m · quatro noites, a pálpebra: a mesma nota, cada vez mais baixa
for i in range(4): poe(q(f"7m{i + 1}", 0.02), toc(1500 - 260 * i, 0.09, 1 + 0.3 * i), -10, nome="mais uma noite", heroi=i == 3); poe(q(f"7m{i + 1}", 0.12), apito(520 - 80 * i, 470 - 95 * i, 0.5), -20, nome="o olho pesa")
poe(q("7m4", 0.55), borracha(240, 130, 0.35), -13, nome="a pálpebra cai"); poe(q("7m4", 1.25), mola(720, 0.18), -11, nome="e volta")
