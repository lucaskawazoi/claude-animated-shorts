# Cena 14 (745,07–828,33 s): cinco minutos. A festa na ponte e o teatro; seis notas, uma luz por nota, e a sétima que não vem.
CRU[0] = 2
cama("722546d54d", 745.0, 753.1, -25, ent=0.4, sai=0.4); trilha("b047e0f269", 745.2, 754.7, 20.0, M + 7, 0.4, 0.3)
for k in range(8): poe(745.5 + 0.34 * k, passo(1.1), -14, pan=-0.2 + 0.05 * k, nome="sai de casa")
poe(746.9, faixa(ruido(0.12), 800, 4500) * np.hanning(int(0.12 * SR)), -16, nome="o cabelo penteado"); poe(747.1, mola(520, 0.5, 0.6), -7, heroi=True, nome="dura três passos")
poe(748.9, faixa(borracha(500, 620, 0.5), 400, 3000), -18, nome="a linha no balanço"); poe(750.95, vento(1.2, 130, 1000, 0.6), -15, nome="o rio"); poe(752.2, sininho(NOTA(19), 0.9), -19, pan=0.4, nome="o teatro aceso")
for k in range(5): poe(753.15 + 0.33 * k, passo(1.1), -13, nome="na ponte")
poe(753.9, faixa(ruido(0.6), 2000, 7000) * np.hanning(int(0.6 * SR)), -20, pan=-0.3, nome="o papel picado rola")
# a festa
B(754.9, "c08544fdb3", -6, corta=2.6, some=0.4); poe(754.9, estalo(0.12, 400, 8000, 0.03), -3, heroi=True, nome="festa"); cama("545f8f5e9f", 754.95, 786.35, -24, 150, 6000, ent=0.05, sai=0.03); cama("8248dd5bed", 755.0, 786.35, -26, ent=0.2, sai=0.03)
trilha("2f07adb31a", 754.9, 766.3, 2.0, M + 11, 0.04, 0.4); poe(757.0, apito(420, 360, 0.3, vib=0.1), -13, pan=-0.2, nome="um pombo"); poe(757.45, asas(0.3), -17, pan=-0.2, nome="um pombo")
poe(758.6, toc(900, 0.06), -16, nome="no ar"); poe(760.3, vento(2.3, 180, 3200, 0.9), -8, nome="um milhão de fios")
for k in range(20): poe(760.4 + 0.105 * k, sininho(NOTA((0, 4, 7, 9, 12)[k % 5] + 12 * (k // 7)), 0.3), -15 + 0.15 * k, pan=0.8 * (-1) ** k, nome="um milhão de fios")
poe(762.45, zumbe(1.3, 12, ent=0.05, sai=0.4), -9, heroi=True, nome="um milhão de fios")
B(763.0, "2584d99476", -14, corta=1.4, some=0.3); poe(764.2, borracha(300, 420, 0.3), -14, nome="ele inclina a cabeça"); poe(765.95, trombone([(0, 0.18, 233, 220), (0.2, 0.45, 208, 175)], 0.7), -12, nome="escreveu errado")
# os que faltam: a festa abafa, cada vão tem um som sozinho
trilha("35d4d9451e", 766.5, 780.4, 9.0, M + 7, 0.6, 0.4)
for k in range(3): poe(769.3 + 0.22 * k, catraca(3, 0.14, 1700), -11, pan=0.2, nome="o parafuso dela")
poe(770.75, vento(0.35, 240, 1500), -14, pan=-0.3, nome="a mão espera a batida"); poe(774.45, faixa(ruido(0.1), 1800, 7000) * np.hanning(int(0.1 * SR)), -17, nome="um papelzinho no lugar dele")
poe(776.1, respira(0.7, 1.3), -15, nome="ele respira fundo"); poe(777.2, faixa(esfrega(0.3, 7, (700, 3600)), 600, 4200), -16, nome="fica bonito para eles")
# cinco para as oito
for k in range(16): poe(778.62 + 0.5 * k, toc((1150, 900)[k % 2], 0.05, 0.9), -9 if k < 4 else -14 + 0.25 * k, nome="o relógio da ponte")
poe(780.9, sininho(NOTA(7), 0.9), -18, pan=0.5, nome="o teatro, pequeno e aceso"); poe(784.0, faixa(ruido(0.2), 900, 6000) * np.hanning(int(0.2 * SR)), -13, nome="empurra o desenho no bolso")
poe(785.5, borracha(260, 160, 0.22), -9, nome="a sola gira"); poe(785.68, tum(130, 0.14, 0.04, 0.5), -8, heroi=True, nome="e fica"); poe(786.25, toc(1150, 0.09, 1.2), -7, nome="o ponteiro em pé")
# o teatro: a festa some de uma vez
B(786.6, "74fd2a370f", -11, corta=2.0, some=0.4); poe(786.75, borracha(110, 150, 0.4), -14, nome="a corda"); poe(787.25, borracha(110, 160, 0.4), -14, nome="a corda")
cama("578bf16ce3", 787.0, 814.6, -34, 120, 2500, ent=0.6, sai=0.3); poe(789.5, toc(700, 0.05, 0.4), -22, nome="a pedra guarda o lugar"); poe(793.6, faixa(ruido(0.12), 500, 3000) * np.hanning(int(0.12 * SR)), -19, pan=0.3, nome="a manga vermelha")
poe(795.4, faixa(ruido(0.16), 500, 3000) * np.hanning(int(0.16 * SR)), -18, nome="ajeita a faixa"); poe(797.9, sopro(0.25), -22, pan=0.2, nome="ela vê a cadeira"); poe(800.6, respira(0.6, 1.9), -15, nome="a Lia toma ar")
# seis notas, seis lâmpadas; nenhum outro som no quadro
SEIS14 = (801.43, 801.94, 802.45, 803.41, 803.92, 804.43); D14 = (0.5, 0.5, 0.9, 0.5, 0.5, 1.9)
for i, (a, n) in enumerate(zip(SEIS14, MELODIA)): poe(a, canta(n, D14[i], MELODIA[i - 1] if i else None, sala=0.55), -4, heroi=True, nome="a Lia canta"); poe(a, clique(), -15, pan=-0.5 + 0.2 * i, nome="uma lâmpada por nota"); poe(a + 0.03, sininho(NOTA(n + 12), 1.0), -19, pan=-0.5 + 0.2 * i, nome="uma lâmpada por nota")
# 806,4 a 808,8: a lâmpada apagada balança
for k in range(2): poe(807.25 + 0.75 * k, borracha(620, 560, 0.12), -25, pan=0.6, nome="a sétima lâmpada balança")
B(810.95, "545f8f5e9f", -9, corta=3.6, some=0.35); poe(811.05, palmas(3.4, 2600), -13, nome="a plateia de pé"); poe(813.7, faixa(ruido(0.2), 400, 2400) * np.hanning(int(0.2 * SR)), -20, nome="ela agradece")
# só o Gil: tudo cala
poe(815.3, faixa(ruido(0.09), 200, 1200) * np.hanning(int(0.09 * SR)), -24, nome="o dedo em cima da tecla"); poe(816.6, sopro(0.3), -22, nome="ele olha para ela")
# o fio
cama("545f8f5e9f", 817.25, 819.15, -23, 150, 3500, ent=0.05, sai=0.05); poe(818.4, mola(700, 0.4, 0.5), -8, heroi=True, nome="um puxão")
poe(819.2, zumbe(2.05, 14, ent=0.3, sai=0.01), -12, nome="a linha treme"); poe(819.3, faixa(borracha(900, 2100, 1.9), 700, 6000), -17, nome="a linha treme")
poe(821.42, estalo(0.03, 2200, 9000, 0.004), -9, heroi=True, nome="o fio arrebenta, quase mudo"); poe(822.0, sininho(NOTA(16), 0.3), -21, nome="a ponta cai")
# ele conta, e não falta nenhum
for k in range(10): poe(823.4 + 0.15 * k, sininho(NOTA((0, 4, 7, 9, 12)[k % 5] + 12), 0.2), -19, pan=0.7 * (-1) ** k, nome="conta os seus")
poe(824.6, vento(1.3, 180, 3200, 0.9), -10, nome="o céu de ouro"); poe(825.05, zumbe(1.2, 12, ent=0.2, sai=0.4), -10, nome="o céu de ouro"); cama("545f8f5e9f", 825.7, 828.5, -26, 150, 2400, ent=0.4, sai=0.6); poe(827.6, sininho(NOTA(4), 0.6), -21, nome="a pontinha verde no chão")
CRU[0] = False
