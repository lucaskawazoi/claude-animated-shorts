// O PADEIRO · acorda às três e canta baixinho para a massa crescer. Tim Maia (a bochecha), Erasmo Carlos (o olho manso), Ary Fontoura (o queixo pequeno).
// Nenhum é ele. O que saiu do forno é um pão de leite: largo embaixo, corado no nariz, com um bigode que ele enrola toda manhã, antes do croissant.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, sm } from "../../../v4/num";
import { gau } from "../../panos";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { Pelos } from "./dorry";

const base = cabeca({ l: 1.04, cima: 0.985, baixo: 0.98, z: 1, fino: -0.09, de: 0.05, quina: 0.05, boch: [0.066, -0.46, 0.58], papo: 0.07, abre: 0.05 });
/** o queixo é um botãozinho no meio da papada */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)); o[2] += 0.028 * gau(az, 0.24) * gau(el + 0.86, 0.12) - 0.012 * gau(az, 0.6) * gau(el + 1.06, 0.08); } };
export const ROSTO: Rosto = {
  olho: { th: 0.35, y: 0.0, w: 0.08, h: 0.088, ci: -0.01, co: -0.004, pico: 0, cheio: 0.95, fundo: 1.15, fcheio: 0.95, irx: 0.068, iry: 0.096, iy: 0.002, ix: -0.03, cor: "#7a4a22", lc: 0.026, lb: 0.006, feliz: [1.15, 0.12], saco: [0.022, 0.0075, 0.4], d: { h: 0.092 } },
  sobr: { l: 0.13, g: [0.036, 0.042, 0.018], arco: 0.024, pico: 0.5, y: -0.138, x: 0.012, cai: 0.16, cor: "#5a3018", tipo: "lisa", mov: 0.55, d: { y: -0.146, cai: 0.22 } },
  boca: { w: 0.86, lw: 0.027, afina: 0.45, y: 0.092, canto: [0.024, 0], labio: [0.036, 0.03, 0.009], dente: { h: 0.9, n: 6 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.62, 0.02], [0.69, 0.01], [0.75, -0.01]], q: (f) => 0.35 + 0.65 * f.boch }, { par: true, w: 0.0085, p: [[0.62, 0.05], [0.7, 0.054], [0.77, 0.048]], q: (f) => 0.45 + 0.55 * f.boch },
    { w: 0.0095, p: [[-0.34, 0.43], [0, 0.462], [0.34, 0.43]] }, // a dobra da papada
  ],
  rubor: [0.76, 0.2, 0.135, 0.088, 0.62],
  jeito: (c, w) => { const dente = sm(0.6, 0.9, c.te) * sm(0.1, 0.3, c.mo), ra = w.ra * (1 - cl(c.mc * 1.5)), raB = ra * (1 - dente), suB = w.su * (1 - dente), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: o olho já sorri
    c.mc += 0.7 * calma; c.lb = Math.max(c.lb, 0.16 * calma); c.boch = Math.max(c.boch, 0.45 * calma); c.b0 += 0.1 * calma; c.b1 += 0.18 * calma;
    // sorriso: a bochecha sobe como massa e o olho vira risco
    const some = sm(0.6, 0.85, w.ri); vai(c, "lb", 0.5, w.ri * sm(0.1, 0.5, c.o0)); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.7, some)); c.mo = Math.max(c.mo, 0.3 * w.ri); c.te = Math.max(c.te, 0.35 * w.ri); c.mw *= 1 + 0.14 * w.ri; c.b0 += 0.2 * w.ri; c.b1 += 0.3 * w.ri; c.mo *= 1 - 0.3 * w.gar;
    // susto: queimou!
    vai(c, "shk", 0.35, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0.42, suB); vai(c, "mr", 1, suB); vai(c, "mw", 0.6, suB);
    // raiva: enche a bochecha como fole e o bigode arria
    c.puff = Math.max(c.puff, 0.7 * ra); vai(c, "mc", -0.85, raB); vai(c, "mw", 0.5, raB); vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra); vai(c, "a0", -1.05, ra); vai(c, "a1", -1.05, ra); vai(c, "b0", -0.35, ra); vai(c, "b1", -0.35, ra);
    // mentira («esse é de hoje»): assobia e olha para o forno
    vai(c, "mo", 0.15, w.me); vai(c, "mr", 1, w.me); vai(c, "mw", 0.4, w.me); vai(c, "mc", 0, w.me); vai(c, "mx", 0.1, w.me); vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.75, w.me); vai(c, "b0", 0.7, w.me); vai(c, "b1", 0.95, w.me); vai(c, "a0", 0.35, w.me); vai(c, "a1", 0.35, w.me);
    // vergonha: some atrás do bigode
    vai(c, "gx", -0.35, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.66, w.ve); vai(c, "o1", 0.66, w.ve); vai(c, "mv", 0.2, w.ve); vai(c, "mw", 0.4, w.ve); vai(c, "mc", 0.3, w.ve); vai(c, "a0", 0.85, w.ve); vai(c, "a1", 0.85, w.ve); },
};
const jeito = cara(ROSTO), CAST = ["#8a4f26", "#6d3a1a"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), ponta = 0.07 * w.ri + 0.12 * w.su - 0.32 * w.ra * (1 - cl(p.mc * 1.5)) - 0.16 * w.ve + 0.05 * w.me;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} cor="#ffd9da" n={{ y: -0.092, p: [0.158, 0.132, 0.142], sobe: 0.22, ol: [0.6, 0.88] }} />
    <Orelhas lod={lod} o={{ x: 0.53, y: -0.07, s: [0.08, 0.2, 0.16], abano: 0.45, lobo: 0.09 }} />
    {/* bigode de guidão, farto: cinco mechas saem cheias do meio e se torcem numa ponta só, enrolada para cima */}
    <Pelos forma={forma} p={p} az={az} lod={lod} cor={CAST[0]} sx={sx} ol={0.55} fios={(s) => Array.from({ length: 5 }, (_, j) => { const u = j / 4, X = 0.56 - 0.035 * j, T = -0.31 - 0.02 * j + ponta + (s > 0 ? 0.02 : 0); return { cor: CAST[j % 2], w: 0.092 - 0.012 * u, th: 0.072, ini: 0.66, pico: 0.3, fim: 0.02, cam: (q) => { const v = sm(0, 1, q), volta = j ? 0 : sm(0.72, 1, q); return [0.024 + (X - 0.024) * (0.55 * q + 0.45 * Math.sin((q * Math.PI) / 2)) - 0.05 * volta, -0.382 - 0.036 * j + (T + 0.382 + 0.036 * j) * v ** 2.2 - (0.12 - 0.02 * u) * Math.sin(Math.min(1, q * 1.02) * Math.PI) ** 0.9 + 0.05 * volta, 0.052 - 0.004 * j + 0.026 * Math.sin(q * Math.PI)] as V3; } }; })} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, gap: false, blush: 0, proprio: proprio(ROSTO) } });
