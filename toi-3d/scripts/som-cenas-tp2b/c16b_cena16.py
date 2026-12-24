# Cena 16 (916,05–980,02 s): «Isso é IA». Os fios vão embora em três tempos, o último some sem barulho, e a cidade apaga até a luz da casa dele.
CRU[0] = 2
cama("7cc92e368a", 916.05, 932.0, -24, ent=0.3, sai=0.1); poe(917.2, faixa(rola(0.5), 80, 500), -22, nome="o cachorro respira")
poe(919.2, sininho(NOTA(19), 0.3), -20, pan=-0.3, nome="um vídeo"); geme(920.4, 0.8, -20, 0.6); poe(921.62, faixa(ruido(0.18), 900, 6000) * np.hanning(int(0.18 * SR)), -15, nome="desliza a tela"); poe(921.95, abafa(borracha(130, 240, 0.9), 1400), -18, pan=0.3, nome="ele geme no pote, pelo celular"); poe(923.3, abafa(sininho(700, 0.3), 1800), -20, pan=0.3, nome="pelo celular")
for k in range(7): poe(924.4 + 0.19 * k + 0.05 * (k % 3), toc(1500 + 90 * (k % 3), 0.05, 0.4), -13, pan=0.1, nome="três palavras")
poe(926.84, apito(NOTA(12), NOTA(4), 0.35), -14, nome="manda")
# um, dez, mil: a mesma escada da cena 1, agora com motivo
arrebenta(928.17, -1); poe(928.22, sininho(NOTA(24), 0.6), -20, nome="eco"); trilha("23e647efaa", 928.4, 947.9, 0.0, M + 3, 0.6, 0.5)
for k in range(10): arrebenta(929.29 + 0.086 * k, -7, 1.25 - 0.06 * k, 0.7 * np.sin(k * 1.9))
R3 = np.random.default_rng(16)
for k in range(60): u = k / 59; poe(930.4 + 0.95 * u ** 0.8, estalo(0.04, 1500, 9000, 0.004), -14 + 5 * u, pan=1.6 * R3.random() - 0.8, nome="mil arrebentam")
poe(930.4, apito(700, 90, 1.0, 1.4), -13, nome="a luz vai embora"); poe(931.45, tum(38, 1.1, 0.33, 0.4), 2, heroi=True, nome="o peso volta"); geme(931.5, 0.9, -8, 0.45)
for k, a in enumerate((932.45, 933.45, 934.95)): B(a, "d50428e358", -20, corta=0.4, some=0.2, pan=(-0.5, 0.5, 0.0)[k]); poe(a + 0.75, toc(1500, 0.05, 0.4), -16, pan=(-0.5, 0.5, 0.0)[k], nome="mais um comenta")
geme(936.5, 1.2, -10, 0.5); poe(936.5, tum(48, 0.6, 0.2, 0.2), -8, nome="o peso")
# 938,4: silêncio; quatro dedos
for k in range(4): poe(938.95 + 0.18 * k, xilo(NOTA((0, 2, 4, 7)[k]), 0.25), -17, nome="quatro dedos")
# a margem: três mil cabeças
cama("d73036a5fb", 940.6, 948.0, -28, 150, 2600, ent=0.3, sai=0.2); poe(942.2, vento(0.6, 260, 1700, 0.5), -11, nome="mil braços sobem")
for k, a in enumerate((945.62, 946.55, 947.12)): poe(a, faixa(ruido(0.22), 250, 1900) * np.hanning(int(0.22 * SR)), -7 + k, nome="os pescoços, juntos"); poe(a + 0.12, sininho(NOTA((7, 4, 0)[k] - 12), 0.4), -17, nome="os pescoços, juntos")
# desce devagar
poe(949.0, vento(0.9, 220, 1400, 0.3), -17, nome="o eco do grito"); cama("7f2e85d852", 948.2, 957.4, -29, 60, 800, ent=0.4, sai=0.3)
trilha("ba0582e5e5", 948.3, 957.4, 30.0, M - 4, 0.3, 0.4)
geme(950.2, 1.2, -13, 0.5); geme(953.3, 2.0, -9, 0.42); poe(953.3, borracha(260, 120, 2.0), -14, nome="a ponte desce"); poe(955.6, faixa(ruido(0.55), 2600, 8000) * np.hanning(int(0.55 * SR)) ** 0.7, -15, nome="shh")
# por um fio: o da avó
poe(958.5, zumbe(3.4, 12, ent=0.05, sai=0.3), -15, nome="um fio só"); poe(958.5, sininho(NOTA(24), 0.8), -15, nome="um fio só"); poe(959.95, vento(1.1, 700, 3600, 0.5), -13, nome="corre pelo fio até ela"); fio(961.8, 7.1, -20, 12, ent=0.3, sai=0.05)
for k in range(6): poe(962.6 + 0.24 * k, estalo(0.03, 700, 3000, 0.004), -20, nome="os braços tremem")
poe(964.32, tum(230, 0.12, 0.03, 0.4), -9, nome="tampa os olhos"); trilha("f07febb64a", 964.6, 968.9, 8.0, M + 6, 0.5, 0.15)
B(968.95, "c6b3697f9a", -8, corta=0.6, some=0.25); poe(968.97, sopro(0.45), -10, heroi=True, nome="apaga como vela")
# 969,5 a 972,1: nada
poe(972.36, tum(32, 1.6, 0.5, 0.35), 5, heroi=True, nome="A PONTE NA ÁGUA"); B(972.36, "9c838477a7", -3, corta=2.4, some=1.2, heroi=True, tom=0.7); B(972.9, "f5052d1648", -6, corta=0.8, tom=0.7); B(973.6, "7f2e85d852", -13, corta=5.0, some=1.5)
for k in range(5): poe(974.32 + 0.27 * k, tum(130 - 9 * k, 0.24, 0.07, 0.6), -4 - 0.5 * k, pan=-0.6 + 0.3 * k, nome="um poste cai"); poe(974.34 + 0.27 * k, sininho(620 - 40 * k, 0.3), -13, pan=-0.6 + 0.3 * k, nome="um poste cai")
for k in range(8): poe(976.36 + 0.177 * k, clique(), -5 + 0.3 * k, pan=0.7 * np.sin(k * 2.1), nome="um bairro apaga"); poe(976.37 + 0.177 * k, tum(95 - 6 * k, 0.22, 0.07, 0.2), -8, nome="um bairro apaga")
for a in (978.55, 978.68, 978.8): poe(a, estalo(0.03, 1500, 7000, 0.004), -13, nome="a lâmpada de casa pisca")
poe(978.98, clique(), -6, heroi=True, nome="a casa apaga"); poe(979.0, apito(NOTA(0), NOTA(-12), 0.5), -20, nome="a casa apaga")
CRU[0] = False
