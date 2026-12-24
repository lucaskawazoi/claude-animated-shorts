// PROVA DAS CARETAS (composição CARETAS): cara esperta parada → salto em 2 quadros → segura 16 → volta em 4, como se nada fosse. Regra: `arte-primeiro/heroi/CARETAS-QUANDO.md`.
import React from "react";
import { Cam, Ctx, Filme, Saida, Vivo } from "../v4/palco";
import { F, seq } from "../v4/atuar";
import type { PoseP } from "../v4/atuar";
import { V3 } from "../v4/num";
import { Sol } from "../v4/luz";
import { poeArte } from "../pecas/arte";
import * as G from "./gente";
import { POSES } from "./rosto/caretas";
export const CADA = 1.28;
const CALMO: PoseP = { ...F.neutro, m0: [0.14, -0.94, 0.1], m1: [0.2, -0.7, 0.3], h0: "solta", h1: "punho" }, OLHA: PoseP[] = [{ gx: 0.5, gy: -0.2, ny: 0.18 }, { gx: -0.5, ny: -0.16 }, { gx: 0.2, gy: 0.4 }, { gx: 0.4, gy: -0.5, np: 0.1 }];
const D = G.HEROI, cena = (k: string, i: number) => (c: Ctx): Saida => { const cam: Cam = { p: [0, 0.08, 9.4], l: [0, 0.08, 0], fov: 15 }, y = 0.42 - (D.foot + D.leg * 0.95 + D.torso + 0.48 * D.headK + D.neck), calmo = { ...CALMO, ...OLHA[i % 4] };
  return { arte: 2, cam, luz: <Sol alvo={[0, 0, 0]} r={1.8} />, faixa: 60, boke: 0, ao: 0.1, vin: 0, nos: (<><mesh position={[0, 0, -4]}><planeGeometry args={[60, 40]} /><meshBasicMaterial color={["#8fd3c8", "#ffd27a", "#b9a6f0", "#ff9d84"][i % 4]} /></mesh><Vivo d={D} at={(u) => ({ p: seq(u, [[0, calmo], [0.36, POSES[k], 0.08, "back"], [1.0, { ...calmo, ct: k, cf: 0 }, 0.16, "out"]] as Parameters<typeof seq>[1]), w: { pos: [0, y, 0] as V3, ry: 0, k: 1 } })} t={c.tt} t0={0} cam={cam.p} q={1100} seed={3} vida={0.3} /></>) }; };
export const NOMES = Object.keys(POSES);
export const CaretasFilme: React.FC<{ leve?: boolean }> = (p) => { poeArte(2); return <Filme planos={NOMES.map((k, i) => ({ id: `careta-${k}`, t0: i * CADA, f: cena(k, i) }))} fim={NOMES.length * CADA} {...p} />; };
