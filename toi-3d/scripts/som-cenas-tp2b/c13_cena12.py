# Cena 12 (651,56–710,70 s): o Teo secretário, a dona Nora, a roda-gigante contra o campo com um a menos, o fio que apaga e o vídeo postado.
CRU[0] = 2
cama("3c4163c922", 651.5, 684.6, -25, ent=0.2, sai=0.05); trilha("d2bae705d0", 651.55, 663.9, 6.0, M + 8, 0.2, 0.6)
def vibra(t, db=-13, pan=0.0):
    for k in range(3): poe(t + 0.16 * k, faixa(np.sign(np.sin(2 * np.pi * 155 * T(0.1))), 120, 1300) * np.hanning(int(0.1 * SR)), db, pan=pan, nome="celular vibra")
vibra(652.0, -12, -0.2); vibra(652.65, -14, 0.25); vibra(656.2, -15, -0.2); vibra(658.75, -14, 0.25)
poe(653.4, faixa(ruido(0.12), 1500, 7000) * np.hanning(int(0.12 * SR)), -17, nome="a folha vira"); poe(654.7, apito(780, 640, 0.35, vib=0.05), -19, pan=-0.6, nome="o gato lá em cima"); poe(657.95, sininho(NOTA(14), 0.35), -18, pan=0.4, nome="a dona do gato acena")
poe(659.0, faixa(esfrega(0.18, 8, (900, 5000)), 700, 6000), -14, nome="risca"); poe(659.35, borracha(340, 220, 0.25), -19, pan=0.4, nome="a mão dela desce")
for k in range(3): poe(660.0 + 1.35 * k, faixa(esfrega(0.3, 7, (700, 3600)), 600, 4200), -18, nome="ajeita o topete")
poe(661.1, apito(1500, 2100, 0.08), -17, nome="dente limpo"); poe(663.95, borracha(150, 105, 0.35), -14, nome="ele se abaixa para se ver"); poe(664.9, sininho(2100, 0.25), -20, nome="o espelhinho")
# a dona Nora
trilha("c5f1b6e6de", 666.0, 674.2, 22.0, M + 5, 0.6, 0.5); poe(668.9, faixa(esfrega(0.25, 7, (700, 3600)), 600, 4200), -18, nome="não tira o olho do espelho")
for a in (670.45, 671.1): poe(a, sininho(2600, 0.18), -23, pan=0.3, nome="o dedo na aliança")
for k in range(5): poe(672.05 + 0.5 * k, passo(0.85), -14 - k, pan=0.3 + 0.12 * k, nome="ela vai embora")
# a final
poe(675.2, estalo(0.05, 700, 5000, 0.01), -13, nome="a prancheta no peito"); poe(676.8, toc(420, 0.1, 1.2), -11, nome="de pé no muro"); trilha("2f07adb31a", 676.85, 680.55, 0.0, M + 9, 0.05, 0.12)
poe(677.45, vento(0.35, 260, 2100), -13, nome="os braços sobem"); poe(679.85, xilo(NOTA(12), 0.3), -13, nome="moldura de televisão"); poe(679.98, xilo(NOTA(19), 0.4), -13, nome="moldura de televisão")
# 680,6 a 683: nada
poe(683.28, faixa(esfrega(0.85, 1.4, (500, 3800)), 400, 5000), -6, heroi=True, nome="e risca a final")
# a roda-gigante na televisão
trilha("2f07adb31a", 684.55, 689.09, 7.0, M + 11, 0.03, 0.005); B(684.6, "545f8f5e9f", -13, corta=4.45, some=0.005); poe(684.75, faixa(borracha(55, 95, 1.7), 40, 900), -8, nome="a roda sobe"); poe(686.55, panela(120, 0.9), -11, nome="o ferro geme")
for k in range(14): poe(685.0 + 0.28 * k, xilo(NOTA((0, 4, 7, 12)[k % 4] + 12), 0.18), -16, pan=0.5 * (-1) ** k, nome="lampadinhas")
# corta seco: o campo com um a menos
cama("5863e28e52", 689.09, 697.0, -17, 90, 4000, ent=0.005, sai=0.5)
poe(690.5, faixa(ruido(0.5), 1200, 6000) * np.hanning(int(0.5 * SR)), -21, pan=-0.4, nome="papel de bala"); poe(691.2, sopro(0.3), -20, nome="o Teo olha o lugar vazio"); poe(692.72, faixa(ruido(0.22), 300, 2600) * np.hanning(int(0.22 * SR)), -14, nome="a camisa no banco"); poe(693.2, toc(480, 0.09, 1.0), -12, nome="a garrafinha em cima")
poe(695.78, toc(260, 0.18, 1.5), -4, heroi=True, nome="a placa cai no nove"); poe(696.02, toc(300, 0.1), -13, nome="a placa balança")
# um fio
trilha("35d4d9451e", 697.0, 702.2, 0.0, M + 8, 0.8, 0.5); cama("c31f8ca68e", 696.8, 710.75, -30, 300, 7000, ent=0.6, sai=0.4); fio(696.9, 1.2, -17, 0, ent=0.4, sai=0.05); apaga(698.1, 7, -16)
for k in range(5): poe(699.1 + 0.3 * k, faixa(esfrega(0.22, 14, (1800, 6500)), 1500, 7000), -16, pan=0.2, nome="escova os dentes")
# o celular do Teo
poe(700.95, clique(), -13, nome="o celular acende")
for k in range(10): poe(702.45 + 0.2 * k, toc(1000 + 60 * (k % 3), 0.04, 0.3), -17, pan=0.3 * (-1) ** k, nome="quarenta vídeos")
poe(704.35, mola(300, 0.3), -14, nome="perdendo para um pote"); poe(705.45, toc(700, 0.06), -10, nome="posta"); poe(705.55, vento(0.4, 500, 3800, 0.3), -9, heroi=True, nome="o pior sobe")
for k in range(4): poe(706.1 + 0.42 * k, toc((900, 760)[k % 2], 0.05, 0.5), -16, nome="três minutos")
poe(707.2, faixa(respira(0.4, 1.8), 300, 2600), -16, nome="ele se arrepende"); poe(707.95, toc(620, 0.07), -10, nome="apaga"); poe(708.05, apito(900, 300, 0.25), -14, nome="apaga")
for k in range(26): poe(709.1 + 1.45 * (k / 26) ** 0.6, estalo(0.03, 1500 + 60 * k, 9000, 0.004), -13 + 0.12 * k, pan=0.4 * (-1) ** k, nome="alguém já copiou")
poe(710.5, clique(), -10, nome="escuro")
CRU[0] = False
