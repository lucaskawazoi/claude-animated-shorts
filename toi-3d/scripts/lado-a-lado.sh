#!/usr/bin/env bash
# Filme final com o áudio da 1ª versão + lado a lado para o celular (1280×2160) + prancha das 6 batidas.
#   bash scripts/lado-a-lado.sh <filme-3d-mudo.mp4> <pasta-saida>
#   V=-v2 L3="Nossa 2ª, …" PRANCHA=prancha.jpg bash scripts/lado-a-lado.sh …   (sufixo das saídas, rótulo de baixo, nome da prancha)
# Em cima: quadros do TOI a 4/s, remapeados batida a batida (cortes.json "ref") para cair no mesmo plano da narração;
# no meio a nossa 1ª (IA); embaixo a 2ª (3D por código). Um áudio só: o nosso (mesmo arquivo nas duas versões).
# Sem -shortest: o áudio tem 20,586 s e cortava o vídeo para 511–514 quadros; o vídeo fica com os 515 e o áudio acaba 14 ms antes.
set -euo pipefail
FILM=$(realpath "$1"); OUT=$(realpath "$2"); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
AB=/home/lucaskawazoi/.local/share/my-hub/toi/recriacao-abertura; Q=/home/lucaskawazoi/.local/share/my-hub/toi/e5g/quadros
FONT=$(realpath "$(dirname "$0")/../public/fonts/Baloo2-800.ttf")
V=${V:-}; L3=${L3:-"Nossa 2ª, 3D por código, sem IA"}; PRANCHA=${PRANCHA:-prancha-3d-v2.jpg}
ffmpeg -v error -y -i "$FILM" -i "$AB/nossa-abertura.mp4" -map 0:v -map 1:a -c:v copy -c:a copy "$OUT/nossa-abertura-3d$V.mp4"
python3 - "$AB/cortes.json" "$Q" "$T/toi.txt" "$AB/montagem.json" <<'PY'
import json, sys
c = json.load(open(sys.argv[1])); Q = sys.argv[2]; ref = c["ref"]; DUR = 20.6
# cortes reais da montagem (os mesmos do filme 3D); "ref" de cortes.json diz que trecho do TOI cada plano conta
planos = [{"id": p["id"], "grupo": p["grupo"], "t0": p["de"]} for p in json.load(open(sys.argv[4]))["planos"]]
# grupos: S07b2 é parte de S07b e S12b de S12 (mesmo trecho do TOI)
grupos = []
for p in planos:
    g = p.get("grupo", p["id"])
    if grupos and grupos[-1][0] == g: continue
    grupos.append([g, p["t0"]])
lst = []
for i, (g, t0) in enumerate(grupos):
    t1 = grupos[i + 1][1] if i + 1 < len(grupos) else DUR
    r0, r1 = ref[g]
    n = round((t1 - t0) * 25)
    for k in range(n):
        tt = r0 + (k / n) * (r1 - r0)
        q = min(2975, int(tt * 4) * 25)
        lst.append(q)
out = []
for q in lst:
    if out and out[-1][0] == q: out[-1][1] += 1
    else: out.append([q, 1])
with open(sys.argv[3], "w") as f:
    for q, n in out: f.write(f"file '{Q}/q{q:06d}.jpg'\nduration {n/25:.2f}\n")
    f.write(f"file '{Q}/q{out[-1][0]:06d}.jpg'\n")
print("quadros TOI:", len(out), "trocas em", len(lst), "quadros de saída")
PY
printf '%s' "TOI — quadros a 4 por segundo" > "$T/l1.txt"; printf '%s' "Nossa 1ª, por IA" > "$T/l2.txt"; printf '%s' "$L3" > "$T/l3.txt"
lab() { echo "drawbox=x=0:y=0:w=iw:h=58:color=black@0.7:t=fill,drawtext=fontfile=$FONT:textfile=$T/$1:x=18:y=6:fontsize=40:fontcolor=white"; }
ffmpeg -v error -y -f concat -safe 0 -i "$T/toi.txt" -i "$AB/nossa-abertura.mp4" -i "$FILM" -filter_complex \
  "[0]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=25,setsar=1,$(lab l1.txt)[a];[1:v]scale=1280:720,setsar=1,$(lab l2.txt)[b];[2:v]scale=1280:720,setsar=1,$(lab l3.txt)[c];[a][b][c]vstack=3,trim=duration=20.6[v]" \
  -map "[v]" -map 1:a -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 25 -c:a aac -b:a 160k "$OUT/lado-a-lado-3$V.mp4"
# prancha: mesmas 6 batidas da comparação da etapa A, tiradas do filme no mesmo instante da versão IA
mkdir -p "$T/s"; NAMES=(1-placa 2-relogio 3-sala 4-olhos 5-pagina 6-professor); AIT=(1.70 3.20 4.60 10.40 13.30 19.60)
for i in 0 1 2 3 4 5; do ffmpeg -v error -y -ss "${AIT[$i]}" -i "$FILM" -frames:v 1 -q:v 2 "$T/s/${NAMES[$i]}.jpg"; done
bash "$(dirname "$0")/comparacao.sh" "$T/s" "$OUT/$PRANCHA"
