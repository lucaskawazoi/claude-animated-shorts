# Monta as pranchas dos bonecos a partir dos quadros de scripts/bonecos.mjs (recorta cada boneco da grade 6×2).
#   uv run --no-project --with pillow python scripts/bonecos-prancha.py <pasta-quadros> <pasta-saida>
# Saídas: v1.jpg … v5.jpg (10 emoções em busto, corpo de frente e 3/4, herói na sala), comparacao.jpg e
# comparacao-celular-540.jpg (a mesma comparação reduzida a 540 px de largura: o teste de "lê no celular").
import os, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__))
FB = os.path.join(HERE, "..", "public", "fonts", "Baloo2-800.ttf")
FT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
fb = lambda s: ImageFont.truetype(FB, s)
ft = lambda s: ImageFont.truetype(FT, s)
BG, INK, MUTED, LINE = (245, 240, 230), (31, 27, 77), (96, 90, 130), (222, 214, 198)

NAMES = ["TOI de perto", "Shōnen de ação", "Mangá de tela", "Feijão de borracha", "Toon em 3D"]
DESC = [
    "cabeça redonda branca, olho violeta em degradê com dois brilhos, traço azul-marinho que afina, sombra lilás suave (o mais perto da referência).",
    "cabeça maior e com queixo, cabelo espetado que sai da silhueta, olho âmbar com brilho duro, sobrancelha em cunha, traço preto grosso, sombra chapada de borda dura.",
    "preto e branco com retícula de mangá, traço fino, pupila pequena que vira ponto no susto, linhas de foco nas emoções fortes; só o moletom tem cor.",
    "cabeça de feijão (mais larga embaixo), olhos de ponto que mudam muito de forma em cada emoção, sem nariz, estica e achata como borracha.",
    "cabeça e corpo em malha 3D com sombra toon em três tons e contorno; o rosto é um decalque desenhado sobre a esfera (o que mais combina com a sala 3D).",
]
IDENT = "Mesmo herói nos cinco: topete em raio, curativo na bochecha, moletom verde-água com cordões laranja e um raio no peito. Só o estilo de desenho muda."
EMOS = ["neutro", "alegria / triunfo", "vergonha", "sagacidade", "nervoso", "susto / choque", "raiva", "tristeza / choro", "cansaço", "determinação"]


def cell(i):
    return 160 + (i % 6) * 320, (i // 6) * 540 + 195


def crop(img, i, x0, x1, y0, y1):
    s = img.width / 1920
    cx, cy = cell(i)
    return img.crop((int((cx + x0) * s), int((cy + y0) * s), int((cx + x1) * s), int((cy + y1) * s)))


def fit(im, w, h):
    r = min(w / im.width, h / im.height)
    return im.resize((max(1, round(im.width * r)), max(1, round(im.height * r))), Image.LANCZOS)


def ctext(d, x, y, w, s, font, fill):
    tw = d.textlength(s, font=font)
    d.text((x + (w - tw) / 2, y), s, font=font, fill=fill)


poses = {}
for n in range(1, 6):
    pose = Image.open(os.path.join(src, f"pose-v{n}.png")).convert("RGB")
    poses[n] = pose
    sh = Image.new("RGB", (1920, 1080), BG)
    d = ImageDraw.Draw(sh)
    d.rectangle((0, 0, 1920, 84), fill=INK)
    title = f"V{n} · {NAMES[n - 1]}"
    d.text((28, 6), title, font=fb(54), fill=(255, 255, 255))
    d.text((48 + d.textlength(title, font=fb(54)), 32), "herói do canal novo · 10 emoções, corpo inteiro e na sala · tudo desenhado por código, pronto para animar",
           font=ft(21), fill=(198, 194, 232))
    for i in range(10):
        col, row = i % 5, i // 5
        x0, y0 = 14 + col * 260, 98 + row * 388
        d.rounded_rectangle((x0, y0, x0 + 252, y0 + 376), radius=16, outline=LINE, width=2)
        im = fit(crop(pose, i, -148, 148, -196, 213), 248, 330)
        sh.paste(im, (x0 + (252 - im.width) // 2, y0 + 4))
        ctext(d, x0, y0 + 334, 252, EMOS[i], fb(30), INK)
    for j, (i, lab) in enumerate([(10, "corpo · frente"), (11, "corpo · 3/4")]):
        x0 = 1326 + j * 292
        d.rounded_rectangle((x0, 98, x0 + 284, 618), radius=16, outline=LINE, width=2)
        im = fit(crop(pose, i, -150, 150, -180, 325), 280, 470)
        sh.paste(im, (x0 + (284 - im.width) // 2, 104))
        ctext(d, x0, 574, 284, lab, fb(30), INK)
    cena = Image.open(os.path.join(src, f"cena-v{n}.jpg")).convert("RGB")
    sc = cena.resize((576, 324), Image.LANCZOS)
    sh.paste(sc, (1330, 640))
    d.rectangle((1330, 640, 1906, 964), outline=INK, width=3)
    ctext(d, 1330, 970, 576, "na sala, com o mundo 3D (sagacidade)", fb(28), INK)
    y = 884
    for k, line in enumerate(textwrap.wrap("Estilo: " + DESC[n - 1], 104)):
        d.text((18, y), line, font=ft(22), fill=INK)
        y += 30
    for line in textwrap.wrap(IDENT, 104):
        d.text((18, y + 8), line, font=ft(20), fill=MUTED)
        y += 28
    sh.save(os.path.join(out, f"v{n}.jpg"), quality=92)
    cena.save(os.path.join(out, f"cena-v{n}.jpg"), quality=92)

# comparação: 5 estilos lado a lado em neutro + 4 emoções-chave
KEY = [(0, "neutro"), (2, "vergonha"), (3, "sagacidade"), (4, "nervoso"), (5, "susto")]
cp = Image.new("RGB", (1920, 1080), BG)
d = ImageDraw.Draw(cp)
d.rectangle((0, 0, 1920, 70), fill=INK)
d.text((24, 2), "Os 5 estilos do herói, lado a lado", font=fb(48), fill=(255, 255, 255))
d.text((40 + d.textlength("Os 5 estilos do herói, lado a lado", font=fb(48)), 24), "mesmo boneco e mesma pose; muda só o desenho · escolha o que mais agrada", font=ft(22), fill=(198, 194, 232))
LW, CW, RH, TOP = 190, 346, 184, 158
for n in range(1, 6):
    x0 = LW + (n - 1) * CW
    ctext(d, x0, 72, CW, f"V{n}", fb(40), INK)
    ctext(d, x0, 116, CW, NAMES[n - 1], fb(28), MUTED)
for r, (i, lab) in enumerate(KEY):
    y0 = TOP + r * RH
    d.line((0, y0, 1920, y0), fill=LINE, width=2)
    d.text((16, y0 + RH / 2 - 24), lab, font=fb(36), fill=INK)
    for n in range(1, 6):
        x0 = LW + (n - 1) * CW
        im = fit(crop(poses[n], i, -145, 145, -150, 102), CW - 6, RH - 4)
        cp.paste(im, (x0 + (CW - im.width) // 2, y0 + 2))
for n in range(1, 5):
    x = LW + n * CW
    d.line((x, 70, x, 1080), fill=LINE, width=2)
cp.save(os.path.join(out, "comparacao.jpg"), quality=92)
cp.resize((540, round(1080 * 540 / 1920)), Image.LANCZOS).save(os.path.join(out, "comparacao-celular-540.jpg"), quality=92)
print("ok", out)
