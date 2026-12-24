// CENA 15 · a conversa. Você de cabeça para baixo do começo ao fim; o topete aponta para o chão. Quase sem corte. Ninguém ri.
import { arte2 } from "../pecas/arte";
import { ArgolaArte, ChapeuArte, JornalArte } from "./miudos-arte3";
import React from "react";
import { NINGUEM, SaidaC } from "../cidade/cena";
import { AVO, MAE } from "../elenco/adultos";
import { AvoE, Mae } from "../elenco/objetos-adultos";
import { Pose, corre, seq, solve } from "../v4/atuar";
import { F } from "./caras8";
import { CapaceteObra } from "../v4/gente-fila";
import { GEO, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PI, V3, cl, kf, mix, mix3, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { L0, Lua8, O, noite } from "./c01";
import { Lz } from "./c12";
import { CASA, LIA15, aoContrario } from "./corrente";
import { LUZ16, cena16 } from "./c14";
import { Lanterna8, NaCabeca } from "./coisas8";
import { ENCOLHIDO, Gigante, KGIG } from "./gigante";
import { Escuro } from "./medos";
import { Botao, FILA, Um } from "./medos2";
import { EU_RUA_CUR } from "./roupas";
import { T, Tf, fala } from "./tempo";
import { L, LIAP, S, mao, pl } from "./util8";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const QT = "#ffe9cf";
const M0: V3 = [0.16, -0.85, 0.1];

// ---------------- os dois, no relógio do filme: todo corte cai na mesma atuação
const esfrega = (t: number) => sm(T("15.2") - 0.25, T("15.2"), t) * (1 - sm(Tf("15.2") - 0.1, Tf("15.2") + 0.35, t));
const EU15 = [
  [0, [F.nervoso, { gx: 0, sweat: 0.4, shk: 0.5 }]], [T("15.2") + 0.1, [F.espanto, { mo: 0.05, o0: 0.95, o1: 0.95, shk: 0.3 }], 0.2], [T("15.2") + 1.1, [F.murcha, { gy: 0.1, mc: -0.2, shk: 0.25 }], 0.4],
  [T("15.3") - 0.35, [F.neutro, { a0: 0.3, a1: 0.3, gy: 0.1, shk: 0.15 }], 0.3], [T("15.3", "Eu") - 0.3, [F.triste, { gx: 0.5, gy: -0.3, tears: 0.15, mc: -0.3 }], 0.3], [T("15.3", "medo"), { gx: 0, gy: 0.05 }, 0.2],
  [T("15.5") - 0.25, [F.triste, { gx: -0.5, gy: -0.35, tears: 0.35, mc: -0.4 }], 0.3], [T("15.5", "respon") - 0.05, [F.triste, { gx: 0, gy: 0.1, tears: 0.55, mc: -0.4 }], 0.25],
  [T("15.6") + 0.5, [F.triste, { gx: 0.7, gy: -0.6, tears: 0.3, mc: 0 }], 0.35], [T("15.7") + 0.3, [F.neutro, { a0: 0.3, a1: 0.3, gx: 0.6, gy: -0.6 }], 0.3], [T("15.8") - 0.3, [F.neutro, { gx: 0, gy: 0.05, a0: 0.25, a1: 0.25, mc: 0.1 }], 0.25], [T("15.8", "fica"), [F.sorriso, { o0: 0.85, o1: 0.85, mc: 0.6, a0: 0.3, a1: 0.3 }], 0.35],
  [T("15.9") + 0.3, [F.espanto, { gy: 0.6, mo: 0.06, o0: 1.05, o1: 1.05 }], 0.25], [T("15.10") + 2.2, [F.fofo, { gy: 0.6, tears: 0.4 }], 0.4], [T("15.11") + 0.8, [F.fofo, { gy: 0.05, tears: 0.6, mc: 0.2 }], 0.4], [T("15.12") - 0.1, [F.sorriso, { tears: 0.4, gy: -0.5, o0: 0.9, o1: 0.9, a0: 0.5, a1: 0.5 }], 0.35],
] as any[];
export const eu15 = (t: number): S => { const e = esfrega(t); return aoContrario({ ...(seq(t, EU15) as Pose), nr: 0.07 * e * Math.sin(t * 17), ny: 0.05 * e * Math.sin(t * 13), tu: 0.12 + 0.35 * e * Math.sin(t * 17) + 0.05 * Math.sin(t * 1.7), m0: [0.26, 0.86, 0.1 + 0.04 * Math.sin(t * 1.9)], m1: [0.26, 0.86, 0.1 - 0.04 * Math.sin(t * 1.9)] }, 0.012 * Math.sin(t * 1.4), 0.012 * Math.sin(t * 0.9)); };
const sim = (t: number) => { const u = t - Tf("15.8") - 0.1; return u < 0 || u > 0.7 ? 0 : 0.26 * Math.sin((u / 0.7) * PI); };
const LIA_F = [
  [0, [F.neutro, { mc: 0.1, a0: 0.3, a1: 0.3 }]], [T("15.1") + 0.5, [F.neutro, { gy: 0.3, a0: 0.45, a1: 0.45 }], 0.3], [T("15.2") - 0.2, [F.sorriso, { mc: 0.5, o0: 0.9, o1: 0.9 }], 0.25], [T("15.3") - 0.1, [F.neutro, { a0: 0.2, a1: 0.2 }], 0.3],
  [T("15.4") - 0.2, [F.neutro, { a0: 0.45, a1: 0.45, o0: 1.05, o1: 1.05, nr: 0.07 }], 0.25], [T("15.5", "respon") + 0.25, [F.espanto, { o0: 1.12, o1: 1.12, mo: 0, a0: 0.6, a1: 0.6, tears: 0.2, nr: 0.03 }], 0.35], [T("15.6") - 0.15, [F.neutro, { gx: 0.35, gy: 0.75, np: -0.12, a0: 0.4, a1: 0.4 }], 0.35],
  [T("15.7") - 0.25, [F.neutro, { gx: 0, gy: 0.05, np: 0, b0: 0.4, a0: 0.2, a1: 0.2 }], 0.25], [T("15.8", "fica") + 0.1, [F.neutro, { mc: 0.25, a0: 0.3, a1: 0.3, o0: 0.95, o1: 0.95 }], 0.3], [T("15.9") - 0.15, [F.neutro, { gy: -0.6, np: 0.12, mc: 0.3 }], 0.3],
  [T("15.11") - 0.25, [F.neutro, { gy: 0.05, np: 0.02, a0: 0.5, a1: 0.5, mc: 0.1 }], 0.3], [T("15.11", "leva"), [F.sorriso, { mc: 0.5, a0: 0.55, a1: 0.55, o0: 0.95, o1: 0.95 }], 0.35], [T("15.12") - 0.1, [F.sorriso, { gy: 0.5, np: -0.1, mc: 0.6 }], 0.3],
] as any[];
/** a palma dela, com o gigante: entre os dois, na altura do peito dela */
const PALMA: V3 = [-200.98, 0.56, 3.12];
const BOLSO: V3 = [-200.79, 1.43, 3.36];
export const lia15 = (t: number): S => { const e = esfrega(t), ab = sm(T("15.9") - 0.2, T("15.9") + 0.25, t), bo = sm(T("15.12") - 0.15, T("15.12") + 0.3, t), tap = 0.035 * Math.max(0, Math.sin((t - T("15.12") - 0.55) * 15)) * (t > T("15.12") + 0.55 && t < T("15.12") + 1.2 ? 1 : 0), p = seq(t, LIA_F) as Pose; return { p: { ...p, np: p.np + sim(t), cp: 0.05 + 0.05 * e, m0: M0, m1: M0, h0: t > T("15.9") && bo < 0.9 ? "aberta" : bo >= 0.9 ? "aberta" : "punho", h1: "aberta" } as Pose, w: { pos: LIA15, ry: L0, w0: [mix3(mix3([-201.1, 0.42, 3.5], PALMA, ab), add(BOLSO, [-0.05 - tap, 0, 0]), bo), Math.max(0.0001, ab)], w1: [[-200.66 + 0.05 * Math.sin(t * 17), 0.68 + 0.03 * Math.cos(t * 17), 3.16], Math.max(0.0001, e)] } }; };
/** quem fala agora */
const dizEu = (t: number): [number, number] | undefined => (t < T("15.3", "voce") ? [T("15.3"), Tf("15.3", "Nao")] : t < T("15.4") - 0.2 ? [T("15.3", "Eu"), Tf("15.3")] : t < T("15.6") - 0.2 ? fala("15.5") : fala("15.8"));
const dizLia = (t: number): [number, number] | undefined => (t < T("15.3") ? [T("15.2"), Tf("15.2", "ne")] : t < T("15.5") - 0.1 ? fala("15.4") : t < T("15.8") - 0.1 ? fala("15.7") : t < T("15.11", "ela") ? [T("15.11"), Tf("15.11", "longe")] : [T("15.11", "leva"), Tf("15.11")]);
const cab = { acesa: 1, exp: 1.3 };

// o plano dos dois: nariz com nariz. `z` = quão perto
const dois = (z: (c: Ctx) => number, extra?: (c: Ctx) => React.ReactNode) => (c: Ctx): SaidaC => { const k = z(c), t0 = c.t - c.tt, cam: Cam = { p: [-200.88, mix(0.98, 0.95, k), mix(1.05, 1.75, k)], l: [-200.88, mix(0.95, 0.93, k), 3.42], fov: 36 }; return { cam, ...cab, foco: 3.42 - cam.p[2], faixa: 1.5, boke: 1.3, sombra: { p: [-200.9, 1, 3.4], r: 2.2 }, nos: <><LUZ16 />{cena16(c, cam, (q) => eu15(t0 + q), (q) => lia15(t0 + q), { dizEu: dizEu(c.t), dizLia: dizLia(c.t), q: 2048, extra: extra?.(c) })}</> }; };
// 15.3 e 15.5 · ele, por cima do ombro dela
const soEle = (c: Ctx): SaidaC => { const t0 = c.t - c.tt, cam: Cam = { p: [-201.72 + 0.03 * c.tt, 1.06, 2.18], l: [-200.6, 0.96, 3.4], fov: 33 }; return { cam, ...cab, foco: 1.62, faixa: 0.7, boke: 2, sombra: { p: [-200.6, 1, 3.4], r: 1.6 }, nos: <><LUZ16 /><Lz p={[-201.9, 1.6, 2.0]} d={1.9} k={0.4} c={QT} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => lia15(t0 + q), { dizEu: dizEu(c.t), q: 2048 })}</> }; };
// 15.4 e 15.7 · ela, por cima do ombro dele
const soEla = (c: Ctx): SaidaC => { const t0 = c.t - c.tt, cam: Cam = { p: [-200.02 - 0.03 * c.tt, 0.96, 2.12], l: [-201.2, 0.88, 3.42], fov: 33 }; return { cam, ...cab, foco: 1.72, faixa: 0.7, boke: 2, sombra: { p: [-201.2, 0.8, 3.4], r: 1.6 }, nos: <><LUZ16 /><Lz p={[-199.9, 1.5, 1.9]} d={1.9} k={0.4} c={QT} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => lia15(t0 + q), { dizLia: dizLia(c.t), q: 2048 })}</> }; };
// 15.6 · dos olhos dela: o botão, agarrado na gola, e se esconde atrás do cordão
const GOLA = (s: S): V3 => { const j = solve(EU_RUA_CUR, s.p, s.w), v = j.sho[1].clone().lerp(j.neck, 0.42).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
const botao = (c: Ctx): SaidaC => { const t0 = c.t - c.tt, s = eu15(c.t), b = T("15.6", "Ele") - t0, esc = sm(1.4, 1.65, c.tt) * (1 - sm(b - 0.1, b + 0.15, c.tt)), W = add(GOLA(s), [-0.15, 0.02 - 0.0 * esc, 0.02 + 0.055 * esc]), cam: Cam = { p: add(W, [-0.66 + 0.02 * c.tt, -0.04, -0.2]), l: add(W, [0, 0.03, -0.01]), fov: 33, near: 0.03 }; return { cam, ...cab, foco: 0.7, faixa: 0.4, boke: 1.8, sombra: { p: W, r: 0.7 }, nos: <><LUZ16 /><Lz p={add(W, [-0.7, 0.35, -0.5])} d={0.95} k={0.7} c={QT} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => { const e = lia15(t0 + q); return { ...e, w: { ...e.w, pos: add(e.w.pos as V3, [0, -8, 0]) } }; } /* ela está entre a lente e o botão: neste plano sai de cena */, { q: 1600 })}<Botao p={W} ry={O - 0.25} s={1.25} t={c.t} ol={[kf(c.tt, [[0, 0], [0.8, 0], [0.95, -0.9, "out"], [1.4, -0.9], [b, 0.6, "out"]]), kf(c.tt, [[0, 0], [b, 0], [b + 0.3, 0.7, "out"]])]} m0={[-0.056, 0.012, 0.0]} m1={[0.056, 0.012, 0.0]} h0="punho" h1="punho" /></> }; };

