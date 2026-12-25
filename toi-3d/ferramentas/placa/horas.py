#!/usr/bin/env python3
"""horas.py [filme=segundos …]: a hora em que o desenho de cada filme inteiro deve acabar, pela fila de agora. Os ritmos (quadros por minuto) foram medidos em 24/12 à noite; ajuste quando mudarem.
MENOS=tp2:8900 tira quadros que uma temporária ainda vai levar. FIM=AAAA-MM-DDTHH:MM = até quando as máquinas de apoio ficam ligadas."""
import datetime as D, os, sys, fila
PLACA, PARTE = 72, float(os.environ.get("PARTE", 0.25))  # o notebook sozinho faz 72 (medido em 25/12, 3h às 8h); PARTE = fração fora da janela das 3h às 9h, em que os outros canais pedem
FIM = D.datetime.fromisoformat(os.environ.get("FIM", "2026-12-25T23:45")); NOSSAS = D.datetime(2026, 12, 25, 8)
def ritmo(t):
    h, fds = t.strftime("%H%M"), t.weekday() > 4
    apoio = 0 if t >= FIM else 2 * 16 + 3 * 7 if t < NOSSAS else 5 * (15 if h >= "2200" else 10)
    placa = 1 if (h >= "2100" or h < "0900") and (fds or h >= "2015" or h < "0900") or (not fds and h >= "2015") else 0.5 if fds and h < "1400" else 0
    return apoio + PLACA * (1 if "0300" <= h < "0900" else PARTE) * placa  # das 3h às 9h ele é só nosso (Central, 25/12)
if __name__ == "__main__":
    t = D.datetime.now(D.timezone.utc).replace(tzinfo=None) - D.timedelta(hours=3); menos = dict(x.split(":") for x in os.environ.get("MENOS", "").split() if x)
    def na_nuvem(p): return fila.tomado(p) and "nuvem" in open(p + ".vez").read()
    L = [(c, sum(round((x[2] - x[1]) * 25) * (0.5 if fila.tomado(x[4]) else 1) for x in fila.trechos(c) if not fila.feito(x[4]) and not na_nuvem(x[4])) - float(menos.get(c, 0))) for c in fila.pedidos()] + [(a.split("=")[0], float(a.split("=")[1]) * 25) for a in sys.argv[1:]]
    for c, q in L:
        n = q
        while q > 0: q -= ritmo(t) * 5; t += D.timedelta(minutes=5)
        print(c, t.strftime("%d/%m %Hh%M"), f"{n:.0f} quadros")
