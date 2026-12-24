// CENA 1 · segunda · cantina · nenhuma cadeira. O voo da colher até as costas dele; todo mundo olha para o teto; a mão dele quase acha a portinha.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx, Saida } from "../v4/palco";
import { Def, F, M, Pose, PoseP, seq, soma } from "../v4/atuar";
import { Estalo, tremor } from "../v4/efeitos";
import { PI, V3, cl, kf, kick, mix, rnd, sm } from "../v4/num";
import { P0, W, both, olha } from "../v4/util-l2";
import { Colher, Torrada } from "../v4/coisas-l2";
import { Bandeja, LuzCantina, TAMPO_C } from "../tp2b/lugar-cantina";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { GilE, NoraE } from "../elenco/objetos-adultos";
import { CARTEIRO, CORREDORA, MAE_BEBE, PADEIRO, PREFEITO } from "../cidade/moradores";
import type { Plano14 } from "./Ep";
import { Adulto, Gente, L, LuzCara, NaNuca, NasCostas, S, naCara, pl } from "./util14";
import { Salao, come, lugar, teto } from "./salao";
import { T, fala } from "./tempo";

/** onde ele come em pé: no meio da sala, de cara para a parede da porta (+z) */
export const EU: V3 = [0.12, 0, 0.95];
const POR = { ...DUDA };
/** ele come em pé, contente: a torrada vai e volta, o joelho dança */
export const comeEmPe = (u: number, x: PoseP = {}): S => { const v = (u * 0.62) % 1, b = v < 0.45, m = Math.abs(Math.sin(u * 13)); return { p: soma(seq(u, [[0, [F.sorriso, { ...x }]]]), { hx: 0.02 * Math.sin(u * 3.1), nr: 0.06 * Math.sin(u * 3.1 + 0.5), ag: 0.05 * Math.abs(Math.sin(u * 3.1)), mo: b && v > 0.2 ? 0.45 : 0.06 * m, m1: [b ? 0 : 0.02, b ? 0.16 : 0, 0] }), w: W(EU[0], EU[2], 0) }; };
const MAOS: PoseP = { m1: [-0.3, 0.12, 0.66], h1: "pinca", m0: [-0.24, -0.1, 0.6], h0: "solta", tu: 0.35 };
const PAO = (m = 1) => <group position={[0, 0.19, 0.06]} rotation={[0.2, 0.3, 0.2]}><Torrada s={2.3} mord={m} /></group>;
export const Eu: React.FC<{ c: Ctx; cam: V3; f?: (u: number) => S; n?: number; treme?: number; q?: number; diz?: [number, number]; sem?: number[]; pao?: boolean; porta?: number; giro?: number; luz?: number }> = ({ c, cam, f = (u) => comeEmPe(u, MAOS), n = 20, treme = 0.25, q = 1400, diz, sem, pao = true, porta = 0.1, giro = 0, luz = 0.7 }) => <><Gente c={c} cam={cam} d={HEROI} f={f} seed={1} q={q} diz={diz} mao1={pao ? PAO() : undefined} /><NasCostas c={c} f={f} n={n} treme={treme} sem={sem} /><NaNuca c={c} f={f} abre={porta} giro={giro} luz={luz} /></>;

