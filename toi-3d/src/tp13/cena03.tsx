// 3 · Cozinha, dia um: um quilo. A cena é no chão, na frente da mesa (z 1,5 a 2,4), na altura do filhote. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import type { SaidaC } from "../cidade/cena";
import { PONTOS } from "../cidade/pontos";
import { HEROI, LIA } from "../elenco/gente";
import { TURNO } from "../elenco/mae";
import { AvoE, Mae } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { MesaCozinha } from "../pecas/cozinha/mesa";
import { P, superficie } from "../pecas/formas";
import { comum } from "../v4/gente-fila";
import { Quase as Cao, QuaseP } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { Quase } from "./capa";
import { K } from "./cena02";
import { GEO } from "../v4/malha";
import { Plano13, TAM, cena, dito, fala, naCozinha } from "./util";

const S = TAM(1), CH = -0.263 * (K / 0.56);
/** sentado no chão de pernas cruzadas */
export const NOCHAO = { f0: [0.1, 1.02, 0.9] as V3, f1: [0.1, 1.02, 0.9] as V3, p0: -0.4, p1: -0.4 };
const EU: V3 = [0, CH, 1.86], COLO: V3 = [0, 0.17, 2.08], QM: V3 = [0.6, 0, 1.72], QL: V3 = [-0.62, 0, 1.98], QV: V3 = [-1.12, 0, 1.42];
const feliz: QuaseP["f"] = { abre: 0.35, sorri: 1, baixo: 0.2 };
const Eu: React.FC<{ t: number; cam: V3; keys: any[]; q?: number; w?: any }> = ({ t, cam, keys, q = 1200, w = {} }) => <Vivo d={HP} at={(u) => ({ p: seq(u, keys as any), w: { pos: EU, ry: 0, k: K, ...w } })} t={t} t0={0} cam={cam} q={q} seed={1} />;
const segura = { ...NOCHAO, m0: [0.02, -0.62, 0.5] as V3, m1: [0.02, -0.62, 0.5] as V3, h0: "aberta" as const, h1: "aberta" as const, np: 0.3, gy: -0.7 };
const Lia: React.FC<{ t: number; cam: V3; keys: any[]; q?: number; w?: any }> = ({ t, cam, keys, q = 1000, w = {} }) => <Vivo d={LIA} at={(u) => ({ p: seq(u, keys as any), w: { pos: QL, ry: 0.75, k: 0.37, ...w } })} t={t} t0={0} cam={cam} q={q} seed={3} />;
const Ela: React.FC<{ t: number; cam: V3; keys: any[]; q?: number; w?: any }> = ({ t, cam, keys, q = 1000, w = {} }) => <Mae at={(u) => ({ p: seq(u, keys as any), w: { pos: QM, ry: -0.85, ...w } })} t={t} t0={0} cam={cam} q={q} seed={2} />;
const Vo: React.FC<{ t: number; cam: V3; keys: any[]; q?: number; w?: any }> = ({ t, cam, keys, q = 900, w = {} }) => <AvoE at={(u) => ({ p: seq(u, keys as any), w: { pos: QV, ry: 0.6, ...w } })} t={t} t0={0} cam={cam} q={q} seed={4} />;
const coz = (c: Ctx, cam: Cam, nos: React.ReactNode, o: any = {}): Saida => naCozinha(c, cam, <><MesaCozinha t={c.t} />{nos}</>, { dia: 0.8, ...o, coz: { semFrente: true, luz: 0.7, ...(o.coz ?? {}) } });
/** a pedra da coleção: volta na 10 e na 18 */
export const Pedra: React.FC<{ p: V3; s?: number; r?: V3 }> = ({ p, s = 0.09, r = [0.2, 0.4, 0] }) => <P geo={superficie("tp13-pedra", (u, v) => { const a = u * 2 * PI, b = (v - 0.5) * PI, k = 0.5 * (1 + 0.12 * Math.sin(a * 2 + 1) * Math.cos(b) + 0.08 * Math.sin(a * 3 + b * 4)); return [1.25 * k * Math.cos(b) * Math.cos(a), 0.8 * k * Math.sin(b), k * Math.cos(b) * Math.sin(a)]; }, 32, 20)} p={p} s={[s, s, s]} r={r} m="pedra" c="#8f94b8" />;

