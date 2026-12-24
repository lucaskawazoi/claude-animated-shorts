// A BICICLETA DOS DOIS: o avô no selim, você na garupa, abraçado nele. `p`, `ry` = onde a bicicleta está e para onde vai; `s` = metros andados (o pedal).
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, Pose, PoseP, World, seq, soma } from "../v4/atuar";
import type { V3 } from "../v4/num";
import { Bici } from "../v4/lugar-rua";
import { HEROI } from "../elenco/gente";
import { VELHO } from "../tp7/velho-corpo";
import { Lanterna10 } from "./lago10";
const E = 1.45;
export type Onde10 = { p: V3; ry: number; s: number; /** inclina na curva */ rola?: number };
/** ponto da bicicleta (x para o lado, y para cima, z para a frente) no mundo */
export const naBici = (o: Onde10, x: number, y: number, z: number): V3 => { const cr = Math.cos(o.rola ?? 0), sr = Math.sin(o.rola ?? 0), X = (x * cr - y * sr) * E, Y = (x * sr + y * cr) * E, Z = z * E; return [o.p[0] + X * Math.cos(o.ry) + Z * Math.sin(o.ry), o.p[1] + Y, o.p[2] - X * Math.sin(o.ry) + Z * Math.cos(o.ry)]; };
type Corpo = { p: Pose; w: World };
export const poseVo = (o: Onde10, pose: Pose, w: Partial<World> = {}): Corpo => { const a = o.s * 3.2, pe = (k: number): V3 => naBici(o, (k ? 1 : -1) * 0.1, 0.24 + 0.1 * Math.sin(a + k * Math.PI), 0.02 + 0.1 * Math.cos(a + k * Math.PI)); return { p: { ...pose, cp: pose.cp + 0.2 }, w: { pos: naBici(o, 0, 0.5 - ((VELHO.foot + VELHO.leg * 0.98) * VELHO.k) / E + 0.02, -0.14), ry: o.ry, k: VELHO.k, w0: [naBici(o, -0.18, 0.72, 0.26), 1], w1: [naBici(o, 0.18, 0.72, 0.26), 1], wf0: [pe(0), 1], wf1: [pe(1), 1], ...w } }; };
export const poseEu = (o: Onde10, pose: Pose, w: Partial<World> = {}): Corpo => { const b = 0.02 * Math.sin(o.s * 3.2); return { p: { ...pose, f0: [0.02, 0.35, 0.5], f1: [0.02, 0.35, 0.5] }, w: { pos: naBici(o, 0, 0.5 - ((HEROI.foot + HEROI.leg * 0.98) * HEROI.k) / E, -0.52), ry: o.ry, k: HEROI.k, w0: [naBici(o, -0.17, 0.66 + b, -0.12), 1], w1: [naBici(o, 0.17, 0.66 + b, -0.12), 1], wf0: [naBici(o, -0.17, 0.2, -0.34), 1], wf1: [naBici(o, 0.17, 0.2, -0.34), 1], ...w } }; };
export const CORRE: PoseP = { o0: 0.9, o1: 0.9, mc: 0.7 };
export const Par10: React.FC<{ c: Ctx; cam: Cam; em: (u: number) => Onde10; vo?: (u: number) => Pose; eu?: ((u: number) => Pose) | null; wVo?: (u: number) => Partial<World>; wEu?: (u: number) => Partial<World>; q?: [number, number]; dizVo?: [number, number]; dizEu?: [number, number]; lanterna?: number }> = ({ c, cam, em, vo = () => seq(0, [[0, [F.sorriso, CORRE]]]), eu = () => seq(0, [[0, [F.neutro, { ny: 0.3 }]]]), wVo, wEu, q = [900, 900], dizVo, dizEu, lanterna }) => { const T = c.t - c.tt, o = em(c.tt), a = naBici(o, 0, 0.6, 0.5); return (<>
  <Bici p={o.p} r={[0, o.ry - Math.PI / 2, 0]} s={E} c="#38a05a" giro={-o.s * 3.2} />{lanterna !== undefined ? <group position={a} rotation={[0, o.ry + Math.PI, 0]}><Lanterna10 p={[0, 0, 0]} aceso={lanterna} /></group> : null}
  <Vivo d={VELHO} at={(t) => { const u = t - T; return poseVo(em(u), vo(u), wVo?.(u)); }} t={c.t} t0={T} cam={cam.p} q={q[0]} seed={3} diz={dizVo} />{eu ? <Vivo d={HEROI} at={(t) => { const u = t - T; return poseEu(em(u), eu(u), wEu?.(u)); }} t={c.t} t0={T} cam={cam.p} q={q[1]} seed={1} diz={dizEu} /> : null}</>); };
export { soma };
