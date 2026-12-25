// 13 · O alto da serra, seis da manhã: a virada. O vale antes do sol é só morro verde com uma árvore em cima de cada um; ninguém diz que é cachorro até o 13j. ESBOÇO
import React from "react";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { F, M, PoseP, seq, solve } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, ns, sm } from "../v4/num";
import { both, loc, mundo, olha } from "../v4/util-l2";
import { DUDA, HEROI } from "../elenco/gente";
import { Biscoito } from "../pecas/miudos/miudos";
import { Quase, feliz } from "./capa";
import { ASSENTO, Cinto, NO_PELO, Saco, nele } from "./coisas11";
import { Plano13, TAM, cena, fala } from "./util";
import { AZ, BEIRA, CAES, CANUDO_CHAO, Canudo, chaoVale, espinhaCanudo, horaVale, naTerra, noVale } from "./vale";

export const MIL = TAM(1000), KE = HEROI.k, KD = DUDA.k;
/** onde cada um fica na beira: ela meio passo à frente; os dois de cara para o vale (ry = π) */
export const ELE: V3 = naTerra(-0.62, 44.55), ELA: V3 = naTerra(0.36, 43.75), SACO: V3 = naTerra(0.98, 43.86);
/** o Quase sentado atrás, esperando */
export const QUASE_P: V3 = naTerra(5.6, 55.5);
export const Espera: React.FC<{ t: number; cab?: V3; f?: any; rabo?: number; p?: V3 }> = ({ t, cab = [0.12, 0.05, 0], f = {}, rabo = 0.12, p = QUASE_P }) => <Quase p={p} ry={PI + 0.18} s={MIL} t={t} pose="senta" f={{ ...feliz, abre: 0.25, sorri: 0.6, gy: -0.3, ...f }} cab={cab} rabo={rabo} idade={2} />;
type G = { t: number; cam: V3; q?: number };
export const Ele13: React.FC<G & { p?: V3; ry?: number; at: (u: number) => any; w?: any }> = ({ t, cam, q = 1024, p = ELE, ry = PI, at, w }) => <><Vivo d={HEROI} at={(u) => ({ p: at(u), w: { pos: p, ry, ...(typeof w === "function" ? w(u) : w) } })} t={t} t0={0} cam={cam} q={q} seed={1} /><Cinto p={p} ry={ry} /></>;
export const Ela13: React.FC<G & { p?: V3; ry?: number; at: (u: number) => any; w?: any; /** a mão 1 leva o biscoito */ bis?: number | boolean; tr?: number }> = ({ t, cam, q = 1024, p = ELA, ry = PI, at, w, bis, tr = 0 }) => { const W = (u: number) => ({ pos: p, ry, ...(typeof w === "function" ? w(u) : w) }), j = solve(DUDA, at(t), W(t)), B = mundo(j, 1, 0.05); return <><Vivo d={DUDA} at={(u) => ({ p: at(u), w: W(u) })} t={t} t0={0} cam={cam} q={q} seed={2} />{bis ? <Biscoito p={[B[0] + tr, B[1] + 0.05, B[2]]} r={[0.1, ry + 0.2 + tr * 6, 0.3 + tr * 9]} s={0.17} mordido={false} /> : null}</>; };
/** de olho no vale: o queixo um pouco alto */
const VENDO: PoseP = { ...F.esperanca, ...both(M.baixo, "solta"), np: -0.06, gy: 0.15 };
const SUBIDA = (z: number): V3 => naTerra(0, z);
const Dupla: React.FC<{ t: number; cam: V3; q: V3; ry: number; fe?: PoseP; fa?: PoseP; topo?: [number, number] }> = ({ t, cam, q, ry, fe = {}, fa = {}, topo = [1.53, 0.72] }) => <>{([[HEROI, -0.12, KE, fe, 1], [DUDA, 0.12, KD, fa, 2]] as const).map(([d, x, k, f, s]) => { const p = nele(q, ry, MIL, [x, ...topo]); return <Vivo key={s} d={d} at={(u) => ({ p: seq(u, [[0, [F.espanto, NO_PELO, both([0.12, -0.72, 0.3], "aberta"), f]]]), w: { pos: [p[0], p[1] - ASSENTO * k, p[2]], ry } })} t={t} t0={0} cam={cam} q={512} seed={s} />; })}</>;

