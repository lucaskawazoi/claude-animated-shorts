// A BICICLETA DOS DOIS: o avô no selim, você na garupa, abraçado nele. `p`, `ry` = onde a bicicleta está e para onde vai; `s` = metros andados (o pedal).
import { largo, macio } from "./gente10";
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, Pose, PoseP, World, seq, soma } from "../v4/atuar";
import type { V3 } from "../v4/num";
import { BiciVo, corpoEu, corpoVo } from "./bicivo";
import { HEROI } from "../elenco/gente";
import { VELHO } from "../tp7/velho-corpo";
const E = 1.45;
export type Onde10 = { p: V3; ry: number; s: number; /** inclina na curva */ rola?: number };
/** ponto da bicicleta (x para o lado, y para cima, z para a frente) no mundo */
export const naBici = (o: Onde10, x: number, y: number, z: number): V3 => { const cr = Math.cos(o.rola ?? 0), sr = Math.sin(o.rola ?? 0), X = (x * cr - y * sr) * E, Y = (x * sr + y * cr) * E, Z = z * E; return [o.p[0] + X * Math.cos(o.ry) + Z * Math.sin(o.ry), o.p[1] + Y, o.p[2] - X * Math.sin(o.ry) + Z * Math.cos(o.ry)]; };
/** o mesmo, em metros da peça */
const em1 = (o: Onde10) => (x: number, y: number, z: number): V3 => naBici(o, x / E, y / E, z / E);
type Corpo = { p: Pose; w: World };
export const poseVo = (o: Onde10, pose: Pose, w: Partial<World> = {}): Corpo => ({ p: { ...pose, cp: pose.cp + 0.2 }, w: { ...corpoVo(em1(o), o.s, o.ry), ...w } });
export const poseEu = (o: Onde10, pose: Pose, w: Partial<World> = {}): Corpo => ({ p: { ...pose, f0: [0.02, 0.35, 0.5], f1: [0.02, 0.35, 0.5] }, w: { ...corpoEu(em1(o), o.s, o.ry), ...w } });
export const CORRE: PoseP = { o0: 0.9, o1: 0.9, mc: 0.7 };
export const Par10: React.FC<{ c: Ctx; cam: Cam; em: (u: number) => Onde10; vo?: (u: number) => Pose; eu?: ((u: number) => Pose) | null; wVo?: (u: number) => Partial<World>; wEu?: (u: number) => Partial<World>; q?: [number, number]; dizVo?: [number, number]; dizEu?: [number, number]; lanterna?: number }> = ({ c, cam, em, vo = () => seq(0, [[0, [F.sorriso, CORRE]]]), eu = () => seq(0, [[0, [F.neutro, { ny: 0.3 }]]]), wVo, wEu, q = [900, 900], dizVo, dizEu, lanterna }) => { const T = c.t - c.tt, o = em(c.tt), mVo = macio(vo), mEu = eu && macio(eu); return (<>
  <BiciVo p={o.p} ry={o.ry} s={o.s} rola={o.rola} acesa={lanterna} />
  <Vivo d={VELHO} at={(t) => { const u = t - T; return largo(poseVo(em(u), mVo(u), wVo?.(u)), t, dizVo); }} t={c.t} t0={T} cam={cam.p} q={q[0]} seed={3} />{mEu ? <Vivo d={HEROI} at={(t) => { const u = t - T; return largo(poseEu(em(u), mEu(u), wEu?.(u)), t, dizEu); }} t={c.t} t0={T} cam={cam.p} q={q[1]} seed={1} /> : null}</>); };
export { soma };
