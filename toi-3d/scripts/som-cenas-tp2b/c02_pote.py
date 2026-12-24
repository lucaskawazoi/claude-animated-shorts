# Cena 2 (35,6–74,03 s): a cantina. Som seco e perto; a graça vem do silêncio depois do esforço. No banheiro, só a água.
CANT = "8d734490b0"
B(35.6, "0a17feefc2", -30, corta=0.1); poe(35.62, vento(0.8, 300, 2600, 0.35), -13, nome="abre em íris"); cama(CANT, 35.75, 40.02, -25, ent=0.6, sai=0.03)
range_(36.9, 0.5, -11, "bdae4c79b6", 1.7, 0.2); poe(36.2, borracha(170, 400, 1.6), -17, nome="força"); poe(37.75, sopro(0.3), -14, nome="solta o ar")
B(38.94, "fb31fe4723", -12, corta=0.35, some=0.1); poe(39.3, toc(900, 0.06), -14, nome="ponto")
for k in range(12): poe(40.04 + 0.186 * k, toc(700 + 60 * (k % 3), 0.05, 0.8), -9, pan=0.5 * (-1) ** k, nome="um ano"); poe(40.05 + 0.186 * k, vento(0.12, 600, 3000), -17, nome="um ano")
poe(42.3, sininho(NOTA(7), 0.5), -18, nome="o pote igual"); cama(CANT, 42.76, 46.6, -27, ent=0.05, sai=0.03); cama(CANT, 46.6, 48.62, -27, ent=0.03, sai=0.05)
poe(42.95, apito(2300, 2350, 0.12, vib=0.05), -13, nome="apito"); poe(43.12, apito(2300, 2350, 0.3, vib=0.05), -12, nome="apito"); B(43.3, "60791619e7", -8, corta=1.0, some=0.1, tom=0.8); poe(43.4, borracha(130, 260, 0.9), -14, nome="a professora puxa"); poe(44.36, tum(62, 0.5, 0.14, 0.35), 0, heroi=True, nome="a pedra volta"); B(44.36, "c54bf9c99d", -6, corta=0.6)
poe(45.4, sininho(NOTA(2), 0.5), -20, nome="xadrez"); poe(45.84, toc(780, 0.14), -8, heroi=True, nome="o peão cai"); poe(45.96, toc(700, 0.1), -14, nome="rola"); poe(46.05, toc(660, 0.1), -18, nome="rola"); B(46.05, "eface3c1db", -15, de=0.3, corta=0.45, some=0.1)
poe(46.62, esfrega(0.42, 8, (700, 4000)), -11, nome="pano"); poe(47.1, mola(320, 0.4), -10, nome="ponta-cabeça"); poe(47.6, borracha(260, 900, 0.42), -10, nome="o Teo puxa"); poe(48.0, borracha(900, 300, 0.12), -13, nome="volta")
# o sonho acende e apaga
poe(48.55, acorde([(0, NOTA(7)), (0.12, NOTA(12)), (0.24, NOTA(16)), (0.36, NOTA(19))], 1.3), -14, nome="ele fecha os olhos"); poe(48.7, vento(0.4, 400, 3000, 0.8), -13, nome="acende")
B(49.02, "772a90e25c", -9, corta=1.32, some=0.02); B(49.04, "545f8f5e9f", -9, corta=1.3, some=0.02); B(49.05, "335b9cb4be", -11, corta=1.2, some=0.02)
cama(CANT, 50.36, 51.0, -24, ent=0.01, sai=0.02); B(50.45, "945e0d9ade", -13, de=0.2, corta=0.5); poe(50.62, toc(300, 0.1, 1.5), -14, nome="ninguém olhou")
# o tubo
trilha("7079b8db22", 51.0, 53.04, 0.0, M + 5, 0.05, 0.02); poe(51.1, borracha(300, 460, 0.5), -14, nome="aperta"); poe(51.7, borracha(320, 620, 0.6), -12, nome="aperta mais"); poe(52.4, borracha(360, 1100, 0.7), -10, nome="o tubo aguenta")
B(53.12, "bb8521fde3", 0, heroi=True); poe(53.12, estalo(0.07, 700, 6000), -5, heroi=True, nome="a tampa voa"); B(53.28, "48c9376988", -6, corta=0.6); poe(53.36, faixa(tum(150, 0.2), 60, 1400), -10, nome="na cara")
poe(53.95, toc(520, 0.1), -15, nome="round"); poe(54.54, borracha(300, 520, 0.35), -13, nome="o tubo enche o peito"); poe(54.95, sininho(1900, 0.4), -15, nome="gongo"); poe(55.12, sininho(1900, 0.4), -16, nome="gongo")
# o Teo filma
cama(CANT, 55.6, 59.6, -26, ent=0.02, sai=0.05); poe(55.62, np.concatenate([sininho(1900, 0.09), np.zeros(2400), sininho(1900, 0.12)]), -13, nome="grava"); poe(56.9, faixa(borracha(170, 420, 1.2), 900, 3400), -15, pan=0.2, nome="a força no celular")
poe(58.3, borracha(180, 520, 0.5), -13, nome="força"); poe(58.85, apito(700, 1500, 0.14), -11, nome="a mão escorrega"); poe(58.9, esfrega(0.14, 5, (1500, 6000)), -12, nome="a mão escorrega"); B(59.1, "e6df57ce78", -14, corta=0.35)
# a Duda
range_(59.75, 0.4, -19, tom=1.4); anda(60.0, 60.7, 3, -15); poe(61.1, sininho(NOTA(14), 0.5), -18, nome="só ela na fila"); B(62.0, "95ef254644", -11, corta=0.7)
poe(63.35, estalo(0.02, 1500, 6000), -20, nome="boca")
B(64.62, "89e82501f1", -12, de=0.2, corta=0.6, some=0.1); poe(65.2, faixa(ruido(0.16), 900, 5200) * np.hanning(int(0.16 * SR)), -7, nome="pelo nariz"); poe(65.42, faixa(ruido(0.12), 900, 5200) * np.hanning(int(0.12 * SR)), -9, nome="pelo nariz")
poe(65.6, faixa(ruido(0.22), 700, 7000) * np.exp(-T(0.22) / 0.05), -6, heroi=True, nome="o suco espirra"); B(65.84, "eface3c1db", -5, de=0.1, corta=1.7, some=0.5, tom=0.94)
trilha("c27f926899", 66.8, 69.38, 0.5, M + 8, 0.25, 0.02); poe(67.0, acorde([(0, NOTA(7)), (0.18, NOTA(12)), (0.36, NOTA(16))], 1.2), -19, nome="a melhor parte")
# o banheiro: a porta corta a música
B(69.44, "37738498f2", -3, pico_em=0.22, heroi=True); poe(69.95, sopro(0.4), -17, nome="o sorriso cai"); poe(70.24, apito(900, 1300, 0.16, vib=0.03), -15, nome="o registro"); poe(70.36, apito(1000, 1250, 0.12, vib=0.03), -16, nome="o registro")
agua(70.45, 74.05, -13, ent=0.12, sai=0.03); poe(71.3, faixa(tum(130, 0.25), 60, 900), -14, nome="senta no chão"); poe(72.5, respira(0.5, 2.2), -9, nome="uma respiração"); poe(73.02, faixa(respira(0.35, 3.0), 200, 1600), -12, nome="soluço")
# trilha de pizzicato: anda com a piada e para antes de cada batida
trilha("d2bae705d0", 39.9, 42.28, 0.0, M + 8, 0.1, 0.03); trilha("d2bae705d0", 42.8, 44.3, 8.0, M + 8, 0.05, 0.02); trilha("d2bae705d0", 44.9, 45.78, 24.0, M + 7, 0.05, 0.02); trilha("7079b8db22", 46.6, 48.05, 4.0, M + 8, 0.03, 0.05); trilha("6bf2554c6e", 55.62, 58.2, 0.0, M + 7, 0.05, 0.02)

# a aranha do banheiro: desce no fio, assusta com o soluço, oferece o lencinho (quase nada)
poe(71.4, apito(1500, 820, 0.42, vib=0.01), -25, pan=0.4, nome="a aranha desce"); poe(72.4, mola(900, 0.16), -23, pan=0.4, nome="a aranha se assusta"); poe(73.0, sininho(NOTA(24), 0.35), -23, pan=0.3, nome="o lencinho")
