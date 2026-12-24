# Cena 18 (1031,45–1075,4 s): no escuro, a água e um fio de música. Lá dentro, doze crianças cantam as seis notas; a sétima não vem.
CRU[0] = 2
AG = "1df69976be"
def coro(tempos, db, notas=MELODIA, dur=0.62, corte=1800, pan=0.0, vozes=4):
    """as crianças juntas: a mesma nota em vozes desencontradas, com a Lia no meio"""
    for i, (a, n) in enumerate(zip(tempos, notas)):
        y = np.zeros(int((dur + 0.8) * SR))
        for v in range(vozes): c = canta(n - (12 if v == 3 else 0) + (-0.16, 0.0, 0.13, -0.07)[v % 4], dur, sala=0.3); j = int((0.0, 0.035, 0.06, 0.02)[v % 4] * SR); y[j : j + len(c)] += c[: len(y) - j] * (1, 0.8, 0.7, 0.8)[v % 4]
        poe(a, abafa(y, corte), db, pan=pan, nome="o coro")
cama(AG, 1031.45, 1049.75, -25, 90, 3200, ent=0.5, sai=0.05); cama("7f2e85d852", 1031.45, 1049.75, -30, 60, 700, ent=0.5, sai=0.05)
poe(1032.98, tum(190, 0.1), -10, nome="fecha a mão no fio"); B(1033.0, "d4ae73b33c", -13, corta=0.6, some=0.2, tom=0.8); fio(1033.0, 16.7, -19, -8, ent=0.4, sai=0.2)
# «É música.»: a Lia, de longe, dentro d'água
for i, (a, n) in enumerate(zip((1035.15, 1035.69, 1036.22, 1037.22, 1037.76, 1038.29), MELODIA)): poe(a, abafa(canta(n, 0.95 if i in (2, 5) else 0.5, MELODIA[i - 1] if i else None, sala=0.7), 1500), -9, heroi=True, nome="a Lia, de longe"); poe(a, sininho(NOTA(n + 12), 0.5), -20, nome="o anel na água")
# passos na água, a corda corre
for k in range(8): a = 1040.6 + 1.08 * k; poe(a, faixa(ruido(0.5), 160 - 8 * k, 1500 - 60 * k) * np.hanning(int(0.5 * SR)) ** 0.8, -12 + 0.4 * k, pan=-0.5 + 0.13 * k, nome="passo na água"); poe(a + 0.45, borracha(170 + 6 * k, 210 + 6 * k, 0.16), -19, pan=-0.4 + 0.13 * k, nome="mão no fio")
B(1044.3, "e303176813", -19, corta=1.6, some=0.5); B(1048.2, "f5ebde1f16", -14, corta=1.0, some=0.4, tom=0.75)
# dentro do ônibus
cama("7f2e85d852", 1049.75, 1062.1, -29, 60, 900, ent=0.02, sai=0.05); cama(AG, 1049.75, 1062.1, -30, 80, 900, ent=0.02, sai=0.05)
for r in range(3): coro([1050.0 + 3.3 * r + d for d in (0, 0.5, 1.0, 1.75, 2.25, 2.75)], (-12, -15, -15)[r], corte=2600)
for k, a in enumerate((1051.15, 1052.9, 1054.75, 1056.3, 1058.0, 1059.5)): B(a, "e6df57ce78", -17, corta=0.5, some=0.2, pan=0.6 * (-1) ** k)
poe(1055.7, faixa(ruido(0.3), 400, 2400) * np.hanning(int(0.3 * SR)), -16, nome="aperta os dois no colo"); poe(1061.3, tum(260, 0.06, 0.02, 0.3), -15, nome="a varinha")
# a tampa, por fora
cama(AG, 1062.1, 1075.4, -24, 90, 4200, ent=0.02, sai=0.05); poe(1062.3, tum(120, 0.22, 0.07, 0.4), -3, heroi=True, nome="a mão no teto"); poe(1062.3, toc(310, 0.25, 2.2), -5, heroi=True, nome="lata"); B(1062.32, "a4abebc87f", -12, corta=0.7, some=0.3)
fio(1062.4, 13.0, -20, -8, ent=0.4, sai=0.3)
for k in range(3): poe(1064.4 + 0.42 * k, tum(210 - 10 * k, 0.09, 0.025, 0.5), -12, pan=-0.2 + 0.2 * k, nome="palma na lata")
poe(1065.6, sininho(700, 0.4), -14, nome="acha a rosca"); poe(1066.3, faixa(ruido(0.5), 900, 5200) * np.hanning(int(0.5 * SR)), -16, nome="limpa a água da tampa")
# «Você conhece essa tampa»: a cozinha, por um segundo
poe(1068.15, sininho(1250, 0.7), -12, nome="eco do pote"); B(1068.2, "f09752ffc3", -22, corta=1.1, some=0.5)
range_(1069.7, 1.35, -7, "677d519cb0", 0.8, 0.1); poe(1069.7, borracha(110, 250, 1.35), -8, nome="gira"); geme(1069.9, 1.1, -10, 0.75)
# 1071,1: seco
poe(1071.1, tum(70, 0.14, 0.04, 0.3), -6, nome="nada"); poe(1072.7, sininho(NOTA(4), 0.8), -17, nome="a força da Lia")
CRU[0] = False
