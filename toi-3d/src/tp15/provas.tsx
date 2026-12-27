// Provas antes do «sim»: a pose da queda de braço na cozinha, o portão e a torre caindo.
import React from "react";
import type { Plano } from "../v4/palco";
import { F } from "../v4/cena-util";
import { PI } from "../v4/num";
import { AVO, HEROI, LIA } from "../elenco/gente";
import { Xicara } from "../pecas/comida/servir";
import { AvoE } from "../elenco/objetos-adultos";
import { Aperto, Eu, FORCA, JOGA, P0, Pano, SENTA, TAMPO, type At, type Cam, type Ctx, type Saida, type V3, joga, jantar, maoDe } from "./util";

const O: V3 = [0, TAMPO, -0.32];
const dupla = (cai: number, u: number) => {
  const avo: At = () => ({ p: P0(F.neutro, JOGA(-1), { o0: 0, o1: 0, fe: 1, mc: 0.7, mw: 0.45, np: -0.12, ny: 0.1, h0: "pinca" }), w: { ...joga(-1, O, cai, -0.05), w0: [[-0.78, TAMPO + 0.2, -0.16], 1], pl0: [-0.6, -1, 0] } as any });
  const eu: At = () => ({ p: P0(F.neutro, JOGA(1), FORCA(u), { h1: "aberta" }), w: { ...joga(1, O, cai, 0.11), w1: [[0.7, TAMPO + 0.03, -0.14], 1], pl1: [0.5, -1, 0] } as any });
  return { avo, eu }; };
const Dois: React.FC<{ c: Ctx; cam: Cam; cai: number }> = ({ c, cam, cai }) => { const { avo, eu } = dupla(cai, c.tt), x = maoDe(AVO, avo(c.tt), 0, 0.02);
  return <><AvoE at={avo} t={c.tt} t0={0} cam={cam.p} q={1300} seed={3} /><Aperto o={O} cai={cai} anel /><Eu d={HEROI} at={eu} c={c} cam={cam} /><Pano p={[0, TAMPO, -0.16]} /><Xicara p={[x[0] + 0.07, x[1] - 0.05, x[2] + 0.03]} ry={PI} s={1.15} pires={false} c="#ffd9e2" t={c.t} fumaca /></>; };
const a1 = (c: Ctx): Saida => { const cam: Cam = { p: [0.02, 0.92, 1.62], l: [0, 0.9, -0.5], fov: 42 }; return jantar(c, cam, <Dois c={c} cam={cam} cai={0} />, { foco: [0, 1, -0.5], faixa: 1 }); };
const a2 = (c: Ctx): Saida => { const cam: Cam = { p: [0.04, 0.86, 0.42], l: [0, 0.78, -0.4], fov: 40 }; return jantar(c, cam, <Dois c={c} cam={cam} cai={0.5 * c.tt} />, { foco: [0, 0.8, -0.35], faixa: 0.5, boke: 1.3 }); };
const a3 = (c: Ctx): Saida => { const cam: Cam = { p: [0.02, 0.92, 1.62], l: [0, 0.9, -0.5], fov: 42 }; return jantar(c, cam, <><Dois c={c} cam={cam} cai={1} /><Eu d={LIA} c={c} cam={cam} seed={5} at={() => ({ p: P0(F.neutro, SENTA, { ny: 0.2 }), w: { pos: [1.0, 0.28, 0.1], ry: -1.2 } })} /></>, { foco: [0, 1, -0.5], faixa: 1.2 }); };
export const PROVAS: Plano[] = [{ id: "a1", t0: 0, f: a1 }, { id: "a2", t0: 2, f: a2 }, { id: "a3", t0: 4, f: a3 }, { id: "fim", t0: 6, f: a1 }];
