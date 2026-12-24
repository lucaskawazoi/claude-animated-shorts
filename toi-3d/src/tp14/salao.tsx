// A cantina cheia do TP14: a sala nova com mais duas mesas, a turma inteira e quem trabalha ali. Cada um disfarça do seu jeito, sempre o mesmo.
import React from "react";
import { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, seq } from "../v4/atuar";
import { both } from "../v4/util-l2";
import { senta } from "../v4/lugar-sala";
import { PI, V3, rnd } from "../v4/num";
import { Traco } from "../v4/malha";
import { Bandeja, Cantina, CantinaP, LUGAR_C, MesaC, TAMPO_C } from "../tp2b/lugar-cantina";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { Gente, S } from "./util14";

const COLEGAS = TURMA.filter((_, i) => i !== 2);
const roupa = (d: Def, top: string, topD: string, id: string, x: Partial<Def> = {}): Def => ({ ...d, top, topD, ...x, id: d.id, k: d.k * (0.95 + 0.1 * rnd(id.length * 7 + top.charCodeAt(2))) });
/** as duas mesas a mais, na frente: [x, z] do meio */
export const MESAS_F: [number, number][] = [[-3.2, 1.55], [3.35, 1.15]];
const LUGF: [number, number, number, number][] = [[0, -0.8, -0.6, 0], [0, 0.0, -0.6, 0], [0, 0.8, -0.6, 0], [1, -0.8, -0.6, 0], [1, 0.02, -0.6, 0], [1, 0.8, -0.6, 0], [0, -0.42, 0.6, PI], [0, 0.45, 0.6, PI], [1, 0.42, 0.6, PI], [1, -0.45, 0.6, PI]];
/** quem senta nelas: a turma de outra sala, com outra roupa */
const OUTRA: Def[] = [roupa(COLEGAS[3], "#5fb0ea", "#2f78b8", "a"), roupa(COLEGAS[6], "#ffb23f", "#c9781a", "bb"), roupa(COLEGAS[7], "#6cc06a", "#3a8a3f", "ccc"), roupa(COLEGAS[1], "#e07fd0", "#a84a98", "dddd"), roupa(COLEGAS[8], "#4f60dd", "#2f3a9a", "e"), roupa(COLEGAS[0], "#ff8a5c", "#c4521f", "ff"), roupa(COLEGAS[5], "#35c4b0", "#1a8578", "ggg"), roupa(COLEGAS[2], "#ffd23f", "#c99a14", "hhhh"), roupa(COLEGAS[4], "#8f6fe0", "#5a3fae", "i"), roupa(COLEGAS[6], "#ff6f8e", "#c03a5a", "jj")];
export const N_GENTE = 19;
export const lugar = (i: number): [number, number, number] => { if (i < 9) return LUGAR_C(i); const [m, dx, dz, ry] = LUGF[i - 9]; return [MESAS_F[m][0] + dx, MESAS_F[m][1] + dz, ry]; };
export const quem = (i: number): Def => (i < 9 ? COLEGAS[i] : OUTRA[i - 9]);

/** o disfarce de cada um: todos olham para o teto, cada um com um pretexto */
export const teto = (k: number, t: number): PoseP => { const s = Math.sin, b: PoseP = { np: -0.52 - 0.12 * rnd(k * 3), gy: 0.95, gx: 0.25 * s(t * 0.9 + k), ny: 0.3 * (rnd(k * 7) - 0.5), cp: -0.12, nr: 0.05 * s(t * 1.3 + k * 2) }; switch (k % 8) {
  case 0: return { ...F.shh, ...b, mo: 0.12 + 0.03 * s(t * 9), ...both([0.3, -0.62, 0.14], "solta") }; // assobia
  case 1: return { ...F.neutro, ...b, o0: 0.75, o1: 0.75, m0: [-0.2, 0.28, 0.6], h0: "aberta", m1: [0.05, -0.3, 0.72], h1: "solta", nr: 0.12 }; // mão no queixo, muito interessado
  case 2: return { ...F.sorriso, ...b, m0: [0.42, 0.78 + 0.05 * s(t * 5), 0.25], h0: "aberta", mc: 0.9 }; // mostra alguma coisa lá em cima
  case 3: return { ...F.espanto, ...b, mo: 0.28, m0: [-0.3, 0.42, 0.62], h0: "aberta" }; // «olha só»
  case 4: return { ...F.dormindo, ...b, o0: 0.28, o1: 0.28, np: -0.6, mo: 0.1, ...both([-0.1, -0.32, 0.66], "solta") }; // finge que cochila
  case 5: return { ...F.nervoso, ...b, m0: [-0.2, 0.82, 0.3], h0: "aberta", sweat: 0.6 }; // coça a cabeça
  case 6: return { ...F.tedio, ...b, o0: 0.8, o1: 0.8, ...both([-0.24, -0.2, 0.7], "solta") };
  default: return { ...F.prosa, ...b, m0: [0.3, 0.5, 0.45], h0: "aberta", nr: -0.14, ms: 0.6 }; } };
