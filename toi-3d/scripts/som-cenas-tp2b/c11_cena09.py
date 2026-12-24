# Cena 9 (484,43–559,41 s): o piano. Tudo é piano: o vento passa nas cordas, os dentes tocam sozinhos, e o fim da queda é uma tecla só, desafinada.
CRU[0] = 2
RP = np.random.default_rng(9)
def tecla(n, d=1.1, dura=0.35, desaf=0.0):
    """uma tecla de piano: cordas quase afinadas e o martelo de feltro"""
    t = T(d); f = NOTA(n) * 2 ** (desaf / 12); y = sum((0.75 ** k) * np.sin(2 * np.pi * f * k * np.sqrt(1 + 0.0004 * k * k) * (1 + c) * t + k) * np.exp(-t * k ** 0.6 / dura) for k in range(1, 9) for c in (0, 0.0011, -0.0009)); y = pico(y); m = faixa(tum(190, 0.05, 0.012, 0.8), 80, 2400); y[: len(m)] += 0.25 * m[: len(y)]; return borda(y, 0.0015, 0.08)
def coro(t, notas, db, d=0.24, n=6, abre=0.03):
    for i, (dt, k, L) in enumerate(notas):
        y = sum(np.concatenate([np.zeros(int(abre * RP.random() * SR)), canta(k + o + 0.16 * RP.standard_normal(), L, sala=0.0), np.zeros(int(0.05 * SR))])[: int((L + 0.05) * SR)] for o in (0, 0, 0, -12, -12, 0)[:n]); poe(t + dt, faixa(y, 180, 5200), db, pan=0.25 * (-1) ** i, nome="a rua canta")
