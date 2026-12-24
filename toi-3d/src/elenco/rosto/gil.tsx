// O PROFESSOR GIL · a pálpebra é uma persiana: ele não olha, ele confere. Ariano Suassuna (o rosto comprido, a orelha, o riso apertado que só vai para um lado), Carlos Drummond de Andrade (a boca de linha reta, o olho que desvia da câmera, uma sobrancelha acima da outra),
// Raul Cortez (o nariz de gavião, o canto da boca que sabe de alguma coisa), Antônio Abujamra (a pálpebra pesada de quem já ouviu essa resposta). Atrás da persiana tem um olho verde inteiro: é o de vinte anos atrás.
import React from "react";
import type { Def, Pessoa, Pose } from "../../v4/atuar";
import { cl, mix, sm } from "../../v4/num";
import { gau } from "../panos";
import { AdGilCtx, CORPO, NarizGilCtx } from "../gil-corpo";
import { Forma, Nariz } from "./volume";
import { Rosto, cara, pesos, proprio, vai } from "./traco";

const antes = CORPO.forma as Forma;
/** do olho para cima, a cabeça de sempre (o cabelo e os óculos moram nela); embaixo, bochecha de quem esquece de almoçar e queixo de régua */
const forma: Forma = (x, y, z, p, o) => { antes(x, y, z, p, o); const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl(p.mc * 0.8), cova = gau(el + 0.5, 0.2) * (gau(az - 1.0, 0.4) + gau(az + 1.0, 0.4)); o[0] *= 1 - 0.075 * cova * (1 - 0.4 * ri) - 0.05 * sm(0.45, 0.95, t); o[1] -= 0.02 * sm(0.45, 1, t); o[2] += (0.028 * gau(az, 0.34) * gau(el + 0.98, 0.22) - 0.006 * gau(az, 0.06) * gau(el + 0.98, 0.16)) * cl(z + 0.2); };
export const ROSTO: Rosto = { cabe: 1.1,
  olho: { th: 0.318, w: 0.096, h: 0.108, ci: 0.012, co: 0.02, pico: 0.05, cheio: 0.8, fundo: 0.6, fcheio: 0.75, irx: 0.072, iry: 0.094, ix: 0, cor: "#4fae7c", lc: 0.026, lb: 0.007, capuz: 0.2, vinco: [0.018, 0.0085], saco: [0.026, 0.008, 0.35], feliz: [0.55, 0.3] },
  sobr: { l: 0, g: [0, 0, 0], arco: 0, pico: 0.5, y: 0, cor: "#a5adc7" }, // a dele é de fios, em `gil-corpo`
  fio: { l: 0.165, g: [0.05, 0.056, 0.026], arco: 0.036, pico: 0.4, y: -0.17, x: 0.012, cai: 0.06, cor: "#aca5bb", tipo: "tufo", d: { y: -0.184 } },
  boca: { w: 0.62, lw: 0.02, afina: 0.5, x: 0.06, y: 0.074, min: 0.05, dente: { h: 0.7, n: 8 } },
  linhas: [
    // sem os sulcos do nariz ao queixo: liam como boneco de ventríloquo
    { w: 0.0085, p: [[0.52, 0.16], [0.57, 0.23], [0.55, 0.31]], q: (f, w) => w.ri * 1.2 }, // a prega do riso: só do lado que sabe
    { par: true, w: 0.0075, p: [[0.6, 0.02], [0.68, 0.01], [0.75, -0.012]] }, { par: true, w: 0.0075, p: [[0.6, 0.05], [0.69, 0.055], [0.76, 0.052]] },
    { par: true, w: 0.0085, p: [[0.05, -0.03], [0.042, -0.075], [0.06, -0.11]], q: (f, w) => 0.1 + 0.9 * w.ra }, // as duas de entre os olhos
    { w: 0.008, p: [[0.0, 0.43], [0.004, 0.455], [0.0, 0.475]] },
  ],
  jeito: (c, w) => { const viu = Math.max(w.su, sm(1.04, 1.12, Math.min(c.o0, c.o1))), fecha = (o: number) => (o < 0.1 ? o : o * mix(1, 0.8, sm(0.5, 0.95, o) * (1 - viu)));
    c.o0 = fecha(c.o0) * (1 - 0.1 * (1 - viu)); c.o1 = fecha(c.o1); const par = (1 - w.su) * (1 - w.ra);
    // uma sobrancelha sempre um andar acima
    c.b1 += 0.34 * par; c.b0 -= 0.12 * par; c.a1 += 0.05 * par; { const calma = par * (1 - w.me) * (1 - w.ve) * (1 - w.ri) * (1 - w.tr); c.mc += 0.5 * calma; c.ms += 0.45 * calma; c.mw *= 1 + 0.25 * calma; } if (viu < 0.5 && Math.abs(c.gy) < 0.05) c.gy -= 0.28 * (1 - viu * 2) * (1 - w.me);
    // ri com um canto só, e quase nada
    c.ms = mix(c.ms, 0.95, 0.95 * w.ri); c.mc *= 1 - 0.45 * w.ri; c.mx += 0.22 * w.ri * (1 - w.gar); c.mw *= 1 + 0.35 * w.ri; vai(c, "o1", 0.6, w.ri * (c.o1 > 0.1 ? 0.7 : 0)); vai(c, "lb", 0.2, w.ri * 0.7); c.mo *= 1 - 0.12 * w.gar; c.boch = w.ri;
    // susto: a persiana sobe inteira
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.3, w.su); vai(c, "o1", 1.3, w.su); vai(c, "mo", 0.16, w.su); vai(c, "mw", 1.25, w.su); vai(c, "mr", 0.85, w.su); vai(c, "mc", 0, w.su); c.my -= 0.45 * w.su;
    // raiva: não abre a boca; a linha dela fica mais curta e mais reta
    vai(c, "mw", 0.42, w.ra); vai(c, "mc", -0.25, w.ra); vai(c, "te", 0, w.ra * 0.0); vai(c, "o0", 0.5, w.ra); vai(c, "o1", 0.5, w.ra);
    // mentira: confere a hora
    vai(c, "gx", -0.6, w.me); vai(c, "gy", -0.45, w.me); vai(c, "o0", 0.78, w.me); vai(c, "o1", 0.84, w.me); vai(c, "mc", 0, w.me); vai(c, "ms", 0, w.me); vai(c, "mw", 0.3, w.me); vai(c, "b0", 0.5, w.me); vai(c, "b1", 0.5, w.me); c.aperta = 0.55 * w.me;
    // vergonha: a persiana desce toda e a boca treme de um lado
    vai(c, "o0", 0.46, w.ve); vai(c, "o1", 0.46, w.ve); vai(c, "gy", -0.65, w.ve); vai(c, "mv", 0.45, w.ve); c.blush *= 1 - 0.3 * w.ve; },
};
const jeito = cara(ROSTO), Velho = CORPO.Extras!;
const Extras: NonNullable<Pessoa["Extras"]> = (r) => { const x = React.useContext(AdGilCtx), c = jeito(r.p), w = pesos(r.p), p = { ...r.p, ...c } as Pose, bg = x.bigode ?? [0, 0];
  return (<NarizGilCtx.Provider value={<Nariz lod={r.lod} az={r.az} ri={0.4 * w.ri} fun={w.ra} z={0.474} n={{ y: -0.152, p: [0.09, 0.1, 0.17], osso: [[0.215, 0.012, 0], [0.16, 0.022, 0.03], [0.1, 0.03, 0.082], [0.045, 0.034, 0.112], [-0.01, 0.042, 0.136], [-0.052, 0.044, 0.152], [-0.066, 0.03, 0.128], [-0.05, 0.02, 0]], aresta: 0.72, asa: [0.044, 0.042, -0.012], ol: [0.62, 0.95], torto: 0.006 }} />}>
    <AdGilCtx.Provider value={{ ...x, bigode: [bg[0] - 0.1 * w.ri - 0.12 * w.ra, bg[1] + 0.62 * w.ri - 0.1 * w.ra + 0.25 * w.su] }}><Velho {...r} p={p} /></AdGilCtx.Provider></NarizGilCtx.Provider>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras }, face: { ...d.face, brow: "#a5adc7", bags: 0, pesada: undefined, wr: false, proprio: proprio(ROSTO) } });
