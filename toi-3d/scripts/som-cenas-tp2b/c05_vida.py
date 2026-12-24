# A vida de cada lugar, quase inaudível: quem está ali com assunto próprio também faz barulho. Tudo abaixo da voz (−22 a −34 dB); as horas vêm do código das cenas.
_poe = poe
def poe(t, y, db, *a, **k): _poe(t, y, db + 7, *a, **k)  # medido: sem isto a camada fica 32 dB abaixo da voz e some no celular
def pinga(t, db=-26, pan=0.0): poe(t, apito(900, 1500, 0.07), db, pan=pan, nome="pinga")
def ventila(a, b, db=-37):
    """ventilador de teto da cantina: o ar passa quatro vezes por volta"""
    t = T(b - a); poe(a, borda(faixa(ruido(b - a), 120, 900) * (0.55 + 0.45 * np.sin(2 * np.pi * 1.53 * t) ** 2), 0.15, 0.15), db, nome="ventilador")
def ervilha(t, db=-27, pan=-0.4): poe(t + 0.27, apito(700, 1300, 0.08), db - 3, pan=pan, nome="a ervilha sai"); poe(t + 0.71, mola(420, 0.22), db, pan=pan * 1.3, nome="acerta a gelatina")

# b1.2 a calçada de casa: pássaros, a revoada do susto
cama("6ff992b2cc", 3.96, 6.36, -30, 300, 9000, ent=0.05, sai=0.05)
B(4.98, "53ac5499de", -25, corta=0.8, some=0.3, tom=1.5, pan=0.3)
# b1.3 e b1.10 em diante, o pilar: as mariposas na lanterna, a pomba que assiste e foge quando a ponte cede
for a, b in ((6.4, 9.2), (24.15, 26.4)): cama("63ee827fce", a, b, -33, 400, 9000, ent=0.1, sai=0.1)
B(28.3, "53ac5499de", -22, corta=1.3, some=0.5, pan=0.5)
# b1.6 a b1.8 dentro do ônibus: as alças balançam, ela limpa o vidro, o peixe
for k, a in enumerate((14.1, 14.62, 15.2, 15.9, 16.7, 17.5, 18.3, 19.2, 20.1)): poe(a, sininho(NOTA(19 + (k * 5) % 7), 0.18), -33, pan=0.5 * (-1) ** k, nome="alça")
for a, f in ((16.38, 1), (16.62, 0.88), (16.86, 1.06)): poe(a, borracha(760 * f, 1080 * f, 0.2), -25, pan=0.15, nome="a mão no vidro")
for a in (16.15, 17.3, 18.55, 19.7): B(a, "49cf211425", -26, corta=0.45, some=0.2, pan=0.4, tom=1.2)
# cena 2, a cantina: ventilador e a guerra da ervilha (o ciclo da cena: 1,7 s)
for a, b in ((36.4, 39.8), (46.6, 49.0), (50.34, 50.95), (55.62, 58.2), (59.7, 68.6)): ventila(a, b)
for a in (37.4, 47.6, 56.1, 61.2): ervilha(a)
# b2.12 a b2.14, em casa: a porta, a Lia na ponta do pé, a dentadura da avó, os patinhos e o gongo de verdade
B(51.33, "809518eb48", -24, corta=0.45, some=0.15, tom=1.3, pan=0.45)
for k in range(5): poe(51.66 + 0.14 * k, passo(1.7), -29, pan=0.4 - 0.05 * k, nome="na ponta do pé")
B(51.9, "3f0b3a05e7", -27, corta=1.15, some=0.1, pan=0.55); poe(53.16, toc(1500, 0.05, 0.4), -20, pan=0.55, nome="os dentes batem")
poe(53.42, toc(520, 0.12), -17, pan=0.75, nome="a tampa na porta"); poe(53.55, toc(700, 0.08), -21, pan=0.7, nome="e no chão")
B(53.22, "ede550a48d", -27, corta=0.5, some=0.25, tom=1.35, pan=-0.6)
for k in range(5): poe(53.84 + 0.1 * k, passo(1.8), -25, pan=0.6 - 0.05 * k, nome="corre")
B(54.6, "a4b61cdad4", -21, corta=0.5, some=0.15, tom=1.35, pan=-0.15)
B(54.92, "2246b17d4c", -17, corta=0.62, some=0.25, tom=1.25, pan=0.5)
# cena 3, o corredor e o banheiro: o cano que pinga na lata, o rato que vira a página
for a in (68.95, 69.9, 85.6, 88.9, 94.0, 100.6, 103.2, 105.9): pinga(a, pan=-0.7)
for a in (71.9, 104.4): poe(a, sopro(0.1), -31, pan=-0.5, nome="o rato vira a página")
# cena 4: a guerra da ervilha continua; as formigas e a gota
for a in (125.8, 130.9): ervilha(a, pan=0.5)
for a, b in ((125.7, 131.3), (134.0, 136.4), (145.3, 149.1), (153.7, 155.3)): ventila(a, b)
for k in range(9): poe(155.42 + 0.045 * k, toc(2600, 0.02, 0.2), -31, pan=-0.3 + 0.02 * k, nome="formiga")
poe(155.82, mola(980, 0.2), -21, pan=-0.3, nome="as cinco pulam"); poe(156.13, toc(900, 0.06), -23, pan=-0.2, nome="a migalha cai"); poe(156.22, apito(1700, 1100, 0.12), -27, pan=-0.1, nome="em cima da menor")
poe(160.95, apito(520, 380, 0.9, vib=0.03), -32, nome="a gota escorre"); pinga(162.2, -28)
poe = _poe
