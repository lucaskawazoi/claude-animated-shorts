// «A porta pesada»: os quatro passam pela mesma porta, cada um do seu jeito, sem uma palavra (composição PORTA, 37 s). Serve de prova do elenco e de cena da escola no episódio 2.
import React from "react";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { B, F, M, Pose, World, corre, naCabeca, seq, solve, soma } from "../v4/atuar";
import * as THREE from "three";
import { V3, ease, kick, mix, mix3, ring, sm } from "../v4/num";
import { At, P0 } from "../v4/util-l2";
import { GEO, TM } from "../v4/malha";
import { Raio } from "../v4/ator";
import { Sol } from "../v4/luz";
import { Estalo, Estrelas, Poeira, tremor } from "../v4/efeitos";
import { MAC, Macaneta, Entrada, JUNTA } from "../tp2b/lugar-entrada";
import { VOCE } from "./heroi";
import { IRMA } from "./lia";
import { AMIGO, FILMA, HIT } from "./teo";
import { FILA, SUCO } from "./duda";
import { Fone, MochilaLia, SucoNaMao } from "./objetos";
import { dois, pulso } from "./jeito";

type S = { p: Pose; w: World };
const w = (x: number, z: number, ry = 0, o: Partial<World> = {}): World => ({ pos: [x, 0, z], ry, ...o });
const LUZ = (l: V3, r = 3) => <Sol alvo={l} r={r} dir={[-0.55, 0.9, 0.75]} />;
const T = (c: Ctx) => ({ t: c.t, t0: c.t - c.tt });
const q = (cam: Cam, c: Ctx, abre: number, nos: React.ReactNode, o: Partial<Saida> & { mac?: boolean; treme?: number; murcha?: number } = {}): Saida => { const { mac, treme, murcha, ...r } = o; return { cam, luz: LUZ(cam.l), ao: 0.14, vin: 0.2, ...r, nos: <Entrada t={c.t} abre={abre} mac={mac} treme={treme} murcha={murcha}>{nos}</Entrada> }; };
/** batida: 0 → 1 em `d` s, acelerando */
const bate = (u: number, a: number, d: number) => ease("cai", (u - a) / d);

// ---------------- LIA ----------------
const liaAnda = (u: number, x0: number, x1: number, z0: number, z1: number, d: number): S => { const k = Math.min(1, u / d), e = k < 0.86 ? k * 1.05 : mix(0.903, 1, ease("out", (k - 0.86) / 0.14)), x = mix(x0, x1, e), z = mix(z0, z1, e), D = Math.hypot(x1 - x0, z1 - z0) * e, an = 1 - sm(0.9, 1, k); return { p: { ...P0(F.determinado, { ms: 0, mc: 0.3 }), ...IRMA.anda(D * IRMA.passo) } as Pose, w: w(x, z, Math.atan2(x1 - x0, z1 - z0)), ...(an < 0.02 ? {} : {}) }; };
const Lia: React.FC<{ c: Ctx; cam: Cam; at: At; seed?: number; q?: number; pula?: number; pedras?: number }> = ({ c, cam, at, seed = 3, q = 1024, pula = 0, pedras }) => <Vivo d={IRMA.d} at={(x) => at(x - (c.t - c.tt))} {...T(c)} cam={cam.p} q={q} seed={seed} costas={<MochilaLia pula={pula} pedras={pedras} />} />;
const l1 = (c: Ctx): Saida => { const { tt } = c, D = 1.5, kx = mix(-2.35, -0.02, Math.min(1, tt / D)), cam: Cam = { p: [mix(0.4, 1.5, sm(0, D, tt)), 0.92, 4.5], l: [mix(-1.45, 0.1, sm(0, D, tt)), 0.7, 0.4], fov: 32 };
  const at: At = (u) => { if (u < D) return liaAnda(u, -2.35, -0.02, 1.9, 1.05, D); return { p: seq(u - D, [[0, [F.determinado, { ...dois([-0.2, -0.36, 0.46], "punho"), pit: 0.16, np: -0.1 }]], [0.08, [F.espanto, { np: -0.52, mo: 0.2 }], 0.25]]), w: w(-0.02, 1.05, mix(1.88, PIv, ease("back", (u - D) / 0.25))) }; };
  return q(cam, c, 0, <Lia c={c} cam={cam} at={at} pula={tt < D ? Math.abs(Math.cos(tt * 13)) : 0} />, { foco: [kx, 0.6, 1.4], boke: 1.4 }); };
const PIv = Math.PI * 0.999;
/** empurra a porta: os pés correm, ela não sai do lugar */
const l2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [2.05, 0.56, 1.02], l: [0.1, 0.6, 0.62], fov: 38 };
  const at: At = (u) => { const f = sm(0.15, 0.35, u) * (1 - sm(1.45, 1.55, u)), r = corre(u * 21, 0.7); const p = seq(u, [[0, [F.determinado, { pit: 0.1, m0: [0.0, 0.1, 0.8], m1: [0.0, 0.1, 0.8], h0: "aberta", h1: "aberta" }]], [0.16, [F.forca, { pit: 0.46, np: -0.15 }], 0.12], [0.95, [F.forcaUm, { blush: 1 }], 0.1], [1.5, [F.tedio, { pit: 0.06, np: 0.1, m0: [0.05, -0.1, 0.8], m1: [0.05, -0.1, 0.8] }], 0.2]]);
    return { p: { ...p, ...(f > 0.02 ? { f0: r.f0!.map((v, i) => v * f + (i === 2 ? -0.35 * f : 0)) as V3, f1: r.f1!.map((v, i) => v * f + (i === 2 ? -0.35 * f : 0)) as V3, p0: r.p0! * f, p1: r.p1! * f } : {}), x: 0.014 * f * Math.sin(u * 60) }, w: w(0.12, 0.62, PIv, { w0: [[-0.08, 0.66, 0.0], 1], w1: [[0.34, 0.66, 0.0], 1] }) }; };
  return q(cam, c, 0, <><Lia c={c} cam={cam} at={at} pula={Math.sin(tt * 40) * 0.4 * sm(0.2, 0.4, tt) * (1 - sm(1.4, 1.5, tt))} />{[0.35, 0.6, 0.85, 1.1, 1.3].map((a, i) => <Poeira key={i} p={[0.1 + 0.05 * (i % 2), 0.02, 0.95]} t={tt - a} s={0.09} dir={[0, 0.1, 0.5]} />)}</>, { foco: [0.2, 0.6, 0.6], boke: 1.8 }); };