// 15.9 e 15.10 · na palma: um gigante do tamanho de um chaveiro, de topete
const S_CH = 0.0021;
export const Chaveiro: React.FC<{ c: Ctx; cam: Cam; p: V3; ry: number; ola?: number; s?: number }> = ({ c, cam, p, ry, ola = 0, s = S_CH }) => { const sent = ENCOLHIDO({ br: 0.05 * Math.sin(c.t * 2), ...(ola > 0 ? { ...F.sorriso, np: mix(0.5, -0.32, ola), cp: mix(0.62, 0.2, ola), gy: 0.6 * ola, m1: [mix(-0.38, 0.5, ola), mix(-0.55, 0.6 + 0.12 * Math.sin(c.t * 12), ola), mix(0.78, 0.2, ola)] as V3, h1: "aberta" } : {}) } as any), al = KGIG * s; return <><Gigante c={c} cam={cam.p} at={() => ({ p: sent, w: { pos: [p[0], p[1] + 0.2 * al * 0.06, p[2]], ry, k: al } })} q={1000} casas={0} mato={0} vida={0} />{arte2() ? <ArgolaArte p={[p[0], p[1] + 1.93 * al * 0.62, p[2]]} ry={ry} s={0.028} /> : <Traco.Provider value={0.0025}><TM geo={GEO.torF} c="#ffd23f" p={[p[0], p[1] + 1.93 * al * 0.62, p[2]]} r={[0, ry, 0]} s={0.028} /></Traco.Provider>}</>; };
const palma = (n: 0 | 1) => (c: Ctx): SaidaC => { const t0 = c.t - c.tt, L1 = lia15(c.t), M = mao(LIAP, L1, 0, 0.028), v = T("15.10", "chaveiro") - t0, vira = n ? sm(v - 1.0, v - 0.45, c.tt) : 0, ola = n ? sm(v - 0.35, v, c.tt) : 0, cam: Cam = { p: add(PALMA, n ? [-0.03, 0.2, -0.62] : [-0.12, 0.26, -0.78]), l: add(PALMA, [0, n ? 0.055 : 0.05, 0]), fov: n ? 27 : 32, near: 0.03 }; return { cam, ...cab, foco: n ? 0.64 : 0.8, faixa: 0.35, boke: 1.8, sombra: { p: PALMA, r: 0.6 }, nos: <><LUZ16 /><Lz p={add(PALMA, [-0.3, 0.6, -0.7])} d={0.95} k={0.7} c={QT} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => { const l = lia15(t0 + q); return n && vira > 0 && vira < 1 ? { p: { ...l.p, h1: "punho" } as Pose, w: { ...l.w, w1: [add(M, [mix(-0.07, 0.05, vira), 0.05, -0.05]), 1] } } : l; }, { q: 1600 })}{n || c.tt > 0.25 ? <Chaveiro c={c} cam={cam} p={add(M, [0, -0.004, 0])} ry={mix(0.25, PI - 0.1, vira)} ola={ola} /> : null}</> }; };
/** com o chaveiro na mão dela, nos planos de longe */
const comChaveiro = (c: Ctx) => { const M = mao(LIAP, lia15(c.t), 0, 0.028); return c.t < T("15.12") + 0.25 ? <Chaveiro c={c} cam={{ p: [-200.9, 1, 1], l: [0, 0, 0], fov: 30 }} p={M} ry={PI / 2 - 0.4} ola={1} /> : null; };
// 15.12 · o bolso; ela dá um tapinha. De ponta-cabeça, quem se segura na beirada é ele
const bolso = (c: Ctx): SaidaC => { const t0 = c.t - c.tt, cam: Cam = { p: add(BOLSO, [-0.72, -0.12, -1.05]), l: add(BOLSO, [0.03, -0.05, 0]), fov: 34 }; return { cam, ...cab, foco: 1.27, faixa: 0.6, boke: 1.6, sombra: { p: BOLSO, r: 1.1 }, nos: <><LUZ16 /><Lz p={add(BOLSO, [-0.9, 0.5, -1.0])} d={1.5} k={0.7} c={QT} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => lia15(t0 + q), { q: 1600, extra: comChaveiro(c) })}{c.t > T("15.12") + 0.25 ? <Chaveiro c={c} cam={cam} p={add(BOLSO, [0.075, -0.075, -0.03])} ry={-PI / 2 - 0.35} ola={1} s={S_CH * 0.8} /> : null}</> }; };

