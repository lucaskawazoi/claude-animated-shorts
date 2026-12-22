# Efeitos e trilha da cena 13 (436,31–481,01). Instantes = corte do plano + o MESMO nome de cena13.tsx e cena13b.tsx.
# `pesado`, `junta` e `pingos` vêm de c07.py. O tema do gigante (2f07adb31a) para no desenho da cabine e não volta.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)


RUA, GENTE = "840c2f44ac", "d73036a5fb"
B(436.31, RUA, -29, corta=2.9, some=0.2)
# ---------------- 13.1 de novo
p = em(436.31); [p(0.05 + 0.115 * k, esfrega(0.09, 5, (2400, 7200)), -17, nome="escova") for k in range(8)]; p(0.94, borracha(80, 420, 0.42), -8, nome="cresce escovando"); p(1.36, pesado(1.2), -9, nome="gigante"); p(1.48, bib("e6feafeb4b"), -14, corta=0.5, nome="plim do dente"); p(1.7, xilo(NOTA(19), 0.4), -13, nome="pisca"); p(1.82, sopro(0.16), -18, nome="a espuma cai")
p = em(438.33); p(0.2, junta(sopro(0.3), 0.7 * tum(120, 0.2, 0.05)), -7, nome="flop, a espuma no conversível"); p(0.46, borda(faixa(ruido(0.12), 200, 3000) * np.exp(-T(0.12) / 0.03), 0.001, 0.03), -8, nome="o guarda-chuva abre"); p(0.62, xilo(NOTA(-3), 0.2), -17, nome="nem olha")
# ---------------- 13.2 a fila
B(439.26, GENTE, -20, corta=2.98, some=0.12); p = em(439.26); p(0.1, esfrega(0.2, 6, (300, 1400)), -17, nome="o sofá treme"); p(0.92, borracha(600, 900, 0.12), -16, nome="puxa o fio do padre"); p(1.12, balao(0.1), -17, nome="os balões"); [p(1.75 + 0.1 * k, apito(1900 + 120 * (k % 3), 2300, 0.05), -20, nome="piu") for k in range(6)]; p(2.45, bib("265ed3043f"), -13, corta=0.4, tom=0.9, nome="a mãe pata")
# ---------------- 13.3 e 13.4 as senhas
B(442.19, GENTE, -27, corta=5.7, some=0.3); p = em(442.19); [p(a, bib("67831d306f"), -6, corta=0.5, nome="carimbo") for a in (0.18, 0.36)]; p(0.6, catraca(12, 0.3, 2900), -14, nome="trena"); p(0.9, clique(), -13, nome="trava"); p(1.2, borracha(420, 260, 0.16), -16, nome="menos"); p(1.24, bib("dede91b9bf"), -15, corta=0.25, nome="toma a senha 12")
p = em(444.02); [p(0.06 + 0.12 * k, toc(1700, 0.03, 0.4), -20, nome="ponta do pé") for k in range(4)]; p(0.56, junta(catraca(5, 0.14, 3400), 0.7 * sininho(1568, 0.6)), -8, nome="a senha 47"); p(0.72, xilo(NOTA(12), 0.2), -13, nome="olha!"); p(0.82, xilo(NOTA(16), 0.2), -13, nome="olha!"); p(0.92, xilo(NOTA(19), 0.4), -13, nome="olha!")
p = em(445.3); [p(0.44 + 0.12 * k, passo(1.6), -16, pan=-0.2 + 0.06 * k, nome="corre") for k in range(7)]
p = em(446.58); p(0.3, esfrega(0.1, 4, (3000, 8000)), -17, nome="aperta a folha"); p(0.5, xilo(NOTA(7), 0.2), -16, nome="segredo"); p(0.74, vento(0.5, 260, 2600, 0.7), -15, nome="olha para cima")
# ---------------- 13.5 a senha 1
p = em(447.92); p(0.1, bib("dede91b9bf"), -16, corta=0.2, nome="mostra a senha"); p(0.62, junta(toc(380, 0.1), 0.6 * apito(500, 980, 0.12)), -13, nome="é para lá")
p = em(449.21); p(0.28, vento(0.4, 200, 1800, 0.5), -16, nome="abaixa a cara"); p(0.5, junta(pesado(1.4), 0.3 * bib("cefcc30a87")[: int(0.7 * SR)]), -12, nome="acena")
p = em(449.98); p(0.2, xilo(NOTA(4), 0.3), -15, nome="não é para ela"); p(0.32, vento(0.4, 900, 180, 0.4), -14, nome="a sombra passa"); [p(0.1 + 0.34 * k, pesado(0.9), -11 - 3 * k, pan=-0.3 - 0.3 * k, nome="passos do gigante") for k in range(2)]
# ---------------- 13.6 o navio
B(450.52, "f567a09fd7", -20, corta=1.5, some=0.1); p = em(450.52); p(0.1, bib("b0d48e0b1d"), -9, nome="buzina do navio"); p(0.4, bib("1edd5cd908"), -19, corta=0.9, some=0.2, nome="aço raspando"); p(1.0, bib("265ed3043f"), -20, corta=0.4, nome="patos passam")
p = em(452.0); p(0.0, bib("b0d48e0b1d"), -14, tom=1.18, corta=0.5, pan=0.6, nome="os outros buzinam"); p(0.46, junta(catraca(3, 0.1, 1800), toc(300, 0.1)), -13, nome="viram os três"); p(1.12, borda(faixa(ruido(0.12), 200, 3000) * np.exp(-T(0.12) / 0.03), 0.001, 0.03), -11, pan=0.4, nome="guarda-sol")
# ---------------- 13.7 a escavadeira pequenininha
p = em(453.62); p(0.0, vento(0.92, 2600, 200, 0.4), -13, nome="desce pelo casco"); [p(0.54 + 0.09 * k, motorzinho(0.12, 88 + 8 * (k % 2)), -16 if k < 5 else -14, nome="tac-tac do motorzinho") for k in range(14)]; p(1.2, esfrega(0.26, 3, (400, 2800)), -14, nome="uma pazinha")
p = em(455.47); [p(0.0 + 0.1 * k, motorzinho(0.12, 88), -20, nome="motorzinho") for k in range(6)]; p(0.3, sopro(0.24), -16, nome="enxuga o suor"); p(0.42, apito(700, 1500, 0.2), -16, nome="lá vem o peixe"); p(0.72, junta(tum(150, 0.12, 0.03), 0.6 * estalo(0.06)), -11, nome="caiu na pá"); [p(0.8 + 0.07 * k, estalo(0.04, 700, 3000, 0.008), -17, nome="flop") for k in range(4)]; p(1.16, apito(1500, 700, 0.3), -14, nome="devolve"); p(1.5, bib("f5ebde1f16"), -14, corta=0.4, nome="tchibum")
# ---------------- 13.8 ônibus-patins
p = em(457.15); p(0.0, borracha(120, 320, 0.5), -14, nome="calça"); p(0.5, junta(bib("b6394e3a85")[int(0.9 * SR) : int(1.3 * SR)], pesado(1.4)), -6, nome="a porta do ônibus fecha no pé"); [p(a, junta(toc(240, 0.2, 1.4), toc(900, 0.2), 0.5 * sininho(660, 0.4)), -7, nome="bate um no outro") for a in (1.12, 1.42)]; p(1.2, bib("c1d9f7ff56") if False else catraca(4, 0.14, 4200), -18, pan=0.4, nome="chaves")
p = em(458.91); [p(a, junta(esfrega(0.36, 2, (1200, 6500)), 0.5 * vento(0.36, 300, 2600)), -9, pan=q, nome="asfalto como gelo") for a, q in ((0.0, -0.5), (0.4, 0.5), (0.82, -0.4))]; [p(0.1 + 0.15 * k, sininho(1318 * (1 + 0.06 * k), 0.2), -17, pan=0.5 * (-1) ** k, nome="os semáforos ficam verdes") for k in range(7)]; p(1.2, junta(borracha(1500, 700, 0.46), 0.8 * esfrega(0.46, 4, (2500, 9000))), -7, nome="freada de lado"); p(1.24, bib("5e3ff0b0e8"), -13, nome="faísca")
# ---------------- 13.9 só por charme
p = em(460.59); p(0.0, rufo(1.0, 1.0), -14, nome="tambor"); p(0.36, toc(1200, 0.05), -15, nome="morde"); p(1.02, junta(sopro(0.7), 0.7 * borracha(120, 360, 0.7)), -9, nome="sopra"); p(1.24, borracha(240, 520, 0.44), -13, nome="vai, vai, vai"); p(1.72, junta(apito(520, 170, 0.4, vib=0.05), 0.4 * balao(0.2)), -8, nome="fuén"); p(2.0, xilo(NOTA(19), 0.4), -12, nome="pisca")
p = em(463.06); p(0.1, borracha(300, 620, 0.14), -15, nome="o bebê imita"); p(0.26, junta(toc(1900, 0.06), 0.8 * bib("13e104b3c4")[: int(0.2 * SR)]), -8, nome="nhac"); p(0.32, apito(640, 1300, 0.3, vib=0.04), -11, nome="ai!"); p(0.62, bib("fe2dcbf9ba"), -15, corta=0.3, tom=1.1, nome="satisfeito")
# ---------------- 13.10 puxa
p = em(463.95); p(0.0, bib("746a520987"), -14, corta=0.6, nome="cem cordas"); p(0.42, vento(0.24, 300, 2200), -16, nome="vira de costas"); p(0.68, junta(pesado(1.0), 0.6 * bib("787100da6f")[: int(0.7 * SR)]), -7, nome="puxa"); p(0.8, bib("1edd5cd908"), -14, corta=0.7, nome="aço gemendo"); [p(0.74 + 0.1 * k, toc(140 + 6 * k, 0.09, 1.3), -15, nome="corda esticando") for k in range(6)]
p = em(465.37); p(0.0, bib("787100da6f"), -12, corta=0.95, some=0.1, nome="gira como ponteiro"); p(0.3, bib("18d0be1b90"), -15, corta=0.9, some=0.3, nome="água livre"); p(0.98, junta(pesado(1.1), 0.5 * balao(0.3)), -7, nome="soltou"); [p(1.0 + 0.09 * k, bib("b0d48e0b1d"), -13, tom=0.86 + 0.13 * k, corta=0.7, pan=-0.6 + 0.4 * k, nome="a fila inteira buzina") for k in range(4)]
# ---------------- 13.11 e 13.12 o homem da escavadeira
p = em(466.57); p(0.0, bib("cefcc30a87"), -16, corta=0.7, some=0.35, nome="a festa é para o gigante"); p(0.0, motorzinho(0.2, 88), -15, nome="o motorzinho"); p(0.2, borracha(110, 50, 0.24), -14, nome="apaga"); p(0.5, esfrega(0.12, 4, (900, 4200)), -15, nome="limpa a mão na calça")
p = em(468.02); p(0.0, vento(0.36, 200, 1500, 0.6), -16, nome="o dedo desce"); p(0.36, junta(tum(70, 0.3, 0.08), 0.4 * toc(300, 0.1)), -12, nome="encosta do lado")
p = em(468.89); p(0.06, sininho(1175, 0.9), -15, nome="o desenho"); p(0.2, sininho(1568, 0.9), -17, nome="o desenho")
p = em(469.53); p(0.02, bib("dede91b9bf"), -18, corta=0.3, nome="a folha dela"); em(469.89)(0.1, xilo(NOTA(0), 0.6), -14, nome="lembrou"); B(470.0, GENTE, -26, corta=0.6, some=0.05, pan=0.6)
# ---------------- 13.13 a cidade olha
p = em(470.53); [p(0.08 + 0.42 * k, pesado(1.0), -8, pan=0.4 - 0.4 * k, nome="passo do gigante") for k in range(3)]; p(0.26, junta(*[np.pad(toc(500 + 90 * k, 0.08), (int(0.012 * k * SR), 0)) for k in range(8)]), -10, nome="todo mundo vira junto"); p(0.34, bib("545f8f5e9f"), -14, corta=2.0, some=0.4, de=0.4, nome="ohhh")
p = em(471.6); [p(0.1 + 0.42 * k, pesado(1.0), -12, nome="passo do gigante") for k in range(2)]; p(0.5, xilo(NOTA(12), 0.3), -14, nome="para mim?"); p(0.62, xilo(NOTA(19), 0.4), -14, nome="para mim!")
_g = np.random.default_rng(3); p = em(472.58); [p(0.06 + 0.05 * k, clique(), -15 - 4 * _g.random(), pan=1.4 * _g.random() - 0.7, nome="cem cliques") for k in range(14)]; p(0.0, bib("545f8f5e9f"), -19, corta=1.8, some=0.5, de=1.0, nome="a multidão"); p(0.74, vento(0.6, 260, 2400, 0.7), -17, nome="a câmera sobe"); p(1.2, junta(xilo(NOTA(16), 0.5), xilo(NOTA(23), 0.5)), -13, nome="pose no espelho"); p(1.62, clique(), -10, nome="um clique mais seco")
# ---------------- 13.14 e 13.15 a vez dela
p = em(474.41); p(0.36, junta(toc(1300, 0.08), 0.9 * sininho(1318, 1.0)), -6, nome="plim, 47"); p(0.62, borracha(300, 620, 0.12), -13, nome="pula"); [p(0.88 + 0.09 * k, passo(1.6), -15, nome="corre") for k in range(4)]; p(1.3, vento(0.4, 1200, 260, 0.4), -19, nome="céu vazio")
p = em(476.28); p(0.14, xilo(NOTA(7), 0.2), -17, nome="fecha um olho"); B(476.86, GENTE, -31, corta=1.05, some=0.2, pan=0.5); em(476.86)(0.5, toc(900, 0.05, 0.5), -19, nome="dois centímetros")
B(477.95, RUA, -29, corta=3.0, some=0.4); p = em(477.95); [p(a, esfrega(0.18, 3, (2200, 7600)), -13, nome="dobra") for a in (0.12, 0.64)]; [p(a, toc(1500, 0.04, 0.4), -18, nome="acerta a ponta") for a in (0.4, 0.9)]; p(0.3, toc(260, 0.12), -19, pan=0.6, nome="cadeira dobrada"); p(1.2, esfrega(0.22, 3, (1200, 5200)), -16, nome="guarda no bolso"); [p(a, tum(170, 0.1, 0.025, 0.5), -12, nome="tapinha no bolso") for a in (1.62, 1.86)]; p(2.2, tum(110, 0.16, 0.04), -16, nome="senta no degrau"); p(2.5, bib("265ed3043f"), -20, corta=0.35, tom=0.8, pan=-0.4, nome="a mãe pata senta do lado"); p(2.62, vento(0.5, 420, 140, 0.5), -17, nome="uma sombra passa")
trilha("2f07adb31a", 437.2, 443.9, 14.0, M + 1.5, 0.3, 0.3)
trilha("2f07adb31a", 450.5, 466.6, 30.0, M + 1.5, 0.3, 0.5)
trilha("35d4d9451e", 468.9, 470.6, 0.4, M + 1, 0.2, 0.2)
trilha("35d4d9451e", 475.7, 481.0, 8.0, M + 1.5, 0.5, 0.4)

# ------------------------------------------------------------------ o curtir e o sininho (src/v4/curtir.tsx): três toques leves
p = em(471.62); p(0.05, apito(420, 900, 0.1, 0.8), -15, pan=0.45, nome="curtir entra"); p(0.78, junta(clique(), 0.7 * xilo(NOTA(16), 0.3)), -12, pan=0.35, nome="curtir"); p(1.62, junta(clique(), 0.8 * sininho(1568, 0.8)), -12, pan=0.55, nome="sininho"); p(2.52, apito(900, 420, 0.1, 0.8), -17, pan=0.45, nome="curtir sai")