/** o ponto de vista da porta: ela encara, e tem uma ideia */
const l3 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.16, 0.62, 0.12], l: [0.02, 0.62, 1.4], fov: 40 };
  const at: At = (u) => { const g = ease("antic", (u - 0.95) / 0.3); const e = IRMA.mania.encara(u); return { p: u < 0.62 ? e : { ...soma(e, {}), ...P0(F.determinado, { ms: 0.6, mc: 0.7, m0: e.m0, m1: e.m1, h0: "punho", h1: "punho", np: 0.04, nr: 0.1 }) }, w: w(0.02, 1.36 + 0.5 * sm(0.9, 1.25, u), PIv * (1 - Math.max(-0.05, g))) }; };
  return q(cam, c, 0, <Lia c={c} cam={cam} at={at} q={2048} />, { foco: [0.02, 0.62, 1.2], faixa: 1.2, boke: 2 }); };
/** de costas, com a mochila de aríete */
const HB = 0.85;
const l4 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [3.5, 0.95, 2.9], l: [mix(0.4, 0.1, sm(0, HB, tt)), 0.62, mix(1.7, 0.4, sm(0.2, HB, tt))], fov: 34 }, h = tt - HB;
  const z = (u: number) => (u < 0.28 ? 2.35 + 0.12 * sm(0, 0.24, u) : u < HB ? mix(2.47, 0.42, ((u - 0.28) / (HB - 0.28)) ** 1.25) : 0.42 - 5.2 * (u - HB) * Math.exp(-(u - HB) * 1.1));
  const at: At = (u) => { const r = corre(-(2.47 - z(u)) * 12, 0.8, { lean: 0 }), s = u - HB; return { p: s < 0 ? ({ ...P0(F.forca, { ...dois([-0.2, -0.36, 0.46], "punho") }), ...(u > 0.28 ? r : {}), ...dois([-0.2, -0.36, 0.46], "punho"), pit: -0.3, cp: 0.2, np: 0.14 } as Pose) : P0(F.espanto, { ...dois([0.4, 0.7, 0.4], "aberta"), pit: -0.6, y: 0.5 * Math.sin(Math.min(1, s / 0.4) * 3.1), f0: [0.2, 0.3, 0.7], f1: [0.2, 0.2, 0.7] }), w: w(0.02, z(u), 0) }; };
  return q(cam, c, h < 0 ? 0 : 1.8 * ease("out", h / 0.13) + 0.12 * ring(h - 0.13, 24, 6) * (h > 0.13 ? 1 : 0), <><Lia c={c} cam={cam} at={at} pula={h > 0 ? 1 : 0.4} pedras={h > 0 ? 3 : 5} /><Estalo p={[0, 0.7, 0.12]} t={h} s={1.5} cam={cam.p} /><Poeira p={[0.1, 0.05, 0.2]} t={h - 0.02} s={0.3} dir={[0, 0.2, 0.9]} />{h > 0 ? [[0.35, 1.1, "#c9cbe0", 0.11], [-0.3, 0.9, "#aeb2d0", 0.09]].map(([vx, vz, k, r], i) => { const y = Math.abs(0.9 * Math.exp(-h * 1.6) * Math.cos(h * (7 + i * 2))) * 0.8; return <TM key={i} geo={GEO.sphM} c={k as string} p={[0.1 + (vx as number) * Math.min(h, 0.9), 0.05 + y, 0.45 + (vz as number) * Math.min(h, 0.8)]} r={[h * 8, i, h * 5]} s={[r as number, (r as number) * 0.8, (r as number) * 0.9]} />; }) : null}</>, { foco: [0, 0.6, 0.8], boke: 1, tremor: tremor(tt, [[HB, 0.3]]), borra: { dir: [0.012 * sm(0.45, HB, tt) * (h < 0 ? 1 : 0), 0] } }); };