/** quem está em pé no meio da sala, atrás dele: o Teo, a Duda, a Lia, o professor, a dona Nora e dois da turma */
type Pe = { d: Def; x: number; z: number; ry: number; k: number };
const PES: Pe[] = [{ d: TEO, x: -1.35, z: 0.2, ry: 0.35, k: 2 }, { d: DUDA, x: 1.1, z: -0.2, ry: -0.3, k: 1 }, { d: LIA, x: 0.62, z: -1.15, ry: -0.1, k: 3 }, { d: { ...TURMA[1], top: "#ff9a3c", topD: "#c4620c" }, x: -0.3, z: -1.9, ry: 0.1, k: 5 }, { d: { ...TURMA[6], top: "#5fb0ea", topD: "#2f78b8" }, x: 0.85, z: -2.35, ry: -0.2, k: 7 }];
const ADU = [{ C: GilE, x: 1.75, z: -1.0, ry: -0.45, k: 0 }, { C: NoraE, x: -1.55, z: -1.35, ry: 0.4, k: 1 }] as const;
export const EmPe: React.FC<{ c: Ctx; cam: V3; at: (k: number, u: number, x: number, z: number, ry: number) => PoseP | PoseP[]; diz?: [number, number]; fora?: Def[]; q?: number; y?: (k: number, u: number) => number }> = ({ c, cam, at, diz, fora = [], q = 700, y }) => (<>
  {PES.map((p, i) => fora.some((d) => d.id === p.d.id) ? null : <Gente key={i} c={c} cam={cam} d={p.d} q={q} lod={i > 2 ? 1 : 0} seed={20 + i} diz={diz} f={(u) => { const v = at(p.k, u, p.x, p.z, p.ry); return { p: soma(seq(u, [[0, Array.isArray(v) ? v : [v]]]), { y: y?.(p.k, u) ?? 0 }), w: W(p.x, p.z, p.ry) }; }} />)}
  {ADU.map((p, i) => <Adulto key={i} de={p.C as any} c={c} cam={cam} q={q} seed={30 + i} f={(u) => { const v = at(p.k + 8, u, p.x, p.z, p.ry); return { p: seq(u, [[0, Array.isArray(v) ? v : [v]]]), w: W(p.x, p.z, p.ry) }; }} />)}</>);
const luz = (alvo: V3, r = 4.5) => <LuzCantina alvo={alvo} r={r} facho={0} />;
const cheio = { ao: 0.16 };

// ---------------- VOO 1 ----------------
const PT: V3[] = [[-2.55, 0.7, -1.18], [-2.47, 0.95, -1.2], [-2.12, 1.4, -1.12], [-1.5, 1.6, -0.82], [-0.8, 1.38, -0.55], [-0.2, 0.95, -0.05], [0.08, 0.7, 0.42], [0.12, 0.62, 0.77]];
const CV = new THREE.CatmullRomCurve3(PT.map((q) => new THREE.Vector3(...q)), false, "centripetal");
export const TEC = T("1.1") - 0.4, SAI = 0.62;
const anda = (t: number) => cl(kf(t, [[SAI, 0], [SAI + 0.35, 0.09, "in"], [TEC, 1, "in"]]));
const pt = (u: number): V3 => { const q = CV.getPointAt(cl(u)); return [q.x, q.y, q.z]; };
const Voadora: React.FC<{ t: number }> = ({ t }) => { const u = anda(t), p = CV.getPointAt(u), d = CV.getTangentAt(cl(u, 0.02, 1)), solta = sm(SAI - 0.12, SAI + 0.3, t), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d), q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.9, 0)); q0.slerp(q, solta); const tr = 0.09 * sm(0.05, 0.5, t) * (1 - solta) * Math.sin(t * 70); return <group position={[p.x, p.y + 0.012 * Math.abs(tr) * 8, p.z]} quaternion={q0}><group rotation={[u * 5 * PI, tr + (PI / 2) * solta * (1 - sm(0.93, 1, u)), tr * 0.8]}><Colher s={mix(1.15, 1.7, solta)} /></group></group>; };
const distraidos = (i: number, u: number, t: number) => come(i, t);
// 1.0a · macro na bandeja: a gelatina treme, a colher levanta o cabo e parte
const v1 = (c: Ctx): Saida => { const k = sm(0, 0.55, c.tt), cam: Cam = { p: [-2.28, 0.86 - 0.02 * k, -0.86], l: [-2.56, 0.7 + 0.07 * sm(0.5, 0.7, c.tt), -1.2], fov: 30 }; return { cam, luz: luz([-2.5, 0.7, -1.2], 1.4), foco: [-2.55, 0.7, -1.18], faixa: 0.12, boke: 2.4, ...cheio, ao: 0.05, tremor: [0, 0.004 * k * Math.sin(c.tt * 64), 0], nos: <><Salao c={c} cam={cam} gente={distraidos} treme={0.3 + 0.7 * k} fora={[8]} /><Voadora t={c.t} /></> }; };
// 1.0b · colado nela: por trás do Teo, entre a Duda e a dona Nora, até as costas dele
const camVoo = (t: number): Cam => { const u = anda(t), a = pt(u - 0.1), s = pt(u), k = sm(SAI, SAI + 0.4, t); return { p: [mix(-2.28, a[0], k), mix(0.84, a[1] + 0.075, k), mix(-0.86, a[2] - 0.05 * u, k)], l: [mix(s[0], 0.1, 0.4 * k), mix(s[1], 0.72, 0.4 * k), mix(s[2], 0.7, 0.4 * k)], fov: mix(30, 52, k), roll: 0.16 * Math.sin(u * PI) }; };
const v2 = (c: Ctx): Saida => { const cam = camVoo(c.t), s = pt(anda(c.t)); return { cam, luz: luz([mix(-2, 0.1, sm(0.9, 1.9, c.t)), 0.7, mix(-1.3, 0.4, sm(0.9, 1.9, c.t))], 2.4), foco: s, faixa: 0.5, boke: 1.6, ...cheio, borra: { zoom: 0.016 * sm(0.9, 1.6, c.t) }, nos: <><Salao c={c} cam={cam} gente={distraidos} treme={1} fora={[8]} /><EmPe c={c} cam={cam.p} at={(k, u) => [come(k, u + 3), { m0: [-0.1, -0.3, 0.6] }]} /><Eu c={c} cam={cam.p} n={19} treme={0.6} /><Voadora t={c.t} /></> }; };
// 1.1 · *tec*: a câmera recua e mostra as costas inteiras
const a1 = (c: Ctx): Saida => { const k = sm(0.05, 1.5, c.tt), k2 = sm(1.5, 3.0, c.tt), cam: Cam = { p: [mix(0.1, -0.22, k) + 0.1 * k2, mix(0.72, 0.98, k), mix(0.3, -0.88, k) - 0.16 * k2], l: [0.13, mix(0.63, 0.74, k), 0.9], fov: mix(48, 39, k) }; return { cam, luz: luz([0.1, 0.7, 0.8], 2.2), foco: [0.12, 0.7, 0.78], faixa: 0.9, boke: 1.4, ...cheio, tremor: tremor(c.tt, [[0, 0.03]]),
  nos: <><Salao c={c} cam={cam} gente={distraidos} treme={0.5} fora={[8]} /><Eu c={c} cam={cam.p} treme={0.3 + 1.6 * Math.exp(-c.tt * 4)} q={1024} /><Estalo p={[0.12, 0.62, 0.72]} t={c.tt} s={0.22} cam={cam.p} tras /></> }; };
