// CENA 9, bloco G (24/12) · só a dona Nora chega perto do rato, e você segura a outra mão. No dia seguinte, a fila na sua porta: cada um com o seu medo numa caixa de sapato. E a Lia, de mochila, vai para o fim da fila.
import { CAIO } from "../elenco/rivais";
import React from "react";
import { REST, anda, seq, soma } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { F } from "./caras8";
import { PI, V3, cl, mix, mix3, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { NORA } from "../elenco/adultos";
import { NoraE } from "../elenco/objetos-adultos";
import { MochilaLia } from "../elenco/objetos";
import { GIL } from "../elenco/gil";
import { VOCE } from "../elenco/heroi";
import { TURMA } from "../elenco/gente";
import { BROGY, CARTEIRO, CORREDORA, DORRY, MAE_BEBE, PADEIRO, PIPOQUEIRO, PREFEITO, VELHINHO } from "../cidade/moradores";
import { NINGUEM, SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { Bicho, RATO } from "../pecas/bichos/bichos";
import { Caixote } from "../pecas/parque/multidao";
import { LIA_ESCOLA } from "../pecas/roupa/time";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { Apoio, EU9, Povo, tarde } from "./c09";
import { Caixa9, Rato9, Tampa9 } from "./coisas-c09";
import { Sono } from "./coisas8";
import { EU_RUA_CUR } from "./roupas";
import { T, Tf } from "./tempo";
import { Eu, EuRua, Gente, L, S, mao, pl } from "./util8";

const em = (c: Ctx, id: string, pal?: string, n = 0) => T(id, pal, n) - (c.t - c.tt), Y = 0.02, O = -PI / 2;
// ================= a mão dela =================
/** o rato em cima do caixote; ela estende a mão; a outra está na sua */
const CX: V3 = [-205.5, 0, -6.2], RT: V3 = [CX[0], 0.5, CX[2]], NP: V3 = [-206.2, Y, -6.35], EP: V3 = [-206.98, Y, -6.2], MM: V3 = [-206.6, 0.52, -6.02], RY = 0.4;
const palma = (u: number, p: number): V3 => { const k = sm(0.15, 1.3, u), t = 0.012 * Math.sin(u * 24) * (1 - sm(p - 0.2, p, u)); return [mix(RT[0] - 0.42, RT[0] - 0.17, k) + t, mix(0.78, RT[1] + 0.07, k), RT[2] + 0.1]; };
const nora = (p: number) => (u: number): S => ({ p: seq(u, [[0, [F.nervoso, { sweat: 0.2, ny: 0.5, gx: 0.5, gy: -0.5, np: 0.14, cp: 0.12, ag: 0.1, h1: "aberta", h0: "punho", m0: [0.4, -0.7, 0.3] }]], [p - 0.1, [F.esperanca, { ny: 0.5, gx: 0.5, gy: -0.6, np: 0.16, cp: 0.14, ag: 0.12, h1: "aberta", h0: "punho", m0: [0.4, -0.7, 0.3] }], 0.2], [p + 0.45, [F.alegre, { mo: 0.2, ny: 0.48, np: 0.16, cp: 0.14, ag: 0.12, h1: "aberta", h0: "punho", m0: [0.4, -0.7, 0.3] }], 0.25]]), w: { pos: NP, ry: RY, w1: [palma(u, p), 1], w0: [MM, 1] } });
const eu = (p: number) => (u: number): S => ({ p: seq(u, [[0, [F.determinado, { ny: 0.35, gx: 0.8, gy: -0.2, h1: "punho", m0: [0.18, -0.8, 0.12], cp: 0.06 }]], [p, [F.sorriso, { ny: 0.35, gx: 0.8, gy: -0.2, h1: "punho", m0: [0.18, -0.8, 0.12] }], 0.25]]), w: { pos: EP, ry: 0.5, w1: [MM, 1] } });
/** os que olham de longe, na calçada */
const MEDROSOS: [Def, number, number, any][] = [[PIPOQUEIRO, -208.35, -7.95, F.nervoso], [CORREDORA, -209.15, -8.15, F.espanto], [MAE_BEBE, -210.4, -7.95, F.nervoso], [VELHINHO, -203.6, -7.95, F.espanto], [PADEIRO, -202.6, -8.1, F.nervoso], [TURMA[1], -204.4, -8.1, F.esperanca]];
const cenaRato = (c: Ctx, cam: Cam, p: number, u: number, o: Partial<SaidaC>): SaidaC => { const s = sm(p - 0.35, p, u), R: V3 = [mix(RT[0] + 0.05, RT[0] - 0.14, s), mix(RT[1] - 0.02, RT[1] + 0.075, s) + 0.05 * Math.sin(PI * s), RT[2] + 0.04 * s]; return { cam, faixa: 1.4, boke: 1.4, sombra: { p: [-206.2, 0, -6.2], r: 3 }, nos: <><Apoio p={[-206.4, 2.0, -4.0]} k={5} d={6} /><Povo c={c} cam={cam} n={[[-222, -211.6], [-200.6, -194]]} />{MEDROSOS.map(([d, x, z, f], i) => <Gente key={i} d={d} c={c} cam={cam} seed={i + 11} q={520} lod={1} f={(v) => ({ p: soma({ ...P0(f, { sweat: 0 }), ...(i % 2 ? { m0: [-0.2, -0.1, 0.5], m1: [-0.2, -0.1, 0.5], h0: "punho", h1: "punho" } : { m0: [0.16, -0.8, 0.1], m1: [-0.3, 0.34, 0.55], h1: "aberta" }) } as any, { nr: 0.05 * Math.sin(v * 1.6 + i), y: 0 }), w: { pos: [x, 0.14, z], ry: Math.atan2(CX[0] - x, CX[2] - z) * 0.6 } })} />)}<Caixote p={CX} ry={0.15} /><Caixa9 p={[RT[0], RT[1] - 0.075, RT[2]]} ry={0.12} /><Tampa9 p={[RT[0] + 0.24, 0.3, RT[2] + 0.36]} r={[1.2, 0.2, 0.1]} /><Rato9 p={R} ry={O + 0.35} s={1.35} t={c.t} sobe={mix(0.25, 0.5, s)} ol={[-0.2, 0.5]} /><NoraE d={NORA} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1600} at={L(c, nora(p))} /><Eu d={EU9} c={c} cam={cam} q={1500} f={eu(p)} /></>, ...o }; };
const a = (c: Ctx): SaidaC => { const p = em(c, "9.10a", "perto") + 0.1; return cenaRato(c, { p: [-206.0, 0.98, -3.05 - 0.08 * c.tt], l: [-206.15, 0.72, -6.3], fov: 37 }, p, c.tt, { foco: 3.2 }); };
/** as duas mãos dadas, de perto; em cima delas, a cara dele de quem sabe segurar */
const a2 = (c: Ctx): SaidaC => cenaRato(c, { p: [-206.55, 0.74, -4.35 + 0.05 * c.tt], l: [-206.68, 0.68, -6.1], fov: 38 }, -1, c.tt, { foco: 1.8, faixa: 0.6, boke: 1.7 });
/** de noite, ele dorme no bolso: só a cabeça e as duas mãozinhas para fora */
const b = (c: Ctx): SaidaC => { const u = c.tt, res = Math.sin(u * 2.2), cam: Cam = { p: [-206.05 + 0.04 * u, 0.74, -4.75], l: [-206.18, 0.7, -6.35], fov: 35 }, ry = 0.22, f: V3 = [Math.sin(ry), 0, Math.cos(ry)], B: V3 = [NP[0] + 0.23 * f[0] + 0.09, 0.4 + 0.004 * res, NP[2] + 0.23 * f[2]]; return { cam, foco: 1.55, faixa: 0.55, boke: 1.6, acesa: 0.8, exp: 1.35, sombra: { p: NP, r: 2 }, nos: <><pointLight position={[-205.2, 1.7, -4.6]} color="#ffd9a0" intensity={4.2} distance={5} /><Bicho e={RATO} p={B} ry={ry + 0.1} r={undefined} s={0.115} t={c.t * 0.3} seed={2} cab={[0.18 + 0.03 * res, 0, 0.16]} maos={[[-0.2, 0.9, 0.42], [0.2, 0.9, 0.42]]} rabo={0} f={{ palp: 1, sorri: 0.35 }} /><Sono p={[B[0] + 0.12, B[1] + 0.2, B[2] + 0.08]} t={c.t} s={0.35} />
  <NoraE d={NORA} t={c.t} t0={c.t - c.tt} cam={cam.p} q={1800} at={L(c, (v) => ({ p: seq(v, [[0, [F.sorriso, { np: 0.26, gy: -0.8, ny: 0.05, cp: 0.05, m0: [0.02, -0.72, 0.42], h0: "aberta", m1: [0.12, -0.78, 0.4], h1: "aberta" }]], [1.1, [F.fofo, { tears: 0, np: 0.28, gy: -0.8, ny: 0.05, nr: 0.08, cp: 0.05, m0: [0.02, -0.72, 0.42], h0: "aberta", m1: [0.12, -0.78, 0.4], h1: "aberta" }], 0.3]]), w: { pos: NP, ry } }))} /></> }; };

// ================= a fila na porta (lugar «rua»: a porta em x 2,15, a parede em z 0; a casa olha para +z) =================
const PX = 2.15, manha = { hora: 9.3, semGente: NINGUEM, lugar: "rua" as const };
/** o caminho da fila: sai do degrau, anda até a calçada e dobra */
const FP: V3[] = [[PX, 0, 1.75], [PX - 0.15, 0, 4.4], [PX - 1.2, 0, 6.4], [PX - 6, 0, 6.9], [PX - 16, 0, 6.9], [PX - 40, 0, 6.9]];
const LEN = FP.slice(1).map((p, i) => Math.hypot(p[0] - FP[i][0], p[2] - FP[i][2]));
export const naFila = (s: number): { p: V3; ry: number } => { let i = 0; while (i < LEN.length - 1 && s > LEN[i]) { s -= LEN[i]; i++; } const a = FP[i], b = FP[i + 1]; return { p: mix3(a, b, s / LEN[i]), ry: Math.atan2(a[0] - b[0], a[2] - b[2]) }; };
const QUEM: Def[] = [CARTEIRO, MAE_BEBE, PADEIRO, TURMA[1], CORREDORA, VELHINHO, PIPOQUEIRO, TURMA[5], DORRY, BROGY];
const SEGURA = { m0: [-0.02, -0.42, 0.5] as V3, m1: [-0.02, -0.42, 0.5] as V3, h0: "aberta" as const, h1: "aberta" as const };
/** a caixa em cima das duas mãos de `d` */
const naMaos = (d: Def, s: S): V3 => { const p = mao(d, s, 0), q = mao(d, s, 1), r = s.w.ry ?? 0; return [(p[0] + q[0]) / 2 + 0.05 * Math.sin(r), (p[1] + q[1]) / 2 + 0.075, (p[2] + q[2]) / 2 + 0.05 * Math.cos(r)]; };
/** alguém com o medo na caixa: ela treme no ritmo dela, e a tampa espia */
export const ComCaixa: React.FC<{ d: Def; c: Ctx; cam: Cam; p: V3; ry: number; i: number; f?: any; q?: number; lod?: 0 | 1; f2?: (u: number) => any; diz?: [number, number] }> = ({ d, c, cam, p, ry, i, f = F.nervoso, q = 600, lod = 1, f2 }) => { const s = (u: number): S => ({ p: soma({ ...P0(f, { sweat: 0 }), ...(f2 ? f2(u) : {}), ...SEGURA }, { nr: 0.04 * Math.sin(u * 1.7 + i) }), w: { pos: p, ry } }), t = c.t + i * 1.7, x = Math.sin(t * (1.1 + 0.4 * rnd(i))) > 0.1 ? 1 : 0, B = naMaos(d, s(c.tt)); return <><Gente d={d} c={c} cam={cam} seed={i + 5} q={q} lod={lod} f={s} /><Caixa9 p={[B[0] + 0.006 * x * Math.sin(t * 41), B[1], B[2]]} ry={ry} /><Tampa9 p={[B[0], B[1] + 0.075 + 0.02 * x * Math.abs(Math.sin(t * 29)), B[2]]} r={[-0.07 * x * Math.abs(Math.sin(t * 17)), ry, 0.03 * x * Math.sin(t * 37)]} /></>; };
/** a fila inteira: os primeiros são gente; de 16 m para lá, a multidão da cidade */
const PASSO = 0.92, /** depois do portão começa a calçada, mais alta */ YF = (z: number) => (z > 2.6 ? 0.15 : Y);
const FilaPorta: React.FC<{ c: Ctx; cam: Cam; de?: number; perto?: number; n?: number; anda?: number }> = ({ c, cam, de = 0, perto = 9, n = 34, anda: m = 0 }) => <>{Array.from({ length: Math.max(0, perto - de) }, (_, k) => { const i = k + de, o = naFila(Math.max(0, i * PASSO + 0.2 - m)); return <ComCaixa key={i} d={QUEM[i % QUEM.length]} c={c} cam={cam} i={i} p={[o.p[0], YF(o.p[2]), o.p[2]]} ry={o.ry + 0.16 * Math.sin(i * 2.1)} f={[F.nervoso, F.esperanca, F.sorriso, F.nervoso, F.tedio][i % 5]} q={Math.hypot(o.p[0] - cam.p[0], o.p[2] - cam.p[2]) < 3 ? 900 : 420} />; })}
  <Multidao n={n} t={c.t} cam={cam.p} v={0.01} perto={16} semente={31} anda={(i) => { const o = naFila((perto + i) * PASSO + 0.2 - m); return { p: [o.p[0], YF(o.p[2]), o.p[2]], ry: o.ry + 0.2 * Math.sin(i * 1.3), fase: 0, anda: 0 }; }} />{Array.from({ length: Math.min(n, 14) }, (_, i) => { const o = naFila((perto + i) * PASSO + 0.2 - m); return <Caixa9 key={i} p={[o.p[0] + 0.3 * Math.sin(o.ry), 0.62, o.p[2] + 0.3 * Math.cos(o.ry)]} ry={o.ry} />; })}</>;
const casa = (cam: Cam, foco: V3, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ cam, foco, faixa: 3, boke: 1.2, sombra: { p: [cam.l[0], 0, cam.l[2]], r: 7 }, nos, ...o });
/** ele abre a porta de manhã, ainda com o cabelo de travesseiro */
const d1 = (c: Ctx): SaidaC => { const u = c.tt, f = em(c, "9.10c", "fila"), k = sm(f - 0.55, f + 0.35, u), cam: Cam = { p: mix3([3.3, 1.05, 2.1], [3.75, 2.35, 0.75], k), l: mix3([PX - 0.05, 0.86, 0.55], [PX - 2.4, 0.35, 5.2], k), fov: mix(38, 56, k) }; return casa(cam, [PX, 0.8, mix(0.6, 2.6, k)], <><FilaPorta c={c} cam={cam} /><EuRua c={c} cam={cam} q={1500} f={(v) => ({ p: seq(v, [[0, [F.tedio, { ny: 0.35, o0: 0.4, o1: 0.4, m1: [0.05, 0.42, 0.5], h1: "punho", m0: [0.16, -0.9, 0.1] }]], [0.5, [F.neutro, { ny: 0.1, m1: [0.16, -0.9, 0.1], m0: [0.16, -0.9, 0.1] }], 0.2], [f - 0.5, [F.espanto, { ny: -0.2, y: 0.04, ...both([0.3, -0.6, 0.25], "aberta") }], 0.12], [f + 0.3, [F.sagaz, { fg: 0, ny: -0.3, cp: -0.08 }], 0.24]]), w: { pos: [PX, 0.13, 0.5], ry: 0.1 } })} /></>, { faixa: mix(1.4, 5, k), boke: 1 }); };
/** cada um chega no degrau com a sua caixa. Câmera nos olhos dele */
const ZC = 2.05, CARA: Cam = { p: [PX + 0.12, 1.0, 0.62], l: [PX - 0.03, 0.82, ZC], fov: 44 };
const cartao = (d: Def, f: any, f2: (c: Ctx) => (u: number) => any, duas = false, y = 0, fov = CARA.fov) => (c: Ctx): SaidaC => { const cam: Cam = { ...CARA, fov, p: [CARA.p[0], CARA.p[1] + y, CARA.p[2] + 0.04 * c.tt], l: [CARA.l[0], CARA.l[1] + y, CARA.l[2]] }, g = duas ? em(c, "9.10d", "duas") : 9, k = sm(g - 0.2, g + 0.08, c.tt), S0: S = { p: P0(f, SEGURA), w: { pos: [PX - 0.05, Y, ZC], ry: PI - 0.05 } }, B = naMaos(d, S0); return casa(cam, [PX - 0.05, 0.85, ZC], <><ComCaixa d={d} c={c} cam={cam} p={[PX - 0.05, Y, ZC]} ry={PI - 0.05} i={3} f={f} f2={f2(c)} q={1800} lod={0} />{duas && k > 0.01 ? <><Caixa9 p={[B[0], B[1] + 0.16 + 0.1 * (1 - k), B[2]]} ry={PI + 0.2} /><Tampa9 p={[B[0], B[1] + 0.235 + 0.1 * (1 - k) + 0.02 * Math.abs(Math.sin(c.t * 31)), B[2]]} r={[0.05 * Math.sin(c.t * 37), PI + 0.2, 0]} /></> : null}<FilaPorta c={c} cam={cam} de={2} perto={8} n={26} /></>, { faixa: 0.8, boke: 1.6, sombra: { p: [PX, 0, 2.4], r: 3 } }); };
/** o Caio: troca pela ficha oficial quando o elenco entregar */
export const CAIO_: { d: Def } = { d: CAIO };
const caio = (c: Ctx): SaidaC => cartao(CAIO_.d, F.vergonha, () => (u) => ({ gx: u > 0.4 ? 0 : -0.7, gy: -0.3, np: 0.08 }), false, 0.46, 58)(c);
const gil = cartao(GIL, F.nervoso, () => (u) => ({ gx: 0.6 * Math.sin(u * 5), np: 0.1, sweat: 0.2 }), false, 0.52, 53);
const prefeito = cartao(PREFEITO, F.sagaz, (c) => (u) => (u > em(c, "9.10d", "duas") - 0.15 ? { ...F.vergonha, blush: 0.4, gx: 0.6, np: 0.04 } : { fg: 0, cp: -0.12 }), true, 0.2, 49);
/** a cidade sabe o nome dele: ele passa correndo, e a fila inteira estende a mão */
const n = (c: Ctx): SaidaC => { const u = c.tt, V = 2.5, x = -1.4 - V * u, cam: Cam = { p: [x - 2.5, 0.92, 4.7], l: [x - 0.1, 0.78, 6.1], fov: 45 }, H = (i: number) => -2.4 - 0.84 * i, bate = (i: number) => Math.max(0, 1 - Math.abs(H(i) - x + 0.15) / 0.75); return casa(cam, [x, 0.7, 5.9], <><EuRua c={c} cam={cam} q={1500} f={(v) => { const X = -1.4 - V * v; return { p: { ...REST, ...P0(F.gargalha), ...VOCE.anda(-X * VOCE.passo * 0.8), cp: 0.16, ag: 0.08, ny: 0.2, m1: [0.9, 0.12, 0.2], h1: "aberta", m0: [0.4, -0.3, 0.4], h0: "aberta" }, w: { pos: [X, YF(9) + 0.05 * Math.abs(Math.sin(X * 4)), 5.95], ry: O } }; }} />
  {Array.from({ length: 11 }, (_, i) => { const k = bate(i); return <Gente key={i} d={QUEM[(i * 3 + 1) % QUEM.length]} c={c} cam={cam} seed={i + 4} q={520} lod={1} f={(v) => ({ p: { ...P0(i % 2 ? F.gargalha : F.alegre), m0: [0.2, -0.7, 0.2], h0: "solta", m1: [mix(0.42, 0.1, k), mix(0.75, 0.02, k), mix(0.3, 0.85, k)] as V3, h1: "aberta", nr: 0.07 * Math.sin(v * 6 + i), y: 0.05 * Math.abs(Math.sin(v * 7 + i)) }, w: { pos: [H(i), H(i) < -10.4 ? Y : YF(9), 6.95 + 0.08 * (i % 2)], ry: PI + 0.35 } })} />; })}</>, { faixa: 2.2, boke: 1.3, rastro: 0.5, sombra: { p: [x - 1, 0, 6], r: 5 } }); };
