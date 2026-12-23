// TP2 · a abertura: a mesma mesa, quatro manhãs, quatro idades em menos de 3 segundos. Câmera parada; só ele muda (e a Lia, que se acostuma). Depois a câmera
// atravessa o buraco da vela do zero.
import React from "react";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, Pose, PoseP, World, seq } from "../v4/cena-util";
import { PI, V3, cl, kf, kf3, mix, sm } from "../v4/num";
import { HEROI, LIA } from "../v4/elenco";
import { V as Vv, both } from "../v4/l1-util";
import { Hora } from "../v4/lugar-cozinha";
import { TM, GEO } from "../v4/malha";
import { Torrada, Tigela } from "../v4/coisas-l2";
import { Bebe, Cinco, Quarenta, Setenta, Vo } from "./gente";
import { Chama, Fumo, Puf, Vela } from "./coisas";
import { FOGAO, MESA, atrasMesa, naCoz } from "./casa";
void Chama; void TM; void GEO;

const PAO: V3 = [0.25, MESA, -0.1];
/** pão com uma ou duas velas */
export const PaoVela: React.FC<{ ns: number[]; t: number; cam: V3; aceso: number; sopro?: number; h?: number; p?: V3 }> = ({ ns, t, cam, aceso, sopro = 0, h = 0.15, p = PAO }) => (<><Torrada p={[p[0], p[1] + 0.012, p[2]]} r={[-PI / 2, 0, 0.1]} s={1.5} />{ns.map((n, i) => <Vela key={i} n={n} p={[p[0] + (ns.length > 1 ? (i - 0.5) * h * 0.82 : 0), p[1] + 0.03, p[2]]} h={h} t={t} cam={cam} aceso={aceso} sopro={sopro} />)}</>);
const DUR = 0.74, SOPRA = 0.2, VIRA = 0.3;
const DIAS: { ns: number[]; hora: Hora; c: string; lia: PoseP }[] = [
  { ns: [5], hora: "manha", c: "#ff8a3c", lia: P(F.espanto, { np: -0.05 }) }, { ns: [4, 0], hora: "festa", c: "#b07bff", lia: P(F.susto, { cp: -0.15, sweat: 0 }) }, { ns: [7, 2], hora: "manha", c: "#ff5f5f", lia: P(F.gargalha) }, { ns: [0], hora: "manha", c: "#4fc3ff", lia: P(F.tedio, { np: 0.25 }) }];
