#!/usr/bin/env python3
"""fila.py placa | apoio <id da máquina> [abas=3] | ver | teste : desenha os pedidos em trechos de 30 s, com vários trabalhadores no mesmo filme.
A placa do notebook pega sempre o 1º trecho livre; cada máquina de apoio (já paga), o último: se encontram no meio. Pedido curto (até 4 min) passa na frente; entre os curtos vale ordem.txt; entre os inteiros, o número escrito em passou/<tpN> (a ordem da estreia) e depois a chegada; só entra o que a gestora passou.
Trecho pronto = linha/<tpN>/placa/trechos/a-b.mp4 (25 q/s, crf 14). Morreu no meio? Ligue de novo: `.vez` de processo morto não vale, e o apoio aproveita os quadros já feitos.
Filme curto também sai em quadros/placa (q#####.jpg). Filme inteiro NÃO guarda quadros (são 16 GB): junte com emenda-trechos.py. Parar todos: touch pare."""
import fcntl, json, os, re, shutil, subprocess, sys, time
F = os.path.dirname(os.path.realpath(__file__)); L = os.environ.get("T_TESTE") or os.path.expanduser("~/.local/share/my-hub/topete-ep2/linha"); G = os.environ.get("F_TESTE") or F; P = 30.0
PY = os.path.expanduser("~/.local/share/my-hub/thumb-venv/bin/python"); AP = os.path.expanduser("~/.local/bin/apoio"); PW = os.path.expanduser("~/.local/lib/node_modules"); n = lambda v: f"{round(v, 3):g}"
CRF = ["-r", "25", "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-pix_fmt", "yuvj420p", "-colorspace", "bt470bg", "-color_range", "pc"]
M = os.path.getmtime(F + "/fila.py")
def log(*x):
    with open(G + "/fila.log", "a") as f: f.write(time.strftime("%H:%M:%S ", time.gmtime(time.time() - 10800)) + " ".join(map(str, x)) + "\n")
def ordem(): return [l.split() for l in open(G + "/ordem.txt") if l.strip()]
def linhas(c): return [(p[0], float(p[1]), float(p[2]), p[3]) for p in (l.split() for l in open(f"{G}/pedidos/{c}")) if len(p) == 4]
def curto(c): return sum(b - a for _, a, b, _ in linhas(c)) <= 240
def pedidos():
    T = [x for x in os.listdir(G + "/pedidos") if re.fullmatch(r"tp\d+", x)]; O = [x[0] for x in ordem()]
    return sorted([c for c in T if curto(c)], key=lambda c: O.index(c) if c in O else 99) + sorted([c for c in T if not curto(c) and os.path.exists(f"{G}/passou/{c}")], key=lambda c: (open(f"{G}/passou/{c}").read().strip() or "9", os.path.getmtime(f"{G}/pedidos/{c}")))
def trechos(c):
    K = json.load(open(f"{L}/{c}/placa/cortes.json")) if not curto(c) and os.path.exists(f"{L}/{c}/placa/cortes.json") else []
    for comp, a, b, ent in linhas(c):
        while a < b - 0.01: q = b if a + P >= b else max([k for k in K if a + 12 < k <= a + P], default=a + P); yield comp, a, q, ent, f"{L}/{c}/placa/trechos/{n(a)}-{n(q)}"; a = q
def feito(p): return os.path.exists(p + ".mp4") and os.path.getsize(p + ".mp4") > 0
def tomado(p):
    try: pid = open(p + ".vez").read().split()[0]; return "fila.py" in open(f"/proc/{pid}/cmdline").read()
    except (OSError, IndexError): return False
class Trava:
    def __enter__(s): s.f = open(G + "/fila.trava", "w"); fcntl.flock(s.f, fcntl.LOCK_EX)
    def __exit__(s, *a): s.f.close()
