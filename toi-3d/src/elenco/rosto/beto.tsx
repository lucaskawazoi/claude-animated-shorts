// O BETO · reclama de tudo e vai assim mesmo. Selton Mello (o olho que cai por fora), Adoniran Barbosa (o queixo comprido e a tristeza que faz rir), Zeca Pagodinho (o beiço de quem duvida).
// Nenhum é ele. A cabeça é uma banana e o beiço de baixo chega antes: ele já sabia que ia dar errado, e veio.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { gau } from "../panos";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "./traco";

const base = cabeca({ l: 0.968, cima: 1.0, baixo: 1.09, z: 0.985, fino: 0.05, de: 0.1, quina: 0.26, queixo: [0.03, -0.98, 0.55], abre: 0.055 });
/** banana; o beiço de baixo é uma prateleira */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); o[0] += 0.05 * cl(-y) ** 1.6; if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += 0.018 * gau(az - 0.06, 0.3) * gau(el + 0.68, 0.1) * (1 - 0.7 * cl(p.mo * 2)); } };
export const ROSTO: Rosto = {
  olho: { th: 0.34, y: 0.018, w: 0.086, h: 0.086, ci: -0.012, co: 0.018, pico: -0.1, cheio: 1.0, fundo: 1.02, fcheio: 0.95, irx: 0.075, iry: 0.098, ix: 0, iy: 0.002, cor: "#2c57ad", lc: 0.031, lb: 0, rabo: [0.012, 0.01], capuz: 0.16, saco: [0.022, 0.0075, 0.3], feliz: [1.0, 0.36], d: { h: 0.09 } },
  sobr: { l: 0.16, g: [0.042, 0.04, 0.018], arco: 0.016, pico: 0.42, y: -0.094, x: 0.005, cai: 0.3, cor: "#5a2038", tipo: "lisa", mov: 0.4, d: { y: -0.112, cai: 0.2 } },
  boca: { w: 0.9, lw: 0.028, afina: 0.45, x: 0.05, y: 0.004, canto: [0.02, 0], dente: { h: 0.9 } },
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr); c.beico = Math.max(0, 1 - w.ri - w.su - w.me - w.ra); c.o0 *= 1 - 0.24 * calma; c.o1 *= 1 - 0.15 * calma;
    // parado: já está duvidando
    c.mc -= 0.5 * calma; c.ms += 0.2 * calma; c.mw *= 1 + 0.08 * calma; c.b1 += 0.18 * calma; c.gx += 0.3 * calma; c.gy += 0.12 * calma;
    // sorriso: escapou, e ele não gostou
    vai(c, "ms", 0.8, w.ri * (1 - w.gar)); c.mw *= 1 + 0.12 * w.ri; vai(c, "a0", -0.85, w.ri * (1 - 0.8 * w.gar)); vai(c, "a1", -0.7, w.ri * (1 - 0.8 * w.gar)); vai(c, "b0", -0.3, w.ri * (1 - w.gar)); vai(c, "b1", -0.1, w.ri * (1 - w.gar)); vai(c, "lb", 0.28, w.ri * (c.o0 > 0.2 ? 1 : 0)); vai(c, "gx", -0.45, w.ri * (1 - w.gar) * 0.8);
    // susto: eu sabia
    c.shk *= 0.4; vai(c, "mo", 0.42, w.su); vai(c, "mr", 0.35, w.su); vai(c, "mc", -0.7, w.su); vai(c, "mw", 0.6, w.su); vai(c, "a0", 0.5, w.su); vai(c, "a1", 0.5, w.su);
    // raiva: resmunga
    vai(c, "a0", -1.75, w.ra); vai(c, "a1", -1.6, w.ra); vai(c, "b0", -0.35, w.ra); vai(c, "b1", -0.25, w.ra); vai(c, "mv", 0.85, w.ra); vai(c, "mc", -0.8, w.ra); vai(c, "mw", 0.72, w.ra); vai(c, "la", 0.85, w.ra);
    // mentira: tô ótimo
    vai(c, "mc", 0.32, w.me); vai(c, "mw", 0.98, w.me); vai(c, "ms", 0, w.me); vai(c, "o0", 1.08, w.me); vai(c, "o1", 1.08, w.me); vai(c, "gx", -0.6, w.me); vai(c, "b0", 0.2, w.me); vai(c, "b1", 0.35, w.me);
    // vergonha: o beiço sobe e tapa a boca
    vai(c, "mv", 0, w.ve); vai(c, "mc", -0.9, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "gx", -0.6, w.ve); vai(c, "gy", -0.7, w.ve); vai(c, "o0", 0.8, w.ve); vai(c, "o1", 0.8, w.ve); c.beico += w.ve; },
};
const P0 = proprio(ROSTO);
/** o beiço de baixo: um risco cheio embaixo da boca; na vergonha ele sobe, vira almofada e tapa a boca */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { const f = f0 as Cara, tapa = sm(1, 1.7, f.beico), b = ROSTO.boca, k = cl(f.beico) * (1 - sm(0.03, 0.07, f.mo)); g.save(); g.globalAlpha = 1 - tapa; if (tapa < 0.98) P0.boca(g, d, f0, t, S); g.restore(); if (k < 0.05) return;
  const M = S(f.mx * 0.5 + (b.x ?? 0), d.my), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch, w = Math.max(0.05, 0.2 * f.mw * b.w); g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, my); g.scale(M.c, 1); g.strokeStyle = d.ink;
  if (tapa < 0.98) { const l = w * 0.42, y0 = 0.036 + 0.022 * f.mc, h = 0.009 * k; g.globalAlpha = k * (1 - tapa); g.rotate(-f.ms * 0.2); g.lineWidth = 0.016; g.beginPath(); g.moveTo(-l, y0); g.quadraticCurveTo(0, y0 + h * 2, l, y0); g.stroke(); g.rotate(f.ms * 0.2); }
  if (tapa > 0.02) { g.globalAlpha = tapa; g.lineWidth = 0.024; g.fillStyle = "#fbe3e6"; const l = 0.082; g.beginPath(); g.moveTo(-l, 0.012); g.bezierCurveTo(-l * 0.72, -0.042, l * 0.72, -0.042, l, 0.012); g.bezierCurveTo(l * 0.8, 0.044, -l * 0.8, 0.044, -l, 0.012); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-l - 0.012, 0.022); g.bezierCurveTo(-l * 0.72, -0.046, l * 0.72, -0.046, l + 0.012, 0.022); g.stroke(); g.lineWidth = 0.015; g.beginPath(); g.moveTo(-l * 0.62, 0.032); g.quadraticCurveTo(0, 0.05, l * 0.62, 0.032); g.stroke(); }
  g.restore(); };
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} z={0.482} n={{ y: -0.085, p: [0.1, 0.1, 0.08], osso: [[0.058, 0.012, 0], [0.032, 0.026, 0.024], [0.0, 0.041, 0.048], [-0.032, 0.05, 0.068], [-0.058, 0.045, 0.066], [-0.074, 0.03, 0.044], [-0.076, 0.014, 0]], aresta: 1, ol: [0.6, 0.85], risco: [0.034, 0.0078], torto: 0.004 }} />
  <Orelhas lod={lod} o={{ x: 0.492, y: -0.06, s: [0.09, 0.22, 0.16], abano: 0.6 }} />
  {lod < 2 ? <Coisa id="beto" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, nose: undefined, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...P0, boca } } });