/** a porta volta, fecha, e a maçaneta cai. A mão pega, põe no lugar, dá dois tapinhas */
const naFolha = (ab: number, dz = 0.05): V3 => { const x = MAC[0], z = 0.02 + dz; return [-0.65 + x * Math.cos(ab) + z * Math.sin(ab), MAC[1], -0.06 - x * Math.sin(ab) + z * Math.cos(ab)]; };
const l5 = (c: Ctx): Saida => { const { tt } = c, FE = 0.8, CAI = 0.98, PEGA = 1.92, NO = 2.24, SAI = 2.72, F2 = 3.12, AB = 0.98, cam: Cam = { p: [0.42, 0.6, 2.35], l: [0.2 + 0.06 * sm(0.9, 1.3, tt), 0.48, -0.1], fov: 33 };
  const ab = tt < FE ? 1.7 * (1 - bate(tt, 0.05, FE - 0.05)) : AB * (ease("back", (tt - 1.5) / 0.26) - bate(tt, SAI + 0.1, F2 - SAI - 0.1)) + 0.02 * kick(tt - FE, 40, 9) - 0.03 * (kick(tt - 2.38, 30, 10) + kick(tt - 2.58, 30, 10)), solta = tt > CAI && tt < NO, q0 = tt - CAI, chao = 0.055, CH: V3 = [0.42, 0.1, 0.4];
  const my = q0 < 0.38 ? MAC[1] - 0.5 * 9.2 * q0 * q0 : chao + Math.abs(0.13 * Math.exp(-(q0 - 0.38) * 5) * Math.sin((q0 - 0.38) * 14)), mz = 0.1 + 0.4 * Math.min(q0, 0.75);
  const mao = (u: number): V3 => { const n = naFolha(AB, 0.11); return u < PEGA ? mix3([0.4, 0.45, -0.1], CH, sm(1.7, PEGA, u)) : u < NO ? mix3(CH, n, ease("io", (u - PEGA) / (NO - PEGA))) : mix3(n, naFolha(AB, 0.28), pulso(u, 2.34, 0.07) + pulso(u, 2.54, 0.07) + sm(2.62, 2.72, u)); };
  const at: At = (u) => { const en = sm(1.58, 1.8, u) - sm(SAI, SAI + 0.24, u), ab = sm(PEGA - 0.25, PEGA, u) * (1 - sm(PEGA, NO, u)); return { p: { ...seq(u, [[0, [F.vergonha, { blush: 0.5, np: 0.05, h0: "aberta", h1: "aberta" }]], [PEGA, [F.espanto, { ny: 0.1, np: 0.1 }], 0.1], [NO, [F.shh, { ny: -0.5, gx: -0.5, np: 0.02 }], 0.14], [2.4, [F.sorriso, { ny: 0.75, gx: 0.6, np: 0 }], 0.12]]), ag: 0.1 + 0.55 * ab, cp: 0.05 + 0.3 * ab }, w: w(mix(0.5, 0.42, en) + 0.06 * sm(PEGA + 0.06, NO, u) * en, mix(-1.1, -0.3, en) - 0.44 * sm(PEGA + 0.06, NO, u) * en, -0.25, { w0: [mao(u), sm(1.7, 1.86, u) * (1 - sm(2.66, 2.8, u))] }) }; };
  const m = mao(tt); return q(cam, c, Math.max(0, ab), <>{solta ? <Macaneta p={tt < PEGA ? [0.47 - 0.05 * sm(0, 0.6, q0), my, mz] : [m[0], m[1] + 0.02, m[2] + 0.04]} r={[tt < PEGA ? -1.3 * Math.min(1, q0 * 3) + 0.4 * Math.sin(q0 * 12) * Math.exp(-q0 * 2) : -1.3 * (1 - sm(PEGA, NO, tt)), AB * sm(PEGA, NO, tt), tt < PEGA ? q0 * 5 : 0]} /> : null}{tt > 1.5 && tt < F2 - 0.1 ? <Lia c={c} cam={cam} at={at} pedras={3} q={1400} /> : null}<Poeira p={[0.2, 0.02, 0.15]} t={tt - FE} s={0.16} dir={[0, 0.05, 0.6]} /></>, { mac: !solta, foco: [0.4, 0.55, 0], faixa: 1.4, boke: 1.6, tremor: tremor(tt, [[FE, 0.12], [F2, 0.05]]) }); };

// ---------------- TEO ----------------
const Teo: React.FC<{ c: Ctx; cam: Cam; at: At; q?: number; seed?: number; bone?: number; diz?: [number, number]; tela?: number }> = ({ c, cam, at, q = 1024, seed = 6, bone, tela }) => { const f = (x: number) => at(x - (c.t - c.tt)), s = f(c.t); return <><Vivo d={AMIGO.d} at={f} {...T(c)} cam={cam.p} q={q} seed={seed} bone={bone} /><Fone d={AMIGO.d} s={s} tela={tela} /></>; };
/** a boca de quem narra, sem voz */
const narra = (p: Pose, u: number): Pose => ({ ...p, mo: 0.18 + 0.3 * Math.max(0, Math.sin(u * 17) * Math.sin(u * 5.3 + 1)), te: 0.3, mv: 0, ms: 0.3 });
/** chega de costas, filmando a si mesmo; a porta cresce atrás dele */
const t1 = (c: Ctx): Saida => { const { tt } = c, z = (u: number) => mix(4.7, 1.15, Math.min(1, u / 1.9)), cam: Cam = { p: [0.55, 1.12, z(tt) + 2.25], l: [0.08, 1.1, z(tt)], fov: 36 };
  const at: At = (u) => ({ p: narra(soma({ ...P0(F.prosa), ...AMIGO.anda(-(4.7 - z(u)) * AMIGO.passo) } as Pose, { ny: 0.12 * Math.sin(u * 3), m1: [0.34, -0.2, 0] }), u), w: w(0.12 + 0.1 * Math.sin(u * 2.4), z(u), 0.14) });
  return q(cam, c, 0, <Teo c={c} cam={cam} at={at} />, { foco: [0.1, 1.15, z(tt)], faixa: 1.4, boke: 1.8 }); };
/** abre com uma mão só, ainda filmando, e entra com a testa */
const HT = 1.0;
const t2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [2.35, 1.22, 1.9], l: [0.12, 1.08, 0.2], fov: 35 }, h = tt - HT;
  const at: At = (u) => { const z = mix(1.12, 0.3, sm(0.35, HT, u)) + 0.42 * sm(HT, HT + 0.4, u); const p = u < HT - HIT ? narra({ ...P0(F.prosa, { m0: [0.1, 0.0, 0.85], h0: "aberta", m1: FILMA, h1: "punho", ny: -0.35 }), ...(u > 0.35 ? { f0: AMIGO.anda((1.12 - z) * 6).f0, f1: AMIGO.anda((1.12 - z) * 6).f1 } : {}) } as Pose, u) : AMIGO.mania.testa(u - HT + HIT); return { p, w: w(0.02, z, PIv, u < HT - 0.1 ? { w0: [[0.28, 0.85, -0.04 - 0.5 * sm(0.3, 0.7, u)], 1 - sm(0.62, 0.8, u)] } : {}) }; };
  return q(cam, c, 1.5 * sm(0.22, 0.85, tt), <><Teo c={c} cam={cam} at={at} bone={h > 0 ? 0.42 * Math.exp(-h * 1.5) : 0} /><Estalo p={[0.05, 1.42, 0.42]} t={h} s={0.5} cam={cam.p} /><Poeira p={[0.05, 1.42, 0.14]} t={h} s={0.13} c="#ffffff" dir={[0, -0.6, 0.3]} /></>, { treme: 0.012 * kick(h, 60, 9), murcha: h > 0 ? Math.exp(-h * 2) : 0, foco: [0.05, 1.2, 0.45], boke: 1.4, tremor: tremor(tt, [[HT, 0.24]]) }); };
