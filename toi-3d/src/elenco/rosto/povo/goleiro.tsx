// O GOLEIRO DA CIDADE · toma três gols e sai bem na foto. Emerson Leão (o queixo que chega na bola), Dida (o rosto que não se mexe nem em final), Raí (a beleza de capa de revista).
// Nenhum é ele. O que sobrou é um outdoor: maxilar enorme, furo no meio, a sobrancelha com o risco do barbeiro, e um sorriso pela metade guardando o resto para o fotógrafo.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { cl, sm } from "../../../v4/num";
import { gau } from "../../panos";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";
import { polo } from "./velho";

const base = cabeca({ l: 0.985, cima: 1, baixo: 1.09, z: 1, fino: 0.05, de: 0.5, quina: 0.78, maca: [0.024, -0.1], cova: [0.028, -0.4], queixo: [0.034, -0.94, 0.34], furo: 0.026, abre: 0.05 });
/** o maxilar é a parte mais larga do rosto */
const forma = polo((x, y, z, p, o) => { base(x, y, z, p, o); const e = Math.asin(cl(y, -1, 1)); o[0] *= 1 + 0.03 * gau(e + 0.8, 0.18); if (z > 0) o[2] += 0.022 * gau(Math.atan2(x, z), 0.4) * gau(e + 0.98, 0.2); });
export const ROSTO: Rosto = {
  falhas: { s: 1, u: [0.67, 0.81], w: 0.0125 },
  olho: { th: 0.325, y: 0.014, w: 0.104, h: 0.086, ci: 0.012, co: -0.008, pico: 0.12, cheio: 0.86, fundo: 0.72, fcheio: 0.75, irx: 0.066, iry: 0.086, ix: 0, iy: 0.004, cor: "#b0803a", lc: 0.03, lb: 0.006, rabo: [0.016, -0.006], feliz: [0.7, 0.05] },
  sobr: { l: 0.205, g: [0.04, 0.048, 0.014], arco: 0.024, pico: 0.62, y: -0.112, x: 0.006, cai: -0.05, cor: "#7a4320", mov: 0.7, d: { y: -0.13, arco: 0.036 } },
  boca: { w: 1.08, lw: 0.026, afina: 0.45, x: 0.03, y: 0.03, arco: 0.004, canto: [0.034, 0], labio: [0.05, 0.05, 0.0095], dente: { h: 2.3, n: 8 } },
  linhas: [
    { w: 0.012, p: [[0, 0.408], [0.003, 0.428], [0, 0.446]] }, // o furo
    { par: true, w: 0.0085, p: [[0.36, 0.17], [0.47, 0.215], [0.5, 0.28]], q: (f, w, s) => (s > 0 ? 0.55 : 0.05) + 0.45 * f.boch },
    { par: true, w: 0.0085, p: [[0.035, -0.02], [0.03, -0.06], [0.05, -0.095]], q: (f, w) => w.ra },
  ],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te);
    // parado: esperando o fotógrafo. Só metade do sorriso
    c.mc += 0.42 * calma; c.ms += 0.95 * calma; c.o0 *= 1 - 0.14 * calma; c.o1 *= 1 - 0.06 * calma; c.b1 += 0.3 * calma; c.b0 -= 0.1 * calma; c.boch = Math.max(c.boch, 0.25 * calma);
    // sorriso: capa de revista
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.31 * abre); vai(c, "te", 0.73, w.ri); vai(c, "mw", 0.84, abre); vai(c, "ms", 0.4, abre); vai(c, "lb", 0.3, w.ri * sm(0.1, 0.4, c.o0)); c.b1 += 0.35 * w.ri; c.mo *= 1 - 0.2 * w.gar;
    // susto: o rosto não se mexe. Só a sobrancelha sabe que foi gol
    c.shk *= 0.25; vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0, w.su); vai(c, "mr", 0, w.su); vai(c, "mc", 0.05, w.su); vai(c, "ms", 0, w.su); vai(c, "mw", 0.5, w.su); vai(c, "b0", 1, w.su); vai(c, "b1", 1.15, w.su); vai(c, "a0", 0.25, w.su); vai(c, "a1", 0.25, w.su);
    // raiva: o queixo sai do gol
    vai(c, "o0", 0.72, ra); vai(c, "o1", 0.72, ra); vai(c, "la", 0.7, ra); c.mo = Math.max(c.mo, 0.25 * ra); vai(c, "te", 0.95, ra); vai(c, "mw", 0.74, ra); vai(c, "mc", -0.3, ra); vai(c, "a0", -0.75, ra); vai(c, "a1", -0.7, ra); vai(c, "b0", -0.3, ra); vai(c, "b1", -0.25, ra);
    // mentira («a bola desviou»): confere o próprio reflexo
    vai(c, "gx", -0.9, w.me); vai(c, "gy", 0.1, w.me); vai(c, "mc", 0.2, w.me); vai(c, "ms", 0.3, w.me); vai(c, "mw", 0.38, w.me); vai(c, "b0", 0.85, w.me); vai(c, "b1", 0.1, w.me); vai(c, "o0", 0.95, w.me); vai(c, "o1", 0.85, w.me); c.beico = 0.8 * w.me;
    // vergonha: a única foto sem pose
    vai(c, "gx", 0.4, w.ve); vai(c, "gy", -0.9, w.ve); vai(c, "o0", 0.74, w.ve); vai(c, "o1", 0.74, w.ve); vai(c, "mv", 0, w.ve); c.mostra = 0.9 * w.ve; vai(c, "mc", -0.15, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO);