/** «a irmã dele»: o senhor, muito educado, mostra a ela onde a fila termina */
const f1 = (c: Ctx): SaidaC => { const u = c.tt, g = em(c, "9.10f", "irma"), LP: V3 = [PX - 1.0, Y, 2.35], cam: Cam = { p: [PX + 0.1, 1.0, 0.45], l: [PX - 0.98, 0.72, 2.75], fov: 44 }; return casa(cam, [LP[0], 0.7, LP[2]], <><Gente d={LIA_ESCOLA} c={c} cam={cam} seed={4} q={1900} costas={<MochilaLia pedras={0} />} f={(v) => ({ p: seq(v, [[0, [F.alegre, { ny: 0.25, m1: [0.4, 0.55, 0.3], h1: "aberta", m0: [0.16, -0.85, 0.12], y: 0.02 }]], [0.55, [F.sorriso, { ny: -0.35, gx: -0.7, m1: [0.3, 0.1, 0.4], h1: "aberta" }], 0.2], [g - 0.1, [F.neutro, { ny: -0.9, gx: -0.8, gy: 0.1, m1: [0.16, -0.85, 0.12], h1: "solta", cr: -0.05 }], 0.28], [g + 0.75, [F.murcha, { ny: 0.05, gx: 0.2, gy: -0.3, np: 0.08, m1: [0.05, -0.5, 0.42], m0: [0.05, -0.5, 0.42], h1: "punho", h0: "punho", sh: 0.1 }], 0.4]]), w: { pos: LP, ry: PI - 0.75 } })} />
  <Gente d={VELHINHO} c={c} cam={cam} seed={7} q={1300} f={(v) => ({ p: seq(v, [[0, [F.sorriso, { ny: 0.4, np: 0.1, m0: [0.16, -0.8, 0.12] }]], [0.4, [F.sorriso, { ny: 0.35, np: 0.12, cp: 0.08, m0: [0.9, 0.1, -0.1], h0: "aberta", m1: [0.0, -0.3, 0.45], h1: "aberta" }], 0.24]]), w: { pos: [PX - 1.72, YF(3), 3.0], ry: PI - 1.35 } })} />
  <Eu d={EU_RUA_CUR} c={c} cam={cam} q={700} f={(v) => ({ p: soma(P0(F.sorriso, { np: 0.1, ny: 0.3, m0: [0.1, -0.3, 0.55], m1: [0.1, -0.3, 0.55], h0: "aberta", h1: "aberta" }), { nr: 0.04 * Math.sin(v * 3) }), w: { pos: [PX + 0.95, 0.13, 0.7], ry: 0.2 } })} /><ComCaixa d={CARTEIRO} c={c} cam={cam} p={[PX + 0.62, 0.11, 2.2]} ry={PI + 0.2} i={2} f={F.esperanca} q={700} /><FilaPorta c={c} cam={cam} de={3} perto={9} n={30} /></>, { faixa: 1.5, boke: 1.5, sombra: { p: [PX - 1, 0, 2.6], r: 4 } }); };

export const C09E: Plano8[] = [
  pl("9.10A", T("9.10a") - 0.16, a, tarde), pl("9.10A2", T("9.10a", "Você") - 0.14, a2, tarde), pl("9.10B", T("9.10b") - 0.16, b, { ...tarde, hora: 21 }), pl("9.10C", T("9.10c") - 0.16, d1, manha),
  pl("9.10D", T("9.10d") - 0.14, caio, manha), pl("9.10D2", T("9.10d", "professor") - 0.2, gil, manha), pl("9.10D3", T("9.10d", "prefeito") - 0.2, prefeito, manha), pl("9.10E", T("9.10e") - 0.16, n, manha), pl("9.10F", T("9.10f") - 0.16, f1, manha)];
void cl; void anda; void Tf;
