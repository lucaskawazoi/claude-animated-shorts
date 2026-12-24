// CENA 18 · a resposta. Quarto, abajur. Nenhum corte rápido. «Você.»
import React from "react";
import { AVO } from "../elenco/adultos";
import { AvoE } from "../elenco/objetos-adultos";
import { HEROI, LIA, TEO } from "../elenco/gente";
import { F, M, Pose, seq, soma } from "../v4/atuar";
import { PI, V3, cl, kick, mix, sm } from "../v4/num";
import { Cam, Ctx, Vivo } from "../v4/palco";
import type { Plano4 } from "./Ep";
import { Bolhas, COR } from "./bolha";
import { PERGUNTA, euPerto } from "./c02";
import { dorm } from "./c09";
import { Pombo, Voa } from "./pombos";
import { Quase, topoQ } from "./quase";
import { CAMA, Colo, Ouvinte, QB, SENTADO, euW } from "./quarto4";
import { T, Tf } from "./tempo";
import { L, S, naCara, pl } from "./util4";

const SOLTA = { m0: [-0.12, -0.3, 0.72] as V3, m1: [-0.12, -0.3, 0.72] as V3, h0: "solta", h1: "solta" } as const;
const Eu: React.FC<{ c: Ctx; cam: Cam; f: (u: number) => S; q?: number; vida?: number }> = ({ c, cam, f, q = 1200, ...r }) => <Vivo d={HEROI} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={q} seed={1} {...r} />;
const WP = euW(0.56, PI / 2 - 0.42, 0.06), OX = -0.68, ORY = -PI / 2 + 0.5;
/** onde o Hoje pousa: a cabeça do Quase sentado na cama */
const TOPO = topoQ([OX, CAMA.y, -1.0], ORY, QB, [0, 0, 0], "senta");
const TOQ = [0, 0.36, 0.72].map((d) => T("18.2", "batidinhas") + 0.02 + d);
const toque = (t: number) => TOQ.reduce((s, b) => s + sm(b - 0.13, b, t) * (1 - sm(b, b + 0.13, t)), 0), soco = (t: number) => TOQ.reduce((s, b) => s + kick(t - b, 20, 9), 0);
const HojeNele: React.FC<{ t: number; s?: number }> = ({ t }) => { const k = toque(t); return <Pombo i={1} p={[TOPO[0], TOPO[1] - 0.05 - 0.02 * soco(t), TOPO[2]]} ry={ORY + 0.25} t={t} s={0.24} cab={[1.0 * k, 0, 0]} incl={0.42 * k} f={{ palp: 0.12, sorri: 0.25, gy: -0.4 }} />; };

