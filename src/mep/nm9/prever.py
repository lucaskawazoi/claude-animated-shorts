# Pré-visão da geometria (ver prever.ts): compõe as imagens nas posições do motor, em 1/4 de escala; camadas HTML viram
# caixas com contorno (balão, carimbo, romaneio, janela). Linhas: 10%/80% (ciano), faixa da legenda (magenta), botões.
import json, sys
from PIL import Image, ImageDraw, ImageFilter
dados, saida = json.load(open(sys.argv[1])), sys.argv[2]
PUB = "public/mep/"
K = 0.25
cache = {}
def img(src):
    if src not in cache:
        cache[src] = Image.open(PUB + src).convert("RGBA")
    return cache[src]
quadros = []
for q in dados:
    W, H = int(q["W"] * K), int(q["H"] * K)
    tela = Image.new("RGBA", (W, H), (27, 18, 13, 255))
    caixas = []
    for L in q["L"]:
        h, w = L["h"] * K, L["w"] * K
        cx, cy = L["sx"] * K, L["sy"] * K
        top = cy - h if L["base"] else cy - h / 2
        left = cx - w / 2
        if L["src"]:
            if w > 6000 or h > 6000:
                continue
            im = img(L["src"])
            # recorta antes de ampliar (camadas enormes)
            x0, y0, x1, y1 = max(0, left), max(0, top), min(W, left + w), min(H, top + h)
            if x1 <= x0 or y1 <= y0:
                continue
            fx, fy = im.width / w, im.height / h
            box = ((x0 - left) * fx, (y0 - top) * fy, (x1 - left) * fx, (y1 - top) * fy)
            if L["flip"]:
                im = im.transpose(Image.FLIP_LEFT_RIGHT)
            pedaco = im.crop(tuple(int(round(v)) for v in box)).resize((max(1, int(x1 - x0)), max(1, int(y1 - y0))))
            if L["blur"] > 0.4:
                pedaco = pedaco.filter(ImageFilter.GaussianBlur(L["blur"] * K))
            tela.alpha_composite(pedaco, (int(x0), int(y0)))
        else:
            caixas.append((left, top, left + w, top + h, cx, cy))
    d = ImageDraw.Draw(tela)
    for (a, b, c, e, cx, cy) in caixas:
        d.rectangle([a, b, c, e], outline=(255, 0, 255), width=2)
        d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=(255, 0, 255))
    for y, c in ((0.10, (0, 255, 255)), (0.80, (0, 255, 255)), (0.66, (255, 0, 0)), (0.76, (255, 0, 0)), (1560 / 1920, (255, 120, 0))):
        d.line([(0, y * H), (W, y * H)], fill=c, width=1)
    d.rectangle([920 * K, 880 * K, W, 1700 * K], outline=(255, 120, 0), width=1)
    d.rectangle([0, 0, 120, 16], fill=(0, 0, 0)); d.text((3, 2), f"{q['t']:.2f}s z{q['cam'][3]:.2f}", fill=(255, 255, 0))
    quadros.append(tela.convert("RGB"))
cols = min(6, len(quadros))
rows = (len(quadros) + cols - 1) // cols
W, H = quadros[0].size
sheet = Image.new("RGB", (cols * (W + 4), rows * (H + 4)), (10, 10, 10))
for k, im in enumerate(quadros):
    sheet.paste(im, ((k % cols) * (W + 4), (k // cols) * (H + 4)))
sheet.save(saida, quality=85)
print(saida, sheet.size)
