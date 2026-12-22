# Efeitos e trilha da cena 12 (394,78–436,31). Traz também os ajudantes do túnel, que as cenas 25, 26 e 27 usam: `eco`, `leito`, `gota`, `pes_na_agua`.

def em(corte):
    """devolve um `poe` com o tempo contado do corte do plano"""
    return lambda t, y, db, **k: poe(corte + t, y, db, **k)
def eco(y, atraso=0.21, n=4, k=0.5, f=1900):
    """dentro do cano: a batida volta, cada vez mais escura"""
    y = np.asarray(y, float); a = int(atraso * SR); z = np.zeros(len(y) + n * a)
    for i in range(n + 1): z[i * a : i * a + len(y)] += (faixa(y, 90, f / (1 + 0.5 * i)) if i else y) * k ** i
    return z
def leito(i, d, lo=60, hi=900, k=0.3, de=0.0):
    """som contínuo de `d` segundos: o clipe do acervo emendado nele mesmo, abafado entre lo e hi"""
    b = faixa(bib(i)[int(de * SR) :], lo, hi); k = int(k * SR); y = np.zeros(int(d * SR) + len(b)); e = np.ones(len(b)); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); a = 0
    while a < d * SR: y[a : a + len(b)] += b * e; a += len(b) - k
    return y[: int(d * SR)]
def rio(a, b, db, hi=700, ent=0.3, sai=0.3, i="1857d6a781", de=0.0):
    """a água do túnel do segundo a ao b do filme"""
    poe(a, borda(leito(i, b - a, 60, hi, de=de), ent, sai), db, nome="a água do túnel")
gota = lambda f=1.0: eco(bib("6d4840a7aa")[: int(0.5 * SR)], 0.27, 4, 0.42)
def pes_na_agua(f=1.0): return junta(0.8 * faixa(bib("a4abebc87f")[: int(0.4 * SR)], 120, 3200), 0.4 * tum(80 * f, 0.16, 0.05))
def tique(f=2100): return toc(f, 0.03, 0.4)
def risada(n=6, f=560, passo_=0.125):
    """riso pelo nariz, de criança (o `risinho` da cena 6; a 9 usa esse nome para outra coisa)"""
    y = np.zeros(int((n * passo_ + 0.1) * SR))
    for i in range(n): d = 0.085; g = f * (1.12 - 0.05 * i); q = (0.7 * apito(g * 1.16, g, d) + 0.6 * faixa(ruido(d), 900, 4200) * np.hanning(int(d * SR))) * (1 - 0.11 * i); a = int(i * passo_ * SR); y[a : a + len(q)] += q
    return y


