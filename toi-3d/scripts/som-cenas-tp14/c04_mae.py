# Cena 4 (144,4–192,2 s): a mãe. Uma valsa pequena de acordeão que nunca termina a frase: para toda vez que falta o abraço.
_PL = {i[1:]: a for i, a, _ in json.load(open(Path(__file__).parent.parent / "src/tp14/planos.json"))}
def P(i, s=0.0):
    """segundo do filme: s segundos depois do começo do plano i (src/tp14/planos.json, gravado por ferramentas/plan.sh)"""
    return _PL[i] + s
VALSA = "c5f1b6e6de"; CASA = "9d2dfc8f89"; GRILOS = "f4fd7e1dac"; NEVE = "8225c24a6a"; RUA = "722546d54d"
range4 = lambda t, d=0.3, f=(700, 1300), db=-13: poe(t, faixa(borracha(f[0], f[1], d), 600, 5000), db, nome="aperta e range")
# o bolo da avó: a cara diz tudo
cama(RUA, P("4.1a"), P("4.2a"), -25, ent=0.05, sai=0.1); trilha(VALSA, P("4.1a"), P("4.2a", 0.5), 0.0, M + 6, 0.1, 0.4)
poe(P("4.1a", 0.34), mastiga(3, 0.2), -12, nome="prova o bolo"); poe(P("4.1a", 1.05), borracha(420, 180, 0.5), -14, nome="a cara segura"); poe(P("4.1a", 2.02), mola(300, 0.5, 0.5), -12, nome="a cara desmorona")
poe(P("4.1b", 0.14), faixa(np.concatenate([tum(210, 0.1), tum(150, 0.14)]), 90, 1300), -9, nome="engole"); poe(P("4.1b", 0.28), esfrega(0.6, 8, (900, 5200)), -14, nome="a avó tira o prato"); poe(P("4.1b", 0.9), toc(900, 0.08), -14, nome="a avó tira o prato")
# a colcha: «menino», e nenhum plim
cama(CASA, P("4.2a"), P("4.2b"), -24, ent=0.1, sai=0.05)
for k, s in enumerate((0.34, 0.86)): poe(P("4.2a", s), esfrega(0.22, 14, (500, 3600)), -11 + k, nome="aperta a colcha"); poe(P("4.2a", s + 0.16), tum(140, 0.12, 0.04), -13, nome="aperta a colcha")
poe(P("4.2a", 1.5), sininho(NOTA(4), 0.9), -21, nome="boa noite")
# a ponte de noite: um parafuso, outro, mil
cama(GRILOS, P("4.2b"), P("4.3"), -20, ent=0.05, sai=0.15); poe(P("4.2b"), vento(0.8, 120, 900), -18, nome="a ponte alta")
for k, (s, f) in enumerate(((0.35, 1.0), (0.95, 1.08))): range4(P("4.2c", s - 0.2), 0.24, (520 * f, 900 * f), -15); clec(P("4.2c", s + 0.05), -11, f=f)
for k, s in enumerate((1.36, 1.52, 1.62, 1.70, 1.78, 1.84, 1.89, 1.94, 1.98, 2.02, 2.06)): poe(P("4.2c", s), xilo(NOTA(4 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][k]), 0.4), -15 - 0.4 * k, pan=-0.5 + 0.1 * k, nome="mil parafusos")
# de dia ela não consegue parar
cama(RUA, P("4.3"), P("4.7a"), -25, ent=0.1, sai=0.1); trilha(VALSA, P("4.3", 0.1), P("4.4c", 0.1), 3.0, M + 6, 0.2, 0.12)
poe(P("4.3", 0.05), 0.6 * ronco(0.8), -17, nome="dorme sentada"); poe(P("4.3", 0.95), toc(700, 0.08), -12, nome="o pote chega"); poe(P("4.3", 1.05), catraca(9, 0.6, 1700), -13, nome="a tampa")
range4(P("4.4a", 0.3), 0.2, (800, 1500), -9); range4(P("4.4a", 0.55), 0.2, (1100, 2100), -9); poe(P("4.4a", 0.78), toc(1900, 0.05, 0.3), -14, nome="a última gota"); poe(P("4.4a", 1.05), toc(2300, 0.05, 0.3), -17, nome="a última gota")
range4(P("4.4b", 0.12), 0.24, (700, 1100), -9); poe(P("4.4b", 0.42), clique(), -9, nome="a maçaneta")
poe(P("4.4c", 0.14), esfrega(0.14, 16, (600, 4200)), -10, nome="a gola"); poe(P("4.4c", 0.42), esfrega(0.16, 14, (500, 3400)), -12, nome="um segundo a mais")
# o parafuso que ela nunca aperta: a música prende a respiração
poe(P("4.5", 0.1), vento(0.4, 300, 1500), -18, nome="a mão chega perto"); poe(P("4.5", 0.5), xilo(NOTA(16), 0.9), -19, nome="quase"); poe(P("4.5", 1.45), borracha(330, 220, 0.3), -18, nome="desiste"); poe(P("4.5", 1.85), tum(150, 0.16, 0.05), -10, nome="a mão no ombro")
# clec, clec, clec: ele corre
for k in range(7): clec(P("4.6a", 0.1 + 0.25 * k), -12 + 0.6 * k, pan=0.2 * (-1) ** k, f=1 + 0.03 * (k % 2))
for k in range(5): poe(P("4.6b", 0.02 + 0.25 * k), passo(1.05), -11, nome="corre"); clec(P("4.6b", 0.12 + 0.25 * k), -11, f=1 + 0.03 * (k % 2))
poe(P("4.6b", 1.12), estalo(0.03, 1500, 7000, 0.004), -13, nome="ele ouve"); assobia(P("4.6b", 1.25), [(0, 5, 0.12), (0.14, 7, 0.1), (0.26, 4, 0.18)], -18, 0.5)
for k, s in enumerate((0.14, 0.52, 0.90)): poe(P("4.6c", s), talher(1900 + 220 * k, 0.16), -6, nome="a Lia faz o clec com as colheres", heroi=k == 0)
# o vizinho e a chave de fenda
trilha(TANGO, P("4.7a", 0.05), P("4.8a", 0.95), 3.0, M + 7, 0.15, 0.08)
poe(P("4.7a", 0.12), vento(0.25, 500, 2600), -14, nome="a chave de fenda aparece"); poe(P("4.7a", 0.5), mola(620, 0.6, 0.35), -14, nome="ela aponta sozinha"); poe(P("4.7b", 0.8), catraca(5, 0.22, 1900), -9, nome="um quarto de volta")
plim(Q("4.7", "menino") - 0.02, -5); poe(P("4.7c", 1.35), faixa(borracha(500, 300, 0.25), 300, 3000), -18, nome="ele ri por educação")
poe(P("4.8a", 0.55), vento(0.4, 300, 2000), -12, nome="as venezianas"); poe(P("4.8a", 1.02), estalo(0.12, 250, 5000, 0.03), -4, nome="as venezianas batem"); poe(P("4.8a", 1.02), tum(110, 0.3), -5, nome="as venezianas batem", heroi=True); poe(P("4.8a", 1.12), clique(), -7, nome="o trinco")
poe(P("4.8b", 0.04), clique(), -10, nome="o trinco de volta"); poe(P("4.8b", 0.2), faixa(borracha(500, 900, 0.36), 400, 4000), -14, nome="ele reabre"); passaro(P("4.8b", 0.75), -18, 0.5, 2)
# o casaco: neve, e a valsa volta fininha
cama(NEVE, P("4.9"), P("4.11a"), -14, ent=0.05, sai=0.3); trilha(VALSA, P("4.9", 0.1), P("4.10b", 0.95), 9.0, M + 4, 0.2, 0.15)
poe(P("4.9", 0.2), esfrega(0.3, 7, (300, 1800)), -14, nome="o casaco"); poe(P("4.10a", 0.35), mastiga(2, 0.16), -14, nome="o picolé"); poe(P("4.10a", 0.6), faixa(catraca(14, 0.55, 3000), 1500, 8000), -17, pan=0.5, nome="os dentes do Teo")
for k in range(3): poe(P("4.10b", 0.05 + 0.32 * k), faixa(estalo(0.1, 600, 3500, 0.03), 500, 3500), -14 - 3 * k, pan=0.2 * k, nome="passos na neve")
# toda manhã, os braços abertos
cama(DIA, P("4.11a"), P("4.15b"), -23, ent=0.2, sai=0.1); trilha(VALSA, P("4.11a", 0.05), P("4.11d", 0.62), 12.5, M + 7, 0.25, 0.1)
for k in range(6): poe(P("4.11a", 0.1 + 0.3 * k), passo(0.95), -14 + 0.6 * k, nome="ela vem da ponte")
poe(P("4.11b", 0.55), passo(0.9), -10, nome="ela para"); poe(P("4.11c", 0.36), esfrega(0.5, 9, (500, 3200)), -12, nome="limpa as mãos"); poe(P("4.11c", 0.98), toc(500, 0.07), -17, nome="continuam pretas")
poe(P("4.11d", 0.12), vento(0.4, 250, 1500), -12, nome="abre os braços")
# «Aqui não, mãe.»: para tudo. Só o pátio
poe(P("4.13", 0.05), estalo(0.03, 1500, 7000, 0.004), -15, nome="para tudo"); assobia(P("4.14", 0.7), [(0, 2, 0.12), (0.14, 0, 0.1), (0.26, -3, 0.2)], -20, -0.5)
poe(P("4.15a", 0.42), vento(0.38, 1200, 300), -14, nome="os braços descem"); poe(P("4.15a", 0.62), sininho(NOTA(7), 0.6), -20, nome="vira um aceno")
cama(CASA, P("4.15b"), Q("5.1") - 0.02, -21, ent=0.05, sai=0.1); poe(P("4.15b", 0.1), 0.5 * respira(1.2), -17, nome="ela dorme em pé"); poe(P("4.15b", 0.5), xilo(NOTA(4), 0.9), -17, nome="quase"); poe(P("4.15b", 0.98), xilo(NOTA(-1), 1.0), -17, nome="desiste")