/** as duas orelhas chegam no alto antes do sol: a câmera espera do lado de lá, embaixo */
const p13a = (c: Ctx): Saida => { const u = ease("out", cl(c.tt / 2.5)), z = mix(108, 79, u), q = SUBIDA(z), an = 1 - sm(0.75, 1, u), cam: Cam = { p: [2.2, 6.5, 40.5], l: [0, mix(17.2, 20.3, u), 82], fov: 23 };
  return noVale(c, cam, <><Quase p={q} ry={PI} s={MIL} t={c.t} pose="quatro" passo={[z * 0.62, 0.7 * an]} f={{ abre: 0.4 * u, sorri: 0.7, gy: 0.1 }} cab={[-0.06 + 0.04 * Math.sin(z * 0.62), 0, 0]} ore={[0.25 * an, 0.25 * an]} rabo={0.2} /><Dupla t={c.tt} cam={cam.p} q={[q[0], q[1] + 0.12 * an * Math.abs(Math.sin(z * 0.62)), q[2]]} ry={PI} topo={[1.52, 0.88]} /></>, { hora: 5.72, r: 22, alvo: [0, 14, 82], foco: [0, 20, 86], faixa: 30, vale: { foco: [0, 66], raio: 17, semCanudo: true, semPingo: true, caes: 0 } }); };
/** «do outro lado tem um vale»: por cima das orelhas, o vale inteiro na névoa */
const p13a2 = (c: Ctx): Saida => { const u = ease("io", cl(c.tt / c.d)), q = SUBIDA(84), cam: Cam = { p: [mix(1.2, 0.4, u), mix(25.6, 27.2, u), mix(97, 95, u)], l: [-6, 15.4, 36], fov: 46 };
  return noVale(c, cam, <><Quase p={q} ry={PI} s={MIL} t={c.t} pose="quatro" f={{ abre: 0.3, sorri: 0.6 }} cab={[0.05, 0.1 * Math.sin(c.tt), 0]} ore={[0.1, 0]} rabo={0} /><Dupla t={c.tt} cam={cam.p} q={q} ry={PI} /></>, { hora: 5.8, r: 20, alvo: [0, 21, 82], foco: [0, 20, 20], faixa: 90 }); };
/** quatro quadros vazios, cada um mais longe */
const vazio = (p: V3, l: V3, fov: number, hora: number, anda: V3 = [0.12, 0, 0], foco?: V3) => (c: Ctx): Saida => { const cam: Cam = { p: [p[0] + anda[0] * c.tt, p[1] + anda[1] * c.tt, p[2] + anda[2] * c.tt], l: [l[0] + anda[0] * c.tt, l[1] + anda[1] * c.tt, l[2] + anda[2] * c.tt], fov }; return noVale(c, cam, null, { hora, r: 40, foco: foco ?? l, faixa: 60, boke: 0.8, vale: { foco: [p[0], p[2] - 5], raio: 13 } }); };
const B4 = CAES[4].p, B1 = CAES[1].p;
const p13b = vazio([-3, 0.9, 6], [-9, 3.4, -30], 38, 5.84);
const p13b2 = vazio([6, 4.2, 26], [16, 4.2, -30], 38, 5.87);
const p13b3 = vazio([-14, 13, 58], [8, 4, -40], 42, 5.9, [0.2, 0, 0]);
const p13b4 = vazio([-6, 34, 96], [-10, 8, -60], 50, 5.93, [0, 0.35, 0]);
/** «com uma árvore em cima de cada um»: e cada árvore está plantada num vaso */
const p13c = (c: Ctx): Saida => { const b = CAES[1], y = b.p[1] + b.s * 0.9, u = ease("io", cl(c.tt / c.d)), cam: Cam = { p: [B1[0] - mix(9.5, 8, u), y + mix(1.2, 2.2, u), B1[2] + mix(11.5, 11, u)], l: [B1[0] + 0.4, y + mix(1.0, 2.8, u), B1[2] - 0.6], fov: 34 };
  return noVale(c, cam, null, { hora: 5.96, r: 16, alvo: [B1[0], y + 2, B1[2]], foco: [B1[0], y + 1.2, B1[2]], faixa: 7, boke: 1.2, vale: { foco: [B1[0] - 6, B1[2] + 9] } }); };
