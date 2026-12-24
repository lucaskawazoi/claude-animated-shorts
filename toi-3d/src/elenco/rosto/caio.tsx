// CAIO, a força · o maior da escola, e o único que nunca pediu para ser. Domingos Montagner (o maxilar largo e o sorriso que sai com medo), Tony Ramos (o olho manso debaixo da sobrancelha grossa), Oscar Schmidt (a testa reta e a emoção à flor da pele).
// Nenhum é ele: de cada um, um traço só. Uma caixa com cantos macios, mais larga embaixo do que em cima; olho redondo e grande, sobrancelha que pede desculpa pelo tamanho. A orelha fica vermelha antes da cara.
import React from "react";
import type { Def, Pessoa } from "../../v4/atuar";
import { cl, sm } from "../../v4/num";
import { Fio } from "../../pecas/cabelo";
import { gau } from "../panos";
import { Couro, Fio as Mexa, Tufo, cascoG, linhaCurta, misto, pele } from "../cabelo/topo";
import { Forma, Nariz, Orelhas, cabeca } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const base = cabeca({ l: 1.02, cima: 0.985, baixo: 1.03, z: 0.99, fino: -0.07, de: 0.05, quina: 0.9, boch: [0.008, -0.5, 0.34], abre: 0.045 });
/** caixa de cantos macios: a mandíbula é o lugar mais largo, a testa é um pouco menor */
const forma: Forma = (x, y, z, p, o) => { base(x, y, z, p, o); o[0] *= 1 - 0.035 * sm(0.05, 0.75, y); if (z > 0) o[2] += 0.034 * gau(Math.atan2(x, z), 0.7) * gau(Math.asin(cl(y, -1, 1)) + 0.86, 0.26); };
export const ROSTO: Rosto = {
  olho: { limpo: true, th: 0.325, y: 0.008, w: 0.094, h: 0.1, ci: 0.004, co: 0.014, pico: -0.05, cheio: 0.96, fundo: 0.9, fcheio: 0.96, irx: 0.071, iry: 0.1, ix: -0.02, iy: 0.002, cor: "#9a5230", lc: 0.033, lb: 0.006, feliz: [1.05, 0.12] },
  sobr: { l: 0.15, g: [0.05, 0.056, 0.032], arco: 0.014, pico: 0.45, y: -0.166, x: 0.012, cai: 0.13, cor: "#3a2622", mov: 0.5, d: { y: -0.176, cai: 0.19 } },
  boca: { w: 0.8, lw: 0.029, afina: 0.4, x: 0.008, y: 0.03, canto: [0.018, 0], labio: [0.046, 0.045, 0.0095], dente: { h: 1.1, n: 6, vao: 0.018 } },
  rubor: [0.7, 0.18, 0.1, 0.058, 0.22],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.7 * w.te), cala = 1 - sm(0.08, 0.3, c.mo);
    // parado: um sorriso pequeno, para avisar que está tudo bem
    c.mc += 0.34 * calma; c.ms += 0.2 * calma; c.mw *= 1 - 0.1 * calma; c.gy += 0.14 * calma * (1 - sm(0.1, 0.4, Math.abs(c.gy))); c.b1 += 0.1 * calma;
    // sorriso: ninguém ensinou. Largo, fechado, com medo de quebrar; a sobrancelha confere se podia
    const medo = w.ri * (1 - w.gar); vai(c, "mw", 1.16, medo); vai(c, "mc", 0.95, medo); vai(c, "mv", 0.22, medo * cala); vai(c, "a0", 0.42, medo); vai(c, "a1", 0.42, medo); vai(c, "b0", 0.45, medo); vai(c, "b1", 0.55, medo); vai(c, "lb", 0.22, medo * sm(0.1, 0.5, c.o0)); c.mo *= 1 - 0.12 * w.gar;
    // susto: encolhe. O maior da escola fica com a menor boca
    vai(c, "mo", 0.2, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.44, w.su); vai(c, "b0", 0.1, w.su); vai(c, "b1", 0.7, w.su); vai(c, "a0", 0.75, w.su); vai(c, "a1", 0.75, w.su);
    // raiva: segura. O queixo trava, a boca some, e o olho continua redondo: ele não quer usar o tamanho
    vai(c, "o0", 0.84, ra); vai(c, "o1", 0.84, ra); vai(c, "la", 0.5, ra); vai(c, "a0", -1.3, ra); vai(c, "a1", -1.3, ra); vai(c, "b0", -0.75, ra); vai(c, "b1", -0.68, ra); vai(c, "mw", 0.74, ra * cala); vai(c, "mc", -0.78, ra * cala); c.beico = Math.max(c.beico, ra);
    // mentira: engole a boca e olha para baixo, de lado. A orelha já contou
    vai(c, "gx", 0.8, w.me); vai(c, "gy", -0.35, w.me); vai(c, "mc", 0.12, w.me); vai(c, "ms", -0.35, w.me); vai(c, "mw", 0.5, w.me); c.aperta = Math.max(c.aperta, 0.75 * w.me); vai(c, "b0", 0.75, w.me); vai(c, "b1", 0.55, w.me); vai(c, "a0", 0.3, w.me); vai(c, "a1", 0.3, w.me);
    // vergonha: olha para a própria mão, contente e sem lugar para pôr o corpo
    vai(c, "gx", -0.35, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "o0", 0.8, w.ve); vai(c, "o1", 0.8, w.ve); vai(c, "mv", 0.45, w.ve); vai(c, "mc", 0.4, w.ve); vai(c, "mw", 0.6, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); },
};
const jeito = cara(ROSTO);

