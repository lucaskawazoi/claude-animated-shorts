"""Foto (800×800) e faixa (2560×1440, área segura 1546×423 no meio) do canal The Fourth Watch, a custo zero (imagens já pagas).
Uso: python3 perfil.py <pasta-ep1> <saida-pasta>"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps
E, S = Path(sys.argv[1]), Path(sys.argv[2]); S.mkdir(parents=True, exist_ok=True)
F = lambda n, peso, t: (lambda f: (f.set_variation_by_axes([peso]), f)[1])(ImageFont.truetype(str(E / 'fontes' / n), t))
# foto: o retrato de Tesla de 1890 (domínio público), sépia, rosto no centro
t = ImageOps.colorize(ImageOps.autocontrast(ImageOps.grayscale(Image.open(E / 'arquivo/tesla1890-0.jpg')), 1), (24, 18, 12), (238, 226, 202))
t = ImageOps.fit(t, (800, 800), Image.LANCZOS, centering=(0.5, 0.32)); t.save(S / 'foto.png')
# faixa: a cidade à noite em sépia, escurecida, título espaçado e fio laranja dentro da área segura
b = ImageOps.fit(Image.open(E / 'ia/ceu_noite.png').convert('RGB'), (2560, 1440), Image.LANCZOS)
b = Image.blend(b, Image.new('RGB', b.size, (10, 8, 6)), 0.45); d = ImageDraw.Draw(b)
def espacado(y, txt, f, cor, passo):
    larg = sum(d.textlength(c, font=f) + passo for c in txt) - passo; x = 1280 - larg / 2
    for c in txt: d.text((x, y), c, font=f, fill=cor); x += d.textlength(c, font=f) + passo
    return larg
larg = espacado(600, 'THE FOURTH WATCH', F('Montserrat.ttf', 600, 104), (240, 232, 218), 22)
d.rectangle((1280 - 160, 742, 1280 + 160, 747), fill=(214, 112, 46))
d.text((1280, 800), 'Tesla, Scripture and the hour before dawn', font=F('PlayfairDisplay.ttf', 400, 54), fill=(226, 216, 198), anchor='mt')
b.save(S / 'faixa.png'); b.resize((1280, 720)).save(S / 'faixa-previa.jpg', quality=88)
print('ok', S)