/** «Cadê?»: de costas, saco no ombro, pequena */
const p13d = (c: Ctx): Saida => { const cam: Cam = { p: [-1.5, ELA[1] + 2.5, 50.1 - 0.12 * c.tt], l: [-0.1, ELA[1] + 0.9, 40], fov: 42 }, sac = loc(ELA[0], ELA[2], PI, [-0.5, 0.86, -0.12]);
  return noVale(c, cam, <><Ela13 t={c.tt} cam={cam.p} at={(u) => seq(u, [[0, [F.esperanca, { m1: [0.0, 0.1, 0.2], h1: "punho", m0: M.baixo, sh: 0.2, ny: 0.6 }]], [0.5, [{ ny: -0.65 }], 0.32], [1.15, [F.neutro, { ny: 0, sh: -0.3, cp: 0.12 }], 0.3]])} /><Saco p={[sac[0], ELA[1] + 0.42, sac[2]]} r={[-0.3, 0, -0.32]} s={1.08} murcho={0.1} />
    <Ele13 t={c.tt} cam={cam.p} p={naTerra(-1.35, 45.7)} at={(u) => seq(u, [[0, [F.vergonha, both(M.baixo, "solta"), { np: 0.05 }]], [0.7, [{ np: 0.24, ny: -0.35 }], 0.3]])} /></>, { hora: 5.99, r: 9, alvo: ELA, foco: ELA, faixa: 26, boke: 0.8 }); };
/** a primeira verdade dele: olha para baixo, para ela, e não para cima */
const p13e = (c: Ctx): Saida => { const cam: Cam = { p: [ELE[0] - 0.5, ELE[1] + 1.02, ELE[2] - 1.55 + 0.04 * c.tt], l: [ELE[0] + 0.06, ELE[1] + 0.98, ELE[2]], fov: 30 };
  return noVale(c, cam, <><Ele13 t={c.tt} cam={cam.p} q={1500} at={(u) => seq(u, [[0, [F.triste, { tears: 0.1, gx: -0.3, gy: -0.3 }, both([0.1, -0.9, 0.15], "punho")]], [0.85, [F.nervoso, { sweat: 0.2, gx: 0.6, gy: -0.15, ny: 0.3, sh: 0.4 }], 0.3], [1.5, [{ o0: 0, o1: 0, br: 0.04, np: 0.06 }], 0.14], [1.75, [{ ...F.determinado, la: 0.25, a0: 0.2, a1: 0.2, mc: 0.1, gx: 0.7, gy: -0.15, ny: 0.4, sh: 0.05 }], 0.25]])} /><Espera t={c.t} /></>, { hora: 6.0, r: 5, foco: [ELE[0], ELE[1] + 1, ELE[2] - 0.25], faixa: 0.8, boke: 1.5 }); };
const p13e2 = (c: Ctx): Saida => { const f = fala("13e", 1) - 1.95, cam: Cam = { p: [1.0, ELA[1] + 1.2, 41.0], l: [-0.08, ELA[1] + 0.86, 44.2], fov: 33 }, alvo: V3 = [ELA[0], ELA[1] + 1.05, ELA[2]];
  return noVale(c, cam, <><Ele13 t={c.tt} cam={cam.p} q={1400} ry={PI - 0.55} at={(u) => ({ ...seq(u, [[0, [F.determinado, { la: 0.2, a0: 0.35, a1: 0.35, mc: 0.05 }, { m0: [0.1, -0.9, 0.15], m1: [0.1, -0.9, 0.15] }]], [f + 0.1, [{ mo: 0.24, mc: 0, m0: [-0.24, -0.34, 0.5], h0: "aberta" }], 0.22], [f + 0.6, [{ mo: 0.02 }], 0.12], [f + 1.15, [{ mo: 0.22, a0: 0.55, a1: 0.55, m0: [0.02, -0.3, 0.62] }], 0.3], [f + 2.3, [{ mo: 0.18 }], 0.2], [f + 3.6, [{ mo: 0, mc: -0.2, m0: [0.1, -0.8, 0.25] }], 0.4]]), ...olha(ELE[0], ELE[2], PI - 0.55, ELE[1] + 1.02, alvo) })} />
    <Ela13 t={c.tt} cam={cam.p} q={1400} at={(u) => seq(u, [[0, [VENDO, { ny: 0.25, gx: 0.3 }]], [1.2, [{ ny: -0.3, gx: -0.5 }], 0.4], [2.6, [{ ny: 0.1, gx: 0.1, gy: 0.3, np: -0.12, mc: 0.85 }], 0.4]])} /><Saco p={SACO} s={0.95} murcho={0.25} /><Espera t={c.t} /></>, { hora: 6.02, r: 6, foco: [ELE[0], ELE[1] + 1, ELE[2]], faixa: 1.6, boke: 1.2 }); };
