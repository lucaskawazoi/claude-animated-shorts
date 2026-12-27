// Provas do portão. ALVO=src/tp15/provas-portao.tsx
import React from "react";
import type { SaidaC } from "../cidade/cena";
import { HEROI } from "../elenco/gente";
import { F } from "../v4/atuar";
import { PI } from "../v4/num";
import { MAO_TEO } from "../pecas/portao/portao";
import { P0, type Cam, type Ctx, type V3, Eu } from "./util";
import { RUAP, naRua } from "./rua";
import { fotosDe } from "./fotos";
const cam = (p: V3, l: V3, fov = 40): Cam => ({ p, l, fov });
const p1 = (c: Ctx): SaidaC => { const k = cam([3.4, 1.5, 7.6], [-0.4, 1.5, 0], 46); return naRua(c, k, <Eu d={HEROI} c={c} cam={k} at={() => ({ p: P0(F.neutro), w: { pos: [0.2, 0, 1.6], ry: PI - 0.2 } })} />); };
const p2 = (c: Ctx): SaidaC => { const k = cam([0.9, 0.95, 2.1], [0.05, 0.95, 0], 44); return naRua(c, k, <Eu d={HEROI} c={c} cam={k} at={() => ({ p: P0(F.surpresa ?? F.neutro), w: { pos: [-0.85, 0, 0.75], ry: 2.2 } })} />, { portao: { brilha: 0.6 } }); };
const p3 = (c: Ctx): SaidaC => naRua(c, cam([MAO_TEO.x + 0.25, MAO_TEO.y + 0.1, 0.85], [MAO_TEO.x - 0.02, MAO_TEO.y, 0.07], 34), null, { portao: { brilha: 0.3 }, faixa: 0.6 });
const p4 = (c: Ctx): SaidaC => naRua(c, cam([2.83, 0.42, 1.25], [2.95, 0.13, 0.24], 38), null, { portao: { capim: 1 }, faixa: 0.6 });
export const estudio = fotosDe([{ id: "p1", t0: 0, f: p1, ...RUAP }, { id: "p2", t0: 2, f: p2, ...RUAP }, { id: "p3", t0: 4, f: p3, ...RUAP }, { id: "p4", t0: 6, f: p4, ...RUAP }] as any, 8);
export const PLANOS = [{ id: "p1", t0: 0, f: p1, ...RUAP }, { id: "p2", t0: 2, f: p2, ...RUAP }, { id: "p3", t0: 4, f: p3, ...RUAP }, { id: "p4", t0: 6, f: p4, ...RUAP }];