// 1.2 · a sala inteira atrás dele olhando para o teto, cada um com um pretexto
const a2 = (c: Ctx): Saida => { const k = sm(0, 2.2, c.tt), cam: Cam = { p: [mix(-0.35, -0.1, k), 1.62, mix(4.35, 4.0, k)], l: [mix(0.25, 0.2, k), 0.95, -1.2], fov: 44 }; return { cam, luz: luz([0, 0.8, -0.2], 5.5), foco: 3.4, faixa: 4.5, boke: 1.1, ...cheio,
  nos: <><Salao c={c} cam={cam} gente={(i, u, t) => teto(i, t)} treme={0.2} /><EmPe c={c} cam={cam.p} at={(k, u) => teto(k, u + 5)} /><LuzCara de={[0, 2.4, 5]} a={[0.1, 0.8, 1]} k={0.5} /><Eu c={c} cam={cam.p} q={1200} /></> }; };
// 1.2b · três deles de perto: o Teo de bochecha cheia, a dona Nora e a colher já limpa
const a3 = (c: Ctx): Saida => { const cam: Cam = { p: [-0.42, 1.16, 1.5 - 0.06 * c.tt], l: [-1.32, 1.1, -0.95], fov: 41 }; return { cam, luz: luz([-1.2, 0.9, -0.8], 2.6), foco: [-0.95, 0.95, -0.3], faixa: 1.6, boke: 1.8, ...cheio,
  nos: <><Salao c={c} cam={cam} gente={(i, u, t) => teto(i, t)} treme={0.2} /><LuzCara de={[0.4, 2, 2]} a={[-1, 0.9, -0.4]} k={0.5} /><EmPe c={c} cam={cam.p} q={1300} at={(k, u) => k === 2 ? [{ ...teto(0, u + 2), np: -0.3, gx: mix(0.5, -0.4, sm(0.35, 0.55, u)), mw: 0.3, blush: 0.4, ...both([0.24, -0.62, -0.1], "solta") }] : k === 9 ? [{ ...F.sorriso, np: -0.35, gy: 0.9, m0: [-0.16, 0.0, 0.62], h0: "punho", m1: [-0.2 + 0.05 * Math.sin(u * 14), 0.08, 0.62], h1: "punho" }] : teto(k, u + 5)} /></> }; };
