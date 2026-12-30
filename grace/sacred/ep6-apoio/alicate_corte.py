"""Recorta o alicate do fundo verde → ia/alicate-corte.png + ponta. uv run --with pillow --with numpy python alicate_corte.py"""
import json, numpy as np
from PIL import Image
im = np.asarray(Image.open('ia/alicate.png').convert('RGB')).astype(float); r, g, b = im[..., 0], im[..., 1], im[..., 2]
ex = g - np.maximum(r, b); a = np.clip(1 - (ex - 18) / 70, 0, 1); a[ex < 18] = 1
cz = 0.45 * r + 0.55 * b; cz = np.where(a > 0.05, np.minimum(cz, 255), 0)     # a foto é em preto e branco: o cinza sem o verde
ys, xs = np.nonzero(a > 0.6); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); print('caixa', x0, x1, y0, y1)
o = np.dstack([cz, cz, cz, a * 255]).astype('uint8')[y0:y1 + 1, x0:x1 + 1]; e = 0.62; I = Image.fromarray(o, 'RGBA'); I = I.resize((int(I.width * e), int(I.height * e)), Image.LANCZOS); I.save('ia/alicate-corte.png')
al = np.asarray(I)[..., 3] > 150; col = np.nonzero(al.any(0))[0][0]; lin = np.nonzero(al[:, col:col + 24].any(1))[0]; p = (int(col + 74), int(lin.mean())); json.dump(p, open('ia/alicate-ponta.json', 'w')); print(I.size, 'ponta', p)
f = Image.new('RGB', I.size, (170, 150, 110)); f.paste(I, (0, 0), I); f.save('pesquisa/alicate.jpg')
