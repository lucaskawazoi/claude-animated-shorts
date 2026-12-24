# Cena 17 (980,02–1031,45 s): zero. Só água. E dois nós, os mesmos da manhã, agora segurando tudo. No fim, uma nota rosa que sempre esteve lá.
CRU[0] = 2
cama("7f2e85d852", 980.0, 1007.9, -27, 60, 900, ent=0.4, sai=0.1); cama("1df69976be", 980.0, 1007.9, -27, 90, 3200, ent=0.4, sai=0.1)
poe(980.6, faixa(ruido(0.2), 300, 2600) * np.exp(-T(0.2) / 0.06), -11, nome="o topete molhado"); poe(980.62, mola(150, 0.3, 0.2), -16, nome="o topete cai"); poe(981.3, sopro(0.4), -14, nome="sopra a franja")
for k in range(5): poe(983.6 + 0.4 * k, apito(NOTA(12 - 3 * k), NOTA(9 - 3 * k), 0.3), -21, pan=0.5 * (-1) ** k, nome="ninguém")
poe(986.9, vento(0.9, 200, 900, 0.5), -18, nome="o céu vazio")
# 987,67 a 991,9: silêncio e água; um pingo
for a in (989.25, 990.5, 991.3): B(a, "e6df57ce78", -15, corta=0.5, some=0.25, pan=0.2)
poe(991.95, vento(1.2, 120, 1000, 0.6), -8, nome="o rio puxa"); B(992.0, "5b58c117cb", -16, corta=0.6); B(992.2, "f5ebde1f16", -12, corta=1.0, some=0.4, tom=0.7)
for k in range(9): poe(993.4 + 0.2375 * k, sininho(NOTA((19, 16, 14, 12, 9, 7, 4, 2, 0)[k] + 12), 0.5), -13, pan=-0.4 + 0.1 * k, nome="uma pulseira vai embora")
poe(996.3, borracha(300, 90, 0.25), -6, heroi=True, nome="o tranco"); poe(996.32, tum(58, 0.6, 0.18, 0.4), -1, heroi=True, nome="ALGUMA COISA NÃO DEIXA"); B(996.3, "d4ae73b33c", -9, corta=0.7, some=0.3)
# mergulha: tudo abafa
B(997.6, "f5ebde1f16", -9, corta=0.9, some=0.3, tom=0.7); poe(997.65, faixa(ruido(6.4), 50, 330) * 0.8, -20, nome="debaixo d'água")
for k in range(5): poe(998.4 + 0.75 * k, apito(300 + 70 * k, 620 + 90 * k, 0.12), -20, pan=0.4 * (-1) ** k, nome="bolha")
trilha("8ddcbf40ac", 999.6, 1016.4, 0.0, M + 6, 0.8, 0.5)
dois_nos(1000.95, 1001.45, -10, 0.9); poe(1002.4, borracha(200, 330, 0.3), -13, nome="o nó aperta")
range_(1004.0, 1.6, -12, "677d519cb0", 0.8, 0.1); B(1004.2, "e303176813", -14, corta=1.6, some=0.5)
# corda → cadarço → corda
cama("a1c4e91cc3", 1007.9, 1012.02, -25, ent=0.12, sai=0.06); B(1008.32, "722546d54d", -20, corta=3.4, some=0.4)
poe(1007.95, vento(0.5, 900, 4200, 0.4), -13, nome="a corda vira cadarço"); dois_nos(1011.4, 1011.75, -7, 1.3)
poe(1012.02, vento(0.4, 3200, 260, 0.35), -10, nome="volta ao rio"); cama("7f2e85d852", 1012.0, 1031.45, -28, 60, 900, ent=0.05, sai=0.2); cama("1df69976be", 1012.0, 1031.45, -29, 90, 3200, ent=0.05, sai=0.2)
poe(1015.05, borracha(170, 250, 0.35), -11, nome="a corda dá volta no braço"); poe(1015.35, tum(150, 0.14, 0.04, 0.5), -11, nome="firme")
# a luz fraquinha: a primeira nota da Lia
poe(1016.8, zumbe(9.2, 4, ent=1.6, sai=0.1), -21, nome="a luz rosa"); poe(1016.8, sininho(NOTA(16), 1.0), -18, nome="a luz rosa"); poe(1019.2, sininho(NOTA(19), 0.9), -18, nome="vira a cabeça")
poe(1021.3, borracha(180, 240, 0.3), -16, nome="ela firma"); poe(1022.75, sininho(NOTA(16), 1.0), -11, heroi=True, nome="era um"); trilha("c27f926899", 1022.7, 1031.4, 0.5, M + 8, 0.4, 0.1)
for k, a in enumerate((1026.14, 1027.5, 1028.5, 1029.27, 1029.8)): poe(a - 0.12, vento(0.24, 700, 4200, 0.5), -13, nome="lembrança"); poe(a, sininho(NOTA(MELODIA[k] + 12), 0.7), -10, heroi=True, nome="o rosa que estava lá"); poe(a, tum((44, 90, 120, 120, 200)[k], 0.3, 0.09, 0.3), -11, nome=("a ponte", "o trem", "a casa", "o carro", "o pote")[k])
CRU[0] = False
