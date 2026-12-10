# Prancha de quadros parados do quadro em pé, com as linhas da faixa segura do Shorts: 10% e 80% (o que se lê fica entre
# elas, em ciano) e a faixa da legenda 66–76% (magenta).
# Mundo em Peças: cópia de src/quempaga/prancha.py do ramo camadas/quempaga (commit em ORIGEM-quempaga.txt), sem mudança.
# uso: uv run -q --with pillow python -I src/mep/prancha.py <saida.jpg> <pasta>/<prefixo> <colunas> <quadro> <quadro> ...
#      (quadros já renderizados em <pasta>/<prefixo><quadro>.jpg por scripts/render.mjs still)
import sys
from PIL import Image, ImageDraw
out, pref, cols, frames = sys.argv[1], sys.argv[2], int(sys.argv[3]), [int(x) for x in sys.argv[4:]]
w, h = 360, 640
rows = (len(frames) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (w + 6), rows * (h + 6)), (20, 20, 20))
for k, f in enumerate(frames):
    im = Image.open(f"{pref}{f}.jpg").convert("RGB").resize((w, h)); d = ImageDraw.Draw(im)
    for y, c in ((0.10, (0, 255, 255)), (0.80, (0, 255, 255)), (0.66, (255, 0, 255)), (0.76, (255, 0, 255))):
        d.line([(0, y * h), (w, y * h)], fill=c, width=1)
    d.rectangle([0, 0, 86, 18], fill=(0, 0, 0)); d.text((4, 3), f"{f / 30:.2f}s #{f}", fill=(255, 255, 0))
    sheet.paste(im, ((k % cols) * (w + 6), (k // cols) * (h + 6)))
sheet.save(out, quality=88)
print(out, sheet.size)
