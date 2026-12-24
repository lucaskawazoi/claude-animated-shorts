# Cena 13 · planos novos: a força que ele tem, e a cidade acendendo. Quase nada, e cada luz é uma nota
poe(q("13n1", 0.1), vento(3.4, 160, 900, 0.5), -18, nome="só o vento da serra")
poe(W("13.18a", "forca") - 0.1, borracha(120, 210, 0.5), -12, nome="os punhos fecham", heroi=True)
for k in range(5): poe(W("13.18a", "forca") + 0.1 + 0.07 * k, toc(700 + 130 * (k * 3 % 5), 0.04, 0.5), -18, pan=-0.4 + 0.2 * k, nome="pedrinha sobe")
poe(W("13.18b", "acende"), toc(1500, 0.03, 0.3), -14, nome="clique"); poe(W("13.18b", "acende") + 0.02, xilo(NOTA(0), 0.8), -12, nome="uma janela", heroi=True)
for k in range(9): poe(W("13.18b", "dez") + 0.1 * k, xilo(NOTA((0, 2, 4, 7, 9, 12, 14, 16, 19)[k]), 0.4), -15, pan=-0.4 + 0.1 * k, nome="dez janelas")
for k in range(22): poe(W("13.18b", "todas") + 0.045 * k, xilo(NOTA((0, 4, 7, 12, 16, 19)[k % 6] + 12 * (k // 12)), 0.3), -18, pan=0.7 * (-1) ** k * (k / 22), nome="todas")
poe(W("13.18b", "todas"), tum(60, 0.9, 0.15, 0.2), -9, nome="a cidade inteira acorda", heroi=True); poe(W("13.18b", "todas") + 0.5, asas(0.9, 30), -17, nome="revoada")
poe(q("13n5", 0.56), borracha(300, 170, 0.16), -13, nome="engole em seco", heroi=True)
