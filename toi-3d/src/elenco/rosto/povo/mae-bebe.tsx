// A MÃE DO BEBÊ · 30; não dorme desde março, e acha lindo. Marjorie Estiano (o olho), Maria Rita (a boca), Vanessa da Mata (o rosto comprido).
// Nenhuma é ela. Misturadas, viram quem cochila em pé: um olho sempre mais fechado que o outro, e a marca do travesseiro que nunca deu tempo de sumir.
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { cl, mix, sm } from "../../../v4/num";
import { TAPA } from "../../turma-corpo";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

const DOBRA = "#efa3b6";
export const ROSTO: Rosto = {
  olho: { th: 0.318, y: 0.004, w: 0.096, h: 0.108, ci: -0.004, co: 0.032, pico: -0.14, cheio: 0.9, fundo: 0.72, fcheio: 0.85, irx: 0.071, iry: 0.095, ix: -0.02, cor: "#a5774a", lc: 0.024, lb: 0.004, capuz: 0.16, vinco: [0.016, 0.0095], saco: [0.03, 0.01, 0.85], feliz: [0.8, 0.55], d: { h: 0.1 } },
  sobr: { l: 0.15, g: [0.022, 0.025, 0.008], arco: 0.02, pico: 0.4, y: -0.158, x: -0.006, cai: 0.32, cor: "#6d3616", mov: 0.8, d: { y: -0.164 } },
  boca: { w: 0.68, lw: 0.024, afina: 0.5, arco: 0.012, y: 0.002, labio: [0.036, 0.026, 0.009], canto: [0.022, 0], dente: { h: 1, n: 7 } },
  linhas: [
    { w: 0.0095, cor: DOBRA, p: [[-0.94, 0.09], [-0.8, 0.15], [-0.72, 0.235]] }, { w: 0.008, cor: DOBRA, p: [[-0.86, 0.19], [-0.76, 0.22], [-0.64, 0.225]] }, // o travesseiro
  ],
  rubor: [0.68, 0.19, 0.1, 0.055, 0.26],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve);
    // parada: a pálpebra pesa, um lado mais, e a boca sorri para alguém que está no colo
    const viu = Math.max(w.su, w.me, sm(1.04, 1.12, Math.min(c.o0, c.o1))); c.o0 *= 1 - 0.22 * (1 - viu); c.o1 *= 1 - 0.34 * (1 - viu); c.mc += 0.46 * calma; c.gy -= 0.18 * calma; c.boch = feliz;
    // sorri fechando os olhos, e quase aproveita para dormir
    const some = sm(0.7, 0.9, feliz) * (1 - w.su); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.8, some)); c.mw *= 1 + 0.12 * feliz; c.mo *= 1 - 0.45 * w.gar; c.a0 += 0.2 * feliz; c.a1 += 0.2 * feliz;
    // susto: acordou
    vai(c, "shk", 0.36, w.su); vai(c, "o0", 1.26, w.su); vai(c, "o1", 1.26, w.su); vai(c, "mo", 0.2, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.4, w.su); vai(c, "b0", 1.1, w.su); vai(c, "b1", 1.1, w.su); vai(c, "a0", 0.35, w.su); vai(c, "a1", 0.35, w.su);
    // raiva em voz baixa, para não acordar ninguém: dente cerrado, boca pequena
    vai(c, "mo", 0.2, w.ra * cala); vai(c, "te", 0.9, w.ra * cala); vai(c, "mw", 0.6, w.ra * cala); vai(c, "mc", -0.3, w.ra); vai(c, "la", 0.55, w.ra); vai(c, "o0", 0.8, w.ra); vai(c, "o1", 0.7, w.ra); vai(c, "a0", -1.25, w.ra); vai(c, "a1", -1.25, w.ra); vai(c, "b0", -0.35, w.ra); vai(c, "b1", -0.35, w.ra);
    // mentira («dormi, sim»): um olho arregalado à força, o outro já caindo
    vai(c, "o0", 1.14, w.me); vai(c, "o1", 0.44, w.me); vai(c, "gx", 0.0, w.me); vai(c, "gy", 0, w.me); vai(c, "b0", 1.05, w.me); vai(c, "b1", 0.0, w.me); vai(c, "a0", -0.35, w.me); vai(c, "a1", 0.35, w.me); vai(c, "mc", 1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.78, w.me);
    // vergonha: olha para baixo, a boca encolhe no canto
    vai(c, "gx", 0.6, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.62, w.ve); vai(c, "o1", 0.56, w.ve); vai(c, "mv", 0.0, w.ve); vai(c, "mc", 0.3, w.ve); vai(c, "ms", 0.6, w.ve); vai(c, "mw", 0.4, w.ve); vai(c, "a0", 0.45, w.ve); vai(c, "a1", 0.45, w.ve); vai(c, "b0", 0.35, w.ve); vai(c, "b1", 0.35, w.ve);
    // tédio: está dormindo
    c.o0 *= 1 - 0.3 * w.te * calma; c.o1 *= 1 - 0.45 * w.te * calma; c.mo = Math.max(c.mo, 0.09 * w.te * calma); vai(c, "mr", 1, w.te * calma * cala);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO);
const casca = cabeca({ l: 0.94, cima: 1.01, baixo: 1.065, z: 0.97, fino: 0.2, de: 0.2, boch: [0.014, -0.46, 0.4], queixo: [0.012, -1.05, 0.36], abre: 0.05 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.05 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.108, p: [0.066, 0.34, 0.09], osso: [[0.14, 0.008, 0], [0.09, 0.013, 0.016], [0.04, 0.018, 0.036], [-0.006, 0.026, 0.062], [-0.036, 0.029, 0.074], [-0.054, 0.019, 0.044], [-0.048, 0.01, 0]], aresta: 0.85, asa: [0.026, 0.026, -0.03], ol: [0.3, 0.85], risco: [0.026, 0.0056] }} />
  {TAPA.has(d?.hair as string) ? null : <Orelhas lod={lod} o={{ x: 0.482, y: -0.06, s: [0.07, 0.205, 0.145], abano: 0.36 }} />}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
