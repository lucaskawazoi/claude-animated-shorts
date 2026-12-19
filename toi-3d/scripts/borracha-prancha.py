# Prancha das opções do herói de borracha (pedido do Lucas, 19/12/2026 10h41: «Faz parecer o Luffy» → a energia, nunca o desenho).
#   RUB=1 NA_VM=1 node scripts/bonecos.mjs <quadros> 0,1,2,3 - 2
#   uv run --no-project --with pillow python scripts/borracha-prancha.py <quadros> <saida.jpg> [celular.jpg]
# Colunas: V5 atual (referência) | A | B | C. Em cada uma: 6 emoções (2 × 3), corpo de frente e em 3/4, nome e uma linha do que muda.
# Os recortes seguem rubCell() de src/Bonecos.tsx (grade 4×2 de 480 px; cabeças das emoções em y 230 e 830, corpos em y 770).
import os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FB = os.path.join(HERE, "..", "public", "fonts", "Baloo2-800.ttf")
FT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
fb = lambda s: ImageFont.truetype(FB, s)
ft = lambda s: ImageFont.truetype(FT, s)
INK, BG, CARD = "#1e1838", "#f5f0e6", "#fffaf1"

COLS = [  # (nome, nota de uma linha) — as notas das opções repetem o campo note de RUBBER em src/heroi.tsx
    ("V5 atual · referência", "como está hoje: olho brilhante, boca pequena, corpo curto"),
    ("A · Óculos na testa", "magro e comprido, mangas arregaçadas, óculos de corrida na testa"),
    ("B · Faixa esfiapada", "o mais elástico: braço e mão enormes, cabeça menor, faixa laranja com pontas soltas"),
    ("C · Cachecol", "corpo perto do V5, cachecol laranja no lugar do capuz; a energia vem do rosto"),
]
EMOS = ["neutro", "alegria / gargalhada", "sagacidade", "vergonha", "susto", "determinação"]


def rub_cell(i):
    return 240 + (i % 4) * 480, (230 if i < 4 else 830 if i < 6 else 770)


def crop(img, i, x0, x1, y0, y1):
    s = img.width / 1920
    cx, cy = rub_cell(i)
    return img.crop((int((cx + x0) * s), int((cy + y0) * s), int((cx + x1) * s), int((cy + y1) * s)))


def fit(im, w, h):
    k = min(w / im.width, h / im.height)
    return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)


def wrap(d, text, font, w):
    out, line = [], ""
    for word in text.split():
        t = (line + " " + word).strip()
        if d.textlength(t, font=font) <= w: line = t
        else: out.append(line); line = word
    return out + [line]


def build(folder):
    S = Image.new("RGB", (1920, 1080), BG); d = ImageDraw.Draw(S)
    d.rectangle((0, 0, 1920, 60), fill=INK)
    d.text((24, 30), "Herói com energia de borracha", font=fb(34), fill="#ffffff", anchor="lm")
    d.text((560, 31), "3 opções ao lado do V5 · 6 emoções, corpo de frente e em 3/4 · sem chapéu, colete, cicatriz, bermuda ou sandália",
           font=ft(17), fill="#cfc8f0", anchor="lm")
    EW, EH, ET = 236, 212, 142   # célula de emoção (largura, altura, topo da grade)
    BT = ET + 3 * EH             # topo da linha do corpo
    for c, (name, note) in enumerate(COLS):
        img = Image.open(os.path.join(folder, f"rub-{c}.png")).convert("RGB")
        x0 = c * 480 + 4
        hl = "#ffe7c2" if c else "#e6e1f2"
        d.rounded_rectangle((x0, 66, x0 + 472, 136), 10, fill=hl)
        d.text((x0 + 12, 84), name, font=fb(26), fill=INK, anchor="lm")
        if c == 1: d.text((x0 + 462, 84), "no clipe", font=fb(20), fill="#c2410c", anchor="rm")
        for k, ln in enumerate(wrap(d, note, ft(14), 450)[:2]):
            d.text((x0 + 12, 108 + k * 17), ln, font=ft(14), fill="#3d3560", anchor="lm")
        for i in range(6):
            x, y = x0 + (i % 2) * EW, ET + (i // 2) * EH
            d.rounded_rectangle((x + 2, y + 2, x + EW - 2, y + EH - 2), 8, fill=CARD, outline="#e2dacb")
            im = fit(crop(img, i, -210, 210, -232, 118), EW - 8, EH - 32)
            S.paste(im, (x + (EW - im.width) // 2, y + 4))
            d.text((x + EW / 2, y + EH - 15), EMOS[i], font=fb(19), fill=INK, anchor="mm")
        for j, lab in enumerate(["corpo · frente", "corpo · 3/4"]):
            x, y = x0 + j * EW, BT
            d.rounded_rectangle((x + 2, y + 2, x + EW - 2, 1076), 8, fill=CARD, outline="#e2dacb")
            im = fit(crop(img, 6 + j, -140, 140, -140, 300), EW - 8, 1076 - y - 34)
            S.paste(im, (x + (EW - im.width) // 2, y + 6))
            d.text((x + EW / 2, 1061), lab, font=fb(19), fill=INK, anchor="mm")
        if c: d.line((c * 480, 66, c * 480, 1076), fill="#d6ccb8", width=2)
    return S


if __name__ == "__main__":
    S = build(sys.argv[1]); S.save(sys.argv[2], quality=93)
    if len(sys.argv) > 3:  # leitura no celular: a prancha inteira a 960 px (cada coluna ≈ 240 px)
        S.resize((960, 540), Image.LANCZOS).save(sys.argv[3], quality=90)
    print(sys.argv[2])
