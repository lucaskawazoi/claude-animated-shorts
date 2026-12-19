#!/usr/bin/env python3
"""Prancha do teste de emoções animadas do V5: um quadro por pico de emoção, 3 × 2, com rótulo.
   python3 scripts/emocoes-prancha.py <video.mp4> <prancha.jpg> [celular.jpg]
O terceiro argumento grava a mesma prancha reduzida a 540 px de largura por quadro (leitura na largura de um celular).
Os picos (s) são os de PEAKS em src/Emocoes.tsx. BORRACHA=1: os de PEAKS_B (7 picos, com a gargalhada; grade 4 × 2)."""
import subprocess, sys, tempfile, os
from PIL import Image, ImageDraw, ImageFont

PEAKS = [("neutro", 1.2), ("sagacidade", 2.7), ("vergonha", 5.6), ("nervoso", 8.4), ("susto", 10.7), ("determinação", 13.9)]
if os.environ.get("BORRACHA"):
    PEAKS = [("neutro", 1.0), ("sagacidade", 2.2), ("gargalhada", 3.4), ("vergonha", 5.6), ("nervoso", 8.4), ("susto", 10.6), ("determinação", 13.9)]
FONT = "/home/lucaskawazoi/development/my-hub/repos/claude-animated-shorts--toi-3d/toi-3d/public/fonts/Baloo2-800.ttf"

def frames(video, tmp):
    out = []
    for i, (_, t) in enumerate(PEAKS):
        p = os.path.join(tmp, f"p{i}.png")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1", p], check=True)
        out.append(Image.open(p).convert("RGB"))
    return out

def sheet(ims, w):
    h = round(w * 9 / 16); lab = max(28, w // 14); pad = max(8, w // 60); nc = 3 if len(ims) <= 6 else 4
    W, H = nc * w + (nc + 1) * pad, 2 * (h + lab) + 3 * pad
    S = Image.new("RGB", (W, H), "#1e1838"); d = ImageDraw.Draw(S)
    try: f = ImageFont.truetype(FONT, int(lab * 0.8))
    except OSError: f = ImageFont.load_default()
    for i, im in enumerate(ims):
        x, y = pad + (i % nc) * (w + pad), pad + (i // nc) * (h + lab + pad)
        S.paste(im.resize((w, h), Image.LANCZOS), (x, y))
        name, t = PEAKS[i]
        d.text((x + w / 2, y + h + lab / 2), f"{i + 1}. {name}  ·  {t:.1f} s", fill="#f5f0e6", font=f, anchor="mm")
    return S

if __name__ == "__main__":
    video, out = sys.argv[1], sys.argv[2]
    with tempfile.TemporaryDirectory() as tmp:
        ims = frames(video, tmp)
        sheet(ims, 640).save(out, quality=92)
        if len(sys.argv) > 3: sheet(ims, 540).save(sys.argv[3], quality=90)
    print(out)
