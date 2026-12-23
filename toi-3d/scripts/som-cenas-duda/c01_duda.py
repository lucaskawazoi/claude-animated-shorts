# A Duda, 10 s: o canudo que chupa ar, a caixinha vazia no ouvido, o sopro na mecha, o passo que só pisa na junta, o riso pelo nariz.
cama("8d734490b0", 0.0, 10.0, -20, ent=0.1, sai=0.3)
def chupa(d): n = T(d); return faixa(ruido(d), 350, 3400) * (0.35 + 0.65 * (np.sin(2 * np.pi * 23 * n + 3 * np.sin(2 * np.pi * 5 * n)) > 0.1)) * np.hanning(len(n)) ** 0.4
poe(0.04, chupa(0.55), -4, nome="chupa o vazio")
for k in range(4): poe(0.9 + 0.1 * k, toc(1700 + 200 * (k % 2), 0.04), -13, pan=0.4, nome="balança no ouvido")
poe(1.4, toc(420, 0.08), -13, nome="nada"); poe(1.72, apito(620, 760, 0.07), -20, nome="o olho vai"); poe(1.94, sopro(0.16), -16, pan=0.2, nome="a mecha cai")
poe(2.24, vento(0.42, 700, 4200, 0.3), -5, nome="sopra"); poe(2.3, asas(0.3, 34, 0.1), -14, nome="a mecha voa"); poe(2.8, sopro(0.18), -12, pan=0.2, nome="cai de novo"); poe(3.04, mola(300, 0.25), -17, nome="ombro")
for k in range(5):
    t = 3.4 + 0.42 / 0.86 * (k + 0.55)
    if t < 5.6: poe(t, passo(1.0 + 0.07 * (k % 2)), -7, pan=-0.4 + 0.2 * k, nome="passo na junta")
poe(4.42, borracha(260, 620, 0.16), -14, nome="pula a junta"); poe(4.86, passo(0.8), -4, nome="pousa"); poe(5.62, chupa(0.4), -9, pan=0.2, nome="mais um gole de nada")
poe(6.6, apito(620, 800, 0.07), -19, nome="o olho vê"); poe(6.72, B and faixa(tum(130, 0.3), 60, 1200), -8, pan=-0.6, nome="alguém tomba, longe"); poe(6.82, estalo(0.12, 500, 5000, 0.03), -12, pan=-0.6, nome="alguém tomba, longe")
poe(7.36, borracha(300, 520, 0.2), -17, nome="segura o riso")
for k, a in enumerate((1.3, 1.52, 1.74)): poe(6.36 + a - 0.06, faixa(ruido(0.13), 900, 5600) * np.hanning(int(0.13 * SR)), -3 + k, nome="pelo nariz")
poe(8.7, sininho(NOTA(7), 0.6), -16, nome="olho no olho"); poe(9.34, esfrega(0.22, 7, (700, 3600)), -13, nome="some na gola")
trilha("d2bae705d0", 0.0, 10.0, 0.0, M + 10, 0.05, 0.5)
