# Efeitos e trilha da cena 18 (617,85–638,07). Instantes = corte do plano + o MESMO nome de cena18.tsx / cena18b.tsx.
# Ajudantes que outros lotes podem usar: `dong` (sino de bronze de qualquer tamanho), `zumbido` (o apito fino que fica no ouvido), `plic` (gota), `piu` (passarinho), `ploc` (pálpebra).

def dong(f=220, d=1.2, cai=0.5):
    """sino de bronze: parciais desafinados que morrem em tempos diferentes"""
    t = T(d); y = sum(a * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t / (cai * q)) for k, a, q in ((0.5, 0.55, 1.6), (1, 1, 1), (1.19, 0.7, 0.9), (1.5, 0.35, 0.6), (2, 0.6, 0.5), (2.74, 0.35, 0.3), (3.76, 0.2, 0.2), (5.4, 0.12, 0.1)))
    y[: int(0.012 * SR)] += 0.6 * faixa(_r(0.012), 800, 6000)[: int(0.012 * SR)]; return borda(y, 0.0008, 0.12)
def zumbido(d, f=3150): t = T(d); return borda(np.sin(2 * np.pi * f * t) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.9 * t)) + 0.35 * np.sin(2 * np.pi * 1.5 * f * t), 0.12, 0.05)
def plic(f=900): return apito(f, 2.3 * f, 0.07, 1.0)
def piu(d=0.5):
    """passarinho satisfeito: três notas que escorregam"""
    return np.concatenate([apito(a, b, d * k, 1.0) * np.clip(np.sin(np.pi * T(d * k) / (d * k)) * 2, 0, 1) for a, b, k in ((3300, 4200, 0.22), (3000, 2500, 0.18), (3500, 4600, 0.28), (4200, 3100, 0.32))])
def ploc(): return borracha(520, 260, 0.08)

