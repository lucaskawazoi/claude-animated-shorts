// CENA 13 · No ímã. A mãe pendurada pela chave, nariz com nariz com ele, briga como em dia de aula. Nada. Então ela para, e ri pelo nariz: a mesma risada da ponte, onze anos antes. «Então não acorda.»
// Lá dentro, na última gaveta, ele acha quem mora ali sem fio nenhum: o menino da caixa, de braço cruzado. E aí ele desobedece: um olho, o outro, um braço, o outro, o abraço.
// Tudo no zero do ímã (`lugar12`): frente +z, disco em y 0, ele à esquerda (−x) e ela à direita (+x). A mão 1 dela segura a chave grudada no alto; quando ela solta para abraçar, os dois caem (é a 14.1).
import React from "react";
import * as THREE from "three";
import { type Cam, type Ctx, voz } from "../v4/palco";
import { F, PoseP, World, corre, seq } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Halo } from "../v4/coisas";
import { Multidao } from "../cidade/gente";
import * as R from "../cidade/moradores";
import { DUDA, LIA, TEO } from "../elenco/gente";
import { AVO, GIL, NORA } from "../elenco/adultos";
import { AvoE, GilE, NoraE } from "../elenco/objetos-adultos";
import { Caixa } from "../pecas/formas";
import type { Plano14, Saida14 } from "./Ep";
import { CAIO_JOGO } from "./estadio";
import { VIZINHO14 } from "./lugar04";
import { BENTO_JOGO } from "./lugar07";
import { Clarao, Dentro, EleDentro, FRESTA, GV, PARADO, SAI, dentro, gaveta } from "./lugar10";
import { JEITO_M, MENINO, RISADA, menino } from "./lugar11";
import { COLADO, ELE_IMA, Est12, MAE_IMA, Mae12, PISTA, ZM, doIma, naPonteDia, paraIma } from "./lugar12";
import { Adulto, Gente, LuzCara, S, pl } from "./util14";
import { T, Tf, fala } from "./tempo";

void THREE; void PI; void cl; void Tf;
const boca = (t: number, d: [number, number], k = 0.5): PoseP => { const v = t >= d[0] && t <= d[1] ? voz(t) : 0; return v < 0.04 ? {} : { mo: 0.08 + k * Math.min(1, v * 1.15), mr: 0.32, mw: 0.42, mv: 0 }; };

// ---------------- o ímã anda pela ponte ----------------
const T1 = T("13.1") - 0.12, T1B = T("13.1", "nariz") - 0.1, T3 = T("13.3") - 0.1, T3B = T("13.3", "escova") - 0.1, T4 = T("13.4") - 0.1, T5 = T("13.5") - 0.1, T6 = T("13.6") - 0.12, T7 = T("13.7") - 0.1, T7B = T("13.7", "entao") - 0.12, T8 = T("13.8") - 0.12, T9 = T("13.9") - 0.1,
  T10 = T("13.10") - 0.1, T11 = T("13.11") - 0.1, T12 = T("13.12") - 0.1, T13 = T("13.13") - 0.08, T14 = T("13.14") - 0.1, T15 = T("13.15") - 0.1, T15B = T("13.15", "cai") + 0.62, T16 = T("13.16") - 0.12, T17 = T("13.17") - 0.12, T18 = T("13.18") - 0.1, T19 = T("13.19") - 0.1, T19B = T("13.19", "sua") - 0.06, FIM = T("14.1") - 0.12;
/** o guindaste cruza a ponte de oeste para leste; a 14 pega dele em x ≈ 4 */
export const est13 = (t: number): Est12 => ({ px: t < T8 ? -20 + 1.1 * (t - T1) : 4 - 1.5 * (FIM - t), bal: [0.05 * Math.sin(t * 1.5), 0.035 * Math.cos(t * 1.15)], treme: 0.2 });
/** câmera presa ao ímã: eles ficam, o mundo balança */
const camI = (e: Est12, p: V3, l: V3, fov: number, roll = 0): Cam => ({ p: doIma(e, p), l: doIma(e, l), fov, roll });

// ---------------- os dois ----------------
/** a chave grudada no alto e a mão que segura nela */
export const CHAVE13: V3 = [0.8, -0.74, 0.5];
const PENDE = (u: number): PoseP => ({ f0: [0.03, 0.02, 0.03 + 0.05 * Math.sin(u * 2.1)], f1: [0.05, 0.05, -0.06 + 0.05 * Math.sin(u * 2.1 + 0.7)], p0: 0.7, p1: 0.8 });
/** ela pendurada pela chave, de corpo virado para ele */
const ela = (p: PoseP, u: number, w: Partial<World> = {}): S => ({ p: P0(PENDE(u), p), w: { pos: MAE_IMA, ry: -0.5, w1: [CHAVE13, 1], ...w } });
const DELA: PoseP = { bags: 0.4, ny: -0.72, h1: "punho" };
/** ele colado: braço na porta, pé no ar, a cara virada para ela */
const ele = (x: PoseP = {}, w: Partial<World> = {}): S => ({ p: P0(PARADO, COLADO, { ny: 0.72 }, x), w: { pos: ELE_IMA, ry: 0, ...w } });
type Par = { f?: (u: number) => S; m: (u: number) => S; olho?: number; pombo?: number; sem?: ("ele" | "pombo" | "sofa")[]; qE?: number; qM?: number; chave?: boolean; porta?: number; mais?: (cam: V3) => React.ReactNode; balanca?: number; meio?: number; nos?: React.ReactNode; vida?: number };
type Op = Omit<NonNullable<Parameters<typeof naPonteDia>[3]>, "g" | "e">;
/** plano no ímã: os dois, a chave, o resto da sucata, a ponte e o rio */
const noAlto = (c: Ctx, cam: Cam, { f = () => ele(), m, olho = 0, pombo = 0, sem, qE = 1800, qM = 1900, chave = true, porta = 0.5, mais, balanca = 0.7, meio = 0, nos, vida = 1 }: Par, o: Op = {}): Saida14 => { const e = est13(c.t), em = doIma(e, [0, -0.85, 0.5]);
  return naPonteDia(c, cam, nos, { hora: 6.6, e, em, r: 2.6, treme: null, cara: 0.62, foco: doIma(e, [0, -0.76, 0.62]), faixa: 0.9, boke: 1.9, g: { motorista: false, ima: { f, olho, porta, pomboOlho: pombo, sem, balanca, meio, q: qE }, noIma: (ci) => <><Mae12 c={c} cam={ci} f={m} q={qM} i={1} vida={vida} chave={chave ? () => [0.16, 1, -0.1 + 0.02 * Math.sin(c.t * 40)] : undefined} />{mais?.(ci)}</> }, ...o }); };

