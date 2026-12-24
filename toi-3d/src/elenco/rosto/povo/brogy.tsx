// O BROGY · o outro lado da mesma discussão. Jorge Loredo (o sorriso que é só dente), Walter D'Ávila (a bochecha chupada), Paulo Gracindo (o nariz comprido, reto, de quem tem razão).
// Nenhum é ele. O Dorry é uma gaveta; o Brogy é a régua que não entra nela: comprido, fino, a pálpebra a meio pau há cinquenta anos, o bigode escorrendo pelos lados da boca.
import React from "react";
import type { Def, Pessoa } from "../../../v4/atuar";
import { V3, cl, sm } from "../../../v4/num";
import { Nariz, Orelhas, cabeca } from "../volume";
import { Rosto, cara, pesos, proprio, vai } from "../traco";
import { Pelos } from "./dorry";

const forma = cabeca({ l: 0.94, cima: 1.0, baixo: 1.14, z: 0.98, fino: 0.2, de: 0.05, quina: 0.4, maca: [0.02, -0.08], cova: [0.034, -0.46], queixo: [0.03, -0.98, 0.3], temp: 0.014, abre: 0.07 });
export const ROSTO: Rosto = {
  olho: { th: 0.31, y: 0.004, w: 0.098, h: 0.12, ci: 0.006, co: 0.004, pico: 0, cheio: 1, fundo: 0.72, fcheio: 0.8, irx: 0.074, iry: 0.1, ix: 0, cor: "#4a8fc0", lc: 0.029, lb: 0.006, capuz: 0.04, vinco: [0.018, 0.0095], saco: [0.026, 0.0085, 0.7], feliz: [0.7, 0.4] },
  sobr: { l: 0.165, g: [0.03, 0.03, 0.012], arco: 0.012, pico: 0.62, y: -0.118, x: 0.008, cai: 0, cor: "#8e97b8", tipo: "fios", mov: 0.6, e: { y: -0.126, cai: -0.1 }, d: { y: -0.15, cai: 0.02, arco: 0.034 } },
  boca: { w: 0.8, lw: 0.026, afina: 0.4, y: 0.05, canto: [0.02, 0], dente: { h: 2, n: 5, vao: 0.02 } },
  linhas: [
    { par: true, w: 0.0085, p: [[0.7, 0.16], [0.68, 0.22], [0.62, 0.28]] }, // a bochecha que falta
    { par: true, w: 0.008, p: [[0.62, 0.02], [0.69, 0.022], [0.76, 0.012]] }, { par: true, w: 0.008, p: [[0.61, 0.054], [0.68, 0.066], [0.74, 0.068]], q: (f) => 0.5 + 0.5 * f.boch },
    { w: 0.008, p: [[-0.24, -0.235], [0.02, -0.25], [0.26, -0.228]], q: (f) => 0.5 + 0.5 * cl(f.b1) },
  ],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), viu = Math.max(w.su, sm(1.04, 1.14, Math.min(c.o0, c.o1))), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr);
    // a pálpebra a meio pau, uma mais que a outra
    const fecha = (o: number, k: number) => (o < 0.1 ? o : o * (1 - k * sm(0.5, 0.95, o) * (1 - viu))); c.o0 = fecha(c.o0, 0.34); c.o1 = fecha(c.o1, 0.16); c.b1 += 0.3 * calma; c.b0 -= 0.15 * calma; c.ms += 0.3 * calma; c.gx -= 0.42 * calma; c.lb = Math.max(c.lb, 0.2 * calma);
    // sorriso: só dente. O olho continua desconfiado
    const abre = w.ri * (1 - w.gar); c.mo = Math.max(c.mo, 0.27 * abre); vai(c, "te", 0.95, w.ri); vai(c, "mw", 0.98, abre); vai(c, "mc", 0.8, abre); c.boch = 0.6 * w.ri; vai(c, "lb", 0.25, abre); c.mo *= 1 - 0.3 * w.gar;
    // susto: a pálpebra sobe pela primeira vez no dia
    vai(c, "shk", 0.4, w.su); vai(c, "o0", 1.42, w.su); vai(c, "o1", 1.42, w.su); vai(c, "mo", 0.46, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.5, w.su);
    // raiva: fecha tudo e fala baixo
    vai(c, "o0", 0.46, ra); vai(c, "o1", 0.54, ra); vai(c, "la", 0.7, ra); vai(c, "mw", 0.42, ra); vai(c, "mc", -0.55, ra); vai(c, "a0", -1, ra); vai(c, "a1", -0.8, ra); vai(c, "b0", -0.55, ra); vai(c, "b1", -0.3, ra);
    // mentira: procura a pedra no teto
    vai(c, "gx", 0.7, w.me); vai(c, "gy", 1, w.me); vai(c, "o0", 0.8, w.me); vai(c, "o1", 1, w.me); vai(c, "mc", 0.1, w.me); vai(c, "ms", 0.5, w.me); vai(c, "mw", 0.36, w.me); vai(c, "b0", 0.6, w.me); vai(c, "b1", 1.05, w.me); vai(c, "a0", 0.3, w.me);
    // vergonha: a pálpebra desce de vez
    vai(c, "o0", 0.34, w.ve); vai(c, "o1", 0.4, w.ve); vai(c, "gx", 0.6, w.ve); vai(c, "gy", -0.8, w.ve); vai(c, "mv", 0.35, w.ve); vai(c, "mw", 0.42, w.ve); vai(c, "a0", 0.8, w.ve); vai(c, "a1", 0.8, w.ve); },
};
const jeito = cara(ROSTO), CZ = ["#b9c1d8", "#9aa3c2"];
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const c = jeito(p), w = pesos(p), leva = 0.16 * w.ri + 0.3 * w.su + 0.14 * w.ra - 0.03 * w.ve;
  return (<><Nariz lod={lod} az={az} ri={0.4 * c.boch} fun={w.ra} z={0.476} n={{ y: -0.15, p: [0.08, 0.1, 0.15], osso: [[0.2, 0.014, 0], [0.15, 0.022, 0.026], [0.09, 0.027, 0.058], [0.03, 0.03, 0.092], [-0.03, 0.034, 0.122], [-0.064, 0.036, 0.132], [-0.08, 0.026, 0.1], [-0.064, 0.016, 0]], aresta: 0.76, asa: [0.036, 0.034, -0.034], ol: [0.62, 0.95], torto: -0.004 }} />
    <Orelhas lod={lod} o={{ x: 0.478, y: -0.07, s: [0.08, 0.29, 0.17], abano: 0.5, lobo: 0.09 }} />
    {/* bigode de morsa magra: poucas mechas finas que caem abertas e passam do canto da boca */}
    <Pelos forma={forma} p={p} az={az} lod={0} cor={CZ[0]} sx={sx} ol={0.48} fios={(s) => Array.from({ length: 5 }, (_, j) => { const x1 = 0.56 - 0.075 * j, cai = [0.4, 0.37, 0.31, 0.24, 0.16][j] + (s > 0 ? 0.03 : 0); return { cor: CZ[j % 2], w: 0.052, th: 0.044, ini: 0.6, pico: 0.3, fim: 0, cam: (q) => [0.025 + (x1 - 0.025) * (0.75 * Math.sin(q * Math.PI * 0.5) + 0.25 * q), -0.388 - 0.022 * j + 0.03 * Math.sin(Math.min(1, q * 1.8) * Math.PI) - cai * sm(0.12, 1.05, q) ** 1.15 + leva * q * q * (1 - 0.15 * j), 0.042 - 0.003 * j + 0.014 * Math.sin(q * Math.PI)] as V3 }; })} /></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