// 1.3 · «O que foi?»: vira de boca cheia, e as colheres viram junto
const vira = (u: number): S => { const g = kf(u, [[0, 0], [0.12, -0.12, "out"], [0.5, 2.55, "io"], [0.62, 2.7, "out"]]); return { p: soma(seq(u, [[0, [F.sorriso, MAOS, { hs: 0.02 }]], [0.42, [F.esperanca, { ...MAOS, m1: [0.1, -0.12, 0.6], np: -0.08, nr: 0.14, mo: 0.1 }], 0.18], [1.35, [F.sorriso, { ...MAOS, m1: [0.1, -0.12, 0.6], nr: -0.06, np: -0.1 }], 0.2]]), { ny: 0.35 * Math.exp(-(((u - 0.3) / 0.14) ** 2)) }), w: W(EU[0], EU[2], g) }; };
const a4 = (c: Ctx): Saida => { const cam: Cam = { p: [0.75, 1.1, -0.72 + 0.08 * c.tt], l: [0.12, 0.86, 1.0], fov: 38 }; return { cam, luz: <LuzCantina alvo={[0.1, 0.8, 0.9]} r={2.4} facho={0} dir={[0.4, 1, -0.8]} />, foco: [0.15, 0.95, 0.85], faixa: 0.7, boke: 1.8, ...cheio,
  nos: <><Salao c={c} cam={cam} gente={(i, u, t) => teto(i, t)} /><LuzCara de={[1.2, 2, -2]} a={[0.1, 0.9, 1]} k={0.55} /><Eu c={c} cam={cam.p} f={vira} treme={1.4 * Math.exp(-(((c.tt - 0.5) / 0.4) ** 2)) + 0.15} diz={fala("1.3", undefined, "foi")} q={1800} /></> }; };
// 1.4 · «Nada», trinta bocas num bloco só; duas atrasadas
const NADA = T("1.4") , vemPara = (x: number, z: number, ry: number, y = 0.95) => olha(x, z, ry, y, [EU[0], 1.0, EU[2]]);
const nada = (k: number, u: number, x: number, z: number, ry: number): PoseP => { const t0 = 0.04 + (k % 7 === 3 ? 0.42 : 0), fala0 = sm(t0, t0 + 0.08, u) * (1 - sm(t0 + 0.42, t0 + 0.55, u)), b = vemPara(x, z, ry); return { ...F.sorriso, ...b, mc: 1, mw: 0.78, te: 0.3, b0: 0.5, b1: 0.5, mo: fala0 * (0.35 + 0.35 * Math.abs(Math.sin((u - t0) * 13))), sweat: k % 3 === 0 ? 0.7 : 0, np: (b.np ?? 0) - 0.04 + 0.12 * Math.sin(cl((u - t0) / 0.4) * PI), ...(k % 2 ? both([-0.18, -0.35, 0.62], "solta") : { m0: [0.14, -0.9, 0.1], m1: [-0.2, -0.3, 0.62], h1: "aberta" }) } as PoseP; };
const a5 = (c: Ctx): Saida => { const cam: Cam = { p: [0.95 - 0.06 * c.tt, 1.34, 2.75], l: [-0.25, 0.82, -1.2], fov: 46 }; return { cam, luz: luz([0, 0.8, -0.4], 5), foco: 3.6, faixa: 4, boke: 1.3, ...cheio,
  nos: <><Salao c={c} cam={cam} q={512} gente={(i, u) => { const [x, z, ry] = lugar(i); return nada(i, u, x, z, ry); }} /><EmPe c={c} cam={cam.p} q={900} at={(k, u, x, z, ry) => nada(k, u, x, z, ry)} /><Eu c={c} cam={cam.p} f={(u) => ({ p: P0(F.esperanca, { ...MAOS, m1: [0.1, -0.12, 0.6] }), w: W(EU[0], EU[2], 2.75) })} treme={0.2} /></> }; };