// 18.1 · você senta na frente dele
const a1 = (c: Ctx) => { const a = sm(0.35, 1.25, c.tt), cam: Cam = { p: [-0.98, 1.16, mix(1.95, 1.75, sm(0, 2.8, c.tt))], l: [-1.02, 1.02, -1.0], fov: 34 }, w = { ...WP, pos: [mix(-1.72, (WP.pos as V3)[0], a), 0.49 + 0.06 * Math.sin(a * PI), -1.0] as V3 }; return dorm(c, cam, <><Eu c={c} cam={cam} f={(u) => ({ p: soma(seq(u, [[0, [F.sorriso, SENTADO, { m0: [0.3, -0.7, 0.2], m1: [0.3, -0.7, 0.2], h0: "aberta", h1: "aberta", np: 0.1 }]], [1.2, [F.esperanca, SOLTA], 0.35]]), { cp: 0.12 * a }), w })} q={1300} /><Colo t={c.t} w={w} /><Ouvinte t={c.t} x={OX} ry={ORY} cab={[0.04, 0, 0.05]} rabo={0.6} /></>, { on: 1, foco: [-1.1, 1, -1], faixa: 1.6 }); };
// 18.2 · o Hoje entra pela janela, sem dizer nada
const a2 = (c: Ctx) => { const u = sm(0.2, 2.2, c.tt), p: V3 = [mix(1.3, TOPO[0] + 0.25, u), mix(1.2, TOPO[1] + 0.28, u) + 0.34 * Math.sin(u * PI), mix(-2.3, TOPO[2] + 0.12, u)], cam: Cam = { p: [mix(-0.35, -0.3, u), 1.24, 1.5], l: [mix(0.75, -0.42, sm(0.35, 1, u)), 1.24, -1.3], fov: 38 }; return dorm(c, cam, <><Voa i={1} p={p} ry={-PI / 2 + 0.5 * (1 - u)} t={c.t} s={0.24} incl={0.55 - 0.4 * sm(0.7, 1, u)} plana={sm(0.15, 0.35, u) * (1 - sm(0.7, 0.85, u))} f={{ sorri: 0.2, palp: 0.1 }} /><Ouvinte t={c.t} x={OX} ry={ORY} cab={[0.04, 0, 0.05]} rabo={0.5} /><Eu c={c} cam={cam} q={700} f={(v) => ({ p: soma(seq(v, [[0, [F.esperanca, SENTADO, SOLTA]], [1.3, [F.espanto, { gx: 0.5, gy: 0.4, ny: 0.2, mo: 0.05 }], 0.3]]), { cp: 0.12 }), w: WP })} /></>, { on: 1, janela: 1, foco: p, faixa: 1.6, boke: 1.6 }); };
// três batidinhas
const a2b = (c: Ctx) => { const cam: Cam = { p: [-1.32, 1.22, 0.42 - 0.03 * c.tt], l: [-0.74, 1.24, -0.98], fov: 30 }, s = soco(c.t), ab = sm(TOQ[0] - 0.02, TOQ[0] + 0.1, c.t); return dorm(c, cam, <><Ouvinte t={c.t} x={OX} ry={ORY} rabo={0.4} cab={[0.04 + 0.05 * s, 0.05, 0.03]} cabP={[0, -0.025 * s, 0]} f={{ gy: 0.7 * ab, sb: 0.4 * ab, arreg: 0.3 * ab, sorri: 0.4 }} /><HojeNele t={c.t} /></>, { on: 1, janela: 1, foco: [-0.72, 1.22, -0.95], faixa: 0.6, boke: 2.2 }); };
// 18.3 · agora, o menino entende: a orelha sobe; ele olha para você como quem foi descoberto
const a3 = (c: Ctx) => { const o = c.t - c.tt, a = sm(T("18.3", "agora") - o - 0.05, T("18.3", "agora") - o + 0.25, c.tt), m = sm(T("18.3", "menino") - o, T("18.3", "menino") - o + 0.3, c.tt), cam: Cam = { p: [-1.55, 1.1, -0.3], l: [-0.72, 1.12, -0.98], fov: mix(32, 27, sm(0, 2.7, c.tt)) }; return dorm(c, cam, <><Ouvinte t={c.t} x={OX} ry={ORY} rabo={0.5} ore={[0.55 * a, 0.75 * a]} cab={[0.02 - 0.04 * m, 0.02 - 0.12 * m, 0.16 * a - 0.1 * m]} f={{ gy: mix(0.55, 0.0, m), gx: mix(0, -0.2, m), arreg: 0.55 * m, iris: 1 + 0.12 * m, sb: 0.35 + 0.5 * m, si: -0.35 * m, sorri: mix(0.35, 0.05, m) }} /><HojeNele t={c.t} /></>, { on: 1, janela: 1, foco: [-0.82, 1.14, -0.95], faixa: 0.45, boke: 2.4 }); };
// 18.4 · o rabo para no ar
const a4 = (c: Ctx) => { const p = T("18.4", "para") - (c.t - c.tt), k = 1 - sm(p - 0.02, p + 0.12, c.tt), cam: Cam = { p: [0.66, 0.94, -0.05], l: [-0.2, 0.68, -1.14], fov: 33 }; return dorm(c, cam, <Quase t={k > 0 ? c.t : c.t - c.tt + p + 0.12} s={QB} p={[-0.64, CAMA.y, -1.0]} ry={ORY + 0.35} f={{}} cab={[0, 0, 0.05]} raboBate={0.72} rabo={0.9 * k + 0.05} />, { on: 1, foco: [-0.35, 0.8, -1.05], faixa: 0.7, boke: 1.8 }); };