// ---------------- 13.1 e 13.2 · «Acorda!» ----------------
// 13.1a · nariz com nariz: ela grita como quem está atrasada para a escola; ele não pisca
const GRITO = (t: number, d: [number, number]): PoseP => { const v = t >= d[0] && t <= d[1] ? voz(t) : 0; return { mo: 0.12 + 0.85 * Math.min(1, v * 1.2), li: v }; };
const a1 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.02, -0.72, 2.45 - 0.1 * c.tt], [0.02, -0.82, 0.5], 32, 0.16 * sm(0, 1.6, c.tt)), m = (u: number): S => { const t = T1 + u, g = GRITO(t, fala("13.1", "acorda", "acorda")), k = g.mo as number; return ela({ ...F.grito, ...DELA, a0: 0.55, a1: 0.55, mc: 0.1, mw: 0.7, ...g, x: -0.05 * k, np: 0.05 - 0.1 * k, cp: 0.08, h0: "aberta", m0: [0.0, -0.1 + 0.16 * k, 0.8] }, u); };
  return noAlto(c, cam, { m, vida: 0.6 }); };
// 13.1b · os dois narizes, encostados. Ela espera. O olho dela procura uma luz no dele, de um para o outro. Nada
const a2 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.0, -0.74, 1.95 - 0.08 * c.tt], [0.0, -0.78, 0.5], 24, 0.16 + 0.05 * c.tt), NA = T("13.2") - T1B, m = (u: number): S => ela({ ...seq(u, [[0, [F.grito, DELA, { mo: 0.5, mc: 0, mw: 0.5, a0: 0.6, a1: 0.6 }]], [0.42, [F.neutro, DELA, { o0: 1.15, o1: 1.15, b0: 0.7, b1: 0.7, a0: 0.5, a1: 0.5, mc: 0, mw: 0.36, gx: -0.75, gy: 0 }], 0.1], [NA - 0.12, [{ gx: -0.35, gy: 0.12 }], 0.07], [NA + 0.22, [{ gx: -0.8, gy: -0.1 }], 0.07], [NA + 0.5, [{ o0: 0.8, o1: 0.8, mc: -0.35, a0: 0.75, a1: 0.75, b0: 0.2, b1: 0.2 }], 0.16]]), x: -0.07 }, u);
  return noAlto(c, cam, { m, qE: 2200, qM: 2200, vida: 0.4 }, { faixa: 0.5, boke: 2.4 }); };

// ---------------- 13.3 e 13.4 · «Escova os dentes!» ----------------
// 13.3a · a mão livre bate palma no ar, na frente do rosto dele
const b1 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.5, -0.86, 2.9], [0.05, -0.98, 0.45], 33, 0.1), m = (u: number): S => { const g = GRITO(T3 + u, fala("13.3", "levanta", "levanta")), a = Math.sin(u * 19); return ela({ ...F.grito, ...DELA, a0: -0.2, a1: -0.2, b0: 0.3, b1: 0.3, mc: 0, mw: 0.62, ...g, np: 0.04 + 0.05 * a, nr: 0.06 * a, m0: [0.05, 0.02 + 0.16 * a, 0.78], h0: "aberta", cp: 0.06 }, u); };
  return noAlto(c, cam, { m, vida: 0.6 }); };
