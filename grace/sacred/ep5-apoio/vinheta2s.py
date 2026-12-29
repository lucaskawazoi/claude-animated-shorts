"""Vinheta de abertura do The Fourth Watch (pedido do Lucas, Ilha TFW2 19/12 15h44): ≈4 s depois da fala do Nathan e antes da
narração, para vender a marca como as aberturas de emissora e quebrar a diferença de timbre entre o clipe e a narração.
Relógio da quarta vigília (o ponteiro corre até o III), letreiro dourado revelado por um facho de luz no golpe do som, linha e
subtítulo, aproximação lenta, sai no preto. Mesma vinheta em todos os episódios (é a marca); o som fica em som.mp3 ao lado.
Uso: python3 vinheta.py <pasta-com-fontes/> <som.mp3> <saida.mp4>   → também <saida>.wav (o som a −15 LUFS, 4,0 s)"""
import math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

base, som, out = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
W, H, FPS, DUR = 1920, 1080, 30, 2.0
N = int(DUR * FPS)
GOLPE = 0.33          # o golpe do som (medido no envelope do som-a: −17 dB → −10 dB entre 0,3 e 0,4 s)
OURO, OURO_CLARO = (196, 160, 92), (246, 224, 170)
def fonte(nome, peso, t):
    f = ImageFont.truetype(str(base / f'fontes/{nome}.ttf'), t); f.set_variation_by_axes([peso]); return f
ease = lambda u: 1 - (1 - max(0.0, min(1.0, u))) ** 3

# fundo: quase preto, quente, com vinheta e 4 quadros de grão que se alternam
fundo = Image.new('RGB', (W, H), (13, 11, 10))
v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse((-W * 0.25, -H * 0.35, W * 1.25, H * 1.35), fill=255)
fundo = Image.composite(fundo, Image.new('RGB', (W, H), (2, 2, 2)), v.filter(ImageFilter.GaussianBlur(260)))
graos = [Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB') for _ in range(4)]

# letreiro e subtítulo, desenhados uma vez (o facho revela por máscara)
TIT, SUB = 'THE FOURTH WATCH', 'SCRIPTURE  ·  SCIENCE  ·  THE HOURS OF THE NIGHT'
ft, fs = fonte('PlayfairDisplay', 600, 112), fonte('Montserrat', 500, 28)
def espacado(txt, f, passo):
    d = ImageDraw.Draw(Image.new('L', (1, 1)))
    larg = sum(d.textlength(c, font=f) + passo for c in txt) - passo
    l, t, r, b = f.getbbox(txt)
    im = Image.new('L', (int(larg) + 8, b + 12), 0); dd = ImageDraw.Draw(im); x = 4
    for c in txt: dd.text((x, 0), c, font=f, fill=255); x += d.textlength(c, font=f) + passo
    return im
m_tit, m_sub = espacado(TIT, ft, 14), espacado(SUB, fs, 7)
grad = Image.linear_gradient('L').resize(m_tit.size)                       # ouro: claro em cima, escuro embaixo
tinta = Image.merge('RGB', [grad.point(lambda g, a=a, b=b: int(b + (a - b) * (1 - g / 255) ** 1.4)) for a, b in zip(OURO_CLARO, OURO)])
CX, CY = W // 2, H // 2 - 10
tx, ty = CX - m_tit.width // 2, CY - m_tit.height // 2 - 20
sx, sy = CX - m_sub.width // 2, ty + m_tit.height + 58

def relogio(alfa, ang_min):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); R = 360
    cor = OURO + (int(alfa * 70),)
    d.ellipse((CX - R, CY - R, CX + R, CY + R), outline=cor, width=3)
    d.ellipse((CX - R + 22, CY - R + 22, CX + R - 22, CY + R - 22), outline=OURO + (int(alfa * 35),), width=1)
    for i in range(60):
        a = math.radians(i * 6); r0 = R - (30 if i % 5 == 0 else 14)
        d.line((CX + r0 * math.sin(a), CY - r0 * math.cos(a), CX + (R - 6) * math.sin(a), CY - (R - 6) * math.cos(a)), fill=cor, width=3 if i % 5 == 0 else 1)
    fr = fonte('PlayfairDisplay', 500, 46)
    for i, rom in ((0, 'XII'), (3, 'III'), (6, 'VI'), (9, 'IX')):
        a = math.radians(i * 30); r0 = R - 70
        d.text((CX + r0 * math.sin(a), CY - r0 * math.cos(a)), rom, font=fr, fill=OURO + (int(alfa * 80),), anchor='mm')
    for ang, comp, larg in ((90, 200, 6), (ang_min, 300, 3)):   # ponteiro das horas no III (a quarta vigília começa às 3)
        a = math.radians(ang); d.line((CX, CY, CX + comp * math.sin(a), CY - comp * math.cos(a)), fill=OURO + (int(alfa * 95),), width=larg)
    d.ellipse((CX - 9, CY - 9, CX + 9, CY + 9), fill=OURO + (int(alfa * 110),))
    return lay

