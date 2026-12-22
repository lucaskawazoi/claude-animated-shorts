# Efeitos e trilha da cena 20 (a cadeira continua vazia). Instantes = tt do plano em cena20.tsx e cena20b.tsx. Usa as ferramentas `l2…` de c05.py e c19.py.
def l2_teclinha(f, d=0.34):
    """tecladinho de brinquedo: onda quadrada mansa e tremida"""
    t = T(d); p = varre(f * (1 + 0.006 * np.sin(2 * np.pi * 6 * t))); return borda(faixa(np.tanh(2.6 * np.sin(p)) + 0.22 * np.sin(2 * p), 220, 5200) * np.exp(-t / (0.5 * d)), 0.003, 0.05)
def l2_tecla(k):
    """altura da tecla k (0–7, dó maior); k quebrado = duas teclas de uma vez"""
    E = (0, 2, 4, 5, 7, 9, 11, 12); return [NOTA(E[int(k)] - 12)] + ([NOTA(E[int(k) + 1] - 12)] if k % 1 else [])
def l2_abafa(y, hi=420): return faixa(np.asarray(y, float), 50, hi, 0.4)

# a festa ao fundo: cai quando ele corre pela mesa, some em «quá, quá» e volta com as velas
l2_festa(675.95, 679.38, -30); l2_festa(679.38, 685.2, -33, 3.0); l2_festa(690.4, 692.85, -28, 1.0); l2_festa(694.95, 697.5, -31, 4.0)
trilha("7079b8db22", 679.38, 682.62, 14.0, M - 2, sai=0.1)
trilha("1bc8c73c4a", 696.3, 700.96, 0.0, M - 1, ent=0.5, sai=0.25)

# 20.1 enche o peito três vezes, grita, e sai um fiozinho de voz
e = l2(675.71)
for k, tt in enumerate((0.06, 0.28, 0.50)): e(tt, l2_respira(0.11 + 0.01 * k), -10 + 2 * k, nome="enche o peito")
e(0.86, borracha(700, 1500, 0.2), -12, nome="abre a boca"); e(0.92, "93149ad970", -15, tom=1.9, corta=0.34, some=0.14, nome="a vozinha")
e = l2(677.15); e(0.44, borracha(1300, 2000, 0.62), -16, nome="o fio de voz sobe"); e(1.0, "90280b23c0", -13, corta=0.75, some=0.35, nome="a mesa ri de outra coisa"); e(1.27, estalo(0.07, 2000, 9000, 0.007), -6, nome="o fio arrebenta"); e(1.30, apito(1900, 700, 0.24), -13, nome="cai"); e(1.56, toc(1100, 0.1, 0.8), -8, nome="na cabeça dele"); e(1.74, xilo(NOTA(3), 0.2), -13, nome="é a minha voz?")
# 20.2 corre até a orelha: pula o garfo, escorrega na migalha, sobe pela manga
e = l2(679.38)
for k in range(5): e(0.04 + 0.112 * k, passo(2.4), -15, pan=-0.3 + 0.06 * k, nome="corre")
e(0.62, borracha(360, 900, 0.2), -10, nome="pula o garfo"); e(1.04, toc(1500, 0.1, 0.9), -9, nome="cai do outro lado")
for k in range(3): e(1.12 + 0.105 * k, passo(2.4), -15, pan=0.1 * k, nome="corre")
e(1.42, esfrega(0.26, 9, (1500, 6500)), -9, pan=0.25, nome="escorrega na migalha")
e = l2(681.23)
for k in range(4): e(0.06 + 0.12 * k, esfrega(0.07, 14, (900, 4200)), -13, pan=-0.1, nome="escala a manga")
e(0.62, passo(1.8), -11, nome="ombro"); e(1.06, l2_respira(0.34), -9, nome="enche o peito")
e = l2(682.70); e(0.0, faixa(ruido(0.3), 1800, 5200) * np.hanning(int(0.3 * SR)), -13, nome="cochicha"); e(0.06, vento(0.4, 200, 900, 0.6), -7, nome="ela vira a cabeça"); e(0.35, xilo(NOTA(10), 0.1), -13, nome="ué"); e(0.47, borracha(500, 900, 0.14), -11, nome="se equilibra"); e(0.63, apito(1500, 500, 0.32), -10, nome="cai do ombro"); e(0.97, tum(150, 0.16, 0.04, 1.1), -6, nome="no pano")
# 20.3 a porta, outra vez: ninguém
e = l2(683.95); e(0.06, "f8a3e98b8c", -14, corta=0.6, some=0.25, pan=0.3, nome="a porta range"); e(0.34, esfrega(0.22, 6, (1600, 7000)), -19, pan=0.3, nome="uma folha rola")
e = l2(684.64); e(0.24, l2_respira(0.24, False), -17, nome="a Lia murcha")
# 20.4 e 20.5 a música é nossa: cada pisão é uma tecla
e = l2(685.17)
for k in range(2): e(0.02 + 0.1 * k, passo(2.4), -14, nome="pega impulso")
e(0.24, borracha(420, 980, 0.16), -11, nome="pula")
for i, (t, k, j) in enumerate(NOTAS_20 := [(685.62, 3, "cai"), (686.25, 4, "dois"), (686.47, 6, "dois"), (686.70, 5, "gira"), (686.95, 3.5, "abre"), (687.18, 2, "costas"), (687.36, 1, "costas"), (687.62, 2, "volta"), (687.84, 4, "chuta"), (688.04, 5, "chuta"), (688.24, 4, "dois"), (688.50, 2, "pose"), (688.90, 4, "dois"), (689.10, 5, "gira"), (689.30, 7, "dois"), (689.55, 5.5, "abre"), (690.00, 7, "fim")]):
    for f in l2_tecla(k): poe(t, l2_teclinha(f, 0.6 if j in ("cai", "pose", "fim") else 0.32), -8 if i else -4, nome=f"tecla {k}", heroi=not i)
    poe(t, passo(1.7), -17, nome="o pé na tecla")
    if i > 2 and t < 689.9: poe(t, tum(98, 0.12, 0.04, 0.4), -13, nome="bum"); poe(t + 0.11, estalo(0.05, 3500, 9000, 0.006), -20, nome="tch")