/** o casaco tem uma barriga que se mexe; ninguém percebe, só a colher da Lia para no ar */
const p03a = (c: Ctx): Saida => { const { tt } = c, u = cl(tt / 2.4), x = mix(2.1, 0.75, ease("out", u)), mexe = 0.02 * Math.sin(tt * 9) * (tt > 0.8 ? 1 : 0), cam: Cam = { p: [-0.35, 1.18, 4.25], l: [0.05, 0.86, 1.3], fov: 40 }, fase = x * TURNO.passo;
  return coz(c, cam, <><Ela t={tt} cam={cam.p} q={1100} w={{ pos: [x, 0, 1.75], ry: -0.75 }} keys={[[0, [P0({ ...TURNO.anda(-fase), bags: 0.6 }), { m1: [-0.12, -0.3, 0.42], h1: "aberta", m0: [0.12, -0.5, 0.4], h0: "aberta" }]], [2.2, [F.sorriso, { bags: 0.5, gx: -0.5, gy: -0.3, ...both([0, 0, 0]), m1: [-0.12, -0.3, 0.42], m0: [-0.05, -0.38, 0.45] }], 0.3]]} />
    <P geo={GEO.sphM} p={[x - 0.19 + mexe, 0.73 + 0.012 * Math.abs(Math.sin(fase)), 1.94]} r={[0, -0.75, 0.2 * Math.sin(tt * 7)]} s={[0.3, 0.27 + 0.03 * Math.sin(tt * 9), 0.22]} m="brim" c="#e2762a" />
    <Eu t={tt} cam={cam.p} keys={[[0, [F.tedio, NOCHAO, { ...both([0.1, -0.62, 0.45], "punho"), np: 0.2 }]], [1.5, [F.espanto, { mo: 0.05, np: -0.15, gx: 0.7, gy: 0.5, ny: 0.4 }], 0.2]]} />
    <Lia t={tt} cam={cam.p} keys={[[0, [F.neutro, { m1: [0.1, 0.1, 0.62], h1: "pinca", gx: 0.2 }]], [1.1, [F.desconfia, { ny: 0.55, gx: 0.7 }], 0.2]]} /><Vo t={tt} cam={cam.p} keys={[[0, [F.neutro, { np: 0.2, gy: -0.6, ...both([0, -0.3, 0.6], "punho") }]]]} /></>, { foco: [0.4, 0.8, 1.8], faixa: 2.4 }); };
/** as duas mãos dela descem no quadro; ele abre um bocejo maior que a cabeça */
const p03b = (c: Ctx, corte = 0): Saida => { const { tt } = c, f = fala("03b", 1), d = ease("out", cl((tt - 0.1) / 0.8)), y = mix(0.62, COLO[1], d), boc = sm(f + 0.3, f + 0.75, tt) * (1 - sm(f + 1.5, f + 1.9, tt)), cam: Cam = corte ? { p: [0.22, 0.46, 2.98], l: [0, 0.35, 2.05], fov: 25 } : { p: [0.16, 0.72, 3.3], l: [0.02, 0.42, 1.95], fov: 32 };
  return coz(c, cam, <><Quase p={[COLO[0], y, COLO[2]]} ry={0.1} s={S} t={c.t} pose="senta" idade={0} f={{ palp: 0.9 * boc, abre: 1.0 * boc, sorri: 0.4, gy: 0.4 }} cab={[-0.35 * boc, 0, 0.1]} rabo={0.3} topete={0.5} />
    <Eu t={tt} cam={cam.p} q={1500} keys={[[0, [F.espanto, segura, { mo: 0.05, gy: -0.4, m0: [0.3, -0.5, 0.45], m1: [0.3, -0.5, 0.45] }]], [0.8, [F.espanto, segura, { mo: 0.2 }], 0.2], [f + 0.8, [F.sorriso, segura], 0.3]]} />
    <Ela t={tt} cam={cam.p} w={{ w0: [[0.12, y + 0.08, 2.04], 1 - sm(1.2, 1.7, tt)], w1: [[-0.12, y + 0.08, 2.04], 1 - sm(1.2, 1.7, tt)] }} keys={[[0, [F.sorriso, { ag: 0.6, pit: 0.35, np: 0.2, gy: -0.6 }]]]} /></>, { foco: [0, 0.4, 2.05], faixa: 0.8, boke: 1.6 }); };