def pega(quem, fora=()):
    with Trava():
        for c in pedidos():
            T = [t for t in trechos(c) if not feito(t[4]) and not tomado(t[4]) and t[4] not in fora]
            if quem != "placa" and not (os.path.exists(modulo(c)) and os.path.exists(f"{G}/igual/{c}")): continue  # igual.py provou que o apoio desenha o mesmo que a placa
            if T:
                t = T[0] if quem == "placa" else T[-1]; os.makedirs(os.path.dirname(t[4]), exist_ok=True); open(t[4] + ".vez", "w").write(f"{os.getpid()} {quem}"); return (c,) + t
def modulo(c):
    d = f"{L}/{c}/placa/congelado/src/"; k = sorted((x for x in (os.listdir(d) if os.path.isdir(d) else []) if x == c or x == c + "b"), reverse=True); return next((f"{d}{x}/{m}.{e}" for x in k for m in ("filme", "estudio") for e in ("ts", "tsx") if os.path.exists(f"{d}{x}/{m}.{e}")), d + "nenhum")  # filme.tsx antes: no TP7 o estudio.tsx tira a cidade de propósito
def roda(cmd, **k): return subprocess.run(cmd, stdin=subprocess.DEVNULL, **k).returncode
def avisa(c, msg):
    d = next((x[1] for x in ordem() if x[0] == c), None); d and roda([F + "/../../avisa.sh", d, msg], stdout=subprocess.DEVNULL)
def junta(pasta, a, b, out): return roda([AP, "ffmpeg", "-v", "error", "-y", "-framerate", "25", "-start_number", str(round(a * 25)), "-i", pasta + "/q%05d.jpg", "-frames:v", str(round(b * 25) - round(a * 25)), *CRF, out + ".j.mp4"]) or os.replace(out + ".j.mp4", out + ".mp4") or 0
def na_placa(c, comp, a, b, ent, p):
    r = roda(["timeout", "5400", "bash", "src/pecas/placa.sh", "filme", comp, n(a), n(b), p + ".mp4"], cwd=f"{L}/{c}/placa/congelado", env={**os.environ, "ENTRADA": ent, "ESC": "1", "ABAS": "1", "CRF": "14", "JPG": "96", "LINHAS": "60"}, stdout=open(p + ".log", "w"), stderr=subprocess.STDOUT)
    if r and os.path.exists(p + ".mp4"): os.remove(p + ".mp4")
    return r
def suspeitos(Q, quais=("branco", "agulha")):
    s = "".join(subprocess.run([AP, PY, f"{F}/../filme/{m}.py", Q], capture_output=True, text=True, stdin=subprocess.DEVNULL).stdout for m in quais); return sorted({int(x) for x in re.findall(r"^q(\d{5})", s, re.M)})
def frente(marca):
    """pedidos vivos com o arquivo <marca><nome> em pede-placa/ passam para o começo da fila (a ordem é a data do arquivo)"""
    V = [x for x in os.listdir(PEDE) if re.search(r"\.\d+$", x) and os.path.exists("/proc/" + x.rsplit(".", 1)[-1]) and os.path.exists(f"{PEDE}/{marca}{x.rsplit('.', 1)[0]}")]
    for x in V: os.utime(f"{PEDE}/{x}", (1, 1))
    return V
NOITE = None  # a trava do notebook, segurada das 3h às 9h
def noite():
    """das 3h às 9h o notebook é só do TOPETE (Central, 25/12 0h52): segura a trava a janela inteira, para nenhum pedido entrar entre dois trechos"""
    global NOITE; dentro = 3 <= time.gmtime(time.time() - 10800).tm_hour < 9
    if dentro and frente("liberado-"):  # exceção da Central: entra já, na frente dos que esperam as 9h; depois a noite volta a ser nossa
        if NOITE: NOITE.close(); NOITE = None; log("placa: a vez é de um pedido liberado pela Central")
        return False
    if dentro and not NOITE: f = open(PEDE + "/em-uso.lock", "w"); fcntl.flock(f, fcntl.LOCK_EX); NOITE = f; log("placa: notebook só nosso até as 9h")
    if not dentro and NOITE: frente("primeiro-"); NOITE.close(); NOITE = None; toca("topete-fim")
    return dentro
