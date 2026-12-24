// A PROFESSORA DE GINÁSTICA · dá xadrez e torce como se fosse final. Andréa Beltrão (o maxilar e o riso inteiro), Marieta Severo (a maçã larga, a sobrancelha que voa), Drica Moraes (o olho que acende e o riso de dente grande).
// Nenhuma é ela. Misturadas, viram quem já está comemorando antes do lance: tudo no rosto aponta para cima, até o queixo.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { gau } from "../panos";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const casca = cabeca({ l: 0.99, cima: 1, baixo: 1.09, z: 0.99, fino: 0.3, de: 0.0, quina: 0.62, maca: [0.022, -0.1], queixo: [0.034, -0.92, 0.22], furo: 0.016, temp: 0.018, abre: 0.06 });
/** losango: a maçã é o ponto mais largo. De vergonha, a bochecha enche de ar */
const forma: Forma = (x, y, z, p, o) => { casca(x, y, z, p, o); const el = Math.asin(cl(y, -1, 1)), az = Math.abs(Math.atan2(x, z)); o[0] *= 1 + 0.04 * gau(el + 0.13, 0.17) + 0.1 * pesos(p).ve * gau(el + 0.5, 0.24) * sm(2.1, 1.5, az); if (y < -0.9) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, p, u); o[1] = mix(o[1], u[1] + cl(p.mo) * 0.06 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.9, -0.995, y)); } /* embaixo do queixo todas as voltas chegam na mesma altura: sem furo no polo */ };
export const ROSTO: Rosto = {
  olho: { th: 0.316, w: 0.092, h: 0.102, ci: 0.016, co: -0.014, pico: 0.12, cheio: 0.86, fundo: 0.62, fcheio: 0.8, irx: 0.066, iry: 0.09, ix: 0, cor: "#93a03a", lc: 0.027, lb: 0.006, rabo: [0.02, -0.014], cil: [[0.76, 0.042, 1.0], [0.98, 0.05, 0.55]], vinco: [0.014, 0.0075], feliz: [0.95, -0.2] },
  sobr: { l: 0.172, g: [0.03, 0.036, 0.01], arco: 0.036, pico: 0.62, y: -0.163, x: 0.012, cai: 0.17, cor: "#3a1d14", mov: 0.34, d: { y: -0.169, cai: 0.11 } },
  boca: { w: 1.22, lw: 0.026, afina: 0.5, arco: -0.002, labio: [0.05, 0.045, 0.009], dente: { h: 2.1, n: 8 } },
  linhas: [
    { par: true, w: 0.0075, p: [[0.62, 0.005], [0.69, -0.012], [0.76, -0.038]], q: (f) => 0.3 + 0.6 * f.boch }, { par: true, w: 0.0075, p: [[0.62, 0.034], [0.7, 0.032], [0.77, 0.018]], q: (f) => 0.25 + 0.65 * f.boch }, // rugas de sol
    { par: true, w: 0.0085, p: [[0.34, 0.17], [0.46, 0.21], [0.51, 0.27]], q: (f) => 1.1 * f.boch - 0.25 },
    { w: 0.011, p: [[0, 0.414], [0.002, 0.427], [0, 0.44]] }, // o furo do queixo
    { par: true, w: 0.009, p: [[0.04, -0.03], [0.034, -0.075], [0.055, -0.11]], q: (f, w) => w.ra },
  ],
  rubor: [0.68, 0.16, 0.11, 0.055, 0.32],
  jeito: (c, w) => { const feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - 0.7 * w.te);
    // parada ela já sorri, de boca fechada
    c.mc += 0.66 * calma; c.ms += 0.1 * calma; c.boch = Math.max(feliz, 0.35 * calma);
    // o sorriso traz todos os dentes
    const abre = feliz * (1 - w.gar); vai(c, "mo", 0.34, abre); vai(c, "te", 0.7, feliz); vai(c, "mc", 0.98, feliz); vai(c, "mw", 0.84, abre); vai(c, "lb", 0.36, feliz * sm(0.1, 0.4, c.o0)); c.b0 += 0.2 * feliz; c.b1 += 0.28 * feliz; c.li *= 1 - 0.8 * abre; vai(c, "la", -0.4, abre);
    // susto animado: quase gol
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0.66, w.su); vai(c, "mr", 0.35, w.su); vai(c, "mw", 0.72, w.su); vai(c, "mc", 0.75, w.su); vai(c, "te", 0.12, w.su); vai(c, "b0", 0.85, w.su); vai(c, "b1", 1, w.su); vai(c, "a0", 0.3, w.su); vai(c, "a1", 0.3, w.su);
    // raiva de técnica: dente com dente e o olho aceso
    vai(c, "mo", 0.36, w.ra); vai(c, "te", 0.95, w.ra); vai(c, "mw", 0.86, w.ra); vai(c, "mc", -0.18, w.ra); vai(c, "ms", 0, w.ra); vai(c, "a0", -1.2, w.ra); vai(c, "a1", -1.1, w.ra); vai(c, "b0", -1.1, w.ra); vai(c, "b1", -1.1, w.ra); vai(c, "la", 0.55, w.ra); vai(c, "o0", 0.95, w.ra); vai(c, "o1", 0.95, w.ra);
    // mentira («foi quase!»): o sorriso é o mesmo; uma sobrancelha despenca e a outra foge
    vai(c, "mo", 0.24, w.me); vai(c, "te", 0.7, w.me); vai(c, "mc", 0.95, w.me); vai(c, "mw", 0.8, w.me); vai(c, "ms", 0, w.me); vai(c, "gx", -0.35, w.me); vai(c, "o0", 0.92, w.me); vai(c, "o1", 1.12, w.me); vai(c, "b0", -0.9, w.me); vai(c, "a0", 0.6, w.me); vai(c, "b1", 1, w.me); vai(c, "a1", -0.1, w.me);
    // vergonha: enche a bochecha de ar e olha para o lado
    vai(c, "gx", 0.95, w.ve); vai(c, "gy", 0.05, w.ve); vai(c, "o0", 0.92, w.ve); vai(c, "o1", 0.92, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mw", 0.24, w.ve); vai(c, "mc", -0.2, w.ve); vai(c, "ms", 0, w.ve); vai(c, "puff", 1, w.ve); vai(c, "a0", 0.7, w.ve); vai(c, "a1", 0.7, w.ve); },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.8 * w.ra} n={{ y: -0.1, p: [0.08, 0.36, 0.104], osso: [[0.155, 0.009, 0], [0.11, 0.015, 0.02], [0.06, 0.02, 0.046], [0.01, 0.026, 0.074], [-0.024, 0.034, 0.094], [-0.046, 0.03, 0.086], [-0.056, 0.018, 0.044], [-0.048, 0.01, 0]], aresta: 0.7, asa: [0.036, 0.032, -0.026], ol: [0.3, 0.85], risco: [0.029, 0.0058] }} />
  <Orelhas lod={lod} o={{ x: 0.512, y: -0.07, s: [0.08, 0.205, 0.155], abano: 0.4 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, blush: 0, bags: 0, pesada: undefined, wr: false, lashes: false, nose: undefined, pinta: undefined, proprio: proprio(ROSTO) } });