const p03c = (c: Ctx): Saida => { const { tt } = c, f = fala("03c") + 1.7, cam: Cam = { p: [-0.62, 1.02, 3.35], l: [0.32, 0.92, 1.72], fov: 33 };
  return coz(c, cam, <><Quase p={COLO} ry={0.2} s={S} t={c.t} pose="senta" idade={0} f={feliz} rabo={0.4} topete={0.5} /><Eu t={tt} cam={cam.p} q={700} keys={[[0, [F.sorriso, segura]], [f + 0.4, [F.neutro, { np: -0.1, ny: 0.5, gx: 0.6, gy: 0.4 }], 0.25]]} />
    <Ela t={tt} cam={cam.p} q={1700} keys={[[0, [F.sorriso, { ag: 0.62, pit: 0.2, np: 0.15, gy: -0.5, bags: 0.5, ...both([0.1, -0.6, 0.35], "aberta") }]], [f - 0.3, [F.sorriso, { gx: -0.35, gy: -0.1, np: 0.05, a0: 0.45, a1: 0.45, o0: 0.75, o1: 0.75 }], 0.4]]} /></>, { foco: [0.5, 0.9, 1.75], faixa: 0.7, boke: 1.7 }); };
/** a pedra é maior */
const p03d = (c: Ctx, corte = 0): Saida => { const { tt } = c, f = dito("03d", "a", 2), px = mix(-0.42, -0.2, ease("out", cl((tt - 0.4) / 0.6))), lam = sm(f + 0.5, f + 0.7, tt) * (1 - sm(f + 1.3, f + 1.5, tt)), cam: Cam = corte ? { p: [0.2, 0.38, 2.98], l: [-0.13, 0.3, 2.1], fov: 23 } : { p: [-0.3, 0.55, 3.25], l: [-0.24, 0.37, 2.0], fov: 31 };
  return coz(c, cam, <><Quase p={COLO} ry={-0.15 - 0.5 * lam} s={S} t={c.t} pose="senta" idade={0} f={{ abre: 0.5 * lam, sorri: 1, gx: -0.7 }} cab={[0.25 * lam, -0.4 * sm(0.6, 0.9, tt), 0]} rabo={0.5} topete={0.5} /><Pedra p={[px, 0.32, 2.12]} s={0.34} />
    <Eu t={tt} cam={cam.p} keys={[[0, [F.sorriso, segura, { gx: -0.4 }]]]} /><Lia t={tt} cam={cam.p} q={1500} w={{ pos: [-0.55, 0, 2.0], w0: [[px - 0.02, 0.24, 2.16], 1], w1: [[px + 0.02, 0.24, 2.16], 0.0] }} keys={[[0, [F.determinado, { ag: 0.5, np: 0.2, gx: 0.5, gy: -0.6 }]], [f + 0.1, [F.sagaz, { np: 0.05, gx: 0.4 }], 0.2], [f + 0.7, [F.espanto, { mo: 0.15, gy: -0.6 }], 0.15]]} /></>, { foco: [-0.1, 0.35, 2.1], faixa: 0.7, boke: 1.5 }); };