// 13.3b · de longe: um ímã com trinta geladeiras no céu da manhã, e uma mãe com pressa. Embaixo, a cidade acorda e sai correndo
const LIDER: [any, any, V3, number, number][] = [[CAIO_JOGO, null, [0, 0, -0.5], 60, 0], [DUDA, null, [-0.9, 0, 0.6], 61, 1.1], [TEO, null, [0.4, 0, 1.3], 11, 2.3], [LIA, null, [-1.9, 0, -0.3], 4, 0.6], [BENTO_JOGO, null, [-1.6, 0, 1.5], 53, 1.9], [NORA, NoraE, [-2.8, 0, 0.9], 8, 0.3], [R.PREFEITO, null, [-3.2, 0, -0.9], 33, 1.4], [VIZINHO14, null, [-3.9, 0, 1.7], 21, 2.7], [R.CARTEIRO, null, [-4.3, 0, 0.1], 35, 0.9], [GIL, GilE, [-4.9, 0, -1.2], 9, 0], [AVO, AvoE, [-5.3, 0, 1.0], 3, 2.0], [R.PADEIRO, null, [-5.8, 0, -0.2], 36, 1.2]];
const CARA_C: PoseP[] = [F.determinado, F.grito, F.espanto, F.esperanca, F.susto, F.grito, F.nervoso, F.espanto, F.susto, F.neutro, F.determinado, F.esperanca];
/** a cidade correndo na ponte atrás do guindaste, todos olhando para o ímã. `x` = onde vai o primeiro; `atento` 0..1 = quanto a cabeça sobe */
export const Correm13: React.FC<{ c: Ctx; cam: V3; x: number; v?: number; n?: number; atento?: number; q?: number; lideres?: number; para?: number }> = ({ c, cam, x, v = 3.2, n = 150, atento = 1, q = 700, lideres = 12, para }) => { const t0 = c.t - c.tt, em = (t: number) => { const u = t - t0; return para === undefined || u < para ? v * u : v * para + v * 0.22 * (1 - Math.exp(-(u - para) / 0.22)); }, an = (t: number) => (para === undefined ? 1 : sm(para + 0.4, para, t - t0));
  return <>{LIDER.slice(0, lideres).map(([d, De, o, seed, fz], i) => { const f = (u: number): S => { const t = t0 + u, a = an(t), p = P0(a > 0.02 ? corre(t * 11.5 + fz, a, { lean: 0.16 * a }) : {}, CARA_C[i], { shk: 0, np: -0.62 * atento, sweat: 0 }), w: World = { pos: [x + o[0] + em(t) + 0.12 * Math.sin(t * 2 + fz), PISTA, ZM + o[2] * 0.9], ry: PI / 2 }; if (d === GIL) Object.assign(p, { np: -0.3 * atento, mc: 0.1 }); return { p, w }; }; return De ? <Adulto key={i} de={De} c={c} cam={cam} f={f} seed={seed} q={q} a={d === NORA ? () => ({ pano: "nada" }) : undefined} /> : <Gente key={i} c={c} cam={cam} d={d} f={f} seed={seed} q={q} />; })}
    <Multidao n={n} t={c.t} cam={cam} v={0.01} perto={0} semente={13} anda={(i, t) => { const lin = Math.floor(i / 6), col = i % 6; return { p: [x - 7.2 - lin * 0.95 - 0.5 * rnd(i) + em(t), PISTA, ZM - 1.95 + col * 0.78 + 0.36 * (rnd(i * 3) - 0.5)], ry: PI / 2 + 0.16 * (rnd(i * 5) - 0.5), fase: t * 11.5 + i * 1.9, anda: 1.05 * an(t) }; }} /></>; };
const b2 = (c: Ctx): Saida14 => { const e = est13(c.t), z = doIma(e, [0, -1.4, 0.4]), cam: Cam = { p: [z[0] - 8.4 + 0.4 * c.tt, z[1] + 1.2, z[2] + 2.9], l: [z[0] - 0.7, z[1] - 0.75, z[2] - 0.1], fov: 44 }, m = (u: number): S => { const g = GRITO(T3B + u, fala("13.3", "escova", "dentes")), a = Math.sin(u * 21); return ela({ ...F.grito, ...DELA, mw: 0.6, ...g, nr: 0.08 * a, m0: [-0.1, 0.12, 0.7 + 0.1 * a], h0: "punho" }, u); };
  return noAlto(c, cam, { m, qE: 900, qM: 900, balanca: 1, nos: <Correm13 c={c} cam={cam.p} x={z[0] - 1.2} n={130} q={360} /> }, { r: 9, foco: z, faixa: 7, boke: 0.7, cara: 0.3 }); };
// 13.4 · nada. Quem ronca é o pombo
const b3 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.12, -0.6, 1.95], [-0.22, -0.62, 0.5], 27, -0.06); return noAlto(c, cam, { m: (u) => ela({ ...F.neutro, ...DELA, a0: 0.6, a1: 0.6, mc: -0.2, o0: 0.9, o1: 0.9, gx: -0.6 }, u), qE: 2400, qM: 1100, vida: 0.4 }, { foco: doIma(e, [-0.3, -0.7, 0.8]), faixa: 0.45, boke: 2.4 }); };

// ---------------- 13.5 a 13.7 · ela para, e ri ----------------
// 13.5 · ela para. Olha para ele: o topete, o nariz, a cara de «não» de onze anos atrás
const c1 = (c: Ctx): Saida14 => { const e = est13(c.t), ol = T("13.5", "olha") - T5, cam = camI(e, [-0.16, -0.72, 2.0 - 0.07 * c.tt], [0.2, -0.78, 0.5], 27, 0.04), m = (u: number): S => ela(seq(u, [[0, [F.grito, DELA, { mo: 0.4, mc: 0, mw: 0.5, a0: 0.3, a1: 0.3, m0: [0.0, 0.05, 0.75], h0: "aberta" }]], [0.12, [F.neutro, DELA, { o0: 1.0, o1: 1.0, mc: -0.15, mw: 0.34, a0: 0.35, a1: 0.35, b0: 0.25, b1: 0.25, gx: -0.7, m0: [0.05, -0.5, 0.6], h0: "solta" }], 0.18], [ol, [{ gy: 0.45, gx: -0.8, np: -0.05 }], 0.1], [ol + 0.42, [{ gy: -0.1, o0: 0.85, o1: 0.85, a0: 0.55, a1: 0.55, mc: 0.1 }], 0.14], [ol + 0.72, [{ mc: 0.5, mw: 0.42, b0: 0.5, b1: 0.6, blush: 0.25, tears: 0.25 }], 0.24]]), u);
  return noAlto(c, cam, { m, qE: 1200, qM: 2600, vida: 0.5 }, { foco: doIma(e, [0.28, -0.75, 0.85]), faixa: 0.4, boke: 2.4 }); };
// 13.6 · e ri pelo nariz: a MESMA risada da ponte, no mesmo lugar do quadro
const c2 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.0, -0.82, 2.75 + 0.1 * sm(0.5, 0.66, c.tt)], [0.02, -0.92, 0.5], 33, 0.05), ri = (u: number): PoseP => { const p = RISADA(u + 0.12); return { ...p, ny: -0.55, np: 0.75 * (p.np ?? 0), h1: "punho" }; };
  return noAlto(c, cam, { m: (u) => ela(ri(u), u), qE: 1700, qM: 2400, vida: 0.4 }); };
