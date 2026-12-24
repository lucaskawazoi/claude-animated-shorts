// O PINTOR · distraído, já pintou a parede do vizinho duas vezes. Itamar Assumpção (o rosto fino, comprido), Chico Science (o olho aceso), Zé Celso (o riso solto).
// Nenhum é ele. O que ficou é um pincel: comprido, cabeça nas nuvens, barba de três dias porque esqueceu, e uma gota amarela na bochecha que ele ainda não viu.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import type { FaceDef, NaEsfera, Proprio } from "../../../v4/rosto";
import { cl, rnd, sm } from "../../../v4/num";
import { G, ell } from "../../../paint";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";

const forma = cabeca({ l: 0.945, cima: 1.01, baixo: 1.13, z: 0.98, fino: 0.1, de: 0.1, quina: 0.18, maca: [0.014, -0.1], cova: [0.014, -0.5], queixo: [0.018, -1.0, 0.34], abre: 0.065 });
export const ROSTO: Rosto = {
  olho: { th: 0.32, y: 0.002, w: 0.092, h: 0.108, ci: -0.004, co: 0.004, pico: -0.05, cheio: 0.96, fundo: 1.0, fcheio: 0.98, irx: 0.082, iry: 0.116, ix: 0, cor: "#2fa59a", lc: 0.026, lb: 0.004, vinco: [0.014, 0.0075], feliz: [1.0, 0.2], e: { h: 0.112 } },
  sobr: { l: 0.15, g: [0.024, 0.032, 0.012], arco: 0.034, pico: 0.42, y: -0.148, x: 0.006, cai: 0.2, cor: "#5a3018", tipo: "fios", mov: 0.6, d: { y: -0.156, cai: 0.12 } },
  boca: { w: 0.96, lw: 0.026, afina: 0.5, x: -0.03, y: 0.03, canto: [0.024, 0], labio: [0.042, 0.032, 0.008], dente: { h: 0.9, vao: 0.012, falha: 0.02 } },
  linhas: [{ par: true, w: 0.0075, p: [[0.62, 0.02], [0.68, 0.014], [0.74, 0.0]], q: (f) => 0.2 + 0.7 * f.boch }, { par: true, w: 0.0075, p: [[0.36, 0.17], [0.46, 0.22], [0.47, 0.3]], q: (f) => f.boch }],
  rubor: [0.7, 0.17, 0.09, 0.055, 0.24],
  jeito: (c, w) => { const dente = sm(0.6, 0.9, c.te) * sm(0.1, 0.3, c.mo), ra = w.ra * (1 - cl(c.mc * 1.5)), raB = ra * (1 - dente), suB = w.su * (1 - dente), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: está vendo outra coisa, lá em cima
    c.gx -= 0.5 * calma; c.gy += 0.55 * calma; c.mc += 0.34 * calma; c.ms += 0.35 * calma; c.mw *= 1 - 0.12 * calma; c.b0 += 0.3 * calma; c.b1 += 0.12 * calma; c.o0 *= 1 - 0.05 * calma; c.o1 *= 1 - 0.05 * calma;
    // sorriso: solto, torto, com o rosto inteiro
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.42 * abre); c.te = Math.max(c.te, 0.45 * w.ri); vai(c, "mw", 0.82, abre); vai(c, "ms", 0.55, w.ri); vai(c, "lb", 0.35, w.ri * sm(0.1, 0.4, c.o0)); c.b0 += 0.45 * w.ri; c.b1 += 0.2 * w.ri;
    // susto: era a parede errada
    vai(c, "shk", 0.35, w.su); vai(c, "o0", 1.34, w.su); vai(c, "o1", 1.34, w.su); vai(c, "mo", 0.36, suB); vai(c, "mr", 0.9, suB); vai(c, "mw", 0.5, suB); vai(c, "ms", 0.2, suB);
    // raiva: dura pouco e sai pelo bico
    vai(c, "mc", -0.75, raB); vai(c, "mw", 0.42, raB); vai(c, "ms", -0.25, raB); vai(c, "o0", 0.76, ra); vai(c, "o1", 0.76, ra); vai(c, "a0", -1.2, ra); vai(c, "a1", -1.2, ra); vai(c, "b0", -0.3, ra); vai(c, "b1", -0.3, ra);
    // mentira («foi essa cor que pediram»): sorri com o dente fechado e olha para a parede
    vai(c, "gx", 1, w.me); vai(c, "gy", 0.1, w.me); c.mostra = 0.9 * w.me; vai(c, "mc", 0.5, w.me); vai(c, "mw", 0.66, w.me); vai(c, "o0", 1.1, w.me); vai(c, "o1", 1.1, w.me); vai(c, "b0", 0.9, w.me); vai(c, "b1", 0.6, w.me); vai(c, "a0", 0.5, w.me); vai(c, "a1", 0.6, w.me);
    // vergonha: olha para o pé, que também está pintado
    vai(c, "gx", 0.2, w.ve); vai(c, "gy", -1, w.ve); vai(c, "o0", 0.72, w.ve); vai(c, "o1", 0.72, w.ve); vai(c, "mv", 0.3, w.ve); vai(c, "ms", 0.5, w.ve); vai(c, "mc", 0.2, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); },
};
const P0 = proprio(ROSTO);
/** barba de três dias: pontinhos do queixo à costeleta; ralos em cima do lábio. [ângulo, altura, tamanho] */
const BARBA: [number, number, number][] = Array.from({ length: 420 }, (_, i): [number, number, number] => [(rnd(i * 3 + 1) * 2 - 1) * 1.25, 0.13 + 0.34 * rnd(i * 7 + 2), 0.6 + 0.6 * rnd(i * 11)]).filter(([a, y], i) => { const x = Math.abs(a), linha = 0.33 - 0.16 * sm(0.5, 1.15, x), boca = ((a + 0.05) / 0.4) ** 2 + ((y - 0.29) / 0.07) ** 2; return boca > 1 && (y > linha || (x < 0.36 && y > 0.2 && y < 0.25 && i % 3 === 0)); });
/** o respingo: gota de esmalte amarelo, com brilho, e duas filhas */
const TINTA: [number, number, number, number][] = [[0.64, 0.196, 0.056, 0.04], [0.46, 0.168, 0.015, 0.014], [0.8, 0.132, 0.02, 0.017]];
const porFazer = (g: G, f: Cara, S: NaEsfera, ox: number) => { g.save(); g.fillStyle = "rgba(94,62,72,0.55)"; for (const [a, y, k] of BARBA) { const q = S(a, y); g.beginPath(); g.ellipse(q.x + ox, y - 0.012 * f.boch, 0.0042 * k * Math.max(0.5, q.c), 0.0062 * k * (1 - 0.35 * sm(0.36, 0.46, y)), 0, 0, 7); g.fill(); } g.restore(); };
const olhos: Proprio["olhos"] = (g, d, f0, t, S) => { const f = f0 as Cara, ox = f.gx * 0.02; porFazer(g, f, S, ox); P0.olhos(g, d, f0, t, S); respingo(g, d, f, S, ox); };
const respingo = (g: G, d: FaceDef, f: Cara, S: NaEsfera, ox: number) => { g.save(); g.lineJoin = "round"; for (const [a, y0, w, h] of TINTA) { const y = y0 - 0.018 * f.boch, q = S(a, y); g.save(); g.translate(q.x + ox, y); g.scale(Math.max(0.45, q.c), 1); g.beginPath(); if (w > 0.03) { for (let i = 0; i <= 40; i++) { const b = (i / 40) * Math.PI * 2, r = 1 + 0.07 * Math.sin(b * 4 + 0.6) + 0.09 * Math.sin(b * 3 + 1), pinga = Math.max(0, Math.cos(b - 1.9)) ** 26 * 1.05 + Math.max(0, Math.cos(b - 1.05)) ** 40 * 0.45; const X = Math.cos(b) * w * r, Y = Math.sin(b) * h * (r + pinga); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.closePath(); } else ell(g, 0, 0, w, h); g.fillStyle = "#ffc42e"; g.fill(); g.lineWidth = 0.0115; g.strokeStyle = d.ink; g.stroke(); g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); ell(g, -w * 0.32, -h * 0.34, w * 0.26, h * 0.18); g.fill(); g.restore(); } g.restore(); };
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} n={{ y: -0.108, p: [0.08, 0.3, 0.12], osso: [[0.15, 0.01, 0], [0.1, 0.018, 0.026], [0.045, 0.023, 0.058], [-0.004, 0.032, 0.094], [-0.034, 0.041, 0.116], [-0.056, 0.036, 0.1], [-0.066, 0.02, 0.05], [-0.056, 0.012, 0]], aresta: 0.82, asa: [0.04, 0.038, -0.032], ol: [0.42, 0.9], risco: [0.034, 0.006], torto: 0.004 }} />
  <Orelhas lod={lod} o={{ x: 0.48, y: -0.06, s: [0.085, 0.22, 0.16], abano: 0.62 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, gap: false, blush: 0, proprio: { ...P0, olhos, marcas: (g, d, f, t, S) => { P0.marcas!(g, d, f, t, S); porFazer(g, f as Cara, S, 0); respingo(g, d, f as Cara, S, 0); } } } });