// 18.5 · quem vai virar blá-blá-blá? O Teo, a Lia, a avó: a boca de cada um some atrás de uma bolha
const a5 = (c: Ctx) => { const cam: Cam = { p: [-0.5, 1.26, 0.12 - 0.03 * c.tt], l: [-1.32, 1.24, -0.98], fov: 33 }; return dorm(c, cam, <><Eu c={c} cam={cam} q={1800} f={(u) => ({ p: soma(seq(u, [[0, [F.esperanca, SENTADO, SOLTA, { mo: 0.08 }]], [0.6, [F.nervoso, { gx: -0.35, gy: -0.3, np: 0.08, mo: 0.03, a0: 0.4, a1: 0.4 }], 0.3]]), { cp: 0.12 }), w: WP })} /><Colo t={c.t} w={WP} /></>, { on: 1, foco: [-1.36, 1.05, -0.95], faixa: 0.5, boke: 2.2 }); };
const QUEM = [{ d: TEO, cor: COR.teoA, f: [F.prosa, { m0: [0.55, 0.0, 0.5], h0: "aberta", m1: M.baixo }] }, { d: LIA, cor: COR.lia, f: [F.gargalha, { m0: M.barriga, m1: [0.5, 0.1, 0.5], h1: "aberta" }] }, { d: AVO, cor: COR.avo, f: [F.sorriso, { m0: [-0.2, -0.4, 0.5], m1: [0.1, 0.05, 0.62], h1: "aberta", np: 0.05 }] }];
const quem = (i: number) => (c: Ctx) => { const { d, cor, f } = QUEM[i], w = { pos: [-0.62, 0, 0.42] as V3, ry: 0.12 }, at = L(c, (u) => { const m = Math.max(0, Math.sin(u * 15)); return { p: { ...(seq(1, [[0, f as any]]) as Pose), mo: 0.15 + 0.5 * m }, w }; }), s = at(c.t), h = naCara(d, s, [0, 0.02, 0.5]), b = naCara(d, s, [0, -0.22, 0.6]), cam: Cam = { p: [h[0] + 0.1, h[1] - 0.02, h[2] + 1.05 - 0.06 * c.tt], l: [h[0], h[1] - 0.05, h[2] - 0.3], fov: 34 }, k = sm(0.28, 0.6, c.tt);
  return dorm(c, cam, <>{d === AVO ? <AvoE at={at} t={c.t} cam={cam.p} q={1600} /> : <Vivo d={d} at={at} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1600} seed={3} />}<Bolhas t={c.t} lista={[{ p: [b[0], b[1] + 0.02 * k, b[2] + 0.05 * k], r: 0.17 * k * (1 + 0.12 * kick(c.tt - 0.6, 16, 7)), c1: cor[0], c2: cor[1], seed: i * 3.1, cheia: 1 }]} /></>, { on: 0.75, foco: h, faixa: 0.6, boke: 2.4, vin: 0.55 }); };
const a5e = (c: Ctx) => { const cam: Cam = { p: [-0.62, 1.26, -0.08], l: [-1.34, 1.26, -0.98], fov: 31 }; return dorm(c, cam, <><Eu c={c} cam={cam} q={2000} f={(u) => ({ p: soma(seq(u, [[0, [F.nervoso, SENTADO, SOLTA, { gx: -0.2, gy: -0.4, mo: 0.02, tears: 0.2 }]], [0.35, [F.esperanca, { gx: 0.15, gy: 0, mo: 0.02, tears: 0.3 }], 0.25]]), { cp: 0.14 }), w: WP })} /></>, { on: 1, foco: [-1.34, 1.05, -0.95], faixa: 0.4, boke: 2.4 }); };