/** come sem parar: leva a mão à boca e olha para o prato */
export const come = (k: number, t: number): PoseP => { const u = (t * (0.55 + 0.14 * rnd(k)) + k * 0.37) % 1, b = u < 0.4; return { ...[F.neutro, F.sorriso, F.tedio, F.sorriso, F.prosa][k % 5], m0: [-0.1, -0.2, 0.74], h0: "solta", m1: b ? [-0.22, 0.28, 0.7] : [-0.02, -0.12, 0.8], h1: "punho", np: b ? 0.02 : 0.26, gy: b ? 0 : -0.5, mo: b && u > 0.18 ? 0.3 : 0.05 * Math.abs(Math.sin(t * 13)), ny: 0.32 * (k % 2 ? 1 : -1) * (Math.floor(t * 0.4 + k) % 2) }; };

export type SalaoP = Omit<CantinaP, "cheia" | "semNora" | "semGil" | "semPedra" | "children" | "gente"> & { /** o que a pessoa `i` faz no segundo `u` do plano; padrão: come */ gente?: (i: number, u: number, t: number) => PoseP | PoseP[]; /** lugares vazios */ fora?: number[]; /** sem as duas mesas da frente */ semFrente?: boolean; diz?: [number, number]; children?: React.ReactNode };
/** a sala com a turma toda sentada. Ele, o Teo, a Duda, a dona Nora e o professor são de cada plano */
export const Salao: React.FC<SalaoP> = ({ gente, fora = [], semFrente, q = 384, diz, children, ...o }) => { const { c, cam } = o, t = c.t; return (<Cantina {...o} cheia={0} semNora semGil semPedra vida={o.vida === undefined ? { ervilha: null } : o.vida}><Traco.Provider value={0.009}>
  {semFrente ? null : MESAS_F.map((m, i) => <React.Fragment key={i}><MesaC p={m} c={i ? "#ff9f6e" : "#8f9fe8"} />{LUGF.map(([k, dx, dz, ry], n) => k === i ? <Bandeja key={n} p={[m[0] + dx, TAMPO_C, m[1] + (dz < 0 ? -0.17 : 0.17)]} ry={ry ? 0 : PI} i={n + 1} t={t} treme={o.treme} semColher={n % 3 > 0} /> : null)}</React.Fragment>)}
  {Array.from({ length: semFrente ? 9 : N_GENTE }, (_, i) => { if (fora.includes(i)) return null; const [x, z, ry] = lugar(i); return <Gente key={i} c={c} cam={cam.p} d={quem(i)} q={q} lod={1} seed={i * 1.9 + 2} diz={diz} f={(u) => { const p = gente?.(i, u, u + c.t - c.tt) ?? come(i, u + c.t - c.tt); return { p: seq(u, [[0, Array.isArray(p) ? p : [p]]]), w: senta(x, z, ry, { t: c.t, i }) } as S; }} />; })}
  {children}</Traco.Provider></Cantina>); };

/** o Bento, o menor da turma: óculos grandes e a mochila maior que ele. O rosto definitivo é da 2f7c6ef5; até chegar, este */
export const BENTO: Def = { ...COLEGAS[2], id: COLEGAS[2].id, k: 0.44, top: "#ff9a3c", topD: "#c4620c" };
export { COLEGAS, DUDA, TEO };
export type { Cam, Ctx, V3 };
