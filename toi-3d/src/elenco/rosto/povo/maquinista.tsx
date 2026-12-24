// O MAQUINISTA · pontual, sério, e chora em toda despedida. Tarcísio Meira (o maxilar de cartaz), Paulo Autran (a testa e a sobrancelha que manda), Luiz Gonzaga (o riso redondo).
// Nenhum é ele. O que sobrou é uma locomotiva antiga: frente quadrada, fumaça branca que sai do nariz e vai até a orelha, e água nos olhos.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, rnd, sm } from "../../../v4/num";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { MechaP, Pelos } from "./dorry";

const forma = cabeca({ l: 0.985, cima: 1.0, baixo: 1.1, z: 1, fino: 0.03, de: 0.2, quina: 0.8, maca: [0.012, -0.1], queixo: [0.028, -0.95, 0.4], testa: 0.018, abre: 0.06 });
export const ROSTO: Rosto = { alto: 0.17,
  olho: { th: 0.325, y: 0.0, w: 0.094, h: 0.108, ci: -0.006, co: 0.01, pico: -0.05, cheio: 0.95, fundo: 1.0, fcheio: 0.95, irx: 0.08, iry: 0.11, ix: 0, cor: "#7ea2d0", lc: 0.029, lb: 0.008, capuz: 0.1, vinco: [0.016, 0.0085], saco: [0.024, 0.0095, 0.8], feliz: [1.05, 0.3] },
  sobr: { l: 0.19, g: [0.034, 0.044, 0.014], arco: 0.03, pico: 0.66, y: -0.146, x: 0.006, cai: -0.02, cor: "#aab2cf", tipo: "lisa", mov: 0.55, d: { y: -0.154, cai: 0.03 } },
  boca: { w: 0.8, lw: 0.028, afina: 0.35, y: 0.066, canto: [0.02, 0], labio: [0.04, 0.034, 0.009], dente: { h: 1, n: 6 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.63, 0.02], [0.7, 0.012], [0.77, -0.004]], q: (f) => 0.5 + 0.5 * f.boch }, { par: true, w: 0.0085, p: [[0.63, 0.052], [0.71, 0.06], [0.78, 0.058]], q: (f) => 0.55 + 0.45 * f.boch },
    { par: true, w: 0.008, p: [[0.05, -0.04], [0.044, -0.08], [0.062, -0.112]], q: (f, w) => 0.4 + 0.8 * w.ra },
    { w: 0.008, p: [[-0.26, -0.24], [0, -0.254], [0.26, -0.24]], q: () => 0.7 }, { w: 0.011, p: [[-0.1, 0.4], [0, 0.408], [0.1, 0.4]] },
  ],
  rubor: [0.62, 0.16, 0.09, 0.05, 0.34],
  jeito: (c, w) => { const dente = sm(0.6, 0.9, c.te) * sm(0.1, 0.3, c.mo), ra = w.ra * (1 - cl(c.mc * 1.5)), raB = ra * (1 - dente), suB = w.su * (1 - dente), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: firme como horário; só o olho está molhado
    c.tears = Math.max(c.tears, 0.16 * (1 - w.su) * (1 - ra)); c.mw *= 1 - 0.1 * calma; c.mc += 0.12 * calma; c.o0 *= 1 - 0.06 * calma; c.o1 *= 1 - 0.06 * calma; c.b1 += 0.12 * calma;
    // sorriso: o riso redondo que ninguém espera dele
    const some = sm(0.6, 0.9, w.ri); vai(c, "lb", 0.5, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "o0", 0, some); vai(c, "o1", 0, some); vai(c, "fe", 1, sm(0.3, 0.7, some)); c.mo = Math.max(c.mo, 0.36 * w.ri); c.te = Math.max(c.te, 0.4 * w.ri); vai(c, "mw", 0.74, w.ri * (1 - w.gar)); c.b0 += 0.3 * w.ri; c.b1 += 0.4 * w.ri; c.mo *= 1 - 0.3 * w.gar;
    // susto: um minuto de atraso
    vai(c, "shk", 0.35, w.su); vai(c, "o0", 1.32, w.su); vai(c, "o1", 1.32, w.su); vai(c, "mo", 0.4, suB); vai(c, "mr", 0.85, suB); vai(c, "mw", 0.66, suB);
    // raiva: apito. Não abre a boca
    vai(c, "mc", -0.7, raB); vai(c, "mw", 0.56, raB); vai(c, "o0", 0.74, ra); vai(c, "o1", 0.74, ra); vai(c, "la", 0.8, ra); vai(c, "a0", -0.95, ra); vai(c, "a1", -0.95, ra); vai(c, "b0", -0.45, ra); vai(c, "b1", -0.45, ra);
    // mentira («foi o vento»): o olho enche e ele olha para o relógio
    vai(c, "gx", 0.8, w.me); vai(c, "gy", -0.85, w.me); vai(c, "tears", 0.42, w.me); vai(c, "mc", -0.1, w.me); vai(c, "mw", 0.42, w.me); c.aperta = 0.6 * w.me; vai(c, "b0", 0.55, w.me); vai(c, "b1", 0.55, w.me); vai(c, "a0", 0.5, w.me); vai(c, "a1", 0.35, w.me);
    // vergonha: chora mesmo
    vai(c, "tears", 0.92, w.ve); vai(c, "gx", -0.3, w.ve); vai(c, "gy", -0.4, w.ve); vai(c, "o0", 0.86, w.ve); vai(c, "o1", 0.86, w.ve); vai(c, "mv", 0.55, w.ve); vai(c, "mw", 0.5, w.ve); vai(c, "mc", -0.45, w.ve); vai(c, "a0", 0.95, w.ve); vai(c, "a1", 0.95, w.ve); c.blush *= 1 - 0.55 * w.ve; },
};
const jeito = cara(ROSTO), VAP = ["#e4e8f4", "#c5cde4"];
/** a suíça: do canto do bigode até a frente da orelha, [ângulo, altura] */
const via = (q: number): [number, number] => { const P: [number, number][] = [[0.03, -0.4], [0.3, -0.49], [0.56, -0.53], [0.82, -0.46], [1.05, -0.3], [1.2, -0.08]], x = q * 5, i = Math.min(4, Math.floor(x)), t = x - i, at = (k: number) => P[Math.max(0, Math.min(5, k))], [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], h = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); return [h(0), h(1)]; };
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), lev = 0.08 * w.ri + 0.06 * w.su - 0.06 * w.ra - 0.03 * w.ve;
  return (<><Nariz lod={lod} az={az} ri={c.boch} fun={0.9 * w.ra} n={{ y: -0.11, p: [0.1, 0.36, 0.12], osso: [[0.17, 0.014, 0], [0.12, 0.022, 0.03], [0.06, 0.028, 0.062], [0.005, 0.036, 0.092], [-0.034, 0.047, 0.116], [-0.06, 0.044, 0.108], [-0.074, 0.026, 0.06], [-0.064, 0.014, 0]], aresta: 0.85, asa: [0.046, 0.044, -0.034], ol: [0.5, 0.92], risco: [0.036, 0.006] }} />
    <Orelhas lod={lod} o={{ x: 0.505, y: -0.05, s: [0.08, 0.24, 0.165], abano: 0.42, lobo: 0.09 }} />
    {/* bigode de fumaça: sai do nariz, desce na bochecha e sobe em suíça até a orelha */}
    <Pelos forma={forma} p={p} az={az} lod={lod} cor={VAP[0]} sx={sx} ol={0.45} anda={0.3} fios={(s) => { const F: MechaP[] = [];
      for (let j = 0; j < 9; j++) { const u = j / 8, q0 = 0.16 + 0.72 * u, L = 0.17 - 0.05 * u + 0.05 * rnd(j * 7 + s); F.push({ cor: VAP[1], w: 0.078, th: 0.05, ini: 0.8, pico: 0.3, fim: 0.04, cam: (q) => { const [a, e] = via(q0); return [a + (0.06 - 0.05 * u) * q - 0.03 * u * q, e + 0.02 - L * q + lev * (1 - u) * q, 0.018 + 0.03 * Math.sin(q * 2)] as V3; } }); } // a barra de baixo, em pontas
      for (let j = 0; j < 8; j++) { const u = j / 7, q0 = 0.02 + 0.72 * u, L = 0.26; F.push({ cor: VAP[j % 3 === 2 ? 1 : 0], w: 0.088 - 0.014 * u, th: 0.062, ini: 0.7, pico: 0.4, fim: 0.1, cam: (q) => { const [a, e] = via(Math.min(1, q0 + L * q)); return [a, e + 0.035 * (1 - q) - 0.03 * q + lev * (1 - u), 0.036 + 0.022 * Math.sin(q * 2.2) - 0.012 * u] as V3; } }); } // o corpo, mecha por cima de mecha
      return F; }} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