/** visto de dentro do corredor: vesgo, e a mão não parou de filmar */
const t3 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-0.12, 0.98, -1.25], l: [0.02, 1.02, 0.8], fov: 36 };
  const at: At = (u) => { const p = AMIGO.mania.testa(u + HIT + 0.45); return { p: { ...p, m1: [0.2, -0.25, 0.7], h1: "punho", cv: 1.7, mw: 0.62, mo: 0.1, mr: 0.4 }, w: w(0.0, 0.74 + 0.05 * Math.sin(u * 5), PIv + 0.05 * Math.sin(u * 4)) }; };
  return q(cam, c, 1.55, <><Teo c={c} cam={cam} at={at} q={2048} /><Estrelas p={[0.0, 1.26, 0.72]} t={tt} s={0.21} cam={cam.p} n={5} r={0.42} /></>, { foco: [0, 1.1, 0.5], faixa: 1, boke: 2, luz: <><Sol alvo={[0, 1, 0.8]} r={2} dir={[-0.4, 0.8, -0.5]} amb={1.9} /></> }); };
/** revê o vídeo da própria testa e chora de rir */
const t4 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-1.45, 1.12, 2.35], l: [0.02, 1.0, 0.75], fov: 33 };
  const at: At = (u) => { const p = u < 0.75 ? AMIGO.mania.reve(u) : { ...AMIGO.ri(u - 0.75 + 0.55), m1: [0.12, -0.42 + 0.04 * Math.sin(u * 17), 0.6] as V3 }; return { p, w: w(0.05, 0.78, -0.75) }; };
  return q(cam, c, 1.55, <Teo c={c} cam={cam} at={at} q={1400} tela={4} />, { foco: [0, 1.1, 0.9], faixa: 1.2, boke: 1.8 }); };
/** abaixa demais, passa… e levanta cedo */
const t5 = (c: Ctx): Saida => { const { tt } = c, BO = 0.84, FE = 1.7, cam: Cam = { p: [0.75, 1.05, 4.2], l: [0.05, 0.86, 0.2], fov: 33 }, h = tt - BO;
  const at: At = (u) => { const z = mix(0.85, -1.62, sm(0.35, 1.5, u)), a = sm(0.05, 0.3, u) * (1 - 0.85 * sm(BO - 0.1, BO, u) + 0.6 * sm(BO + 0.02, BO + 0.12, u)); const an = AMIGO.anda((0.85 - z) * 7); return { p: { ...P0(F.determinado, { ag: 0.95 * a, cp: 0.5 * a, np: -0.3 * a, m1: FILMA, h1: "punho", m0: M.quadril, h0: "punho", hs: 0.3 * Math.exp(-Math.max(0, u - BO) * 5) * (u > BO ? 1 : 0) }), ...(z < 0.84 && z > -1.61 ? { f0: an.f0!, f1: an.f1!, k0: 0.8, k1: 0.8 } : {}) } as Pose, w: w(0.0, z, PIv) }; };
  return q(cam, c, 1.55 * (1 - bate(tt, 1.24, FE - 1.24)), <>{tt < FE ? <Teo c={c} cam={cam} at={at} /> : null}<Poeira p={[0.05, 1.42, 0.12]} t={h} s={0.2} c="#ffffff" dir={[0, -0.7, 0.3]} /><Poeira p={[0.2, 0.02, 0.2]} t={tt - FE} s={0.16} dir={[0, 0.05, 0.6]} /></>, { treme: 0.018 * kick(h, 60, 7), murcha: h > 0 ? 1 : 0.4, foco: [0, 0.9, 0.5], boke: 1.2, tremor: tremor(tt, [[BO, 0.26], [FE, 0.1]]) }); };

// ---------------- VOCÊ e DUDA ----------------
const Voce: React.FC<{ c: Ctx; cam: Cam; at: At; q?: number; seed?: number }> = ({ c, cam, at, q = 1024, seed = 1 }) => <Vivo d={VOCE.d} at={(x) => at(x - (c.t - c.tt))} {...T(c)} cam={cam.p} q={q} seed={seed} />;
const Duda: React.FC<{ c: Ctx; cam: Cam; at: At; q?: number; seed?: number; murcho?: number }> = ({ c, cam, at, q = 1024, seed = 8, murcho }) => { const f = (x: number) => at(x - (c.t - c.tt)); return <><Vivo d={FILA.d} at={f} {...T(c)} cam={cam.p} q={q} seed={seed} /><SucoNaMao d={FILA.d} s={f(c.t)} murcho={murcho} /></>; };
/** sozinho, de peito aberto, admirando a sombra. Aí ele vê a porta */
const v1 = (c: Ctx): Saida => { const { tt } = c, D = 1.75, kx = mix(-3.1, -0.05, Math.min(1, tt / D)), kz = mix(1.75, 1.05, Math.min(1, tt / D)), cam: Cam = { p: [kx + 1.75, 0.66, kz + 1.75], l: [kx + 0.12 + 0.22 * sm(D, D + 0.5, tt), 0.74, kz], fov: 33 };
  const at: At = (u) => { const k = Math.min(1, u / D), x = mix(-3.1, -0.05, k), z = mix(1.75, 1.05, k); if (u < D) return { p: { ...P0(F.sagaz), ...VOCE.anda(Math.hypot(x + 3.1, z - 1.75) * VOCE.passo, { so: 1 }) } as Pose, w: w(x, z, 1.35) }; const s = u - D; return { p: seq(s, [[0, [F.sagaz, { tu: 0.5 }]], [0.05, [F.espanto, { np: -0.3, tu: 0.2 }], 0.14], [0.42, [F.murcha, { np: -0.1, tu: 1.1, cp: 0.14, sh: -0.2 }], 0.3]]), w: w(-0.05, 1.05, mix(1.35, 2.5, ease("back", s / 0.24))) }; };
  return q(cam, c, 0, <Voce c={c} cam={cam} at={at} />, { foco: [mix(-3, 0, tt / D), 0.7, 1.3], boke: 1.4 }); };
