// A CAPA aprovada («Sim, faz»), na arte nova: o mesmo exército e as mesmas poses, na avenida da cidade às três e meia da tarde. Foto: `ESC=1 ENTRADA=src/tp8/index.tsx src/cidade/ferramentas/placa.sh fotos TP8C 3 <pasta>`.
import React from "react";
import { FilmeCidade, NINGUEM } from "../cidade/cena";
import type { SaidaC } from "../cidade/cena";
import { solve } from "../v4/atuar";
import { Seg } from "../v4/malha";
import type { V3 } from "../v4/num";
import { Cam, Ctx, Vivo } from "../v4/palco";
import { P0, mundo } from "../v4/util-l2";
import { HEROI, LIA } from "../elenco/gente";
import { comArte } from "../pecas/arte";
import type { Plano8 } from "./Ep";
import { F } from "./caras8";
import { Aranha, Elevador, Escuro, Olhos, Ralo, Trovao } from "./medos";
import { pl } from "./util8";

const O = -Math.PI / 2, C: V3 = [-203, 0.02, -2.8], fora = (p: V3): V3 => [C[0] - p[2], C[1] + p[1], C[2] + p[0]];
const de = (p: V3, o: V3, ry: number, s = 1): V3 => { const x = p[0] - o[0], z = p[2] - o[2]; return [(x * Math.cos(ry) - z * Math.sin(ry)) / s, (p[1] - o[1]) / s, (x * Math.sin(ry) + z * Math.cos(ry)) / s]; };
const capa = (c: Ctx): SaidaC => {
  const aqui: Cam = { p: [0, 0.6, 7.4], l: [0, 1.98, 0], fov: 40 }, cam: Cam = { ...aqui, p: fora(aqui.p), l: fora(aqui.l) };
  const h = { p: P0(F.sagaz, { m0: [0.72, -0.12, 0.2], h0: "punho", m1: [0.34, -0.2, 0.62], h1: "punho", np: -0.06, nr: 0.05, ny: 0.04, gx: 0.05, gy: 0.05, sh: 0.2, tu: -0.05, sweat: 0 }), w: { pos: [0.02, 0.0, 3.3] as V3, ry: 0.05, k: 1.16 } }, mao = mundo(solve(HEROI, h.p, h.w), 0, 0.02);
  const l = { p: P0(F.esperanca, { m1: [0.72, 0.2, 0.1], h1: "punho", m0: [0.1, -0.35, 0.55], h0: "punho", ny: -0.5, gx: -0.8, gy: 0.2, nr: -0.08 }), w: { pos: [1.98, 0.0, 3.1] as V3, ry: -0.2, k: 0.8 } }, maoL = mundo(solve(LIA, l.p, l.w), 1, 0.02), D: V3 = [-1.95, -0.1, 0.2], E: V3 = [2.2, -0.1, -0.1];
  return { cam, foco: 3.6, faixa: 10, boke: 0.5, sombra: { p: fora([0, 0, 1.5]), r: 7 }, vin: 0.1, nos: <group position={C} rotation={[0, O, 0]}>
    <Olhos p={[-4.55, 2.75, -1.2]} ry={0.3} t={c.t} ol={[0.5, -0.5]} ab={0.95} br={-0.35} bo={0.9} s={1.2} m0={[-1.3, 0.75, 0.3]} m1={[1.2, 0.5, 0.2]} />
    <Escuro p={D} ry={0.14} t={c.t} s={1.42} ol={[0.3, -0.45]} ab={0.85} br={-0.45} m1={de(mao, D, 0.14, 1.42)} h1="punho" km={[0.8, 0.55]} m0={[-0.98, 1.0, 0.5]} h0="punho" />
    <Elevador p={E} ry={-0.16} t={c.t} s={1.45} ol={[-0.2, -0.45]} ab={0.85} br={-0.55} bo={0.95} m0={[-1.0, 1.95, 0.8]} m1={de(maoL, E, -0.16, 1.45)} km={[0.85, 0.42]} />
    <Ralo p={[-3.95, 0.0, 0]} ry={0.35} t={1} ol={[0.35, -0.25]} ab={0.85} br={-0.5} m0={[-0.7, 1.9, 0.2]} m1={[0.75, 1.9, 0.3]} s={1.5} />
    <Trovao p={[-1.72, 0, 2.9]} ry={0.35} t={c.t} ol={[0.25, 0.05]} ab={0.9} br={-0.6} bo={1} s={0.86} />
    <Seg a={[4.35, 3.6, 0]} b={[4.3, 9, 0]} r={0.02} c="#ffffff" ol={0.5} /><Aranha p={[4.35, 2.1, 0]} ry={-0.35} t={c.t} ol={[-0.3, -0.3]} ab={0.9} br={-0.4} bo={0.8} s={1.25} />
    <Vivo d={LIA} at={() => l} t={c.t} t0={0} cam={aqui.p} q={1400} seed={2} semMola vida={0} /><Vivo d={HEROI} at={() => h} t={c.t} t0={0} cam={aqui.p} q={2048} seed={1} semMola vida={0} /></group> };
};
/** segundo 0 a 6 = de tarde; 6 a 12 = de noite */
export const CAPA2: Plano8[] = comArte([pl("capa", 0, capa, { hora: 15.5, semGente: NINGUEM }), pl("capaN", 6, capa, { hora: 3, semGente: NINGUEM })]);
export const Capa2: React.FC<{ lista?: number[] }> = ({ lista = [3] }) => <FilmeCidade planos={CAPA2} fim={12} lista={lista} />;
