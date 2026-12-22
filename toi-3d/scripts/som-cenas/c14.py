# Efeitos e trilha da cena 14 (481,01–499,90). Instantes = corte do plano + o MESMO nome de cena14.tsx.
# O mercado prende a respiração: o som da feira some no primeiro plano e só volta quando ele acerta o pé. O pico 14.3 é um «pic» no silêncio.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def plim(n=0): return junta(sininho(NOTA(24 + n), 0.8), 0.5 * xilo(NOTA(12 + n), 0.3))
def pizz(n, d=0.5):
    """contrabaixo beliscado: corda grave com madeira"""
    f = 65.4 * 2 ** (n / 12); t = T(d); y = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.3 * np.exp(-t * (3.2 + 1.7 * k)) for k in range(1, 9)); return borda(y, 0.002, 0.05) + np.pad(0.12 * toc(190, 0.06), (0, max(0, int(d * SR) - int(0.06 * SR))))


FEIRA = "9287f20b9e"
# ---------------- 14.1 procura vaga
B(481.01, FEIRA, -19, corta=0.5, some=0.4); p = em(481.01); p(0.02, vento(0.32, 180, 900, 0.6), -13, nome="o pé desce do céu"); [p(a, borracha(f, f * g, 0.12), -17, nome="procura vaga") for a, f, g in ((0.34, 300, 1.4), (0.66, 380, 0.7), (0.8, 280, 1.5))]; p(1.04, plim(0), -9, nome="plim de bailarina")
p = em(482.27); p(0.02, bib("6d33871ddd"), -15, corta=0.42, some=0.12, nome="o mercado prende a respiração"); [p(a, tum(62, 0.24, 0.07, 0.05), -17, nome="coração do mercado") for a in (0.62, 0.78, 1.42, 1.58)]; [p(a, xilo(NOTA(n), 0.3), -20, nome=q) for a, n, q in ((0.34, 7, "o peixe no ar"), (1.0, 12, "o suco parado"), (1.7, 16, "a chupeta"))]
p = em(484.28); p(0.0, borracha(120, 180, 0.4), -17, nome="equilíbrio"); p(0.42, plim(4), -9, nome="plim"); p(0.46, sopro(0.42), -13, nome="suspiro de alívio"); [p(0.1 + 0.105 * k, toc(1500 + 90 * (k % 2), 0.03, 0.4), -21, pan=-0.2, nome="patinhas") for k in range(4)]; p(0.66, vento(0.3, 1400, 300, 0.7), -17, nome="uma gota do tamanho de um balde"); p(0.86, junta(estalo(0.12, 300, 3000, 0.03), 0.7 * tum(180, 0.12, 0.03)), -13, pan=0.4, nome="ploc"); p(1.14, plim(7), -8, nome="plim"); p(1.2, junta(sopro(0.7), 0.5 * bib("2584d99476")[: int(0.7 * SR)]), -9, nome="o último suspiro balança os toldos"); [p(0.86 + 0.1 * k, toc(1500 + 90 * (k % 2), 0.03, 0.4), -21, pan=-0.2, nome="patinhas") for k in range(4)]; p(1.42, junta(toc(900, 0.1), 0.6 * esfrega(0.2, 4, (900, 3000))), -16, pan=0.5, nome="a placa range")
# ---------------- 14.2 a rosquinha se solta
B(485.98, FEIRA, -21, corta=3.85, some=0.15); p = em(485.98); p(0.36, junta(esfrega(0.3, 2, (500, 1700)), 0.6 * borracha(260, 310, 0.3)), -13, nome="rangido"); p(0.94, junta(esfrega(0.34, 2, (460, 1600)), 0.7 * borracha(280, 360, 0.34)), -11, nome="rangido"); p(1.5, borracha(320, 620, 0.28), -11, nome="o gancho abre"); p(1.79, junta(clique(), 0.7 * apito(1300, 420, 0.24)), -9, nome="soltou"); p(2.04, junta(pesado(1.2), 0.8 * mola(150, 0.5)), -6, nome="boing, no balcão"); p(2.08, pingos(0.4, 16, (1500, 3800), 14), -13, nome="confeitos como granizo")
p = em(488.28); p(0.0, rola(0.8), -9, nome="trovão doce"); p(0.0, pingos(0.8, 22, (1500, 3800), 15), -15, nome="confeitos"); [p(0.04 + 0.17 * k, passo(1.2), -17, pan=-0.4, nome="o padeiro corre") for k in range(4)]
p = em(489.09); p(0.0, junta(rola(0.77), 0.5 * faixa(ruido(0.77), 60, 260) * np.linspace(0.2, 1, int(0.77 * SR))), -7, nome="a rosquinha cresce"); p(0.2, bib("265ed3043f"), -15, corta=0.22, tom=1.6, nome="o menorzinho vê"); p(0.44, asas(0.3, 34), -13, nome="a mãe abre as asas")
# ---------------- 14.3 dois dedos (silêncio)
p = em(489.86); p(0.0, vento(0.2, 300, 1500, 0.9), -11, nome="os dedos descem"); p(0.2, junta(toc(2400, 0.05, 0.6), 0.5 * sininho(2093, 0.4)), -8, nome="pic"); p(0.52, sopro(0.24), -18, nome="ufa")
p = em(490.7); p(0.02, asas(0.16, 40), -17, nome="sobe no dedo"); p(0.2, bib("265ed3043f"), -11, corta=0.2, tom=0.86, nome="isso é jeito?"); [p(a, toc(980, 0.09, 1.1), -9, nome="toc, a bicada") for a in (0.3, 0.46)]; p(0.54, junta(apito(900, 1500, 0.12), 0.5 * vento(0.18, 500, 2000)), -14, nome="recolhe o dedo")
p = em(491.42); p(0.06, junta(xilo(NOTA(4), 0.2), np.concatenate([np.zeros(int(0.12 * SR)), xilo(NOTA(0), 0.3)])), -14, nome="desculpa")
# ---------------- 14.4 e 14.5 a delegada
p = em(491.8); [p(a, pizz(n), -9, nome="contrabaixo de detetive") for a, n in ((0.0, 0), (0.3, 3), (0.6, 5), (0.9, 6), (1.05, 5), (1.2, 3))]; p(0.16, junta(sopro(0.2), 0.4 * pingos(0.2, 8, (2600, 5200), 3)), -13, nome="farinha"); p(0.46, vento(0.34, 600, 3600, 0.3), -10, nome="sopra"); p(0.64, sininho(1568, 0.5), -16, nome="a digital aparece"); p(0.8, borracha(260, 640, 0.18), -13, nome="olho enorme na lupa"); p(1.12, junta(xilo(NOTA(12), 0.2), np.concatenate([np.zeros(int(0.09 * SR)), xilo(NOTA(19), 0.4)])), -12, nome="achou")
p = em(493.32); p(0.0, pizz(0), -13, nome="contrabaixo"); p(0.26, junta(toc(900, 0.08), 0.6 * xilo(NOTA(7), 0.2)), -12, nome="um"); p(0.66, junta(toc(1000, 0.08), 0.6 * xilo(NOTA(12), 0.2)), -12, nome="dois"); p(1.0, borracha(170, 420, 0.5), -13, nome="a cabeça vai inclinando"); p(1.12, vento(0.44, 260, 1100, 0.7), -15, nome="o mercado inclina junto"); p(1.46, clique(), -10, nome="tlec, os óculos na testa")
# ---------------- 14.6 o lábio
p = em(495.15); [p(a, apito(f, g, d, vib=0.02), -13, nome="assobia, inocente") for a, f, g, d in ((0.04, 988, 988, 0.14), (0.2, 1175, 1175, 0.14), (0.36, 1318, 1318, 0.2), (0.6, 1175, 988, 0.2))]; p(0.84, apito(1175, 800, 0.3, vib=0.07), -11, nome="o assobio desafina na hora da língua"); p(1.24, junta(borracha(300, 900, 0.14), 0.5 * balao(0.12)), -11, nome="slurp"); p(1.5, xilo(NOTA(-5), 0.3), -12, nome="pego"); p(1.78, apito(1500, 380, 0.3), -13, nome="o outro cai"); p(1.9, bib("265ed3043f"), -21, corta=0.3, tom=1.7, nome="os filhotes lá embaixo")
# ---------------- 14.7 chega um mágico
B(497.25, FEIRA, -25, corta=2.65, some=0.3); p = em(497.25); [p(0.02 + 0.11 * k, toc(1700 - 120 * k, 0.04, 0.5), -15 - k, nome="o confeito rola até a roda") for k in range(3)]; p(0.04, junta(toc(300, 0.12), 0.7 * esfrega(0.16, 2, (500, 2200))), -13, nome="a mala abre"); p(0.22, junta(vento(0.42, 300, 1800, 0.6), 0.5 * bib("e1caf5366b")[: int(0.42 * SR)]), -12, nome="o tapete se desenrola"); p(0.62, apito(400, 1300, 0.2), -13, nome="a mesinha sobe"); p(0.98, junta(balao(0.08), 0.8 * acorde([(0, NOTA(12)), (0.05, NOTA(16)), (0.1, NOTA(19)), (0.15, NOTA(24))], 0.7)), -10, nome="o lenço vira flor")
[em(497.25)(0.1 + 0.19 * k, sininho(NOTA((12, 16, 19, 16, 21, 19, 16)[k]), 0.5), -17, nome="caixinha de música") for k in range(7)]
p = em(498.65); p(0.04, bib("dede91b9bf"), -15, corta=0.2, nome="papel de pão"); p(0.26, junta(vento(0.24, 400, 2200), 0.6 * esfrega(0.22, 5, (1500, 6000))), -14, nome="vira o saco"); p(0.5, junta(tum(210, 0.1, 0.03), 0.8 * esfrega(0.1, 2, (900, 5000))), -10, nome="na cabeça"); p(0.52, acorde([(0, NOTA(12)), (0.06, NOTA(16)), (0.12, NOTA(24))], 0.6), -11, nome="cartola!"); p(0.84, apito(500, 900, 0.16), -15, nome="tira para ele"); p(1.08, tum(210, 0.1, 0.03), -14, nome="põe de volta")
[em(498.65)(0.02 + 0.19 * k, sininho(NOTA((24, 21, 19, 21, 24, 28)[k]), 0.5), -19, nome="caixinha de música") for k in range(6)]
trilha("b35088df71", 481.05, 482.2, 0.6, M, 0.1, 0.12)
trilha("b35088df71", 484.4, 489.8, 3.4, M + 1.5, 0.3, 0.06)
trilha("7d04b53b40", 491.9, 494.9, 2.2, M - 1.5, 0.4, 0.3)
