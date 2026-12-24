# Cena 10 · o outro lado. O quarto cresce com a música e ela some quando ele olha para trás; a respiração do monstro é o relógio da cena (um ar a cada 3,3 s); no travesseiro, a caixinha e a Lia cantarolando. O olho abre no silêncio.
trilha("d2bae705d0", q("10a", 0.1), W("10.1", "tem") - 0.2, 46.0, M + 2.5, 0.3, 0.3); trilha("0263f03d2c", W("10.2", "mesma") - 0.3, q("10c1", 0.05), 9.0, M + 5, 0.6, 0.5); trilha("d2bae705d0", q("10d2", 0.1), q("10d3", -0.05), 62.0, M + 3, 0.15, 0.08); trilha("c27f926899", q("10f1", 0.9), W("10.20", "responde") - 0.4, 0.0, M + 3, 0.7, 0.25)
def hum(ns, passo_=0.5, tom=1.0):
    """a Lia de boca fechada: seno macio com vibrato, uma nota emendada na outra"""
    y = np.zeros(int((len(ns) * passo_ + 0.4) * SR))
    for i, f in enumerate(ns):
        if not f: continue
        d = passo_ * 1.12; t = T(d); p = varre(f * tom * (1 + 0.012 * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / 0.2, 0, 1))); n = borda(np.sin(p) + 0.32 * np.sin(2 * p) + 0.1 * np.sin(3 * p) + 0.03 * faixa(ruido(d)[: len(t)], 700, 3000), 0.06, 0.1); a = int(i * passo_ * SR); y[a : a + len(n)] += n
    return y
def AR(a, b, db, tom=0.62):
    """o monstro respira, junto com o travesseiro (RESP = sen 1,9 t no filme)"""
    P = 2 * np.pi / 1.9; k = int(np.ceil((a - 0.0) / P))
    while k * P < b: poe(k * P - 0.35, bafo(1.7, tom), db, pan=-0.3, nome="ele respira"); k += 1
