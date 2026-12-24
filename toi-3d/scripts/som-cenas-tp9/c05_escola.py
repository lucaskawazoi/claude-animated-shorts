# CENA 5 (244,1 a 364,1): fagote para o homem educado, silêncio para as três moedas que faltam, rabeca brigando com banjo para a perseguição mais lenta do mundo, e violão para a volta de braço dado. As duas olhadas da Lia (05d e 05Q3) são silêncio.
def rodinha(a, b, p=0.62, db=-19, pan=0.0):
    """o carrinho do cobrador: roda que chora"""
    for i in range(int((b - a) / p)): poe(a + p * i, apito(1350, 1650, 0.12, 0.8), db, pan=pan, nome="a rodinha chora"); poe(a + p * i + 0.2, toc(230, 0.1, 0.9), db + 1, pan=pan, nome="e bate")
leito("5878e9c750", em(5, 3, -0.3), fim(5, 5, 0.1), 0.0, -21.5, 0.25, 0.12)
# 05a–c cai de um jeito novo
c = pal(5, 1, "cai"); poe(c - 0.55, esfrega(0.6, 9, (700, 3800)), -15, nome="desliza no novelo"); poe(c + 0.25, toc(300, 0.18, 1.3), -11, nome="a canela no sofá"); poe(c + 0.3, vento(0.6, 260, 2600, 0.5), -13, nome="passa por cima, de estrela"); poe(pal(5, 1, "novo") + 0.22, tum(80, 0.4, 0.1, 0.35), -7, nome="de ponta-cabeça na almofada", heroi=True)
r = pal(5, 1, "ri") - 0.1; sobT(r, ri4(fim(5, 1, 0.34) - r, 0), -5, 7, pan=0.2, nome="a Lia ri", heroi=True)
for i in range(3): moe(r + 0.15 + 0.17 * i, -13, 0.2, 1 + 0.06 * i)
# 05d A OLHADA: nada. 05e–g o homem educado
poe(em(5, 3, -0.05), toc(480, 0.12), -14, nome="bate na porta"); poe(em(5, 3, 0.13), toc(480, 0.12), -14, nome="bate na porta")
for i in range(3): poe(pal(5, 3, "limpa") + 0.02 + 0.33 * i, esfrega(0.24, 5, (500, 3000)), -14, nome="limpa a sola")
poe(fim(5, 3, 0.05), esfrega(0.3, 2, (900, 3600)), -17, nome="alisa o tapete"); poe(pal(5, 4, "leva") - 0.05, esfrega(0.55, 3, (400, 2600)), -13, nome="enrola"); pes(pal(5, 4, "tapete") + 0.2, fim(5, 4, 0.4), 0.34, -16, 0.3)
chap(pal(5, 5, "chapéu") + 0.05, -13); poe(pal(5, 5, "buscar"), borracha(120, 170, 0.5), -16, pan=0.2, nome="o sofá range"); poe(pal(5, 5, "sofá") + 0.05, toc(210, 0.22, 1.6), -13, pan=0.35, nome="esbarra na porta")
# 05j–m podia pagar. Sem música: a moeda no tênis, as três que faltam, e engole a frase
poe(pal(5, 6, "podia") + 0.05, borracha(150, 190, 0.35), -17, nome="o degrau range"); poe(pal(5, 6, "pagar") + 0.5, toc(260, 0.14), -16, nome="e o pé desce")
poe(pal(5, 6, "tênis") + 0.1, sininho(2900, 0.7), -20, nome="brilha"); poe(pal(5, 6, "cama") + 0.3, rola(0.35), -19, nome="uma rola")
for i in range(3): poe(pal(5, 6, "três") - 0.02 + 0.22 * i, sininho(NOTA(24 + 2 * i), 0.5), -15, nome="aparece uma")
poe(pal(5, 6, "encher") + 0.32, apito(1600, 500, 0.24), -16, nome="somem"); glup(fim(5, 7, 0.1), -9)
# 05n–r o carrinho vai, e a avó vai junto
poe(pal(5, 8, "carrinho") + 0.05, tum(88, 0.35, 0.09, 0.4), -12, nome="o sofá no carrinho"); poe(pal(5, 8, "carrinho") + 0.12, mola(220, 0.5, 0.35), -13, nome="a mola geme"); chap(pal(5, 8, "chapéu") - 0.05, -16)
rodinha(pal(5, 8, "vai"), em(5, 9, 0.5), 0.6, -17, 0.4); poe(fim(5, 9, -0.12), ronco(0.62), -8, nome="a avó ronca")
# 05s–t não pode correr: o pé treme no ar, pousa. Cinco moedas
for i in range(9): poe(pal(5, 11, "não") + 0.07 * i, toc(1300, 0.03, 0.3), -20, nome="o pé treme no ar")
poe(pal(5, 11, "correr") + 0.38, passo(1.0), -11, nome="pousa. Um só"); tic(pal(5, 11, "correr") + 0.42, -13)
for i in range(5): moe(pal(5, 11, "cinco") + 0.02 + 0.17 * i, -14 + 0.5 * i, 0.0, 1 + 0.04 * i)
# 05u–C a perseguição: dois furiosos, andando
P5 = pal(5, 18, "param") + 0.06; leito("01eb04d737", em(5, 12, -0.12), fim(5, 17, 0.1), 0.0, [(em(5, 12), -21.5), (fim(5, 14), -21.5), (fim(5, 14, 0.2), -11), (em(5, 15, -0.45), -11), (em(5, 15, -0.12), -22), (fim(5, 17), -21.5)], 0.04, 0.1)
m = pal(5, 15, "mais"); pes(em(5, 12, 0.1), m - 0.1, 0.5, -15, -0.12); pes(em(5, 12, 0.32), m - 0.1, 0.5, -20, 0.3, False, 0.8); pes(m, em(5, 17, 1.0), 0.42, -14, -0.12); pes(m + 0.2, em(5, 17, 1.0), 0.42, -18, 0.25, False, 0.8)
poe(em(5, 15, 0.15), apito(420, 640, 0.3), -18, pan=0.2, nome="a sobrancelha dele sobe")
pano(pal(5, 17, "casamento") - 0.2, 0.9, -16, -0.2, 260, 1800); poe(pal(5, 17, "casamento") + 0.62, respira(0.5, 1.6), -12, nome="a noiva suspira"); poe(pal(5, 17, "domingo") + 0.2, toc(700, 0.1), -14, nome="e dá mais um passo")
# 05D–E o Breno
leito("01eb04d737", em(5, "B1", -0.2), P5, 15.5, -21.5, 0.25, 0.02); poe(em(5, "B1", 0.3), vento(1.6, 200, 1500, 0.5), -18, nome="o vento só nele"); poe(pal(5, "B1", "série") + 0.32, sopro(0.3), -12, nome="sopra a franja")
pes(em(5, "B1", 0.1), em(5, "B1", 3.0), 0.55, -18, 0.3, True, 0.85); pes(pal(5, "B1", "mais"), P5 - 0.2, 0.42, -15, -0.15)
D5 = fim(5, "B1", 0.36); poe(D5, catraca(7, 0.28, 1300)[::-1], -10, pan=0.2, nome="o Breno desmonta"); poe(D5 + 0.04, apito(760, 260, 0.3), -14, pan=0.2, nome="desaba"); poe(D5 + 0.66, catraca(8, 0.42, 900), -15, pan=0.2, nome="e se remonta"); poe(D5 + 1.1, mola(700, 0.25, 0.3), -17, pan=0.2, nome="a franja")
# 05F o sinal: param juntos, a música também
poe(P5, passo(1.0), -8, pan=-0.2, nome="param", heroi=True); poe(P5 + 0.015, passo(0.78), -9, pan=0.25, nome="juntos", heroi=True)
for i in range(3): poe(pal(5, 18, "Lado") + 0.15 + 0.5 * i, toc(560, 0.09), -20, pan=-0.5 + 0.3 * i, nome="a bengala do velhinho")
for i, t in enumerate((em(5, 19, 0.1), pal(5, 19, "olha"), pal(5, 19, "para"), pal(5, 19, "ninguém"))): poe(t, apito((700, 900)[i % 2], (900, 700)[i % 2], 0.1), -19, pan=0.35 * (-1) ** i, nome="um olho espia")
poe(fim(5, 19, 0.16), ronco(0.62), -8, nome="a avó ronca no sinal vermelho"); poe(em(5, 20, -0.12), toc(1500, 0.06), -13, nome="o sinal troca")
poe(fim(5, 20, 0.1), passo(1.0), -10, pan=-0.2, nome="o mesmo pé"); poe(fim(5, 20, 0.115), passo(0.78), -11, pan=0.25, nome="no mesmo quadro")
# 05H–L a subida: a música vai com ela e cansa
leito("01eb04d737", em(5, 21, -0.15), fim(5, 22, 0.05), 0.4, [(em(5, 21), -21), (pal(5, 22, "Ele"), -21.5), (fim(5, 22), -30)], 0.05, 0.3); pes(em(5, 21, 0.0), pal(5, 22, "pesa"), 0.44, -16, -0.15)
for i, q in enumerate((0.0, 0.62, 1.4)): poe(pal(5, 22, "pesa") + 0.05 + q, borracha(150 - 12 * i, 230 - 18 * i, 0.4), -14 + i, pan=0.2, nome="a roda sobe um palmo"); poe(pal(5, 22, "pesa") + 0.46 + q, rola(0.22)[::-1], -17, pan=0.2, nome="e volta")
pes(em(5, 23, -0.1), em(5, 23, 0.45), 0.42, -13, -0.2); poe(pal(5, 23, "Estica") + 0.1, vento(0.5, 200, 1500, 0.6), -17, nome="a mão chega"); poe(em(5, 24, -0.1), tum(150, 0.16, 0.04, 0.5), -11, nome="na alça")
leito("e91ac3544e", em(5, 24, 0.0), fim(5, 28, 0.02), 0.0, -22.5, 0.5, 0.06); rodinha(pal(5, 24, "empurrar"), fim(5, 25, 0.4), 0.7, -20, 0.1); poe(fim(5, 25, 0.02), respira(0.5, 0.8), -14, nome="a avó se ajeita")
# 05N–P4 a companhia do ar
poe(em(5, 26, -0.1), tum(110, 0.2, 0.05, 0.5), -14, nome="encostam o carrinho"); chap(pal(5, 26, "chapéu") + 0.1, -13); poe(pal(5, 27, "chave") + 0.15, acorde([(0, 2093), (0.12, 2637)], 0.9), -14, nome="a chave pega o sol")
for i in range(3): poe(pal(5, 27, "teia") + 0.35 + 0.11 * i, toc(2100 - 200 * i, 0.03, 0.3), -18, nome="a aranha desce")
pano(pal(5, 28, "obrigado") + 0.3, 0.4, -16); poe(pal(5, 28, "guarda") + 0.1, borracha(120, 165, 0.6), -16, nome="o sofá range"); poe(fim(5, 28, -0.02), ronco(0.42), -8, nome="meio ronco"); poe(pal(5, 29, "olho") + 0.12, toc(1100, 0.06, 0.5), -12, nome="abre um olho")
# 05Q a volta de braço dado; 05Q3 A OLHADA nº 2: nada
leito("e91ac3544e", em(5, 31, -0.25), pal(5, 31, "foi") + 0.28, 28.0, -21.5, 0.3, 0.1); pes(em(5, 31, 0.0), pal(5, 31, "acha"), 0.62, -17, -0.1)
# 05R–S o Breno quer revanche
leito("8ce3affb1b", em(5, "C1", -0.1), fim(5, "C2", 0.05), 0.0, -21.5, 0.1, 0.08); pes(em(5, "C1", 0.1), em(5, "C1", 0.9), 0.4, -17, 0.4); poe(pal(5, "C1", "mão") + 0.05, tum(170, 0.12, 0.03, 0.5), -13, nome="uma sacudida"); poe(pal(5, "C1", "mão") + 0.4, tum(170, 0.12, 0.03, 0.5), -12, nome="duas")
for i in range(4): poe(pal(5, "C1", "revanche") + 0.1 + 0.13 * i, passo(0.85), -14, pan=0.2, nome="pronto para andar")
# 05T a Duda e o cofrinho: sem música, só barro e moeda
pes(em(5, "C3", -0.1), fim(5, "C3", -0.2), 0.5, -16, 0.15); poe(pal(5, "C3", "cofrinho") + 0.3, toc(330, 0.16, 1.2), -14, nome="porquinho de barro")
for i in range(5): poe(pal(5, "C4", "moedas") - 0.08 + 0.12 * i, toc(420 + 30 * (i % 2), 0.09, 0.8), -15, nome="chacoalha"); moe(pal(5, "C4", "moedas") - 0.05 + 0.12 * i, -18, 0.1 * (-1) ** i, 1.1 + 0.04 * i)
poe(fim(5, "C4", 0.12), tum(230, 0.1, 0.025, 0.4), -14, nome="confere o topete")
leito("8ce3affb1b", em(5, "C5", -0.05), pal(5, "C6", "dividir") + 0.0, 6.5, -21.5, 0.08, 0.1)
for i, t in enumerate((pal(5, "C5", "tem") - 0.05, pal(5, "C5", "mais") + 0.25, pal(5, "C5", "três") + 0.1)): poe(t, toc(520 + 110 * i, 0.1, 0.8), -13, pan=-0.4 + 0.4 * i, nome="uma cabeça")
for i in range(3): poe(pal(5, "C5", "cofrinho") + 0.05 + 0.24 * i, toc(330 + 40 * i, 0.16, 1.2), -13, pan=-0.4 + 0.4 * i, nome="um porquinho"); moe(pal(5, "C5", "cofrinho") + 0.12 + 0.24 * i, -16, -0.4 + 0.4 * i, 1 + 0.08 * i)
pano(pal(5, "C6", "pede") + 0.05, 0.4, -15)
for i in range(3): moe(pal(5, "C6", "dividir") + 0.05 + 0.2 * i, -13, 0.0, 1 + 0.05 * i)
# 05X «Quarenta»: as quatro de uma vez
q = pal(5, "C7", "nariz") + 0.18
for i in range(8): fung(q + 0.05 * i + (0.12 if i > 3 else 0), -11, -0.45 + 0.3 * (i % 4))
sobT(q + 0.35, fita([("059b758c69", 0.85, 0.0, 0.8)]), -8, 6, pan=-0.1, nome="a Duda ri"); moedas(q + 0.4, 0.55, -12)
for i in range(4): risca9(pal(5, "C8", "quarenta") + 0.3 + 0.13 * i, -13 + 0.5 * i)
poe(fim(5, "C8", 0.35), estalo(0.08, 300, 3500, 0.018) + 0.6 * toc(300, 0.08), -13, nome="fecha o caderno")