/** a avó levanta uma orelha e solta: uma fica em pé, outra cai */
const p03e = (c: Ctx, corte = 0): Saida => { const { tt } = c, f1 = fala("03e", 1), f2 = fala("03e", 2), o = sm(0.5, 0.9, tt), cam: Cam = corte ? { p: [0.05, 0.42, 3.0], l: [0, 0.4, 2.05], fov: 26 } : { p: [0.05, 0.95, 4.35], l: [-0.04, 0.72, 1.8], fov: 36 };
  return coz(c, cam, <><Quase p={COLO} ry={0} s={S} t={c.t} pose="senta" idade={0} f={{ ...feliz, sorri: 1 }} ore={[1.5 * o, 0]} cab={[0, 0, 0.18 * sm(f2, f2 + 0.3, tt)]} rabo={0.5} topete={0.5} /><Eu t={tt} cam={cam.p} keys={[[0, [F.sorriso, segura]], [f1, [F.sorriso, segura, { np: 0, gx: 0.5, gy: 0.3 }], 0.2], [f2 + 0.2, [F.alegre, segura], 0.2]]} />
    <Vo t={tt} cam={cam.p} q={1200} w={{ pos: [-0.72, 0, 1.75], ry: 0.8, w1: [[-0.1, 0.5, 2.05], sm(0.2, 0.5, tt) * (1 - sm(1.0, 1.3, tt))] }} keys={[[0, [F.desconfia, { ag: 0.35, pit: 0.35, np: 0.1, gy: -0.6 }]], [f1 - 0.2, [F.desconfia, { ag: 0.1, pit: 0.05, ny: 0.5, gx: 0.6 }], 0.25], [f2 + 0.3, [F.sorriso, { np: 0.1 }], 0.3]]} />
    <Ela t={tt} cam={cam.p} q={1200} keys={[[0, [F.sorriso, { ag: 0.5, gx: -0.6 }]], [f1, [F.sagaz, { ag: 0.45, nr: 0.15, gx: -0.7, ...both(M.ombros, "aberta") }], 0.2]]} /></>, { foco: [0, 0.6, 2], faixa: 1.6 }); };
/** três batidas: a orelha errada · tenta parecer grande · «senta»: ele deita */
const p03f = (c: Ctx): Saida => { const { tt } = c, w = [0, dito("03f", "quase", 1) - 0.08, dito("03f", "quase", 2) - 0.08], n = tt < w[1] ? 0 : tt < w[2] ? 1 : 2, u = tt - w[n], cam: Cam = [{ p: [0.25, 0.3, 3.0], l: [0, 0.22, 2.2], fov: 26 }, { p: [-0.1, 0.1, 3.1], l: [0, 0.28, 2.2], fov: 30 }, { p: [0.55, 0.9, 4.0], l: [-0.25, 0.52, 2.0], fov: 37 }][n] as Cam, x = ease("back", cl(u / 0.25));
  return coz(c, cam, <>{n === 0 ? <Quase p={[0, 0, 2.2]} ry={0.2} s={S * 1.15} t={c.t} pose="senta" idade={0} f={feliz} ore={[1.5, 0]} cab={[0, 0, 0.3 * x]} rabo={0.8} topete={0.5} /> : n === 1 ? <Quase p={[0, 0, 2.2]} ry={0.05} s={S * 1.15} t={c.t} pose="senta" idade={0} f={{ sorri: 0.6, sb: 1 }} maos={[[-0.36, 1.0 * x, 0.7], [0.36, 1.02 * x, 0.7]]} cab={[-0.25 * x, 0, 0]} topete={1} /> : <Quase p={[0, 0, 2.2]} ry={0.3} s={S * 1.15} t={c.t} pose={u < 0.55 ? "quatro" : "deita"} idade={0} f={{ sorri: 1, palp: u > 0.9 ? 0.6 : 0 }} rabo={0.8} topete={0.4} />}
    {n === 2 ? <Vo t={u} cam={cam.p} w={{ pos: [-0.75, 0, 1.75], ry: 0.8 }} keys={[[0, [F.determinado, { m1: [0.1, -0.1, 0.8], h1: "aberta", ag: 0.2 }]], [0.75, [F.desconfia, { m1: M.quadril, h1: "punho" }], 0.2]]} /> : null}</>, { foco: [0, 0.2, 2.2], faixa: 0.7, boke: 1.8 }); };