def com_trava(t):
    if NOITE: return na_placa(*t)
    os.makedirs(PEDE, exist_ok=True)
    with open(PEDE + "/em-uso.lock", "w") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        if os.path.exists(PEDE + "/vez-topete"): os.remove(PEDE + "/vez-topete")
        try: return na_placa(*t)
        finally: toca("topete-fim")
def toca(x): open(f"{PEDE}/{x}", "w").close()
def idade(x): return time.time() - os.path.getmtime(f"{PEDE}/{x}") if os.path.exists(f"{PEDE}/{x}") else 1e9
def minha_vez():
    """entre dois pedidos dos outros canais, um trecho nosso (Central, 25/12 0h07): quem termina deixa vez-topete; e nunca mais de 45 min sem nenhum"""
    toca("topete-quer"); return idade("vez-topete") < 150 or idade("topete-fim") > 2700
def pacote(c, a, b, ent, D, abas):
    """a.js e q.json de um trecho em D (pasta .cpu), do código congelado"""
    cg = f"{L}/{c}/placa/congelado"; m = modulo(c); os.makedirs(D, exist_ok=True)
    if roda([AP, "node_modules/.bin/esbuild", "src/pecas/estudio/pagina.tsx", "--bundle", "--minify-syntax", "--minify-whitespace", "--format=iife", "--jsx=automatic", f"--alias:@alvo=./{os.path.relpath(m, cg)}", '--define:process.env.NODE_ENV="production"', "--define:process.env={}", "--resolve-extensions=.ts,.tsx,.mjs,.js,.json", "--loader:.png=dataurl", "--loader:.svg=dataurl", "--log-level=error", f"--outfile={D}/a.js"], cwd=cg): return 9
    json.dump({"filme": [a, b], "passo": 1, "so": None, "o": {"hoje": 0, "arte": 2}, "w": 1920, "h": 1080, "cheio": 1, "leve": 0, "n": abas, "qual": 96, "flags": json.loads(os.environ.get("FLAGS_APOIO") or (open(f"{G}/igual/{c}.flags").read() if os.path.exists(f"{G}/igual/{c}.flags") else '{"__ms": 0, "__aa": 2}'))}, open(D + "/q.json", "w"))
def completa(D, a, b, diz):
    """quadros que faltam entre a e b; se 1 ou 2 falharam em duas tentativas (o 1º do plano que nunca fica pronto, TP5 07j), entra o vizinho: 0,04 s no corte ninguém vê, e cada nova tentativa custa 13 min de máquina"""
    q = lambda f: f"{D}/q{f:05d}.jpg"; tem = lambda f: a <= f < b and os.path.exists(q(f)) and os.path.getsize(q(f)) > 9000; falta = [f for f in range(a, b) if not tem(f)]
    if 0 < len(falta) <= 2 and os.path.exists(D + "/faltou"):
        for f in falta: v = next((g for g in (f + 1, f - 1) if tem(g)), None); v is not None and shutil.copy(q(v), q(f))
        diz(f"quadro {falta} falhou duas vezes: entrou o vizinho"); falta = [f for f in falta if not tem(f)]
    if falta: open(D + "/faltou", "w").close(); diz(f"faltaram {len(falta)} quadros")
    return falta
