// Provas da queda de braço com a torre. ALVO=src/tp15/provas-torre.tsx
import type { SaidaC } from "../cidade/cena";
import React from "react";
import { DUDA } from "../elenco/gente";
import { F } from "../v4/atuar";
import { P0, type Cam, type Ctx, Eu } from "./util";
import { PAT, naTorre, noPatio, TOMBO } from "./patio";
import { AvoT, BANCO_T, BANCO_VO, C2G, DedosT, EleT, GatoT, JANELA_T } from "./torre-duelo";
import { fotosDe } from "./fotos";
const f = (cam: Cam, k = 0) => (c: Ctx): SaidaC => noPatio(c, cam, <><EleT c={c} cam={cam} /><DedosT />{k > 0 ? <><AvoT c={c} cam={cam} /><GatoT t={c.t} /></> : null}{k > 1 ? <Eu d={DUDA} c={c} cam={cam} seed={8} at={() => ({ p: P0(F.esperanca), w: { pos: JANELA_T, ry: 0.3 } })} /> : null}</>, { torre: { racha: 1, cai: 1, janela: 1 }, chao: 1, bancos: k ? [BANCO_T, BANCO_VO] : [BANCO_T, [0.02, 0, -0.62]] });
const L: [string, Cam, number][] = [["t1", C2G(0, 0, {}), 0], ["t2", C2G(-0.75, -0.35), 1], ["t3", { p: [1.9, 1.15, 1.5], l: [0, 1.0, 0.25], fov: 42 }, 0], ["t4", C2G(1.0, -0.1, { p: [1.25, 1.12, 0.2] }), 1], ["t5", C2G(-0.75, -0.25), 2], ["t6", { p: [6.5, 0.9, 5.2], l: [-0.8, 3.0, -1.2], fov: 58 }, 1]];
export const PLANOS = L.map(([id, cam, k], i) => ({ id, t0: i * 2, f: f(cam, k), ...PAT }));
export const estudio = fotosDe(PLANOS as any, 2 * L.length);
void naTorre; void TOMBO;