e(0.72, xilo(NOTA(14), 0.12), -14, nome="opa: saiu som")
e = l2(688.77); e(0.10, vento(0.24, 260, 900, 0.6), -13, nome="as cabeças viram"); e(0.36, "6d33871ddd", -17, corta=0.6, some=0.3, nome="a festa puxa o ar")
e = l2(690.42); e(0.02, "335b9cb4be", -10, corta=1.5, some=0.7, nome="palmas para o cachorro"); e(0.34, apito(500, 1100, 0.2), -14, pan=0.3, nome="o chapéu voa"); e(0.46, "33464f9d32", -8, corta=0.5, some=0.2, tom=0.8, nome="au, au")
e = l2(691.00); e(0.26, "392f0e138b", -19, corta=0.3, some=0.15, nome="a Lia ri")
e = l2(691.36); e(0.36, borracha(520, 240, 0.24), -11, nome="os braços dele descem")
# 20.6 «quá, quá»: chama e não vai som nenhum; 20.7 silêncio escrito
e = l2(691.78)
for k in range(3): e(0.02 + 0.11 * k, passo(2.4), -14, nome="corre para ela")
e(1.10, apito(420, 300, 0.1, 1.4), -10, nome="quá"); e(1.28, apito(420, 280, 0.12, 1.4), -10, nome="quá"); e(1.60, borracha(300, 130, 0.16), -17, nome="a voz perde a força"); e(1.72, tum(120, 0.12, 0.03, 0.5), -15, nome="e cai na toalha")
e = l2(693.54); e(0.13, tum(52, 0.3, 0.1, 0.3), -9, nome="a mão para no ar"); e(0.70, "08d5bfb6c9", -15, corta=0.4, some=0.16, nome="papel de bala")