def no_apoio(c, comp, a, b, ent, p, maq, abas):
    cg = f"{L}/{c}/placa/congelado"; cpu = f"{L}/{c}/placa/cpu"; D = p + ".cpu"; os.makedirs(D, exist_ok=True); os.makedirs(cpu, exist_ok=True); shutil.copy(F + "/../filme/foto.mjs", cpu + "/filme.mjs")
    for de, para in ((cg + "/public", cpu + "/public"), (PW, cpu + "/node_modules")):
        if not os.path.islink(para): os.symlink(de, para)
    if pacote(c, a, b, ent, D, abas): return 9
    # filme nunca na VM: se o `apoio` cair aqui, sai com 75 e espera
    desenha = lambda modo: roda([AP, "bash", "-c", '[ "$(hostname)" = "$1" ] && exit 75; exec node "$2" "$3"', "x", os.uname().nodename, cpu + "/filme.mjs", D], env={**os.environ, "APOIO_EM": maq, "APOIO_NAO": "0"}, stdout=open(p + ".log", modo), stderr=subprocess.STDOUT)
    r = desenha("w")
    if r: return r
    if not os.path.exists(D + "/visto"):  # quadro estourado ou com lasca cinza (TP8, 24/12): em aba nova sai limpo; refaz só ele, uma vez
        S = suspeitos(D); [os.remove(f"{D}/q{f:05d}.jpg") for f in S]; open(D + "/visto", "w").close()
        if S:
            r = desenha("a"); log(c, os.path.basename(p), f"{len(S)} quadros suspeitos redesenhados, {len(suspeitos(D))} ainda parecidos")
            if r: return r
    if completa(D, round(a * 25), round(b * 25), lambda m: log(c, os.path.basename(p), m)): return 8
    r = junta(D, a, b, p); r or shutil.rmtree(D); return r
def confere(c, comp, a, b, ent, p, refaz=True):
    """quadro com pedaço estourado: refaz só ele, uma vez; no curto, deixa os quadros em quadros/placa"""
    Q = p + ".q"; shutil.rmtree(Q, ignore_errors=True); os.makedirs(Q); r = roda([AP, "ffmpeg", "-v", "error", "-y", "-i", p + ".mp4", "-q:v", "1", "-start_number", str(round(a * 25)), Q + "/q%05d.jpg"])
    if r or len(os.listdir(Q)) < round(b * 25) - round(a * 25): shutil.rmtree(Q); os.remove(p + ".mp4"); log(c, os.path.basename(p), "vídeo com quadro a menos, refaz"); return
    S = suspeitos(Q, ("branco",)) if refaz else []  # a lasca cinza (agulha) é defeito das de apoio; na placa só dava alarme falso e 5 min por trecho
    if S and len(S) < 80:
        R = p + ".r"; shutil.rmtree(R, ignore_errors=True); r = roda(["timeout", "3600", "bash", "src/pecas/placa.sh", "fotos", comp, ",".join(f"{f / 25:.2f}" for f in S), R], cwd=f"{L}/{c}/placa/congelado", env={**os.environ, "ENTRADA": ent, "ESC": "1", "ABAS": "1", "LINHAS": "30"}, stdout=open(p + ".r.log", "w"), stderr=subprocess.STDOUT)
        k = [f for f in S if os.path.exists(f"{R}/f{f / 25:06.2f}.jpg") and os.path.getsize(f"{R}/f{f / 25:06.2f}.jpg") > 90000]  # a 1ª foto do notebook às vezes sai lisa (azul do fundo): essa não entra (TP5, 54,56 s)
        for f in k: shutil.copy(f"{R}/f{f / 25:06.2f}.jpg", f"{Q}/q{f:05d}.jpg")
        k and junta(Q, a, b, p); shutil.rmtree(R, ignore_errors=True); log(c, os.path.basename(p), f"{len(S)} quadros suspeitos, {len(k)} refeitos")
    if curto(c):
        d = f"{L}/{c}/quadros/placa"; os.makedirs(d, exist_ok=True)
        for f in os.listdir(Q): shutil.move(f"{Q}/{f}", f"{d}/{f}")
    shutil.rmtree(Q)