// 13.7a · «Tá bom», enxugando o olho no ombro, ainda rindo
const c3 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [-0.1, -0.74, 2.15 - 0.05 * c.tt], [0.14, -0.8, 0.5], 28, 0.02), di = T("13.7", "ela") - T7, m = (u: number): S => ela({ ...seq(u, [[0, [F.sorriso, DELA, { mc: 1, mw: 0.62, o0: 0, o1: 0, fe: 1, blush: 0.5, tears: 0.35, nr: 0.12 }]], [0.3, [{ o0: 0.75, o1: 0.75, fe: 0, nr: 0.02, gx: -0.8, mc: 0.9 }], 0.16], [di, [{ gx: 0.1, ny: -0.2, np: -0.06, b1: 0.7, b0: 0.1, ms: 0.5, mc: 0.6 }], 0.22]]), ...boca(T7 + u, fala("13.7", "ta", "bom")) }, u);
  return noAlto(c, cam, { m, qE: 1400, qM: 2500, vida: 0.5 }, { foco: doIma(e, [0.3, -0.75, 0.85]), faixa: 0.45, boke: 2.2 }); };
// 13.7b · «Então não acorda.» Vira a cara, queixo no alto. E, no silêncio, o cantinho do olho volta para ele
const c4 = (c: Ctx): Saida14 => { const e = est13(c.t), fi = Tf("13.7") - T7B, cam = camI(e, [0.05, -0.8, 2.5 - 0.06 * c.tt], [0.05, -0.85, 0.5], 31, 0), m = (u: number): S => ela({ ...seq(u, [[0, [F.prosa, { bags: 0.4, h1: "punho", ny: 0.1, np: -0.06, mc: 0.4, m0: [0.05, -0.6, 0.5] }]], [0.12, [F.tedio, { bags: 0.4, h1: "punho", o0: 0, o1: 0, fe: -1, ny: 0.62, np: -0.2, mc: 0.05, b0: 0.6, b1: 0.6, m0: [0.3, -0.62, 0.14], h0: "punho", blush: 0.3 }], 0.24], [fi + 0.42, [{ o0: 0.62, fe: 0, gx: -1, ny: 0.55 }], 0.1], [fi + 0.95, [{ o0: 0, ny: 0.66, np: -0.24, mc: 0.25 }], 0.1]]), ...boca(T7B + u, fala("13.7", "entao", "acorda"), 0.32) }, u);
  return noAlto(c, cam, { m, vida: 0.4 }); };

// ---------------- 13.8 e 13.9 · lá dentro ----------------
const Q = gaveta(...FRESTA), DEG: [number, number, number][] = [[0, 0, 0.9], [-1, 1, 0.9], [-2, 2, 0.95]], piso = (i: number, j: number, k: number): V3 => { const g = gaveta(i, j); return [g[0], g[1] - GV.h / 2 + 0.085, g[2] + k * SAI - 0.2]; }, PE1 = piso(-1, 1, 0.9), PE2 = piso(-2, 2, 0.95);
const seco: PoseP = { ...F.neutro, tu: 0, h0: "punho", h1: "solta", m1: [0.14, -0.92, 0.1] };
// 13.8 · ele sobe pelas gavetas abertas, de lampião na mão. E a última, a que nem fio tem, está acesa
const d1 = (c: Ctx): Saida14 => { const ac = T("13.8", "acha") - T8, sobe = (u: number) => sm(0.1, 0.5, u), pos = (u: number): V3 => { const k = sobe(u); return [mix(PE1[0], PE2[0], k), mix(PE1[1], PE2[1], sm(0.05, 0.36, u)) + 0.09 * Math.sin(PI * k), mix(PE1[2], PE2[2], k)]; }, mao = (u: number): V3 => { const p = pos(u), g = sm(ac - 0.1, ac + 0.2, u); return [p[0] - 0.27 - 0.06 * g, p[1] + 0.62 + 0.08 * g, p[2] + 0.3 - 0.05 * g]; },
    cam: Cam = { p: [-1.15 - 0.06 * c.tt, 2.0 + 0.04 * c.tt, 1.75], l: [-1.62, 1.9, -1.0], fov: 37 }, f = (u: number): S => ({ p: seq(u, [[0, [seco, { ny: 0.3, gx: 0.4, gy: 0.3, b0: 0.3, b1: 0.3, f1: [0.02, 0.36, 0.25], p1: 0.2 }]], [0.42, [{ f1: [0.02, 0, 0] }], 0.12], [ac - 0.08, [F.espanto, seco, { o0: 1.15, o1: 1.15, mo: 0.18, ny: -0.12, gx: -1, gy: 0.2, b0: 0.7, b1: 0.7, h0: "punho" }], 0.12]]), w: { pos: pos(u), ry: -0.5, w0: [mao(u), 1] } });
  return dentro(c, cam, <><Dentro c={c} cam={cam.p} abertas={DEG} fresta={0.75 + 0.25 * Math.sin(c.t * 5) * 0.5} /><EleDentro c={c} cam={cam.p} f={f} mao={mao(c.tt)} q={2000} /></>, { mao: mao(c.tt), em: [-1.5, 1.7, -0.8], r: 2.4, foco: [-1.4, 1.9, -0.8], faixa: 1.2, boke: 1.5, cara: 0.5 }); };
