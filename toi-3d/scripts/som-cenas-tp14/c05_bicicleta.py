# Cena 5 (192,0–259,3 s): o guindaste e a bicicleta. Percussão em cima do clec, sem melodia; quando a mãe chega, silêncio.
MOTOR = "f8ac6844f2"; APLAUSO = "ef7be773ff"
def zumbe(a, b, db, f=58):
    """o ímã: um zumbido grosso que treme"""
    d = b - a; u = T(d); y = sum(np.sin(2 * np.pi * f * k * u + 0.3 * np.sin(2 * np.pi * 7 * u)) / k for k in (1, 2, 3, 5)) * (0.75 + 0.25 * np.sin(2 * np.pi * 9 * u)); poe(a, borda(faixa(y, 50, 900), 0.12, 0.12), db, nome="zumbido do ímã")
def canta(a, notas, db, longe=1.0):
    """o motorista canta de olho fechado: trombone abafado, sem letra"""
    t = 0.0
    for s, d in notas: poe(a + t, faixa(trombone([(0, d * 0.92, NOTA(s) / 4, NOTA(s) / 4 * 1.01)], d), 160, 1900 * longe), db, pan=0.35, nome="o motorista canta"); t += d
ARIA = [(0, 0.3), (4, 0.3), (7, 0.55), (5, 0.2), (4, 0.2), (2, 0.6), (4, 0.25), (0, 0.6)]
def bate(a, b, passo_=0.25, db=-13, cresce=4.0):
    """a batida das ações: tambor + o clec dele"""
    n = max(1, int((b - a) / passo_))
    for k in range(n):
        u = k / n; poe(a + k * passo_, tum((92, 70, 118, 70)[k % 4], 0.2, 0.06), db + cresce * u + (2 if k % 4 == 0 else -2), nome="batida")
        if k % 2: clec(a + k * passo_, db - 1 + cresce * u, pan=0.3 * (-1) ** (k // 2), f=1.0 + 0.04 * (k % 3))
# toda quarta: a rua recolhe o que é de ferro
cama(DIA, P("5.1a"), P("5.15"), -24, ent=0.05, sai=0.05); cama(MOTOR, P("5.1b", 0.2), P("5.6"), -17, lo=50, hi=1600, ent=0.8, sai=0.1)
for k, (s, f) in enumerate(((0.15, 1.0), (0.42, 1.3), (0.7, 0.8), (1.0, 1.5), (1.3, 1.1), (1.62, 0.9))): poe(P("5.1a", s), talher(1500 * f, 0.25), -12 - (k % 2), pan=0.6 * (-1) ** k, nome="a rua guarda os metais"); poe(P("5.1a", s + 0.08), toc(500 * f, 0.08), -15, pan=0.6 * (-1) ** k, nome="gavetas")
poe(P("5.1b", 0.3), tum(48, 0.9, 0.3), -9, nome="o guindaste dobra a esquina"); poe(P("5.1b", 1.1), faixa(borracha(160, 90, 0.9), 90, 1800), -13, nome="o braço range"); canta(P("5.1b", 0.9), ARIA[:4], -17, 0.6)
zumbe(P("5.2a"), P("5.2b"), -13); poe(P("5.2a", 0.05), vento(0.9, 60, 500), -11, nome="a sombra do ímã"); poe(P("5.2a", 1.4), vento(0.24, 700, 3600, 0.85), -12, nome="a panela voa"); poe(P("5.2a", 1.64), panela(520, 0.6), -4, nome="a panela gruda", heroi=True)
canta(P("5.2b", 0.1), ARIA, -10)
zumbe(P("5.3"), P("5.4"), -15); canta(P("5.3", 0.1), ARIA[2:6], -20, 0.5); poe(P("5.3", 2.2), vento(0.3, 500, 2600, 0.8), -12, nome="a bacia sobe"); poe(P("5.3", 2.46), panela(330, 0.7), -7, nome="a bacia sobe")
# a bicicleta nova começa a subir
zumbe(P("5.4"), P("5.7"), -12, 62); poe(P("5.4", 0.7), talher(3100, 0.3), -12, nome="a campainha"); poe(P("5.4", 0.85), talher(3100, 0.35), -13, nome="a campainha")
poe(P("5.4", 1.2), apito(300, 640, 1.2, vib=0.03), -16, nome="ela sobe sozinha"); poe(P("5.4", 1.3), catraca(12, 1.1, 2600), -15, nome="a roda no ar")
poe(P("5.5", 0.5), catraca(16, 1.8, 2500), -17, nome="a roda no ar"); poe(P("5.5", 2.1), esfrega(0.2, 9, (600, 2600)), -17, nome="o pé ainda no ar")
susto_geral(P("5.6", 0.05), -7)
# corte: ele já está lá
poe(P("5.7"), tum(70, 0.35), -2, nome="já está lá", heroi=True); poe(P("5.7", 0.01), estalo(0.06, 600, 5000, 0.012), -6, nome="as mãos na roda"); poe(P("5.7", 0.05), catraca(4, 0.2, 1600), -10, nome="a roda para")
zumbe(P("5.7"), P("5.11", 0.7), -11, 66); bate(P("5.8"), P("5.11", 0.6), 0.25, -14, 7.0)
poe(P("5.8", 0.1), faixa(borracha(140, 260, 1.2), 90, 2600), -9, nome="o cabo estica"); poe(P("5.9", 0.1), faixa(borracha(260, 150, 1.0), 90, 2600), -9, nome="ele puxa")
poe(P("5.10a", 0.35), apito(420, 760, 0.7), -14, nome="os pés saem do chão"); poe(P("5.10b", 0.1), faixa(borracha(170, 300, 1.1), 90, 2800), -9, nome="o cabo geme")
poe(P("5.11", 0.35), vento(0.38, 300, 1800, 0.9), -9, nome="puxa mais"); poe(P("5.11", 0.73), tum(58, 0.6, 0.16, 0.6), 1, nome="os pés batem no chão", heroi=True); poe(P("5.11", 0.73), estalo(0.2, 200, 4000, 0.05), -4, nome="os pés batem no chão")
# vinte toneladas de ré
poe(P("5.12", 0.11), esfrega(1.45, 13, (700, 4200)), -6, nome="as rodas patinam"); poe(P("5.12", 0.11), faixa(borracha(90, 60, 1.5), 50, 900), -6, nome="o asfalto risca"); bate(P("5.12"), P("5.12a"), 0.25, -10, 2.0)
for k in range(6): poe(P("5.12a", 0.12 + 0.5 * k), apito(1180, 1180, 0.24), -11 - 0.6 * k, pan=0.3, nome="pi, pi, pi: a ré")
cama(MOTOR, P("5.12a"), P("5.13", 0.1), -16, lo=50, hi=1500, ent=0.1, sai=0.2); canta(P("5.12b", 0.1), ARIA[:4], -14, 0.8)
poe(P("5.13", 1.25), clique(), -5, nome="a roda cola no ímã"); clang(P("5.13", 1.25), -8, 1.3)
# «Vento!»: a rua inteira sopra o vento com a boca
poe(P("5.14", 0.1), xilo(NOTA(0), 0.4), -17, nome="a rua se olha"); poe(P("5.14", 0.5), xilo(NOTA(-2), 0.5), -17, nome="a rua se olha")
for k, (s, p) in enumerate(((0.95, -0.5), (1.2, 0.5), (1.5, -0.2))): poe(P("5.15", s), sopro(0.5), -13, pan=p, nome="vento de boca")
poe(P("5.16", 0.15), sininho(NOTA(16), 0.5), -20, nome="a folha cai reta"); poe(P("5.16", 1.05), toc(1500, 0.05, 0.3), -17, nome="a folha chega ao chão")
cama(DIA, P("5.17"), P("5.20"), -25, ent=0.05, sai=0.05); trilha(PIZZ, P("5.17"), P("5.20") - 0.1, 0.0, M + 8, 0.05, 0.1)
for k in range(8): poe(P("5.17", 0.08 + 0.21 * k), sopro(0.42), -14 + (k % 3), pan=0.7 * (-1) ** k, nome="vento de boca"); poe(P("5.17", 0.15 + 0.21 * k), esfrega(0.09, 12, (700, 3400)), -18, pan=-0.6 * (-1) ** k, nome="segura o chapéu")
poe(P("5.18a", 0.5), faixa(np.concatenate([tum(180, 0.1), tum(230, 0.1)]), 90, 1500), -11, nome="os dois levantam o carteiro"); poe(P("5.18a", 0.7), apito(330, 620, 0.6), -13, nome="o carteiro sobe")
for k in range(5): poe(P("5.18b", 0.1 + 0.27 * k), faixa(sopro(0.3), 900, 5000), -21, pan=0.4 * (-1) ** k, nome="vento de boca")
poe(P("5.18b", 0.6), esfrega(0.16, 10, (1800, 7500)), -20, nome="a carta")
poe(P("5.19", 0.5), apito(500, 1500, 1.7, vib=0.02), -13, nome="o professor Gil sobe sozinho"); poe(P("5.19", 1.95), talher(2700, 0.4), -13, nome="a xícara cheia"); assobia(P("5.19", 2.25), [(0, 5, 0.12), (0.14, 4, 0.1), (0.26, 0, 0.24)], -18, -0.5)
# a mãe: para tudo. Só os passos dela
for k in range(8): poe(P("5.20", 0.1 + 0.42 * k), passo(0.85), -9, nome="ela anda reta")
poe(P("5.21", 0.75), xilo(NOTA(7), 0.6), -18, nome="esqueceu de fingir")
zumbe(P("5.22a"), P("5.22b", 0.4), -17, 60); poe(P("5.22a", 0.4), vento(0.17, 500, 2600, 0.9), -12, nome="a mão dela"); poe(P("5.22a", 0.57), tum(95, 0.3), -3, nome="fecha no tênis", heroi=True)
poe(P("5.22b", 0.1), faixa(borracha(180, 90, 0.4), 90, 2200), -8, nome="ela puxa"); poe(P("5.22b", 0.4), vento(0.36, 3000, 400, 0.4), -8, nome="os dois caem do céu"); poe(P("5.22b", 0.76), tum(74, 0.4, 0.12), -2, nome="os dois no chão", heroi=True); poe(P("5.22b", 0.9), talher(3100, 0.4), -12, nome="a campainha")
cama(MOTOR, P("5.22b", 1.4), P("5.23", 0.8), -19, lo=50, hi=1400, ent=0.2, sai=0.8); canta(P("5.22b", 1.6), ARIA[4:], -18, 0.45)
# «O vento ajudou.»
cama(DIA, P("5.23"), P("5.27"), -24, ent=0.3, sai=0.1); poe(P("5.23", 0.3), 0.5 * respira(1.0), -16, nome="o Bento sem fôlego"); poe(P("5.24", 0.3), esfrega(0.5, 10, (900, 5000)), -13, nome="limpa o guidão com a manga"); poe(P("5.24", 1.1), talher(3300, 0.3), -14, nome="a campainha brilha")
B(P("5.25"), APLAUSO, -7, corta=2.9, some=0.7); trilha(PIZZ, P("5.26a"), P("5.27"), 6.0, M + 6, 0.2, 0.1)
poe(P("5.26a", 0.3), vento(0.3, 300, 1500), -16, nome="olha para trás"); poe(P("5.26b", 0.9), borracha(420, 360, 0.25), -17, nome="o pombo")
# a mesa de cima: nove
cama(CANT, P("5.27"), Q("6.1") - 0.02, -25, ent=0.05, sai=0.1)
for k in range(7): t5 = P("5.27", 0.55 + 0.13 * k); poe(t5, esfrega(0.14, 7, (400, 2600)), -14, pan=0.6 * (-1) ** k, nome="mais uma cadeira"); poe(t5 + 0.13, toc(400 + 35 * k, 0.1, 1.2), -8, pan=0.5 * (-1) ** k, nome="mais uma cadeira")
poe(P("5.27", 1.6), sininho(NOTA(9), 0.7), -16, nome="nove")
