// O MOTORISTA · olha todo mundo pelo espelho e sabe onde cada um desce. Antônio Fagundes (o queixo com furo), Milton Gonçalves (a testa e a calma), Jorge Aragão (o olho que ri sozinho).
// Nenhum é ele. O que ficou é um maxilar de poltrona, quadrado e macio, com um bigode reto como a faixa da rua.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, rnd, sm } from "../../../v4/num";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { Pelos } from "./dorry";

const forma = cabeca({ l: 1.015, cima: 1.0, baixo: 1.06, z: 1, fino: 0.0, de: 0.2, quina: 0.66, boch: [0.016, -0.36, 0.5], queixo: [0.022, -0.92, 0.36], furo: 0.026, testa: 0.014, abre: 0.06 });
export const ROSTO: Rosto = {
  olho: { th: 0.33, y: 0.0, w: 0.094, h: 0.108, ci: 0.0, co: 0.0, pico: 0.05, cheio: 0.95, fundo: 0.95, fcheio: 0.92, irx: 0.08, iry: 0.11, ix: 0, cor: "#8a4a22", lc: 0.03, lb: 0.008, feliz: [1.05, 0.3], saco: [0.024, 0.0075, 0.35], e: { h: 0.104 } },
  sobr: { l: 0.2, g: [0.046, 0.054, 0.026], arco: 0.016, pico: 0.55, y: -0.142, x: 0.004, cai: 0.05, cor: "#2a2140", tipo: "lisa", mov: 0.55, d: { y: -0.15, cai: 0.1 } },
  boca: { w: 1.02, lw: 0.028, afina: 0.4, y: 0.07, canto: [0.028, 0], labio: [0.042, 0.034, 0.009], dente: { h: 1.2, n: 7 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.63, 0.012], [0.7, 0.0], [0.77, -0.022]], q: (f) => 0.55 + 0.45 * f.boch }, { par: true, w: 0.0085, p: [[0.63, 0.044], [0.71, 0.046], [0.79, 0.038]], q: (f) => 0.6 + 0.4 * f.boch }, { par: true, w: 0.0075, p: [[0.62, 0.074], [0.69, 0.088], [0.76, 0.094]], q: (f) => f.boch },
    { par: true, w: 0.0085, p: [[0.44, 0.19], [0.53, 0.25], [0.53, 0.33]], q: (f) => 0.35 + 0.65 * f.boch },
    { w: 0.014, p: [[0, 0.41], [0.003, 0.43], [0, 0.452]] }, // o furo do queixo
  ],
  rubor: [0.74, 0.18, 0.1, 0.06, 0.26],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: o olho ri antes da boca
    c.mc += 0.62 * calma; c.ms += 0.2 * calma; c.lb = Math.max(c.lb, 0.2 * calma); c.o0 *= 1 - 0.1 * calma; c.o1 *= 1 - 0.1 * calma; c.b1 += 0.14 * calma; c.boch = Math.max(c.boch, 0.3 * calma);
    // sorriso: bom dia para quem sobe
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.24 * abre); c.te = Math.max(c.te, 0.7 * w.ri * (c.te > 0.74 ? 0 : 1)); vai(c, "mw", 0.76, abre); vai(c, "lb", 0.38, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o0", 0.84, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o1", 0.8, w.ri * sm(0.1, 0.4, c.o1)); c.b0 += 0.15 * w.ri; c.b1 += 0.35 * w.ri; c.mo *= 1 - 0.25 * w.gar;
    // susto: freada
    vai(c, "shk", 0.35, w.su); vai(c, "o0", 1.32, w.su); vai(c, "o1", 1.32, w.su); vai(c, "mo", 0.34, w.su); vai(c, "te", 1, w.su * 0.95); vai(c, "mr", 0, w.su); vai(c, "mw", 0.86, w.su); vai(c, "mc", -0.35, w.su);
    // raiva: respira fundo e não buzina
    vai(c, "mc", -0.5, ra); vai(c, "mw", 0.66, ra); vai(c, "o0", 0.66, ra); vai(c, "o1", 0.66, ra); vai(c, "la", 0.75, ra); vai(c, "a0", -0.85, ra); vai(c, "a1", -0.85, ra); vai(c, "b0", -0.5, ra); vai(c, "b1", -0.5, ra);
    // mentira («já estou chegando»): confere o espelho
    vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.95, w.me); vai(c, "mc", 0.35, w.me); vai(c, "ms", -0.35, w.me); vai(c, "mw", 0.55, w.me); vai(c, "b0", 0.35, w.me); vai(c, "b1", 1.05, w.me); vai(c, "a0", 0.3, w.me);
    // vergonha: coça o bigode com o lábio
    vai(c, "gx", -0.55, w.ve); vai(c, "gy", -0.8, w.ve); vai(c, "o0", 0.66, w.ve); vai(c, "o1", 0.66, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.35, w.ve); vai(c, "ms", 0.8, w.ve); vai(c, "mw", 0.46, w.ve); vai(c, "a0", 0.75, w.ve); vai(c, "a1", 0.75, w.ve); },
};
const jeito = cara(ROSTO), PR = ["#40365e", "#2f2748"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), lev = 0.08 * w.ri + 0.06 * w.su - 0.07 * w.ra - 0.05 * w.ve;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.9 * w.ra} n={{ y: -0.102, p: [0.13, 0.106, 0.128], asa: [0.066, 0.064, -0.018], sobe: 0.1, ol: [0.55, 0.88], risco: [0.04, 0.0062] }} />
    <Orelhas lod={lod} o={{ x: 0.52, y: -0.06, s: [0.08, 0.21, 0.16], abano: 0.42 }} />
    {/* bigode reto e cheio: pelos curtos penteados para fora, aparados embaixo na mesma linha */}
    <Pelos forma={forma} p={p} az={az} lod={lod} cor={PR[0]} sx={sx} ol={0.4} fios={(s) => [0, 1].flatMap((k) => Array.from({ length: 6 }, (_, j) => { const u = j / 5, a0 = 0.025 + 0.056 * j + 0.025 * k, topo = -0.37 - 0.085 * u * u + 0.012 * k, fio = -0.535 - 0.012 * u + 0.022 * k + 0.012 * (rnd(j * 5 + k * 13 + s) - 0.5) + lev * u; return { cor: PR[(j + k) % 2], w: 0.066, th: 0.05, ini: 0.8, pico: 0.35, fim: 0.3, cam: (q) => [a0 + (0.03 + 0.09 * u) * q, topo + (fio - topo) * q ** 0.9 + lev * u * 0.5, 0.026 + 0.014 * k + 0.026 * Math.sin(q * 2.2) - 0.008 * u] as V3 }; }))} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
