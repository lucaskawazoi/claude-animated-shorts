#!/usr/bin/env python3
"""Som dos primeiros 2 min do ep. 1 (canal novo): narração c01–c04 com 0,55 s de respiro + trilha e efeitos do acervo já pago.
Uso: python3 scripts/ep1-som.py <saida.wav>   (não chama API; só ffmpeg sobre arquivos do acervo)"""
import json, subprocess, sys, tempfile
from pathlib import Path
A = Path.home() / ".local/share/my-hub/acervo-som"; V = Path.home() / ".local/share/my-hub/canal-toi/ep1/voz/johnny"
CAT = {c["id"]: A / c["arquivo"] for c in map(json.loads, open(A / "catalogo.jsonl"))}
out = Path(sys.argv[1]); tmp = Path(tempfile.mkdtemp(dir=sys.argv[2] if len(sys.argv) > 2 else None))
# narração montada (igual ao montar.sh da dona: 0,55 s de silêncio depois de cada cena)
sil = tmp / "sil.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", "0.55", sil], check=True)
lst = tmp / "l.txt"; L = []
for i in range(1, 5):
    w = tmp / f"c{i}.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V / f"c{i:02d}.mp3", "-ar", "48000", "-ac", "1", w], check=True); L += [w, sil]
lst.write_text("".join(f"file '{p}'\n" for p in L[:-1]))
narr = tmp / "narr.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", narr], check=True)
DUR = 133.84
# (id, início no vídeo, ganho dB, [corte inicial, duração]) — trilha: brincalhona no futebol/apelido, relógio curioso da barraca em diante
MUS = [("6bf2554c6e", 0.0, -15, 0, 62.4), ("32de89c085", 61.6, -14, 0, 72.3)]
SFX = [("8248dd5bed", 0.0, -20), ("a720eb5293", 3.18, -12), ("44c7493092", 3.6, -16), ("f8901a1690", 6.9, -14),
  ("67831d306f", 12.62, -11), ("a720eb5293", 14.33, -14), ("809518eb48", 17.85, -10), ("809518eb48", 20.65, -10), ("809518eb48", 23.4, -9),
  ("67831d306f", 24.5, -10), ("5c248b7fe5", 25.2, -8), ("d9114b61ea", 25.35, -12), ("0bb81888ec", 25.85, -12), ("0bb81888ec", 26.42, -12),
  ("ef7be773ff", 27.1, -13), ("44c7493092", 30.0, -12), ("a720eb5293", 31.6, -14), ("335b9cb4be", 33.3, -12),
  ("f8901a1690", 37.4, -14), ("f8901a1690", 37.75, -14), ("d2db90f596", 41.2, -11), ("0bb81888ec", 44.42, -8), ("7d7969c329", 48.35, -9),
  ("ee5846a082", 51.57, -8), ("d7a7a50ab1", 56.6, -11)] + [("596abf09f7", 58.46 + k * 0.625, -12) for k in range(5)] + [
  ("92b0cb0c70", 63.5, -9), ("3f81642de8", 63.62, -12), ("52c74734c6", 64.85, -12), ("52c74734c6", 65.3, -14),
  ("7727f1c911", 68.9, -20), ("2e9ba7b26c", 72.25, -10), ("0f9510510a", 74.8, -14), ("5668046da5", 76.0, -12), ("f8901a1690", 78.6, -13),
  ("858a6c218b", 81.55, -13), ("52c74734c6", 83.4, -13), ("52c74734c6", 84.3, -14), ("44c7493092", 87.9, -12), ("cbb8793a17", 90.2, -11),
  ("e49539fe59", 93.1, -15), ("9cc02403ce", 94.8, -9), ("9cc02403ce", 96.25, -12), ("f8a3e98b8c", 97.1, -16), ("cbb8793a17", 98.9, -12),
  ("5c248b7fe5", 103.95, -12), ("d2db90f596", 107.75, -11), ("2e9ba7b26c", 108.82, -7), ("d37c290e81", 111.65, -10), ("d37c290e81", 111.95, -12),
  ("67831d306f", 112.35, -8), ("c1d9f7ff56", 112.4, -12), ("1b58edaa6c", 113.65, -10), ("cdab936377", 115.05, -9),
  ("32e193449f", 120.6, -12), ("7578fe5675", 124.4, -11), ("7cc92e368a", 126.9, -18), ("d7a7a50ab1", 128.6, -11), ("858a6c218b", 129.3, -13)]
args = ["ffmpeg", "-v", "error", "-y", "-i", str(narr)]; fl = []; n = 1
for mid, st, db, ss, du in MUS:
    args += ["-ss", str(ss), "-t", str(du), "-i", str(CAT[mid])]
    fl.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.8,afade=t=out:st={du - 1.2}:d=1.2,volume={db}dB,adelay={int(st * 1000)}|{int(st * 1000)}[m{n}]"); n += 1
for mid, st, db in SFX:
    args += ["-i", str(CAT[mid])]
    fl.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,volume={db}dB,adelay={int(st * 1000)}|{int(st * 1000)}[m{n}]"); n += 1
fl.append("[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[v][vk]")
bed = "".join(f"[m{i}]" for i in range(1, 1 + len(MUS)))
fl.append(f"{bed}amix=inputs={len(MUS)}:normalize=0[bed]")
fl.append("[bed][vk]sidechaincompress=threshold=0.04:ratio=4:attack=20:release=350[bedd]")  # a trilha abaixa sob a voz
fx = "".join(f"[m{i}]" for i in range(1 + len(MUS), n))
fl.append(f"[v][bedd]{fx}amix=inputs={2 + len(SFX)}:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-16:TP=-1.5:LRA=11[o]")
subprocess.run(args + ["-filter_complex", ";".join(fl), "-map", "[o]", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], check=True)
print(out, subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)]).decode().strip())
