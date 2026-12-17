# Mistura da amostra do Grace longo ep. 1 (tempos do filme = voz + 0,5 s, ver src/grace/amostra.tsx): voz na frente,
# trilha tensa que baixa na fala e quase some no olhar, trilha de esperança na praia e no título, efeitos no fim da
# palavra ou na pausa, ambientes por cena. Saída: <amostra>/som/mix-v1.wav (-14 LUFS, pico -1,5 dBTP) e as faixas
# separadas voz-g.wav / fundo-g.wav no ganho da mistura (para medir a voz contra o fundo como o celular toca).
#   python3 grace/ferramentas/mix.py
import json, subprocess
from pathlib import Path

AQ = Path(__file__).resolve().parents[2]
AM = Path.home() / ".local/share/my-hub/grace-longo-ia-jesus/pedro/amostra"
AC = Path.home() / ".local/share/my-hub/acervo-som"
OFF, FIM = 0.5, 37.1
T_LOOK, T_TIT = 11.22 + OFF, 31.95 + OFF
acha = lambda nome: next(AC.glob(f"*/*/{nome}*.mp3"))

# janelas de fala (tempo do filme), juntando vãos menores que 0,35 s
W = json.load(open(AQ / "src/grace/palavras.json"))
fala = []
for w in W:
    a, b = w["start"] + OFF, w["end"] + OFF
    if fala and a - fala[-1][1] < 0.35: fala[-1][1] = b
    else: fala.append([a, b])
na_fala = "+".join(f"between(t,{a - 0.06:.2f},{b + 0.2:.2f})" for a, b in fala)

args, f, n = [], [], 0
def inp(path, pre=()):
    global n
    args.extend([*pre, "-i", str(path)]); n += 1; return n - 1

i = inp(AM / "voz/trecho.wav", ("-t", "36.6"))
f.append(f"[{i}:a]aresample=48000,pan=stereo|c0=c0|c1=c0,afade=t=out:st=36.45:d=0.15,adelay={int(OFF*1000)}:all=1[voz]")

# v3 (Lucas 17/12 02h18: «misturando melhor os sons, sonoplastia»): a trilha recua para dar lugar ao som do mundo;
# some antes do galo (o canto sai sozinho) e no olhar; efeitos na pausa ou no fim da palavra.
# trilha tensa: do começo até a fumaça da praia; baixa na fala; quase some antes do galo e no olhar
i = inp(acha("grl-estilo-1-trilha-tensao"), ("-t", "22.6"))
f.append(f"[{i}:a]aresample=48000,volume='if(between(t,8.0,{T_LOOK + 1.9:.2f}),if(between(t,9.9,{T_LOOK:.2f}),0.16,0.05),if({na_fala},if(between(t,17.8,21.6),0.15,0.22),0.45))':eval=frame,"
         f"afade=t=out:st=21.7:d=0.9[m1]")
# trilha de esperança: entra com a praia, baixa na pergunta, sobe no título
i = inp(acha("grl-estilo-1-trilha-graca"), ("-t", str(FIM - 22.2)))
f.append(f"[{i}:a]aresample=48000,volume='if(gte(t,{T_TIT - 22.2 + 0.25:.2f}),0.85,if({na_fala.replace('t,', 't+22.2,')},0.2,0.36))':eval=frame,"
         f"afade=t=in:d=0.8,afade=t=out:st={FIM - 22.2 - 0.5:.2f}:d=0.5,adelay=22200:all=1[m2]")

