// A ZELADORA · 58; tem a chave de tudo e sabe de todo mundo. Clementina de Jesus (o riso que abre a casa), Dona Ivone Lara (a calma), Ruth de Souza (o olhar que já entendeu).
// Nenhuma é ela. Misturadas, viram quem não pergunta: espera você contar. A pálpebra descansa, a boca larga fica fechada, e as linhas do riso não saem mais.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.33, y: 0.006, w: 0.102, h: 0.092, ci: 0.012, co: 0.012, pico: 0, cheio: 0.82, fundo: 0.62, fcheio: 0.8, irx: 0.068, iry: 0.088, ix: 0, cor: "#8a4b28", lc: 0.028, lb: 0.005, capuz: 0.1, vinco: [0.017, 0.0105], saco: [0.032, 0.0085, 0.5], feliz: [0.8, 0.25] },
  sobr: { l: 0.15, g: [0.028, 0.038, 0.012], arco: 0.034, pico: 0.46, y: -0.17, x: 0.0, cai: 0.1, cor: "#4a3328", d: { y: -0.182 } },
  boca: { w: 1.36, lw: 0.027, afina: 0.45, arco: 0.005, y: 0.004, labio: [0.052, 0.062, 0.01], canto: [0.04, 0], dente: { h: 1.5, n: 9 }, gengiva: 0.5 },
  linhas: [
    { par: true, w: 0.0115, p: [[0.26, 0.145], [0.44, 0.185], [0.55, 0.25], [0.54, 0.325]], q: (f) => 0.85 + 0.15 * f.boch }, // o riso que ficou
    { par: true, w: 0.008, p: [[0.62, 0.02], [0.7, 0.008], [0.77, -0.016]], q: (f) => 0.55 + 0.45 * f.boch }, { par: true, w: 0.008, p: [[0.62, 0.05], [0.71, 0.052], [0.78, 0.044]], q: (f) => 0.5 + 0.5 * f.boch },
    { w: 0.008, p: [[-0.15, 0.405], [0, 0.42], [0.15, 0.405]] },
    { par: true, w: 0.0085, p: [[0.05, -0.05], [0.04, -0.09], [0.056, -0.125]], q: (f, w) => w.ra },
  ],
  rubor: [0.74, 0.17, 0.115, 0.06, 0.26],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: já sabe, e não vai dizer
    const viu = Math.max(w.su, sm(1.04, 1.12, Math.min(c.o0, c.o1))); c.o0 *= 1 - 0.2 * (1 - viu); c.o1 *= 1 - 0.24 * (1 - viu); c.mc += 0.34 * calma; c.ms += 0.12 * calma; c.b1 += 0.2 * calma; c.boch = Math.max(feliz, 0.2 * calma);
    // o riso abre a casa: boca inteira, gengiva, e o olho vira arco
    const some = sm(0.66, 0.88, feliz) * (1 - w.su); c.mo = Math.max(c.mo, 0.5 * feliz); c.te = Math.max(c.te, 0.62 * feliz); vai(c, "mc", 1, feliz); vai(c, "mw", 0.86, feliz); c.li = Math.max(c.li, 0.5 * feliz); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.8, some)); c.b0 += 0.15 * feliz; c.b1 += 0.2 * feliz;
    // susto: a única novidade do ano
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.2, w.su); vai(c, "o1", 1.2, w.su); vai(c, "mo", 0.34, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.5, w.su); vai(c, "b0", 0.9, w.su); vai(c, "b1", 1.05, w.su);
    // raiva: abaixa a cabeça e olha por cima, sem levantar a voz
    vai(c, "gy", 0.45, w.ra); vai(c, "o0", 0.74, w.ra); vai(c, "o1", 0.74, w.ra); vai(c, "la", 0.55, w.ra); vai(c, "mw", 0.6, w.ra); vai(c, "mc", -0.85, w.ra * cala); vai(c, "ms", 0, w.ra); vai(c, "a0", -0.7, w.ra); vai(c, "a1", -0.7, w.ra); vai(c, "b0", -0.6, w.ra); vai(c, "b1", -0.6, w.ra); c.beico = 0.8 * w.ra * cala; c.vein *= 1 - 0.7 * w.ra;
    // mentira («eu não sei de nada»): fecha os olhos, e um espia
    vai(c, "o0", 0, sm(0.4, 0.8, w.me)); vai(c, "fe", -1, w.me); vai(c, "o1", 0.62, w.me); vai(c, "gx", 0.95, w.me); vai(c, "gy", 0, w.me); vai(c, "b0", 0.85, w.me); vai(c, "b1", 1.05, w.me); vai(c, "a0", 0.1, w.me); vai(c, "a1", 0.05, w.me); vai(c, "mc", 0.1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.44, w.me); c.aperta = 0.7 * w.me;
    // vergonha: ri para baixo, com os lábios para dentro
    vai(c, "gx", -0.35, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.6, w.ve); vai(c, "o1", 0.6, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.7, w.ve); vai(c, "ms", 0, w.ve); vai(c, "mw", 0.56, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); vai(c, "b0", 0.35, w.ve); vai(c, "b1", 0.35, w.ve); c.aperta = Math.max(c.aperta, 0.3 * w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO);
const casca = cabeca({ l: 1.04, cima: 0.99, baixo: 1.05, z: 1, fino: 0.1, de: 0.3, quina: 0.42, maca: [0.03, -0.1], boch: [0.03, -0.42, 0.42], queixo: [0.02, -0.9, 0.3], papo: 0.03, abre: 0.07 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.07 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.7 * w.ra} n={{ y: -0.112, p: [0.12, 0.3, 0.09], osso: [[0.11, 0.01, 0], [0.066, 0.022, 0.02], [0.024, 0.036, 0.048], [-0.014, 0.054, 0.082], [-0.042, 0.052, 0.078], [-0.06, 0.034, 0.042], [-0.052, 0.014, 0]], aresta: 0.95, asa: [0.044, 0.05, -0.024], ol: [0.36, 0.85], risco: [0.044, 0.0065] }} />
  <Orelhas lod={lod} o={{ x: 0.53, y: -0.08, s: [0.08, 0.225, 0.16], abano: 0.34, lobo: 0.09 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, pinta: undefined, blush: 0, proprio: proprio(ROSTO) } });
