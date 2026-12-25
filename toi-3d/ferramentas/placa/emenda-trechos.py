#!/usr/bin/env python3
"""emenda-trechos.py <tpN> <de s> <até s> <som.wav do trecho> <saida.mp4>: junta os trechos .mp4 da placa (sem quadro solto no disco) com o som, num só encode.
Onde dois arquivos cobrem o mesmo quadro (conserto), vale o mais novo. Trecho feito fora daqui (os 2 minutos aprovados) entra igual: ponha em placa/trechos/ com o nome a-b.mp4 em segundos. Falta quadro: diz qual e para."""
import os, re, subprocess, sys
AP = os.path.expanduser("~/.local/bin/apoio")
def linha(arqs, f0, f1):
    """arqs = [(a, b, mtime, nome)] em quadros → [(nome, 1º, último+1 dentro do arquivo)], falhas"""
    R, falta = [], []
    for f in range(f0, f1):
        k = max((x for x in arqs if x[0] <= f < x[1]), key=lambda x: x[2], default=None)
        if not k: falta.append(f); continue
        if R and R[-1][0] == k[3] and R[-1][2] == f - k[0]: R[-1][2] += 1
        else: R.append([k[3], f - k[0], f - k[0] + 1])
    return R, falta
assert linha([(0, 10, 1, "a"), (10, 20, 1, "b"), (4, 6, 2, "c")], 2, 21) == ([["a", 2, 4], ["c", 0, 2], ["a", 6, 10], ["b", 0, 10]], [20])
if __name__ == "__main__":
    if len(sys.argv) != 6: sys.exit(__doc__)
    c, de, ate, som, out = sys.argv[1:]; T = os.path.expanduser(f"~/.local/share/my-hub/topete-ep2/linha/{c}/placa/trechos"); A = []
    for x in os.listdir(T):
        m = re.fullmatch(r"([\d.]+)-([\d.]+)\.mp4", x)
        if m: A.append((round(float(m[1]) * 25), round(float(m[2]) * 25), os.path.getmtime(f"{T}/{x}"), f"{T}/{x}"))
    R, falta = linha(A, round(float(de) * 25), round(float(ate) * 25))
    if falta: sys.exit(f"faltam {len(falta)} quadros; o 1º é {falta[0] / 25:.2f} s, o último {falta[-1] / 25:.2f} s")
    n = lambda f: int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip(",\n ") or 0)
    curto = [f"{os.path.basename(f)} tem {n(f)} quadros, precisa de {b}" for f, b in {x[0]: max(y[2] for y in R if y[0] == x[0]) for x in R}.items() if n(f) < b]  # pedaço incompleto atrasa a voz (TP13, 24/12)
    if curto: sys.exit("; ".join(curto))
    E = sum((["-i", x[0]] for x in R), []); fl = ";".join(f"[{i}:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{i}]" for i, (_, a, b) in enumerate(R)) + ";" + "".join(f"[v{i}]" for i in range(len(R))) + f"concat=n={len(R)}:v=1:a=0,setpts=N/(25*TB),scale=out_range=tv,format=yuv420p[v]"
    subprocess.run([AP, "ffmpeg", "-v", "error", "-y", *E, "-i", som, "-filter_complex", fl, "-map", "[v]", "-map", f"{len(R)}:a", "-r", "25", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", out], check=True, stdin=subprocess.DEVNULL)
    k = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip(",\n ") or 0); q = sum(b - a for _, a, b in R); print(f"{len(R)} pedaços · {k} quadros de {q} · {out}"); sys.exit(k != q)