def fecha(c):
    with Trava():
        if not os.path.exists(f"{G}/pedidos/{c}") or any(not feito(t[4]) or tomado(t[4]) for t in trechos(c)): return
        inteiro = not curto(c); os.rename(f"{G}/pedidos/{c}", f"{G}/feitos/{c}-{time.strftime('%d%H%M', time.gmtime(time.time() - 10800))}"); log(c, "FIM")
    avisa(c, "👉 preciso de: junte e veja inteiro, seu filme saiu da placa em trechos (linha/%s/placa/trechos). Junte com ferramentas/placa/emenda-trechos.py; não extraia os quadros todos (disco). Conserto: pedir.sh com o pedaço, ele entra sozinho no trecho." % c if inteiro else "👉 preciso de: monte e veja inteiro, seu pedido saiu da placa (linha/%s/quadros/placa). Os quadros brancos já foram refeitos; rode ferramentas/filme/opacos.py, junte com emenda.sh pondo a pasta placa por último, assista e poste na Ilha em silêncio." % c)
PEDE = os.path.expanduser("~/.local/share/my-hub/pede-placa")
NOSSAS = ("apoio-1224-083241", "apoio-1224-091002")  # só do TOPETE até sex 25/12 8h (Central, 24/12 23h23): lá, 7 abas e sem ceder; nas outras três, 3 abas e a vez é dos outros canais
def so_nossa(m): return m in NOSSAS and time.time() < 1798196400  # 25/12 8h de Brasília
SUSPENSA = [f"2512{h:02d}" for h in range(9, 21)]  # sex 25/12, 9h às 21h (Central, 1h35): nove filmes de sábado com mesa às 22h15; o TOPETE só entra com a fila de pedidos vazia
def pedem():
    """outro canal pediu o notebook (pede-placa/pede-placa.sh): nome do arquivo = <nome>.<pid>; pedido de processo morto não vale"""
    return any(os.path.exists("/proc/" + x.rsplit(".", 1)[-1]) for x in os.listdir(PEDE) if re.search(r"\.\d+$", x)) if os.path.isdir(PEDE) else False
def cede(quem):
    """até as 22h (Central, 24/12 11h12) os filmes com hora passam na frente: a placa espera se outro trabalho tem vaga no notebook; o apoio, se a máquina está com 6 trabalhos ou mais"""
    if quem == "placa" and os.path.exists(G + "/placa-espera"): return True  # Central, 24/12 15h53: o notebook é dos filmes de amanhã até ela avisar; apagar o arquivo devolve
    a = time.gmtime(time.time() - 10800); de, ate = ("1400", "2100") if a.tm_wday >= 5 else ("0900", "2015")
    nossa = quem == "placa" and noite()  # antes de tudo: é aqui que a trava da noite se devolve às 9h
    if quem == "placa" and 3 <= a.tm_hour < 9 and not nossa: return True
    if quem == "placa" and time.strftime("%d%m%H", a) in SUSPENSA and pedem(): return True
    if quem == "placa" and time.strftime("%d%m%H", a) not in SUSPENSA and de <= time.strftime("%H%M", a) < ate: return True  # o notebook é dos três por dia dos outros canais: dia útil 9h às 20h15; sábado e domingo 14h às 21h, e de manhã só com as vagas livres, o que a linha do ssh já mede (Central, 24/12 18h53 e 19h)
    if nossa: return False
    if quem == "placa" and pedem(): return not minha_vez()
    if so_nossa(quem): return False
    try:
        if quem == "placa": return subprocess.run(["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=20", "-i", os.path.expanduser("~/.ssh/id_canais_notebook"), "lucaskawazoi@lucaskawazoi-dell-g15-5515", "for i in 1 2 3; do flock -n /tmp/nb-vaga-$i.lock true || echo x; done"], capture_output=True, text=True, timeout=60, stdin=subprocess.DEVNULL).stdout.count("x") > (subprocess.run(["pgrep", "-f", "^python3 igual.py"], capture_output=True).returncode == 0)  # a vaga da nossa própria prova não conta
        m = re.search(re.escape(quem) + r"\s.*?carga (\d+).*?(\d+) trabalhos", subprocess.run([AP, "--estado"], capture_output=True, text=True, timeout=60, stdin=subprocess.DEVNULL).stdout); return bool(m) and int(m[1]) >= 64  # o nosso roda com a prioridade mais baixa: com carga até 2× os processadores, cabe
    except subprocess.TimeoutExpired: return True
