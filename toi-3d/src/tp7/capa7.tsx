// CAPA do TP7 na arte do filme: a mesma composição que o Lucas aprovou (o menino e o avô lado a lado, o mesmo curativo na mesma bochecha, gente espiando por cima da cerca), na calçada da casa amarela. Foto pelo estúdio: `ver.sh capa7@0`. Os números 11 e 71 entram depois (`linha/tp7/capa/numeros.py`).
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { AvoE } from "../elenco/objetos-adultos";
import { DUDA, HEROI, TEO } from "../elenco/gente";
import { F } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { comArte } from "../pecas/arte";
import type { V3 } from "../v4/num";
import { Ctx } from "../v4/palco";
import { Vivo } from "./vivo7";
import { P0, both } from "../v4/util-l2";
import type { Plano7 } from "./ep7";
import { VOS } from "./gente7";
/** só na capa ele tem o curativo: é o que faz ver que é a mesma pessoa */
const AVO_CAPA: Def = { ...VOS.dia, id: "velho7capa", face: { ...VOS.dia.face, plaster: true } };
const X = -166.2, Z = -60.7, seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
const p = (c: Ctx): SaidaC => { const cam = { p: [X, 1.06, Z + 2.75] as V3, l: [X + 0.02, 1.2, Z] as V3, fov: 30 };
  const A = (pos: V3, ry: number, q: PoseP) => () => ({ p: P0({ ...q, ...seco }), w: { pos, ry } });
  const n = { t: c.t, t0: 0, cam: cam.p, vida: 0, semMola: true } as const;
  return { cam, foco: [X, 1.2, Z + 0.2], faixa: 3, boke: 0.7, nos: <>
    <Vivo d={HEROI as Def} at={A([X - 0.5, 0.2, Z + 0.3], 0.42, { ...F.espanto, gx: 0.75, gy: 0.05, ny: 0.3, nr: 0.06, mo: 0.5, m0: [0.42, 0.2, 0.5], h0: "aberta", m1: [0.5, 0.16, 0.55], h1: "aberta" })} {...n} q={2048} seed={1} />
    <Vivo d={AVO_CAPA} at={A([X + 0.5, 0.06, Z + 0.12], -0.3, { ...F.sagaz, o0: 1.12, o1: 1.12, gx: -0.1, gy: 0.02, ny: 0.34, nr: -0.1, mc: 0.9, mw: 0.62, b1: 0.45, m0: [0.16, 0.26, 0.66], h0: "aberta", m1: [0.2, -0.5, 0.4], h1: "solta" })} {...n} q={2048} seed={2} />
    <AvoE at={A([X - 0.08, 0.3, Z - 2.3], 0.05, { ...F.susto, ...both([0.4, 0.5, 0.4], "aberta") })} {...n} q={1024} seed={3} />
    <Vivo d={TEO} at={A([X - 1.72, 0.0, Z - 2.0], 0.5, { ...F.espanto, gx: 0.6, ...both([-0.1, -0.1, 0.4], "punho") })} {...n} q={1024} seed={4} />
    <Vivo d={DUDA} at={A([X + 1.85, 0.16, Z - 2.0], -0.5, { ...F.espanto, gx: -0.6 })} {...n} q={1024} seed={5} /></> }; };
export const CAPA7 = comArte([{ id: "capa7", t0: 0, cidade: true, hora: 8.6, semGente: ["casa"], sem: ["transito", "passeio"], f: p }])[0] as unknown as Plano7;
