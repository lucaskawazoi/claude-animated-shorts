// Os quatro rivais na bancada: em fila com o herói (altura e sombra), um por um de frente, de lado e de costas, as miudezas de perto e as quatro poses.
import React from "react";
import type { Def, PoseP } from "../../v4/atuar";
import type { V3 } from "../../v4/num";
import { HEROI } from "../../elenco/gente";
import type { Peca } from "../Bancada";
import { Boneco, Dobras } from "./boneco";
import * as R from "./rivais";

const L: { d: Def; n: string; h: number; w: number }[] = [{ d: R.CAIO, n: "caio", h: 1.72, w: 1.0 }, { d: R.BRENO, n: "breno", h: 1.76, w: 0.9 }, { d: R.TADEU, n: "tadeu", h: 1.66, w: 0.8 }, { d: R.IRIS, n: "iris", h: 1.44, w: 0.9 }];
const pose = (n: string): PoseP[] => [(R.POSTURA as Record<string, PoseP>)[n] ?? {}];
const um = (nome: string, d: Def, n: string, cx: V3, c: V3, ry?: number, cam = 0.22): Peca => ({ nome, cx, c, ry: cam, alto: 0.1, nova: ({ t }) => <Boneco d={d} t={t} p={pose(n)} {...(ry === undefined ? {} : { ry })} /> });
export const PECAS: Peca[] = [
  { nome: "rivais", cx: [3.4, 1.9, 0.6], c: [0, 0.84, 0], ry: 0.06, alto: 0.06, nova: ({ t }) => <>{[...L.map((q) => q.d), HEROI].map((d, i, a) => <Boneco key={d.id} d={d} x={(i - (a.length - 1) / 2) * 0.98} ry={0.08} p={pose(d.id)} t={t} />)}</> },
  ...L.flatMap(({ d, n, h, w }): Peca[] => [
    um(n, d, n, [w, h, 0.5], [0, h * 0.49, 0], 0.12), um(`${n}-lado`, d, n, [w, h, 0.5], [0, h * 0.49, 0], 1.3), um(`${n}-costas`, d, n, [w, h, 0.5], [0, h * 0.49, 0], Math.PI + 0.25),
    um(`${n}-peito`, d, n, [0.62, 0.6, 0.5], [0, h * 0.44, 0], 0.05, 0.12), um(`${n}-perna`, d, n, [0.5, 0.42, 0.4], [0, 0.2, 0], 0.05, 0.12),
    { nome: `${n}-dobra`, cx: [2.1, h * 1.12, 0.6], c: [0, h * 0.52, 0], ry: 0.1, alto: 0.08, nova: ({ t }) => <Dobras d={d} t={t} /> },
  ]),
];