// 13.9 · ele abre. Lá está, sem fio nenhum, uma coisinha acesa de braço cruzado: o menino da caixa, o que disse «Não»
const d2 = (c: Ctx): Saida14 => { const k = 0.98 * sm(0.0, 0.34, c.tt), P: V3 = [Q[0], Q[1] - GV.h / 2 + 0.1 + 0.27 * sm(0.24, 0.46, c.tt) + 0.03 * Math.sin(PI * sm(0.46, 0.62, c.tt)), Q[2] + k * SAI - 0.2], luz: V3 = [P[0], P[1] + 0.62, P[2] + 0.1], nao = T("13.9", "nenhum") - T9, cam: Cam = { p: [-2.62 + 0.04 * c.tt, 2.98, 0.72], l: [-1.6, 2.33, -0.93], fov: 38 },
    f = (u: number): S => ({ p: seq(u, [[0, [F.espanto, seco, { o0: 1.1, o1: 1.1, mo: 0.1, mw: 0.36, ny: -0.65, np: -0.02, gx: -0.25, gy: 0.3, b0: 0.6, b1: 0.6, h0: "punho", h1: "solta" }]], [0.5, [{ o0: 1.28, o1: 1.28, mo: 0.24, mr: 1, b0: 0.95, b1: 0.95 }], 0.1], [nao + 0.2, [F.sorriso, seco, { mc: 0.85, mw: 0.5, o0: 1.05, o1: 1.05, b0: 0.5, b1: 0.5, ny: -0.65, np: -0.1, gx: -0.25, gy: 0.45, blush: 0.35, h0: "punho" }], 0.24]]), w: { pos: [PE2[0] + 0.1, PE2[1] + 0.06, PE2[2] + 0.12], ry: -1.0, w0: [[-1.62, 2.12, -0.62], 0.4], w1: [[-1.12, 1.98, -0.35], 1] } }),
    nene = (u: number): S => menino({ pos: P, ry: 0.55, k: 0.215 }, JEITO_M.nao, "cruzados", { ...seq(u, [[0, [JEITO_M.dorme]], [0.42, [JEITO_M.nao, { o0: 1.05, o1: 1.05, b0: 0.3, b1: 0.3 }], 0.08], [nao - 0.05, [JEITO_M.nao, { ny: -0.55, np: -0.16, o0: 0.3, o1: 0.3, mc: -0.7 }], 0.14]]), m0: [-0.46, -0.52, 0.52], m1: [-0.44, -0.34, 0.7], h0: "punho", h1: "punho" });
  return dentro(c, cam, <><Dentro c={c} cam={cam.p} abertas={[DEG[1], DEG[2], [FRESTA[0], FRESTA[1], k]]} /><Caixa s={[1.0, 0.8, 0.06]} rd={0.01} p={[Q[0], Q[1], -1.282]} m="metalPintado" c="#1f2a66" o={{ m: 2, gasto: 0.7, sob: "#5c6cb0" }} /><EleDentro c={c} cam={cam.p} f={f} mao={[-1.12, 1.98, -0.35]} q={2200} /><Gente c={c} cam={cam.p} d={MENINO} f={nene} seed={1} q={1700} /><Halo p={[P[0] - 0.05, P[1] + 0.2, P[2] - 0.12]} s={1.0} c="#ffc760" op={0.55 * sm(0, 0.3, c.tt)} cam={cam.p} o={4} /><Clarao p={luz} k={sm(0, 0.3, c.tt)} cam={cam.p} forca={2.6} d={3} s={0.01} /><LuzCara de={[-2.3, 2.6, 0.2]} a={[-1.4, 2.0, -0.8]} c="#ffd48a" k={0.7 * sm(0, 0.3, c.tt)} /></>, { mao: [-1.12, 1.98, -0.35], em: [-1.6, 2.1, -0.9], r: 1.6, forca: 1.6, foco: [-1.72, 2.25, -0.95], faixa: 0.8, boke: 1.8, cara: 0.3 }); };

// ---------------- 13.10 a 13.15 · não abre esse olho ----------------
const perto = (e: Est12, zum = 0): Cam => camI(e, [0.36 - 0.02 * zum, -0.7, 1.85 - 0.1 * zum], [-0.26, -0.73, 0.52], 19, 0);
/** o olho dele: `k` = aberto, por olho */
const f10 = (u: number): S => { const tr = sm(0.3, 0.38, u) * sm(1.02, 0.94, u) * 0.13 * Math.abs(Math.sin(u * 34)), fe = sm(1.0, 1.1, u), o = mix(1.04 - tr, 0, fe); return ele({ o0: o, o1: o, fe: -1, b0: 0.5 - 0.8 * tr - 0.2 * fe, b1: 0.5 - 1.6 * tr - 0.2 * fe, mc: mix(-0.05, 0.1, fe) }); };
// 13.10 · a pálpebra treme. E fecha: de quem está com o olho aberto sem luz, vira quem finge que dorme
const e1 = (c: Ctx): Saida14 => { const e = est13(c.t), s = f10(c.tt); return noAlto(c, perto(e, c.tt), { f: f10, m: (u) => ela({ ...F.tedio, bags: 0.4, o0: 0, o1: 0, fe: -1, ny: 0.6, np: -0.2, h1: "punho", m0: [0.3, -0.62, 0.14], h0: "punho" }, u), olho: (s.p.o0 as number) < 0.86 ? 1 : 0, porta: 0.4, qE: 3000, qM: 900 }, { foco: doIma(e, [-0.2, -0.72, 0.8]), faixa: 0.4, boke: 2.4 }); };
const dorme13 = (x: PoseP = {}): S => ele({ o0: 0, o1: 0, fe: -1, b0: 0.3, b1: 0.3, mc: 0.1, mo: 0.02, ...x });
/** ela de cara virada, brigando com o próprio sorriso */
const brava = (u: number, x: PoseP = {}): S => ela({ ...F.neutro, bags: 0.4, h1: "punho", ny: 0.42, np: -0.12, gx: -1, o0: 0.8, o1: 0.62, a0: -0.3, a1: -0.3, b0: 0.4, b1: 0, mc: -0.2, mw: 0.4, m0: [0.3, -0.62, 0.14], h0: "punho", ...x }, u);
// 13.11 · «Não abre esse olho.» Ela viu. De cara virada, só o olho nele
const e2 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.12, -0.74, 2.25 - 0.06 * c.tt], [0.12, -0.8, 0.5], 28, 0), m = (u: number): S => brava(u, { ...seq(u, [[0, [{ gx: -0.2, o0: 0, o1: 0, fe: -1, ny: 0.6 }]], [0.08, [{ gx: -1, o0: 1.1, o1: 0.9, fe: 0, ny: 0.5, b0: 0.7, b1: 0.4 }], 0.06], [0.34, [{ o0: 0.8, o1: 0.62, b0: 0.4, b1: -0.1, ny: 0.4 }], 0.12]], { ...F.neutro, bags: 0.4, h1: "punho", np: -0.12, a0: -0.3, a1: -0.3, mc: -0.2, mw: 0.4, m0: [0.3, -0.62, 0.14], h0: "punho", ...PENDE(u) } as PoseP), ...boca(T11 + u, fala("13.11"), 0.34) });
  return noAlto(c, cam, { f: () => dorme13(), m, olho: 1, qE: 1700, qM: 2400, vida: 0.4 }); };