/** do chão, na altura dele: três pares de pés; ele cheira o pão, olha para nós, e escala a perna do menino */
const p03g = (c: Ctx, corte = 0): Saida => { const { tt } = c, a = [0, dito("03g", "ele", 1), dito("03g", "olha", 1), dito("03g", "e")], C: V3 = [0, 0, 2.45];
  const pos = kf3(tt, [[0, C], [a[1], C], [a[1] + 0.5, [-0.22, 0, 2.4]], [a[2], [-0.22, 0, 2.4]], [a[2] + 0.5, [-0.3, 0, 2.15]], [a[3], [-0.28, 0, 2.18]], [a[3] + 0.9, [0, 0.02, 2.3]], [a[3] + 1.35, COLO]]), ry = kf(tt, [[0, 0], [a[1], -1.0], [a[2], -2.1], [a[2] + 0.9, -2.1], [a[3] - 0.1, 0.1], [a[3] + 0.4, 2.6], [a[3] + 0.9, 3.1], [a[3] + 1.4, 0.1]]), anda = tt > a[3] - 0.1 && tt < a[3] + 0.95, chegou = tt > a[3] + 1.35;
  const cam: Cam = corte ? { p: [0.3, 0.5, 3.35], l: [-0.02, 0.44, 1.95], fov: 34 } : { p: [0.32, 0.3, 3.85], l: [-0.06, 0.5, 1.9], fov: 45 };
  return coz(c, cam, <><Quase p={pos} ry={ry} s={S} t={c.t} pose={chegou || !anda ? "senta" : "quatro"} passo={anda ? [tt * 16, 1] : [0, 0]} idade={0} f={{ gx: 0, gy: 0.4, sorri: chegou ? 1 : 0.3 }} rabo={chegou ? 1 : 0.4} topete={0.5} />
    <Eu t={tt} cam={cam.p} q={1300} keys={[[0, [F.nervoso, NOCHAO, { sweat: 0, ...both([0.16, -0.6, 0.4], "aberta"), np: 0.15, gy: -0.6 }]], [a[1], [F.murcha, { mc: -0.2, gx: -0.4 }], 0.3], [a[3] + 0.5, [F.espanto, { mo: 0.1, gx: 0, gy: -0.7, np: 0.25 }], 0.15], [a[3] + 1.4, [F.espanto, segura, { mo: 0.05 }], 0.2]]} />
    <Pedra p={[-0.45, 0.3 - 0.16 * sm(a[1], a[1] + 0.4, tt), 2.2]} s={0.3} /><Lia t={tt} cam={cam.p} w={{ w1: [[-0.45, 0.24 - 0.14 * sm(a[1], a[1] + 0.4, tt), 2.2], 1], w0: [[-0.55, 0.24 - 0.14 * sm(a[1], a[1] + 0.4, tt), 2.16], 1] }} keys={[[0, [F.sorriso, { ag: 0.4, gx: 0.4, gy: -0.6 }]], [a[1], [F.esperanca, { ag: 0.75, np: 0.2 }], 0.25], [a[2] + 0.3, [F.murcha, { ag: 0.5 }], 0.3], [a[3] + 1.5, [F.sagaz, { ag: 0.2, gx: 0.6 }], 0.3]]} />
    <Vo t={tt} cam={cam.p} w={{ pos: [-0.98, 0, 1.55] }} keys={[[0, [F.sorriso, { ag: 0.2, gy: -0.6 }]], [a[2], [F.sorriso, { ag: 0.55, pit: 0.4, m1: [0.2, -0.5, 0.65], h1: "pinca" }], 0.25], [a[3] + 1.5, [F.alegre, { ag: 0.1, pit: 0 }], 0.3]]} /><P geo={superficie("tp13-pao", (u, v) => { const q = u * 2 * PI, b = (v - 0.5) * PI; return [0.5 * Math.cos(b) * Math.cos(q), 0.32 * Math.sin(b), 0.36 * Math.cos(b) * Math.sin(q)]; }, 24, 16)} p={[-0.52, mix(0.62, 0.24, sm(a[2], a[2] + 0.35, tt)), 2.02]} s={[0.1, 0.1, 0.1]} m="pao" c="#e2a05a" />
    <Ela t={tt} cam={cam.p} keys={[[0, [F.sorriso, { ag: 0.3, gx: -0.5, gy: -0.6, bags: 0.4 }]], [a[3] + 1.4, [F.sorriso, { a0: 0.4, a1: 0.4, nr: 0.12 }], 0.3]]} /></>, { foco: pos, faixa: 1.3, boke: 1.2 }); };