const soprando = (u: number): Pose => seq(u, [[-1, [P(F.determinado), { np: -0.12, cp: -0.12, puff: 1, mo: 0, mw: 0.3, m0: [0.0, -0.28, 0.68], m1: [0.0, -0.28, 0.68], h0: "aberta", h1: "aberta", ny: 0.12 }]], [SOPRA - 0.06, [{ np: 0.16, ny: 0.3, gx: 0.4, cp: 0.22, puff: 0.2, mo: 0.24, mr: 1, mw: 0.35, o0: 0.4, o1: 0.4 }], 0.06, "back"]]);
const mesaM: PoseP = { m0: [0.02, -0.28, 0.66], m1: [0.02, -0.28, 0.66], h0: "aberta", h1: "aberta" };
const p01 = (c: Ctx): Saida => { const i = Math.min(3, Math.floor(c.tt / DUR)), u = c.tt - i * DUR, d = DIAS[i], v = u - VIRA, cam = { p: [0, 0.98, 1.72 - 0.05 * c.tt] as V3, l: [0, 0.875, -0.4] as V3, fov: 34 }, pop = v < 0 ? 1 : 1 + 0.22 * Math.exp(-v * 13) * Math.cos(v * 30);
  const lia = () => ({ p: seq(v, [[-9, [P(i === 3 ? F.tedio : F.sorriso), mesaM, { ny: 0.35, gx: i === 3 ? 0 : 0.5 }]], [0.03, [d.lia, i === 3 ? { ny: 0, gy: -0.6 } : { ny: 0.45, gx: 0.5 }], 0.08]]), w: atrasMesa(-0.78, 0.0, 0.25, -0.44) });
  const novo = (p: PoseP[], w: World, k: number) => () => ({ p: { ...seq(Math.max(0, v), [[0, [P(...p), mesaM]]]), sq: 0.5 * (pop - 1) }, w: { ...w, k } });
  const vv = { c, cam: cam.p, q: 900, seed: 1 };
  return naCoz(c, cam, <><PaoVela ns={d.ns} t={c.t} cam={cam.p} aceso={cl(1 - (u - SOPRA) / 0.05)} sopro={sm(SOPRA - 0.05, SOPRA + 0.03, u)} /><Fumo p={[0.25, MESA + 0.22, -0.1]} u={u - SOPRA - 0.03} s={0.05} cam={cam.p} />
    {v < 0 ? <Vv {...vv} d={HEROI} at={() => ({ p: soprando(u), w: atrasMesa(0, 0.02) })} /> : i === 0 ? <Cinco {...vv} at={novo([F.gargalha], atrasMesa(0, 0.12), 0.42)} /> : i === 1 ? <Quarenta {...vv} at={novo([F.desconfia, { np: 0.02 }], atrasMesa(0, -0.36, 0, -0.62), 0.6)} /> : i === 2 ? <Setenta {...vv} at={novo([F.sagaz, { cp: 0.1 }], atrasMesa(0, 0.0), 0.53)} /> : <Bebe {...vv} at={novo([F.fofo, { np: -0.1, m0: [0.3, 0.35, 0.55], m1: [0.3, 0.35, 0.55] }], atrasMesa(0, 0.0, 0, -0.42), 0.44)} />}
    <Puf p={[0, 0.86, -0.36]} u={v} s={0.62} c={d.c} />
    <Vv {...vv} d={LIA} seed={5} at={lia} /><Tigela p={[-0.7, MESA, -0.12]} c="#ffc83a" leite={0.7} aneis={0.6} seed={3} t={c.t} />
    <Vo c={c} cam={cam.p} q={384} seed={7} at={(x) => ({ p: seq(0, [[0, [P(F.neutro), { m1: [0.0, -0.42 + 0.05 * Math.sin(x * 9), 0.7], m0: M.quadril, h0: "punho", np: 0.2 }]]]), w: { pos: [FOGAO[0] - 0.42, 0, FOGAO[2] + 0.62], ry: PI - 0.35 } })} /></>, { hora: d.hora, r: 2.2, alvo: [0, 0.8, -0.4], foco: [0, 0.85, -0.42], faixa: 1.0, boke: 1.6, tremor: [0, 0.012 * Math.exp(-cl(v, 0, 9) * 14) * Math.sin(v * 60) * (v > 0 ? 1 : 0), 0] }); };
/** a vela do zero, ainda fumegando; o bebê aparece no buraco dela; a câmera passa por dentro */
const p02 = (c: Ctx): Saida => { const { tt } = c, h = 0.17, y = MESA + 0.03 + h * 0.63, z = -0.06, a = sm(1.12, 1.95, tt), pz = kf(tt, [[0, 0.62], [1.12, 0.5], [1.95, -0.155, "in"]]), cam = { p: [mix(0.03, 0, a), y + 0.012 * (1 - a), pz] as V3, l: [0, y + 0.004, z - 1] as V3, fov: 34, near: 0.004 };
  const at = (u: number) => ({ p: seq(u, [[0, [P(F.fofo), { y: -0.32, np: 0.1, m0: [0.36, 0.3, 0.52], m1: [0.36, 0.3, 0.52], h0: "aberta", h1: "aberta" }]], [0.28, { y: -0.02, np: -0.04 }, 0.34, "back"], [0.86, [F.espanto, { y: 0.03 }], 0.07], [1.0, [F.fofo, { y: 0, mo: 0.35, mc: 0.9, mw: 0.5, gx: 0 }], 0.12]]), w: { pos: [0.088, 0.075, -0.52] as V3, ry: 0 } });
  return naCoz(c, cam, <><PaoVela ns={[0]} t={c.t} cam={cam.p} aceso={0} h={h} p={[0, MESA, -0.06]} /><Fumo p={[0, y + h * 0.75, z]} u={tt * 0.7 + 0.12} s={0.035} cam={cam.p} /><Bebe c={c} cam={cam.p} q={1280} seed={2} at={at} chup={false} /></>, { hora: "festa", r: 1.6, alvo: [0, 0.75, -0.3], foco: mix(0.66, 0.42, a), faixa: 0.55, boke: 2.2, borra: { zoom: 0.5 * sm(1.4, 1.95, tt) * 0.06 } }); };
export const ABRE: Plano[] = [{ id: "a1.0", t0: 0, f: p01 }, { id: "a1.1", t0: 2.95, f: p02 }];
void kf3; void both;
