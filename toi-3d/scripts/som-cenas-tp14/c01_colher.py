# Cena 1 (0–25,8 s): a colher treme, voa e gruda. A sala disfarça; a música some quando a mão dele chega na portinha.
SAI, TEC1 = 0.62, Q("1.1") - 0.4
cama(CANT, 0.0, 25.85, -25, ent=0.02, sai=0.1)
for k in range(13): poe(0.03 + 0.56 * (k / 13) ** 0.8, talher(2450 + 160 * (k % 2), 0.07), -17 + 0.7 * k, nome="a colher treme")
poe(0.1, mola(210, 0.5, 0.25), -15, nome="a gelatina"); poe(SAI, talher(3100, 0.3), -7, nome="a colher parte"); poe(SAI, vento(0.35, 700, 4200, 0.25), -10, nome="a colher parte")
poe(SAI + 0.12, vento(TEC1 - SAI - 0.1, 260, 3600, 0.86, 1.2), -7, nome="o voo")
for k in range(16): u = k / 15; poe(SAI + 0.2 + (TEC1 - SAI - 0.3) * u ** 0.8, vento(0.09, 900, 3000), -14 + 5 * u, pan=0.7 * (-1) ** k * (1 - u), nome="a colher gira")
poe(1.15, vento(0.3, 400, 2600), -12, pan=-0.7, nome="passa a dona Nora"); poe(1.5, vento(0.3, 400, 2600), -12, pan=0.7, nome="passa o Teo")
tec(TEC1, -1); chacoalha(TEC1 + 0.03, 0.7, 11, -13)
trilha(TANGO, TEC1 + 0.35, Q("1.3") - 0.25, 0.0, M + 9, 0.1, 0.12)
# olhando para o teto: cada um com um pretexto
a = Q("1.2", "teto"); assobia(Q("1.2") + 1.35, [(0, 0, 0.16), (0.2, 4, 0.12), (0.36, 2, 0.3)], -17, -0.4); assobia(a + 0.02, [(0, 7, 0.14), (0.16, 5, 0.1), (0.3, 4, 0.2)], -19, 0.4)
poe(Q("1.3") - 0.24, vento(0.3, 300, 1800), -13, nome="ele vira"); chacoalha(Q("1.3") - 0.12, 0.45, 9, -11)
N1 = Q("1.4"); poe(N1 + 0.42, faixa(np.concatenate([tum(210, 0.1), tum(150, 0.14)]), 90, 1300), -11, pan=0.3, nome="engole seco"); poe(N1 + 0.52, sininho(NOTA(14), 0.3), -20, nome="sorriso")
trilha(TANGO, N1 + 0.75, Q("1.8") - 0.1, 7.2, M + 7, 0.2, 0.2)
# do teto: a pá do ventilador
for k in range(5): poe(Q("1.5") - 0.05 + 0.36 * k, vento(0.3, 90, 700), -14, pan=0.4 * (-1) ** k, nome="a pá passa")
P6 = Q("1.6") - 0.1 + 0.42; poe(P6, faixa(estalo(0.05, 700, 6000, 0.01), 700, 6000), -8, nome="tira a colher"); poe(P6, talher(2900, 0.4), -9, nome="tira a colher"); poe(P6 + 0.28, esfrega(0.4, 13, (1800, 6000)), -14, pan=0.3, nome="limpa na manga")
SM = Q("1.7", "de") + 0.35 - 0.14
for k in range(5): poe(SM + 0.07 * k, apito(1500 - 120 * k, 420, 0.13), -13, pan=-0.6 + 0.3 * k, nome="somem da janela")
poe(SM + 0.45, toc(520, 0.08), -16, pan=0.5, nome="a cabeça na floreira")
poe(Q("1.8") + 0.1, mastiga(4, 0.17), -15, nome="mastiga")
# a portinha
R9 = Q("1.9", "robo"); range_ = lambda t, db: poe(t, faixa(borracha(900, 1500, 0.22), 700, 5000), db, nome="a dobradiça"); range_(R9 - 0.1, -12); poe(R9 + 0.1, clique(), -4, nome="a portinha bate", heroi=True)
poe(R9 + 0.12, catraca(26, 1.0, 1500), -15, nome="engrenagens"); poe(Q("1.10") - 0.1, catraca(30, 1.4, 1500), -15, nome="engrenagens")
trilha(TANGO, R9 + 0.35, Q("1.10", "descobrir"), 14.4, M + 6, 0.15, 0.5)
poe(Q("1.10", "descobrir"), borracha(160, 420, 0.75), -13, nome="a mão chega perto")
S11 = Q("1.11") - 0.14; susto_geral(S11 - 0.02, -5)
for k in range(6): poe(S11 + 0.05 + 0.035 * k, tum(130 + 14 * k, 0.12, 0.04), -13, pan=0.8 - 0.32 * k, nome="os bancos")
for k in range(4): poe(S11 + 0.45 + 0.42 * k, tum(62, 0.2, 0.06, 0.05), -9 + k, nome="coração")
C12 = Q("1.12") - 0.12; poe(C12 + 0.55, esfrega(0.5, 9, (1600, 5200)), -13, nome="coça a orelha")
for k in range(4): poe(C12 + 0.72 + 0.06 * k, respira(0.95, 1 + 0.2 * k), -9 - k, pan=0.3 * (k - 1.5), nome="a sala solta o ar")
for k in range(5): poe(C12 + 0.95 + 0.05 * k, tum(120 + 12 * k, 0.1, 0.03), -17, pan=0.7 - 0.3 * k, nome="sentam")
trilha(TANGO, C12 + 1.2, 25.75, 0.0, M + 7, 0.15, 0.1)
