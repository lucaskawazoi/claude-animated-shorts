// A capa do TP5 na arte nova, na avenida de verdade: o vento levanta o saco, a luz escapa por baixo e a cidade tenta ver. Só a Lia tapa os olhos: ela está contando.
// Foto: ALVO=src/tp5/estudio-sala.tsx … "capa5a@0,capa5b@0" (planos fora do filme, em t0 9000).
import React from "react";
import { Cam, Ctx, Vivo } from "../v4/palco";
import { F } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { PI, V3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { comum } from "../v4/gente-fila";
import { ancora } from "../cidade/mapa";
import type { SaidaC } from "../cidade/cena";
import type { Plano5 } from "./ep5";
import { Halo } from "../tp2b/fios";
import { NoraE } from "../elenco/objetos-adultos";
import { CARAS } from "./saco";
import { BIGODE_A, DUDA, Def5, Eu, GIL, LIA, MOCA, SENHORA, TEO, VOZINHA } from "./gente5";

const RUA = ancora([-116, 0, -2.8], PI / 2);
type Quem = [Def5 | "nora", V3, number, PoseP, number?];
const V = (f: PoseP, ny: number, gx: number, o: PoseP = {}): PoseP => ({ ...f, ny, gx, gy: 0.1, sweat: 0, tears: 0, ...o });
const capa = (perto: number, lado: number) => (c: Ctx): SaidaC => {
  const cam: Cam = { p: [0.1, 1.45, 4.5 - perto], l: [0.1, 1.68, 0], fov: 31.5 };
  const h = { p: P0({ ...F.nervoso, m0: [0.32, 0.4, 0.5], m1: [0.5, 0.5, 0.42], h0: "punho", h1: "punho", ny: 0.2, nr: -0.06, np: -0.04, sh: 0.7, cp: -0.05, cr: -0.08, sweat: 0 }), w: { pos: [-0.64, -0.3, 0.95] as V3, ry: 0.18, k: 0.98 } };
  const G: Quem[] = [
    [TEO, [0.48, 0.55, -0.1], -0.4, V(F.espanto, -0.3, -0.75, { nr: 0.34, cr: 0.2 })],
    [DUDA, [1.02, 0.78, 0.25], -0.5, V(F.espanto, -0.5, -0.8, { nr: 0.24, cr: 0.14 })],
    [VOZINHA, [0.5, 0.02, 0.85], -0.55, V(F.susto, -0.4, -0.7, { ...both([0.5, 0.62, 0.35], "aberta"), nr: 0.2, cr: 0.1 })],
    [GIL, [1.5, 0.52, -0.35], -0.5, V(F.susto, -0.35, -0.7, { nr: 0.18, cr: 0.12 })],
    ["nora", [1.72, 0.5, 0.45], -0.6, V(F.espanto, -0.45, -0.8, { nr: 0.24, cr: 0.1 })],
    [BIGODE_A, [-1.82, 0.62, -0.3], 0.5, V(F.espanto, 0.35, 0.8, { nr: -0.24 })],
    [SENHORA, [-2.2, 1.05, -0.9], 0.5, V(F.susto, 0.35, 0.8)],
    [MOCA, [0.86, 1.4, -0.9], -0.35, V(F.grito, -0.25, -0.6, { nr: 0.2 })],
    [comum(3), [2.0, 1.32, -0.9], -0.45, V(F.espanto, -0.3, -0.7, { nr: 0.2 })],
    [LIA, [1.12, 0.3, 1.25], -0.25, { ...F.alegre, mo: 0.12, mc: 0.6, mw: 0.4, m0: [-0.02, 1.02, 0.66], m1: [-0.02, 1.02, 0.66], h0: "aberta", h1: "aberta", sweat: 0, sh: 0.4 }],
  ];
  return { cam, foco: [-0.4, 1.4, 1], faixa: 5, boke: 1.4, ao: 0.16, sat: 0.02, contraste: 0.02, vin: 0.1, ar: 0.5,
    luz: <><directionalLight position={[-1.4, 2.6, 5]} intensity={0.12} color="#fff1da" /><pointLight position={[-0.35, 1.0, 1.35]} color="#ffc94a" intensity={0.75} distance={2.2} /></>,
    nos: <><Halo p={[-0.62, 1.1, 1.18]} s={0.7} cam={cam.p} c="#fff0a0" op={0.6} o={3} />
      {G.map(([d, p, ry, ex, k], i) => { const q = { p: P0(ex), w: { pos: [p[0] + lado * Math.sign(p[0]), p[1], p[2]] as V3, ry, ...(k ? { k } : {}) } }; return d === "nora" ? <NoraE key={i} at={() => q} t={c.t} t0={0} cam={cam.p} q={1800} seed={i} vida={0} a={() => ({ pano: "ombro" })} /> : <Vivo key={i} d={d} at={() => q} t={c.t} t0={0} cam={cam.p} q={1800} seed={i} semMola vida={0} />; })}
      <Eu cara={CARAS.torto} sac={{ sobe: 0.14, tomba: [-0.1, 0.24], raio: 1.5, ol: 1.9 }} at={() => h} t={c.t} t0={0} cam={cam.p} q={1800} seed={1} semMola vida={0} ol={0.9} /></> };
};
export const CAPAS5N: Plano5[] = [capa(0, 0), capa(0.35, 0.08)].map((f, i) => ({ id: `capa5${"ab"[i]}`, t0: 9000 + 3 * i, f: () => f({ t: 3, tt: 3, d: 6, f: 75 } as Ctx), cidade: true, lugar: RUA, hora: 9, semGente: ["passeio", "avenida"], sem: ["transito"] }));