# o piano sobe
cama("7a9d03c5de", 484.43, 488.2, -20, 100, 3000, ent=0.4, sai=0.3); trilha("b047e0f269", 484.6, 497.0, 0.0, M + 8, 0.4, 0.1)
for a in (485.1, 486.6, 488.0, 489.2): poe(a, borracha(95, 130, 0.6), -14, nome="o cabo geme")
B(485.8, "131742e4ab", -20, corta=0.9, some=0.3, pan=0.3) if "131742e4ab" in CAT else None; poe(488.5, apito(1400, 1750, 0.16), -16, pan=0.3, nome="o homem da janela chama")
cama("7448021410", 488.1, 497.0, -25, ent=0.3, sai=0.05); poe(490.4, faixa(ruido(1.0), 60, 300) * np.hanning(int(1.0 * SR)), -12, nome="a sombra passa")
for k, n in enumerate((0, 2, 4, 5, 6.5, 9)): poe(491.95 + 0.17 * k, canta(n, 0.17, sala=0.1), -16, pan=-0.5 + 0.2 * k, nome="aquecem a voz")
for k in range(5): poe(493.7 + 0.3 * k, xilo(NOTA((0, 2, 4, 5, 7)[k] + 12), 0.2), -16, pan=0.2, nome="ele conta carinhas")
poe(495.75, mastiga(3, 0.19), -14, pan=-0.1, nome="biscoito"); poe(496.5, sininho(NOTA(19), 0.5), -18, nome="ela olha para cima")
# o tranco no fio
poe(497.3, faixa(ruido(0.3), 300, 2000) * np.hanning(int(0.3 * SR)), -16, nome="o saco de batata"); poe(498.3, borracha(200, 1500, 0.28), -9, nome="a linha estica"); poe(498.56, mola(880, 0.7, 0.5), -5, heroi=True, nome="o tranco"); poe(498.6, zumbe(1.9, 12), -14, nome="o fio treme"); poe(499.7, tum(48, 0.5, 0.18, 0.1), -9, nome="isso é sério")
# corre
trilha("0263f03d2c", 500.55, 513.3, 4.0, M + 11, 0.03, 0.05); poe(500.62, vento(0.45, 220, 3400, 0.25), -4, heroi=True, nome="arranca")
for k in range(4): poe(500.75 + 0.17 * k, tum(150 - 10 * k, 0.12, 0.03, 0.5), -14, pan=-0.3, nome="as batatas caem")
for a, p in ((501.75, -0.4), (502.95, 0.3), (504.0, -0.2)): poe(a, vento(0.5, 260, 2600), -9, pan=p, nome="por cima")
poe(502.1, toc(420, 0.1), -10, pan=0.2, nome="põe o vaso no lugar"); B(503.15, "c2c2c355eb", -9, corta=0.6, some=0.2); poe(503.2, tum(95, 0.25, 0.07, 0.3), -6, nome="o toldo é cama elástica"); poe(503.35, mola(300, 0.35), -9, nome="o toldo é cama elástica")
for k in range(11): poe(504.05 + 0.1 * k, toc(700 + 90 * (k % 4), 0.06, 0.7), -9 - 0.3 * k, pan=-0.5 + 0.1 * k, nome="as telhas batem palma")
for k, a in enumerate((505.7, 506.35, 507.0)): poe(a, tum(56 - 4 * k, 0.5, 0.14, 0.4), -5 + k, heroi=k == 2, pan=-0.4 + 0.4 * k, nome="três passos na ponte"); poe(a, panela(170 + 20 * k, 0.5), -12, pan=-0.4 + 0.4 * k, nome="três passos na ponte")
poe(507.5, estalo(0.05, 900, 8000, 0.006), -7, nome="o parafuso pula")
for k, a in enumerate((508.6, 508.86, 509.04, 509.17, 509.26)): poe(a, sininho(2050 + 60 * k, 0.3), -8 - 2 * k, pan=0.2, nome="tilinta no parapeito")
cama("578bf16ce3", 509.7, 513.2, -20, ent=0.4, sai=0.02); poe(510.6, sininho(1500, 0.5), -14, nome="uma chave de noite"); poe(511.8, catraca(7, 0.9, 1500), -9, heroi=True, nome="alguém aperta"); poe(512.8, clique(), -10, nome="alguém aperta")
# o cabo, fio a fio
for k, a in enumerate((513.4, 513.55, 513.69, 513.82, 513.94, 514.05, 514.15)): poe(a, estalo(0.05, 1400 + 200 * k, 9000, 0.005), -11 + k, pan=0.1 * (-1) ** k, nome="fio a fio"); poe(a, sininho(NOTA(24 - 2 * k), 0.2), -17, nome="fio a fio")
poe(514.32, estalo(0.12, 300, 8000, 0.03), -2, heroi=True, nome="arrebenta"); poe(514.34, mola(220, 0.8, 0.6), -6, nome="arrebenta"); poe(514.6, ohh(0.75, 330, 420, 470, 8), -11, nome="a calçada olha para cima")
trilha("0263f03d2c", 515.35, 522.95, 14.0, M + 10, 0.05, 0.02)
for k in range(17): poe(515.45 + 0.115 * k, tecla(int(RP.integers(-14, 20)), 0.7, 0.2), -9 - 0.15 * k, pan=0.9 * RP.random() - 0.45, nome="os dentes tocam sozinhos")
poe(515.4, vento(1.9, 140, 900, 0.8), -9, nome="o piano cai")
poe(517.75, vento(0.4, 260, 2400), -7, pan=-0.5, nome="do poste"); poe(518.5, tum(95, 0.25, 0.07, 0.3), -5, nome="para o toldo"); poe(518.52, mola(330, 0.35), -8, nome="para o toldo"); poe(518.75, vento(0.6, 260, 2800), -8, pan=0.3, nome="para a parede")
for k in range(4): poe(519.55 + 0.17 * k, toc(300, 0.1, 1.4), -7, pan=0.4, nome="corre na parede"); poe(519.55 + 0.17 * k, tum(130, 0.1), -9, pan=0.4, nome="corre na parede")
poe(520.5, tum(72, 0.35, 0.1, 0.5), -3, heroi=True, nome="para o nada"); poe(520.6, vento(2.2, 180, 1500, 0.85), -8, nome="para o nada")
poe(522.96, faixa(sum(tecla(n, 1.6, 0.7) for n in (-12, -5, 0, 4, 7)), 60, 3000), -6, heroi=True, nome="abraça um piano")
# 524,6 a 525,5: silêncio; e os andares, uma nota cada
poe(525.7, faixa(vento(3.6, 120, 1300, 0.95), 80, 3000), -9, nome="os andares passam")
for k, a in enumerate((526.9, 527.72, 528.43)): poe(a, tecla(12 - 4 * k, 0.7, 0.3), -9, nome="um andar, uma nota")
poe(529.55, tum(38, 0.7, 0.16, 0.7), -1, heroi=True, nome="os pés na calçada"); B(529.55, "c54bf9c99d", -6, corta=0.5, some=0.2); B(529.75, "773ac8e76d", -15, corta=1.4, some=0.4); poe(529.62, faixa(sum(tecla(n, 1.4, 0.4) for n in (-24, -17, -13)), 40, 900), -8, nome="o piano sente")
for k in range(9): poe(530.0 + 0.13 * k, toc(900 + 150 * (k % 3), 0.05, 0.5), -16 - 0.6 * k, pan=0.8 * RP.random() - 0.4, nome="pedrinha")
poe(532.35, faixa(vento(0.35, 300, 1500), 200, 2500), -17, nome="doze franjas"); poe(533.3, tecla(9.4, 1.6, 0.6), -5, heroi=True, nome="plim")
# parabéns: um começa errado, a rua vem atrás
poe(535.0, toc(800, 0.05, 0.5), -16, nome="o Gil"); cama("9b8f637dbf", 534.9, 556.0, -26, ent=0.4, sai=0.6)
P = [(0.0, -5, 0.2), (0.22, -5, 0.13), (0.37, -3, 0.33), (0.72, -5, 0.33), (1.07, 0, 0.33), (1.42, -1, 0.6)]; P2 = [(2.1, -5, 0.2), (2.32, -5, 0.13), (2.47, -3, 0.33), (2.82, -5, 0.33), (3.17, 2, 0.33), (3.52, 0, 0.7)]
poe(537.25, canta(-6.4, 0.3, sala=0.1), -13, pan=-0.4, nome="um começa errado"); coro(537.45, P[1:], -11); coro(537.45, P2, -13)
for k in range(6): poe(537.8 + 0.35 * k, estalo(0.06, 700, 4200, 0.012), -15, pan=0.4 * (-1) ** k, nome="palma")
poe(540.7, sininho(NOTA(24), 0.6), -16, pan=0.3, nome="a vela no pão"); poe(541.45, sopro(0.25), -15, pan=0.3, nome="ele sopra")
# o campeão
for k in range(5): poe(541.8 + 0.62 * k, tum(62, 0.35, 0.1, 0.3), -9, pan=0.3 - 0.06 * k, nome="passo grande")
poe(545.0, faixa(ruido(0.25), 500, 3000) * np.hanning(int(0.25 * SR)), -16, nome="tira o chapéu"); poe(545.6, borracha(90, 60, 0.4), -14, nome="ele se agacha"); poe(549.4, tum(120, 0.12), -12, nome="tapinha no joelho"); poe(549.75, tum(120, 0.12), -12, nome="tapinha no joelho")
poe(550.55, borracha(80, 190, 0.8), -9, nome="o piano sobe"); poe(551.3, faixa(sum(tecla(n, 1.2, 0.5) for n in (0, 4, 7, 12)), 90, 4500), -9, heroi=True, nome="o piano sobe"); poe(551.95, estalo(0.07, 600, 4500, 0.014), -8, nome="uma palma"); poe(552.25, estalo(0.07, 600, 4500, 0.014), -9, nome="uma palma")
poe(552.55, palmas(2.4), -9, nome="a rua aplaude"); B(552.8, "cefcc30a87", -13, corta=1.9, some=0.6); poe(553.5, sininho(NOTA(16), 0.9), -17, nome="uma lágrima só"); poe(553.95, faixa(ruido(0.1), 1500, 6000) * np.hanning(int(0.1 * SR)), -19, nome="é pó")
poe(554.5, tum(80, 0.25), -9, nome="sai do buraco"); fio(554.6, 4.6, -12, 0, ent=0.8, sai=0.8)
for k in range(22): poe(555.0 + 0.09 * k, sininho(NOTA((0, 4, 7, 9, 12)[k % 5] + 12 * (k % 3)), 0.25), -18, pan=0.85 * (-1) ** k, nome="o bairro todo")
poe(557.5, sininho(NOTA(19), 0.4), -19, pan=-0.5, nome="procura"); poe(557.95, sininho(NOTA(17), 0.4), -20, pan=0.5, nome="procura"); poe(558.6, sininho(NOTA(5), 0.8), -18, nome="não é ela")
CRU[0] = False
