# Cena 1 (0–35,6 s): a ponte à noite. Pesada e grave do lado dele; dentro do ônibus, abafado e doce, onde a Lia está. Quando os fios vão embora, o som vai junto.
geme = lambda t, d, db, tom=0.55: B(t, "60791619e7", db, corta=d, some=0.15, tom=tom)
# b1.1 rosto → fio → o goleiro na sacada
cama("c31f8ca68e", 0, 3.95, -31, sai=0.05); trilha("ba0582e5e5", 0.0, 3.93, 1.0, M + 1.5, 0.02, 0.03)
poe(0.0, tum(44, 0.9, 0.28, 0.2), 0, heroi=True, nome="o peso"); geme(0.02, 1.0, -8); poe(0.02, borracha(150, 190, 1.0), -19, nome="força"); fio(0, 1.4, -17, -12)
poe(0.98, vento(2.1, 180, 1500, 0.45), -9, nome="a câmera voa pelo fio"); fio(1.0, 2.9, -13, 0, ent=0.6); poe(1.35, vento(0.35, 900, 4200), -19, pan=0.6, nome="passa um fio"); poe(1.85, vento(0.35, 900, 4200), -19, pan=-0.6, nome="passa um fio")
nasce(3.02, 7, -13); poe(3.48, xilo(NOTA(12), 0.4), -18, nome="ele sorri")
# b1.2 com uma, a mochila
cama("0a17feefc2", 3.95, 6.36, -26, ent=0.02, sai=0.03); poe(3.95, estalo(0.05, 1200, 7000, 0.006), -13, nome="corte")
poe(4.0, esfrega(0.62, 13, (500, 3800)), -15, nome="não sai do chão"); poe(4.02, borracha(240, 330, 0.6), -17, nome="força"); nasce(4.3, 16, -12, 0.35); fio(4.3, 2.0, -17, 4)
poe(4.86, vento(0.3, 300, 2600, 0.7), -9, nome="sobe"); poe(5.14, tum(120, 0.25, 0.06), -6, heroi=True, nome="em cima da cabeça"); B(5.16, "773ac8e76d", -15, corta=0.5, some=0.2, tom=1.6); trilha("d2bae705d0", 5.12, 6.34, 16.0, M + 8, 0.02, 0.02); poe(5.2, mola(520, 0.35), -17, pan=0.4, nome="a Lia pula")
# b1.3 com um milhão, a ponte; recua até ele virar um ponto
trilha("ba0582e5e5", 6.36, 13.93, 9.0, M + 4, 0.02, 0.03); poe(6.38, tum(38, 1.3, 0.4, 0.25), 3, heroi=True, nome="A PONTE"); B(6.38, "7fc0f6f460", -7, corta=1.7, some=0.6); geme(6.42, 1.4, -9, 0.45); poe(6.6, vento(2.1, 140, 1100, 0.6), -9, nome="recua"); fio(6.9, 2.4, -13, -12, ent=0.8, sai=0.6)
# b1.4 de cada pessoa
B(9.27, "18d0be1b90", -25, corta=2.44, some=0.05, tom=0.8)
for k, n in enumerate((0, 4, 7, 12)): nasce(9.47 + 0.56 * k, 4 + n, -11, (-0.5, -0.2, 0.2, 0.5)[k]); poe(9.6 + 0.56 * k, vento(0.6, 700, 3000, 0.35), -18, pan=(-0.5, -0.2, 0.2, 0.5)[k], nome="o fio vai")
fio(9.5, 2.2, -15, -5, ent=0.9)
# b1.5 sobe até o ônibus
geme(11.75, 0.9, -11, 0.6); poe(11.9, vento(1.4, 160, 1400, 0.55), -11, nome="sobe"); poe(13.28, tum(52, 0.6, 0.18, 0.3), -3, heroi=True, nome="o ônibus pende"); range_(13.3, 0.6, -10, "b5fa40a917", 0.8, 0.4)
# b1.6 a b1.8 dentro do ônibus: abafado
cama("f8ac6844f2", 13.96, 20.74, -24, 70, 900, ent=0.02, sai=0.04); range_(14.0, 0.9, -19, "b5fa40a917", 0.7, 0.5)
for k in range(4): X = 14.05 + 0.32 * k; poe(X, vento(0.22, 250, 1100), -15, pan=0.5 - 0.3 * k, nome="janela"); poe(X + 0.05, abafa(apito(620 + 90 * k, 480 + 60 * k, 0.24, vib=0.07), 1500), -20, pan=0.4 - 0.3 * k, nome="medo lá dentro")
trilha("c27f926899", 15.5, 20.72, 0.5, M + 8, 0.3, 0.05); poe(17.0, sopro(0.75), -12, nome="ela respira no vidro")
for a, b in ((0.15, 1.05), (1.15, 1.75), (2.06, 2.3)): poe(17.95 + a, esfrega(b - a, 7, (1900, 5200)), -15, nome="dedo no vidro"); poe(17.95 + a, apito(900, 1150, b - a, vib=0.02), -25, nome="dedo no vidro")
for a in (1.82, 1.94): poe(17.95 + a, toc(1300, 0.06), -13, nome="os olhos")
poe(20.32, sininho(NOTA(19), 0.5), -19, nome="ela gostou")
# b1.9 param de acreditar: sem trilha
B(20.74, "18d0be1b90", -27, corta=2.6, some=0.6, tom=0.8); cama("99dbf9f84c", 20.8, 24.1, -20, sai=0.1)
for k, n in enumerate((12, 7, 4)): apaga(20.99 + 0.32 * k, n, -11, (-0.4, 0, 0.4)[k])
poe(21.8, vento(1.6, 140, 900, 0.5), -14, nome="sobe até a cidade")
for k in range(14): poe(22.0 + 0.145 * k, toc(900 - 34 * k, 0.05, 0.7), -15 + (k % 3), pan=0.8 * np.sin(k * 2.4), nome="uma janela apaga")
# b1.10 um; b1.11 dez; b1.12 mil
poe(24.14, borracha(420, 980, 0.6), -13, nome="o fio estica"); arrebenta(24.74, 0); poe(24.8, sininho(NOTA(24), 0.6), -20, nome="eco"); poe(24.77, mola(300, 0.25), -15, nome="susto")
for k in range(10): arrebenta(25.49 + 0.085 * k, -5, 1.25 - 0.06 * k, 0.7 * np.sin(k * 1.9))
geme(25.6, 0.85, -7, 0.5); B(26.5, "7c085b3c84", -14, corta=1.0, some=0.3, tom=1.5)
R2 = np.random.default_rng(4)
for k in range(70): u = k / 69; poe(26.55 + 0.9 * u ** 0.8, estalo(0.04, 1500, 9000, 0.004), -13 + 5 * u, pan=1.6 * R2.random() - 0.8, nome="mil arrebentam")
poe(26.5, apito(700, 90, 1.0, 1.4), -11, nome="a luz vai embora"); poe(27.58, tum(34, 1.2, 0.35, 0.4), 5, heroi=True, nome="A PONTE CEDE"); B(27.58, "7fc0f6f460", -3, corta=1.4, some=0.7); B(27.62, "ee5846a082", -8, corta=1.0, some=0.4, tom=0.6)
# b1.13 a laje racha
B(28.18, "88291b954a", -4, corta=0.9, heroi=True, tom=0.85); B(28.88, "88291b954a", -6, corta=0.7, tom=1.15); geme(28.2, 1.3, -10, 0.42)
for a in (1.1, 1.22, 1.36): poe(28.1 + a, toc(420, 0.09, 1.2), -13, pan=a - 1.2, nome="pedrinha")
# b1.14 dentro: o desenho
cama("f8ac6844f2", 29.57, 31.25, -26, 70, 700, ent=0.03, sai=0.05); range_(29.7, 1.0, -15, "b5fa40a917", 0.6, 0.4); trilha("c27f926899", 29.57, 31.23, 6.4, M + 8, 0.1, 0.05)
# b1.15 procura; b1.16 o fiozinho; b1.17 a cara do pote
geme(31.3, 1.7, -11, 0.45); poe(31.62, vento(0.2, 400, 1800), -17, pan=-0.6, nome="olha"); poe(32.22, vento(0.2, 400, 1800), -17, pan=0.6, nome="olha")
for a in (31.4, 32.1, 32.8, 33.5): B(a, "efa52d439c", -9, corta=0.6, some=0.15)
poe(33.6, sininho(NOTA(28), 0.35), -23, pan=-0.2, nome="o fiozinho verde, quase nada")
geme(34.4, 1.15, -8, 0.55); poe(34.5, borracha(170, 420, 1.05), -14, nome="força"); poe(34.7, vento(0.95, 150, 1300, 0.9), -10, nome="entra no rosto")
