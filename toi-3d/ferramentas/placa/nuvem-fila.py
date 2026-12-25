#!/usr/bin/env python3
"""nuvem-fila.py <tpN> <horas> <trechos> [abas=10]: uma máquina temporária desenha os últimos trechos livres do filme (Central, 24/12 23h23; teto de R$ 60 por filme).
Reserva os trechos como a fila faz (`.vez`; por isso o nome termina em fila.py), empacota aqui o código congelado, sobe a máquina com rodar-na-nuvem.sh e puxa cada trecho pronto a cada minuto.
No fim, ou se a máquina cair, os quadros soltos voltam para trechos/<x>.cpu e a fila comum termina o que faltou."""
import os, shutil, subprocess, sys, time, json, re
sys.path.insert(0, os.path.dirname(os.path.realpath(__file__))); import fila
RODA = os.path.expanduser("~/development/my-hub/scripts/rodar-na-nuvem.sh"); REG = os.path.expanduser("~/.local/share/my-hub/maquinas.jsonl")
tp, horas, K = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]); abas = int(sys.argv[4]) if len(sys.argv) > 4 else 10
eu = f"nuvem-{tp}"; X = f"{fila.L}/{tp}/placa/nuvem-{os.getpid()}"; cpu = f"{fila.L}/{tp}/placa/cpu"; os.makedirs(X + "/node_modules"); os.makedirs(X + "/saida")
with fila.Trava():
    T = [t for t in fila.trechos(tp) if t[2] - t[1] > 5 and not fila.feito(t[4]) and not fila.tomado(t[4])][-K:][::-1]
    for t in T: os.makedirs(os.path.dirname(t[4]), exist_ok=True); open(t[4] + ".vez", "w").write(f"{os.getpid()} {eu}")
solta = lambda p: os.path.exists(p + ".vez") and open(p + ".vez").read().split()[0] == str(os.getpid()) and os.remove(p + ".vez")
nome = lambda t: os.path.basename(t[4])
try:
    shutil.copy(fila.F + "/../filme/foto.mjs", X + "/filme.mjs"); os.symlink(f"{fila.L}/{tp}/placa/congelado/public", X + "/public"); os.symlink(fila.PW + "/playwright-core", X + "/node_modules/playwright-core")
    for t in T:
        D = f"{X}/trechos/{nome(t)}.cpu"
        if t is T[0]:
            if fila.pacote(tp, *t[1:4], D, abas): sys.exit(f"não empacotou {nome(t)}")
        else: d0 = f"{X}/trechos/{nome(T[0])}.cpu"; os.makedirs(D); os.link(d0 + "/a.js", D + "/a.js"); q = json.load(open(d0 + "/q.json")); q["filme"] = [t[1], t[2]]; json.dump(q, open(D + "/q.json", "w"))
        for f in (os.listdir(t[4] + ".cpu") if os.path.isdir(t[4] + ".cpu") else []): re.fullmatch(r"q\d{5}\.jpg", f) and shutil.copy(f"{t[4]}.cpu/{f}", D)
    fim = int(time.time() + horas * 3600 - 420)  # a máquina morre na hora marcada: para 7 min antes, para dar tempo de trazer os quadros
    L = [f'faz() {{ [ $(date +%s) -lt {fim} ] || return; timeout $(({fim}-$(date +%s))) node filme.mjs trechos/$1.cpu >> saida/$1.log 2>&1; timeout $(({fim}-$(date +%s))) node filme.mjs trechos/$1.cpu >> saida/$1.log 2>&1; '
         f'[ $(find trechos/$1.cpu -name "q*.jpg" -size +9k | wc -l) -ge $3 ] || return; ffmpeg -v error -y -framerate 25 -start_number $2 -i trechos/$1.cpu/q%05d.jpg -frames:v $3 {" ".join(fila.CRF)} saida/$1.parte.mp4 && mv saida/$1.parte.mp4 saida/$1.mp4 && rm -r trechos/$1.cpu; }}']
    L += [f"faz {nome(t)} {round(t[1] * 25)} {round(t[2] * 25) - round(t[1] * 25)}" for t in T]
    open(X + "/roda.sh", "w").write("\n".join(L) + "\n")
    fila.log(tp, f"máquina temporária leva {len(T)} trechos:", ", ".join(nome(t) for t in T))
    p = subprocess.Popen([RODA, "--horas", f"{max(1, round(horas + 0.49))}", X, "--", "bash", "roda.sh"], stdin=subprocess.DEVNULL, stdout=open(X + "/nuvem.log", "w"), stderr=subprocess.STDOUT, env={**os.environ, "NUVEM_SESSAO": f"65acaa68-{tp}"})
    def colhe():
        for t in list(T):
            v = f"{X}/saida/{nome(t)}.mp4"
            if not os.path.exists(v): continue
            q = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", v], capture_output=True, text=True).stdout.strip().strip(",")
            if q != str(round(t[2] * 25) - round(t[1] * 25)): fila.log(tp, nome(t), f"veio com {q} quadros, espero de novo"); os.remove(v); continue
            os.replace(v, t[4] + ".mp4"); T.remove(t); solta(t[4]); shutil.rmtree(t[4] + ".cpu", ignore_errors=True); fila.log(tp, nome(t), f"pronto · {eu}"); fila.fecha(tp)
    ip = None
    while p.poll() is None:
        time.sleep(60)
        if not ip: m = [json.loads(l) for l in open(REG) if X in l]; ip = m[-1]["ip"] if m else None
        if ip:
            subprocess.run(["rsync", "-a", "--timeout=600", "--remove-source-files", "--exclude=*.parte.mp4", "--include=*.mp4", "--exclude=*", "-e", f"ssh -i {os.path.expanduser('~/.ssh/id_render_nuvem')} -o BatchMode=yes -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR -o ConnectTimeout=10", f"maquina@{ip}:trabalho/saida/", X + "/saida/"], stdin=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            colhe()
    colhe(); fila.log(tp, "máquina temporária acabou, rc", p.returncode, "· sobraram", len(T))
finally:
    for t in T:
        D = f"{X}/trechos/{nome(t)}.cpu"; os.makedirs(t[4] + ".cpu", exist_ok=True)
        for f in (os.listdir(D) if os.path.isdir(D) else []): re.fullmatch(r"q\d{5}\.jpg", f) and not os.path.exists(f"{t[4]}.cpu/{f}") and shutil.move(f"{D}/{f}", f"{t[4]}.cpu/{f}")
        solta(t[4])