/** por cima do ombro dela: ele diz olhando para ela, e não para cima */
const E3 = 4.15;
const p13e3 = (c: Ctx): Saida => { const cam: Cam = { p: [ELE[0] + 0.78, ELE[1] + 1.1, ELE[2] - 1.5 + 0.04 * c.tt], l: [ELE[0] + 0.03, ELE[1] + 0.97, ELE[2]], fov: 28 }, alvo: V3 = [ELA[0], ELA[1] + 1.05, ELA[2]];
  return noVale(c, cam, <Ele13 t={c.tt} cam={cam.p} q={1700} ry={PI - 0.4} at={(u) => ({ ...seq(u, [[0, [F.determinado, { la: 0.2, a0: 0.55, a1: 0.55, mc: -0.05, mo: 0.2 }, { m0: [0.02, -0.3, 0.62], h0: "aberta", m1: M.baixo }]], [0.35, [{ mo: 0.08 }], 0.12], [0.6, [{ mo: 0.2 }], 0.12], [1.25, [{ mo: 0.1 }], 0.15], [1.7, [F.triste, { tears: 0.15, mo: 0.04, a0: 0.6, a1: 0.6 }], 0.35]]), ...olha(ELE[0], ELE[2], PI - 0.4, ELE[1] + 1.02, alvo) })} />, { hora: 6.03, r: 5, foco: [ELE[0], ELE[1] + 1, ELE[2] - 0.25], faixa: 0.8, boke: 1.5 }); };
/** ela não está ouvindo: tira um biscoito e levanta bem alto */
const p13f = (c: Ctx): Saida => { const tira = fala("13f", 1), cam: Cam = { p: [1.75, ELA[1] + mix(0.95, 1.05, cl(c.tt / 3)), 40.95], l: [0.3, ELA[1] + mix(0.7, 1.0, sm(tira + 0.5, tira + 1.1, c.tt)), 43.8], fov: 36 }, boca: V3 = [SACO[0] - 0.14, SACO[1] + 0.72, SACO[2] - 0.05];
  return noVale(c, cam, <><Ela13 t={c.tt} cam={cam.p} q={1400} bis={c.tt > tira + 0.42} w={(u: number) => ({ w1: [boca, sm(tira - 0.3, tira + 0.05, u) - sm(tira + 0.42, tira + 0.7, u)] })} at={(u) => seq(u, [[0, [VENDO, { ny: 0.1 }]], [tira - 0.35, [F.sorriso, { np: 0.3, ny: -0.85, gx: -0.5, ag: 0.12, cp: 0.25, gy: -0.6, h1: "pinca" }], 0.3], [tira + 0.45, [F.esperanca, { np: -0.22, ny: 0, ag: 0, cp: -0.12, gy: 0.5, m1: [0.12, 1.0, 0.12], h1: "pinca", y: 0 }], 0.42, "back"], [tira + 1.0, [{ p0: 0.6, p1: 0.6, y: 0.05 }], 0.3]])} />
    <Saco p={SACO} s={0.95} murcho={0.25} aberto /><Ele13 t={c.tt} cam={cam.p} p={naTerra(-1.2, 44.35)} ry={PI - 0.3} at={(u) => seq(u, [[0, [F.triste, { tears: 0, mo: 0.15, ny: -0.35, gx: -0.5, m0: [0.02, -0.4, 0.55], h0: "aberta", m1: M.baixo }]], [0.7, [{ mo: 0 }], 0.2], [tira + 0.9, [{ gy: 0.4, np: -0.1, m0: [0.1, -0.85, 0.2] }], 0.35]])} /><Espera t={c.t} cab={[mix(0.12, -0.02, sm(tira + 0.8, tira + 1.3, c.tt)), 0.05, 0]} /></>, { hora: 6.04, r: 6, foco: [ELA[0], ELA[1] + 0.95, ELA[2]], faixa: 1.4, boke: 1.2 }); };