/** empurra com tudo. Quem anda é ele */
const v2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [2.2, 0.62, 1.2], l: [0.06, 0.62, 0.78], fov: 38 }, esc = (u: number) => 0.42 * sm(0.5, 2.0, u);
  const at: At = (u) => { const p = VOCE.mania.empurra(u), s = esc(u), fim = sm(1.95, 2.15, u); return { p: { ...p, ny: (p.ny ?? 0) - 0.62 * sm(0.3, 0.55, u), pit: p.pit + 0.62 * s, f0: [0.05, 0, p.f0[2] - 0.55 * s], f1: [0.05, 0, p.f1[2] - 0.55 * s], ...(fim > 0 ? { o0: 1.1, o1: 1.1, gx: 0.8, mo: 0.05, te: 0, line: 0 } : {}) }, w: w(0.06, 0.74, PIv - 0.12, { w0: [[-0.12, 0.72 - 0.25 * s, 0.0], 1], w1: [[0.32, 0.72 - 0.25 * s, 0.0], 1] }) }; };
  return q(cam, c, 0, <><Voce c={c} cam={cam} at={at} q={1400} />{[0.6, 0.95, 1.3, 1.65].map((a, i) => <Poeira key={i} p={[0.05, 0.02, 1.35 + 0.1 * i]} t={tt - a} s={0.07} dir={[0, 0.05, 0.5]} />)}</>, { foco: [0.1, 0.65, 0.75], faixa: 1.4, boke: 1.8 }); };
/** passos! Num piscar ele está encostado na parede, ali à toa */
const PAR: V3 = [1.32, 0, 0.3];
const v3 = (c: Ctx): Saida => { const { tt } = c, SA = 0.46, CH = 0.66, u0 = sm(SA, CH, tt), cam: Cam = { p: mix3([0.95, 0.82, 2.15], [1.5, 0.86, 2.6], u0), l: mix3([0.1, 0.78, 0.85], [1.2, 0.74, 0.3], u0), fov: 34 };
  const at: At = (u) => { if (u < SA) return { p: seq(u, [[0, [F.dor, { tu: 1, pit: 0.2, cp: 0.1 }]], [0.08, [F.susto, { ny: 0.22, gx: 0.95, pit: 0, tu: 0.1, nk: 0.06, ...dois([0.2, -0.5, 0.5], "aberta") }], 0.08]]), w: w(0.06, 0.95, 0.9) }; const k = ease("io", (u - SA) / (CH - SA)), p = u < CH ? ({ ...P0(F.panico), ...corre(u * 40, 0.9), ny: -0.45 } as Pose) : VOCE.mania.atoa(u - CH); return { p: u < CH ? p : soma(p, { sq: -0.1 * ring(u - CH, 26, 8) }), w: w(mix(0.06, PAR[0], k), mix(0.95, PAR[2], k), u < CH ? 1.4 : mix(1.4, 0.12, ease("back", (u - CH) / 0.16))) }; };
  return q(cam, c, 0, <><Voce c={c} cam={cam} at={at} q={1600} /><Poeira p={[0.5, 0.02, 0.7]} t={tt - SA} s={0.14} /></>, { foco: [mix(0.1, 1.3, u0), 0.75, 0.6], boke: 1.6, borra: { dir: [0.02 * Math.sin(Math.PI * u0), 0] } }); };
/** os pés dela: só nas juntas, e a sétima ela segura */
const zD = (u: number) => { const n = u / 0.29, k = Math.floor(n), f = n - k; return 3.375 - JUNTA * (k + sm(0.12, 0.8, f)); };
const d1 = (c: Ctx): Saida => { const { tt } = c, z = zD(Math.min(tt, 1.74)), sob = sm(1.25, 1.85, tt), cam: Cam = { p: [0.62, mix(0.2, 0.92, sob), z - 1.05], l: [0.02, mix(0.1, 0.88, sob), z + 0.05], fov: 34 };
  const at: At = (u) => { const uu = Math.min(u, 1.74), Z = zD(uu), p = FILA.anda((3.375 - Z) / JUNTA * Math.PI) as Pose; const P = { ...P0(F.neutro), ...p } as Pose; return { p: u < 1.74 ? P : seq(u - 1.74, [[0, [P]], [0.05, [F.tedio, { bags: 0, b1: 0.25, np: 0.05, ny: 0.25, m1: SUCO, h1: "punho", mr: 1, mo: 0.06, mw: 0.2 }], 0.2]]), w: w(0.0, Z, PIv) }; };
  return q(cam, c, 0, <Duda c={c} cam={cam} at={at} q={1600} />, { foco: [0, mix(0.1, 0.9, sob), z - 0.1], faixa: 0.8, boke: 2 }); };
/** ela passa sem olhar. Quase */
const AB = 1.42;
const d2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.85, 1.0, 3.6], l: [0.62, 0.78, 0.2], fov: 31 };
  const at: At = (u) => { const gira = ease("io", (u - 0.42) / 0.34), z = mix(1.125, 0.3, sm(0.05, 0.62, u)) + 0.05 * pulso(u, AB - 0.12, 0.08) - 1.2 * sm(AB, AB + 0.75, u), an = FILA.anda(u * 9) as Pose; const p = seq(u, [[0, [F.tedio, { bags: 0, b0: 0.1, b1: 0.2, sh: 0.45, ny: 0, m1: SUCO, h1: "punho", mr: 1, mo: 0.06, mw: 0.2, m0: [0.02, -0.88, 0.16] }]], [0.84, [F.esperanca, { ny: 0.24, gx: 1, mo: 0.06, mw: 0.2, mr: 1, sh: 0.45 }], 0.1], [1.22, [F.tedio, { bags: 0, sh: 0.5, ny: -0.12, gx: -0.6, gy: 0.3, mr: 1, mo: 0.06, mw: 0.2 }], 0.08], [AB, [{ pit: -0.2, cp: 0.1, hx: 0 }], 0.12], [AB + 0.5, [{ pit: -0.05 }], 0.2]]);
    return { p: u < 0.62 || u > AB ? ({ ...p, f0: an.f0, f1: an.f1, p0: an.p0, p1: an.p1, t0: 0, t1: 0 } as Pose) : p, w: w(0.0, z, PIv * (1 - gira)) }; };
  const he: At = (u) => ({ p: VOCE.mania.atoa(u + 0.9), w: w(PAR[0], PAR[2], 0.12) });
  return q(cam, c, 1.5 * ease("sm", (tt - AB) / 0.6), <><Voce c={c} cam={cam} at={he} /><Duda c={c} cam={cam} at={at} murcho={Math.max(0, Math.sin(tt * 5)) * 0.5} /></>, { foco: [0.6, 0.8, 0.45], faixa: 2, boke: 1.4 }); };
