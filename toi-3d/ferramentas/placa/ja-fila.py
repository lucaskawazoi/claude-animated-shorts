#!/usr/bin/env python3
"""ja-fila.py <tpN> <a-b> <máquina de apoio | placa>: desenha agora um pedaço curto que já está pedido (pedir.sh), sem esperar uma máquina acabar o trecho dela. O nome termina em fila.py para a trava `.vez` da fila valer."""
import os, sys, fila
c, x, maq = sys.argv[1:4]
with fila.Trava():
    t = next(t for t in fila.trechos(c) if os.path.basename(t[4]) == x); p = t[4]
    if fila.feito(p) or fila.tomado(p): sys.exit("já feito ou em andamento")
    open(p + ".vez", "w").write(f"{os.getpid()} {maq}")
try:
    r = fila.com_trava(t) if maq == "placa" else fila.no_apoio(c, *t, maq, 2); print("rc", r)
    if r == 0: fila.log(c, x, f"pronto · {maq} (já)"); fila.confere(c, *t, refaz=maq == "placa")
finally: os.path.exists(p + ".vez") and os.remove(p + ".vez")
fila.fecha(c)