def trabalha(quem, abas):
    ruins, velho = {}, None
    while not os.path.exists(G + "/pare"):
        if os.path.getmtime(F + "/fila.py") != M: os.execv(sys.executable, ["python3", "fila.py"] + sys.argv[1:])  # programa mudou: recomeça entre dois trechos
        if cede(quem): time.sleep(60); continue
        t = pega(quem, {p for p, k in ruins.items() if k >= 3})
        if not t: time.sleep(20); continue
        c, comp, a, b, ent, p = t; t0 = time.time(); nome = os.path.basename(p)
        if c != velho: velho = c; log(quem, "em", c)
        try:
            r = com_trava(t) if quem == "placa" else no_apoio(*t, quem, 7 if so_nossa(quem) else abas)  # 3 abas sempre: em 24/12 à noite, 8 abas com o Grace na mesma máquina davam 1 quadro por minuto e estouro de tempo
            if r == 0 and feito(p): log(c, nome, f"pronto em {time.time() - t0:.0f} s · {quem}"); confere(*t, refaz=quem == "placa")
            else:
                log(c, nome, "rc", r, quem); espera = r in (75, 3, 4, 124); ruins[p] = ruins.get(p, 0) + (not espera)
                if ruins[p] == 3: log(c, "PAROU em", nome, quem); avisa(c, f"👉 preciso de: o trecho {nome} s do seu filme falhou 3 vezes ({quem}). Leia linha/{c}/placa/trechos/{nome}.log, conserte e peça de novo com pedir.sh; o resto continua.")
        finally:
            if os.path.exists(p + ".vez"): os.remove(p + ".vez")
        fecha(c)
        if r: time.sleep(45)
def teste_noite():
    """de mentira: 3h com pedido liberado, sem ele, e a troca das 9h"""
    global PEDE, G, NOITE; import tempfile; from unittest import mock; PEDE = tempfile.mkdtemp(); G = PEDE + "/g"; os.makedirs(G); me = os.getpid(); vaga = mock.Mock(stdout=""); livre = lambda: subprocess.run(["flock", "-n", PEDE + "/em-uso.lock", "true"]).returncode == 0
    def as_(dia, h, m=0): return mock.patch.object(time, "time", lambda: 1798167600 + (dia - 25) * 86400 + h * 3600 + m * 60)  # 25/12/2026 0h de Brasília
    for x in ("nmc23r", "zeus", "qp"): open(f"{PEDE}/{x}.{me}", "w").close(); time.sleep(0.02)
    ordem_ = lambda: [x.split(".")[0] for x in sorted((x for x in os.listdir(PEDE) if x.endswith(str(me))), key=lambda x: os.path.getmtime(PEDE + "/" + x))]
    open(PEDE + "/liberado-zeus", "w").close(); open(PEDE + "/primeiro-qp", "w").close()
    with as_(25, 3): assert cede("placa") and livre() and ordem_()[0] == "zeus"
    os.remove(f"{PEDE}/zeus.{me}")
    with as_(25, 3, 20): assert not cede("placa") and not livre()
    open(f"{PEDE}/zeus.{me}", "w").close()
    with as_(25, 5): assert cede("placa") and livre()
    os.remove(f"{PEDE}/zeus.{me}")
    with as_(25, 8, 59): assert not cede("placa") and not livre()
    with as_(25, 9): assert cede("placa") and livre() and ordem_()[0] == "qp"
    with as_(28, 8): assert not cede("placa") and not livre()
    with as_(28, 9): assert cede("placa") and livre()
    print("noite ok")
