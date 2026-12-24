// O MÁGICO · o truque sempre falha e a pose nunca. Ney Latorraca (a sobrancelha que entra em cena antes dele), Cauby Peixoto (a pose, a pálpebra de veludo), Edson Celulari (o maxilar de galã).
// Nenhum é ele. Misturados, viram um canastrão adorável: o rosto é uma carta de copas de cabeça para baixo, e tudo nele termina em ponta ou em caracol.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, mix, sm } from "../../../v4/num";
import { Frente, Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { FioP, Fios, polo } from "./velho";

const forma = polo(cabeca({ l: 0.985, cima: 1, baixo: 1.075, z: 0.985, fino: 0.4, de: 0.02, quina: 0.3, maca: [0.024, -0.08], cova: [0.014, -0.42], queixo: [0.026, -1.02, 0.2], temp: 0.012, abre: 0.06 }));
export const ROSTO: Rosto = {
  olho: { th: 0.325, y: 0.0, w: 0.096, h: 0.106, ci: 0.016, co: -0.012, pico: 0.15, cheio: 0.8, fundo: 0.6, fcheio: 0.75, irx: 0.066, iry: 0.088, ix: 0, cor: "#8a5fc4", lc: 0.03, lb: 0.008, rabo: [0.01, -0.004], sombra: ["#b3a0dc", 0.022], feliz: [0.75, 0.0] },
  sobr: { l: 0.215, g: [0.042, 0.036, 0.004], arco: 0.05, pico: 0.62, y: -0.158, x: 0.012, cai: -0.1, cor: "#2c2340", mov: 0.9, d: { y: -0.196, arco: 0.066, cai: -0.06 } },
  boca: { w: 0.92, lw: 0.024, afina: 0.55, arco: 0.002, y: 0.045, canto: [0.024, 0], dente: { h: 1.5, n: 8 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.34, 0.175], [0.44, 0.215], [0.47, 0.28]], q: (f) => 0.3 + 0.7 * f.boch },
    { par: true, w: 0.0075, p: [[0.63, 0.012], [0.7, 0.004], [0.77, -0.014]], q: (f) => 0.35 + 0.65 * f.boch }, { par: true, w: 0.0075, p: [[0.63, 0.044], [0.71, 0.048], [0.78, 0.042]], q: (f) => 0.3 + 0.7 * f.boch },
    { par: true, w: 0.0085, p: [[0.03, -0.05], [0.026, -0.09], [0.05, -0.125]], q: (f, w) => w.ra },
  ],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), viu = Math.max(w.su, w.me, sm(1.04, 1.14, Math.min(c.o0, c.o1))), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.6 * w.te);
    // parado: em pose. Pálpebra de veludo, uma sobrancelha no camarote
    const fecha = (o: number, k: number) => (o < 0.1 ? o : o * (1 - k * sm(0.5, 0.95, o) * (1 - viu))); c.o0 = fecha(c.o0, 0.3); c.o1 = fecha(c.o1, 0.2); c.b1 += 0.35 * calma; c.b0 -= 0.1 * calma; c.ms += 0.75 * calma; c.mc += 0.3 * calma; c.boch = Math.max(c.boch, 0.25 * calma);
    // sorriso: de cartaz, para a última fila
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.28 * abre); vai(c, "te", 0.7, w.ri); vai(c, "mw", 0.86, abre); vai(c, "ms", 0.35, abre); c.b0 += 0.35 * w.ri; c.b1 += 0.6 * w.ri; vai(c, "lb", 0.2, w.ri * sm(0.1, 0.4, c.o0));
    // susto: o truque DEU CERTO
    vai(c, "shk", 0.4, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0.4, w.su); vai(c, "mr", 0.9, w.su); vai(c, "mw", 0.5, w.su); vai(c, "a0", 0.1, w.su); vai(c, "a1", 0.1, w.su); vai(c, "b0", 0.9, w.su); vai(c, "b1", 0.75, w.su);
    // raiva: de ópera
    vai(c, "o0", 0.8, ra); vai(c, "o1", 0.8, ra); vai(c, "la", 0.7, ra); vai(c, "mo", 0.26, ra * (1 - sm(0.1, 0.3, c.mo))); vai(c, "te", 0.9, ra); vai(c, "mw", 0.66, ra); vai(c, "mc", -0.45, ra); vai(c, "a0", -1.05, ra); vai(c, "a1", -0.9, ra); vai(c, "b0", -0.55, ra); vai(c, "b1", -0.2, ra);
    // mentira: nada nesta mão, nada na manga
    vai(c, "o0", 1.12, w.me); vai(c, "o1", 1.12, w.me); vai(c, "gx", -0.75, w.me); vai(c, "gy", 0.35, w.me); vai(c, "mc", 0.5, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.36, w.me); vai(c, "b0", 0.85, w.me); vai(c, "b1", 0.6, w.me); vai(c, "a0", 0.4, w.me); vai(c, "a1", 0.4, w.me);
    // vergonha: caiu a carta. Tudo nele desenrola
    vai(c, "o0", 0.6, w.ve); vai(c, "o1", 0.6, w.ve); vai(c, "gx", 0.4, w.ve); vai(c, "gy", -0.95, w.ve); vai(c, "mv", 0.3, w.ve); vai(c, "mw", 0.4, w.ve); vai(c, "a0", 1.05, w.ve); vai(c, "a1", 1.05, w.ve); vai(c, "b0", 0, w.ve); vai(c, "b1", -0.1, w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const jeito = cara(ROSTO), PR = "#3a2f55";
/** meio bigode: sai do meio, encosta na maçã e fecha em caracol. `abre` 1 = caracol fechado, 0 = desenrolado e caído */
const bigode = (sobe: number, abre: number): FioP => ({ n: 40, w: 0.056, th: 0.054, ini: 0.8, pico: 0.22, fim: 0.16, cam: (q) => { const u = Math.min(1, q / 0.58), v = cl((q - 0.58) / 0.42), t = v * 5.0, R = 0.046 * (1 - 0.5 * v), x0 = 0.355, y0 = 0.216 - sobe, X = 0.014 + (x0 - 0.014) * u, Y = 0.2 + 0.026 * Math.sin(u * Math.PI * 0.62) - sobe * u * u - 0.01 * u; const cx = x0 + 0.01, cy = y0 - 0.046 + 0.002, ex = cx + Math.sin(t) * R * 1.9, ey = cy + Math.cos(t) * R; const dx = x0 + 0.16 * v, dy = y0 + 0.012 + 0.09 * v * v; return [v > 0 ? mix(dx, ex, abre) : X, v > 0 ? mix(dy, ey, abre) : mix(Y, y0 + 0.002, sm(0.6, 1, u)), 0.028 + 0.012 * Math.sin(q * Math.PI)] as V3; } });
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const c = jeito(p), w = pesos(p), abaixa = 0.31 * c.mo * 0.9 * (1 - 0.3 * w.ri); return (<>
  <Nariz lod={lod} az={az} ri={0.5 * c.boch} fun={w.ra} z={0.48} n={{ y: -0.12, p: [0.08, 0.34, 0.128], osso: [[0.175, 0.011, 0], [0.12, 0.018, 0.024], [0.06, 0.023, 0.06], [0.005, 0.027, 0.094], [-0.04, 0.03, 0.118], [-0.066, 0.026, 0.108], [-0.074, 0.016, 0.06], [-0.06, 0.01, 0]], aresta: 0.66, asa: [0.027, 0.03, -0.042], ol: [0.4, 0.92], risco: [0.024, 0.0058] }} />
  <Orelhas lod={lod} o={{ x: 0.5, y: -0.05, s: [0.075, 0.22, 0.15], abano: 0.28 }} />
  <Frente p={p}><Fios forma={forma} p={p} az={az} cor={PR} ol={0.55} anda={0.6} fios={(s) => [bigode(0.014 * w.ri - 0.006 * w.su - 0.012 * w.ra + (s > 0 ? 0.008 : 0), 1 - 0.95 * w.ve)]} /></Frente>
  {/* cavanhaque de baralho: um naipe só, embaixo da boca */}
  <Frente p={p} y={0}><Fios forma={forma} p={p} az={az} cor={PR} ol={0.55} anda={0.6} fios={(s) => (s < 0 ? [{ w: 0.105, th: 0.07, ini: 0.25, pico: 0.4, fim: 0, cam: (q) => [(p.gx ?? 0) * 0.01, Math.min(0.498, 0.372 + abaixa + (0.12 - 0.4 * abaixa) * q), 0.012 + 0.05 * q * q + 0.02 * Math.sin(q * Math.PI)] as V3 }] : [])} /></Frente></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
