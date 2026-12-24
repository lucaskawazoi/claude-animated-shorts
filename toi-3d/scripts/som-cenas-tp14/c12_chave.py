# Cena 12 (560,4–613,4 s): a chave. A cidade ronca; o motorista passa cantando; ela corre; mil parafusos; e tudo some quando ela tira o pé do chão. O clang é o som maior do filme.
TAMBOR = "22bec32235"
def zune(a, b, db, f=1500, sobe=1.0): n = len(T(b - a)); poe(a, borda(faixa(sum(np.sin(2 * np.pi * f * k * T(b - a) + 2.2 * np.sin(2 * np.pi * 23 * T(b - a))) / k for k in (1, 1.48, 2.31)), 700, 7000) * np.linspace(1 - sobe, 1, n) ** 1.4, 0.03, 0.05), db, nome="parafusos tremendo")
def zunchave(a, b, db): n = len(T(b - a)); poe(a, borda(np.sin(varre(np.linspace(520, 980, n)))[:n] * (0.6 + 0.4 * np.sin(2 * np.pi * 17 * T(b - a))) * np.linspace(0.2, 1, n), 0.03, 0.04), db, nome="a chave zune")
# a cidade dorme
for k in range(9): poe(P("12.1a", 0.1 + 0.62 * k), ronco(0.8), -19 - (k % 3), tom=(1.0, 1.25, 0.86, 1.5)[k % 4], pan=0.6 * (-1) ** k, nome="a cidade ronca")
for k in range(11): poe(P("12.1b", 0.05 + 0.18 * k), toc(1900, 0.03, 0.2), -23, pan=0.4, nome="agulhas de tricô, dormindo")
poe(P("12.1d", 0.35), apito(500, 900, 0.45, vib=0.02), -18, nome="a bolha do Gil enche"); poe(Q("12.1", "sentada") + 0.4, estalo(0.03, 900, 5000, 0.006), -15, nome="a bolha")
grilos(P("12.1a"), P("12.3a"), -29); trilha("70e0334384", P("12.2a", 0.1), P("12.2e", 0.6), 34.0, M + 5, 0.6, 1.0)
poe(P("12.2a", 0.86), esfrega(0.7, 4, (150, 1500)), -13, nome="o casaco nos ombros"); poe(P("12.2b", 0.2), toc(210, 0.08, 1.0), -14, nome="tapinha na gola"); poe(P("12.2b", 0.5), toc(210, 0.08, 1.0), -15, nome="tapinha na gola"); poe(P("12.2c", 0.55), esfrega(0.16, 5, (200, 1600)), -16, nome="ajoelha")
poe(P("12.2d", 0.3), 0.6 * respira(1.6), -19, nome="ela respira"); poe(P("12.2d", 1.8), 0.6 * respira(1.6), -20, nome="ela dorme")
# o motorista passa cantando
trilha(PIZZ, P("12.2e", 0.1), P("12.3b", 0.0), 14.0, M + 0, 0.8, 0.3); poe(P("12.2e", 0.0), catraca(22, 1.6, 420), -23, nome="motor longe"); poe(P("12.2e", 0.58), toc(1500, 0.04, 0.4), -17, nome="o pombo abre um olho")
# a chave acorda
for k in range(4): poe(P("12.3a", 0.35 + 0.15 * k), talher(1300 + 90 * k, 0.12), -13, nome="a chave fareja", heroi=k == 3)
poe(P("12.3a", 1.05), talher(1700, 0.7), -9, nome="tim: aponta para o céu", heroi=True); poe(P("12.3b", 0.05), esfrega(0.3, 6, (200, 2200)), -12, nome="puxão"); poe(P("12.3b", 0.45), 0.8 * sopro(0.25), -13, nome="ela acorda")
poe(P("12.4b", 0.16), esfrega(0.3, 4, (150, 1300)), -14, nome="o casaco murcha"); poe(P("12.4b", 0.5), tum(95, 0.18, 0.06), -12, nome="puf")
# no céu
cama("f8ac6844f2", P("12.5a"), P("12.12", 0.2), -31, lo=60, hi=900, ent=0.3, sai=0.6); poe(P("12.5a", 0.1), vento(1.3, 200, 1300), -17, nome="passa por cima")
for k, (p12, s12) in enumerate((("12.5a", 0.5), ("12.5b", 0.7), ("12.5c", 0.4))): poe(P(p12, s12), faixa(borracha(230, 180, 0.6), 90, 1900), -15, pan=(-0.4, 0.4, 0)[k], nome="corrente range")
poe(P("12.5c", 1.15), mola(150, 0.5, 0.3), -13, nome="e um sofá")
# corre
poe(P("12.6", 0.15), esfrega(0.14, 5, (200, 1800)), -12, nome="agarra o casaco"); trilha(TAMBOR, P("12.6", 0.1), P("12.12", 0.5), 6.0, M + 8, 0.1, 1.2)
t12 = P("12.6", 0.5); k12 = 0
while t12 < P("12.8", 0.0): poe(t12, passo(0.85 + 0.1 * (k12 % 2)), -11, pan=0.15 * (-1) ** k12, nome="ela corre"); t12 += 0.172; k12 += 1
poe(P("12.7a", 0.2), sopro(0.2), -14, nome="pula o muro"); poe(P("12.7a", 0.52), ronco(0.4), -15, tom=0.8, nome="o velhinho dorme"); poe(P("12.7a", 0.82), toc(200, 0.12, 1.3), -11, nome="cai do outro lado")
for k in range(16): poe(P("12.7b", 0.05 + 0.03 * k + 0.02 * _RT.random()), talher(900 + 700 * _RT.random(), 0.16), -13 + 3 * _RT.random(), pan=-0.4 + 0.8 * _RT.random(), nome="as latas saem voando")
poe(P("12.7c", 0.47), esfrega(0.3, 4, (150, 1500)), -10, nome="um lençol"); poe(P("12.7c", 0.98), vento(0.5, 300, 2600), -13, nome="o vento leva")
poe(P("12.8", 0.05), catraca(30, 1.4, 300), -14, nome="o guindaste"); poe(P("12.8", 0.3), tum(70, 0.4, 0.12), -9, nome="entra na ponte")
# os parafusos
poe(P("12.9a", 0.62), talher(1500, 0.5), -9, nome="um parafuso treme", heroi=True); zune(P("12.9a", 0.62), P("12.9b", 0.0), -15); zune(P("12.9b", 0.0), P("12.10", 0.0), -12, 1300); zune(P("12.10", 0.0), P("12.10", 4.4), -10, 1150, 0.3); zune(P("12.10", 4.3), P("12.12", 0.6), -19, 1150, 0.0)
poe(P("12.10", 0.5), vento(2.6, 250, 2600), -12, nome="rente à viga"); poe(P("12.10", 1.9), catraca(16, 1.1, 300), -15, pan=0.5, nome="passa a roda do guindaste")
for s12 in (4.70, 4.92, 5.20, 5.60): poe(P("12.10", s12), toc(1200, 0.05, 0.6), -13, nome="um por um")
# as pernas acabam
for s12 in (0.1, 0.35, 0.65, 1.0): poe(P("12.12", s12), passo(0.75), -11, nome="os passos espaçam")
poe(P("12.12", 1.25), esfrega(0.2, 6, (250, 2200)), -12, nome="tropeça")
for k in range(5): poe(P("12.12", 0.5 + 0.72 * k), respira(0.62, 1.4), -13, nome="fôlego")
poe(P("12.13", 0.35), toc(230, 0.1, 1.1), -14, nome="mão no joelho")
zunchave(P("12.14a", 0.25), P("12.14c", 0.4), -15); poe(P("12.14a", 1.2), talher(1700, 0.5), -12, nome="em pé")
for s12 in (0.08, 0.59): poe(P("12.14b", s12), faixa(borracha(300, 420, 0.2), 120, 2200), -10, nome="tranco", heroi=True); poe(P("12.14b", s12 + 0.04), esfrega(0.2, 9, (300, 3000)), -13, nome="a bota risca")
# ela entendeu
trilha("313846f581", P("12.14c", 0.42), P("12.16", 0.60), 8.0, M + 8, 0.4, 0.05); zunchave(P("12.15", 0.1), P("12.16", 0.62), -17); poe(P("12.15", 0.2), sopro(0.4), -14, nome="ergue a chave"); poe(P("12.16", 0.2), esfrega(0.24, 5, (300, 2000)), -17, nome="o calcanhar")
# nada no chão: silêncio, e o voo
poe(P("12.16v", 0.10), vento(2.45, 160, 2400, 0.8), -11, nome="ela voa"); poe(P("12.16v", 1.7), apito(420, 900, 0.8, vib=0.01), -21, nome="mergulha no ímã")
clang(P("12.17", 0.06), 2, 0.8); poe(P("12.17", 0.06), tum(52, 0.9, 0.3), -4, nome="clang", heroi=True)
for k in range(6): poe(P("12.17", 0.12 + 0.07 * k), toc(180 + 25 * k, 0.16, 1.4), -15, pan=-0.5 + 0.2 * k, nome="portas de geladeira")
poe(P("12.17", 0.58), esfrega(0.2, 4, (150, 1400)), -14, nome="o casaco no sofá"); poe(P("12.17", 0.6), mola(170, 0.4, 0.25), -17, nome="o casaco no sofá")
for k in range(5): poe(P("12.18", 0.1 + 0.3 * k), faixa(borracha(220, 190, 0.3), 90, 1700), -20 - k, nome="balança")
for s12 in (0.14, 0.24): poe(P("12.19a", s12), faixa(borracha(440, 330, 0.12), 350, 2600), -11, nome="quá")
poe(P("12.19b", 0.12), toc(1800, 0.05, 0.4), -7, nome="todos os olhos", heroi=True); susto_geral(P("12.19b", 0.2), -10)