def teste_falta():
    import tempfile; D = tempfile.mkdtemp(); [open(f"{D}/q{f:05d}.jpg", "w").write("x" * 9500) for f in range(10, 20) if f != 10]; m = []
    assert completa(D, 10, 20, m.append) == [10] and completa(D, 10, 20, m.append) == [] and os.path.exists(D + "/q00010.jpg") and "vizinho" in m[1]; print("falta ok")
def teste():
    global G, L; import tempfile; G = tempfile.mkdtemp(); L = G + "/l"
    for d in ("pedidos", "feitos", "passou", "l/tp3/placa/trechos", "l/tp9/placa/congelado/src/tp9"): os.makedirs(f"{G}/{d}")
    open(G + "/ordem.txt", "w").write("tp4 a\ntp3 b\ntp9 c\n"); open(L + "/tp9/placa/congelado/src/tp9/estudio.ts", "w").write("x"); open(G + "/pedidos/tp9", "w").write("X 0 900 e\n"); time.sleep(0.02); open(G + "/pedidos/tp4", "w").write("X 0 800 e\n"); open(G + "/pedidos/tp3", "w").write("X 0 70.5 e\n"); open(L + "/tp3/placa/trechos/0-30.mp4", "w").write("q")
    os.makedirs(G + "/igual"); [open(f"{G}/{y}/{x}", "w").close() for y, x in (("passou", "tp9"), ("passou", "tp4"), ("igual", "tp9"))]
    A = pega("placa"); assert A[0] == "tp3" and A[2:4] == (30, 60), A; B = pega("placa"); assert B[2:4] == (60, 70.5), B; C = pega("placa"); assert (C[0], C[2]) == ("tp9", 0), C; D = pega("apoio-1"); assert (D[0], D[2]) == ("tp9", 870), D
    json.dump([0, 5, 20, 31, 45, 76.04, 890], open(L + "/tp9/placa/cortes.json", "w")); T = [t[1:3] for t in trechos("tp9")]; assert T[:4] == [(0, 20), (20, 45), (45, 75), (75, 105)] and T[-1][1] == 900 and all(x[1] == y[0] for x, y in zip(T, T[1:])), T; os.remove(L + "/tp9/placa/cortes.json")
    open(A[5] + ".vez", "w").write("999999999 placa"); assert pega("placa")[2] == 30, "processo morto não segura trecho"
    for x in (A, B): open(x[5] + ".mp4", "w").write("q"); os.path.exists(x[5] + ".vez") and os.remove(x[5] + ".vez")
    global avisa; avisa = lambda *a: None; fecha("tp3"); assert os.listdir(G + "/feitos") and not os.path.exists(G + "/pedidos/tp3"); fecha("tp9"); assert os.path.exists(G + "/pedidos/tp9"); shutil.rmtree(G); print("ok")
if __name__ == "__main__":
    q = sys.argv[1] if len(sys.argv) > 1 else ""
    if q == "teste": teste()
    elif q == "ver":
        for c in pedidos(): T = list(trechos(c)); print(c, "curto" if curto(c) else "inteiro", f"{sum(feito(t[4]) for t in T)}/{len(T)} trechos ·", ", ".join(f"{os.path.basename(t[4])} ({open(t[4] + '.vez').read().split()[1]})" for t in T if tomado(t[4])) or "ninguém agora")
    elif q in ("placa", "apoio"):
        eu = "placa" if q == "placa" else sys.argv[2]; f = open(f"{G}/{eu}.lock", "w")
        try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError: sys.exit("já tem um rodando: " + eu)
        for d in ("feitos", "passou", "igual"): os.makedirs(f"{G}/{d}", exist_ok=True)
        trabalha(eu, int(sys.argv[3]) if len(sys.argv) > 3 else 3)
    else: sys.exit(__doc__)