/** o biscoito na frente do sol */
const p13f2 = (c: Ctx): Saida => { const hora = 6.42, el = horaVale(hora).el, at = (u: number) => seq(u, [[0, [F.esperanca, { m1: [0.75, 0.85, 0.02], h1: "pinca", m0: M.baixo, np: -0.1 }]]]), RY = PI - AZ, w = { pos: ELA, ry: RY }, B = mundo(solve(DUDA, at(0), w), 1, 0.05), P: V3 = [B[0], B[1] + 0.05, B[2]], D = 1.75, x = mix(0.06, 0.015, cl(c.tt / c.d)), d: V3 = [Math.sin(AZ) * Math.cos(el), Math.sin(el), -Math.cos(AZ) * Math.cos(el)], cam: Cam = { p: [P[0] - d[0] * D + x, P[1] - d[1] * D - 0.02, P[2] - d[2] * D], l: [P[0], P[1] - 0.05, P[2]], fov: 30 };
  return noVale(c, cam, <Ela13 t={c.tt} cam={cam.p} ry={RY} at={at} bis tr={0.002 * Math.sin(c.tt * 23)} />, { hora, r: 3, foco: P, faixa: 0.4, boke: 1.8, vale: { manto: 1 } }); };
/** «Canudo!»: o eco. O capim nem se mexe */
const p13g = (c: Ctx): Saida => { const cam: Cam = { p: [7.5, 1.0, -2], l: [2.2, 10.1, 46], fov: 19 };
  return noVale(c, cam, <><Ela13 t={c.tt} cam={cam.p} bis at={(u) => seq(u, [[0, [F.grito, { m1: [0.12, 1.0, 0.12], h1: "pinca", m0: [-0.2, 0.4, 0.5], np: -0.15 }]], [0.95, [F.esperanca, { mo: 0 }], 0.2]])} /><Ele13 t={c.tt} cam={cam.p} at={(u) => seq(u, [[0, [F.triste, { ny: -0.4 }, both(M.baixo)]]])} /><Saco p={SACO} s={0.95} murcho={0.25} aberto /><Espera t={c.t} f={{ abre: 0 }} p={[QUASE_P[0], QUASE_P[1] - 0.42, QUASE_P[2]]} /></>, { hora: 6.08, r: 16, alvo: [2, 8, 48], foco: [2, 6, 44], faixa: 60, boke: 0.7, vale: { foco: [6.4, 6], raio: 7.5, caes: 0, semCanudo: true, semPingo: true } }); };
/** «Duda…»: a mão quase no ombro */
const p13h = (c: Ctx): Saida => { const om: V3 = [ELA[0] - 0.17, ELA[1] + 0.9, ELA[2] - 0.03], cam: Cam = { p: [1.25, ELA[1] + 1.2, 41.6], l: [-0.1, ELA[1] + 1.0, 44.1], fov: 31 }, k = sm(0.1, 0.75, c.tt);
  return noVale(c, cam, <><Ele13 t={c.tt} cam={cam.p} q={1400} p={naTerra(-0.24, 44.08)} ry={PI - 0.35} w={{ w1: [[mix(om[0] - 0.4, om[0] - 0.05, k), om[1] - 0.12 * (1 - k), mix(om[2] + 0.35, om[2] + 0.08, k)], 1] }} at={(u) => seq(u, [[0, [F.triste, { tears: 0.15, mo: 0.18, m0: M.baixo, h1: "aberta", ny: 0.2, gx: 0.6 }]], [0.75, [{ mo: 0 }], 0.2]])} />
    <Ela13 t={c.tt} cam={cam.p} q={1400} bis at={(u) => seq(u, [[0, [F.esperanca, { m1: [0.12, 1.0, 0.12], h1: "pinca", m0: M.baixo, np: -0.18 }]]])} /></>, { hora: 6.1, r: 5, foco: om, faixa: 0.9, boke: 1.6 }); };