const AB = T("13.12", "abre") + 0.1 - T12;
// 13.12 · ele abre o olho: um só, aceso
const e3 = (c: Ctx): Saida14 => { const e = est13(c.t), f = (u: number): S => { const o = 1.12 * sm(AB, AB + 0.07, u) - 0.12 * sm(AB + 0.12, AB + 0.3, u); return dorme13({ o1: o, b1: mix(0.3, 0.8, sm(AB - 0.03, AB + 0.08, u)), gx: 0.35, tu: 0.5 * sm(AB, AB + 0.1, u), mc: 0.1 + 0.4 * sm(AB + 0.1, AB + 0.3, u), ms: 0.5 * sm(AB + 0.1, AB + 0.3, u) }); };
  return noAlto(c, perto(e, 1 + c.tt), { f, m: (u) => brava(u), olho: 1, porta: 0.3, qE: 3000, qM: 900, vida: 0.5 }, { foco: doIma(e, [-0.2, -0.72, 0.8]), faixa: 0.4, boke: 2.4 }); };
// 13.13 · «Nem o outro.» O sorriso escapa por um canto da boca
const e4 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.0, -0.74, 2.0], [0.2, -0.78, 0.5], 25, 0), m = (u: number): S => brava(u, { ny: 0.36, mc: mix(-0.1, 0.55, sm(0.45, 0.7, u)), ms: 0.6 * sm(0.45, 0.7, u), tears: 0.3 * sm(0.3, 0.8, u), blush: 0.4, b1: 0.1, ...boca(T13 + u, fala("13.13"), 0.34) });
  return noAlto(c, cam, { f: () => dorme13({ o1: 1, b1: 0.6, gx: 0.35, mc: 0.4, ms: 0.4 }), m, olho: 1, qE: 1400, qM: 2600, vida: 0.4 }, { foco: doIma(e, [0.3, -0.75, 0.85]), faixa: 0.45, boke: 2.2 }); };
// 13.14 · e o outro. O pombo levanta a cabeça
const AB2 = T("13.14", "abre") + 0.1 - T14;
const e5 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [0.4, -0.6, 2.3 - 0.05 * c.tt], [-0.24, -0.53, 0.5], 26, 0), f = (u: number): S => { const o = 1.14 * sm(AB2, AB2 + 0.07, u) - 0.1 * sm(AB2 + 0.12, AB2 + 0.3, u), k = sm(AB2, AB2 + 0.12, u); return dorme13({ o1: 1 + 0.06 * k, o0: o, fe: 0, b0: mix(0.3, 0.6, k), b1: 0.6, gx: 0.35, tu: 0.4 + 0.6 * k, mc: mix(0.4, 0.8, k), mw: 0.5, ms: 0.4, blush: 0.35 * k }); };
  return noAlto(c, cam, { f, m: (u) => brava(u, { mc: 0.2, ny: 0.2 }), olho: 1, pombo: sm(AB2 + 0.28, AB2 + 0.36, c.tt), porta: 0.15, qE: 2800, qM: 900, vida: 0.6 }, { foco: doIma(e, [-0.2, -0.7, 0.8]), faixa: 0.5, boke: 2.2 }); };
// 13.15a · «E não me abraça, que a gente cai.» Ela já não consegue ficar de cara virada
const e6 = (c: Ctx): Saida14 => { const e = est13(c.t), ca = T("13.15", "cai") - T15, cam = camI(e, [0.03, -0.8, 2.65 - 0.05 * c.tt], [0.03, -0.9, 0.5], 33, 0), m = (u: number): S => ela({ ...seq(u, [[0, [F.neutro, { bags: 0.4, h1: "punho", ny: 0.3, np: -0.1, gx: -0.9, o0: 0.8, o1: 0.7, a0: 0.1, a1: 0.1, b0: 0.4, b1: 0.2, mc: 0.1, m0: [0.3, -0.62, 0.14], h0: "punho", tears: 0.3, blush: 0.4 }]], [0.5, [{ ny: -0.5, gx: -0.75, np: 0, a0: 0.6, a1: 0.6, b0: 0.45, b1: 0.45, o0: 0.95, o1: 0.95 }], 0.24], [ca + 0.3, [F.sorriso, { bags: 0.4, h1: "punho", ny: -0.6, gx: -0.75, mc: 0.7, mw: 0.5, a0: 0.75, a1: 0.75, b0: 0.4, b1: 0.4, o0: 0.92, o1: 0.92, tears: 0.6, blush: 0.45, m0: [0.1, -0.7, 0.4], h0: "solta" }], 0.3]]), ...boca(T15 + u, fala("13.15"), 0.34) }, u);
  return noAlto(c, cam, { f: () => ele({ ...F.sorriso, tu: 0.8, o0: 1.05, o1: 1.05, mc: 0.6, mw: 0.44, b0: 0.45, b1: 0.45, gx: 0.45 }), m, olho: 1, pombo: 1, porta: 0.1, qE: 2100, qM: 2300, vida: 0.6 }); };