def argola_(d=0.5, f=1): return borda(faixa(sum(np.sin(varre(k * 520 * f * (1 + 0.12 * np.sin(2 * np.pi * 1.1 * T(d) + k)))) / k for k in (1, 2.7, 4.2)) + 0.3 * ruido(d)[: len(T(d))], 480, 4200) * np.hanning(len(T(d))), 0.02, 0.05)
def fungada(d=0.24, f=1.0): return borda(faixa(ruido(d), 700 * f, 3600 * f) * np.linspace(0.2, 1, int(d * SR)) ** 1.5 * (1 - 0.35 * (np.sin(2 * np.pi * 17 * T(d)) > 0)), 0.01, 0.02)
tlim = lambda f=2093, d=0.7: junta(sininho(f, d), 0.4 * toc(f * 1.5, 0.04, 0.4))
RUA12 = "3c4163c922"
# ---------------- 12.1 a chave que foge
B(394.8, RUA12, -26, corta=3.3, some=0.3); p = em(394.78); [p(0.05 + 0.42 * k, junta(vento(0.2, 900, 2600, 0.5), 0.5 * tlim(2637, 0.2)), -16, pan=0.2, nome="a chave gira na fita") for k in range(3)]; [p(0.1 + 0.4 * k, passo(1.1), -16, nome="andar de quem se acha") for k in range(3)]
p = em(395.81); p(0.0, vento(0.2, 700, 2400, 0.4), -13, nome="escapou")
for k, (a, f) in enumerate(((0.3, 1760), (0.6, 2093), (0.86, 2637))): p(a, tlim(f), -6 - k, pan=-0.4 + 0.2 * k, nome="tlim"); p(a + 0.03, passo(0.9), -11, pan=-0.4 + 0.2 * k, nome="pisa e erra")
p(1.04, xilo(NOTA(12), 0.3), -14, nome="parou em pé"); p(1.12, tlim(3136, 0.3), -22, nome="balança"); p(1.44, respira(0.42, 1.0), -9, nome="ufa: o suspiro"); p(1.7, apito(1500, 420, 0.24), -13, nome="tomba"); p(1.98, eco(tlim(1318, 0.6), 0.23, 4, 0.55), -13, nome="plim, lá embaixo")
# ---------------- 12.2 a grade é uma fila de colunas (eco de igreja)
poe(397.97, borda(leito("af8a85cf3f", 3.4, 60, 420), 0.1, 0.1), -30, nome="o fundo do bueiro"); p = em(397.97); [p(a, eco(toc(700, 0.06), 0.16, 4, 0.5), -17, nome="passinho com eco") for a in (0.04, 0.2, 0.36)]; p(0.14, borracha(420, 300, 0.36), -17, nome="encolhe a barriga"); p(0.68, eco(apito(980, 330, 0.62), 0.16, 3, 0.4), -13, nome="desce pela raiz"); p(0.7, esfrega(0.6, 9, (900, 3600)), -17, nome="desce pela raiz")
p = em(399.33); [p(a, esfrega(0.12, 2, (1200, 5200)), -15, nome="folha seca") for a in (0.02, 0.16, 0.3)]; p(0.5, junta(esfrega(0.22, 3, (900, 5600)), 0.7 * bib("c7fc403710")[: int(0.14 * SR)]), -9, nome="solta das folhas"); p(0.78, eco(junta(tlim(3136, 1.2), 0.6 * sininho(4186, 0.9)), 0.24, 4, 0.5, 5200), -8, nome="tchin: a espada"); p(0.9, xilo(NOTA(12), 0.4), -17, nome="o olho do Teo comemora"); p(1.72, junta(toc(2600, 0.05, 0.6), 0.6 * bib("cd70623ec0")), -11, nome="um pingo na lâmina")
# ---------------- 12.3 o caminhão que lava a rua
p = em(401.36); p(0.0, motorzinho(1.42, 74, 0.3), -12, pan=-0.3, nome="o caminhão"); p(0.0, esfrega(1.42, 21, (900, 6200)), -13, pan=-0.2, nome="as escovas"); p(0.05, trombone(((0.0, 0.3, 262, 294), (0.32, 0.26, 294, 247), (0.6, 0.5, 330, 311)), 1.3), -13, pan=0.1, nome="o motorista canta desafinado"); p(0.46, bib("93149ad970"), -13, corta=0.4, tom=0.9, nome="não vai parar"); p(0.8, borracha(200, 520, 0.14), -11, nome="pula"); p(1.1, junta(pesado(0.9), 0.5 * esfrega(0.2, 2, (400, 2000))), -10, nome="na calçada")
p = em(402.78); p(0.0, faixa(motorzinho(1.34, 58), 60, 380), -16, nome="por cima da cabeça"); [p(a, eco(xilo(NOTA(n), 0.3), 0.16, 3, 0.4), -10, pan=-0.5 + 0.2 * k, nome="um feixe apaga") for k, (a, n) in enumerate(zip((0.18, 0.28, 0.39, 0.49, 0.6, 0.7), (12, 9, 7, 4, 2, 0)))]; p(0.98, junta(toc(1500, 0.05), 0.6 * bib("cd70623ec0")), -10, nome="um pingo no nariz"); p(1.18, xilo(NOTA(-7), 0.3), -13, nome="ih")
# ---------------- 12.4 a onda e o escorregador (o som acaba na borda do cano)
p = em(404.12); p(0.06, bib("43a8807998")[: int(1.0 * SR)], -3, some=0.4, nome="a onda entra"); p(0.12, tum(46, 0.5, 0.16), -7, nome="a onda bate"); p(0.34, junta(vento(0.16, 500, 2200, 0.4), 0.4 * tlim(1760, 0.3)), -10, nome="joga a chave na água"); p(0.56, junta(pes_na_agua(1.1), 0.5 * toc(500, 0.08)), -8, nome="pula em cima"); poe(404.72, borda(leito("18d0be1b90", 2.55, 200, 3600), 0.05, 0.04), -12, nome="escorrega na água"); p(0.66, vento(1.1, 400, 1700, 0.7, 1.0), -12, nome="desce")
p = em(405.86); [p(a, vento(0.34, 500, 2600, 0.5), -12, pan=q, nome="curva") for a, q in ((0.06, -0.6), (0.5, 0.6), (0.86, -0.5))]; [p(0.1 + 0.055 * k, toc(3300 - 60 * k, 0.03, 0.4), -17 + abs(k - 3), pan=0.5, nome="a bola de gude rola") for k in range(7)]; p(0.52, esfrega(0.16, 2, (500, 2200)), -14, pan=-0.5, nome="a meia sozinha"); p(0.84, bib("9e98cead81")[: int(0.4 * SR)], -9, tom=1.1, pan=0.4, nome="fuiim: o patinho passa ele"); p(1.08, bib("93149ad970"), -10, corta=0.36, tom=1.15, nome="a borda do cano")
trilha("6bf2554c6e", 404.72, 407.24, 8.0, M + 4, 0.05, 0.03)
# ---------------- 12.5 dois olhos no escuro
p = em(407.32); p(0.0, eco(faixa(bib("a4abebc87f")[: int(0.6 * SR)], 80, 1600), 0.3, 4, 0.5), -9, nome="tchibum no preto"); p(0.14, toc(1300, 0.05, 0.6), -16, nome="abre os olhos"); [p(a, toc(1900, 0.03, 0.4), -19, nome="olha para um lado, para o outro") for a in (0.44, 0.7)]; p(0.55, eco(bib("6d4840a7aa")[: int(0.7 * SR)], 0.36, 5, 0.6), -14, nome="um pingo de catedral"); p(0.84, xilo(NOTA(-2), 0.4), -14, nome="tem mais dois olhos"); p(1.1, junta(eco(bib("9e98cead81")[: int(0.5 * SR)], 0.2, 3, 0.45), 0.6 * pes_na_agua(1.1)), -6, nome="FUIIM (é de borracha)"); p(1.46, apito(880, 988, 0.12), -17, nome="assobia: não foi nada"); p(1.62, apito(784, 740, 0.16), -18, nome="assobia: não foi nada")
# ---------------- 12.6 dois buracos
rio(409.22, 413.0, -20, 700, 0.3, 0.1); p = em(409.22); p(0.2, eco(toc(520, 0.1), 0.34, 5, 0.6), -15, pan=-0.5, nome="o eco comprido, da esquerda"); p(0.52, eco(toc(760, 0.08), 0.09, 3, 0.45), -15, pan=0.5, nome="o eco curto, da direita"); p(0.86, junta(tum(120, 0.16, 0.05), toc(330, 0.12)), -8, nome="agarra a quina"); [p(a, toc(1500, 0.04, 0.5), -17, nome="olha um, olha o outro") for a in (1.14, 1.28)]; p(1.48, xilo(NOTA(9), 0.3), -13, nome="aquele, diz o pé"); p(1.94, xilo(NOTA(12), 0.3), -13, nome="aquele")
p = em(411.56); [p(a, junta(toc(900 + 220 * k, 0.06), 0.8 * bib("c7fc403710")[: int(0.08 * SR)]), -8, tom=1.0 + 0.12 * k, nome="plec, um dedo") for k, a in enumerate((0.1, 0.3, 0.5))]; p(0.62, junta(vento(0.5, 300, 1700, 0.3), 0.7 * faixa(bib("a4abebc87f"), 100, 3000)[: int(0.5 * SR)]), -8, nome="a água não escolhe junto"); p(0.66, eco(apito(620, 1300, 0.4, 1, 0.05), 0.2, 3, 0.4), -13, pan=0.4, nome="lá vai ele"); p(0.98, bib("9e98cead81")[: int(0.25 * SR)], -19, tom=0.85, pan=-0.5, nome="o patinho nem fez força")
# ---------------- 12.7 a parede
rio(413.02, 416.7, -21, 650, 0.1, 0.4); p = em(413.02); p(0.2, junta(tum(88, 0.24, 0.07), 0.9 * faixa(bib("e0558fd694")[: int(0.3 * SR)], 120, 4000)), -4, nome="PLAF"); p(0.26, tlim(1318, 0.5), -13, nome="a chave também"); p(0.62, junta(borracha(520, 230, 0.7), 0.5 * esfrega(0.7, 13, (700, 3200))), -14, nome="escorre como ovo"); p(1.36, junta(bib("9b833e25f1")[: int(0.4 * SR)], 0.4 * tum(90, 0.1, 0.03)), -9, nome="ploc"); p(1.5, faixa(bib("15827d2d61"), 100, 1500), -20, corta=0.7, some=0.3, nome="redemoinho"); p(1.76, xilo(NOTA(4), 0.4), -14, nome="tem um degrau")
p = em(415.18); [p(0.02 + 0.165 * k, vento(0.17, 700, 2300 + 200 * k, 0.5), -13 + k, nome="roda a chave") for k in range(3)]; p(0.5, vento(0.24, 600, 2800, 0.6), -11, nome="joga"); p(0.72, eco(junta(toc(1250, 0.12, 1.4), sininho(932, 0.6)), 0.18, 3, 0.4), -6, nome="TLEC: na argola"); [p(0.92 + 0.15 * k, junta(esfrega(0.1, 1, (500, 1900)), 0.4 * toc(420 + 50 * k, 0.05)), -13, nome="sobe pela fita") for k in range(4)]; p(1.0, argola_(0.5, 1.1), -17, nome="a argola range e aguenta")
# ---------------- 12.8 sentado na argola: tudo longe
rio(416.73, 418.8, -29, 420, 0.3, 0.3); p = em(416.73); [p(a, argola_(0.6, f), -14, nome="o rangido da argola, devagar") for a, f in ((0.0, 1.0), (0.86, 0.94), (1.6, 0.9))]; p(0.4, respira(0.5, 1.3), -11, nome="respira"); p(1.2, gota(), -20, nome="pinga dele"); p(1.55, toc(1400, 0.03, 0.5), -19, nome="a folha lá embaixo")
# ---------------- 12.9 é só deixar
p = em(418.75); p(0.0, apito(620, 980, 0.5, 1, 0.01), -15, nome="a folha escapa para o outro lado")
rio(419.35, 422.1, -22, 700, 0.2, 0.6); p = em(419.35); p(0.02, xilo(NOTA(7), 0.3), -14, nome="entendeu"); p(0.2, toc(980, 0.05), -14, nome="tapa o nariz"); p(0.42, borracha(260, 480, 0.12), -13, nome="pula"); p(0.5, argola_(0.7, 1.05), -16, nome="a argola balança sozinha"); p(0.7, junta(bib("9b833e25f1")[: int(0.5 * SR)], glup()), -7, nome="glup"); poe(420.2, borda(leito("af8a85cf3f", 2.1, 120, 2400), 0.4, 0.4), -19, nome="a água lisa"); p(1.66, respira(0.5, 1.1), -15, nome="ah, é só deixar"); p(2.0, apito(700, 620, 0.5, 1, 0.015), -20, nome="assobia")
# ---------------- 12.10 a luz
p = em(422.05); p(0.1, sininho(1568, 0.9), -17, nome="um pontinho de luz"); poe(422.4, faixa(bib(RUA12), 900, 9000) * np.linspace(0.05, 1, len(bib(RUA12))) ** 0.6, -19, corta=1.72, some=0.03, nome="passarinhos, cada vez mais"); p(0.6, vento(1.45, 300, 2200, 0.95, 1.3), -13, nome="a luz vem")
# ---------------- 12.11 o voo (câmera lenta) e a folha
p = em(424.14); p(0.12, junta(bib("e95bf9ab30")[: int(0.4 * SR)], tum(70, 0.3, 0.08)), -3, nome="POP: caroço de melancia"); p(0.14, faixa(bib("a4abebc87f"), 100, 5000), -9, corta=0.6, some=0.3, nome="água para todo lado"); p(0.32, vento(1.7, 160, 700, 0.4, 0.9), -12, nome="tudo devagar"); [p(0.42 + 0.21 * k, sininho((2093, 2637, 2349, 3136, 2794, 3520, 3136)[k], 0.5), -19, pan=-0.6 + 0.2 * k, nome="pingos parados no ar") for k in range(7)]; p(1.72, bib("93149ad970"), -15, corta=0.4, tom=1.15, nome="o chão vem")
p = em(426.23); p(0.14, junta(toc(180, 0.12, 1.6), 0.8 * pes_na_agua(0.9)), -6, nome="PLAF, de bumbum"); p(0.2, mola(230, 0.36), -9, nome="boing"); p(0.54, junta(toc(200, 0.12, 1.6), 0.6 * pes_na_agua(1.0)), -8, nome="plaf"); p(0.82, risada(6, 900, 0.105), -10, nome="ele ri"); p(0.9, revoada(0.4, 17), -22, nome="a borboleta pousa"); p(1.1, bib("9e98cead81")[: int(0.25 * SR)], -18, tom=0.8, pan=-0.4, nome="o patinho já tinha chegado")
B(426.2, "d9281f49e0", -27, corta=6.0, some=0.5); B(431.6, "d9281f49e0", -27, corta=4.7, some=0.3, de=0.6)
# ---------------- 12.12 o Teo é um prédio que entrou no lago
p = em(427.87); [p(0.06 + 0.2 * k, junta(pes_na_agua(0.6), 0.6 * tum(58, 0.24, 0.08)), -7 + 0.5 * k, nome="passos de prédio na água") for k in range(4)]; [p(0.86 + 0.3 * k, respira(0.26, 1.0), -11, nome="quem veio correndo da rua") for k in range(3)]
p = em(429.45); p(0.1, junta(tlim(2637, 0.9), 0.7 * xilo(NOTA(12), 0.5), xilo(NOTA(16), 0.5), xilo(NOTA(19), 0.5)), -9, nome="a taça"); p(0.42, respira(0.5, 0.8), -11, nome="o Teo solta o ar que segurava desde a rua"); p(0.8, junta(bib("9b833e25f1")[: int(0.3 * SR)], pingos(0.2, 8, (900, 2200), 3)), -8, nome="ploc: a água que sobrou na chave")
# ---------------- 12.13 cheiro de pato
p = em(430.89); p(0.16, fungada(0.26), -10, nome="cheira a chave"); p(0.78, fungada(0.24), -10, nome="cheira o amigo"); p(1.02, QUA(), -14, tom=0.86, corta=0.4, nome="a mãe pata, ofendida"); p(1.14, fungada(0.16, 1.7), -14, nome="cheira o próprio capuz"); p(1.42, xilo(NOTA(9), 0.3), -14, nome="com orgulho")
# ---------------- 12.14 de volta para a fila
p = em(432.89); p(0.06, QUA(), -8, tom=0.94, corta=0.5, nome="quá de ordem"); p(0.34, toc(760, 0.08), -9, nome="tec: pelo capuz"); p(0.42, apito(420, 980, 0.6), -13, nome="sobe como gatinho"); [p(0.56 + 0.14 * k, borracha(380 + 30 * k, 440, 0.08), -18, nome="esperneia") for k in range(3)]; p(1.48, junta(toc(420, 0.07), 0.5 * passo(1.5)), -11, nome="pousa no fim da fila"); p(1.94, QUA(), -12, tom=1.0, corta=0.35, nome="quá: assim"); p(2.1, xilo(NOTA(4), 0.4), -15, nome="ele gosta")
p = em(435.22); [p(0.05 + 0.135 * k + (0.05 if k % 7 == 6 else 0), toc(520 + 45 * (k % 7), 0.05), -14 if k % 7 != 6 else -10, pan=-0.3 + 0.07 * k, nome="sete plaf, um fora do tempo") for k in range(8)]
trilha("7079b8db22", 394.85, 397.4, 36.0, M, 0.1, 0.04)
trilha("1cf872bd33", 426.9, 436.31, 0.0, M + 1, 0.2, 0.06)