# a travessia
for k in range(9): poe(q("10a", 0.08 + 0.24 * k), passo(1.05 - 0.08 * (k % 2)), -17, pan=-0.3 + 0.07 * k, nome="mão e joelho")
poe(q("10a", 0.92), sininho(1318, 0.6), -14, nome="a estante do que se perdeu", heroi=True)
for k, f in enumerate((1568, 1760, 2093)): poe(q("10a", 1.15 + 0.18 * k), sininho(f, 0.35), -20, pan=0.4 - 0.3 * k, nome="etiqueta")
# tem um quarto
poe(q("10b1", 0.35), sopro(0.4), -14, nome="sai com o pó"); poe(q("10b1", 0.82), vento(0.3, 200, 1500, 0.6), -14, nome="fica em pé"); poe(W("10.1", "quarto") - 0.05, tum(38, 1.6, 0.6, 0.15), -9, nome="o tamanho do ar", heroi=True); poe(W("10.1", "quarto"), acorde([(0, 196), (0.12, 294)], 1.6), -15)
poe(W("10.2", "tapete") + 0.1, esfrega(0.25, 6, (300, 1800)), -14, nome="o pé na corda do tapete"); poe(W("10.2", "tapete") + 0.38, mola(150, 0.3), -16, nome="macio")
poe(W("10.3", "so") - 0.1, vento(3.6, 60, 900, 0.62), -13, nome="a câmera sobe"); poe(W("10.3", "quadra"), acorde([(0, 392), (0.1, 523), (0.2, 659), (0.3, 784), (0.42, 1046)], 2.4), -10, nome="ele é um grão", heroi=True); poe(q("10b2", 7.3), toc(2400, 0.03, 0.3), -22, nome="grão")
# olha para trás
for a in (0.45, 0.75, 1.05): poe(q("10c1", a), passo(1.2), -20, nome="gira em cima do tapete")
AR(q("10c1", 0.6), q("10e3"), -21); poe(q("10c2", 0.4), vento(1.7, 50, 480, 0.7), -13, nome="a câmera recua para baixo da cama"); poe(W("10.5", "dele") - 0.1, bafo(2.0, 0.5), -10, nome="tem alguém", heroi=True); poe(W("10.5", "dele"), tum(34, 1.1, 0.4, 0.1), -10)
# o desenho
poe(W("10.6", "tem") - 0.05, esfrega(0.25, 5, (900, 3800)), -20, nome="vigia para o outro lado"); poe(W("10.6", "tem") + 0.9, toc(1050, 0.06), -13, nome="congela: tem alguém atrás"); poe(W("10.6", "tem") + 1.5, borracha(360, 560, 0.35), -17, nome="a cabeça vira"); poe(W("10.6", "lapis"), esfrega(0.5, 11, (1600, 6500)), -17, nome="lápis de cera")
poe(W("10.7", "horrivel") - 0.05, rosna(0.7, 170, 120, 1.7), -11, nome="bicho horrível"); poe(W("10.7", "pequeno") - 0.02, apito(900, 1900, 0.22), -13, nome="pequeno"); poe(W("10.7", "raio"), estalo(0.1, 1500, 9000, 0.016) + 0.5 * apito(2600, 800, 0.1), -9, nome="raio", heroi=True); chinelo(W("10.7", "chinelo") + 0.02, -8, 0.7); poe(W("10.7", "maior"), apito(500, 210, 0.4), -16, nome="maior que ele")
poe(q("10d3", 0.2), vento(0.24, 400, 2200, 0.6), -17, nome="volta para cá"); poe(q("10d3", 0.5), borracha(420, 520, 0.3), -15, nome="a cabeça tomba igual ao desenho"); poe(W("10.9", "topete") - 0.14, toc(720, 0.07), -13, nome="a mão chega"); poe(W("10.9", "topete") + 0.02, mola(840, 0.4), -9, nome="o topete", heroi=True)
# a montanha de pano
for k in range(3): poe(q("10e1", 0.02 + 0.14 * k), esfrega(0.12, 9, (500, 3200)), -14, nome="escala o cobertor")
poe(q("10e1", 0.4), borracha(300, 520, 0.25), -14, nome="puxa"); poe(q("10e1", 0.95), tum(110, 0.2, 0.06, 0.4), -13, nome="chega em cima"); poe(q("10e1", 1.02), sopro(0.2), -17)
poe(W("10.10", "dois") + 0.05, mola(120, 0.8), -9, nome="dois montes se mexem", heroi=True); poe(W("10.10", "dois") + 0.05, esfrega(0.6, 5, (200, 1500)), -14); poe(q("10e2", 0.12), apito(700, 1700, 0.12), -13, nome="susto")
poe(q("10e2", 0.16), vento(0.75, 90, 1400, 0.6), -10, nome="a câmera foge"); poe(W("10.10", "monstro"), tum(36, 1.2, 0.45, 0.15), -7, nome="o monstro", heroi=True); poe(ini("10.11") - 0.1, ronco(1.3), -11, tom=0.55, nome="ronco de trinta metros")
# no travesseiro
AR(q("10f1"), q("10h2", 0.2), -21); poe(q("10f1", 0.7), hum([392, 440, 494, 392], 0.42, 1.6), -15, pan=-0.2, nome="a Lia cantarola", heroi=True)
poe(W("10.13", "fala") - 0.12, esfrega(0.2, 5, (900, 4200)), -20, nome="vira para ele"); poe(W("10.13", "baixo") + 0.12, borracha(620, 420, 0.16), -17, nome="a mão abaixa a voz"); poe(q("10f3", 0.15), hum([494, 440, 392], 0.4, 1.6), -20, pan=-0.3, nome="cantarola")
poe(q("10g1", 0.05), estalo(0.04, 700, 4500, 0.006), -17, nome="chinelo treme"); poe(W("10.14", "monstro") - 0.05, bafo(1.2, 0.7), -13, pan=-0.4, nome="o ar do monstro no topete")
# a noite que ele não viu
poe(q("10g2a", 0.0), vento(0.5, 500, 2600, 0.4), -18, nome="lembrança"); poe(q("10g2a", 0.3), esfrega(1.0, 3, (300, 2200)), -14, nome="a pata puxa a coberta"); poe(q("10g2a", 1.35), mola(170, 0.35), -17, nome="solta com jeito"); poe(q("10g2a", 1.6), acorde([(0, 784), (0.14, 1046)], 1.0), -15, nome="coberto")
poe(W("10.15", "por") - 0.02, hum([392, 440], 0.45, 1.6), -20, pan=-0.2)
poe(W("10.16", "toda"), estalo(0.06, 600, 5000, 0.009), -13, nome="chinelo no ar"); poe(W("10.17", "sei"), xilo(NOTA(7), 0.5), -14, nome="«eu sei»"); poe(W("10.18", "para") - 0.05, toc(340, 0.14, 1.3), -11, nome="você para", heroi=True)
# ela não responde
poe(W("10.20", "responde") - 0.08, mola(84, 0.9), -7, nome="o travesseiro se mexe", heroi=True); poe(W("10.20", "responde") - 0.05, rola(0.8)[::-1], -10); poe(W("10.20", "responde") + 0.05, sininho(1046, 0.3), -20, nome="livrinho pula")
poe(W("10.21", "amarelo") - 0.12, borracha(150, 260, 0.5), -9, nome="a pálpebra sobe", heroi=True); poe(W("10.21", "amarelo") - 0.02, acorde([(0, 311), (0.12, 330)], 1.8), -11, nome="as luzinhas da primeira noite, enormes")
poe(q("10i2", 0.05), borracha(170, 230, 0.3), -17, nome="o olho procura"); poe(q("10i2", 0.45), borracha(230, 160, 0.3), -17); poe(W("10.22", "ve") - 0.65, toc(210, 0.12, 1.3), -12, nome="pisca"); poe(W("10.22", "ve") - 0.2, borracha(200, 420, 0.25), -11, nome="os dois olhos"); poe(W("10.22", "ve") + 0.02, apito(900, 380, 0.25), -16, nome="a pupila fecha")
poe(W("10.22", "voce") - 0.6, vento(0.62, 160, 2600, 0.85), -8, pico_em=0.5, nome="desce até você", heroi=True); poe(W("10.22", "voce") + 0.02, toc(980, 0.06), -12); poe(W("10.22", "voce") + 0.36, esfrega(0.12, 12, (2500, 8000)), -15, nome="sorriso amarelo")
poe(W("10.23", "chinelo") + 0.02, estalo(0.06, 1500, 9000, 0.006) + 0.6 * apito(700, 2900, 0.07)[: int(0.06 * SR)], -7, nome="a pupila vira um ponto", heroi=True)
for k in range(8): poe(W("10.23", "chinelo") + 0.16 + 0.055 * k, toc(1500 + 60 * (k % 2), 0.03, 0.4), -17 + k * 0.6, nome="treme")