/** olha para trás, para ver se era com outra pessoa */
const p03h = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.1, 0.66, 3.2 - 0.03 * tt], l: [0, 0.52, 1.9], fov: 29 };
  return coz(c, cam, <><Quase p={COLO} ry={0.0} s={S} t={c.t} pose="senta" idade={0} f={{ sorri: 0.8, gy: 0.8 }} cab={[-0.45, 0, 0]} rabo={0.7} topete={0.5} /><Eu t={tt} cam={cam.p} q={2000} keys={[[0, [F.espanto, segura, { mo: 0, gy: -0.8 }]], [0.8, [F.neutro, { ny: 1.0, gx: 0.9, gy: 0.2, np: 0 }], 0.25], [1.7, [F.espanto, { mo: 0, ny: 0, gx: 0, gy: -0.8, np: 0.25 }], 0.25], [2.5, [F.sorriso, { a0: 0.45, a1: 0.45, o0: 0.9, o1: 0.9 }], 0.4]]} /></>, { foco: [0, 0.58, 1.95], faixa: 0.6, boke: 2 }); };
const p03i = (c: Ctx, corte = 0): Saida => { const { tt } = c, gira = ease("io", cl((tt - 0.1) / 1.0)), dorme = tt > 1.3, r = 0.5 + 0.5 * Math.sin(tt * 2.2), cam: Cam = corte ? { p: [-0.3, 0.42, 2.72], l: [0, 0.24, 2.1], fov: 23 } : { p: [0.2, 0.74, 3.1], l: [0, 0.33, 2.0], fov: 30 };
  return coz(c, cam, <><Quase p={[COLO[0], COLO[1] + (dorme ? 0.004 * r : 0), COLO[2]]} ry={mix(0, 2 * PI + 0.5, gira)} s={S * (dorme ? 1 + 0.012 * r : 1)} t={c.t} pose={dorme ? "deita" : "quatro"} passo={dorme ? [0, 0] : [tt * 14, 0.8]} idade={0} f={{ palp: sm(1.5, 2.1, tt), sorri: 0.6 }} cabP={dorme ? [0, -0.1, 0.04] : [0, 0, 0]} topete={0.3} /><Eu t={tt} cam={cam.p} q={1000} keys={[[0, [F.sorriso, segura, { np: 0.4, gy: -0.9 }]]]} /></>, { foco: [0, 0.27, 2.1], faixa: 0.45, boke: 2 }); };
