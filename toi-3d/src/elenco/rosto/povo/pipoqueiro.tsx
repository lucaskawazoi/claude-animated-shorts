// O PIPOQUEIRO · faz a moeda sumir e devolve em pipoca. Grande Otelo (o olho que pula antes da piada), Oscarito (o rosto de borracha: cada cara mexe até a orelha), Zé Trindade (a sobrancelha que apresenta o número).
// Nenhum é ele. O que sobrou é uma panela de pipoca: redonda, estica quando esquenta, e o olho estoura. A moeda ele guarda no dente.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import type { Proprio } from "../../../v4/rosto";
import { V3, cl, mix, sm } from "../../../v4/num";
import { Frente, Nariz, Orelhas, cabeca } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";
import { Fios, polo } from "./velho";

const base = cabeca({ l: 1.02, cima: 0.99, baixo: 0.98, z: 1, fino: -0.02, de: 0.1, boch: [0.056, -0.42, 0.46], queixo: [0.018, -1.0, 0.36], papo: 0.03, abre: 0.1 });
/** borracha: no riso alarga, no susto espicha */
const forma = polo((x, y, z, p, o) => { base(x, y, z, p, o); const e = Math.asin(cl(y, -1, 1)), baixo = sm(0.15, -0.5, e), ri = cl(p.mc), su = cl(p.shk); o[0] *= 1 + baixo * (0.035 * ri - 0.05 * su); o[1] -= 0.03 * su * sm(-0.2, -1.1, e); });
export const ROSTO: Rosto = {
  olho: { th: 0.35, y: 0.002, w: 0.096, h: 0.106, ci: 0, co: 0, pico: 0, cheio: 0.9, fundo: 0.98, fcheio: 1, irx: 0.069, iry: 0.088, ix: -0.05, iy: -0.006, cor: "#96602a", lc: 0.026, lb: 0.016, feliz: [0.95, 0.1], d: { h: 0.116 } },
  sobr: { l: 0.165, g: [0.03, 0.046, 0.016], arco: 0.034, pico: 0.42, y: -0.142, x: 0.01, cai: 0.06, cor: "#4a3028", mov: 0.6, d: { y: -0.158, arco: 0.052, cai: 0.0 } },
  boca: { w: 1.22, lw: 0.026, afina: 0.45, y: 0.074, canto: [0.034, 0], dente: { h: 1.15, n: 7 } },
  linhas: [
    { par: true, w: 0.009, p: [[0.44, 0.17], [0.58, 0.215], [0.62, 0.3], [0.56, 0.36]], q: (f) => 0.4 + 0.6 * f.boch },
    { par: true, w: 0.008, p: [[0.62, 0.0], [0.69, -0.016], [0.76, -0.042]], q: (f) => 0.55 + 0.45 * f.boch }, { par: true, w: 0.008, p: [[0.625, 0.038], [0.7, 0.036], [0.78, 0.024]], q: (f) => 0.6 + 0.4 * f.boch },
    { w: 0.0085, p: [[-0.2, 0.418], [0, 0.434], [0.2, 0.418]], q: () => 0.7 },
  ],
  rubor: [0.74, 0.185, 0.115, 0.07, 0.46],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te);
    // parado: já escondeu a moeda e espera você perguntar
    c.mc += 0.7 * calma; c.ms += 0.3 * calma; c.b1 += 0.3 * calma; c.boch = Math.max(c.boch, 0.45 * calma); c.o0 *= 1 - 0.1 * calma; c.mw *= 1 - 0.1 * calma;
    // sorriso: abre inteiro, com o dente de ouro
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.36 * abre); c.te = Math.max(c.te, 0.55 * w.ri); vai(c, "mw", 0.88, abre); c.b0 += 0.35 * w.ri; c.b1 += 0.55 * w.ri; vai(c, "lb", 0.22, w.ri * sm(0.1, 0.4, c.o0)); c.boch = Math.max(c.boch, w.ri);
    // susto: o olho estoura
    vai(c, "shk", 0.45, w.su); vai(c, "o0", 1.36, w.su); vai(c, "o1", 1.36, w.su); vai(c, "es", 1.04, w.su); vai(c, "mo", 0.5, w.su); vai(c, "mr", 0.9, w.su); vai(c, "mw", 0.5, w.su); vai(c, "a0", 0.3, w.su); vai(c, "a1", 0.3, w.su);
    // raiva: queimou a panela
    vai(c, "o0", 0.86, ra); vai(c, "o1", 0.86, ra); vai(c, "la", 0.7, ra); vai(c, "mc", -0.8, ra); vai(c, "mw", 0.5, ra); c.puff = Math.max(c.puff, 0.85 * ra); vai(c, "b0", -0.75, ra); vai(c, "b1", -0.75, ra);
    // mentira: pisca. «Que moeda?»
    vai(c, "o0", 0, w.me); vai(c, "fe", 1, w.me); vai(c, "o1", 1.1, w.me); vai(c, "gx", 0.35, w.me); vai(c, "mc", 0.7, w.me); vai(c, "ms", -0.95, w.me); vai(c, "mw", 0.62, w.me); vai(c, "b0", -0.35, w.me); vai(c, "b1", 0.85, w.me); vai(c, "a0", -0.2, w.me);
    // vergonha: a moeda caiu da manga
    vai(c, "gx", -0.4, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.72, w.ve); vai(c, "o1", 0.72, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.1, w.ve); vai(c, "mw", 0.36, w.ve); c.aperta = 0.5 * w.ve; vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); vai(c, "b0", -0.1, w.ve); vai(c, "b1", -0.1, w.ve); c.blush *= 1 - 0.2 * w.ve; },
};
const P0 = proprio(ROSTO), jeito = cara(ROSTO);
/** o dente de ouro: aparece quando a boca abre em riso */
const boca: Proprio["boca"] = (g, d, f0, t, S) => { P0.boca(g, d, f0, t, S); const f = f0 as Cara, b = ROSTO.boca; if (f.mo < 0.12 || f.mr > 0.6 || f.mc < 0.35 || f.te < 0.1 || f.te >= 0.75) return; const M = S(f.mx * 0.5 + (b.x ?? 0), d.my), w = 0.2 * f.mw * b.w * mix(1, 0.55, f.mr), h = 0.31 * f.mo * mix(1, 1.12, f.mr), my = d.my + (b.y ?? 0) + f.my * 0.08 - f.gy * 0.012 - 0.012 * f.boch, y0 = my - h * (0.5 - 0.42 * f.mc) * 0.99, H = Math.min(0.07, h * (0.12 + 0.24 * Math.max(f.te, 0.1)) * 1.12), x = w * 0.27, l = 0.044;
  g.save(); g.globalAlpha = sm(0.12, 0.2, f.mo); g.translate(M.x + f.gx * 0.0425, y0); g.scale(M.c, 1); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#c98a1a"); gr.addColorStop(0.5, "#ffcf3a"); gr.addColorStop(1, "#ffe88a"); g.fillStyle = gr; g.beginPath(); g.moveTo(x, 0.006); g.lineTo(x + l, 0.004); g.lineTo(x + l * 0.96, H * 0.86); g.quadraticCurveTo(x + l * 0.5, H * 1.1, x + l * 0.04, H * 0.9); g.closePath(); g.fill(); g.lineWidth = 0.008; g.strokeStyle = d.ink; g.stroke(); g.restore(); };
const BIG = ["#5a3a2c", "#6d4735"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p), sobe = 0.025 * w.ri - 0.01 * w.me - 0.05 * w.ra - 0.06 * w.ve - 0.035 * w.su, abre = 1 + 0.06 * w.ri - 0.06 * w.su; return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.7 * w.ra} n={{ y: -0.092, p: [0.138, 0.118, 0.14], sobe: 0.16, ol: [0.5, 0.86], risco: [0.044, 0.0064] }} />
  <Orelhas lod={lod} o={{ x: 0.525, y: -0.06, s: [0.085, 0.225, 0.17], abano: 0.6, lobo: 0.08 }} />
  {/* bigode de letreiro: sai grosso do meio, faz um «til» e termina enrolado para cima */}
  <Frente p={p}><Fios forma={forma} p={p} az={az} cor={BIG[0]} ol={0.55} anda={0.6} fios={(s) => [{ w: 0.062, th: 0.058, ini: 0.78, pico: 0.28, fim: 0.1, cam: (q) => { const l = sobe + (s < 0 ? -0.02 : 0.012) * w.me; return [(0.012 + 0.59 * Math.sin(q * 1.5)) * abre, 0.188 + 0.044 * Math.sin(Math.min(1, q * 1.2) * Math.PI * 0.75) - (0.098 + l) * sm(0.42, 1, q) ** 1.4, 0.028 + 0.018 * Math.sin(q * Math.PI)] as V3; } }]} /></Frente></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: { ...P0, boca } } });
