// A conta da cena 10: as oito mães na fila do pão, as vinte e cinco na ladeira, a cadeira do dentista e a festa nove vezes (as peças vêm das cenas 4, 5, 6 e 8).
import React from "react";
import type { Ctx, Saida } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { F, PoseP, seq } from "../v4/atuar";
import { Traco } from "../v4/malha";
import { Dir } from "../v4/luz";
import { PI, V3, add3, cl, ease, mix, rnd, sm } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { MAE } from "../elenco/adultos";
import { TURNO } from "../elenco/mae";
import { Mae } from "../elenco/objetos-adultos";
import { Ambiente } from "../pecas/luz";
import { via } from "./cena01";
import { BP, Loja } from "./cena04";
import { Mamae, carrega, noOmbro } from "./cena05";
import { Botijao, yLad } from "./coisas-05";
import { LuzCara } from "./coisas-04";
import { Consultorio, naCadeira, rostoDela } from "./coisas-06";
import { CAM_LADO, LuzFesta, PlateiaFesta, Salao, dePe } from "./coisas-08";
import { A, W } from "./util";

const KM = MAE.k ?? 0.58, seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** a mesma fila, a mesma mãe: cada uma um pouco mais cansada que a da frente. Elas aparecem na batida de «oito vezes» */
const JEITO: PoseP[] = [{ ny: 0 }, { ny: 0.15, cr: 0.06 }, { np: 0.12, cp: 0.08 }, { nr: 0.14, cr: -0.08 }, { np: -0.12, mo: 0.4, mw: 0.45, o0: 0.1, o1: 0.1 }, { np: 0.24, cp: 0.16, sh: -0.3 }, { nr: -0.2, cr: 0.1, o0: 0.2, o1: 0.2 }, { np: 0.32, nr: 0.1, o0: 0, o1: 0, fe: -1, mo: 0.2 }];
export const pao10 = (c: Ctx): SaidaC => { const T1 = W("10.11", "Oito") - (c.t - c.tt) - 0.12, cam = via(c.tt, [[0, [2.7, 1.5, 9.2], [-1.2, 1.12, 10.0], 36], [T1, [2.5, 1.5, 9.4], [-1.2, 1.1, 10.4], 40, "io"], [c.d, [2.3, 1.75, 9.7], [-1.2, 1.0, 11.3], 56, "io"]]);
  return { arte: 2, vin: 0.25, ao: 0.2, cam, foco: [-1.1, 1.1, 11.2], faixa: 4, boke: 1, luz: <LuzCara de={[3, 3, 10]} a={[-1.2, 1.1, 11]} k={0.5} />, sombra: { p: [-1.2, 0.9, 11.4], r: 4 }, nos: <><Loja c={c} cam={cam.p} />{JEITO.map((j, i) => { const t0 = i ? T1 + 0.11 * i : 0, k = i ? ease("back", cl((c.tt - t0) / 0.2)) : 1; if (c.tt < t0) return null; return <Mae key={i} at={(u) => ({ p: seq(0, [[0, [i < 2 ? F.neutro : F.tedio, seco, { bags: 0.3 + 0.07 * i, m0: [0.1, -0.85, 0.12], m1: i % 2 ? [-0.14, -0.4, 0.56] : [0.1, -0.85, 0.12], h1: "punho", ...j, hx: 0.03 * Math.sin(u * 1.7 + i) }]]]), w: { pos: [BP[0] + 0.06 * Math.sin(i * 2.3), 0.03 - 0.1 * (1 - k), 9.72 + 0.62 * i], ry: PI - 0.5 - 0.12 * (i % 3), k: KM } })} t={c.t} t0={0} cam={cam.p} q={i < 4 ? 900 : 700} seed={2 + i} vida={0.6} a={() => ({ vida: 0.5, solta: 0.3 + 0.08 * i })} />; })}</> }; };

/** vinte e cinco mães em fila indiana, cada uma com o seu botijão */
const N25 = 25, PASSO = 1.02;
export const ladeira10 = (c: Ctx): SaidaC => { const xi = (i: number, u: number) => 12.6 - PASSO * i - 0.55 * u, T1 = W("10.12", "Vinte") - (c.t - c.tt) - 0.55, y0 = yLad(0), cam = via(c.tt, [[0, [xi(12, 0) - 0.5, y0 + 1.5, 4.6], [xi(12, 0.4), y0 + 0.95, 0], 36], [T1, [xi(12, 1) - 0.4, y0 + 1.6, 5.2], [xi(12, 1), y0 + 0.95, 0], 37, "io"], [T1 + 0.9, [-1.2, y0 + 2.6, 14.2], [-0.4, y0 + 1.9, 0], 48, "io"], [c.d, [-1.3, y0 + 2.7, 14.7], [-0.4, y0 + 1.9, 0], 48]]);
  return { arte: 2, vin: 0.25, ao: 0.2, cam, foco: [0, y0 + 1, 0], faixa: 8, boke: 0.7, sombra: { p: [0, y0 + 1, 0.4], r: 13 }, nos: <>{Array.from({ length: N25 }, (_, i) => { const X = (u: number) => xi(i, u), larga = c.tt < T1; if (larga && Math.abs(i - 12) > 4) return null; return <React.Fragment key={i}><Mamae c={c} cam={cam.p} q={Math.abs(i - 12) < 3 ? 700 : 380} f={(u) => carrega(X(u), u + i * 0.13, { o0: 0.45 + 0.2 * rnd(i), o1: 0.45 + 0.2 * rnd(i), np: 0.1 * rnd(i * 3), mo: i % 4 === 0 ? 0.2 : 0 })} /><Botijao p={noOmbro(X(c.tt), c.tt)} r={[0.12, 0, -1.05]} s={1.3} /></React.Fragment>; })}</> }; };

