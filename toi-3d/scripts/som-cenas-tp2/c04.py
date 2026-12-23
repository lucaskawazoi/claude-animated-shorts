# Cena 4, o muro e a janela, 116,2–131,82 s (`cena04.tsx`).
B(116.2, "7448021410", -23, corta=9.5, some=2.0)
for k in range(6): poe(116.30 + 0.29 * k, passo(1.0 if k % 2 else 0.86), -15, pan=-0.3 + 0.12 * k, nome="passos")
poe(118.06, vento(0.7, 120, 700, 0.6), -13, nome="o muro cresce"); poe(119.72, mola(520, 0.3, 0.3), -18, nome="fita balança")
poe(122.34, estalo(0.06, 900, 5000, 0.008), -13, pan=-0.2, nome="pirulito"); poe(122.9, toc(900, 0.08), -17, nome="pisca"); poe(124.2, estalo(0.06, 900, 5000, 0.008), -13, pan=-0.2, nome="pirulito")
trilha("c27f926899", 124.7, 131.82, 0.5, M + 2, 0.5, 0.6)
for k in range(4): poe(125.05 + 0.34 * k, vento(0.26, 350, 1500, 0.5), -21, pan=0.3, nome="tchau")
poe(126.30, vento(3.6, 90, 900, 0.6, 1.2), -11, nome="a câmera atravessa a praça"); poe(129.95, sininho(1950, 0.5), -17, nome="chega"); B(129.9, "7448021410", -26, corta=1.9, some=0.8)
poe(130.05, esfrega(0.5, 4, (400, 2600)), -17, nome="a cortina mexe"); poe(130.62, apito(2300, 2900, 0.09) , -20, pan=-0.3, nome="passarinho"); poe(130.78, apito(2600, 3200, 0.08), -21, pan=-0.3, nome="passarinho")