// 18.6 · você pergunta assim mesmo. Sem som nenhum: quem · é · o · bom · me · ni · no
const a6 = (c: Ctx) => { const cam: Cam = { ...PERGUNTA, fov: 30 - 0.6 * c.tt }, g = (u: number) => euPerto(u, [[0, [F.esperanca, SENTADO, SOLTA, { mo: 0.02 }]], [0.5, [F.esperanca, { sh: 0.3, np: -0.06, mo: 0.12, o0: 0.4, o1: 0.4 }], 0.4], [1.05, [F.esperanca, { sh: 0, np: 0.06, mo: 0.03 }], 0.35]]); return dorm(c, cam, <><Eu c={c} cam={cam} f={g} q={1500} /><Colo t={c.t} w={WP} /><Ouvinte t={c.t} x={OX} ry={ORY} rabo={0} ore={[0.4, 0.5]} cab={[0.02, 0, 0.06]} f={{ arreg: 0.3, sb: 0.5 }} /><HojeNele t={c.t} /></>, { on: 1, foco: [-1.1, 1, -1], faixa: 1.4 }); };
/** as sete sílabas, na boca: [instante, abre, largura, redonda, dente] */
const SIL: [number, number, number, number, number][] = [[0, 0.32, 0.36, 0.7, 0], [0.34, 0.5, 0.72, 0, 0.3], [0.62, 0.28, 0.26, 1, 0], [0.92, 0.4, 0.34, 0.8, 0], [1.2, 0.02, 0.5, 0, 0], [1.38, 0.22, 0.86, 0, 0.6], [1.64, 0.3, 0.3, 0.9, 0], [1.98, 0.03, 0.5, 0, 0]];
const PERG = Tf("18.6") + 0.3, D7 = [0, 0.34, 0.62, 0.92, 1.26, 1.44, 1.7, 2.02];
const a6b = (c: Ctx) => { const o = PERG - (c.t - c.tt), cam: Cam = { p: [-0.72, 1.23, -0.46 - 0.012 * c.tt], l: [-1.36, 1.245, -0.95], fov: mix(29, 24, sm(0, o, c.tt)) }, k = SIL.map(([, mo, mw, mr, te], i) => [o + D7[i], { mo, mw, mr, te, mc: i === 7 ? 0.5 : 0.15 }, i ? 0.13 : 0.16] as [number, any, number]); return dorm(c, cam, <Eu c={c} cam={cam} q={2400} vida={0.4} f={(u) => ({ p: soma(seq(u, [[0, [F.esperanca, SENTADO, SOLTA, { mo: 0.02, mw: 0.5, mc: 0.1 }]], [o - 0.55, { mo: 0.1, sh: 0.2 }, 0.3], ...k]), { cp: 0.16 }), w: WP })} />, { on: 1, foco: [-1.3, 1.02, -0.92], faixa: 0.3, boke: 2.2 }); };
// 18.7 · essa ele sabe de cor
const a7 = (c: Ctx) => { const v = sm(0.8, 1.6, c.tt), cam: Cam = { p: [-1.62, 1.09, -0.42 + 0.02 * c.tt], l: [-0.74, 1.1, -0.98], fov: 26 }; return dorm(c, cam, <><Ouvinte t={c.t} x={OX} ry={ORY} rabo={0} ore={[mix(0.4, 0.05, v), mix(0.5, 0.05, v)]} cab={[0.0, 0, 0.14 * v]} f={{ gx: 0.1 * Math.sin(c.tt * 6) * (1 - v), gy: -0.12 * (1 - v), arreg: 0.3 * (1 - v), palp: 0.2 * v, baixo: 0.4 * v, sb: 0.4, si: -0.2, sorri: mix(0.15, 0.85, v), iris: 1.12 }} /></>, { on: 1, foco: [-0.8, 1.12, -0.95], faixa: 0.4, boke: 2.4 }); };
// 18.8 · ele chega mais perto
const PERTO = -0.79;
const a8 = (c: Ctx) => { const a = sm(0.35, 1.5, c.tt), cam: Cam = { p: [PERGUNTA.p[0], 1.1, mix(1.2, 0.62, sm(0, 3, c.tt))], l: [mix(PERGUNTA.l[0], -1.1, a), 1.09, -1.0], fov: 30 }, g = (u: number) => euPerto(u, [[0, [F.esperanca, SENTADO, SOLTA, { mo: 0.02, tears: 0.25 }]], [1.2, [F.esperanca, { o0: 1.2, o1: 1.2, np: 0.0, mo: 0.04, tears: 0.4 }], 0.4]]); return dorm(c, cam, <><Eu c={c} cam={cam} f={g} q={1900} /><Colo t={c.t} w={WP} /><Ouvinte t={c.t} x={mix(OX, PERTO, a)} ry={ORY} rabo={0} cab={[0.04 - 0.08 * a, 0, 0.08 * (1 - a)]} cabP={[0, 0.01 * a, 0.03 * a]} f={{ palp: 0.1, sorri: 0.6, sb: 0.3 }} /></>, { on: 1, foco: [-1.1, 1.05, -0.98], faixa: 1 }); };
// 18.9 · «Você.»
const a9 = (c: Ctx) => { const o = c.t - c.tt, v = T("18.9") - o, b = Math.max(sm(v - 0.05, v + 0.02, c.tt) * (1 - sm(v + 0.07, v + 0.12, c.tt)) * 0.5, sm(v + 0.12, v + 0.17, c.tt) * (1 - sm(v + 0.3, v + 0.42, c.tt)) * 0.42), cam: Cam = { p: [-1.5, 1.07, -0.34], l: [-0.86, 1.08, -0.97], fov: 26 }; return dorm(c, cam, <Ouvinte t={c.t} x={PERTO} ry={ORY} rabo={0} cab={[0.0 - 0.08 * b, 0, 0.05]} cabP={[0, 0.01, 0.03]} f={{ abre: b, palp: 0.08, baixo: 0.3, sorri: 0.75, sb: 0.35, gx: -0.1 }} />, { on: 1, foco: [-0.95, 1.08, -0.93], faixa: 0.4, boke: 2.4 }); };
const a9b = (c: Ctx) => { const cam: Cam = { p: [-0.6, 1.26, -0.06 - 0.025 * c.tt], l: [-1.33, 1.26, -0.98], fov: 32 }; return dorm(c, cam, <><Eu c={c} cam={cam} q={2400} f={(u) => ({ p: soma(seq(u, [[0, [F.espanto, SENTADO, SOLTA, { mo: 0.12, o0: 1.18, o1: 1.18, tears: 0.45 }]], [0.75, [F.triste, { mo: 0.03, tears: 0.9, a0: 0.7, a1: 0.7, b0: 0.4, b1: 0.4, mc: -0.15 }], 0.5], [1.55, [F.sorriso, { tears: 1, blush: 0.7, mc: 0.85, mw: 0.6, a0: 0.5, a1: 0.5, mo: 0.08, nr: 0.08 }], 0.6]]), { cp: 0.15, sh: 0.12 * Math.max(0, Math.sin(u * 7)) * sm(0.7, 1.2, u) * (1 - sm(1.8, 2.4, u)) }), w: WP })} /></>, { on: 1, foco: [-1.34, 1.05, -0.95], faixa: 0.4, boke: 2.4 }); };
// o rabo volta a bater; o copo dança
const a9c = (c: Ctx) => { const bate = [0.3, 0.6, 0.9], h = Math.max(0, ...bate.map((b) => (c.tt < b ? 0 : Math.exp(-(c.tt - b) * 7)))), prox = bate.find((b) => c.tt < b + 0.02) ?? 9, sobe = prox > 8 ? 0 : sm(prox - 0.3, prox - 0.12, c.tt) * (1 - sm(prox - 0.09, prox, c.tt)), cam: Cam = { p: [0.72, 0.94, -0.1], l: [-0.1, 0.62, -1.18], fov: 33 }; return dorm(c, cam, <Quase t={c.t} s={QB} p={[-0.62, CAMA.y - 0.012 * h, -1.02]} ry={-PI / 2 + 0.1} f={{ sorri: 0.5 }} cab={[0, 0, 0.08]} raboBate={sobe} />, { on: 1, bate: h, foco: [-0.05, 0.65, -1.15], faixa: 0.7, boke: 1.8, tremor: [0, 0.012 * h, 0] }); };

const Q5 = T("18.5", "alguem") - 0.08, DQ = (T("18.5", "voce") + 0.42 - Q5) / 3;
export const C18: Plano4[] = [pl("18.1", T("18.1") - 0.16, a1), pl("18.2", T("18.2") - 0.14, a2), pl("18.2b", T("18.2", "e", 1) - 0.16, a2b), pl("18.3", T("18.3") - 0.14, a3), pl("18.4", T("18.4") - 0.14, a4), pl("18.5", T("18.5") - 0.14, a5), ...[0, 1, 2].map((i) => pl(`18.5${"bcd"[i]}`, Q5 + DQ * i, quem(i))), pl("18.5e", Q5 + 3 * DQ, a5e),
  pl("18.6", T("18.6") - 0.14, a6), pl("18.6b", T("18.6", "sem") - 0.12, a6b), pl("18.7", T("18.7") - 0.14, a7), pl("18.8", T("18.8") - 0.14, a8), pl("18.9", T("18.9") - 0.16, a9), pl("18.9b", Tf("18.9") + 0.4, a9b), pl("18.9c", T("19.1") - 1.36, a9c)];
void cl;
