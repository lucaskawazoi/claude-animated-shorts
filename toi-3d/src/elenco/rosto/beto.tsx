// O BETO · reclama de tudo e vai assim mesmo. Selton Mello (o olho que cai por fora), Adoniran Barbosa (o queixo comprido e a tristeza que faz rir), Ary Fontoura (o beiço de quem duvida).
// Nenhum é ele. A cabeça é uma banana e o beiço de baixo chega antes: ele já sabia que ia dar errado, e veio.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { gau } from "../panos";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "./traco";

const base = cabeca({ l: 0.966, cima: 1.0, baixo: 1.12, z: 0.985, fino: 0.13, de: 0.0, quina: 0.42, queixo: [0.03, -0.98, 0.55], abre: 0.055 });
/** banana; o beiço de baixo é uma prateleira */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); o[0] += 0.065 * cl(-y) ** 1.5; if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += 0.012 * gau(az - 0.06, 0.34) * gau(el + 0.68, 0.11) * (1 - 0.7 * cl(p.mo * 2)); } };
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.355, y: 0.016, w: 0.092, h: 0.092, ci: -0.014, co: 0.02, pico: -0.12, cheio: 0.92, fundo: 1.0, fcheio: 0.98, irx: 0.08, iry: 0.104, ix: -0.02, iy: 0.002, cor: "#2850a0", lc: 0.03, lb: 0, rabo: [0.014, 0.012], capuz: 0.1, saco: [0.02, 0.007, 0.2], feliz: [1.0, 0.36], d: { h: 0.096 } },
  sobr: { l: 0.145, g: [0.038, 0.038, 0.018], arco: 0.014, pico: 0.42, y: -0.1, x: 0.005, cai: 0.1, cor: "#5a2038", tipo: "lisa", mov: 0.4, d: { y: -0.118, cai: 0.27 } },
  boca: { w: 0.9, lw: 0.028, afina: 0.45, x: 0.05, y: 0.004, canto: [0.02, 0], dente: { h: 0.9 } },
  rubor: [0.7, 0.2, 0.095, 0.058, 0.28],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)); // só é raiva se a boca não está sorrindo (o `determinado` e o `fogo` continuam os dele)
    const calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr); c.beico = Math.max(0, 1 - w.ri - w.su - w.me - ra); c.o0 *= 1 - 0.15 * calma; c.o1 *= 1 - 0.1 * calma;
    // parado: já está duvidando, e se divertindo (com o canto caído ele só parecia triste)
    c.mc -= 0.1 * calma; c.ms += 0.5 * calma; c.mw *= 1 + 0.08 * calma; c.b0 -= 0.12 * calma; c.b1 += 0.55 * calma; c.a0 -= 0.5 * calma; c.a1 -= 0.3 * calma; c.gx += 0.42 * calma; c.gy += 0.12 * calma;
    // sorriso: escapou, e ele não gostou
    vai(c, "ms", 0.8, w.ri * (1 - w.gar)); c.mw *= 1 + 0.12 * w.ri; vai(c, "a0", -0.85, w.ri * (1 - 0.8 * w.gar)); vai(c, "a1", -0.7, w.ri * (1 - 0.8 * w.gar)); vai(c, "b0", -0.3, w.ri * (1 - w.gar)); vai(c, "b1", -0.1, w.ri * (1 - w.gar)); vai(c, "lb", 0.28, w.ri * sm(0.1, 0.55, c.o0)); vai(c, "gx", -0.45, w.ri * (1 - w.gar) * 0.8);
    // susto: eu sabia
    c.shk *= 0.4; vai(c, "mo", 0.42, w.su); vai(c, "mr", 0.35, w.su); vai(c, "mc", -0.7, w.su); vai(c, "mw", 0.6, w.su); vai(c, "a0", 0.5, w.su); vai(c, "a1", 0.5, w.su);
    // raiva: resmunga
    vai(c, "a0", -1.75, ra); vai(c, "a1", -1.6, ra); vai(c, "b0", -0.35, ra); vai(c, "b1", -0.25, ra); vai(c, "mv", 0.85, ra); vai(c, "mc", -0.8, ra); vai(c, "mw", 0.72, ra); vai(c, "la", 0.85, ra);
    // mentira: tô ótimo
    vai(c, "mc", 0.32, w.me); vai(c, "mw", 0.98, w.me); vai(c, "ms", 0, w.me); vai(c, "o0", 1.08, w.me); vai(c, "o1", 1.08, w.me); vai(c, "gx", -0.6, w.me); vai(c, "b0", 0.2, w.me); vai(c, "b1", 0.35, w.me);
    // vergonha: o beiço sobe e tapa a boca
    vai(c, "mv", 0, w.ve); vai(c, "mc", -0.9, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "gx", -0.6, w.ve); vai(c, "gy", -0.7, w.ve); vai(c, "o0", 0.8, w.ve); vai(c, "o1", 0.8, w.ve); c.beico += w.ve; },
};
const P0 = proprio(ROSTO);
/** o beiço de baixo: um risco cheio embaixo da boca; na vergonha ele sobe, vira almofada e tapa a boca */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { const f = f0 as Cara, tapa = sm(1, 1.7, f.beico), b = ROSTO.boca, k = sm(0.3, 0.85, f.beico) * (1 - sm(0.03, 0.07, f.mo)); g.save(); g.globalAlpha = 1 - tapa; if (tapa < 0.98) P0.boca(g, d, f0, t, S); g.restore(); if (k < 0.05) return;
  const M = S(f.mx * 0.5 + (b.x ?? 0), d.my), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch, w = Math.max(0.05, 0.2 * f.mw * b.w); g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, my); g.scale(M.c, 1); g.strokeStyle = d.ink;
  if (tapa < 0.98) { const l = w * 0.4, y0 = 0.05 + 0.022 * f.mc, h = 0.01 * k; g.globalAlpha = k * (1 - tapa); g.rotate(-f.ms * 0.2); g.lineWidth = 0.017; g.beginPath(); g.moveTo(-l, y0); g.quadraticCurveTo(0, y0 + h * 2, l, y0); g.stroke(); g.rotate(f.ms * 0.2); }
  if (tapa > 0.02) { g.globalAlpha = tapa; g.lineWidth = 0.024; g.fillStyle = "#fbe3e6"; const l = 0.082; g.beginPath(); g.moveTo(-l, 0.012); g.bezierCurveTo(-l * 0.72, -0.042, l * 0.72, -0.042, l, 0.012); g.bezierCurveTo(l * 0.8, 0.044, -l * 0.8, 0.044, -l, 0.012); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-l - 0.012, 0.022); g.bezierCurveTo(-l * 0.72, -0.046, l * 0.72, -0.046, l + 0.012, 0.022); g.stroke(); g.lineWidth = 0.015; g.beginPath(); g.moveTo(-l * 0.62, 0.032); g.quadraticCurveTo(0, 0.05, l * 0.62, 0.032); g.stroke(); }
  g.restore(); };
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} z={0.505} n={{ y: -0.104, p: [0.088, 0.108, 0.08], sobe: -0.4, ol: [0.7, 0.85], risco: [0.026, 0.006], torto: 0.004 }} />
  <Orelhas lod={lod} o={{ x: 0.492, y: -0.06, s: [0.09, 0.22, 0.16], abano: 0.6 }} />
  {lod < 2 ? <Coisa id="beto" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, nose: undefined, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...P0, boca } } });