// 13.15b · o silêncio mais longo do filme: os dois, pequenos, contra o sol. Ninguém se mexe; uma porta de geladeira range
const e7 = (c: Ctx): Saida14 => { const e = est13(c.t), z = doIma(e, [0, -1.0, 0.5]), cam: Cam = { p: [z[0] - 5.2, z[1] - 0.4, z[2] + 1.6 - 0.1 * c.tt], l: [z[0], z[1] - 0.22, z[2]], fov: 33 };
  return noAlto(c, cam, { f: () => ele({ ...F.sorriso, tu: 0.8, o0: 1.05, o1: 1.05, mc: 0.6, mw: 0.44, gx: 0.45 }), m: (u) => ela({ ...F.sorriso, bags: 0.4, h1: "punho", ny: -0.6, gx: -0.75, mc: 0.6, a0: 0.7, a1: 0.7, m0: [0.1, -0.7, 0.4], tears: 0.5 }, u), olho: 1, pombo: 1, porta: 0.1, qE: 1100, qM: 1100, balanca: 0.4 }, { r: 5, foco: z, faixa: 2.4, boke: 1.3, cara: 0.45 }); };

// ---------------- 13.16 a 13.19 · e ele abraça ----------------
// 13.16 · o que ele vê: a ponte cheia, a cidade inteira parada, com a cara para cima
const f1 = (c: Ctx): Saida14 => { const e = est13(c.t), o = doIma(e, [0.1, -0.7, 0.9]), cam: Cam = { p: [o[0], o[1], o[2]], l: [o[0] - 5.6, PISTA + 1.3, ZM], fov: 47, roll: 0.05 * Math.sin(c.t * 1.5) };
  return naPonteDia(c, cam, <Correm13 c={c} cam={cam.p} x={o[0] - 4.9} v={2.6} n={210} q={900} para={0.42} />, { hora: 6.6, e: null, treme: null, em: [o[0] - 6, PISTA + 0.8, ZM], r: 7, cara: 0.8, foco: [o[0] - 5.5, PISTA + 1, ZM], faixa: 6, boke: 0.9 }); };
const FELIZ: PoseP = { ...F.sorriso, tu: 0.8, o0: 1.05, o1: 1.05, mc: 0.7, mw: 0.48, b0: 0.45, b1: 0.45, gx: 0.45 };
// 13.17 · ele viu, e não liga. O braço de fora puxa: a porta da geladeira vem junto, range que nem navio, e solta
const SO = T("13.17", "descola") + 0.24 - T17;
const f2 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [-0.5, -0.86, 2.15 - 0.04 * c.tt], [-0.26, -0.96, 0.5], 34, 0), f = (u: number): S => { const pu = sm(0.45, SO, u) * (u < SO ? 1 : 0), k = sm(SO, SO + 0.12, u); return ele({ ...seq(u, [[0, [FELIZ, { ny: -0.3, gx: -0.2, gy: -0.5, mc: 0.2 }]], [0.28, [FELIZ, { ny: 0.5, mc: 0.75 }], 0.16], [0.5, [F.determinado, { ny: 0.35, tu: 0.8, mc: 0.6 }], 0.12], [SO + 0.06, [FELIZ, { ny: 0.5, o0: 1.15, o1: 1.15 }], 0.12]]), m0: [mix(0.42, 0.62, k) + 0.02 * pu * Math.sin(u * 70), mix(-0.72, -0.15, k) + 0.08 * pu, mix(-0.22, 0.62, k) + 0.12 * pu], m1: [0.42, -0.72, -0.22], h0: "aberta", h1: "aberta", f1: [0.02, 0.4, 0.4], f0: [0.02, 0, -0.02], cr: -0.05 * pu, x: 0.02 * pu } as PoseP); };
  return noAlto(c, cam, { f, m: (u) => ela({ ...F.espanto, bags: 0.4, h1: "punho", ny: -0.5, gx: -0.8, gy: -0.3, mo: 0.12 + 0.2 * sm(SO, SO + 0.1, u), m0: [0.1, -0.7, 0.4] }, u), olho: 1, pombo: 1, porta: 0.05, meio: 0.14 * sm(0.45, SO, c.tt) * (c.tt < SO ? 1 : 0), balanca: 0.7 + 0.3 * sm(0.4, SO, c.tt), qE: 2400, qM: 1300, vida: 0.6 }, { foco: doIma(e, [-0.35, -0.9, 0.75]), faixa: 0.8 }); };
