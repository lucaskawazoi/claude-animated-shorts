// A BIA · já decidiu; está esperando você perceber. Hortência (o olhar de quem já viu o passe), Fernanda Torres (a sobrancelha que comenta sozinha), Maria Esther Bueno (o queixo erguido).
// Nenhuma é ela. O rosto inteiro aponta para um lado só: a sobrancelha da direita sobe, o canto da direita prende, e o resto fica quieto.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { Nariz, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const forma = cabeca({ l: 1.0, cima: 1, baixo: 1.065, z: 0.98, fino: 0.275, de: 0.26, quina: 0.32, maca: [0.014, -0.25], boch: [0.012, -0.4, 0.4], queixo: [0.012, -1.0, 0.5], abre: 0.045 });
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.325, y: 0.0, w: 0.104, h: 0.115, ci: 0.014, co: -0.002, pico: 0.08, cheio: 0.94, fundo: 0.97, fcheio: 0.94, irx: 0.084, iry: 0.115, ix: -0.02, iy: 0.0, cor: "#b8701f", lc: 0.021, lb: 0, rabo: [0.024, -0.011], feliz: [0.95, -0.04], d: { h: 0.118 } },
  sobr: { l: 0.18, g: [0.03, 0.038, 0.014], arco: 0.01, pico: 0.6, y: -0.134, x: 0.0, cai: 0.06, cor: "#1e1b2e", mov: 0.5, d: { y: -0.16, cai: -0.05, arco: 0.02 } },
  boca: { w: 0.72, lw: 0.026, afina: 0.45, arco: 0.002, x: 0.06, y: 0.018, labio: [0.04, 0.026, 0.0085], canto: [0.026, 0], dente: { h: 0.95, n: 6 } },
  rubor: [0.74, 0.19, 0.1, 0.055, 0.26],
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * cl(1 + 2 * Math.min(0, c.mc)), aberto = sm(0.1, 0.4, Math.min(c.o0, c.o1)), p0 = sm(0.04, 0.34, c.o0), p1 = sm(0.04, 0.34, c.o1); // p0, p1: a piscada passa por cima de qualquer cara
    const cala = 1 - sm(0.08, 0.3, c.mo), bico = w.ra * cala * (1 - cl(c.mc * 1.6)); // falando (a boca abre pela voz) ou bravo sorrindo, a boca é a da cena
    // parada: o olho nunca abre todo, um canto preso
    const meio = 1 - 0.09 * (1 - w.su) * aberto; c.o0 *= meio; c.o1 *= meio; c.mc += 0.32 * calma; c.ms += 0.56 * calma;
    // sorriso: só um canto, e o olho desse lado fecha um pouco. Já sabia
    vai(c, "ms", 0.72, w.ri); vai(c, "mc", 0.8, w.ri * (1 - w.gar)); c.mw *= 1 + 0.25 * w.ri; c.mx += 0.06 * w.ri; c.o1 *= 1 - 0.22 * w.ri * aberto; vai(c, "lb", 0.24, w.ri * aberto); c.b0 += 0.3 * w.ri; c.b1 += 0.3 * w.ri; c.a0 += 0.18 * w.ri; c.a1 += 0.12 * w.ri; c.boch = w.ri;
    // gargalhada: um olho continua aberto, vigiando
    const pisco = cl(1.8 * w.gar) * cl(c.fe) * (1 - aberto); vai(c, "o1", 1, pisco); vai(c, "a1", 0.3, w.gar); c.mo *= 1 - 0.25 * w.gar; vai(c, "ms", 0.35, w.gar); vai(c, "mw", 0.9, w.gar);
    // susto: sobe uma sobrancelha só, e a boca vira um «o» pequeno
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.08, w.su); vai(c, "o1", 1.24, w.su); vai(c, "b0", 0.15, w.su); vai(c, "b1", 0.75, w.su); vai(c, "a0", -0.1, w.su); vai(c, "a1", 0.1, w.su); vai(c, "mo", 0.24, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.62, w.su); vai(c, "mc", 0, w.su);
    // raiva: fica quieta. Olho de fresta, boca de régua
    vai(c, "o0", 0.52, w.ra); vai(c, "o1", 0.52, w.ra); vai(c, "la", 0.42, w.ra); vai(c, "lb", 0.22, w.ra); vai(c, "mc", -0.12, bico); vai(c, "ms", 0, bico); vai(c, "mw", 0.62, bico); vai(c, "a0", -0.62, w.ra); vai(c, "a1", -0.42, w.ra); vai(c, "b0", -0.42, w.ra); vai(c, "b1", -0.42, w.ra); c.vein *= 1 - w.ra;
    // mentira: cara de paisagem
    vai(c, "o0", 0.86, w.me); vai(c, "o1", 0.86, w.me); vai(c, "gx", 0.62, w.me); vai(c, "gy", 1.0, w.me); vai(c, "b0", 0.3, w.me); vai(c, "b1", 0.2, w.me); vai(c, "a0", 0.42, w.me); vai(c, "a1", 0.42, w.me); vai(c, "mc", 0, w.me); vai(c, "ms", 0, w.me); vai(c, "mo", 0.14, w.me * cala); vai(c, "mr", 1, w.me * cala); vai(c, "mw", 0.36, w.me * cala); c.mx += 0.08 * w.me;
    // vergonha: vira a cara e acha a parede muito interessante
    vai(c, "gx", -1.0, w.ve); vai(c, "gy", 0.3, w.ve); vai(c, "o0", 0.8, w.ve); vai(c, "o1", 0.8, w.ve); c.mx -= 0.24 * w.ve; vai(c, "mv", 0.3, w.ve); vai(c, "ms", -0.4, w.ve); vai(c, "mc", -0.15, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "a0", 0.45, w.ve); vai(c, "a1", 0.6, w.ve); c.blush *= 1 - 0.2 * w.ve;
    // tédio: não é bronca, é sono
    c.a0 += 0.3 * w.te * calma; c.a1 += 0.3 * w.te * calma; vai(c, "gy", -0.35, w.te * calma); c.ms *= 1 - 0.6 * w.te * calma;
    c.o0 *= p0; c.o1 *= mix(p1, 1, pisco); },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} cor={d?.skin ?? "#ffffff"} ri={0.5 * c.boch} fun={0.5 * w.ra} n={{ y: -0.12, p: [0.07, 0.2, 0.076], osso: [[0.07, 0.006, 0], [0.042, 0.014, 0.014], [0.014, 0.025, 0.04], [-0.008, 0.034, 0.066], [-0.03, 0.034, 0.062], [-0.046, 0.025, 0.032], [-0.046, 0.012, 0]], aresta: 1, ol: [0.4, 0.88], risco: [0.023, 0.0058], torto: 0.004 }} />
  {lod < 2 ? <Coisa id="bia" /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, proprio: proprio(ROSTO) } });
