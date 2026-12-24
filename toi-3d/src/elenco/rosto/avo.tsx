// A AVÓ · a boca acredita, a sobrancelha não. Palmirinha Onofre (a maçã que sobe e fecha o olho), Laura Cardoso (a sobrancelha que se preocupa sozinha), Cora Coralina (a boca que o tempo puxou para dentro), dona Canô (a pálpebra que cai por fora).
// Nenhuma é ela. Misturadas, viram quem ama tanto que não acredita.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { sm } from "../../v4/num";
import { Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const forma = cabeca({ l: 1.03, cima: 0.955, baixo: 0.95, z: 0.98, fino: 0.0, de: 0.35, quina: 0.34, boch: [0.062, -0.42, 0.5], queixo: [0.03, -0.9, 0.24], papo: 0.045, temp: 0.012, abre: 0.05 });
export const ROSTO: Rosto = {
  olho: { th: 0.335, y: 0.004, w: 0.074, h: 0.083, ci: 0.012, co: 0.022, pico: -0.12, cheio: 0.9, fundo: 0.6, fcheio: 0.75, irx: 0.054, iry: 0.072, iy: 0.0, ix: -0.06, cor: "#7a4a34", lc: 0.024, lb: 0, rabo: [0.012, 0.012], capuz: 0.42, vinco: [0.012, 0.0085], saco: [0.03, 0.0085, 0.6], feliz: [1.0, 0.42] },
  sobr: { l: 0.12, g: [0.034, 0.028, 0.008], arco: 0.022, pico: 0.5, y: -0.136, x: -0.03, cai: 0.42, cor: "#b8a893", tipo: "lisa", mov: 1.15, d: { y: -0.146, cai: 0.5 } },
  boca: { w: 0.86, lw: 0.026, afina: 0.62, arco: 0.008, y: 0.002, labio: [0.046, 0.036, 0.009], canto: [0.042, 0], dente: { h: 0.95, n: 6 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.27, 0.165], [0.4, 0.205], [0.445, 0.27], [0.41, 0.325]], q: (f) => 0.75 + 0.25 * f.boch }, // do nariz à boca
    { par: true, w: 0.0075, p: [[0.6, 0.03], [0.66, 0.022], [0.72, 0.004]], q: (f) => 0.5 + 0.5 * f.boch }, { par: true, w: 0.0075, p: [[0.6, 0.058], [0.67, 0.062], [0.73, 0.06]], q: (f) => 0.6 + 0.4 * f.boch }, { par: true, w: 0.0065, p: [[0.59, 0.086], [0.65, 0.103], [0.7, 0.116]], q: (f) => f.boch },
    { w: 0.008, p: [[-0.2, 0.392], [0, 0.414], [0.2, 0.392]] },
  ],
  rubor: [0.68, 0.2, 0.115, 0.07, 0.5],
  jeito: (c, w) => { const feliz = w.ri * (1 - w.ve);
    // parada: um sorriso pequeno de quem já está pondo o prato
    const calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve); c.mc += 0.34 * calma; c.a0 += 0.16 * calma; c.a1 += 0.16 * calma;
    // o riso não sai pela boca: a maçã sobe até fechar o olho e o lábio fica colado
    c.boch = feliz; const some = sm(0.7, 0.88, feliz) * (1 - w.su); vai(c, "lb", 0.5, feliz * (c.o0 > 0.2 ? 1 : 0)); c.o0 *= 1 - 0.2 * feliz; c.o1 *= 1 - 0.2 * feliz; vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.4, 0.8, some)); c.mw *= 1 + 0.12 * feliz; c.mo *= 1 - 0.08 * w.gar; c.aperta = 0.12 * feliz;
    // susto: é a única hora em que o olho dela é redondo
    vai(c, "mo", 0.3, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.42, w.su); c.b0 += 0.35 * w.su; c.b1 += 0.35 * w.su; c.shk *= 0.35;
    // raiva de avó: não grita, engole o lábio e olha por cima
    c.aperta = Math.max(c.aperta, 0.95 * w.ra); vai(c, "mo", 0, w.ra); vai(c, "te", 0, w.ra); vai(c, "mw", 0.86, w.ra); vai(c, "mc", -0.5, w.ra); vai(c, "ms", -0.16, w.ra); vai(c, "b0", -0.3, w.ra); vai(c, "b1", 0.12, w.ra); vai(c, "a0", -0.75, w.ra); vai(c, "a1", -0.5, w.ra); vai(c, "gy", 0.35, w.ra * 0.8); c.vein *= 1 - w.ra;
    // mentira: «claro que acredito, meu filho». O sorriso estica demais e o olho não vem junto
    vai(c, "mo", 0, w.me); vai(c, "te", 0, w.me); vai(c, "mc", 1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.92, w.me); vai(c, "o0", 1.1, w.me); vai(c, "o1", 1.1, w.me); vai(c, "b0", 0.75, w.me); vai(c, "b1", 0.75, w.me); vai(c, "a0", 0.55, w.me); vai(c, "a1", 0.55, w.me);
    // vergonha: o olho desce para o que está arrumado e a boca some
    vai(c, "gx", 0.25, w.ve); vai(c, "gy", -0.62, w.ve); vai(c, "o0", 0.7, w.ve); vai(c, "o1", 0.7, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.12, w.ve); vai(c, "ms", 0.35, w.ve); vai(c, "mw", 0.5, w.ve); c.mx += 0.12 * w.ve; c.blush *= 1 - 0.35 * w.ve; },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} n={{ y: -0.118, p: [0.142, 0.116, 0.145], asa: [0.056, 0.054, -0.012], sobe: 0.14, ol: [0.42, 0.85], risco: [0.047, 0.0062] }} />
  <Orelhas lod={lod} o={{ x: 0.558, y: -0.1, s: [0.08, 0.225, 0.165], abano: 0.42, lobo: 0.1 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, proprio: proprio(ROSTO) } });