/** a promessa: boca e orelha; ao fundo a mãe parou de lavar o copo */
const p03j = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-0.2, 0.8, 3.4], l: [0.27, 0.54, 1.9], fov: 38 };
  return coz(c, cam, <><Quase p={[COLO[0], COLO[1] + 0.05, COLO[2]]} ry={0.4} s={S} t={c.t} pose="deita" idade={0} f={{ palp: 1, sorri: 0.6 }} ore={[0.12 * Math.sin(tt * 13) * (0.5 + 0.5 * Math.sin(tt * 2.1)), 0]} topete={0.3} /><Eu t={tt} cam={cam.p} q={1800} keys={[[0, [F.sorriso, segura, { np: 0.42, cp: 0.22, o0: 0.6, o1: 0.6, a0: 0.45, a1: 0.45, b0: 0.25, b1: 0.25, gy: -0.8, mo: 0.18, mr: 0.6, mw: 0.35, ny: -0.35 }]], [1.2, [{ mo: 0.32 }], 0.1], [1.6, [{ mo: 0.12 }], 0.1], [2.4, [{ mo: 0.3 }], 0.1], [2.9, [{ mo: 0, mc: 0.6 }], 0.15]]} />
    <Mae at={(u) => ({ p: seq(u, [[0, [F.neutro, { np: 0.2, gy: -0.6, ...both([-0.05, -0.35, 0.6], "punho") }]], [1.3, [F.sorriso, { ny: 0.9, np: 0, gx: 0.6, gy: -0.2, a0: 0.4, a1: 0.4 }], 0.4]]), w: { pos: [1.95, 0, -0.9], ry: PI - 0.3 } })} t={tt} t0={0} cam={cam.p} q={700} seed={2} /></>, { foco: [0, 0.45, 2.0], faixa: 0.4, boke: 2.2 }); };
/** levanta com ele: um braço embaixo, outro atrás, igual à mãe */
const p03k = (c: Ctx): Saida => { const { tt } = c, l = ease("back", cl((tt - 0.3) / 0.8)), y = mix(0, 1, l), cam: Cam = { p: [0.1, mix(0.6, 0.95, y), 3.6], l: [0, mix(0.45, 0.72, y), 1.9], fov: 32 }, k = K / 0.56;
  return coz(c, cam, <><Vivo d={HP} at={(u) => ({ p: seq(u, [[0, [F.sorriso, segura]], [0.3, [F.determinado, { f0: [0.05, 0, 0], f1: [0.05, 0, 0], p0: 0, p1: 0, m0: [-0.16, -0.4, 0.62], m1: [-0.16, -0.4, 0.62], np: 0.1, gy: -0.3 }], 0.5], [1.4, [F.sorriso, { np: 0.22, gy: -0.7 }], 0.3], [2.3, [F.determinado, { np: -0.05, gy: 0.1 }], 0.3]]), w: { pos: [0, mix(CH, 0, y), 1.86], k: K } })} t={tt} t0={0} cam={cam.p} q={1600} seed={1} />
    <Quase p={[0, mix(COLO[1], 0.55 * k, y), mix(COLO[2], 1.86 + 0.42 * k, y)]} ry={0.1} s={S} t={c.t} pose={y > 0.4 ? "senta" : "deita"} idade={0} f={{ palp: y > 0.6 ? 0 : 1, sorri: 1 }} rabo={0.5 * y} topete={0.5} /><Lia t={tt} cam={cam.p} keys={[[0, [F.alegre, B.festa]], [0.9, [F.sorriso, B.pe, { gx: 0.4 }], 0.2]]} /><Vo t={tt} cam={cam.p} w={{ pos: [0.98, 0, 1.35], ry: -0.55 }} keys={[[0, [F.sorriso, { ...both(M.segura, "punho") }]]]} /></>, { foco: [0, 0.8, 1.9], faixa: 1.4 }); };