/** os dois riscos do barbeiro na sobrancelha da direita da tela */
const olhos: Proprio["olhos"] = (g, d, f, t, S) => { P0.olhos(g, d, f, t, S); const B = { ...ROSTO.sobr, ...ROSTO.sobr.d }, eyeY = d.ey - f.gy * 0.03, by = eyeY + B.y - f.b1 * (B.mov ?? 1) * 0.13, b = S(ROSTO.olho.th + (B.x ?? 0), by); g.save(); g.translate(b.x + f.gx * 0.045, by); g.scale(b.c, 1); g.rotate(f.a1 * 0.55 + (B.cai ?? 0)); g.globalCompositeOperation = "destination-out"; g.lineWidth = 0.0125; for (const x of [0.034, 0.062]) { g.beginPath(); g.moveTo(x + 0.014, -0.078); g.lineTo(x - 0.006, 0.02); g.stroke(); } g.restore(); };
/** dente de capa: um brilho de quatro pontas quando ele sorri */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, b = ROSTO.boca, k = sm(0.2, 0.26, f.mo) * sm(0.5, 0.8, f.mc) * sm(0.5, 0.7, f.te) * (1 - f.mr) * (1 - sm(0.75, 0.8, f.te)); if (k < 0.05) return; const M = S(f.mx * 0.5 + (b.x ?? 0), d.my), w = 0.2 * f.mw * b.w, h = 0.31 * f.mo, x = M.x + f.gx * 0.0425 + w * 0.5, y = d.my + (b.y ?? 0) - 0.012 * f.boch - h * 0.02, R = 0.05 * k * (0.9 + 0.1 * Math.sin(t * 9)); g.save(); g.translate(x, y); g.rotate(0.2); const est = (r: number) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.24 : r; i ? g.lineTo(Math.sin(a) * q, -Math.cos(a) * q) : g.moveTo(0, -q); } g.closePath(); }; est(R); g.lineJoin = "round"; g.lineWidth = 0.016; g.strokeStyle = "#5fb8ff"; g.stroke(); g.fillStyle = "#ffffff"; g.fill(); g.restore(); };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={0.4 * c.boch} fun={w.ra} z={0.482} n={{ y: -0.11, p: [0.08, 0.38, 0.108], osso: [[0.16, 0.013, 0], [0.11, 0.021, 0.026], [0.05, 0.026, 0.056], [-0.005, 0.031, 0.086], [-0.04, 0.036, 0.1], [-0.062, 0.032, 0.088], [-0.07, 0.02, 0.046], [-0.058, 0.012, 0]], aresta: 0.74, asa: [0.032, 0.036, -0.038], ol: [0.4, 0.9], risco: [0.028, 0.006] }} />
  <Orelhas lod={lod} o={{ x: 0.503, y: -0.06, s: [0.075, 0.2, 0.15], abano: 0.3 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...P0, olhos, boca } } });
