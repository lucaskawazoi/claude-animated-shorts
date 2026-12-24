// A CORREDORA · 28; corre contra ela mesma, e está perdendo por dois segundos. Rebeca Andrade (o sorriso), Daiane dos Santos (o foco), Maurren Maggi (a maçã do rosto).
// Nenhuma é ela. Misturadas, viram quem olha para um ponto que ninguém mais vê: tudo no rosto é reto e aponta para a frente, e a boca fica aberta um dedo, buscando ar.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { cl, mix, sm } from "../../../v4/num";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.325, y: 0.002, w: 0.114, h: 0.088, ci: 0.016, co: -0.022, pico: 0.2, cheio: 0.74, fundo: 0.6, fcheio: 0.7, irx: 0.066, iry: 0.088, ix: -0.06, cor: "#6a4128", lc: 0.03, lb: 0.005, rabo: [0.022, -0.014], feliz: [0.7, -0.3] },
  sobr: { l: 0.186, g: [0.024, 0.032, 0.012], arco: 0.014, pico: 0.68, y: -0.142, x: 0.006, cai: -0.17, cor: "#15121f", mov: 0.8, e: { y: -0.146 } },
  boca: { w: 0.94, lw: 0.024, afina: 0.45, arco: 0.01, y: 0.006, labio: [0.044, 0.034, 0.009], dente: { h: 1.9, n: 8 }, gengiva: 0.2 },
  linhas: [
    { par: true, w: 0.0105, p: [[0.56, 0.2], [0.62, 0.235], [0.6, 0.285]], q: (f) => 1.2 * f.boch - 0.1 }, // a covinha comprida
    { par: true, w: 0.0085, p: [[0.045, -0.05], [0.036, -0.09], [0.05, -0.12]], q: (f, w) => w.ra },
  ],
  rubor: [0.82, 0.12, 0.12, 0.05, 0.5],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: respira pela boca e não tira o olho da linha
    c.mo = Math.max(c.mo, 0.13 * calma); vai(c, "mr", 0.45, calma * cala); c.te = Math.max(c.te, 0.4 * calma); c.mc += 0.16 * calma; c.o0 *= 1 - 0.1 * calma; c.o1 *= 1 - 0.1 * calma; c.la += 0.12 * calma; c.boch = feliz;
    // o sorriso é o pódio inteiro
    c.mo = Math.max(c.mo, 0.42 * feliz + 0.2 * w.gar); c.te = Math.max(c.te, 0.7 * feliz); vai(c, "mc", 1, feliz); vai(c, "mw", 0.98, feliz); vai(c, "lb", 0.4, feliz * sm(0.1, 0.4, c.o0)); c.li *= 1 - 0.6 * feliz; c.b0 += 0.3 * feliz; c.b1 += 0.3 * feliz;
    // susto: viu o cronômetro
    vai(c, "shk", 0.34, w.su); vai(c, "o0", 1.24, w.su); vai(c, "o1", 1.24, w.su); vai(c, "mo", 0.5, w.su); vai(c, "mr", 0.6, w.su); vai(c, "mw", 0.6, w.su); vai(c, "te", 0.3, w.su); vai(c, "b0", 0.9, w.su); vai(c, "b1", 0.9, w.su); vai(c, "a0", 0.35, w.su); vai(c, "a1", 0.35, w.su);
    // raiva: última volta. Dente com dente, sopro pelo nariz
    vai(c, "mo", 0.34, w.ra * cala); vai(c, "te", 0.95, w.ra * cala); vai(c, "mw", 0.8, w.ra * cala); vai(c, "mc", -0.32, w.ra); vai(c, "ms", 0, w.ra); vai(c, "la", 0.7, w.ra); vai(c, "o0", 0.78, w.ra); vai(c, "o1", 0.78, w.ra); vai(c, "a0", -0.75, w.ra); vai(c, "a1", -0.75, w.ra); vai(c, "b0", -0.7, w.ra); vai(c, "b1", -0.7, w.ra);
    // mentira («nem cansei»): fecha a boca, e a bochecha entrega
    vai(c, "mo", 0, w.me); vai(c, "mc", 0.6, w.me); vai(c, "mw", 0.42, w.me); vai(c, "ms", 0, w.me); c.puff = Math.max(c.puff, 1.0 * w.me); vai(c, "gx", -0.8, w.me); vai(c, "gy", 0.8, w.me); vai(c, "o0", 1.06, w.me); vai(c, "o1", 1.06, w.me); vai(c, "b0", 0.9, w.me); vai(c, "b1", 0.9, w.me); vai(c, "a0", 0.55, w.me); vai(c, "a1", 0.55, w.me); c.blush = Math.max(c.blush, 0.35 * w.me);
    // vergonha: coça o olhar no chão, sorriso de um lado
    vai(c, "gx", -0.7, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.74, w.ve); vai(c, "o1", 0.74, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.35, w.ve); vai(c, "ms", -0.7, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.85, w.ve); vai(c, "a1", 0.85, w.ve); vai(c, "b0", 0.3, w.ve); vai(c, "b1", 0.3, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO);
const casca = cabeca({ l: 0.94, cima: 1, baixo: 1.045, z: 0.98, fino: 0.32, de: 0.24, quina: 0.3, maca: [0.036, -0.14], cova: [0.028, -0.5], queixo: [0.024, -1.0, 0.24], abre: 0.06 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.06 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={1.2 * w.ra} n={{ y: -0.104, p: [0.09, 0.26, 0.09], osso: [[0.09, 0.009, 0], [0.052, 0.018, 0.018], [0.016, 0.03, 0.044], [-0.014, 0.042, 0.074], [-0.036, 0.04, 0.072], [-0.052, 0.026, 0.038], [-0.047, 0.012, 0]], aresta: 0.85, asa: [0.034, 0.038, -0.022], ol: [0.32, 0.85], risco: [0.034, 0.006] }} />
  <Orelhas lod={lod} o={{ x: 0.482, y: -0.05, s: [0.066, 0.185, 0.14], abano: 0.26 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
