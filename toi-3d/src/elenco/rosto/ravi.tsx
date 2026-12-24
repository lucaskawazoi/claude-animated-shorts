// O RAVI · sabe a regra. Tem vergonha de lembrar os outros. Tom Zé (a testa grande e o olho que inventa), Caetano Veloso (o rosto comprido, o meio sorriso), Arnaldo Antunes (o olhar fixo).
// Nenhum é ele. Tudo nele aponta para cima: o olho, a sobrancelha, o pensamento. A boca é pequena para não dar trabalho a ninguém.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { Coisa } from "../turma-corpo";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const bola = cabeca({ l: 1, cima: 1.03, baixo: 1.04, z: 0.98, testa: 0.02, abre: 0.045 });
/** lâmpada: larga em cima, estreita depressa embaixo do olho e acaba num queixinho redondo */
const forma: Forma = (x, y, z, p, o) => { bola(x, y, z, p, o); const t = cl(-y), e = 1.03 - 0.27 * sm(0.02, 0.7, t) + 0.06 * sm(0.68, 0.97, t); o[0] *= e; if (z > 0) o[2] *= mix(1, e, 0.4); };
export const ROSTO: Rosto = { cabe: 1.1,
  olho: { limpo: true, th: 0.292, w: 0.084, h: 0.084, ci: 0.004, co: 0.004, pico: 0, cheio: 1, fundo: 0.95, fcheio: 1, irx: 0.055, iry: 0.07, ix: -0.08, iy: -0.004, cor: "#3f8a62", lc: 0.022, lb: 0.009, feliz: [0.95, 0.05], d: { h: 0.088 } },
  sobr: { l: 0.13, g: [0.022, 0.021, 0.009], arco: 0.012, pico: 0.4, y: -0.17, x: 0.03, cai: 0.24, cor: "#4a2812", mov: 0.4, d: { y: -0.178, cai: 0.32 } },
  boca: { w: 0.62, lw: 0.023, afina: 0.45, x: -0.02, y: 0.036, labio: [0.034, 0.02, 0.008], dente: { h: 1.2, n: 8 }, aparelho: "#4f9bff" },
  rubor: [0.72, 0.2, 0.09, 0.052, 0.3],
  jeito: (c, w) => { const calma = (1 - w.ri) * (1 - w.su) * (1 - w.ra) * (1 - w.tr) * (1 - w.me) * (1 - w.ve) * cl(1 + 2 * Math.min(0, c.mc)), aberto = sm(0.1, 0.4, Math.min(c.o0, c.o1)), p0 = sm(0.04, 0.34, c.o0), p1 = sm(0.04, 0.34, c.o1); // p0, p1: a piscada passa por cima de qualquer cara
    const cala = 1 - sm(0.08, 0.3, c.mo), bico = w.ra * cala * (1 - cl(c.mc * 1.6)); // falando (a boca abre pela voz) ou bravo sorrindo, a boca é a da cena
    // parado: olha um pouco para cima, como quem confere no teto
    c.gy += 0.3 * calma * (1 - sm(0.12, 0.45, Math.abs(c.gy))); c.mc += 0.42 * calma; c.ms -= 0.18 * calma; c.a0 += 0.12 * calma; c.a1 += 0.12 * calma;
    // sorriso: fecha a boca para esconder o aparelho. Não consegue
    const preso = w.ri * (1 - sm(0.1, 0.24, c.mo)); c.mostra = 0.6 * preso; c.mo = Math.max(c.mo, 0.24 * preso); vai(c, "mw", 1.4, w.ri); vai(c, "mc", 0.72, w.ri); vai(c, "ms", 0.22, w.ri); vai(c, "lb", 0.3, w.ri * aberto); c.b0 += 0.2 * w.ri; c.b1 += 0.3 * w.ri; vai(c, "mw", 1.45, w.gar); c.mo *= 1 - 0.2 * w.gar; c.boch = w.ri;
    // susto: o olho enche a lente, a boca some
    vai(c, "shk", 0.34, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "es", 1.1, w.su); vai(c, "mo", 0, w.su); vai(c, "mr", 0, w.su); vai(c, "mw", 0.24, w.su); vai(c, "mc", -0.05, w.su); vai(c, "b0", 0.7, w.su); vai(c, "b1", 0.7, w.su);
    // raiva: fica toda na sobrancelha, e ela treme
    vai(c, "o0", 0.8, w.ra); vai(c, "o1", 0.8, w.ra); vai(c, "la", 0.3, w.ra); vai(c, "a0", -1.35, w.ra); vai(c, "a1", -1.25, w.ra); vai(c, "b0", -0.05, w.ra); vai(c, "b1", -0.1, w.ra); vai(c, "mw", 0.7, bico); vai(c, "mc", -0.55, bico); vai(c, "mv", 0.5, bico); c.vein *= 1 - w.ra;
    // mentira: olha para cima e conta
    vai(c, "gx", -0.45, w.me); vai(c, "gy", 1.0, w.me); vai(c, "o0", 1.05, w.me); vai(c, "o1", 1.05, w.me); vai(c, "b0", 0.55, w.me); vai(c, "b1", 0.2, w.me); vai(c, "mo", 0.12, w.me * cala); vai(c, "mr", 1, w.me * cala); vai(c, "mw", 0.5, w.me * cala); vai(c, "ms", 0, w.me); vai(c, "mc", 0, w.me); c.mx += 0.12 * w.me;
    // vergonha: olha por cima dos óculos, a boca ondula
    vai(c, "gx", 0.25, w.ve); vai(c, "gy", 0.9, w.ve); vai(c, "o0", 0.82, w.ve); vai(c, "o1", 0.82, w.ve); vai(c, "mv", 0.9, w.ve); vai(c, "mw", 0.95, w.ve); vai(c, "a0", 0.6, w.ve); vai(c, "a1", 0.6, w.ve);
    c.o0 *= p0; c.o1 *= p1; },
};
const jeito = cara(ROSTO);
const Extras: NonNullable<Pessoa["Extras"]> = ({ d, p, lod, az }) => { const c = jeito(p), w = pesos(p); return (<>
  <Nariz lod={lod} az={az} cor={d?.skin ?? "#ffffff"} ri={0.6 * c.boch} fun={0.4 * w.ra} z={0.48} n={{ y: -0.14, p: [0.08, 0.2, 0.13], osso: [[0.12, 0.012, 0], [0.08, 0.018, 0.028], [0.04, 0.022, 0.058], [0.0, 0.028, 0.092], [-0.026, 0.027, 0.108], [-0.042, 0.018, 0.08], [-0.04, 0.01, 0]], aresta: 0.8, ol: [0.45, 0.92], risco: [0.019, 0.0055] }} />
  {lod < 2 ? <Coisa id="ravi" /> : null}
  {lod < 2 ? <Orelhas lod={lod} cor={d?.skin ?? "#ffffff"} o={{ x: 0.528, y: -0.05, s: [0.085, 0.215, 0.16], abano: 0.45 }} /> : null}</>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, th: 0.3, lashes: false, bags: 0, pesada: undefined, wr: false, nose: 0, blush: 0, proprio: proprio(ROSTO) } });