// 13.18 · depois, o outro. Ela entende o que vem aí
const f3 = (c: Ctx): Saida14 => { const e = est13(c.t), so = 0.4, cam = camI(e, [0.1, -0.8, 2.35], [0.06, -0.88, 0.5], 31, 0), f = (u: number): S => { const k = sm(so, so + 0.12, u), pu = sm(0.05, so, u) * (1 - k); return ele({ ...FELIZ, ny: 0.72, m0: [0.55, -0.1, 0.66], m1: [mix(0.42, 0.3, k), mix(-0.72, 0.0, k) + 0.08 * pu, mix(-0.22, 0.8, k) + 0.14 * pu], h0: "aberta", h1: "aberta", cy: 0.25 * k }); };
  return noAlto(c, cam, { f, m: (u) => ela(seq(u, [[0, [F.espanto, { bags: 0.4, h1: "punho", ny: -0.5, gx: -0.75, mo: 0.2, m0: [0.1, -0.6, 0.5] }]], [so + 0.06, [F.triste, { bags: 0.4, h1: "punho", ny: -0.5, gx: -0.75, mc: 0.7, mw: 0.5, a0: 0.9, a1: 0.9, b0: 0.6, b1: 0.6, tears: 0.7, o0: 1, o1: 1, m0: [0.2, -0.3, 0.7], h0: "aberta" }], 0.12]]), u), olho: 1, pombo: 1, porta: 0.05, qE: 2100, qM: 2300, vida: 0.6 }); };
/** o abraço: `k` 0..1 os corpos chegam; as mãos dele nas costas dela; as dela, pretas, nas dele. `s1` = segundo em que ela solta a chave */
const abr = (u: number, s1: number) => { const k = sm(0.02, 0.26, u), j = sm(s1, s1 + 0.2, u), cai = Math.max(0, u - s1 - 0.42), y = -4.9 * cai * cai;
  const he: World = { pos: [mix(ELE_IMA[0], -0.25, k), ELE_IMA[1] + 0.02 * k + y, mix(ELE_IMA[2], 0.74, k)], ry: 0.95 * k, w0: [[0.36, -1.24 + y, 0.7], k], w1: [[0.3, -1.1 + y, 0.5], k] }, sh: World = { pos: [mix(MAE_IMA[0], 0.31, k), MAE_IMA[1] + y, mix(MAE_IMA[2], 0.44, k)], ry: mix(-0.5, -0.85, k), w0: [[-0.38, -1.25 + y, 0.64], k], w1: j < 0.5 ? [CHAVE13, 1 - j] : [[-0.36, -1.14 + y, 0.93], 2 * j - 1] }; return { he, sh, k, j, y }; };
// 13.19a · e você abraça a sua mãe
const f4 = (c: Ctx): Saida14 => { const e = est13(c.t), S1 = T19B - T19 - 0.16, cam = camI(e, [-0.06, -0.86, 2.5 - 0.12 * c.tt], [-0.02, -0.92, 0.5], 33, 0), f = (u: number): S => { const a = abr(u, S1); return { p: P0(PARADO, COLADO, FELIZ, { o0: 1 - a.k, o1: 1 - a.k, fe: 1, ny: mix(0.25, -0.5, a.k), nr: 0.2 * a.k, np: 0.02, mc: 1, blush: 0.5 * a.k, h0: "solta", h1: "solta", f0: [0.05, 0.1, -0.2 * a.k], f1: [0.05, 0.25, -0.35 * a.k] }), w: a.he }; };
  return noAlto(c, cam, { f, m: (u) => { const a = abr(u, S1); return { p: P0(PENDE(u), F.sorriso, { bags: 0.4, o0: mix(1, 0, a.k), o1: mix(1, 0, a.k), fe: 1, a0: 0.8, a1: 0.8, tears: 0.8, mc: 0.8, blush: 0.45, ny: mix(-0.1, 0.65, a.k), nr: -0.14 * a.k, np: 0.06, h0: "solta", h1: a.j > 0.5 ? "solta" : "punho" }), w: a.sh }; }, olho: 1, sem: ["pombo"], chave: false, porta: 0.03, qE: 2300, qM: 2400, vida: 0.3 }); };
// 13.19b · as mãos pretas fecham nas costas dele. E a chave, no alto, fica sozinha
const f5 = (c: Ctx): Saida14 => { const e = est13(c.t), cam = camI(e, [-0.5, -0.76, 2.45 - 0.05 * c.tt], [0.02, -1.0, 0.52], 33, 0), f = (u: number): S => { const a = abr(u + 0.6, 0.56); return { p: P0(PARADO, COLADO, FELIZ, { o0: 0, o1: 0, fe: 1, gx: 0, ny: -0.5, nr: 0.2, mc: 1, blush: 0.5, h0: "solta", h1: "solta", f0: [0.05, 0.1, -0.2], f1: [0.05, 0.25, -0.35] }), w: a.he }; };
  return noAlto(c, cam, { f, m: (u) => { const a = abr(u + 0.6, 0.56); return { p: P0(PENDE(u), F.sorriso, { bags: 0.4, o0: 0, o1: 0, fe: 1, a0: 0.8, a1: 0.8, tears: 0.8, mc: 0.9, blush: 0.45, ny: 0.6, nr: -0.14, np: 0.04, h0: "solta", h1: "solta" }), w: a.sh }; }, olho: 1, sem: ["pombo"], chave: false, porta: 0.03, qE: 2400, qM: 2500, vida: 0.3 }); };
void paraIma;

export const C13: Plano14[] = [pl("13.1a", T1, a1), pl("13.1b", T1B, a2), pl("13.3a", T3, b1), pl("13.3b", T3B, b2), pl("13.4", T4, b3), pl("13.5", T5, c1), pl("13.6", T6, c2), pl("13.7a", T7, c3), pl("13.7b", T7B, c4), pl("13.8", T8, d1), pl("13.9", T9, d2),
  pl("13.10", T10, e1), pl("13.11", T11, e2), pl("13.12", T12, e3), pl("13.13", T13, e4), pl("13.14", T14, e5), pl("13.15a", T15, e6), pl("13.15b", T15B, e7), pl("13.16", T16, f1), pl("13.17", T17, f2), pl("13.18", T18, f3), pl("13.19a", T19, f4), pl("13.19b", T19B, f5)];
