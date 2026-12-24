# Cena 6 · de dia. O dia tem barulho, e ele dorme em cima dele: o ronco é o metrônomo da cena. A trilha para antes de cada fala que importa; o segredo (6j) não tem som nenhum, quem ouve é a cena 14.
def _ronca(a, b, p, db, nome="ronco dele", **k):
    """ronco no compasso do desenho (`ronca(T, p)` de cena06.tsx): começa sempre em múltiplo de p"""
    n = int(np.ceil(a / p))
    while n * p + 0.5 * p < b: poe(n * p, ronco(p * 0.96), db, nome=nome, **k); n += 1
def _patio(i, j, n=5):
    """recreio ao longe: passarinho e bola"""
    d = (q(j) - q(i)) / n
    for k in range(n): poe(q(i, 0.2 + d * k), apito(2700 + 90 * (k % 3), 3300, 0.09), -27, pan=(-1) ** k * 0.6, nome="passarinho"); poe(q(i, 0.5 + d * k), tum(105, 0.14, 0.03, 0.5), -26, pan=-0.5 + 0.25 * (k % 5), nome="bola longe")
trilha("d2bae705d0", q("6a1", 0.1), W("6.2", "dormir") - 0.1, 0.0, M + 2, 0.2, 0.05); trilha("e91ac3544e", q("6b", 0.3), q("6b", 3.1), 0.0, M + 2, 0.4, 0.3); trilha("8ddcbf40ac", q("6c1", 0.1), W("6.5", "presente") - 0.2, 0.0, M + 2.5, 0.3, 0.12)
trilha("47fa77b715", q("6d1", 0.1), q("6d3", 0.5), 12.0, M + 2, 0.3, 0.04); trilha("d2bae705d0", q("6e1", 0.0), W("6.10", "nao") - 0.15, 24.0, M + 2.5, 0.1, 0.2); trilha("e91ac3544e", W("6.12", "luzinha") - 0.3, W("6.14", "e") - 0.25, 14.0, M + 2.5, 0.6, 0.4)
trilha("c27f926899", W("6.15", "chega") + 0.1, q("6g1", 0.0), 30.0, M + 1.5, 0.3, 0.2); trilha("c5f1b6e6de", q("6g1", 0.1), W("6.18", "brinca") - 0.15, 0.0, M + 2.5, 0.2, 0.15); trilha("c27f926899", q("6i1", 0.3), W("6.22", "conta") - 0.15, 0.0, M + 3, 0.5, 0.6)
# 6a · a garra entrega a mochila; o bocejo; o susto de dormir
for k in range(4): poe(q("6a1", 0.12 + 0.31 * k), passo(1.05), -16, pan=0.4 - 0.25 * k, nome="passo")
poe(q("6a1", 0.35), vento(0.28, 300, 1900, 0.7), -13, nome="a garra sai com a mochila"); poe(q("6a1", 1.39), esfrega(0.2, 9, (700, 4200)), -12, nome="pega sem olhar", heroi=True); poe(q("6a1", 1.95), nhec(1.7, 0.18), -21, nome="a garra some")
poe(q("6a2", 0.16), apito(300, 210, 1.0, vib=0.03), -17, nome="bocejo"); poe(W("6.2", "dormir") + 0.12, mola(760, 0.3), -9, nome="o olho estala", heroi=True); poe(W("6.2", "dormir") + 0.14, toc(1100, 0.06, 0.5), -15, nome="lancheira balança")
# 6b · a rua, a Lia na janela
for k in range(4): poe(q("6b", 0.05 + 0.26 * k), passo(1.0), -17, nome="passo na rua")
for k in range(5): poe(q("6b", 0.25 + 0.6 * k), apito(2600 + 120 * (k % 2), 3200, 0.09), -26, pan=0.5 - 0.25 * k, nome="passarinho")
poe(W("6.3", "quem") - 0.05, apito(620, 380, 0.4), -18, nome="ele para e se vira"); poe(W("6.3", "dela") + 0.1, tum(52, 0.4, 0.1, 0.2), -15, nome="a conta não fecha")
# 6c · ônibus, chamada, «presente»
poe(q("6c1", 0.0), motorzinho(3.9, 74), -23, nome="ônibus")
for k in range(9): poe(q("6c1", 0.1 + 0.22 * k), apito(700 + 90 * (k % 4), 980 + 110 * (k % 3), 0.12), -22, pan=-0.6 + 0.3 * (k % 5), nome="a turma pulando")
poe(q("6c1", 0.95), tum(70, 0.35, 0.1, 0.5), -10, nome="lombada", heroi=True); poe(q("6c1", 1.0), mola(240, 0.3), -14); _ronca(q("6c1"), q("6c3"), 1.5, -15)
for a in (0.35, 0.62, 0.85): poe(q("6c2", a), apito(1500, 1900, 0.09), -19, nome="dedo no vidro")
poe(q("6c2", 0.85), esfrega(0.4, 6, (1400, 5200)), -20, nome="a boca da carinha")
for k in range(7): poe(q("6c3", 0.05 + 0.075 * k), esfrega(0.09, 18, (900, 4200)), -21, pan=-0.6 + 0.2 * k, nome="mão levanta")
for k in range(3): poe(W("6.5", "ronca") - 0.1 + 1.1 * k, ronco(1.06), -6 - 3 * (k > 0), nome="ronca na chamada", heroi=k == 0)
for k in range(6): poe(W("6.5", "ronca") + 0.25 + 0.09 * k, apito(900 + 130 * (k % 3), 1300, 0.09), -20, pan=-0.6 + 0.24 * k, nome="a turma ri")
poe(W("6.5", "anota") - 0.1, esfrega(0.3, 9, (2200, 7000)), -18, nome="a caneta do Gil"); poe(W("6.5", "presente") - 0.04, toc(1250, 0.06, 0.5), -8, nome="visto na chamada", heroi=True); _ronca(W("6.5", "presente") + 0.35, q("6d1", 0.1), 1.1, -14)
# 6d · a corda: doze fazem força, um dorme
for k in range(5): poe(q("6d1", 0.1 + 0.62 * k), borracha(120, 170, 0.45), -14, nome="a corda geme"); poe(q("6d1", 0.12 + 0.62 * k), apito(420, 520, 0.2), -20, pan=-0.4, nome="ê!")
for k in range(9): poe(q("6d1", 0.05 + 0.35 * k), esfrega(0.2, 7, (400, 2600)), -21, pan=-0.6 + 0.12 * k, nome="tênis no chão")
_ronca(q("6d2", -0.2), q("6d3", 0.3), 1.5, -9, nome="ele dorme em pé"); poe(q("6d3", 0.1), asas(0.32, 40), -22, nome="borboleta"); poe(q("6d3", 0.42), xilo(NOTA(19), 0.4), -13, nome="pousa na corda", heroi=True)
poe(q("6d3", 0.58), borracha(300, 90, 0.2), -11, nome="a corda solta")
for k in range(12): poe(q("6d3", 0.78 + 0.055 * k), tum(120 - 4 * k, 0.18, 0.05, 0.6), -9 - 0.4 * k, pan=0.5 - 0.09 * k, nome="cai um", heroi=k == 0)
poe(q("6d3", 0.86), asas(0.4, 44), -24, nome="borboleta vai");
# 6e · sete convites
_patio("6e1", "6f1", 8); _du = _PL["6e1"][1] / 4
for k in range(4): poe(q("6e1", _du * k), vento(0.17, 400, 2800, 0.8), -11, pan=(0.6, -0.6, 0.2, -0.3)[k], nome="Teo aparece"); poe(q("6e1", _du * k + 0.13), xilo(NOTA((0, 4, 7, 12)[k]), 0.35), -10, nome="tchan", heroi=k == 3)
for k in range(5): poe(q("6e1", _du + 0.14 + 0.04 * k), toc(1700 + 120 * k, 0.03, 0.3), -18, nome="pipoca")
for k in range(3): poe(q("6e2", 0.36 + 0.46 * k), mola(330 + 40 * k, 0.24), -12, nome="saco de dormir pula"); poe(q("6e2", 0.36 + 0.46 * k), tum(110, 0.14, 0.04, 0.4), -13)
poe(W("6.9", "dele") + 0.1, sopro(0.3), -20); poe(W("6.10", "diz") - 0.1, apito(480, 300, 0.4), -20, nome="baixa os olhos"); poe(q("6e4", 0.15), toc(900, 0.05, 0.4), -19, nome="guarda o celular"); poe(W("6.11", "perto") - 0.3, esfrega(0.3, 6, (400, 2600)), -17, nome="chega para perto"); poe(q("6e4", 1.95), sopro(0.35), -21, nome="espia os lados")
poe(W("6.12", "luzinha") - 0.45, vento(0.14, 500, 2600, 0.7), -18); poe(W("6.12", "luzinha") - 0.2, acorde([(0, 784), (0.1, 1046), (0.2, 1318)], 1.3), -9, nome="a luazinha acende", heroi=True); poe(W("6.12", "acesa") + 0.44, vento(0.16, 500, 3000, 0.4), -13, nome="bolso"); poe(W("6.12", "acesa") + 0.7, apito(700, 740, 0.35, vib=0.03), -22, nome="os dois assobiam sem som")
# 6f · o casaco
poe(q("6f1", 0.1), esfrega(0.3, 5, (700, 4000)), -16, nome="dobra uma"); poe(q("6f1", 0.55), esfrega(0.3, 5, (700, 4000)), -16, nome="dobra duas"); poe(q("6f1", 0.98), apito(420, 520, 0.4), -24, nome="levanta a cabeça dele com dois dedos"); poe(q("6f1", 1.52), esfrega(0.25, 4, (300, 1900)), -14, nome="o casaco entra", heroi=True); poe(q("6f1", 1.9), toc(700, 0.05, 0.5), -19, nome="um tapinha"); _ronca(q("6f1"), q("6f1", 2.0), 1.5, -20)
poe(q("6f2", 0.24), mola(520, 0.3), -11, nome="acorda", heroi=True); poe(W("6.13", "embaixo") - 0.35, apito(520, 760, 0.35), -18, nome="olha para baixo"); poe(W("6.13", "embaixo") + 0.2, acorde([(0, 659), (0.14, 880)], 1.0), -15, nome="um casaco")
for k in range(3): poe(q("6f3", 0.1 + 0.27 * k), toc(980 - 60 * k, 0.05, 0.6), -16, pan=0.3 + 0.2 * k, nome="ela pisa só na junta")
poe(q("6f4", 0.35), sopro(0.5), -13, nome="cheira", heroi=True); poe(W("6.15", "estar") + 0.1, apito(420, 370, 0.16, vib=0.05), -14, pan=0.5, nome="o pombo viu"); poe(W("6.15", "estar") + 0.34, mola(640, 0.22), -13, nome="disfarça"); poe(q("6f4", 2.5), apito(560, 340, 0.4), -20)
# 6g · quatro da tarde
poe(q("6g1", 0.14), nhec(1.5, 0.25), -13, nome="porta"); poe(q("6g1", 0.42), esfrega(1.8, 4, (300, 2200)), -13, nome="a caixa arrasta")
for k in range(5): poe(q("6g1", 0.55 + 0.35 * k), passo(1.35), -16, nome="pezinho"); poe(q("6g1", 0.7 + 0.35 * k), toc(700 + 160 * (k % 3), 0.05, 0.5), -18, nome="brinquedo chacoalha")
poe(q("6g2", 0.2), tum(80, 0.4, 0.11, 0.6), -5, nome="a caixa cai", heroi=True)
for k in range(8): poe(q("6g2", 0.22 + 0.06 * k), toc(600 + 170 * (k * 5 % 7), 0.05, 0.5), -13, pan=-0.6 + 0.17 * k, nome="mundo dentro")
poe(q("6g2", 0.84), sopro(0.22), -15, nome="sopra a franja")
for a, b in ((0.55, -0.3), (1.25, 0.3)): poe(q("6g3", a), apito(480, 720, 0.2), -16, pan=b, nome="a colher vem"); poe(q("6g3", a + 0.24), vento(0.16, 500, 3200, 0.6), -12, pan=-b, nome="ela vira")
poe(W("6.17", "lombriga") - 0.1, acorde([(0, 220), (0.03, 233)], 0.7), -12, nome="examina de perto", heroi=True)
# 6h · «Brinco», e dorme
poe(q("6h1", 0.05), motorzinho(0.35, 150), -18, nome="carrinho oferecido"); poe(q("6h2", 0.35), motorzinho(0.75, 140, 0.3), -15, nome="vrum"); poe(q("6h2", 1.42), motorzinho(0.6, 120, -0.6), -17, nome="o carrinho segue sozinho"); poe(q("6h2", 1.3), apito(420, 170, 0.4), -15, nome="o olho pesa")
poe(q("6h3", 0.3), tum(75, 0.4, 0.12, 0.4), -6, nome="a cabeça chega ao tapete", heroi=True); poe(q("6h3", 0.55), toc(1050, 0.05, 0.5), -14, nome="o carrinho encosta no nariz"); poe(q("6h3", 0.62), ronco(0.95), -13)
# 6i a 6k · a montanha. O ronco dele é o vento lá de cima
_ronca(q("6i1", 0.1), W("6.22", "conta") - 0.2, 1.5, -17, nome="a serra ronca")
poe(q("6i1", 0.36), toc(1400, 0.06, 0.6), -8, nome="finca a bandeira", heroi=True); poe(q("6i1", 0.4), mola(900, 0.2), -17); poe(q("6i1", 0.7), vento(1.2, 300, 1300, 0.5), -22, nome="vento da serra")
for k in range(7): poe(q("6i1", 0.95 + 0.38 * k), toc(1500 - 110 * (k % 4), 0.04, 0.4), -18, pan=-0.4 + 0.13 * k, nome="cordada sobe")
for k in range(4): poe(q("6i2", 0.15 + 0.4 * k), esfrega(0.2, 6, (500, 2800)), -16, nome="luva no pijama")
poe(q("6j1", 0.75), mola(300, 0.28), -12, nome="senta no topo", heroi=True); poe(q("6j1", 0.95), esfrega(0.3, 6, (500, 2800)), -18, nome="se ajeita")
poe(q("6j2", 0.1), sopro(0.3), -24, nome="chega no ouvido")
# aqui a boca dela se mexe e não há som: nem trilha, nem ronco. A cena 14 devolve
poe(q("6k", 0.35), nhec(1.9, 0.2), -24, nome="dois olhos embaixo da cama"); poe(q("6k", 0.4), acorde([(0, 311), (0.1, 330)], 0.9), -17, nome="luzinhas"); poe(q("6k", 1.0), toc(1500, 0.04, 0.3), -22, nome="piscam"); poe(q("6k", 1.45), sopro(0.6), -21, nome="e fecham"); poe(q("6k", 0.8), ronco(1.2), -21, nome="ela também")