# ------------------------------------------------------------------ 18.1 a cama de folha, a gangorra, o boné emprestado de cobertor
B(617.85, "722546d54d", -31, corta=4.3, some=0.5)  # tarde de sábado, passarinhos longe
q = em(617.85)
q(0.13, TAC(1), -10, pan=0.3, nome="o ponteiro pula para as duas")
for k, t in enumerate((0.06, 0.24, 0.42)): q(t, 0.6 * toc(300 + 40 * k, 0.09, 1.3) + 0.5 * faixa(_r(0.09), 900, 5000)[: len(T(0.09))] * np.exp(-T(0.09) / 0.025), -14, nome="afofa a pétala")
q(0.56, bocejo(0.42, 330), -13, nome="bocejo de dois centímetros")
q(1.0, borracha(360, 760, 0.08), -15, nome="elástico da máscara"); q(1.1, estalo(0.05, 1500, 7000, 0.006), -11, nome="plec")
q(1.3, esfrega(0.22, 14, (1800, 7500)), -13, nome="deita na folha"); q(1.48, vento(0.5, 50, 260, 0.8), -8, pico_em=0.28, nome="a sombra cobre a cama")
q(1.76, apito(300, 390, 0.1, 0.6), -17, nome="hã?")
q = em(619.87)
q(0.12, tum(62, 0.42, 0.11, 0.7), -2, heroi=True, nome="o Teo cai no banco"); q(0.13, bib("f567a09fd7"), -9, de=0.2, corta=0.45, tom=0.8, some=0.15, nome="a tábua range"); q(0.17, mola(210, 0.5, 0.5), -5, nome="boing")
q(0.18, apito(420, 1700, 0.14, 0.9), -11, pan=-0.2, nome="sobe"); q(0.31, tum(190, 0.09, 0.02, 0.4) + 0.5 * toc(900, 0.09, 0.6), -7, pan=-0.35, nome="de cara na lente"); q(0.45, apito(1700, 700, 0.22, 0.8), -13, pan=-0.3, nome="escorrega"); q(0.6, toc(380, 0.1, 1.2), -14, pan=0.2, nome="o boné volta para o encosto")
q = em(620.57)
q(0.02, apito(1100, 380, 0.22, 0.8), -13, nome="desce"); q(0.24, sopro(0.22), -6, nome="puf"); q(0.24, tum(95, 0.18, 0.05, 0.3), -8, nome="cama"); q(0.47, estalo(0.05, 1500, 7000, 0.006), -11, nome="a máscara chega depois")
# ------------------------------------------------------------------ 18.2 «um segundo»: tic, ronco
q = em(621.38)
q(0.3, tiq(0), -4, heroi=True, nome="tic"); q(0.34, ronco(0.95), -6, nome="ronco"); q(0.36, borracha(150, 210, 0.6), -15, pan=-0.2, nome="a bolha enche")
q = em(622.4)
q(0.05, borracha(420, 760, 0.16), -13, pan=0.25, nome="a bolha encosta"); q(0.04, estalo(0.04, 1500, 7000, 0.006), -14, nome="máscara para cima"); q(0.0, ronco(0.72), -10, pan=0.3, nome="ronco do lado"); q(0.57, ploc(), -13, nome="fecha os olhos à força")
# ------------------------------------------------------------------ 18.3 patos de um a sete, cada um mais sino que o outro
q = em(623.13)
q(0.0, zumbido(1.8), -33, nome="o apito que ficou do meio-dia")
for i in range(6): q(0.17 + 0.185 * i, dong(430 - 38 * i, 0.55 + 0.12 * i, 0.16 + 0.05 * i), -15 + 1.6 * i, pan=-0.25 + 0.1 * i, nome="pato que pousa como sino"); q(0.19 + 0.185 * i, qua(420 - 18 * i, 0.08), -19 + i, pan=-0.25 + 0.1 * i, nome="qua")
q(1.0, vento(0.26, 200, 1800, 1.2), -9, pico_em=0.2, nome="entra no sonho")
q = em(624.33)
for t in (0.03, 0.14, 0.25): q(t, passo(1.5), -14, pan=-0.2, nome="sete corre")
q(0.34, apito(380, 980, 0.24, 0.8), -11, nome="pula"); q(0.62, dong(104, 1.0, 0.85), 1, heroi=True, nome="DONG"); q(0.62, tum(48, 0.6, 0.18, 0.5), -3, nome="bate no peito")
for k in range(5): q(0.72 + 0.09 * k, qua((330, 380, 300, 410, 350)[k], 0.13), -13 + (k == 0) * 3, pan=(-0.5, 0.4, -0.2, 0.55, 0.1)[k], nome="patos fogem")
q(0.72, revoada(0.7, 14, 0.4), -13, nome="penas"); q(1.12, apito(1500, 420, 0.38, 0.9), -10, nome="cai")
q = em(625.94)
q(0.0, dong(980, 0.6, 0.5), -19, nome="o sino por dentro do olho"); q(0.0, zumbido(0.62, 2700), -27, nome="zumbido"); q(0.6, ploc(), -15, nome="pisca"); q(0.66, esfrega(0.2, 12, (1800, 7500)), -13, nome="vira na folha")
# ------------------------------------------------------------------ 18.4 quem manda dormir não dorme: cinco carimbos
q = em(626.93)
for k, t in enumerate((0.0, 0.36, 0.72, 1.61, 2.17)): q(t, tum(82 - 7 * k, 0.34, 0.09, 0.6) + 0.4 * estalo(0.34, 700, 5000, 0.03), -7 + k, heroi=(k == 4), nome="tum do carimbo")
for k in range(16): q(0.18 + 0.19 * k, TAC(k), -22 + 0.75 * k, pan=0.25 * (-1) ** k, nome="o relógio não para")
q(0.9, borracha(240, 420, 0.3), -17, nome="puxa a folha até o nariz"); q(1.75, esfrega(0.22, 14, (1800, 7500)), -15, nome="de ponta-cabeça"); q(2.5, borracha(300, 900, 0.46), -11, nome="segura a pálpebra"); q(3.0, estalo(0.05, 1500, 7000, 0.006), -9, nome="escapa")
# ------------------------------------------------------------------ 18.5 traído pelo relógio que ele consertou
q = em(630.15)
for k, t in enumerate((0.04, 0.2, 0.36)): q(t, xilo(NOTA((0, 4, 7)[k]), 0.25), -12, pan=-0.3 + 0.25 * k, nome="conta nos dedos")
q(0.52, vento(0.26, 180, 1300, 1.0), -12, pico_em=0.18, nome="chega no relógio"); q(0.76, TAC(0), -4, heroi=True, nome="tac afinado"); q(0.77, acorde([(0, NOTA(12)), (0.05, NOTA(19)), (0.1, NOTA(24))], 0.9), -14, nome="brilha")
q = em(631.0)
q(0.03, trombone([(0, 0.2, 180, 150)], 0.24), -15, nome="ah, não"); q(0.24, bocejo(0.53, 210), -5, nome="bocejo que engole a tela")
# ------------------------------------------------------------------ 18.6 o Teo novinho; o herói, usado
q = em(631.77)
q(0.08, bib("c7fc403710"), -6, corta=0.3, nome="a bolha estoura contente"); q(0.3, asas(0.28, 40), -15, pan=-0.3, nome="passarinho chega"); q(0.5, acorde([(0.045 * k, NOTA(n)) for k, n in enumerate((0, 4, 7, 12, 16, 19, 24))], 1.0), -10, nome="harpa curta"); q(0.62, piu(0.52), -11, pan=-0.3, nome="canta")
q = em(632.97)
q(0.16, plic(), -7, nome="plic na testa"); q(0.42, borracha(160, 300, 0.18), -12, nome="a pálpebra tenta"); q(0.62, trombone([(0, 0.26, 230, 120)], 0.3), -11, nome="a pálpebra desiste")
# ------------------------------------------------------------------ 18.7 «vai do jeito que está»; não era tchau
q = em(633.87)
q(0.02, bib("e1caf5366b"), -16, corta=0.3, some=0.1, nome="dá de ombros"); q(0.18, apito(620, 1250, 0.13, 0.7), -14, pan=-0.3, nome="desta altura"); q(0.62, apito(900, 480, 0.13, 0.7), -14, pan=-0.3, nome="ou desta?"); q(0.86, plic(700), -17, pan=-0.3, nome="então?")
q = em(634.87)
for k in range(3): q(0.08 + 0.12 * k, esfrega(0.09, 9, (700, 3200)), -13, pan=(-0.2, 0.2, -0.2)[k], nome="não, não, não")
q(0.36, vento(0.4, 50, 280, 0.8), -7, pico_em=0.28, nome="a sombra do boné")
# ------------------------------------------------------------------ 18.8 a tampa
q = em(635.48)
q(0.08, bib("4d25459af2"), -8, corta=0.72, some=0.12, nome="o pano desce"); q(0.1, vento(0.66, 300, 60, 1.0), -10, pico_em=0.5, nome="o mundo fica longe"); q(0.72, tum(58, 0.4, 0.1, 0.3), -3, heroi=True, nome="fechou")
q = em(636.35)
for t in (0.04, 0.17): q(t, borracha(330, 520, 0.11), -16, pan=0.1, nome="ajeita o boné")
q(0.42, assobio([(0.15, 0, 4), (0.12, 4, 4), (0.22, 7, 7), (0.13, 4, 2), (0.3, 0, 0)]), -13, pan=0.2, nome="sai assobiando")
for k in range(4): q(0.52 + 0.11 * k, passo(0.9 + 0.1 * (k % 2)), -19, pan=0.15 + 0.12 * k, nome="passos")
q = em(637.33)
for k, t in enumerate((0.06, 0.22, 0.38, 0.54)): q(t, faixa(dong(196, 0.6, 0.35), 40, 700), -11 - k, pan=-0.1, nome="quatro badaladas, longe")

# ------------------------------------------------------------------ trilha: conto de cidade pequena para deitar; silêncio nos patos; tique-taque nos carimbos; silêncio no escuro
trilha("d2bae705d0", 617.95, 621.66, 72.0, M - 1, 0.25, 0.02)   # corta seco no «tic»
trilha("32de89c085", 627.0, 630.88, 48.0, M + 1, 0.1, 0.03)     # corta no «tac» afinado
trilha("d2bae705d0", 632.0, 635.55, 16.0, M - 1, 0.1, 0.12)     # some quando o boné desce
