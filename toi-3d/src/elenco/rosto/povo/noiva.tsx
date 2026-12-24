// A NOIVA · 29; ri de nervoso desde as seis da manhã. Leila Diniz (o riso solto), Gal Costa (a boca), Taís Araújo (a maçã do rosto).
// Nenhuma é ela. É a moça que vários filmes vestem: a cor da sobrancelha vem da ficha de quem usa (`face.brow`).
import React from "react";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { cl, mix, sm } from "../../../v4/num";
import { TAPA } from "../../turma-corpo";
import { Forma, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";

export const ROSTO: Rosto = {
  olho: { th: 0.325, y: 0.0, w: 0.098, h: 0.132, ci: 0.01, co: -0.004, pico: 0.12, cheio: 0.96, fundo: 0.8, fcheio: 0.95, irx: 0.08, iry: 0.114, ix: -0.02, cor: "#3f8f8a", lc: 0.026, lb: 0, rabo: [0.018, -0.006], feliz: [1.05, 0.2] },
  sobr: { l: 0.145, g: [0.02, 0.027, 0.01], arco: 0.032, pico: 0.56, y: -0.192, x: 0.004, cai: 0.04, cor: "ficha", mov: 0.9, d: { y: -0.2 } },
  boca: { w: 0.92, lw: 0.024, afina: 0.5, arco: 0.002, y: -0.002, labio: [0.038, 0.026, 0.008], canto: [0.024, 0], dente: { h: 1, n: 7 } },
  rubor: [0.7, 0.17, 0.13, 0.075, 0.62],
  jeito: (c, w) => { const p0 = sm(0.04, 0.3, c.o0), p1 = sm(0.04, 0.3, c.o1), cala = 1 - sm(0.08, 0.3, c.mo), feliz = w.ri * (1 - w.ve), calma = (1 - feliz) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * (1 - cl(-2 * c.fe)) * (1 - sm(0.1, 0.5, c.mv)) * (1 - sm(0.2, 0.6, c.mr));
    // parada: segura o riso, e uma sobrancelha entrega
    const viu = Math.max(w.su, w.me, sm(1.04, 1.12, Math.min(c.o0, c.o1))); c.mc += 0.75 * calma; c.ms += 0.18 * calma; c.b1 += 0.2 * calma; c.boch = Math.max(feliz, 0.45 * calma); void viu;
    // sorri fechando os olhos
    const some = sm(0.7, 0.9, feliz) * (1 - w.su); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.8, some)); c.mw *= 1 + 0.12 * feliz; c.mo *= 1 - 0.45 * w.gar; c.a0 += 0.2 * feliz; c.a1 += 0.2 * feliz;
    // susto: o buquê voou
    vai(c, "shk", 0.36, w.su); vai(c, "o0", 1.26, w.su); vai(c, "o1", 1.26, w.su); vai(c, "mo", 0.2, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.4, w.su); vai(c, "te", 0, w.su); vai(c, "b0", 1.1, w.su); vai(c, "b1", 1.1, w.su); vai(c, "a0", 0.35, w.su); vai(c, "a1", 0.35, w.su);
    // raiva: dente cerrado, sorriso para a foto
    vai(c, "mo", 0.2, w.ra * cala); vai(c, "te", 0.9, w.ra * cala); vai(c, "mw", 0.6, w.ra * cala); vai(c, "mc", -0.3, w.ra); vai(c, "la", 0.55, w.ra); vai(c, "o0", 0.8, w.ra); vai(c, "o1", 0.7, w.ra); vai(c, "a0", -1.25, w.ra); vai(c, "a1", -1.25, w.ra); vai(c, "b0", -0.35, w.ra); vai(c, "b1", -0.35, w.ra);
    // mentira («não estou nervosa»): um olho aberto demais
    vai(c, "o0", 1.14, w.me); vai(c, "o1", 0.44, w.me); vai(c, "gx", 0.0, w.me); vai(c, "gy", 0, w.me); vai(c, "b0", 1.05, w.me); vai(c, "b1", 0.0, w.me); vai(c, "a0", -0.35, w.me); vai(c, "a1", 0.35, w.me); vai(c, "mc", 1, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.78, w.me);
    // vergonha: olha para baixo, a boca encolhe no canto
    vai(c, "gx", 0.6, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.62, w.ve); vai(c, "o1", 0.56, w.ve); vai(c, "mv", 0.0, w.ve); vai(c, "mc", 0.3, w.ve); vai(c, "ms", 0.6, w.ve); vai(c, "mw", 0.4, w.ve); vai(c, "a0", 0.45, w.ve); vai(c, "a1", 0.45, w.ve); vai(c, "b0", 0.35, w.ve); vai(c, "b1", 0.35, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO);
const casca = cabeca({ l: 0.965, cima: 1.0, baixo: 1.05, z: 0.98, fino: 0.16, de: 0.35, maca: [0.022, -0.26], boch: [0.026, -0.42, 0.45], queixo: [0.016, -1.05, 0.34], abre: 0.05 });
/** a cabeça obedece à cara dela, não à pedida; embaixo do queixo todas as voltas chegam na mesma altura */
let ult: Pose | null = null, chave = 0, viva: Pose;
const forma: Forma = (x, y, z, p, o) => { const k = p.mo * 7 + p.mc * 13 + p.la * 31 + p.blush * 57 + p.me * 101 + p.shk * 211 + p.o0 * 3; if (p !== ult || k !== chave) { ult = p; chave = k; viva = { ...p, ...jeito(p) } as Pose; } casca(x, y, z, viva, o); if (y < -0.82) { const u = [0, 0, 0], zf = Math.sqrt(1 - Math.min(1, y * y)) + 1e-6; casca(0, y, zf, viva, u); o[1] = mix(o[1], u[1] + cl(viva.mo) * 0.05 * (cl(zf + 0.4) - cl(z + 0.4)), sm(-0.82, -0.995, y)); } };
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.108, p: [0.09, 0.078, 0.092], sobe: 0.22, ol: [0.45, 0.85], risco: [0.024, 0.0056] }} />
  {TAPA.has(d?.hair as string) ? null : <Orelhas lod={lod} o={{ x: 0.482, y: -0.06, s: [0.07, 0.205, 0.145], abano: 0.36 }} />}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
