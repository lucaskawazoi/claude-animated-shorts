// O Tadeu, da oitava série, que nunca riu na vida. Um lugar só: trocar `TADEU` aqui troca o filme inteiro. Fino, reto, um palmo mais alto que o herói, cabelo de tigela, gola alta até o queixo, chumbo com mostarda.
import React from "react";
import type { Def, Pose } from "../v4/atuar";
import { TM } from "./prim5";
import { TURMA } from "../elenco/gente";
import { superficie } from "../pecas/formas";
import { cl, mix, sm } from "../v4/num";

const h = React.createElement, PI = Math.PI, CAB = "#2c2440", LA = "#565b70", MOST = "#e0a52a";
/** a tigela: uma linha só em volta da cabeça, alta na testa (a sobrancelha aparece) e abaixo da orelha atrás; a beirada vira para dentro */
const tigela = () => superficie("tp5-tigela", (u, v) => { const a = u * 2 * PI, f = Math.cos(a), yr = mix(0.27, -0.16, sm(0.62, 0.3, f)), dentro = Math.max(0, (v - 0.9) / 0.1), th = Math.min(1, v / 0.9) * Math.acos(yr / 0.555), R = (0.555 + 0.018 * Math.sin(Math.min(1, v / 0.9) * PI * 0.9)) * (1 + 0.007 * Math.cos(a * 30) * sm(0.15, 0.6, v)) * (1 - 0.13 * dentro); return [R * Math.sin(th) * Math.sin(a), R * Math.cos(th) + 0.012, R * Math.sin(th) * f]; }, 120, 30);
const Cabelo: React.FC<any> = () => h(TM, { geo: tigela(), c: CAB, m: "plastico" } as any);
/** a gola sobe até o queixo; só a gargalhada a faz descer */
const cano = (k: string, pts: [number, number][]) => superficie(`tp5-gola-${k}`, (u, v) => { const a = u * 2 * PI, x = v * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(x)), w = x - i, r = mix(pts[i][0], pts[i + 1][0], w) * (1 + 0.012 * Math.cos(a * 34)), y = mix(pts[i][1], pts[i + 1][1], w); return [r * Math.sin(a), y, r * Math.cos(a)]; }, 136, 18);
const Gola: React.FC<{ p: Pose }> = ({ p }) => { const d = -0.13 * cl(p.mo * 1.2); return h("group", { position: [0, d, 0.0] }, h(TM, { key: "g", geo: cano("a", [[0.3, -0.14], [0.37, -0.06], [0.41, 0.03], [0.44, 0.13], [0.43, 0.165], [0.4, 0.15], [0.38, 0.05]]), c: LA, m: "malha" } as any), h(TM, { key: "f", geo: cano("b", [[0.427, 0.06], [0.45, 0.07], [0.455, 0.09], [0.438, 0.1]]), c: MOST, m: "malha", noOl: true } as any)); };
const b = TURMA[9];
export const TADEU: Def = { ...b, id: "tadeu", k: 0.575, girth: 0.68, torso: b.torso * 1.22, leg: b.leg * 1.04, hood: false, cord: undefined, kind: "sweater", paint: "liso", top: LA, topD: "#3c4054", legs: MOST, shoe: "#2c2440", shoeD: "#1b1630", hair: "nenhum", hairC: CAB, hairD: "#1b1630", band: undefined, capC: undefined, glasses: undefined,
  face: { ...b.face, proprio: undefined, stache: undefined, bags: 0, blush: 0, gap: false, freckles: false, plaster: false, lashes: false, wr: false, nose: 1, brow: CAB, bw: 0.05, bl: 0.18, falha: undefined, pinta: undefined, covinha: false } as any, pessoa: { ...b.pessoa, forma: undefined, Extras: undefined, Cabelo, Gola } };
/** a cara de sempre: lisa. `SEM` = a esquerda já caiu (sobe para baixo da franja) */
export const LISO = { o0: 0.8, o1: 0.8, la: 0, lb: 0, fe: 0, es: 1, gx: 0, gy: 0, shk: 0, mo: 0, mc: 0, mr: 0, ms: 0, mv: 0, te: 0, mw: 0.42, b0: 0, b1: 0, a0: 0, a1: 0, bc: -1, blush: 0, sweat: 0, tears: 0, np: 0, nr: 0, ny: 0 } as const, SEM = { b0: 1.7 } as const;