/** a mãe abre a cortina */
const p03l = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.5, 1.15, 1.35], l: [-0.05, 1.35, -1.9], fov: 40 };
  return coz(c, cam, <Mae at={(u) => ({ p: seq(u, [[0, [F.neutro, { m0: M.alto, m1: M.alto, h0: "punho", h1: "punho" }]], [0.5, [F.neutro, { m0: M.altoV, m1: M.altoV }], 0.25, "back"], [1.1, [F.desconfia, { ny: 0.5, gx: 0.6, ...both(M.quadril, "punho") }], 0.3]]), w: { pos: [-0.35, 0, -1.0], ry: PI } })} t={tt} t0={0} cam={cam.p} q={800} seed={2} />, { foco: [0, 1.4, -1.5], faixa: 3, coz: { luz: 0.4 } }); };
/** na avenida, um cachorro do tamanho de um carro espera o sinal; o dono, embaixo dele, só com os pés de fora */
const p03l2 = (c: Ctx): SaidaC => { const { tt } = c, A = PONTOS.avenida.marcas[0].p, cam: Cam = { p: [A[0] + 4.3, 0.95, A[2] + 5.4 - 0.2 * tt], l: [A[0] + 0.55, 1.35, A[2]], fov: 40 }, passa = kf(tt, [[0, 0], [1.6, 0], [3.4, 1]]);
  return { arte: 2, cam, foco: [A[0], 1.2, A[2]], faixa: 7, nos: <><Cao raca={RACAS.sao} p={[A[0] - 2.2 * passa, 0.62 + 0.03 * Math.abs(Math.sin(tt * 7)) * (passa > 0 ? 1 : 0), A[2]]} ry={-0.5} s={1.35} t={c.t} pose="senta" f={{ sorri: 1, abre: 0.6 }} rabo={0.7} />
    <Vivo d={comum(3)} at={(u) => ({ p: P0(F.forca, { ag: 0.35 + 0.03 * Math.sin(u * 14), ...both([0.4, 0.9, 0.2], "aberta") }), w: { pos: [A[0] - 2.2 * passa + 0.05, 0, A[2] + 0.1], ry: 0.3, k: 0.6 } })} t={tt} t0={0} cam={cam.p} q={512} seed={6} />
    <Vivo d={HEROI} at={(u) => ({ p: seq(u, [[0, [F.neutro, { np: -0.3, gy: 0.6 }]], [1.0, [F.espanto, { np: -0.45, gy: 0.9, m0: [-0.16, -0.4, 0.62], m1: [-0.16, -0.4, 0.62], h0: "aberta", h1: "aberta" }], 0.2]]), w: { pos: [A[0] + 1.9, 0, A[2] + 1.7], ry: -1.0, k: K } })} t={tt} t0={0} cam={cam.p} q={900} seed={1} /><Quase p={[A[0] + 1.65, 0.48, A[2] + 1.9]} ry={-0.7} s={S} t={c.t} pose="senta" idade={0} f={{ sorri: 1, gy: 0.7 }} topete={0.5} /></> }; };
/** corte dentro do plano: a mesma ação, outra câmera, sem voltar no tempo */
const corta = (f: (c: Ctx, k?: number) => Saida, em: number) => (c: Ctx): Saida => f({ ...c, tt: c.tt + em, d: c.d + em }, 1);
const B2 = 2.05, D2 = dito("03d", "a", 2) - 0.12, E2 = dito("03e", "e") - 0.1, G2 = dito("03g", "e") - 0.05, I2 = dito("03i", "esse") - 0.12;
export const CENA03: Plano13[] = cena([["03a", p03a], ["03b", p03b], ["03b.2", corta(p03b, B2), { em: B2 }], ["03c", p03c], ["03d", p03d], ["03d.2", corta(p03d, D2), { em: D2 }], ["03e", p03e], ["03e.2", corta(p03e, E2), { em: E2 }], ["03f", p03f], ["03g", p03g], ["03g.2", corta(p03g, G2), { em: G2 }], ["03h", p03h], ["03i", p03i], ["03i.2", corta(p03i, I2), { em: I2 }], ["03j", p03j], ["03k", p03k], ["03l", p03l], ["03l.2", p03l2, { cidade: true, hora: 7.4, sem: ["transito"], em: fala("03l", 1) - 0.1 }]]);
