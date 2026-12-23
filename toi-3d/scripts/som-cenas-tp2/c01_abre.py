# Abertura 0–4,9 s (`abre.tsx`): quatro manhãs, quatro idades, e a câmera atravessa a vela do zero.
trilha("d2bae705d0", 0.0, 3.0, 16.0, M + 2, 0.05, 0.03)
for i, (tom, n) in enumerate(zip((1.5, 0.75, 0.6, 1.9), (0, 4, 7, 12))):
    a = 0.74 * i; ap(a + 0.18, -13); poe(a + 0.31, bib("c7fc403710"), -3, pico_em=0.1, tom=tom, nome="vira", heroi=True); poe(a + 0.31, xilo(NOTA(n + 12)), -9, nome="escada das idades"); poe(a + 0.33, mola((760, 300, 240, 980)[i], 0.34, 0.35), -14, pan=0.2, nome="treme")
    if i: poe(a - 0.02, estalo(0.05, 1200, 7000, 0.006), -12, nome="corte")
poe(1.12, tum(70, 0.3, 0.09, 0.4), -9, nome="cadeira do adulto"); poe(1.86, toc(300, 0.18, 1.6), -9, nome="ai das costas")
B(3.34, "fe2dcbf9ba", -9, corta=1.1, some=0.2); poe(3.0, borracha(260, 520, 0.2), -14, nome="cabeça sobe"); poe(3.86, sininho(2350, 0.4), -15, nome="olho acha a vela")
poe(4.05, vento(0.9, 160, 2600, 0.86), -5, pico_em=0.78, nome="atravessa o zero"); poe(4.86, tum(60, 0.4, 0.12, 0.2), -9, nome="dentro do olho")