// ---------------- o cabelo: tesoura de cozinha, cadeira na área de serviço ----------------
/** mecha reta da franja: sai do alto e acaba no corte. `f` = onde a tesoura parou */
const fr = (a: number, f: number, w = 0.17, h = 0.034): Mexa => { const q = 1.16 - f; return [[[a * 0.72, 1.16, -0.012], [a * 0.86, f + q * 0.66, h + 0.022], [a * 0.97, f + q * 0.34, h + 0.016], [a, f + 0.055, h], [a, f, -0.05]], w, { th: 0.046, ponta: "reta", b: 0.35 }]; };
const FRANJA: Mexa[] = [fr(-1.0, 0.36, 0.15, 0.036), fr(-0.72, 0.44, 0.165), fr(-0.43, 0.49, 0.165, 0.044), fr(0.17, 0.76, 0.16, 0.034), fr(0.45, 0.78, 0.165), fr(0.74, 0.7, 0.16), fr(0.99, 0.54, 0.14, 0.036), fr(-0.14, 0.48, 0.165, 0.054),
  // os dois que a tesoura não achou, no redemoinho
  [[[2.7, 1.1, -0.01], [2.75, 1.16, 0.06], [2.5, 1.24, 0.12]], 0.085, { th: 0.026, b: 1.4, ol: 0.75 }], [[[-2.9, 1.06, -0.01], [-2.8, 1.08, 0.055], [-2.4, 1.06, 0.1]], 0.08, { th: 0.026, b: 1.4, ol: 0.75 }]];
const COURO = { polo: [2.9, 1.08] as [number, number], linha: linhaCurta({ testa: 0.84, costeleta: 0.1, nuca: -0.28 }), n: 28, alto: 0.027, relevo: 0.011, ponta: 0.035, sem: 9, torce: 0.7, /** quina em cima: a caixa continua no cabelo */ cheio: (a: number, e: number) => 0.028 * gau(e - 0.72, 0.24) + 0.03 * gau(Math.abs(a) - 1.25, 0.6) * gau(e - 0.8, 0.22) };
export const CabeloCaio: React.FC<any> = ({ sx, sz, tu, lod }: { sx: number; sz: number; tu: number; lod: number }) => { const c = React.useContext(Fio) || "#3a2622", S = pele({ pessoa: { forma } } as unknown as Def), sus = cl(tu, -0.3, 1.2);
  return (<><Couro g={cascoG("caio", S, COURO)} c={c} lod={lod} />{(lod > 1 ? FRANJA.slice(0, 8) : FRANJA).map(([P, w, o = {}], i) => { const b = o.b ?? 0.5; return <Tufo key={i} S={S} P={P} w={w} th={o.th} ponta={o.ponta} ol={o.ol} c={c} lod={lod} bal={[sx * 0.2 * b, 0.1 * sus * b, sz * 0.16 * b]} />; })}</>); };

// ---------------- vestir ----------------
/** a orelha fica vermelha antes da cara (em sete degraus, para não criar material por quadro) */
const QUENTE = Array.from({ length: 7 }, (_, i) => misto("#ffffff", "#ff7f92", i / 6));
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p), k = cl(Math.max(sm(0.1, 0.5, p.blush), 0.85 * w.me, 0.8 * w.ra, 0.45 * w.ri)); return (<>
  <Nariz lod={lod} az={az} ri={0.7 * c.boch} fun={w.ra} z={0.482} n={{ y: -0.108, p: [0.096, 0.076, 0.086], sobe: 0.12, ol: [0.5, 0.85], risco: [0.027, 0.0065] }} />
  <Orelhas lod={lod} cor={QUENTE[Math.round(k * 6)]} o={{ x: 0.522, y: -0.05, s: [0.1, 0.21, 0.16], abano: 0.6 }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras, Cabelo: (p: any) => <CabeloCaio {...p} /> }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, nose: undefined, blush: 0, proprio: proprio(ROSTO) } });
