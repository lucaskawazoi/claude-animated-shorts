# CENA 3 até «Placar: dez» (69,9 a 124,2). Pizzicato para o menino sério; nada embaixo do placar zero; caixinha de música para o balão; a queda sem música, só pano, mola e corda; e o riso da Duda, sozinho.
trilha("d2bae705d0", em(3, 1, -0.2), pal(3, "A3", "moeda") + 0.5, 0.0, M + 3, 0.2, 0.3)
trilha("1bc8c73c4a", em(3, "A5", 0.0), pal(3, "A8", "tropeça") - 0.05, 0.0, M + 3, 0.5, 0.05); trilha("1bc8c73c4a", em(3, "A10", 0.0), em(3, "A12", -0.1), 16.0, M + 1.5, 0.6, 0.3); trilha("1bc8c73c4a", pal(3, "A12", "gastou"), em(3, 5, -0.3), 24.0, M + 3.5, 0.5, 0.5)
ambr(em(3, 1, -0.3), em(3, "A8", 0.2), -27, 6.0)
# 3.1–3.4 ninguém ri dele, nem com ele
for i in range(4): tic(em(3, 1, -0.05) + 0.5 * i, -14); poe(em(3, 1, -0.07) + 0.5 * i, passo(1.05), -18, nome="ele anda")
B(em(3, 1, 0.25), "6115e03863", -20, corta=1.1, some=0.5, pan=0.5, de=0.1); moedas(em(3, 1, 0.45), 0.7, -20, 0.5, 1.1)
pano(pal(3, 2, "tira") - 0.1, 0.35, -14, 0.2); 
for i in range(5): tic(pal(3, 2, "quando") + 0.4 * i, -16, 0.4 - 0.2 * i)
for i in range(4): poe(em(3, 3, 0.35) + 0.42 * i, toc(300 + 40 * i, 0.09, 0.8), -21, pan=-0.5 + 0.33 * i, nome="uma cabeça concorda")
for i in range(3): poe(em(3, 4, 0.08) + 0.27 * i, tum(230, 0.1, 0.025, 0.4), -14, nome="tapinha no topete"); poe(em(3, 4, 0.1) + 0.27 * i, mola(520 - 90 * i, 0.22, 0.3), -19, nome="o topete murcha")
# A2–A4 quem gosta, gasta
c = em(3, "A2", 0.05)
for i in range(5): poe(c + 0.27 * i, passo(1.3), -15, pan=-0.5 + 0.2 * i, nome="ela corre"); moe(c + 0.05 + 0.27 * i, -15, -0.5 + 0.2 * i, 1.0 + 0.05 * i); 
moedas(c + 1.5, 1.0, -15, 0.3); B(c + 1.7, "059b758c69", -18, corta=0.9, some=0.4, pan=0.3)
for i in range(4): risca9(pal(3, "A2", "É") + 0.15 + 0.28 * i, -13)
poe(em(3, "A3", 0.1), rola(1.0)[::-1] * 0.4 + 0.0, -20, nome="a moeda rola"); poe(em(3, "A3", 0.15), sininho(2900, 0.5), -24, nome="brilha"); moe(pal(3, "A3", "moeda") + 0.35, -12, 0.35)
poe(em(3, "A4", -0.12), esfrega(0.22, 4, (900, 5200)), -14, nome="o caderno abre")
# A5–A6 o balão escapa
poe(pal(3, "A5", "escapa") - 0.02, borracha(420, 760, 0.3), -13, nome="o barbante escorrega"); poe(pal(3, "A5", "escapa") + 0.25, vento(2.4, 180, 1500, 0.55), -14, nome="sobe com ele")
poe(em(3, "A6", 0.1), sininho(1568, 1.0), -17, nome="joia"); poe(pal(3, "A6", "joia") + 0.1, sininho(2093, 1.0), -19, nome="joia"); B(pal(3, "A6", "Tem") + 0.6, "c84a520e56", -22, corta=0.6, some=0.3) if "c84a520e56" in CAT and False else None
# A7 ninguém corre
poe(em(3, "A7", 0.1), ohh(1.5, 180, 240, 190), -15, nome="a rua olha"); poe(pal(3, "A7", "Ninguém") - 0.05, tum(75, 0.3, 0.08, 0.3), -14, nome="parada geral")
for i in range(5): poe(pal(3, "A7", "cinco") + 0.05 * i, toc(1500, 0.03, 0.3), -20, pan=-0.4 + 0.2 * i, nome="pé suspenso, tremendo")
for i in range(5): poe(pal(3, "A7", "passo") + 0.1 + 0.045 * i, passo(1.1 + 0.1 * i), -15, pan=-0.4 + 0.2 * i, nome="voltam o pé")
# A8–A9 a queda para cima: degrau, toldo, varal, sacada. Sem música
for i in range(3): poe(em(3, "A8", -0.05) + 0.42 * i, passo(1.05), -15, nome="ele anda"); tic(em(3, "A8", -0.03) + 0.42 * i, -17)
z = pal(3, "A8", "tropeça"); poe(z - 0.2, borracha(180, 700, 0.55), -9, nome="o cadarço estica"); B(z + 0.48, "596abf09f7", -8, corta=0.6, some=0.2); poe(z + 0.5, vento(1.1, 300, 4200, 0.5), -9, nome="voa", heroi=True)
a = pal(3, "A9", "toldo"); poe(a - 0.02, tum(85, 0.4, 0.1, 0.5), -7, nome="bate na lona", heroi=True); pano(a, 0.45, -9, -0.1, 200, 1800); poe(a + 0.12, borracha(300, 170, 0.45), -12, nome="a lona afunda")
b = pal(3, "A9", "joga") - 0.05; B(b, "596abf09f7", -7, corta=0.7, some=0.2, tom=0.85); poe(b + 0.02, vento(0.6, 260, 3600, 0.4), -10, nome="sobe", heroi=True)
v = pal(3, "A9", "varal") + 0.1; poe(v, borracha(240, 420, 0.4), -10, nome="a corda do varal desce"); pano(v, 0.6, -10, 0.2)
w = pal(3, "A9", "joga", 2) - 0.05; poe(w, mola(300, 0.7, 0.5), -12, nome="a corda canta"); poe(w + 0.03, vento(0.75, 260, 4200, 0.45), -15, nome="o voo maior", heroi=True)
s = pal(3, "A9", "sacada"); poe(s - 0.1, sininho(1046, 0.6), -18, nome="ao lado do balão, parado no ar"); poe(s + 0.5, tum(70, 0.45, 0.12, 0.45), -6, nome="senta no vaso", heroi=True); poe(s + 0.52, panela(260, 0.5), -12, nome="vaso de barro")
for i in range(5): poe(s + 0.8 + 0.17 * i, estalo(0.05, 1500, 6000, 0.01), -22, pan=-0.4 + 0.2 * i, nome="chove folha")
# A10–A11
poe(pal(3, "A10", "balão") - 0.05, vento(0.7, 200, 1400, 0.5), -18, nome="desce pelo barbante"); poe(pal(3, "A10", "mão") + 0.05, sininho(1318, 0.8), -15, nome="o balão está na mão")
poe(em(3, "A11", 0.9), ohh(1.3, 170, 210, 170), -18, nome="a rua, de boca aberta")
# A12 a Duda ri. Só ela
d = pal(3, "A12", "ri"); poe(d - 0.75, borracha(200, 430, 0.5), -14, nome="ela incha"); B(d - 0.12, "89e82501f1", -6, corta=1.5, some=0.35, de=0.3, heroi=True); moedas(d + 0.25, 1.5, -11, 0.1, 1.04)
poe(pal(3, "A12", "gastou"), rola(0.7) * 0.5, -21, nome="a moeda dela rola"); moe(pal(3, "A12", "você") + 0.05, -12)
# A13 dez riscos, e o topete levanta sozinho
for i in range(10): risca9(em(3, "A13", -0.15) + 0.11 * i, -14 + 0.3 * i)
poe(pal(3, "A13", "dez") + 0.62, mola(620, 0.5, 0.4), -12, nome="o topete levanta"); poe(pal(3, "A13", "dez") + 0.66, acorde([(0, NOTA(12)), (0.09, NOTA(16)), (0.18, NOTA(19))], 0.9), -15, nome="degrau")