// 1.5 · do teto: ele e a sala inteira olham para a lente; a pá do ventilador passa
const a6 = (c: Ctx): Saida => { const cam: Cam = { p: [0.55, 4.0 - 0.1 * c.tt, 0.55], l: [0.12, 0.6, 0.35], fov: 58, roll: 0.05 * c.tt }; return { cam, luz: luz([0, 0.5, 0.2], 5), foco: 3.1, faixa: 2.4, boke: 1.2, ao: 0.2,
  nos: <><Salao c={c} cam={cam} gente={(i, u, t) => ({ ...teto(i, t), np: -0.95 })} /><EmPe c={c} cam={cam.p} q={900} at={(k, u) => ({ ...teto(k, u + 5), np: -1.0 })} /><LuzCara de={[0.6, 5, 0.6]} a={[0.1, 0.8, 0.9]} k={0.7} /><Eu c={c} cam={cam.p} q={1400} f={(u) => ({ p: seq(u, [[0, [F.sorriso, MAOS, { np: -0.1 }]], [0.3, [F.espanto, { ...MAOS, m1: [0.12, -0.2, 0.55], np: -1.05, gy: 1, mo: 0.22, cp: -0.12 }], 0.3], [1.5, [F.desconfia, { np: -1.0, gy: 0.9, gx: 0.3, nr: 0.15 }], 0.25]]), w: W(EU[0], EU[2], 0.25) })} /></> }; };
// 1.6 · a Lia tira uma colher das costas dele, limpa na manga, e guarda para a sopa
const TIRA = 7, a7 = (c: Ctx): Saida => { const pega = 0.42, cam: Cam = { p: [0.95, 0.72, -0.72], l: [0.22, 0.62, 0.62], fov: 36 }, lia = (u: number): S => ({ p: seq(u, [[0, [F.tedio, { m0: [-0.05, 0.12, 0.95], h0: "pinca", m1: M.baixo, ny: -0.15, gx: -0.2 }]], [pega - 0.1, [F.sagaz, { m0: [0.0, 0.18, 1.0] }], 0.1], [pega + 0.04, [{ m0: [0.12, 0.2, 0.6], h0: "punho" }], 0.14], [0.8, [{ m0: [-0.34, -0.22, 0.6], m1: [-0.2, -0.3, 0.6], h1: "punho", np: 0.12 }], 0.14]]), w: W(0.42, -0.02, -0.28) }); return { cam, luz: luz([0.2, 0.6, 0.5], 1.8), foco: [0.35, 0.65, 0.2], faixa: 0.9, boke: 1.8, ...cheio,
  nos: <><Salao c={c} cam={cam} gente={(i, u, t) => teto(i, t)} fora={[]} /><Gente c={c} cam={cam.p} d={LIA} f={lia} seed={22} q={1300} mao0={c.tt > pega ? <group position={[0, 0.14, 0.03]} rotation={[0, 0, -PI / 2]}><Colher s={2.4} /></group> : undefined} /><Eu c={c} cam={cam.p} sem={c.tt > pega ? [TIRA] : []} treme={0.2 + 2 * Math.exp(-Math.abs(c.tt - pega) * 9)} f={(u) => ({ p: P0(F.espanto, { ...MAOS, np: -0.6, gy: 1, mo: 0.1 }), w: W(EU[0], EU[2], 0) })} /></> }; };
// 1.7 · pelo janelão, a rua inteira espiando; ele olha, e somem
const RUA: [Def, number, number][] = [[PREFEITO, 1.55, 0], [PADEIRO, 2.3, 1], [MAE_BEBE, 3.0, 2], [CARTEIRO, 3.7, 3], [CORREDORA, 4.4, 4]];
const a8 = (c: Ctx): Saida => { const some = T("1.7", "de") - T("1.7") + 0.35, cam: Cam = { p: [2.2 + 0.1 * c.tt, 1.42, -1.1], l: [2.95, 1.5, -4.7], fov: 46 }; return { cam, luz: luz([2.9, 1.2, -3.6], 4), foco: [3, 1.5, -4.7], faixa: 1.6, boke: 1.4, ...cheio,
  nos: <><Salao c={c} cam={cam} fora={[3, 4, 5, 7]} gente={(i, u, t) => teto(i, t)} />{RUA.map(([d, x, k]) => <Gente key={k} c={c} cam={cam.p} d={d} q={1000} seed={40 + k} f={(u) => { const e = 0.07 * k, sai = sm(some + e, some + e + 0.16, u); return { p: soma(seq(u, [[0, [k % 2 ? F.esperanca : F.espanto, { mo: 0.12, gx: -0.35, ny: -0.12 * (k - 2), np: 0.06, ...both([0.12, 0.34, 0.5], "aberta") }]], [some - 0.18 + e, [F.susto, { sweat: 0.5, gx: 0 }], 0.08]]), { nr: 0.05 * Math.sin(u * 2 + k), ag: 0.3 * sai }), w: W(x, -5.12 - 0.05 * (k % 2), -0.1 * (k - 2), undefined, 0.3 - 1.3 * sai + 0.05 * Math.sin(u * 1.7 + k * 2)) }; }} />)}</> }; };
