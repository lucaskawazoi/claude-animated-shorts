# Cena 7 (358,55–409,58 s): a casa gira como disco de vitrola velha até o sol cair na mesa; a avó acorda para a luz e a mãe acorda por causa dela.
CRU[0] = 2
cama("7448021410", 358.55, 369.2, -26, ent=0.2, sai=0.1); fio(358.6, 3.6, -12, 0, ent=0.6, sai=0.3)
for k in range(24): poe(358.7 + 0.085 * k, sininho(NOTA((0, 4, 7, 12, 16, 19)[k % 6] + 12 * (k > 12)), 0.3), -18 + 0.15 * k, pan=0.8 * (-1) ** k, nome="fios no portão")
poe(361.0, acorde([(0, NOTA(0)), (0.05, NOTA(7)), (0.1, NOTA(12)), (0.15, NOTA(16))], 1.2), -11, nome="quatrocentos"); nasce(363.0, 16, -12, -0.3)
poe(365.2, clique(), -8, nome="a cordinha da luz"); poe(365.25, faixa(ruido(2.2), 90, 130) * 0.6, -24, nome="a lâmpada zumbe"); cama("7cc92e368a", 365.1, 369.2, -29, ent=0.05, sai=0.05); poe(366.4, faixa(panela(700, 0.25), 300, 4000), -19, nome="a chaleira"); poe(367.8, toc(170, 0.18, 1.8), -10, nome="muro")
# a casa sai do chão
poe(369.35, borracha(110, 170, 0.4), -13, nome="ele se abaixa"); B(369.85, "57d48c83e3", -7, corta=1.3, some=0.3); poe(369.9, tum(42, 1.0, 0.35, 0.6), -1, heroi=True, nome="a terra rasga"); poe(369.95, estalo(0.2, 200, 3000, 0.05), -7, nome="as raízes")
cama("8ff776594f", 370.5, 378.6, -15, 50, 2600, ent=0.3, sai=0.1); range_(370.5, 1.9, -11, "f8a3e98b8c", 0.7, 0.0); range_(372.4, 1.9, -13, "f8a3e98b8c", 0.75, 0.0); range_(374.4, 1.9, -14, "f8a3e98b8c", 0.72, 0.0); range_(376.4, 1.9, -13, "f8a3e98b8c", 0.7, 0.0); trilha("c5f1b6e6de", 370.5, 378.35, 8.0, M + 10, 0.15, 0.05)
for k in range(12): poe(370.8 + 0.62 * k, apito(1100, 1700, 0.06), -21, pan=0.3, nome="o cano pinga")
for k in range(5): poe(371.0 + 0.38 * k, passo(1.1), -17, pan=0.5 - 0.2 * k, nome="o carteiro acompanha")
for k in range(7): poe(372.5 + 0.5 * k, sininho(1300 + 210 * (k % 3), 0.12), -21, pan=-0.2, nome="as xícaras")
poe(375.8, acorde([(0, 1500), (0.05, 1500)], 0.12), -20, nome="a mão manda"); poe(376.95, borracha(120, 180, 0.4), -13, nome="mais"); poe(377.75, esfrega(0.4, 14, (400, 3000)), -8, nome="passou"); poe(378.62, tum(44, 0.9, 0.28, 0.6), 0, heroi=True, nome="a casa pousa"); poe(378.64, toc(150, 0.2, 2), -6, nome="a casa pousa")
for k in range(4): poe(378.75 + 0.07 * k, sininho(1500 + 300 * k, 0.12), -18 - k, nome="as xícaras")
# o sol entra: um acorde que abre
cama("722546d54d", 378.8, 391.0, -26, ent=0.8, sai=0.2); trilha("c27f926899", 379.0, 387.3, 10.2, M + 8, 0.9, 0.5); fio(379.0, 5.5, -13, -12, ent=1.6, sai=1.4)
poe(379.4, acorde([(0, NOTA(-5)), (0.16, NOTA(0)), (0.32, NOTA(4)), (0.48, NOTA(7)), (0.64, NOTA(12)), (0.8, NOTA(16))], 2.2), -9, heroi=True, nome="o sol entra"); poe(381.1, borracha(500, 900, 0.5), -19, pan=0.3, nome="a planta se vira"); poe(381.7, sininho(NOTA(19), 0.6), -17, pan=0.3, nome="o botão abre")
poe(382.3, sininho(NOTA(12), 1.4), -16, nome="a mão na luz"); poe(384.2, respira(1.2, 0.9), -19, nome="ela respira")
poe(385.5, toc(240, 0.12, 1.5), -9, nome="o prato pesado"); poe(385.52, panela(620, 0.35), -13, nome="o prato pesado"); poe(387.05, faixa(ruido(0.5), 3000, 9000) * np.hanning(int(0.5 * SR)), -19, nome="a carne chia"); poe(387.95, acorde([(0, 2200), (0.04, 3100)], 0.6), -11, nome="a faca vem junto")
nasce(389.4, 0, -8, 0.2); poe(390.2, toc(520, 0.07), -17, nome="a faca corta"); poe(390.45, faixa(ruido(0.2), 2200, 7000) * np.hanning(int(0.2 * SR)), -17, nome="a faca corta")
# do outro lado, a luz é um susto
cama("7cc92e368a", 391.05, 409.5, -31, 80, 2200, ent=0.3, sai=0.4); poe(391.5, vento(1.6, 160, 900, 0.7), -18, nome="a luz anda pelo quarto"); poe(393.4, faixa(acorde([(0, NOTA(12)), (0.02, NOTA(13))], 1.2), 300, 5000), -13, nome="o sol no olho"); poe(394.4, respira(0.7, 1.1), -15, nome="ela acorda")
B(395.7, "b6394e3a85", -20, corta=1.2, some=0.3) if "b6394e3a85" in CAT else None; B(395.65, "578bf16ce3", -26, corta=1.4, some=0.2); poe(396.0, sininho(1250, 0.7), -13, pan=0.2, nome="a chave no ferro"); poe(396.5, catraca(4, 0.3, 1500), -14, pan=0.2, nome="a chave no ferro")
poe(397.6, ronco(0.55), -19, nome="dorme"); poe(398.5, toc(300, 0.09), -14, nome="dormia"); poe(399.45, vento(0.5, 160, 900), -10, nome="o cobertor"); poe(399.8, faixa(estalo(0.12, 120, 1500, 0.04), 100, 1500), -10, nome="o cobertor"); poe(400.2, sininho(1100, 0.4), -11, nome="presa com a chave"); poe(400.22, toc(420, 0.09), -11, nome="presa com a chave"); poe(401.0, faixa(ruido(0.9), 60, 260) * np.hanning(int(0.9 * SR)), -17, nome="escuro de novo")
poe(402.4, sininho(NOTA(24), 0.4), -21, nome="ele procura"); poe(403.2, sininho(NOTA(21), 0.4), -23, nome="ele procura"); poe(404.68, tum(52, 0.8, 0.3, 0.1), -10, nome="nada")
fio(405.2, 2.6, -13, 0, ent=0.5, sai=0.25); poe(407.85, faixa(zumbe(1.5, 0), 60, 700) * np.linspace(1, 0, int(1.5 * SR)), -16, nome="menos duas"); poe(408.0, faixa(vento(0.5, 200, 700), 90, 900), -15, pan=-0.3, nome="a cortina fecha"); poe(408.7, sininho(NOTA(5), 0.8), -20, pan=0.4, nome="a Duda longe")
CRU[0] = False
