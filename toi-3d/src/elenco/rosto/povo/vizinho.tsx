// O VIZINHO · 52; rega a planta dos outros e acha que ninguém viu. Toquinho (o olho manso), Renato Teixeira (a sobrancelha que escuta), Moacyr Franco (o riso que pede desculpa).
// Nenhum é ele. É o adulto que vários filmes vestem: a cor da sobrancelha e do bigode vem da ficha de quem usa (`face.brow`, `face.stache`; sem `stache`, sem bigode).
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, rnd, sm } from "../../../v4/num";
import { Frente, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { Pelos } from "./dorry";

const forma = cabeca({ l: 0.985, cima: 1.0, baixo: 1.07, z: 0.99, fino: 0.08, de: 0.3, quina: 0.22, boch: [0.03, -0.44, 0.5], queixo: [0.02, -0.98, 0.34], abre: 0.06 });
export const ROSTO: Rosto = {
  olho: { th: 0.325, y: 0.0, w: 0.092, h: 0.112, ci: 0.004, co: 0.016, pico: -0.02, cheio: 0.95, fundo: 0.85, fcheio: 0.92, irx: 0.076, iry: 0.106, ix: 0, cor: "#5f8f4a", lc: 0.027, lb: 0, capuz: 0.1, feliz: [1.0, 0.32], saco: [0.024, 0.007, 0.25] },
  sobr: { l: 0.17, g: [0.034, 0.042, 0.016], arco: 0.026, pico: 0.45, y: -0.158, x: 0.004, cai: 0.2, cor: "ficha", tipo: "lisa", mov: 0.8, d: { y: -0.168, cai: 0.24 } },
  boca: { w: 0.9, lw: 0.027, afina: 0.45, y: 0.034, canto: [0.028, 0], labio: [0.04, 0.03, 0.008], dente: { h: 1.05, n: 7 } },
  linhas: [{ par: true, w: 0.0075, p: [[0.62, 0.02], [0.69, 0.012], [0.75, -0.006]], q: (f) => 0.3 + 0.7 * f.boch }, { par: true, w: 0.0075, p: [[0.62, 0.05], [0.7, 0.054], [0.77, 0.05]], q: (f) => f.boch }],
  rubor: [0.72, 0.18, 0.11, 0.065, 0.42],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: escuta, com meio sorriso
    c.mc += 0.5 * calma; c.ms -= 0.22 * calma; c.b0 += 0.12 * calma; c.boch = Math.max(c.boch, 0.25 * calma);
    // sorriso: bom dia para quem sobe
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.24 * abre); c.te = Math.max(c.te, 0.7 * w.ri * (c.te > 0.74 ? 0 : 1)); vai(c, "mw", 0.76, abre); vai(c, "lb", 0.38, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o0", 0.84, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o1", 0.8, w.ri * sm(0.1, 0.4, c.o1)); c.b0 += 0.15 * w.ri; c.b1 += 0.35 * w.ri; c.mo *= 1 - 0.25 * w.gar;
    // susto: o regador caiu
    vai(c, "shk", 0.35, w.su); vai(c, "o0", 1.32, w.su); vai(c, "o1", 1.32, w.su); vai(c, "mo", 0.34, w.su); vai(c, "mr", 0.8, w.su); vai(c, "mw", 0.56, w.su); vai(c, "mc", -0.2, w.su);
    // raiva: fecha a boca e arruma a planta
    vai(c, "mc", -0.5, ra); vai(c, "mw", 0.66, ra); vai(c, "o0", 0.66, ra); vai(c, "o1", 0.66, ra); vai(c, "la", 0.75, ra); vai(c, "a0", -0.85, ra); vai(c, "a1", -0.85, ra); vai(c, "b0", -0.5, ra); vai(c, "b1", -0.5, ra);
    // mentira («que planta?»): olha para cima e assobia por dentro
    vai(c, "gx", 0.95, w.me); vai(c, "gy", 0.95, w.me); vai(c, "mc", 0.35, w.me); vai(c, "ms", -0.35, w.me); vai(c, "mw", 0.55, w.me); vai(c, "b0", 0.35, w.me); vai(c, "b1", 1.05, w.me); vai(c, "a0", 0.3, w.me);
    // vergonha: a boca foge para um lado
    vai(c, "gx", -0.55, w.ve); vai(c, "gy", -0.8, w.ve); vai(c, "o0", 0.66, w.ve); vai(c, "o1", 0.66, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.35, w.ve); vai(c, "ms", 0.8, w.ve); vai(c, "mw", 0.46, w.ve); vai(c, "a0", 0.75, w.ve); vai(c, "a1", 0.75, w.ve); },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), lev = 0.07 * w.ri + 0.05 * w.su - 0.05 * w.ra, bg = d?.face.stache;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.7 * w.ra} n={{ y: -0.112, p: [0.112, 0.098, 0.128], asa: [0.05, 0.05, -0.014], sobe: 0.16, ol: [0.5, 0.88], risco: [0.034, 0.006] }} />
    <Orelhas lod={lod} o={{ x: 0.5, y: -0.07, s: [0.085, 0.24, 0.17], abano: 0.5, lobo: 0.09 }} />
    {/* bigode de escova, curto e um pouco torto de tanto rir */}
    {bg ? <Frente p={p}><Pelos forma={forma} p={p} az={az} lod={lod} cor={bg} sx={sx} ol={0.4} fios={(s) => [0, 1].flatMap((k) => Array.from({ length: 5 }, (_, j) => { const u = j / 4, a0 = 0.02 + 0.05 * j + 0.022 * k, topo = -0.36 - 0.05 * u + 0.012 * k, fio = -0.49 - 0.055 * u * u + 0.02 * k + 0.014 * (rnd(j * 7 + k * 11 + s) - 0.5) + lev * u; return { cor: bg, w: 0.064, th: 0.046, ini: 0.8, pico: 0.35, fim: 0.25, cam: (q) => [a0 + (0.02 + 0.11 * u) * q, topo + (fio - topo) * q ** 0.9 + lev * u * 0.5, 0.024 + 0.014 * k + 0.024 * Math.sin(q * 2.2) - 0.008 * u] as V3 }; }))} /></Frente> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
