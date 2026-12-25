#!/usr/bin/env -S uv run --quiet --script
# /// script
# dependencies = ["pillow"]
# ///
"""rotulos.py <foto.jpg> <saida.jpg>: põe «2 cm» e «30 m» com seta, no traço das capas que mais clicaram (Anton, branco e amarelo, contorno preto grosso)."""
import math, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
E = 2; W, H = 1920 * E, 1080 * E
F = "/home/lucaskawazoi/development/cutfile/assets/fonts/Anton-Regular.ttf"; PRETO = (12, 10, 24, 255); BRANCO = (255, 255, 255, 255); AMARELO = (255, 206, 28, 255)
im = Image.open(sys.argv[1]).convert("RGBA").resize((W, H), Image.LANCZOS)
def seta(p0, p1, p2, larg, cab):
    """seta curva de Bézier, em polígono: corpo e ponta"""
    P = [((1-u)**2*p0[0]+2*u*(1-u)*p1[0]+u*u*p2[0], (1-u)**2*p0[1]+2*u*(1-u)*p1[1]+u*u*p2[1]) for u in [i/40 for i in range(41)]]
    a = math.atan2(p2[1]-p1[1], p2[0]-p1[0]); fim = max(i for i, q in enumerate(P) if math.dist(q, p2) >= cab*0.85); P = P[:fim+1]; L, R = [], []
    for i, q in enumerate(P):
        q0, q1 = P[max(0, i-1)], P[min(len(P)-1, i+1)]; t = math.atan2(q1[1]-q0[1], q1[0]-q0[0]); w = larg*(0.35+0.15*i/len(P))
        L.append((q[0]-math.sin(t)*w, q[1]+math.cos(t)*w)); R.append((q[0]+math.sin(t)*w, q[1]-math.cos(t)*w))
    B = (p2[0]-math.cos(a)*cab, p2[1]-math.sin(a)*cab); w = cab*0.72
    return L + [(B[0]-math.sin(a)*w, B[1]+math.cos(a)*w), p2, (B[0]+math.sin(a)*w, B[1]-math.cos(a)*w)] + R[::-1]
def poe(num, un, cor, x, y, tam, rot, flecha):
    """(x, y) = canto de cima à esquerda, em px de 1920"""
    global im
    f1, f2 = ImageFont.truetype(F, int(tam*E)), ImageFont.truetype(F, int(tam*0.72*E)); c = Image.new("RGBA", (int(tam*4.2*E), int(tam*2.2*E)), (0,)*4); d = ImageDraw.Draw(c); x0, y0 = int(tam*0.5*E), int(tam*0.35*E); base = y0+f1.getmetrics()[0]
    n = d.textlength(num, font=f1)+tam*0.1*E
    for k, dx, dy, cc in ((int(tam*0.115*E), tam*0.02*E, tam*0.045*E, PRETO), (int(tam*0.085*E), 0, 0, PRETO), (0, 0, 0, cor)):
        for s, f, xx in ((num, f1, x0), (un, f2, x0+n)): d.text((xx+dx, base+dy), s, font=f, fill=cc, stroke_width=k, stroke_fill=cc, anchor="ls")
    if rot: c = c.rotate(rot, resample=Image.BICUBIC, center=(x0, base))
    im.alpha_composite(c, (int(x*E)-x0, int(y*E)-y0)) if int(x*E)-x0 >= 0 and int(y*E)-y0 >= 0 else im.paste(c, (int(x*E)-x0, int(y*E)-y0), c)
    pol = seta(*[(a*E, b*E) for a, b in flecha[:3]], flecha[3]*E, flecha[4]*E); d = ImageDraw.Draw(im); d.line(pol+pol[:2], fill=PRETO, width=int(26*E), joint="curve")
    for q in pol: d.ellipse([q[0]-13*E, q[1]-13*E, q[0]+13*E, q[1]+13*E], fill=PRETO)
    d.polygon(pol, fill=cor)
QUAL = sys.argv[3] if len(sys.argv) > 3 else "susto"
DOIS = (("2", "cm", BRANCO, 640, 0, 225, 0, ((716, 332), (652, 352), (574, 318), 42, 58)), ("30", "m", AMARELO, 650, 372, 225, 0, ((872, 706), (955, 752), (1064, 712), 44, 62)))
S2 = (("2", "cm", BRANCO, 700, 0, 225, 0, ((742, 330), (672, 330), (596, 262), 42, 58)), DOIS[1])
POS = {"susto": S2, "piscada": DOIS}
for r in POS[QUAL]: poe(*r)
im.convert("RGB").resize((1920, 1080), Image.LANCZOS).save(sys.argv[2], quality=92, subsampling=0)
