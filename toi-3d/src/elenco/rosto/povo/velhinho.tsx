// O VELHINHO · oitenta e quatro anos, dorme sentado; acorda, diz a verdade e dorme de novo. Oscar Niemeyer (a pálpebra que já viu tudo pronto), Mário Lago (o riso miúdo, de canto), Cartola (o nariz largo e calmo que segura os óculos).
// Nenhum é ele. Misturados, viram uma uva-passa de óculos: murchou, enrugou e ficou mais doce. A boca foi morar lá dentro e a sobrancelha cresceu para compensar.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, rnd, sm } from "../../../v4/num";
import { gau } from "../../panos";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { Fios, polo } from "./velho";

const base = cabeca({ l: 0.965, cima: 0.985, baixo: 0.955, z: 0.985, fino: 0.16, de: 0.1, quina: 0.42, boch: [0.044, -0.66, 0.28], cova: [0.046, -0.24], queixo: [0.02, -0.9, 0.24], papo: 0.02, temp: 0.014, abre: 0.05 });
/** a boca afunda e o queixo vem para a frente: não tem dente segurando */
const forma = polo((x, y, z, p, o) => { base(x, y, z, p, o); if (z > 0) { const az = Math.atan2(x, z), e = Math.asin(cl(y, -1, 1)); o[2] += 0.034 * gau(az, 0.3) * gau(e + 0.94, 0.17) - 0.03 * gau(az, 0.34) * gau(e + 0.6, 0.12) * (1 - cl(2 * p.mo)); } });
export const ROSTO: Rosto = {
  olho: { th: 0.318, y: 0.004, w: 0.086, h: 0.092, ci: 0.006, co: 0.014, pico: -0.05, cheio: 0.92, fundo: 0.72, fcheio: 0.85, irx: 0.062, iry: 0.084, ix: 0, cor: "#6d93bb", lc: 0.026, lb: 0.007, capuz: 0.26, vinco: [0.016, 0.0095], saco: [0.024, 0.0095, 0.9], feliz: [0.85, 0.45], d: { h: 0.096 } },
  sobr: { l: 0, g: [0, 0, 0], arco: 0, pico: 0.5, y: 0, cor: "#fff" }, // a dele é comprida, embaixo
  fio: { l: 0.21, g: [0.04, 0.052, 0.012], arco: 0.03, pico: 0.35, y: -0.172, x: 0.01, cai: 0.16, cor: "#ece6f0", tipo: "tufo" },
  boca: { w: 1.12, lw: 0.023, afina: 0.75, arco: -0.003, y: 0.012, canto: [0.04, 0], labio: [0.044, 0.072, 0.011], dente: { h: 0 } },
  linhas: [
    { w: 0.0085, p: [[-0.36, -0.24], [-0.18, -0.262], [0, -0.246], [0.18, -0.264], [0.36, -0.242]] }, { w: 0.0085, p: [[-0.32, -0.296], [-0.14, -0.312], [0.04, -0.298], [0.2, -0.314], [0.34, -0.3]] }, { w: 0.0075, p: [[-0.2, -0.348], [0, -0.336], [0.22, -0.35]] },
    { par: true, w: 0.0085, p: [[0.58, -0.02], [0.67, -0.045], [0.75, -0.08]] }, { par: true, w: 0.0085, p: [[0.59, 0.018], [0.69, 0.006], [0.78, -0.014]] }, { par: true, w: 0.0085, p: [[0.59, 0.056], [0.69, 0.06], [0.78, 0.056]] }, { par: true, w: 0.0075, p: [[0.57, 0.092], [0.67, 0.11], [0.75, 0.118]], q: (f) => 0.4 + 0.6 * f.boch },
    { par: true, w: 0.0095, p: [[0.25, 0.185], [0.37, 0.22], [0.42, 0.3], [0.37, 0.375]] }, { par: true, w: 0.0085, p: [[0.56, 0.24], [0.6, 0.3], [0.56, 0.365]], q: (f) => 0.35 + 0.65 * f.boch }, { par: true, w: 0.0075, p: [[0.36, 0.155], [0.46, 0.165], [0.55, 0.15]], q: () => 0.75 }, // a bochecha que murchou
    { w: 0.0095, p: [[-0.17, 0.405], [0, 0.425], [0.17, 0.405]] },
  ],
  rubor: [0.62, 0.185, 0.09, 0.055, 0.34],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), viu = Math.max(w.su, sm(1.04, 1.14, Math.min(c.o0, c.o1))), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr), aberto = sm(0.1, 0.5, Math.max(c.o0, c.o1));
    c.te = 0; // dente não tem: nem no riso, nem na raiva
    // parado: metade dormindo. Um olho fica de plantão
    const fecha = (o: number, k: number) => (o < 0.1 ? o : o * (1 - k * sm(0.5, 0.95, o) * (1 - viu))); c.o0 = fecha(c.o0, 0.46); c.o1 = fecha(c.o1, 0.3); c.mc += 0.3 * calma; c.ms += 0.2 * calma; c.mw *= 1 - 0.1 * calma; c.boch = Math.max(c.boch, 0.3 * calma); c.b1 += 0.15 * calma;
    // sorriso miúdo: a boca quase não mexe; os olhos somem e o rosto inteiro enruga
    const some = sm(0.6, 0.85, w.ri) * (1 - w.su) * (1 - w.ve); vai(c, "o0", 0, some * aberto); vai(c, "o1", 0, some * aberto); vai(c, "fe", 1, sm(0.3, 0.7, some)); vai(c, "mw", 0.6, w.ri * (1 - w.gar)); vai(c, "mc", 1, w.ri); c.mo *= 1 - 0.45 * w.gar; c.li = 1;
    // susto: acordou. O olho enche os óculos
    vai(c, "shk", 0.25, w.su); vai(c, "o0", 1.34, w.su); vai(c, "o1", 1.34, w.su); vai(c, "mo", 0.26, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.42, w.su); c.my += 0.3 * w.su;
    // raiva: abre um olho só e diz
    vai(c, "o0", 0.3, ra); vai(c, "o1", 0.86, ra); vai(c, "la", 0.5, ra); vai(c, "b0", -0.5, ra); vai(c, "b1", 0.25, ra); vai(c, "a0", -0.75, ra); vai(c, "a1", -0.55, ra); vai(c, "mc", -0.85, ra); vai(c, "mw", 0.56, ra); c.beico = 0.8 * ra;
    // mentira: finge que dorme, com um olho espiando
    vai(c, "o0", 0, w.me); vai(c, "fe", -1, w.me); vai(c, "o1", 0.52, w.me); vai(c, "gx", 0.8, w.me); vai(c, "gy", 0, w.me); vai(c, "mc", 0, w.me); vai(c, "mo", 0.13, w.me); vai(c, "mr", 1, w.me); vai(c, "mw", 0.36, w.me); vai(c, "b0", 0, w.me); vai(c, "b1", 0.8, w.me);
    // vergonha: a boca entra de vez
    vai(c, "o0", 0.42, w.ve); vai(c, "o1", 0.42, w.ve); vai(c, "gx", 0.35, w.ve); vai(c, "gy", -0.9, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.1, w.ve); vai(c, "mw", 0.6, w.ve); c.aperta = Math.max(c.aperta, 0.9 * w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const jeito = cara(ROSTO), BR = ["#f3f5fd", "#d3d9ec"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.5 * w.ra} n={{ y: -0.126, p: [0.142, 0.118, 0.145], asa: [0.068, 0.07, -0.014], sobe: -0.1, ol: [0.45, 0.85], risco: [0.045, 0.0064] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.085, s: [0.092, 0.32, 0.21], abano: 0.55, lobo: 0.125 }} />
  {/* a sobrancelha não parou de crescer: varre por cima do aro e cai para fora */}
  <Fios forma={forma} p={p} az={az} cor={BR[0]} anda={1} some ol={0.5} fios={(s) => { const b = s < 0 ? c.b0 : c.b1, a = s < 0 ? c.a0 : c.a1; return Array.from({ length: 5 }, (_, j) => { const L = 0.2 + 0.05 * j + 0.05 * rnd(j * 5 + s), a0 = 0.15 + 0.055 * j; return { cor: BR[j % 2], w: 0.05, th: 0.05, ini: 0.7, pico: 0.3, fim: 0, cam: (q) => { const th = a0 + L * q; return [th + s * c.gx * 0.08, 0.04 - c.gy * 0.02 - 0.172 - 0.1 * b - 0.012 * Math.sin(j * 1.3) - 0.075 * Math.sin(Math.min(1, q * 1.5) * Math.PI * 0.62) * (1 - 0.14 * j) + (0.05 + 0.025 * j) * q * q + (th - 0.33) * 0.24 * a, 0.02 + 0.045 * Math.sin(q * 2.2)] as V3; } }; }); }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