/** a porta está fechando, e ele está longe */
const v4 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [-0.55, 0.78, 2.0], l: [mix(0.95, 0.72, sm(0.3, 1.2, tt)), 0.7, 0.25], fov: 36 };
  const at: At = (u) => { const k = sm(0.3, 1.2, u), x = mix(PAR[0], 0.62, k), z = mix(PAR[2], 0.66, sm(0.3, 0.7, u)); const p = u < 0.3 ? seq(u, [[0, [VOCE.mania.atoa(0.3)]], [0.05, [F.espanto, { ny: -0.7, gx: -0.9, tu: 0.3 }], 0.1]]) : ({ ...P0(F.panico, { sweat: 0.6 }), ...VOCE.anda((PAR[0] - x) * 18), ny: 0.4, gx: -0.6, mw: 0.62, m0: [0.3, 0.05, 0.8], m1: [0.3, 0.05, 0.8], h0: "aberta", h1: "aberta", pit: 0.24, tu: 0.4 } as Pose); return { p, w: w(x, z, mix(0.12, -1.35, sm(0.26, 0.42, u))) }; };
  return q(cam, c, mix(1.5, 0.62, bate(tt, 0.0, 1.35)), <Voce c={c} cam={cam} at={at} q={1400} />, { foco: [0.8, 0.7, 0.5], boke: 1.4 }); };
/** uma manga vermelha segura a porta. Ela não olha */
const ABS = 0.78;
const SEG: At = (u) => ({ p: seq(u, [[0, [F.tedio, { bags: 0, b1: 0.3, b0: 0.1, sh: 0.5, ny: -0.2, gx: -0.5, gy: 0.3, h0: "aberta", h1: "punho", m1: SUCO, mr: 1, mo: 0.06, mw: 0.2 }]]]), w: w(0.68, -1.34, -1.0, { w0: [[0.32, 0.8, -0.9], 1] }) });
const d3 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.3, 0.86, 0.42 - 0.08 * tt], l: [0.46, 0.84, -0.95], fov: 36 }, h = tt - 0.3;
  return q(cam, c, tt < 0.3 ? mix(1.1, ABS - 0.03, bate(tt, 0, 0.3)) : ABS - 0.03 * ring(h, 30, 9), <Duda c={c} cam={cam} at={(u) => { const s = SEG(u), k = sm(0.05, 0.28, u); return { ...s, w: { ...s.w, w0: [mix3([0.5, 0.6, -1.1], [0.32, 0.8, -0.9], k), 1] } }; }} q={2048} murcho={0.4 + 0.4 * Math.sin(tt * 6)} />, { foco: [0.42, 0.85, -1.05], faixa: 0.8, boke: 2, tremor: tremor(tt, [[0.3, 0.05]]) }); };
/** ele entende. Pela primeira vez no dia, a ponta do topete sobe */
const v5 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.3, 0.9, 2.35 - 0.14 * tt], l: [0.62, 0.97, 0.6], fov: 34 };
  return q(cam, c, ABS, <Voce c={c} cam={cam} at={(u) => ({ p: seq(u, [[0, [F.panico, { sweat: 0.5, ny: -0.45, m0: [0.3, 0.05, 0.7], m1: [0.3, 0.05, 0.7], h0: "aberta", h1: "aberta", tu: 0.9 }]], [0.25, [F.espanto, { m0: [0.1, -0.7, 0.3], m1: [0.1, -0.7, 0.3] }], 0.14], [0.85, [F.fofo, { ny: -0.3, nr: 0.08, tears: 0, tu: -0.05, mc: 0.7 }], 0.35]]), w: w(0.66, 0.62, -0.1) })} q={2048} />, { foco: [0.66, 0.85, 0.85], faixa: 0.8, boke: 2.2 }); };
/** entra de lado, sem desgrudar o olho dela; a porta fecha */
const v6 = (c: Ctx): Saida => { const { tt } = c, EN = 0.8, FE = 1.22, cam: Cam = { p: [0.95, 0.92, 3.1], l: [0.28, 0.8, 0], fov: 30 };
  const at: At = (u) => { const k = sm(0.05, EN, u), an = VOCE.anda(u * 16); return { p: { ...P0(F.esperanca, { tu: 0 }), ...an, tu: 0.0, m0: [0.1, -0.8, 0.3], m1: [0.1, -0.8, 0.3] } as Pose, w: w(mix(0.62, 0.5, k), mix(0.62, -0.96, k), mix(-0.4, -PIv, sm(0, 0.35, u))) }; };
  return q(cam, c, tt < EN ? ABS : ABS * (1 - bate(tt, EN, FE - EN)), <>{tt < EN + 0.2 ? <Voce c={c} cam={cam} at={at} /> : null}{tt < EN ? <Duda c={c} cam={cam} at={(u) => { const s = SEG(u), k = sm(0.45, 0.75, u); return { p: s.p, w: { ...s.w, pos: [0.68, 0, -1.34 - 0.7 * k], w0: [mix3([0.32, 0.8, -0.9], [0.6, 0.6, -1.7], k), 1] } }; }} /> : null}{tt > FE - 0.03 ? <Ponta wig={0.5 * ring(tt - FE, 26, 5)} /> : null}<Poeira p={[0.2, 0.02, 0.2]} t={tt - FE} s={0.16} dir={[0, 0.05, 0.6]} /></>, { foco: [0.3, 0.8, 0.05], faixa: 2, boke: 1.3, tremor: tremor(tt, [[FE, 0.14]]) }); };