/** a cadeira: a boca já aberta, o olho no teto */
const ABRE: PoseP = { mo: 0.72, mw: 0.56, mr: 0.35, mc: 0, te: 0.25 }, BASE = P0(F.tedio, ABRE, { bags: 0.5, np: -0.95, ny: -0.5, gy: 0.4, o0: 0.9, o1: 0.9 }), RD = rostoDela(MAE, naCadeira(MAE, 0.98, BASE), [0, 0, 0.2]);
export const dentista10 = (c: Ctx): Saida => { const cam = { p: add3(RD, [0.66 - 0.05 * c.tt, 0.8, 1.2 - 0.08 * c.tt]), l: add3(RD, [0.1, -0.05, 0]), fov: 35 };
  return { arte: 2, vin: 0.25, ao: 0.14, cam, foco: RD, faixa: 0.8, boke: 1.5, luz: <><hemisphereLight args={["#fff0da", "#d8a08c", 0.8]} /><Dir dir={[-0.42, 0.75, 0.9]} alvo={RD} c="#ffe2b4" i={1.15} r={1.8} far={18} sombra mole={0.3} /><Ambiente a="manha" i={0.4} /></>, nos: <><Consultorio t={c.t} rec={0.98} luz={1} semFora /><Mae at={(T) => naCadeira(MAE, 0.98, seq(T - (c.t - c.tt), [[0, [BASE]], [0.3, [{ gx: 0.7, gy: 0.05 }], 0.1], [0.72, [{ gx: 0, gy: 0.6, b0: 0.4, b1: 0.4 }], 0.1]]))} t={c.t} t0={c.t - c.tt} cam={cam.p} q={2048} seed={2} vida={0.35} a={() => ({ vida: 0.35, solta: 0.4 }) as any} /></> }; };

/** nove vezes a mesma palma, no mesmo quadro: a cara dela é sempre a da primeira vez; a mão fica vermelha */
export const festa10 = (c: Ctx): Saida => { const T9 = W("10.18", "Nove") - (c.t - c.tt) - 0.06, FIM = W("10.18", "E", 1) - (c.t - c.tt) + 0.15, D9 = (FIM - T9) / 8, n = c.tt < T9 ? 0 : Math.min(8, 1 + Math.floor((c.tt - T9) / D9)), v = n === 0 ? c.tt : c.tt - T9 - (n - 1) * D9, espera = n === 0, cam = { ...CAM_LADO, fov: CAM_LADO.fov - 0.9 * n };
  const bate = espera ? (u: number) => (u < 1.2 ? 1 : 0.5 + 0.5 * Math.cos((u - 1.2) * 17)) : () => 0.5 + 0.5 * Math.cos(v * 24 + n), ks: any[] = espera ? [[0, [F.esperanca, { bags: 0.45, np: -0.12, sh: 0.4, mc: 0.4 }]], [1.15, [F.alegre, { bags: 0.45, o0: 0.55, o1: 0.55, te: 0.3, mo: 0.4, np: -0.12, sh: 0 }], 0.16]] : [[-9, [{ bags: 0.45 + 0.05 * n, nr: 0.06 * Math.sin(n * 2.1), cr: 0.04 * Math.sin(n * 3.3) }]]];
  return { arte: 2, exp: 0.82, vin: 0.24, ao: 0.18, cam, foco: [-0.36, 1.25, -0.74], faixa: 1, boke: 1.3, luz: <><LuzFesta alvo={[-0.36, 1.2, -0.7]} r={2.2} lado={-1} /><LuzCara de={[-1.6, 2.2, -2.8]} a={[-0.38, 1.25, -0.74]} k={0.5} /></>, tremor: undefined, borra: !espera && v < 0.05 ? { zoom: 0.01 } : undefined, nos: <Traco.Provider value={0.009}><Salao t={c.t} /><PlateiaFesta key={n} c={espera ? c : { ...c, tt: v + n * 0.7 }} cam={cam} mae={dePe(bate, ks)} qMae={1700} verm={cl(n / 8)} ri={() => 0.4} max={10} q={600} banco={false} /></Traco.Provider> } as any; };
void TURNO; void mix; void sm; void A; export type { V3 };
