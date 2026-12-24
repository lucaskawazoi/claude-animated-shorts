# Cena 20 (1126,70–1219,72 s): chuva de bola, cisnes, nove a zero; e as sete notas inteiras. A sétima é o dó que o filme deve desde o começo: nada toca junto com ela, só os fios.
CRU[0] = 2
RIO20 = lambda a, b, db=-26: (cama("1df69976be", a, b, db, 90, 3600, ent=0.1, sai=0.2), cama("7f2e85d852", a, b, db - 4, 60, 700, ent=0.1, sai=0.2))
RIO20(1126.7, 1219.7); poe(1127.4, vento(1.6, 160, 1100, 0.5), -15, nome="o teto do ônibus, do alto")
for k, a in enumerate((1131.0, 1131.62)): B(a, "f5ebde1f16", -9 + k, corta=0.6, some=0.25, tom=1.5, pan=0.5 - k); quica(a + 0.01, 210, -10, 0.5 - k)
R20 = np.random.default_rng(20)
for k in range(24): a = 1131.95 + 6.2 * (k / 23) ** 0.8 + 0.1 * R20.random(); p = 1.6 * R20.random() - 0.8; poe(a, faixa(ruido(0.22), 350, 3600) * np.exp(-T(0.22) / 0.06), -13 - 3 * (k % 3 > 0), pan=p, nome="ploc"); k % 3 == 0 and quica(a + 0.02, 170 + 50 * R20.random(), -14, p)
trilha("d2bae705d0", 1131.6, 1138.9, 0.0, M + 7, 0.1, 0.2)
for a in (1133.6, 1134.32, 1135.04, 1135.76, 1136.48): poe(a, vento(0.32, 500, 2800, 0.4), -9, pan=-0.4, nome="o Caio arremessa")
for k in range(4): poe(1135.2 + 0.5 * k, tum(240, 0.09, 0.025, 0.5), -13, pan=0.6 - 0.3 * k, nome="passa a bola")
# os cisnes: o pedal range até ele parar
for k in range(9): poe(1138.95 + 1.15 * k, borracha(300 + 30 * (k % 2), 420 + 40 * (k % 2), 0.4), -14 + 0.25 * min(k, 6), pan=0.6 - 0.07 * k, nome="o pedal range"); poe(1139.5 + 1.15 * k, faixa(ruido(0.45), 220, 1500) * np.hanning(int(0.45 * SR)), -17, pan=0.5 - 0.06 * k, nome="a pá na água")
trilha("8ddcbf40ac", 1140.2, 1149.2, 12.0, M + 6, 1.0, 0.4)
for k in range(4): poe(1149.65 + 0.52 * k, sopro(0.3), -13, pan=-0.1, nome="ele arfa")
# 1152,95 a 1155: só respiração
for a in (1153.1, 1154.1): poe(a, respira(0.8, 1.4), -20, nome="respira")
poe(1156.0, vento(0.5, 200, 800), -20, nome="o rio"); poe(1158.6, tum(70, 0.35, 0.1, 0.2), -12, nome="nove a zero"); poe(1162.2, tum(60, 0.4, 0.12, 0.2), -13, nome="devia")
range_(1163.35, 0.6, -12, "677d519cb0", 1.3, 0.1); poe(1163.4, faixa(ruido(0.2), 400, 2600) * np.hanning(int(0.2 * SR)), -13, nome="chega para o lado"); poe(1164.2, tum(140, 0.16, 0.05, 0.5), -10, nome="embarca"); poe(1164.75, toc(420, 0.12, 1.2), -9, nome="o pé no pedal")
for a in (1165.9, 1166.1, 1166.62, 1166.72): poe(a, toc(400 + 60 * (a > 1166.05), 0.09, 1.1), -13, pan=-0.3 if a in (1165.9, 1166.62) else 0.3, nome="fora de ritmo")
for k in range(9): poe(1167.15 + 0.5 * k, toc(430, 0.1, 1.2), -13 - 0.4 * k, nome="juntos"); poe(1167.16 + 0.5 * k, xilo(NOTA((0, 4, 7)[k % 3]), 0.25), -18, nome="juntos")
trilha("c5f1b6e6de", 1167.2, 1188.3, 0.0, M + 5, 0.8, 0.8)
poe(1180.7, borracha(240, 420, 0.75), -14, nome="torce a manga"); poe(1180.75, faixa(ruido(0.7), 600, 3600) * np.hanning(int(0.7 * SR)), -16, nome="torce a manga")
for a in (1181.45, 1181.75, 1182.1): poe(a, sininho(1500 + 200 * (a > 1181.6), 0.2), -17, nome="pinga")
B(1185.85, "e303176813", -14, corta=2.2, some=0.5); poe(1187.9, borracha(200, 330, 0.25), -14, nome="o nó que já estava dado")
# o Gil: atrasado
poe(1188.95, passo(1.0), -12, nome="passo"); poe(1189.45, passo(1.05), -12, nome="passo"); range_(1189.7, 0.4, -14, "677d519cb0", 1.2, 0.1)
for k in range(5): poe(1190.25 + 0.4 * k, abafa(toc(1100 - 200 * (k % 2), 0.08, 0.6), 1200), -12, pan=0.2, nome="tique-taque debaixo d'água")
for k in range(5): poe(1192.95 + 0.2 * k, faixa(ruido(0.12), 500, 3200) * np.hanning(int(0.12 * SR)), -14, nome="sacode o relógio")
nasce(1193.75, 7, -9); fio(1193.8, 2.4, -17, -5, ent=0.4, sai=0.5)
# a beira: os dois
for k, a in enumerate((1197.3, 1197.75, 1198.1)): poe(a, passo(1.1), -14, nome="passo molhado"); poe(a, faixa(ruido(0.12), 400, 2600) * np.exp(-T(0.12) / 0.04), -17, nome="passo molhado")
poe(1198.5, tum(130, 0.16, 0.05, 0.4), -13, nome="senta"); poe(1203.2, sopro(0.9), -13, nome="ela respira fundo")
# as sete notas
for i, (a, d) in enumerate(((1206.6, 0.55), (1207.24, 0.55), (1207.88, 1.05), (1209.08, 0.55), (1209.71, 0.55), (1210.35, 1.15))): poe(a, canta(MELODIA[i], d, MELODIA[i - 1] if i else None, sala=0.45), -4, heroi=True, nome="a Lia canta"); poe(a, sininho(NOTA(MELODIA[i] + 12), 0.8), -19, nome="uma bola acende")
poe(1211.6, sopro(0.85), -13, nome="ela respira; ele quase levanta"); poe(1211.7, faixa(ruido(0.25), 400, 2200) * np.hanning(int(0.25 * SR)), -18, nome="ele quase levanta")
poe(1212.6, canta(SETIMA, 5.3, -1, sala=0.6), -2, heroi=True, nome="A SÉTIMA NOTA")
for k, (n, d) in enumerate(((-24, 0.55), (-12, 0.9), (-5, 1.3), (4, 1.8), (7, 2.4))): poe(1212.6 + d, zumbe(6.6 - d, n, ent=1.2, sai=1.6), -15 - k, pan=(0, -0.4, 0.4, -0.2, 0.2)[k], nome="o mundo responde")
poe(1213.15, vento(1.6, 240, 2800, 0.5), -12, nome="a luz corre pela água")
for k in range(26): u = k / 25; poe(1213.2 + 3.0 * u, sininho(NOTA((0, 4, 7, 12, 16, 19, 24)[(k * 3) % 7] + 12), 0.5), -19, pan=0.8 * np.sin(k * 2.2), nome="uma bola acende")
for k in range(5): poe(1214.1 + 0.45 * k, sininho(NOTA((0, 4, 7, 12, 16)[k]), 0.8), -15, pan=-0.6 + 0.3 * k, nome="uma lanterna na margem")
for k in range(24): u = (k / 23) ** 0.7; poe(1214.2 + 5.0 * u, toc(900 + 26 * k, 0.05, 0.7), -15 + (k % 3), pan=0.8 * np.sin(k * 2.4), nome="uma janela acende")
CRU[0] = False