/** a ponta do topete do lado de fora */
const Ponta: React.FC<{ wig?: number; pl?: number }> = ({ wig = 0, pl = 0 }) => <group position={[0.63, 1.09, mix(0.16, -0.12, pl)]} rotation={[0, -0.5, 0]} scale={0.72 * (1 - 0.35 * pl)}><Raio p={[0, 0, 0]} r={[0, 0, -0.75 + wig]} s={1} c="#2b2764" b={0.3 + wig * 0.5} /></group>;
/** do lado de fora, a ponta mexe, mexe, e estica */
const v7 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [1.15, 0.94, 1.85 - 0.1 * tt], l: [0.54, 0.86, 0], fov: 28 }, wig = 0.22 * Math.sin(tt * 23) * sm(0.04, 0.12, tt) * (1 - sm(0.42, 0.5, tt)) - 0.25 * sm(0.5, 0.7, tt);
  return q(cam, c, 0, <Ponta wig={wig} pl={0.45 * sm(0.5, 0.7, tt)} />, { foco: [0.55, 0.88, 0.1], faixa: 1, boke: 2 }); };
/** o topete esticado, da cabeça até a fresta; a face do raio olha para a câmera */
const Preso: React.FC<{ a: V3; b: V3; cam: V3; treme?: number }> = ({ a, b, cam, treme = 0 }) => { const A = new THREE.Vector3(...a), y = new THREE.Vector3(...b).sub(A), L = y.length(); y.normalize(); const z = new THREE.Vector3(...cam).sub(A); z.addScaledVector(y, -z.dot(y)).normalize(); const x = new THREE.Vector3().crossVectors(y, z), Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); return <group position={A} quaternion={Q}><Raio p={[0, 0, 0]} s={[1.15 - 0.3 * Math.min(1, L), L / 0.36, 0.8]} c="#2b2764" b={treme} /></group>; };
const CARECA = { ...VOCE.d, semRaio: true }, FRESTA: V3 = [0.62, 1.13, -0.17];
/** do lado de dentro: ele vai embora contente, e o topete fica. Puxa, puxa, POC */
const v8 = (c: Ctx): Saida => { const { tt } = c, TR = 0.42, PU = 1.08, cam: Cam = { p: [-1.95, 1.0, mix(-1.75, -1.95, sm(PU, PU + 0.3, tt))], l: [0.42, 0.8, mix(-0.9, -1.12, sm(PU, PU + 0.3, tt))], fov: 39 };
  const at: At = (u) => { const pux = sm(TR + 0.16, TR + 0.3, u) * (1 - sm(PU, PU + 0.04, u)), r = corre(u * 23, 0.6), an = VOCE.anda(u * 13), z = -0.6 - 0.32 * sm(0, TR, u) + 0.09 * ring(u - TR, 20, 9) - (0.1 + 0.07 * Math.sin(Math.max(0, u - TR - 0.2) * 12)) * pux - 0.3 * ease("out", (u - PU) / 0.26);
    const p = u < TR ? ({ ...P0(F.fofo, dois([0.1, -0.84, 0.2], "solta")), ...an, tu: 0 } as Pose) : seq(u, [[TR, [F.espanto, { ...dois([0.24, -0.5, 0.4], "aberta"), pit: -0.12, np: -0.2, gy: 0.7 }]], [TR + 0.2, [F.forcaUm, { ...dois([-0.1, -0.2, 0.7], "punho"), pit: 0.46, np: 0.14, gy: 0, blush: 1 }], 0.1], [PU, [F.susto, { sweat: 0, shk: 0, ...dois([0.5, 0.2, 0.6], "aberta"), pit: 0.3, np: 0 }], 0.05], [PU + 0.26, [F.espanto, { pit: 0.0, tu: 0, ...dois([0.24, -0.5, 0.4], "aberta") }], 0.12]]);
    return { p: { ...p, tu: u > PU ? 0.9 * ring(u - PU, 24, 5) : 0, ...(pux > 0.02 ? { f0: r.f0!.map((v, i) => v * pux + (i === 2 ? -0.25 * pux : 0)) as V3, f1: r.f1!.map((v, i) => v * pux + (i === 2 ? -0.25 * pux : 0)) as V3, x: 0.012 * pux * Math.sin(u * 63) } : {}) } as Pose, w: w(0.36, z, PIv + 0.38) }; };
  const s = at(tt), topo = naCabeca(CARECA, solve(CARECA, s.p, s.w), [0.02, 0.43, -0.1]);
  return q(cam, c, 0, <><Vivo d={tt < PU ? CARECA : VOCE.d} at={(x) => at(x - (c.t - c.tt))} {...T(c)} cam={cam.p} q={1400} seed={1} />{tt < PU ? <Preso a={topo} b={FRESTA} cam={cam.p} treme={0.12 * Math.sin(tt * 40) * sm(TR, TR + 0.2, tt)} /> : null}<Macaneta p={[0.47 + 0.01 * Math.sin(tt * 60) * kick(tt - PU, 8, 4), MAC[1], -0.2]} r={[0, PIv, 0]} /><Estalo p={[0.6, 1.14, -0.26]} t={tt - PU} s={0.3} cam={cam.p} dur={0.16} />
    <Duda c={c} cam={cam} at={(u) => ({ p: seq(u, [[0, [F.tedio, { bags: 0, sh: 0.45, m1: SUCO, h1: "punho", mr: 1, mo: 0.06, mw: 0.2, ny: 0.1, gx: 0.1 }]], [PU + 0.04, [F.espanto, { np: -0.06 }], 0.08]]), w: w(0.62, -2.2 - 0.16 * sm(PU + 0.05, PU + 0.3, u), -0.35) })} q={1024} murcho={0.4 + 0.4 * Math.sin(tt * 6)} /></>, { foco: [0.36, 0.9, -0.9], faixa: 1.6, boke: 1.4, treme: 0.006 * kick(tt - PU, 50, 9), luz: <Sol alvo={[0.2, 0.7, -1.0]} r={2.2} dir={[-0.6, 0.8, -0.5]} amb={1.35} />, tremor: tremor(tt, [[PU, 0.05]]) }); };