# efeitos: (arquivo, início no filme, volume, corte s)
EF = [
    (acha("grl-pedro-espada"), 0.0, 0.85, 0.52),               # o golpe abre o filme e acaba quando a voz entra (0,5 s)
    (acha("grl-pedro-grito-malco"), 3.62, 0.5, 0.4),           # Malco grita na pausa depois de «ear» (3,6 → 4,06)
    (acha("grl-estilo-5-boom"), 3.14, 0.22, 0.4),              # v4: quadro de impacto da orelha (grave, não cobre a voz)
    (acha("grl-estilo-5-boom"), 5.48, 0.3, 0.35),              # o peso do corte, no fim de «swore»
    (acha("grl-estilo-5-boom"), 11.72, 0.2, 0.4),             # v4: quadro de impacto do olhar
    (acha("reis-magos-cao-longe"), 7.3, 0.32, 0.8),            # um cão ao longe na pausa depois de «life.»
    (acha("grl-pedro-galo-perto"), 9.78, "0.5-0.43*min(1,max(0,(t-0.3)/0.2))", 1.6),  # o galo sozinho; baixa sob «and Jesus turned»
    (acha("heartbeat-efa52d439c"), 12.42, 0.55, 1.0),          # depois de «him.»: o olhar
    (acha("page-flip-08d5bfb6c9"), 18.52, 0.4, 0.8),            # a página, na pausa depois de «fire.»
    (acha("e-se-ep2-avo-gaivotas"), 28.25, 0.32, 1.3),         # gaivotas na pausa antes da pergunta
    (acha("grl-estilo-5-boom"), T_TIT + 0.15, 0.5, 1.3),       # o título, depois de «fire?»
]
efs = []
for path, t, vol, corte in EF:
    i = inp(path)
    ms = int(t * 1000)
    f.append(f"[{i}:a]aresample=48000,atrim=0:{corte},afade=t=out:st={corte - 0.08}:d=0.08,volume='{vol}':eval=frame,adelay={ms}:all=1[e{i}]"); efs.append(f"[e{i}]")
# ambientes (laço): jardim à noite e soldados marchando; pátio com fogo e servos murmurando; praia com mar, gaivotas e
# peixe chiando; o rosto de Pedro com fogo baixo
AMB = [(acha("grl-pedro-jardim-noite"), 0.0, 5.3, 0.22), (acha("grl-pedro-soldados-marcha"), 0.0, 4.5, 0.16),
       (acha("fire-b5b2f10a9a"), 5.16, 22.3, 0.11), (acha("grl-pedro-servos-murmurio"), 5.16, 9.6, 0.13),
       (acha("grl-pedro-servos-murmurio"), 13.7, 18.3, 0.1),
       (acha("grace-gi6-amb-mar"), 22.2, 28.6, 0.2), (acha("grl-pedro-peixe-brasa"), 22.3, 26.0, 0.12),
       (acha("fire-b5b2f10a9a"), 28.4, 32.5, 0.08)]
for path, a, b, vol in AMB:
    i = inp(path, ("-stream_loop", "-1"))
    d = b - a
    f.append(f"[{i}:a]aresample=48000,atrim=0:{d:.2f},afade=t=in:d=0.35,afade=t=out:st={d - 0.45:.2f}:d=0.45,volume={vol},adelay={int(a*1000)}:all=1[e{i}]")
    efs.append(f"[e{i}]")
f.append(f"{''.join(efs)}amix=inputs={len(efs)}:normalize=0[sfx]")
f.append("[m1][m2]amix=inputs=2:normalize=0[mus]")
f.append(f"[mus][sfx]amix=inputs=2:normalize=0,apad=whole_dur={FIM},atrim=0:{FIM}[fundo]")
f.append(f"[voz]apad=whole_dur={FIM},atrim=0:{FIM}[vozp]")
f.append("[vozp]asplit[v1][v2];[fundo]asplit[f1][f2]")
f.append("[v1][f1]amix=inputs=2:normalize=0[out]")

(AM / "som").mkdir(exist_ok=True)
bruto, out = AM / "som/mix-v1-bruto.wav", AM / "som/mix-v1.wav"
subprocess.run(["timeout", "300", "ffmpeg", "-v", "error", "-y", *args, "-filter_complex", ";".join(f),
                "-map", "[out]", "-ac", "2", "-ar", "48000", str(bruto),
                "-map", "[v2]", "-ac", "2", "-ar", "48000", str(AM / "som/voz-cru.wav"),
                "-map", "[f2]", "-ac", "2", "-ar", "48000", str(AM / "som/fundo-cru.wav")], check=True)
# um ganho só (o mesmo nas três) leva a mistura a -14 LUFS
med = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(bruto), "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
I = float(json.loads(med[med.rindex("{"):med.rindex("}") + 1])["input_i"])
g = -14 - I
for src, dst in ((bruto, out), (AM / "som/voz-cru.wav", AM / "som/voz-g.wav"), (AM / "som/fundo-cru.wav", AM / "som/fundo-g.wav")):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", f"volume={g:.2f}dB,alimiter=limit=0.84:level=false",
                    "-ar", "48000", str(dst)], check=True)
print(f"mistura: {out} (ganho {g:+.1f} dB)")