/** «CANUDO!» · silêncio: a cara de quem não desiste, o vento, o biscoito que treme */
const p13i = (c: Ctx): Saida => { const cala = 1.2, cam: Cam = { p: [ELA[0] - 0.42, ELA[1] + 1.12, 41.75 + 0.03 * c.tt], l: [ELA[0] + 0.1, ELA[1] + 1.18, ELA[2]], fov: 34 }, tr = c.tt > cala ? 0.007 * Math.sin(c.tt * 41) * sm(cala, cala + 0.4, c.tt) : 0;
  return noVale(c, cam, <><Ela13 t={c.tt} cam={cam.p} q={1800} bis tr={tr} at={(u) => { const p: any = seq(u, [[0, [F.grito, { m1: [0.34, 0.72, 0.16], e1: 0.2, h1: "pinca", m0: [0.12, -0.8, 0.2], h0: "punho", np: -0.2, cp: -0.14, sh: 0.3 }]], [cala, [F.esperanca, { mo: 0, mc: 0.2, tears: 0.35, np: -0.05, cp: 0, sh: 0.1 }], 0.3], [1.95, [{ la: 0.25, b0: 0.2, b1: 0.2, mc: 0.35, mw: 0.4, tears: 0.5, np: -0.1 }], 0.5, "sm"]]); return { ...p, nr: (p.nr ?? 0) + 0.02 * ns(u * 1.4, 3) }; }} /></>, { hora: 6.12, r: 4, foco: [ELA[0], ELA[1] + 1.05, ELA[2] - 0.25], faixa: 0.8, boke: 1.7 }); };
/** «E um morro abana»: no fundo, fora de foco, uma árvore vai para a esquerda, para a direita, para a esquerda; o foco chega depois */
const p13j = (c: Ctx): Saida => { const v = c.tt, ab = sm(0.12, 0.3, v), rabo: V3 = [-20, 0, -45], fz = sm(0.55, 0.9, v), cam: Cam = { p: [0.5, ELA[1] + 1.36, 47.3], l: [rabo[0] + 0.8, 6.6, rabo[2]], fov: 15.5 };
  return noVale(c, cam, <Ela13 t={c.tt} cam={cam.p} q={1200} at={(u) => seq(u, [[0, [F.esperanca, { m1: [0.34, 0.5, 0.2], h1: "pinca", m0: M.baixo, np: 0.05 }]], [0.95, [F.espanto, { np: -0.12, sh: 0.4, y: 0.02 }], 0.16]])} bis />, { hora: 6.14, r: 40, alvo: [-8, 4, -40], foco: fz < 0.5 ? [ELA[0], ELA[1] + 1, ELA[2]] : [rabo[0], 6, rabo[2]], faixa: mix(2, 30, fz), boke: 1.6 * (1 - 0.5 * fz), vale: { canudo: <Canudo espinha={espinhaCanudo(() => 0).map((q, i) => [q[0], q[1] + (i > 15 && i < 23 ? 0.6 * ab * Math.abs(Math.sin(c.t * 7.4)) : 0), q[2]] as V3)} t={c.t} cam={cam.p} f={{ palp: 1 }} abana={ab} tomba={[0, 0, 0.3 * ab * Math.sin(c.t * 7.4)]} manto={1} /> } }); };

export const CENA13: Plano13[] = cena([["13a", p13a], ["13a.2", p13a2, { em: fala("13a", 1) - 0.12 }], ["13b", p13b], ["13b.2", p13b2, { em: 1.12 }], ["13b.3", p13b3, { em: 2.12 }], ["13b.4", p13b4, { em: fala("13b", 1) - 0.1 }], ["13c", p13c], ["13d", p13d], ["13e", p13e], ["13e.2", p13e2, { em: 1.95 }], ["13e.3", p13e3, { em: E3 }], ["13f", p13f], ["13f.2", p13f2, { em: fala("13f", 1) + 1.35 }], ["13g", p13g], ["13h", p13h], ["13i", p13i], ["13j", p13j]]);
void BEIRA; void B4;