# 20.8 puxa a cordinha e acende: fuh, fuh, fuh
e = l2(694.81); e(0.17, clique(), -5, pan=-0.2, nome="apaga a lâmpada"); e(0.20, "6d33871ddd", -18, corta=0.5, some=0.3, nome="ohh"); e(0.37, "7edd929889", -8, corta=0.3, some=0.1, nome="risca o fósforo")
e = l2(695.46); e(0.02, vento(0.34, 90, 420, 0.6), -11, nome="o fósforo passa por cima dele")
for i in range(6): e(0.40 + 0.085 * i, "06aa729962", -8 - 0.5 * i, tom=0.86 + 0.07 * i, corta=0.3, some=0.16, pan=-0.4 + 0.16 * i, nome="fuh"); e(0.41 + 0.085 * i, xilo(NOTA((0, 4, 7, 12, 16, 19)[i]), 0.4), -16, pan=-0.4 + 0.16 * i, nome="acende")
e(0.52, borracha(500, 1200, 0.1), -13, nome="leva um susto")
e = l2(696.42); e(0.15, tum(58, 0.6, 0.2, 0.12), -4, nome="a sombra dele, gigante", heroi=True); e(0.60, xilo(NOTA(7), 0.3), -13, nome="sou eu?"); e(0.80, xilo(NOTA(4), 0.18), -14, nome="inclina a cabeça"); e(0.98, xilo(NOTA(4), 0.18), -14, nome="a sombra também")
# 20.9 a avó pergunta; ele ergue o braço; ela sopra o fósforo
B(697.45, "4fd17adab5", -27, corta=1.9, some=0.5, de=0.6)
e = l2(697.57); e(0.90, borracha(180, 330, 0.7), -18, nome="a sombra ergue o braço"); e(1.80, sopro(0.24), -11, nome="sopra o fósforo"); e(1.92, estalo(0.05, 2500, 8000, 0.006), -20, nome="apaga")
# 20.10 a porta e os grilos
B(699.66, "27c0154c31", -21, corta=2.3, some=0.5)
e = l2(699.66); e(0.10, "f8a3e98b8c", -17, corta=0.6, some=0.25, tom=0.86, pan=0.3, nome="a porta range")
# 20.11 «Ninguém.» a palavra bate no dedo dele
e = l2(701.00); e(0.18, tum(84, 0.26, 0.08, 0.2), -8, nome="o polegar para no caminho"); e(0.36, l2_respira(0.3, False), -20, nome="murcha")
# 20.12 fecha os olhos; ele se despede da sorte dele: a respiração dela enche o quarto
e = l2(702.00); e(0.06, "680eb8e03d", -17, corta=0.4, some=0.2, nome="a coroa vira")
for tt in (0.28, 0.40, 0.52): e(tt, "e1caf5366b", -21, corta=0.12, some=0.05, tom=1.5, nome="acena")
for k, tt in enumerate((1.62, 1.86, 2.10)): e(tt, l2_respira(0.24 + 0.03 * k), -9 + 3 * k, nome="ela enche o peito")
e(1.70, apito(700, 1500, 0.1), -12, nome="ah, não")
for k in range(2): e(1.98 + 0.09 * k, passo(2.4), -13, nome="corre")
e(2.18, borracha(620, 380, 0.14), -10, nome="abraça a vela")
# 20.13 o sopro: engole tudo
e = l2(704.49); e(0.04, vento(1.0, 70, 1900, 0.18, 1.2), -1, nome="o sopro", heroi=True); e(0.04, "c6b3697f9a", -4, corta=0.84, some=0.3, nome="o sopro"); e(0.05, tum(44, 0.6, 0.2, 0.3), -3, nome="o sopro no peito", heroi=True)
for i in range(6): e(0.20 + 0.075 * i, sopro(0.08), -13, pan=-0.4 + 0.16 * i, nome="uma vela a menos")
for tt in (0.24, 0.34, 0.44, 0.54): e(tt, "e1caf5366b", -12, corta=0.1, some=0.04, tom=1.4, nome="ele tremula")
e(0.62, apito(900, 1700, 0.22), -9, nome="solta")
e = l2(705.39); e(0.0, vento(0.5, 60, 700, 0.1), -10, nome="a luz vai embora"); e(0.40, tum(40, 0.7, 0.24, 0.05), -9, nome="a cadeira vazia")
e = l2(705.98); e(0.02, vento(1.1, 60, 380, 0.75), -9, nome="voa em câmera lenta"); e(0.24, xilo(NOTA(2), 0.4), -15, nome="olha para trás"); e(0.62, xilo(NOTA(-5), 0.4), -14, nome="olha para baixo"); e(0.66, catraca(3, 0.12, 2400), -14, pan=0.3, nome="a tampa pula")
e(1.12, "c66130bd48", -6, corta=0.5, some=0.25, nome="crec: açúcar"); e(1.12, tum(120, 0.18, 0.05, 1.4), -6, nome="entra de pé")
# a tampa fecha a festa do lado de fora
e = l2(707.45); e(0.10, "62449c273c", -4, corta=0.5, some=0.2, nome="clac", heroi=True); e(0.10, toc(1500, 0.14, 1.2), -6, nome="clac"); e(0.18, toc(1700, 0.08, 0.8), -13, nome="clac")
e(0.02, l2_abafa(bib("545f8f5e9f")), -19, corta=1.15, some=0.3, nome="palmas do outro lado do vidro")
for tt in (0.62, 0.70, 0.78): e(tt, toc(2100, 0.1, 0.9), -9, nome="bate no vidro")
