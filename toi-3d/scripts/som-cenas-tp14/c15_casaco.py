# Cena 15 (711,3–750 s): o casaco. O motor dele nunca mais toca. A festa cala, o vento chega de verdade, dois segundos de nada, e a valsa só entra em «Tem.»
VALSA15 = "c5f1b6e6de"; RISO15 = "90280b23c0"
def venta15(a, b, db=-13): poe(a, borda(faixa(ruido(b - a), 160, 2600) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.6 * T(b - a) + 1)), 0.25, 0.4), db, nome="venta mesmo")
# a festa se cala e faz roda
poe(P("15.1", 0.0), 0.8 * bib(RISO15)[: int(1.0 * SR)] * np.linspace(1, 0, int(1.0 * SR)) ** 1.5, -17, nome="a festa se cala")
for k in range(6): poe(P("15.1", 0.45 + 0.09 * k), passo(0.95), -21, pan=-0.6 + 0.24 * k, nome="abrem a roda")
# o pé
poe(P("15.3a", 0.42), faixa(borracha(160, 240, 0.5), 90, 1500), -13, nome="o tênis descola", heroi=True); susto_geral(P("15.3b", 0.1), -13); poe(P("15.3b", 0.35), sopro(0.16), -17, nome="o Teo enche a bochecha")
poe(P("15.4b", 0.85), toc(1500, 0.05, 0.2), -20, nome="pinga da camiseta")
for k in range(9): poe(P("15.4b", 0.75 + 0.055 * k), toc(2300 + 120 * (k % 2), 0.018, 0.2), -24, nome="queixo batendo")
# vento de verdade
venta15(P("15.5", 0.02), P("15.6b", 0.3)); poe(P("15.5", 0.05), vento(1.1, 250, 3200), -8, nome="o vento chega", heroi=True)
for k in range(6): poe(P("15.5", 0.1 + 0.13 * k), sopro(0.12), -15, pan=-0.5 + 0.2 * k, nome="um chapéu voa")
for k in range(8): poe(P("15.6a", 0.05 + 0.24 * k), esfrega(0.1, 6, (150, 1400)), -15, pan=0.4, nome="o casaco bate no vento")
for k in range(5): poe(P("15.6a", 0.16 + 0.06 * k), passo(0.95), -16, pan=-0.6 + 0.3 * k, nome="um passo para trás")
venta15(P("15.6b", 0.1), P("15.7", 0.3), -25); poe(P("15.6b", 0.36), toc(2100, 0.02, 0.2), -22, nome="ele pisca"); poe(P("15.6b", 1.35), copo(1568, 0.6), -21, nome="ele entende")
# «Tem.»
trilha(VALSA15, Q("15.7") + 0.12, P("15.9b", 0.0), 0.0, M + 9, 0.12, 0.35)
poe(Q("15.8", "chao") + 0.02, toc(230, 0.14, 1.3), -8, nome="o pé pousa", heroi=True); poe(Q("15.8", "chao") + 0.03, talher(1500, 0.5), -19, nome="o parafuso dela")
for k in range(3): poe(P("15.8b", 0.1 + 0.16 * k), clique(), -13, nome="um botão de madeira")
# vocês todos sabiam
poe(P("15.9a", 0.95), esfrega(0.1, 6, (400, 2400)), -19, nome="olha para um lado"); assobia(P("15.9b", 0.12), [(0.0, 7, 0.16), (0.2, 9, 0.16), (0.4, 7, 0.3)], -15, -0.4); assobia(P("15.9b", 0.2), [(0.0, 4, 0.2), (0.25, 5, 0.3)], -17, 0.4)
poe(P("15.10", 0.02), 1.0 * sopro(0.32), -9, nome="a bochecha do Teo esvazia", heroi=True); poe(P("15.10", 0.03), apito(900, 320, 0.3, vib=0.03), -18, nome="a bochecha do Teo esvazia")
RI15 = Q("15.11", "pessimos") + 0.45
B(RI15 + 0.12, RISO15, -14, corta=1.6, some=0.7); trilha(VALSA15, RI15, P("15.14", 0.4), 20.0, M + 8, 0.2, 0.6)
# o furo e a estrela
poe(P("15.12a", 0.3), esfrega(0.12, 6, (400, 2400)), -19, nome="o vizinho espia"); poe(P("15.12b", 0.02), esfrega(0.22, 5, (200, 1800)), -13, nome="ergue o casaco"); poe(P("15.12b", 0.5), vento(0.6, 700, 1600), -21, nome="vento no furo")
poe(P("15.13b", 0.2), estalo(0.05, 300, 2600, 0.014), -8, nome="a estrela tapa o furo", heroi=True); poe(P("15.13b", 0.24), sininho(NOTA(12), 0.9), -13, nome="a estrela")
# de noite, na ponte
grilos(P("15.14", 0.1), Q("16.1") - 0.3, -28); cama("f8ac6844f2", P("15.14"), Q("16.1") - 0.2, -35, lo=40, hi=500, ent=0.4, sai=0.4)
for k in range(5): poe(P("15.14", 0.12 + 0.52 * k), passo(0.75), -15, pan=-0.3 + 0.12 * k, nome="ela vem devagar")
poe(P("15.14", 0.4), talher(1000, 0.4), -21, nome="a chave no ombro"); poe(P("15.15", 1.0), estalo(0.05, 300, 2400, 0.016), -12, nome="cruza os braços"); poe(P("15.15", 0.3), mola(190, 0.3, 0.2), -19, nome="a mola do sofá")
poe(P("15.16b", 0.1), esfrega(0.24, 5, (200, 1700)), -14, nome="oferece o casaco")
trilha(CX11, P("15.16b", 0.5), Q("16.1") - 0.1, 0.0, M + 6, 0.3, 0.4)
for k in range(2): poe(P("15.17", 0.25 + 0.6 * k), catraca(5, 0.3, 1500), -12, nome="agora quem aperta é ele", heroi=k == 0)
poe(P("15.17", 0.5), ronco(0.8), -20, tom=1.35, nome="ela dorme")