// o fim da conversa, de longe: a mãe de capacete, a avó de lanterna, e quarenta monstros tentando parecer gente
const Jornal: React.FC<{ p: V3; ry: number; s?: number }> = ({ p, ry, s = 1 }) => arte2() ? <JornalArte p={p} ry={ry} s={s} /> : <group position={p} rotation={[0.25, ry, 0]} scale={s}>{[-1, 1].map((k) => <group key={k} rotation={[0, -k * 0.35, 0]}><Cx s={[0.42, 0.56, 0.015]} p={[k * 0.2, 0, 0]} c="#fff8ea" rd={0.006} /><Cx s={[0.3, 0.18, 0.005]} p={[k * 0.2, 0.12, 0.012]} c={k < 0 ? "#ff9f43" : "#8fd0f0"} rd={0.002} noOl />{[0, 1, 2].map((i) => <Cx key={i} s={[0.3, 0.02, 0.005]} p={[k * 0.2, -0.05 - 0.07 * i, 0.012]} c="#b9b2c8" rd={0.002} noOl />)}</group>)}</group>;
const Chapeu: React.FC<{ p: V3; c: string; s?: number }> = ({ p, c, s = 1 }) => arte2() ? <ChapeuArte p={p} c={c} s={s} /> : <group position={p} rotation={[0, 0, 0.12]} scale={s}><TM geo={GEO.cyl} c={c} s={[0.78, 0.05, 0.78]} /><TM geo={GEO.cyl} c={c} p={[0, 0.17, 0]} s={[0.46, 0.32, 0.46]} /><TM geo={GEO.cyl} c="#fff4e2" p={[0, 0.07, 0]} s={[0.48, 0.07, 0.48]} noOl /></group>;
const ALT: Record<string, number> = { ralo: 1.75, elevador: 2.6, olhos: 1.9, aranha: 1.2, telefone: 0.95, balao: 1.25, injecao: 1.5, dente: 1.05, sombra: 0.85, geladeira: 1.5, brocolis: 1.2, palhaco: 1.4, cortina: 1.5, boneca: 1.15, espelho: 1.45, meia: 0.98, vento: 1.2, onda: 1.15, escada: 1.3, despertador: 1.2 };
const longe = (c: Ctx): SaidaC => { const t0 = c.t - c.tt, cam: Cam = { p: [-204.6 - 0.12 * c.tt, 1.25, 3.0], l: [-196.5, 1.12, -0.2], fov: 50 }, xm = (q: number) => mix(-183, -194.5, cl((q + 0.2) / 2.6)), xa = (q: number) => mix(-181, -189, cl((q + 0.2) / 2.6)), mae = L(c, (q) => ({ p: { ...P0(F.panico, { sweat: 0.6 }), ...corre(xm(q) * 4.4, 0.9) } as Pose, w: { pos: [xm(q), 0.02, 0.6], ry: O } })), avo = L(c, (q) => ({ p: { ...P0(F.espanto, { mo: 0.3 }), ...corre(xa(q) * 5.2, 0.5), m1: [0.1, 0.05, 0.75], h1: "punho" } as Pose, w: { pos: [xa(q), 0.14, 2.4], ry: O } })), av = avo(c.t), LM = mao(AVO, av, 1, 0.02);
  return { cam, ...cab, foco: 5, faixa: 60, boke: 0, sombra: { p: [-197, 0.5, 0], r: 9 }, nos: <><LUZ16 /><Lz p={[-200, 4.5, 2.4]} d={6} k={0.6} c={QT} /><Lz p={[-191, 5, 1]} d={7} k={0.7} c={QT} /><Lua8 cam={cam.p} az={-0.5} el={0.3} r={0.12} />{cena16(c, cam, (q) => eu15(t0 + q), (q) => lia15(t0 + q), { q: 1300 })}
    <Mae at={mae} t={c.t} t0={t0} cam={cam.p} q={900} seed={2} /><NaCabeca d={MAE} at={mae} t={c.t} seed={2}><CapaceteObra /></NaCabeca><AvoE d={AVO} at={avo} t={c.t} t0={t0} cam={cam.p} q={800} seed={3} /><Lanterna8 p={LM} r={[0, 0, PI / 2]} s={1.1} on={1} />
    {FILA.slice(0, 26).map((f, i) => { const fundo = i % 2, x = -199.2 + Math.floor(i / 2) * 1.28 + 0.3 * fundo, z = -2.2 - 1.5 * fundo - 0.25 * rnd(i), h = (ALT[f.q] ?? 1.3) * f.s, j = i % 3 === 0 && f.q !== "elevador" && f.q !== "aranha"; return <React.Fragment key={i}><Um f={f} p={[x, 0.02, z]} ry={-0.55 + 0.4 * (rnd(i) - 0.5)} t={c.t + i * 0.4} ol={[0.9 * Math.sin(i * 2.1) > 0 ? 0.9 : -0.9, 0.7]} br={0.7} bo={i % 4 === 1 ? 0.12 : 0} {...(j ? { m0: [-0.22, 0.62, 0.55] as V3, m1: [0.22, 0.62, 0.55] as V3, h0: "punho", h1: "punho" } : {})} />{j ? <Jornal p={[x + 0.55 * f.s * Math.sin(-0.55), 0.02 + 0.66 * f.s, z + 0.55 * f.s * Math.cos(-0.55)]} ry={-0.55} s={0.9 * f.s} /> : i % 3 === 1 ? <Chapeu p={[x, 0.02 + h, z]} c={["#8a4a20", "#4a3aa6", "#2f9c82"][i % 3]} s={0.9 * f.s} /> : null}</React.Fragment>; })}
    <Escuro p={[-198.0, 0.02, -4.9]} ry={-0.5} s={0.85} t={c.t} manga={6} ol={[0.8, 0.6]} br={0.6} m0={[-0.3, 1.0, 0.5]} m1={[0.3, 1.0, 0.5]} h0="punho" h1="punho" /></> }; };

export const C15: Plano8[] = [
  pl("15.1", T("15.1") - 0.5, dois((c) => 0.12 * c.tt / 5), noite), pl("15.3", T("15.3") - 0.45, soEle, noite), pl("15.4", T("15.4") - 0.18, soEla, noite), pl("15.5", T("15.5") - 0.35, dois((c) => 0.35 + 0.1 * c.tt), noite),
  pl("15.6", T("15.6") - 0.2, soEla, noite), pl("15.6b", T("15.6") + 0.85, botao, noite), pl("15.7", T("15.7") - 0.16, soEla, noite), pl("15.8", T("15.8") - 0.2, dois((c) => 0.5 + 0.05 * c.tt), noite),
  pl("15.9", T("15.9") - 0.1, palma(0), noite), pl("15.10", T("15.10") - 0.16, palma(1), noite), pl("15.11", T("15.11") - 0.25, dois((c) => 0.45 + 0.04 * c.tt, comChaveiro), noite), pl("15.12", T("15.12") - 0.2, bolso, noite), pl("15.13", Tf("15.12") + 0.3, longe, noite)];
void NINGUEM; void CASA;
