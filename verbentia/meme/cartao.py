# Cartão de «post» do meme (molde dos Shorts de humor da ADVBOX): avatar, nome, @ e o texto, sobre fundo preto 1080x1920.
import sys
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1920
def F(peso, t):
    f = ImageFont.truetype('Montserrat.ttf', t); f.set_variation_by_axes([peso]); return f
linhas = sys.argv[1].split('|'); out = sys.argv[2]
im = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(im)
av = Image.open('avatar.png').convert('RGBA').resize((110, 110)); m = Image.new('L', (110, 110), 0); ImageDraw.Draw(m).ellipse((0, 0, 109, 109), fill=255)
im.paste(av, (60, 150), m)
d.text((190, 160), 'Verbentia', font=F(700, 42), fill=(255, 255, 255)); d.text((190, 212), '@verbentia', font=F(400, 34), fill=(140, 146, 154))
y = 300
for l in linhas:
    # quebra cada linha em até ~30 caracteres por largura
    pal, cur = l.split(), ''
    for w in pal:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=F(500, 52)) > W - 120: d.text((60, y), cur, font=F(500, 52), fill=(255, 255, 255)); y += 68; cur = w
        else: cur = t
    d.text((60, y), cur, font=F(500, 52), fill=(255, 255, 255)); y += 68 + 18
im.save(out); print('ok', out, 'texto termina em y =', y)
