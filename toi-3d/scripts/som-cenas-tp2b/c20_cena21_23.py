# Cenas 21 a 23 (1219,72–1307,37 s): os dois nós voltam na bota dela e na de bronze; as pedras voltam para a mochila; uma porta espera; a bola cai.
CRU[0] = 2
cama("1df69976be", 1219.7, 1232.9, -27, 90, 3400, ent=0.05, sai=0.2); trilha("c27f926899", 1219.6, 1232.7, 0.5, M + 8, 0.8, 0.4)
B(1220.7, "e303176813", -16, corta=1.8, some=0.5); poe(1222.4, sininho(1650, 0.4), -13, nome="o parafuso que faltava"); poe(1222.98, sopro(0.25), -14, nome="sopra a franja"); poe(1223.85, tum(230, 0.09, 0.025, 0.3), -11, nome="no bolso")
for k in range(4): poe(1224.4 + 0.5 * k, faixa(ruido(0.5), 220, 1700) * np.hanning(int(0.5 * SR)), -13, pan=-0.4 + 0.2 * k, nome="o campeão puxa quatro cisnes")
poe(1226.0, borracha(120, 210, 0.5), -15, nome="o campeão puxa quatro cisnes"); poe(1229.0, tum(120, 0.16, 0.05, 0.3), -14, nome="se abaixa"); dois_nos(1230.92, 1231.4, -8, 1.0); poe(1231.8, mola(300, 0.35, 0.25), -13, nome="a mão no topete")
# a televisão
for k in range(4): poe(1233.95 + 0.18 * k, toc(900 + 120 * k, 0.07, 0.7), -13, pan=-0.6 + 0.4 * k, nome="microfones")
for a in (1234.1, 1234.9, 1235.6): poe(a, estalo(0.05, 2500, 9000, 0.006), -15, pan=0.5, nome="clic da câmera")
B(1236.6, "2d06d94d24", -12, corta=1.2, some=0.4); poe(1238.05, sininho(NOTA(16), 0.8), -11, nome="o fio dele"); nasce(1238.05, 9, -14)
# o prefeito: quatro bonecos, a estátua, a bota
trilha("d2bae705d0", 1238.7, 1244.3, 24.0, M + 7, 0.2, 0.2)
for k, a in enumerate((1239.1, 1239.67, 1240.24, 1240.82)): poe(a, toc(520 + 50 * k, 0.12, 1.2), -10, pan=-0.3 + 0.2 * k, nome="de volta à mesa")
poe(1241.57, faixa(ruido(0.35), 400, 4200) * np.hanning(int(0.35 * SR)), -11, nome="o pano da maquete"); poe(1242.2, balao(0.5, 1.1), -18, nome="o topete no queixo")
B(1244.95, "f8d00a4f8a", -16, corta=1.2, some=0.3); poe(1244.6, sininho(NOTA(-12), 1.4), -14, nome="bronze"); poe(1247.05, xilo(NOTA(7), 0.8), -9, nome="dois nós de bronze"); poe(1247.5, xilo(NOTA(12), 0.9), -9, nome="dois nós de bronze"); poe(1247.05, sininho(NOTA(7), 0.7), -15, nome="dois nós de bronze"); poe(1247.5, sininho(NOTA(12), 0.9), -15, nome="dois nós de bronze")
# oito
cama("d9114b61ea", 1248.1, 1254.3, -28, 150, 5200, ent=0.05, sai=0.4); poe(1248.2, tum(150, 0.14, 0.04, 0.5), -9, nome="chute"); B(1248.52, "c6e9243ff5", -7, corta=0.8, some=0.3); poe(1249.1, trombone([(0, 0.3, 220, 208), (0.32, 0.55, 196, 150)], 0.9), -15, nome="o oitavo")
poe(1254.67, np.concatenate([estalo(0.05, 600, 5000, 0.01), faixa(ruido(0.25), 900, 6000) * np.exp(-T(0.25) / 0.07)]), -9, nome="o suco pelo nariz"); B(1254.9, "eface3c1db", -11, corta=1.0, some=0.3)
trilha("8ddcbf40ac", 1255.4, 1270.8, 0.0, M + 6, 0.6, 0.6); poe(1256.3, borracha(500, 820, 0.35), -14, nome="puxa a lã"); dois_nos(1258.45, 1258.9, -13, 1.5)
# as pedras voltam: a escada da cena 13, descendo e subindo
for k, (a, b) in enumerate(((1261.75, 1262.05), (1263.2, 1263.5), (1264.34, 1264.64))): poe(a, tum(210, 0.08, 0.02, 0.3), -13, nome="tapinha"); poe(b, tum(210, 0.08, 0.02, 0.3), -13, nome="tapinha"); poe(b + 0.1, xilo(NOTA((12, 7, 4)[k]), 0.6), -11, nome="uma pedra volta")
poe(1265.72, toc(560, 0.14, 1.4), -8, nome="a pedra na mochila"); poe(1265.74, faixa(rola(0.2), 200, 1800), -14, nome="a pedra na mochila"); poe(1266.6, borracha(130, 170, 0.5), -14, nome="não sai do chão"); poe(1267.6, borracha(150, 330, 0.55), -11, nome="a mochila sobe"); poe(1268.2, tum(100, 0.25, 0.08, 0.4), -8, nome="nas costas"); poe(1269.6, mola(380, 0.25), -17, nome="a Lia empurra")
# 22 · a porta nova
cama("0a17feefc2", 1270.6, 1280.3, -28, 160, 4600, ent=0.1, sai=0.5); poe(1271.0, sininho(NOTA(12), 0.5), -17, nome="a porta nova"); poe(1271.9, tum(90, 0.25, 0.08, 0.3), -15, nome="a porta nova")
for k in range(3): poe(1273.5 + 0.3 * k, passo(1.7), -20, nome="pequenininho")
for a in (1275.3, 1275.75): poe(a, faixa(ruido(0.12), 1800, 7000) * np.hanning(int(0.12 * SR)), -18, nome="a caneta risca")
poe(1276.25, vento(0.18, 900, 3000), -14, nome="a caneta pula"); poe(1276.4, faixa(ruido(0.12), 1800, 7000) * np.hanning(int(0.12 * SR)), -18, nome="a caneta risca"); poe(1279.4, faixa(ruido(0.2), 900, 7000) * np.hanning(int(0.2 * SR)), -13, nome="o papel sobe")
B(1280.77, "f5052d1648", -8, corta=0.7, some=0.3, tom=0.85); poe(1280.78, tum(75, 0.35, 0.1, 0.3), -7, nome="a porta fecha")
for a in (1282.2, 1283.6): poe(a, borracha(200, 270, 0.6), -13, nome="empurra"); range_(a, 0.5, -17, "b5fa40a917", 1.1, 0.4)
poe(1285.6, passo(1.7), -17, nome="passo"); poe(1285.95, passo(1.75), -17, nome="passo"); poe(1286.5, tum(190, 0.1, 0.03, 0.3), -14, nome="encosta na parede")
poe(1288.3, faixa(ruido(0.3), 300, 2200) * np.hanning(int(0.3 * SR)), -17, nome="estica o braço")
# 1289,6 a 1290,4: a mão para. «Um dia abre.»
trilha("c27f926899", 1291.6, 1298.0, 6.4, M + 8, 0.8, 0.5)
poe(1296.23, sininho(NOTA(24), 0.9), -7, heroi=True, nome="tim, um fio de cabelo"); poe(1296.25, mola(640, 0.3), -15, nome="tim, um fio de cabelo")
# 23 · a bola
cama("25c45473f3", 1298.0, 1307.37, -25, ent=0.1, sai=0.5); poe(1301.05, apito(1500, 700, 0.95, 1.6), -17, nome="a bola vem caindo"); poe(1302.02, 0.9 * tum(140, 0.3, 0.08, 0.5) + 0.0, -3, heroi=True, nome="PÓF"); poe(1302.03, faixa(ruido(0.25), 200, 2000) * np.exp(-T(0.25) / 0.07), -9, nome="PÓF"); quica(1302.48, 190, -10); quica(1302.76, 200, -15)
poe(1303.4, toc(1300, 0.06), -15, nome="pisca")
for k in range(3): poe(1306.25 + 0.17 * k, tum(170, 0.08, 0.02, 0.4), -14, nome="o rabo no chão")
poe(1306.85, sininho(NOTA(24), 0.5), -19, nome="a folha pousa"); poe(1306.85, faixa(ruido(0.1), 1500, 6000) * np.hanning(int(0.1 * SR)), -20, nome="a folha pousa")
CRU[0] = False
