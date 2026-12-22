# Efeitos e trilha da cena 7 (218,68–257,11). Instantes = corte do plano + o MESMO nome de cena07*.tsx.
# O gigante pesa: todo passo dele é `pesado`, e a rua responde. Tema dele: 2f07adb31a (volta na cena 13).

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def pesado(f=1.0): return 1.0 * tum(40 * f, 0.75, 0.2, 0.35) + np.pad(0.35 * faixa(ruido(0.3), 90, 900) * np.exp(-T(0.3) / 0.07), (0, int(0.75 * SR) - int(0.3 * SR)))
def junta(*ys):
    """soma sons de tamanhos diferentes"""
    n = max(len(y) for y in ys); return sum(np.pad(y, (0, n - len(y))) for y in ys)
def pingos(d, n, f=(1500, 3600), sem=5):
    """chuva de coisinhas duras (cereal, areia, confete)"""
    g = np.random.default_rng(sem); y = np.zeros(int((d + 0.1) * SR)); 
    for k in range(n): a = int(g.uniform(0, d) * SR); c = toc(g.uniform(*f), 0.05, 0.4) * g.uniform(0.3, 1); m = min(len(c), len(y) - a); y[a : a + m] += c[:m]
    return y


DIA = "840c2f44ac"  # rua de manhã: passarinho, longe
# ---------------- 7.1 lançamento de foguete
B(218.68, "27c0154c31", -25, corta=1.8, some=0.1); p = em(218.68); p(0.0, bib("677d519cb0"), -16, corta=0.34, some=0.06, nome="a porta")
for k, a in enumerate((0.06, 0.2, 0.33, 1.06, 1.32, 1.58)): p(a, passo(1.3), -21 + (k > 2) * 3, nome="pé ante pé")
for k in range(4): p(0.45 + 0.35 * k, toc(2600 - 200 * (k % 2), 0.04, 0.5), -19, nome="tique do relógio"); 
p(0.38, xilo(NOTA(12), 0.3), -16, nome="olha o céu"); p(1.36, xilo(NOTA(19), 0.3), -15, nome="decidiu")
B(220.44, DIA, -29, corta=8.4, some=0.4); p = em(220.44); p(0.14, toc(520, 0.12, 1.1), -10, nome="cone"); p(0.02, toc(1250, 0.2, 0.3), -14, nome="a panela na cabeça")
p = em(220.86); [p(a, toc(560 + 60 * k, 0.1, 1.0), -12 - k, pan=-0.3 + 0.3 * k, nome="cone") for k, a in enumerate((0.03, 0.15, 0.27))]
p = em(221.24); p(0.0, bib("b6394e3a85"), -13, corta=0.62, de=0.9, some=0.12, pan=0.4, nome="freio do caminhão"); p(0.3, apito(1500, 900, 0.16), -17, pan=0.4, nome="iiih"); p(0.44, bib("e597d12a19"), -17, corta=0.22, pan=0.4, nome="buzina")
p = em(221.9); p(0.26, junta(toc(700, 0.12), 0.5 * sininho(1760, 0.5)), -9, nome="o relógio no chão"); p(0.56, xilo(NOTA(16), 0.3), -13, nome="pronto"); p(0.66, xilo(NOTA(21), 0.4), -13, nome="joinha")
# ---------------- 7.2 cresce
p = em(222.99); p(0.1, borracha(70, 460, 1.05), -7, nome="elástico"); p(0.1, bib("7fc0f6f460"), -15, corta=1.3, some=0.3, nome="o chão treme"); p(0.62, pesado(1.3), -8, nome="os cones pulam"); [p(0.66 + 0.09 * k, toc(500 + 70 * k, 0.09), -15, nome="cone cai") for k in range(3)]
em(224.0)(0.0, bib("69a3a1de0f"), -13, corta=1.5, some=0.5, nome="…que vira órgão")
p = em(224.31); p(0.0, vento(1.1, 260, 2200), -17, nome="o vento lá de cima"); p(0.62, xilo(NOTA(12), 0.3), -14, nome="abre um olho"); p(0.8, sininho(1568, 0.8), -14, nome="a nuvem é um chapéu")
# ---------------- 7.3 e 7.4 a fita métrica
p = em(225.42); p(0.3, toc(480, 0.1, 1.1), -14, nome="banquinho"); p(0.52, catraca(16, 0.56, 2900), -14, nome="fita métrica"); p(1.12, clique(), -11, nome="trava")
p = em(226.9); p(0.08, toc(1900, 0.05, 0.5), -14, nome="o gancho da fita"); p(0.3, xilo(NOTA(7), 0.2), -17, nome="só o tênis"); p(0.8, vento(0.6, 300, 3800, 0.7), -13, nome="olha para cima"); p(1.05, apito(420, 1500, 0.4), -19, nome="lá em cima")
p = em(228.58); p(0.1, esfrega(0.4, 9, (2600, 7600)), -16, nome="anota"); p(0.66, vento(1.3, 240, 3400, 0.6), -14, nome="a câmera sobe"); p(0.9, asas(0.5), -19, pan=0.3, nome="pombo"); p(1.8, xilo(NOTA(19), 0.4), -13, nome="sorriso"); p(1.9, xilo(NOTA(24), 0.5), -14, nome="sorriso")
# ---------------- 7.5 a sola
p = em(231.09); p(0.12, borracha(60, 130, 0.5), -12, nome="levanta o pé"); p(0.24, bib("f8a3e98b8c"), -14, corta=0.62, some=0.15, nome="guindaste"); p(0.3, pesado(1.2), -12, pan=0.4, nome="apoia no prédio")
p = em(231.95); p(0.04, borracha(420, 180, 0.24), -13, nome="chiclete"); p(0.3, balao(0.12), -9, nome="o cone descola"); [p(a, sininho(2637, 0.4), -14, pan=0.3, nome="campainha da bicicleta") for a in (0.42, 0.54)]; p(0.36, xilo(NOTA(-3), 0.3), -15, nome="que cheiro")
p = em(232.67); p(0.0, toc(620, 0.08), -16, nome="degrau"); p(0.5, esfrega(0.3, 4, (260, 2400)), -12, nome="tinta grossa")
p = em(233.47); p(0.1, apito(520, 700, 0.5, vib=0.12), -14, nome="cócega"); [p(0.12 + 0.07 * k, xilo(NOTA(12 + (k * 5) % 9), 0.1), -17, nome="cócega") for k in range(7)]
p = em(234.09); p(0.1, esfrega(0.5, 5, (260, 2400)), -14, nome="tinta grossa"); p(0.3, xilo(NOTA(7), 0.2), -17, nome="não se mexe!")
p = em(234.9); p(0.2, esfrega(0.7, 2, (240, 2200)), -12, nome="a flecha sobe"); p(0.94, esfrega(0.14, 4, (240, 2400)), -12, nome="ponta"); p(1.06, toc(900, 0.06), -17, nome="pingo")
em(236.04)(0.04, esfrega(0.2, 4, (240, 2400)), -13, nome="ponta")
p = em(236.5); p(0.1, junta(estalo(0.12, 300, 3600, 0.03), 0.8 * tum(120, 0.2, 0.05)), -6, nome="plaf, a mão"); p(0.24, balao(0.1), -14, nome="descola a mão"); p(0.36, xilo(NOTA(16), 0.3), -14, nome="assinado")
# ---------------- 7.6 a 7.8 café da manhã
p = em(237.13); p(0.0, bib("4e4b95fce8"), -21, corta=1.0, some=0.2, nome="a mangueira"); [p(a, pesado(1.0 + 0.1 * k), -7 - 1.5 * k, pan=-0.3 + 0.3 * k, nome="passo do gigante") for k, a in enumerate((0.12, 0.62))]; p(0.5, toc(300, 0.09), -17, nome="o cachorro senta"); p(0.72, apito(880, 620, 0.16), -17, pan=0.3, nome="cachorro")
p = em(238.15); p(0.1, apito(900, 700, 0.12), -14, nome="senta!"); p(0.24, borracha(180, 60, 0.26), -14, nome="desce"); p(0.52, junta(pesado(0.8), 0.5 * bib("7fc0f6f460")[: int(0.9 * SR)]), -2, nome="SENTA"); [p(0.6 + 0.05 * k, toc(420 + 90 * (k % 4), 0.08), -15, pan=-0.6 + 0.2 * k, nome="as casas pulam") for k in range(7)]; p(0.86, xilo(NOTA(12), 0.3), -14, nome="todo contente")
p = em(239.16); p(0.0, bib("e74013313d"), -15, corta=0.8, some=0.2, nome="leite na banheira"); p(0.76, bib("265ed3043f"), -13, corta=0.4, nome="o pato"); p(1.0, sopro(0.14), -18, nome="prova a temperatura"); p(1.2, xilo(NOTA(14), 0.3), -15, nome="está bom")
p = em(240.89); p(0.24, junta(pesado(1.6), 0.6 * toc(900, 0.12)), -10, nome="pega a banheira"); p(0.4, vento(0.3, 300, 2400, 0.7), -15, nome="sobe")
p = em(241.5); p(0.04, bib("95ef254644"), -13, tom=0.62, corta=0.5, nome="gole do tamanho de um ralo"); p(0.34, bib("916db6e5a5"), -11, tom=0.6, nome="engole"); p(0.5, sopro(0.26), -14, nome="aaah")
# ---------------- 7.9 cereal
p = em(242.17); p(0.02, toc(260, 0.14, 1.2), -13, nome="abre a tampa"); p(0.26, pingos(0.6, 34), -12, nome="cereal na caixa-d'água"); p(0.72, vento(0.3, 300, 3000, 0.8), -13, nome="desce pelo cano")
p = em(243.12); p(0.16, apito(2100, 1700, 0.08), -15, nome="torneira"); p(0.24, pingos(0.8, 46, (1200, 3200), 9), -12, nome="chuva de cereal"); p(0.4, bib("13e104b3c4"), -8, corta=0.4, nome="crec"); p(0.56, balao(0.1), -15, nome="tira do olho"); p(0.78, bib("13e104b3c4"), -10, corta=0.4, tom=1.15, nome="come")
# ---------------- 7.10 babador, barba, rodo
p = em(244.14); [p(0.1 + 0.24 * k, toc(560 - 30 * (k % 2), 0.09, 0.9), -14, nome="degrau") for k in range(6)]; p(0.0, vento(1.4, 200, 1400), -21, nome="altura"); [p(a, asas(0.4), -19, pan=0.3, nome="pombo") for a in (0.2, 0.92)]; p(1.3, apito(300, 520, 0.2), -20, nome="plataforma")
p = em(245.65); p(0.1, bib("2584d99476"), -17, corta=0.9, some=0.2, nome="o lençol no vento"); p(0.24, clique(), -9, pan=-0.3, nome="pregador"); p(0.56, clique(), -9, pan=0.3, nome="pregador"); p(0.8, xilo(NOTA(9), 0.2), -16, nome="babador")
p = em(246.84); p(0.16, borracha(620, 1250, 0.5), -12, nome="o rodo range na bochecha"); p(0.5, bib("265ed3043f"), -14, corta=0.4, tom=1.2, nome="lá vai o pato"); p(0.78, xilo(NOTA(4), 0.3), -15, nome="que vergonha")
# ---------------- 7.11 aviãozinho
p = em(247.97); p(0.1, bib("884453c4c1"), -13, tom=0.8, corta=1.0, some=0.2, pan=0.5, nome="vrrrum da turbina"); p(0.62, motorzinho(0.34, 120), -14, nome="vrrrum de boca"); p(0.9, clique(), -15, nome="abre a boca")
p = em(249.02); [p(0.34 + 0.03 * k, balao(0.08, 0.8 + 0.12 * k), -14, pan=-0.6 + 0.3 * k, nome="todo mundo abre a boca") for k in range(5)]
# ---------------- 7.12 e 7.13 bom dia
p = em(249.75); B(249.75, DIA, -20, corta=0.6, some=0.05); p(0.14, bib("13e104b3c4"), -18, corta=0.3, nome="mastiga"); p(0.62, vento(0.5, 900, 140, 0.4), -13, nome="a sombra"); p(0.7, xilo(NOTA(-5), 0.4), -16, nome="o passarinho calou")
p = em(250.75); p(0.0, vento(0.6, 1800, 160, 0.4), -11, nome="desce"); p(0.44, pesado(0.9), -9, nome="o queixo no chão"); p(0.92, xilo(NOTA(12), 0.3), -15, nome="pisca"); p(1.3, sininho(1568, 0.6), -17, nome="sorriso")
p = em(252.17); p(0.08, bib("7fc0f6f460"), -14, corta=1.0, some=0.3, nome="trovão educado"); p(0.1, vento(0.95, 260, 3800, 0.4), -10, nome="o bafo"); [p(0.2 + 0.09 * k, toc(700 + 160 * (k % 3), 0.05), -18, nome="o poste treme") for k in range(8)]; p(1.02, junta(xilo(NOTA(-2), 0.4), 0.7 * xilo(NOTA(4), 0.4)), -13, nome="o canino")
# ---------------- 7.14 o boné
p = em(253.59); p(0.2, borracha(150, 420, 1.3), -15, nome="olha mais para cima"); p(1.5, borracha(420, 700, 0.2), -13, nome="mais"); 
p = em(255.32); p(0.0, balao(0.1), -10, nome="ploc, o boné"); p(0.2, sopro(0.2), -16, nome="cai"); p(0.46, toc(340, 0.1), -15, nome="no chão"); p(0.62, junta(tum(95, 0.3, 0.07), 0.6 * balao(0.14)), -6, nome="senta em cima"); p(0.98, borracha(260, 480, 0.2), -14, nome="as unhas puxam"); p(1.3, junta(balao(0.1), 0.6 * clique()[: int(0.1 * SR)]), -8, nome="ao contrário"); p(1.52, xilo(NOTA(16), 0.3), -13, nome="ri"); p(1.62, xilo(NOTA(19), 0.4), -14, nome="ri")
trilha("2f07adb31a", 220.5, 222.96, 0.0, M + 1, 0.15, 0.1)
trilha("2f07adb31a", 225.4, 249.7, 14.0, M + 1.5, 0.3, 0.12)
trilha("2f07adb31a", 253.6, 257.0, 44.0, M + 1, 0.3, 0.4)
