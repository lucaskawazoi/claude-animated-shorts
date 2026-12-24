// A YUKI · vê tudo e não comenta. Tomie Ohtake (a calma de quem já terminou o quadro na cabeça), Fernanda Takai (o meio sorriso que mora no canto), Sabrina Sato (o riso que escapa inteiro, uma vez por semana).
// Nenhuma é ela. O olho é o maior da turma e tem um brilho só: quieto como uma lagoa. A boca tem três centímetros e guarda tudo.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import type { Proprio } from "../../v4/rosto";
import { cl, mix, sm } from "../../v4/num";
import type { G } from "../../paint";
import { arte2 } from "../../pecas/arte";
import { Coisa } from "../turma-corpo";
import { Nariz, cabeca } from "./volume";
import { Cara, Rosto, proprio, vai } from "./traco";

const forma = cabeca({ l: 1.05, cima: 0.98, baixo: 0.93, z: 0.97, quina: 0.14, boch: [0.018, -0.3, 0.6], abre: 0.05 });
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.375, y: 0.004, w: 0.096, h: 0.05, ci: -0.05, co: -0.046, pico: 0, cheio: 1.12, fundo: 3.0, fcheio: 1.05, irx: 0.082, iry: 0.106, iy: 0.006, ix: 0, cor: "#1c1730", lc: 0.03, lb: 0, feliz: [1.9, 0.0] },
  sobr: { l: 0.07, g: [0.022, 0.03, 0.02], arco: 0.006, pico: 0.5, y: -0.158, x: 0.0, cai: 0.0, cor: "#1f1a2c", tipo: "lisa", mov: 0.9, d: { y: -0.163 } },
  boca: { w: 0.62, lw: 0.024, afina: 0.35, x: 0.02, y: -0.004, min: 0.04, dente: { h: 1 } },
  linhas: [{ w: 0.0105, p: [[-0.055, 0.13], [-0.024, 0.142], [0.02, 0.143], [0.055, 0.131]] }], // o nariz é um risquinho
  rubor: [0.7, 0.155, 0.095, 0.055, 0.42],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)); // só é raiva se a boca não está sorrindo (o `determinado` e o `fogo` continuam os dela)
    const calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr); c.o0 *= 1 - 0.24 * calma; c.o1 *= 1 - 0.14 * calma; c.mc += 0.3 * calma; /* reparou em alguma coisa, e não vai contar */ c.gx += 0.5 * calma; c.b1 += 0.5 * calma; c.a0 -= 0.35 * calma; c.ms += 0.3 * calma; c.boch *= 0.8;
    // sorriso: um milímetro, e a pálpebra de baixo entrega
    const quieto = w.ri * (1 - w.gar); vai(c, "mw", 0.6, quieto); vai(c, "mc", 0.95, quieto); vai(c, "lb", 0.3, quieto * sm(0.1, 0.55, c.o0)); c.b0 *= 1 - 0.6 * quieto; c.b1 *= 1 - 0.6 * quieto;
    // gargalhada: abre inteira, de surpresa
    c.mw *= 1 + 0.75 * w.gar; c.mo *= 1 + 0.25 * w.gar; c.te = Math.max(c.te, 0.5 * w.gar);
    // susto: só a sobrancelha soube
    c.shk *= 0.36; vai(c, "mo", 0, w.su); vai(c, "mr", 0, w.su); vai(c, "mw", 0.5, w.su); vai(c, "mc", 0, w.su); vai(c, "es", 1.1, w.su); vai(c, "b0", 0.3, w.su); vai(c, "b1", 0.46, w.su); vai(c, "a0", 0.1, w.su); vai(c, "a1", 0.1, w.su);
    // raiva: encara sem piscar
    vai(c, "o0", 1, ra); vai(c, "o1", 1, ra); vai(c, "la", 0.75, ra); vai(c, "mc", -0.55, ra); vai(c, "mw", 0.42, ra); const cala = ra * sm(0.65, 0.88, c.la); vai(c, "mo", 0, cala); vai(c, "te", 0, cala); vai(c, "b0", -0.2, ra); vai(c, "b1", -0.2, ra); vai(c, "a0", -0.8, ra); vai(c, "a1", -0.8, ra); c.vein *= 1 - ra;
    // mentira: a mesma cara de sempre; só o olho foi ver se alguém notou
    vai(c, "mc", 0.3, w.me); vai(c, "mw", 0.55, w.me); vai(c, "o0", 0.94, w.me); vai(c, "o1", 0.94, w.me); for (const k of ["b0", "b1", "a0", "a1", "gy"] as const) vai(c, k, 0, w.me); vai(c, "gx", 1, w.me);
    // vergonha: fecha os olhos e fica
    vai(c, "o0", 0, w.ve); vai(c, "o1", 0, w.ve); vai(c, "fe", -0.35, w.ve); vai(c, "gx", 0, w.ve); vai(c, "gy", 0, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "mc", 0.1, w.ve); vai(c, "a0", 0.35, w.ve); vai(c, "a1", 0.35, w.ve); },
};
const P0 = proprio(ROSTO);
/** um brilho só: o segundo brilho e o reflexo de baixo não são pintados */
const umBrilho = (g: G, passa: number, f: () => void) => { const q = g as any, pinta = q.fill; let k = 0, j = 0; // k: 1 = já pintou o branco do olho, 2 = já pintou a íris
  q.fill = function (...a: any[]) { const c = q.fillStyle; if (typeof c !== "string") { if (k === 1) { k = 2; j = 0; } } else if (c === "#ffffff") { if (k === 2) { if (j++ >= passa) return; } else k = 1; } else if (/^rgba\(255, 255, 255, 0\.(3|7|69)/.test(c)) return; else k = 0; return pinta.apply(q, a); }; try { f(); } finally { delete q.fill; } };
/** pálpebra de cima reta em repouso; redonda no susto */
const olhos: Proprio["olhos"] = (g, d, f, t, S) => { const u = sm(1.0, 1.14, Math.min(f.o0, f.o1)), R = u > 0.001 ? proprio({ ...ROSTO, olho: { ...ROSTO.olho, cheio: mix(1.12, 0.8, u), h: ROSTO.olho.h * (1 + 0.45 * u), fundo: ROSTO.olho.fundo / (1 + 0.45 * u) } }) : P0; umBrilho(g, arte2() && f.fire < 0.05 ? 0 : 1, () => R.olhos(g, d, f, t, S)); };
/** boca de gatinho: dois arcos que se encontram no meio */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { const f = f0 as Cara; if (f.mo >= 0.07 || f.mostra >= 0.1) return P0.boca(g, d, f0, t, S); const b = ROSTO.boca, M = S(f.mx * 0.5 + (b.x ?? 0), d.my), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch, w = Math.max(b.min ?? 0.04, 0.2 * f.mw * b.w), fu = 0.044 * (0.42 + f.mc), cE = -0.036 * f.mc + 0.03 * f.ms, cD = -0.036 * f.mc - 0.03 * f.ms, m = -0.012 * cl(0.5 + f.mc);
  g.save(); g.translate(M.x + f.gx * 0.05 * 0.85, my); g.scale(M.c, 1); g.lineWidth = b.lw; g.strokeStyle = d.ink; g.beginPath(); for (let i = 0; i <= 24; i++) { const s = i < 12 ? -1 : 1, u = Math.abs(i - 12) / 12, v = 1 - u, x = s * w * (3 * v * v * u * 0.14 + 3 * v * u * u * 0.86 + u ** 3), y = v ** 3 * m + 3 * v * v * u * (m + fu) + 3 * v * u * u * ((s < 0 ? cE : cD) + fu) + u ** 3 * (s < 0 ? cE : cD) + (f.mv > 0.02 ? 0.016 * f.mv * Math.sin((x / w) * 7.8 + 0.6 + t * 6) : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const v = Math.abs(az), k = sm(0.55, 1.1, v) * sm(2.2, 1.9, v); return (<>
  {k > 0.03 ? <Nariz lod={2} az={az} ri={cl(p.mc)} n={{ y: -0.095, p: [0.056 * k, 0.05 * k, 0.07 * k], sobe: 0.3, ol: [0.8 * k, 0.8 * k] }} /> : null}
  {lod < 2 ? <Coisa id="yuki" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, nose: undefined, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: { ...P0, olhos, boca } } });