// ---------------- OS QUATRO ----------------
/** do lado de dentro. TLIM. Os quatro param, ninguém foi; a Duda ri pelo nariz, e ele ri porque ela riu */
const f1 = (c: Ctx): Saida => { const { tt } = c, BA = 0.42, cam: Cam = { p: [0.0, 1.05, -4.88 + 0.1 * tt], l: [0, 0.785, -1.2], fov: 34 }, OLHA = 0.72, ch = Math.max(0, tt - BA), bola: V3 = tt < BA ? [0.47, Math.max(0.06, MAC[1] - 4.6 * (tt - 0.03) * Math.max(0, tt - 0.03)), -0.2 - 0.12 * tt] : [0.47 - 0.05 * ease("out", ch / 0.9), 0.06 + 0.17 * Math.abs(Math.sin(Math.min(ch, 0.5) * 2 * Math.PI / 0.5 * 0.5)) * Math.max(0, 1 - ch / 0.5), -0.25 - 1.42 * ease("out", ch / 0.95)], pulo = (u: number, a = 0) => 0.07 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - BA - a) / 0.2)));
  const lia: At = (u) => ({ p: soma(seq(u, [[0, [F.sorriso, dois([-0.2, -0.36, 0.46], "punho")]], [BA, [F.susto, { sweat: 0, shk: 0 }], 0.06], [OLHA, [{ np: 0.24, gy: -0.7, ny: -0.35 }], 0.1], [1.15, [IRMA.mente(0.4)], 0.14], [2.5, [IRMA.orgulho(0.4)], 0.2]]), { y: pulo(u), np: 0.26 * pulso(u, 3.1, 0.2) }), w: w(-0.3, -1.92, PIv) });
  const teo: At = (u) => ({ p: soma(seq(u, [[0, [F.prosa, { m1: [0.05, -0.2, 0.66], h1: "punho" }]], [BA, [F.espanto, { ny: 0.5, m1: [0.05, -0.2, 0.66], h1: "punho" }], 0.08], [OLHA + 0.05, [{ np: 0.3, gy: -0.8, ny: 0.25 }], 0.12], [1.35, [F.sagaz, { gy: 0, ny: 0.35, gx: 0.6, np: 0.14, m1: [0.0, -0.16, 0.66], h1: "punho" }], 0.2], [2.4, [F.gargalha, { ny: 0.2, np: -0.1, m0: M.barriga, h0: "aberta", m1: [0.0, -0.16, 0.66], h1: "punho" }], 0.16]]), { y: pulo(u, 0.03), sh: u > 2.4 ? 0.2 * Math.sin(u * 17) : 0 }), w: w(0.76, -1.2, PIv + 0.12) });
  const duda: At = (u) => ({ p: soma(u < 1.55 ? seq(u, [[0, [F.tedio, { bags: 0, sh: 0.45, m1: SUCO, h1: "punho", mr: 1, mo: 0.06, mw: 0.2, ny: 0.25, gx: 0.4 }]], [BA, [F.espanto, { ny: 0, gx: 0 }], 0.06], [OLHA + 0.02, [{ np: 0.22, gy: -0.7, ny: -0.35 }], 0.1], [1.15, [F.tedio, { bags: 0, np: 0, gy: 0, ny: -0.4, gx: -0.8, mr: 1, mo: 0.06, mw: 0.2 }], 0.12]]) : { ...FILA.ri(u - 1.55), ny: -0.12 }, { y: pulo(u, 0.02) }), w: w(-0.86, -1.36, PIv - 0.2) });
  const voce: At = (u) => ({ p: soma(seq(u, [[0, [F.fofo, { tu: 0.1, ...dois([0.1, -0.84, 0.2], "solta") }]], [BA, [F.susto, { sweat: 0, shk: 0, tu: -0.1, ...dois([0.3, -0.5, 0.4], "aberta") }], 0.06], [OLHA, [{ np: 0.26, gy: -0.8, ny: 0.2 }], 0.1], [1.15, [F.vergonha, { np: 0, gy: 0, tu: 0.6, ny: 0.1, gx: 0.5, ...dois([0.1, -0.84, 0.2], "solta") }], 0.14], [1.95, [F.esperanca, { tu: 0.3, ny: 0.5, gx: 0.8 }], 0.14], [2.55, [F.alegre, { tu: -0.05, ny: 0.4, m0: M.barriga, h0: "aberta" }], 0.2]]), { y: pulo(u, 0.05), sh: u > 2.55 ? 0.25 * Math.abs(Math.sin(u * 13)) : 0 }), w: w(0.14, -1.45, PIv) });
  return q(cam, c, 0, <><group position={bola} rotation={tt < BA ? [6 * tt, PIv, 0] : [Math.PI / 2 - 9 * ease("out", ch / 0.95), 0.3, 0]} scale={1.3}><Macaneta p={[0, 0, -0.04]} /></group><Teo c={c} cam={cam} at={teo} q={1024} /><Voce c={c} cam={cam} at={voce} q={1200} /><Duda c={c} cam={cam} at={duda} q={1024} /><Lia c={c} cam={cam} at={lia} q={1200} pedras={3} /></>, { foco: [0, 0.8, -1.6], faixa: 2.2, boke: 1.4, luz: <Sol alvo={[0, 0.7, -1.4]} r={2.2} dir={[-0.4, 0.8, -0.6]} amb={1.35} />, tremor: tremor(tt, [[BA, 0.06]]) }); };

const LISTA: [string, number, (c: Ctx) => Saida][] = [["l1", 1.95, l1], ["l2", 1.85, l2], ["l3", 1.3, l3], ["l4", 1.55, l4], ["l5", 3.35, l5], ["t1", 1.9, t1], ["t2", 1.45, t2], ["t3", 1.15, t3], ["t4", 1.7, t4], ["t5", 1.95, t5], ["v1", 2.5, v1], ["v2", 2.0, v2], ["v3", 1.7, v3], ["d1", 2.35, d1], ["d2", 2.25, d2], ["v4", 1.2, v4], ["d3", 1.5, d3], ["v5", 1.75, v5], ["v6", 1.6, v6], ["v7", 0.75, v7], ["v8", 1.5, v8], ["f1", 4.0, f1]];
let ac = 0; export const PLANOSP: Plano[] = LISTA.map(([id, d, f]) => { const p = { id: `p-${id}`, t0: Number(ac.toFixed(3)), f }; ac += d; return p; });
export const FIMP = Number(ac.toFixed(3));
export const Porta: React.FC<{ leve?: boolean; lista?: number[] }> = (p) => <Filme planos={PLANOSP} fim={FIMP} {...p} />;
void B; void ease;