def quadro(n):
    t = n / FPS
    q = fundo.copy()
    alfa = ease(t / 0.35) * (1 - ease((t - 1.60) / 0.4))
    q.paste(relogio(alfa, 360 * ease((t + 0.6) / 2.6)), (0, 0), relogio(alfa, 360 * ease((t + 0.6) / 2.6)))
    # sombra escura atrás do letreiro: o relógio fica por trás, os ponteiros não cortam as letras
    som_a = ease((t - GOLPE) / 0.4) * (1 - ease((t - 1.60) / 0.4))
    if som_a > 0:
        g = Image.new('L', (W, H), 0); ImageDraw.Draw(g).rounded_rectangle((tx - 60, ty - 30, tx + m_tit.width + 60, sy + m_sub.height + 30), 60, fill=int(215 * som_a))
        q = Image.composite(Image.new('RGB', (W, H), (10, 9, 8)), q, g.filter(ImageFilter.GaussianBlur(38)))
    # letreiro: o facho atravessa da esquerda para a direita a partir do golpe
    k = ease((t - GOLPE + 0.05) / 0.55); xf = -300 + k * (m_tit.width + 600)
    rev = Image.linear_gradient('L').rotate(90).resize((m_tit.width, m_tit.height)).point(lambda g: 255 - g)   # 255 à esquerda
    mask = Image.new('L', m_tit.size, 0)
    if k > 0:
        borda = Image.new('L', m_tit.size, 0); ImageDraw.Draw(borda).rectangle((0, 0, max(0, int(xf)), m_tit.height), fill=255)
        mask = ImageChops.multiply(m_tit, borda.filter(ImageFilter.GaussianBlur(40)))
    fim = 1 - ease((t - 1.60) / 0.4)
    q.paste(tinta, (tx, ty), mask.point(lambda a: int(a * fim)))
    # brilho do facho só sobre as letras, e um clarão breve no golpe
    if 0 < k < 1:
        faixa = Image.new('L', m_tit.size, 0); ImageDraw.Draw(faixa).rectangle((int(xf) - 70, 0, int(xf) + 70, m_tit.height), fill=255)
        luz = ImageChops.multiply(m_tit, faixa.filter(ImageFilter.GaussianBlur(45))).filter(ImageFilter.GaussianBlur(6))
        q.paste(Image.new('RGB', m_tit.size, (255, 246, 220)), (tx, ty), luz)
    clarao = max(0.0, 1 - abs(t - GOLPE - 0.12) / 0.22)
    if clarao > 0:
        g = Image.new('L', (W, H), 0); ImageDraw.Draw(g).ellipse((CX - 520, CY - 140, CX + 520, CY + 140), fill=int(120 * clarao))
        q = Image.composite(Image.new('RGB', (W, H), (255, 236, 196)), q, g.filter(ImageFilter.GaussianBlur(90)))
    # linha que abre do centro e subtítulo
    d = ImageDraw.Draw(q); lw = int(ease((t - 0.50) / 0.5) * 520 * fim)
    if lw > 0: d.line((CX - lw, sy - 26, CX + lw, sy - 26), fill=tuple(int(c * 0.85) for c in OURO), width=2)
    a_sub = ease((t - 0.65) / 0.45) * fim
    if a_sub > 0: q.paste(Image.new('RGB', m_sub.size, (214, 200, 172)), (sx, sy), m_sub.point(lambda a: int(a * a_sub)))
    # grão, aproximação lenta (1,00 → 1,045) e saída no preto
    q = Image.blend(q, ImageChops.multiply(q, graos[n % 4].point(lambda g: 200 + g // 5)), 0.6)
    z = 1 + 0.045 * t / DUR; w, h = W / z, H / z
    return q.crop((int((W - w) / 2), int((H - h) / 2), int((W + w) / 2), int((H + h) / 2))).resize((W, H), Image.BICUBIC)

import os
if os.environ.get('PREVIA'):   # folha com 6 quadros parados (0,2 · 0,45 · 0,7 · 1,4 · 2,6 · 3,8 s), sem vídeo
    qs = [quadro(int(s * FPS)).resize((640, 360)) for s in (0.2, 0.45, 0.7, 1.4, 2.6, 3.8)]
    F = Image.new('RGB', (1920, 720)); [F.paste(x, (640 * (i % 3), 360 * (i // 3))) for i, x in enumerate(qs)]
    F.save(out.with_suffix('.previa.jpg'), quality=88); print('previa', out.with_suffix('.previa.jpg')); sys.exit(0)
wav = out.with_suffix('.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', som, '-af', f'atrim=0:{DUR},afade=t=out:st={DUR - 0.45}:d=0.45,loudnorm=I=-15:TP=-1.5:LRA=11,volume=3dB,alimiter=limit=0.89:level=false',
                '-ar', '44100', '-ac', '1', '-t', str(DUR), str(wav)], check=True)
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', str(wav),
                      '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', str(out)],
                     stdin=subprocess.PIPE)
for n in range(N): e.stdin.write(quadro(n).tobytes())
e.stdin.close(); e.wait()
print('ok', out, N, 'quadros')