// 1.8 · «Menos você»: ele, contente, com uma colher no cabelo que só nós vemos
const a9 = (c: Ctx): Saida => { const cam: Cam = { p: [0.42, 0.98, 2.2 - 0.05 * c.tt], l: [0.14, 0.93, 0.95], fov: 34 }; return { cam, luz: luz([0.1, 0.8, 0.9], 2), foco: [0.14, 0.95, 1.1], faixa: 0.5, boke: 2.4, ...cheio, nos: <><Salao c={c} cam={cam} gente={(i, u, t) => teto(i, t)} /><EmPe c={c} cam={cam.p} at={(k, u) => teto(k, u + 5)} /><LuzCara de={[0.6, 2, 3]} a={[0.1, 0.9, 1]} k={0.5} /><Eu c={c} cam={cam.p} q={2000} f={(u) => comeEmPe(u + 0.35, { ...MAOS, np: -0.02, ny: 0.12 })} /></> }; };
// 1.9 · «Você é um robô»: a nuca, a portinha bate, e tem luz lá dentro
const ROBO = T("1.9", "robo"), a10 = (c: Ctx): Saida => { const k = c.t - ROBO, ab = mix(0.1, 0.62, sm(-0.05, 0.14, k)) + 0.1 * kick(k, 24, 6), cam: Cam = { p: [mix(-0.32, -0.26, sm(0, 1.2, c.tt)), 1.12, mix(0.18, 0.24, sm(0, 1.2, c.tt))], l: [0.04, 0.98, 0.82], fov: 33 }; return { cam, luz: luz([0.1, 0.9, 0.8], 1.3), foco: [-0.02, 1.0, 0.66], faixa: 0.3, boke: 2.2, ao: 0.08, tremor: tremor(k, [[0, 0.012]]), nos: <><Salao c={c} cam={cam} gente={distraidos} /><Eu c={c} cam={cam.p} f={(u) => comeEmPe(u, { ...MAOS, np: 0.1, ny: 0.1 })} porta={ab} giro={c.t * 1.6} luz={mix(0.7, 1, sm(-0.05, 0.2, k))} treme={0.2} q={1600} /></> }; };
// 1.10 · a mão dele sobe para coçar bem ali
const coca = (u: number): S => ({ p: soma(seq(u, [[0, [F.sorriso, MAOS, { np: 0.05 }]], [0.3, [F.prosa, { ...MAOS, m0: [0.42, 0.5, -0.02], h0: "aberta", nr: 0.12 }], 0.4], [0.95, [{ m0: [0.12, 0.72, -0.2] }], 0.45]]), {}), w: W(EU[0], EU[2], 0) });
const a11 = (c: Ctx): Saida => { const cam: Cam = { p: [-0.62, 1.12, -0.12 + 0.05 * c.tt], l: [0.06, 0.95, 0.85], fov: 36 }; return { cam, luz: luz([0.1, 0.9, 0.8], 1.5), foco: [0.0, 1.0, 0.68], faixa: 0.4, boke: 2.2, ao: 0.08, nos: <><Salao c={c} cam={cam} gente={distraidos} /><Eu c={c} cam={cam.p} f={coca} porta={0.62} giro={c.t * 1.6} luz={1} q={1600} /></> }; };
// 1.11 · a sala inteira levanta do banco, de mão estendida, sem um pio
const medo = (k: number, u: number, x: number, z: number, ry: number): PoseP => { const e = 0.03 * (k % 5); return { ...(k % 3 ? F.panico : F.susto), ...vemPara(x, z, ry), mo: k % 3 ? 0.5 : 0.75, ...both([0.05 + 0.1 * rnd(k), 0.12 + 0.2 * rnd(k * 3), 0.82], "aberta"), cp: 0.12, sh: 0.7, sweat: 1, hs: 0.03 * Math.sin((u - e) * 30) * Math.exp(-u * 3) } as PoseP; };
const a12 = (c: Ctx): Saida => { const cam: Cam = { p: [0.35, 1.3, 1.6 - 0.28 * c.tt], l: [-0.1, 0.92, -1.4], fov: 50 }; return { cam, luz: luz([0, 0.8, -0.8], 5), foco: 2.6, faixa: 3, boke: 1.3, ...cheio, tremor: tremor(c.tt, [[0, 0.02]]), nos: <><Salao c={c} cam={cam} q={512} gente={(i, u) => { const [x, z, ry] = lugar(i); return { ...medo(i, u, x, z, ry), y: 0.2 * sm(0, 0.18, u) }; }} /><LuzCara de={[0, 2.4, 3]} a={[0, 0.9, -1]} k={0.4} /><EmPe c={c} cam={cam.p} q={1100} at={(k, u, x, z, ry) => medo(k, u, x, z, ry)} /></> }; };
// 1.12 · ele coça a orelha, e volta a comer; atrás, a sala inteira senta de novo
const a13 = (c: Ctx): Saida => { const ok = 0.62, cam: Cam = { p: [1.5 - 0.1 * c.tt, 1.2, 2.55], l: [-0.1, 0.86, -0.1], fov: 42 }; const eu = (u: number): S => ({ p: soma(seq(u, [[0, [F.prosa, { ...MAOS, m0: [0.12, 0.7, -0.1], h0: "aberta", nr: 0.12 }]], [ok - 0.2, [F.alegre, { m0: [0.3, 0.62, 0.12], nr: 0.2, mo: 0.2 }], 0.14], [1.2, [F.sorriso, MAOS, { nr: 0 }], 0.24]]), { m0: [0, 0.04 * Math.sin(u * 34) * sm(0.45, 0.55, u) * (1 - sm(1.05, 1.15, u)), 0] }), w: W(EU[0], EU[2], 0.2) }); return { cam, luz: luz([0, 0.8, 0], 4.5), foco: [0.12, 0.95, 1.0], faixa: 1.6, boke: 1.4, ...cheio,
  nos: <><Salao c={c} cam={cam} gente={(i, u) => { const [x, z, ry] = lugar(i), k = sm(ok, ok + 0.3, u); return k < 0.5 ? { ...medo(i, 9, x, z, ry), y: 0.2 } : { ...F.murcha, ...vemPara(x, z, ry), o0: 0.3, o1: 0.3, mo: 0.25, sh: -0.3, cp: 0.22, y: 0.2 * (1 - k), ...both([-0.1, -0.3, 0.66], "solta") }; }} /><LuzCara de={[1.4, 2.2, 4]} a={[0.1, 0.9, 1]} k={0.5} /><EmPe c={c} cam={cam.p} q={900} at={(k, u, x, z, ry) => u < ok + 0.05 * (k % 4) ? medo(k, 9, x, z, ry) : [{ ...F.murcha, ...vemPara(x, z, ry), o0: 0.2, o1: 0.2, mo: 0.3, sh: -0.4, cp: 0.24, ag: 0.16, ...both([-0.1, -0.35, 0.55], "aberta") }]} /><Eu c={c} cam={cam.p} f={eu} q={1500} /></> }; };

export const C01: Plano14[] = [
  pl("1.0a", 0, v1), pl("1.0b", SAI + 0.1, v2), pl("1.1", TEC, a1), pl("1.2", T("1.2") - 0.1, a2), pl("1.2b", T("1.2", "teto") - 0.35, a3), pl("1.3", T("1.3") - 0.3, a4), pl("1.4", NADA - 0.04, a5),
  pl("1.5", T("1.5") - 0.12, a6), pl("1.6", T("1.6") - 0.1, a7), pl("1.7", T("1.7") - 0.14, a8), pl("1.8", T("1.8") - 0.12, a9), pl("1.9", T("1.9") - 0.14, a10), pl("1.10", T("1.10") - 0.12, a11), pl("1.11", T("1.11") - 0.14, a12), pl("1.12", T("1.12") - 0.12, a13)];
void POR; void Bandeja; void TAMPO_C; void L; void naCara; type _P = Pose;
