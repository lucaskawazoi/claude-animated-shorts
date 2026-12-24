# Cena 13 (710,70–745,07 s): a Lia, a mochila de pedras, uma pedra em cada esquina; o papel dobrado e a pergunta para o vidro.
CRU[0] = 2
cama("9ce4f86b38", 710.7, 726.2, -23, ent=0.3, sai=0.2); trilha("c27f926899", 710.8, 725.9, 0.0, M + 6, 0.4, 0.5)
for k in range(7): poe(711.3 + 0.27 * k, passo(1.6), -14, pan=-0.3 + 0.08 * k, nome="passinhos"); poe(711.42 + 0.27 * k, faixa(rola(0.12), 200, 2000), -20, nome="pedras na mochila")
poe(712.2, vento(0.8, 200, 2400, 0.35), -10, pan=0.4, nome="ele passa no céu")
poe(713.9, borracha(140, 100, 0.4), -13, nome="pesa demais"); poe(714.6, faixa(ruido(0.14), 300, 2400) * np.hanning(int(0.14 * SR)), -15, nome="a alça escorrega"); poe(714.95, tum(150, 0.12), -13, nome="puxa de volta")
poe(715.9, toc(1050, 0.08, 0.8), -13, pan=-0.3, nome="uma pedra"); poe(716.5, toc(820, 0.08, 0.8), -13, pan=0.3, nome="outra pedra"); poe(717.5, sininho(NOTA(7), 0.6), -18, nome="encosta a testa nela")
poe(718.55, toc(560, 0.12, 1.3), -7, heroi=True, nome="a pedra na calçada"); poe(719.1, tum(210, 0.08, 0.02, 0.3), -12, nome="tapinha"); poe(719.4, tum(210, 0.08, 0.02, 0.3), -12, nome="tapinha"); poe(719.95, faixa(rola(0.1), 300, 2600), -17, nome="fica reta")
for k in range(7): poe(720.75 + 0.36 * k, xilo(NOTA((0, 2, 4, 5, 7, 9, 12)[k]), 0.7), -9, pan=-0.5 + 0.16 * k, nome="uma pedra em cada esquina")
poe(723.9, vento(0.9, 180, 2000, 0.4), -9, nome="a sombra passa por cima")
for k in range(6): poe(725.05 + 0.13 * k, toc(2400, 0.02, 0.2), -24, pan=0.1 * k, nome="a formiga continua")
# o quarto
cama("27c0154c31", 726.1, 745.4, -25, ent=0.2, sai=0.3); trilha("35d4d9451e", 728.0, 743.1, 5.0, M + 5, 1.2, 0.25); range_(726.2, 1.2, -13, pan=0.3)
for k in range(4): poe(727.5 + 0.34 * k, passo(1.7), -19, pan=0.3 - 0.05 * k, nome="pé descalço")
fio(728.1, 11.8, -23, 0, ent=0.8, sai=0.6)
for k, a in enumerate((729.7, 730.0, 730.3)): poe(a, faixa(ruido(0.16), 900 + 200 * k, 7000) * np.hanning(int(0.16 * SR)) ** 0.6, -9, nome="o papel abre em três tempos")
poe(731.3, sininho(NOTA(12), 0.6), -18, nome="o desenho"); poe(732.75, mola(640, 0.25), -17, nome="com um topete"); poe(734.9, faixa(ruido(0.12), 1200, 6500) * np.hanning(int(0.12 * SR)), -18, nome="o papel na mão dela")
for k in range(9): poe(737.35 + 0.27 * k, sininho(NOTA((0, 4, 7, 9)[k % 4] + 24), 0.2), -21, pan=0.7 * (-1) ** k, nome="contando fios")
for k in range(4): poe(742.1 + 0.2 * k, tum(300 + 20 * k, 0.05, 0.015, 0.2), -17, nome="os dedos no queixo")
# 743,1 a 744,4: silêncio, e «Você.»
poe(744.5, faixa(ruido(0.35), 700, 5000) * np.hanning(int(0.35 * SR)), -15, nome="o papel no chão")
CRU[0] = False
