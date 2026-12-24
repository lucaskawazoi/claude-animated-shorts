# Cena 15 (828,33–916,2 s): a festa pula, a ponte dobra, ele segura; um milhão de fios; a mãe na corda, e a dança dos dois. Mesma ferragem e mesmo peso da cena 1.
CRU[0] = 2
# a festa: em cima, pisada e grito; embaixo, a ferragem geme no mesmo compasso
B(828.45, "151aa8e70c", -15, corta=1.7, some=0.2, pan=0.3)
cama("28f3c03443", 829.6, 845.7, -29, ent=0.3, sai=0.03); trilha("2f07adb31a", 830.2, 845.68, 16.0, M + 5, 0.3, 0.03)
for k in range(25): X = 830.9 + 0.6 * k; X < 845.3 and (poe(X, tum(62, 0.3, 0.09, 0.5), -13 - 3 * (k > 8), nome="três mil pulam"), poe(X + 0.02, faixa(ruido(0.16), 180, 1500) * np.exp(-T(0.16) / 0.04), -16, nome="três mil pulam"))
for a in (832.1, 832.7, 833.3): geme(a, 0.5, -9, 0.5); poe(a + 0.12, faixa(ruido(0.4), 1800, 7000) * np.exp(-T(0.4) / 0.12), -21, nome="pó de ferro")
B(836.1, "e597d12a19", -12, corta=0.5, some=0.15); cama("f8ac6844f2", 834.9, 841.0, -29, 70, 900, ent=0.3, sai=0.1)
poe(837.5, esfrega(0.5, 7, (1900, 5200)), -14, nome="dedo no vidro"); poe(838.1, esfrega(0.4, 7, (1900, 5200)), -14, nome="dedo no vidro")
# o parafuso da noite cinco
poe(841.0, catraca(7, 0.6, 1500), -9, nome="gira sozinho"); poe(842.08, sininho(1650, 0.6), -5, heroi=True, nome="cai um"); poe(842.32, sininho(1900, 0.35), -12, nome="quica"); poe(842.59, catraca(4, 0.3, 1400), -11, nome="outro"); poe(842.95, sininho(1450, 0.6), -7, heroi=True, nome="cai outro"); range_(843.4, 1.8, -13, "b5fa40a917", 0.55, 0.3)
B(845.72, "88291b954a", 1, corta=0.9, tom=0.6, heroi=True); poe(845.72, tum(36, 1.4, 0.42, 0.4), 5, heroi=True, nome="A PONTE DOBRA"); B(845.74, "7fc0f6f460", -5, corta=1.6, some=0.6); geme(845.8, 1.4, -7, 0.42)
poe(846.4, ohh(0.9, 330, 420, 260, 14), -10, nome="susto da festa")
for k in range(8): poe(846.5 + 0.07 * k, toc(1500 - 60 * k, 0.05, 0.4), -14, pan=-0.6 + 0.15 * k, nome="copos escorregam")
B(847.45, "db7eed0825", -10, corta=2.6, some=0.5); cama("d73036a5fb", 847.4, 852.3, -24, ent=0.05, sai=0.3)
trilha("82e493d547", 847.6, 855.7, 6.0, M + 1, 0.2, 0.03)
B(849.2, "0a191f18a2", -13, corta=1.3, some=0.15); poe(851.0, faixa(ruido(0.14), 500, 3000) * np.hanning(int(0.14 * SR)), -13, nome="guarda no bolso")
cama("f8ac6844f2", 852.3, 855.75, -25, 70, 900, ent=0.02, sai=0.03); poe(852.6, tum(190, 0.1), -14, nome="empurra, educado"); poe(853.77, tum(95, 0.28, 0.08, 0.6), -5, nome="ombro na porta"); poe(853.8, toc(240, 0.12, 1.6), -10, nome="ombro na porta"); poe(854.2, tum(85, 0.3, 0.09, 0.6), -3, nome="ombro na porta"); range_(854.2, 0.8, -12, "b5fa40a917", 0.8, 0.5)
# pula para baixo; dois cabos
poe(855.9, vento(0.6, 180, 2600, 0.45), -6, nome="pula"); poe(856.0, borracha(170, 260, 0.2), -13, nome="pula"); poe(856.53, toc(300, 0.14, 1.6), -4, heroi=True, nome="pousa na tábua"); poe(856.55, tum(110, 0.2), -6, nome="pousa na tábua")
for k, a in enumerate((857.21, 857.4, 857.57, 857.72)): poe(a, estalo(0.05, 1800, 9000, 0.005), -9 + k, pan=-0.3 + 0.2 * k, nome="fio do cabo")
B(857.83, "36e0bec58c", 1, heroi=True, corta=0.7, some=0.3); poe(857.83, sininho(420, 0.8), -8, nome="rompe"); poe(858.2, vento(0.5, 300, 4200, 0.35), -4, pan=0.6, nome="chicote"); poe(858.35, estalo(0.08, 1200, 9000, 0.01), -3, heroi=True, nome="CHICOTE")
trilha("2f07adb31a", 857.85, 864.4, 7.0, M + 5, 0.03, 0.02)
poe(859.5, vento(0.4, 260, 3600, 0.5), -3, pan=-0.5, nome="raspa por cima"); poe(860.6, vento(0.4, 400, 3000, 0.5), -8, pan=0.6, nome="vem outro")
for k in range(8): poe(861.1 + 0.185 * k, toc(700 + 30 * k, 0.07, 0.8), -8, pan=-0.5 + 0.14 * k, nome="corre no aço"); poe(861.1 + 0.185 * k, sininho(900 + 60 * k, 0.2), -17, pan=-0.5 + 0.14 * k, nome="corre no aço")
poe(862.4, vento(0.35, 300, 1800, 0.6), -9, nome="salta"); poe(862.79, tum(80, 0.3, 0.09, 0.4), -2, heroi=True, nome="em pé no pilar")
poe(863.75, vento(0.6, 200, 900, 0.8), -9, nome="abre os braços"); poe(864.42, tum(34, 1.3, 0.4, 0.3), 6, heroi=True, nome="E SEGURA"); B(864.42, "7fc0f6f460", -4, corta=0.95, some=0.3); geme(864.5, 1.0, -8, 0.45)
# um milhão: tudo cala, e a luz canta
poe(865.5, vento(3.4, 160, 2600, 0.7), -10, nome="eles chegam")
trilha("1f8090057f", 865.5, 880.0, 0.0, M + 9, 0.05, 1.4)
for k, n in enumerate((-22, -10, -5, 2, 6)): fio(865.5 + 0.75 * k, 5.6 - 0.75 * k + 9.0, -15 - k, n, pan=(0, -0.5, 0.5, -0.25, 0.25)[k], ent=1.2, sai=2.0)
Rm = np.random.default_rng(15)
for k in range(60): u = k / 59; poe(866.2 + 4.4 * u ** 0.75, sininho(NOTA((2, 6, 9, 14, 18, 21, 26)[Rm.integers(7)] + 12), 0.5), -20 + 3 * u, pan=1.7 * Rm.random() - 0.85, nome="um milhão")
poe(870.7, vento(1.2, 300, 5200, 0.3), -8, nome="a noite vira dia"); poe(870.72, acorde([(0, NOTA(2)), (0.05, NOTA(9)), (0.1, NOTA(14)), (0.16, NOTA(18))], 1.6), -8, heroi=True, nome="A NOITE VIRA DIA")
# a corda, a chave, as mãos, o rosto
B(873.0, "e303176813", -14, corta=1.6, some=0.4)
for a in (875.0, 876.6, 877.7): poe(a, catraca(4, 0.32, 2100), -13, nome="a chave trabalha")
poe(878.3, sininho(NOTA(14), 0.9), -16, nome="as mãos dela")
# 880,6 a 881,2: silêncio
poe(882.55, tum(48, 0.7, 0.2, 0.3), -3, nome="mais um palmo"); geme(882.6, 0.9, -9, 0.6); poe(882.9, borracha(140, 230, 0.6), -13, nome="mais um palmo")
trilha("8ddcbf40ac", 883.3, 893.0, 12.0, M + 5, 0.4, 0.3); cama("25c45473f3", 884.9, 889.9, -27, ent=0.05, sai=0.2)
for a in (885.0, 885.55, 886.5, 887.05, 888.1, 888.65): poe(a, catraca(4, 0.34, 2100), -15, pan=0.2, nome="há quinze anos")
poe(885.6, apito(NOTA(7) / 2, NOTA(9) / 2, 0.3), -21, nome="ela assobia"); poe(886.0, apito(NOTA(9) / 2, NOTA(5) / 2, 0.35), -21, nome="ela assobia")
for k, a in enumerate((886.9, 887.8, 888.9, 889.4)): B(a, "68eea9b992", -20, corta=0.9, some=0.3, pan=(-0.5, 0.5, -0.3, 0.3)[k], tom=0.8)
poe(892.5, sopro(0.35), -13, nome="sopra a franja")
# a dança: sol e dó são a corda dela
trilha("2f07adb31a", 893.35, 905.95, 7.0, M + 6, 0.05, 0.03)
geme(893.5, 0.7, -10, 0.55); poe(894.4, catraca(6, 0.42, 2100), -8, nome="ela aperta")
poe(895.55, estalo(0.05, 1500, 8000, 0.006), -7, nome="escapa"); poe(895.58, sininho(1850, 0.4), -8, nome="escapa"); poe(896.45, sininho(2100, 0.3), -9, pan=-0.3, nome="quica")
poe(897.1, vento(0.2, 400, 2600), -10, nome="o chute"); poe(897.22, toc(620, 0.12, 1.1), -3, heroi=True, nome="CHUTA"); poe(897.25, apito(900, 2100, 0.9, vib=0.05), -17, pan=0.4, nome="o parafuso voa")
poe(899.42, tum(260, 0.12, 0.03, 0.6), -3, heroi=True, nome="na palma da mão"); poe(900.3, sininho(1200, 0.25), -11, nome="encaixa"); poe(900.42, catraca(4, 0.24, 2100), -9, nome="aperta")
poe(900.95, vento(0.45, 260, 3600, 0.45), -5, pan=0.5, nome="o cabo por cima"); poe(903.0, tum(170, 0.14, 0.04, 0.6), -4, heroi=True, nome="pega no ar"); B(903.02, "d4ae73b33c", -11, corta=0.5, some=0.15)
dois_nos(903.7, 904.28, -5, 0.9)
poe(904.87, tum(40, 1.0, 0.3, 0.3), 2, heroi=True, nome="A PONTE SOBE"); geme(904.9, 0.8, -8, 0.7); poe(904.9, borracha(120, 360, 0.75), -9, nome="a ponte sobe")
# a margem grita
B(906.0, "545f8f5e9f", -11, corta=5.6, some=2.4); poe(906.0, ohh(1.6, 260, 420, 400, 16), -10, nome="três mil gritam"); poe(906.1, sininho(NOTA(24), 0.7), -16, nome="ganhando")
for k in range(5): poe(907.4 + 0.5 * k, vento(0.3, 700, 3200), -19, pan=0.6 * (-1) ** k, nome="bonés no ar")
poe(910.2, sopro(0.3), -13, pan=-0.25, nome="ele sopra"); poe(910.55, sopro(0.3), -14, pan=0.25, nome="ela sopra")
# 911,6 a 913,5: quase silêncio, o quase sorriso
poe(912.9, sininho(NOTA(12), 0.9), -19, nome="quase"); poe(914.04, sininho(1650, 0.5), -9, nome="o último parafuso"); poe(915.7, faixa(ruido(0.14), 500, 3200) * np.hanning(int(0.14 * SR)), -12, nome="no bolso"); poe(915.94, tum(230, 0.09, 0.025, 0.3), -10, nome="tapinha no bolso")
CRU[0] = False
