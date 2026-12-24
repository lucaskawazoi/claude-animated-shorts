// O CARTEIRO · sabe o nome de todos e está atrasado para o próximo. Chico Anysio (o rosto de borracha, um por porta), Marco Nanini (o nariz que entra no assunto primeiro), Luiz Fernando Guimarães (o comprimento, o olho de quem acabou de lembrar).
// Nenhum é ele. O que sobrou é um envelope em pé: comprido, estreito embaixo, com o nariz chegando antes e dois dentes que já estão dizendo «bom dia».
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { arte2 } from "../../../pecas/arte";
import { dente2 } from "../../../pecas/olho";
import { cl, sm } from "../../../v4/num";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";
import { polo } from "./velho";

const forma = polo(cabeca({ l: 0.935, cima: 1.02, baixo: 1.15, z: 0.985, fino: 0.22, de: 0.35, quina: 0.62, maca: [0.012, -0.16], cova: [0.032, -0.5], queixo: [0.03, -1.02, 0.2], abre: 0.07 }));
export const ROSTO: Rosto = {
  olho: { th: 0.305, y: 0.0, w: 0.082, h: 0.116, ci: 0, co: 0, pico: -0.05, cheio: 0.88, fundo: 0.9, fcheio: 0.95, irx: 0.064, iry: 0.09, ix: -0.05, iy: -0.008, cor: "#3f9a80", lc: 0.024, lb: 0.012, feliz: [0.95, 0.15], d: { h: 0.12, y: -0.004 } },
  sobr: { l: 0.13, g: [0.022, 0.03, 0.012], arco: 0.038, pico: 0.45, y: -0.158, x: 0.005, cai: 0.08, cor: "#a35a2a", mov: 0.9, d: { y: -0.17, cai: 0.02 } },
  boca: { w: 1, lw: 0.026, afina: 0.5, x: 0.02, y: 0.048, canto: [0.03, 0], dente: { h: 1, coelho: 0.2 } },
  linhas: [{ par: true, w: 0.0085, p: [[0.36, 0.21], [0.46, 0.255], [0.47, 0.32]], q: (f) => 0.25 + 0.75 * f.boch }, { w: 0.008, p: [[-0.16, -0.27], [0, -0.284], [0.16, -0.272]], q: (f) => cl(0.2 + Math.max(f.b0, f.b1)) }],
  rubor: [0.66, 0.19, 0.09, 0.055, 0.34],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.8 * w.te);
    // parado: arregalado, já com o seu nome na ponta da língua
    c.o0 *= 1 + 0.03 * calma; c.o1 *= 1 + 0.05 * calma; c.mc += 0.5 * calma; c.ms += 0.12 * calma; c.b0 += 0.15 * calma; c.b1 += 0.3 * calma; c.boch = Math.max(c.boch, 0.3 * calma);
    // sorriso: os dentes chegam na porta antes dele
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.34 * abre); c.te = Math.max(c.te, 0.5 * w.ri); vai(c, "mw", 0.8, abre); c.b0 += 0.4 * w.ri; c.b1 += 0.45 * w.ri; c.boch = Math.max(c.boch, w.ri);
    // susto: entregou na casa errada
    vai(c, "shk", 0.55, w.su); vai(c, "o0", 1.24, w.su); vai(c, "o1", 1.24, w.su); vai(c, "mo", 0.34, w.su); vai(c, "te", 0.4, w.su); vai(c, "mr", 0.55, w.su); vai(c, "mw", 0.5, w.su); vai(c, "mc", -0.3, w.su);
    // raiva: o cachorro de novo
    vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra); vai(c, "la", 0.65, ra); vai(c, "mc", -0.75, ra); vai(c, "mw", 0.62, ra); vai(c, "a0", -1.25, ra); vai(c, "a1", -1.1, ra); vai(c, "b0", -0.8, ra); vai(c, "b1", -0.7, ra);
    // mentira: assobia e procura na bolsa o que já perdeu
    vai(c, "gx", 0.85, w.me); vai(c, "gy", 0.75, w.me); vai(c, "mc", 0, w.me); vai(c, "ms", 0, w.me); vai(c, "mo", 0.17, w.me); vai(c, "mr", 1, w.me); vai(c, "mw", 0.36, w.me); vai(c, "te", 0, w.me); vai(c, "mx", 0.12, w.me); vai(c, "b0", 0.6, w.me); vai(c, "b1", 0.85, w.me);
    // vergonha: morde o próprio beiço e olha para o sapato
    vai(c, "gx", -0.45, w.ve); vai(c, "gy", -0.9, w.ve); vai(c, "o0", 0.72, w.ve); vai(c, "o1", 0.72, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.25, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO);
/** os dois da frente são compridos e colados, e pousam no lábio de baixo com a boca fechada */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, b = ROSTO.boca; if (f.mo >= 0.07) return; const w = 0.2 * f.mw * b.w, k = sm(0.04, 0.08, w), M = S(f.mx * 0.5 + (b.x ?? 0), d.my), y0 = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch + f.mc * 0.022;
  g.save(); g.translate(M.x + f.gx * 0.0425, y0); g.scale(M.c, 1); g.rotate(-f.ms * 0.12); g.lineWidth = 0.0115; g.strokeStyle = d.ink; for (const s of [-1, 1]) { const l = 0.043, H = (s < 0 ? 0.064 : 0.06) * k, z = s * l; g.beginPath(); g.moveTo(0, 0.004); g.lineTo(z, 0.004); g.quadraticCurveTo(z * 1.06, H * 0.55, z * 0.9, H * 0.88); g.quadraticCurveTo(z * 0.5, H * 1.08, 0, H * 0.9); g.closePath(); g.fillStyle = arte2() ? dente2(g, 0, H) : "#ffffff"; g.fill(); g.stroke(); } g.restore(); };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.5 * c.boch} fun={0.8 * w.ra} z={0.478} n={{ y: -0.13, p: [0.09, 0.42, 0.16], osso: [[0.19, 0.012, 0], [0.135, 0.02, 0.024], [0.075, 0.025, 0.056], [0.015, 0.031, 0.1], [-0.036, 0.038, 0.142], [-0.068, 0.038, 0.154], [-0.09, 0.028, 0.118], [-0.078, 0.014, 0]], aresta: 0.8, asa: [0.03, 0.036, -0.048], ol: [0.5, 0.95], risco: [0.031, 0.0062], torto: 0.004 }} />
  <Orelhas lod={lod} o={{ x: 0.485, y: -0.07, s: [0.085, 0.25, 0.18], abano: 0.72 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...P0, boca } } });
