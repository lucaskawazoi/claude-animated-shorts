import React from "react";
import type { Peca } from "../Bancada";
import { GIL, NORA } from "../../elenco/gente";
import type { PoseP } from "../../v4/atuar";
import { F } from "../../v4/atuar";
import { Boneco, DOBRA } from "./boneco";
const costas = Math.PI + 0.3;
const POSES: [string, PoseP[]][] = [["festa", DOBRA[0]], ["agacha", DOBRA[1]], ["torce", DOBRA[2]], ["soco", [F.determinado, { cy: 0.35, cp: 0.12, m0: [-0.05, -0.1, 0.35], m1: [-0.15, 0.1, 0.95], h0: "punho", h1: "punho", f0: [0.05, 0, 0.25], f1: [0.1, 0, -0.25] }]]];
export const PECAS: Peca[] = [
  { nome: "gil-roupa", cx: [0.7, 0.78, 0.5], c: [0, 0.98, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} t={t} />, hoje: ({ t }) => <Boneco d={GIL} t={t} /> },
  { nome: "gil-costas", cx: [0.7, 0.78, 0.5], c: [0, 0.98, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} ry={costas} t={t} />, hoje: ({ t }) => <Boneco d={GIL} ry={costas} t={t} /> },
  { nome: "gil-perna", cx: [0.6, 0.66, 0.4], c: [0, 0.36, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} t={t} />, hoje: ({ t }) => <Boneco d={GIL} t={t} /> },
  { nome: "nora-roupa", cx: [0.72, 0.68, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={NORA} t={t} />, hoje: ({ t }) => <Boneco d={NORA} t={t} /> },
  { nome: "nora-costas", cx: [0.72, 0.68, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={NORA} ry={costas} t={t} />, hoje: ({ t }) => <Boneco d={NORA} ry={costas} t={t} /> },
  ...([["gil", GIL, 0.86], ["nora", NORA, 0.56]] as const).flatMap(([n, d, y]) => POSES.map(([k, p], i): Peca => ({ nome: `${n}-${k}`, cx: [0.95, 0.95, 0.5], c: [0, y + [0.12, -0.06, 0, 0][i], 0], ry: 0.35, alto: 0.1, nova: ({ t }) => <Boneco d={d} p={p} t={t} />, hoje: ({ t }) => <Boneco d={d} p={p} t={t} /> }))),
  { nome: "gil-nora-dobra", cx: [3.0, 1.75, 0.6], c: [0, 0.86, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <>{DOBRA.map((p, i) => <React.Fragment key={i}><Boneco d={i % 2 ? NORA : GIL} x={-1.2 + i * 0.8} ry={0.15} p={p} t={t} /></React.Fragment>)}</>, hoje: ({ t }) => <>{DOBRA.map((p, i) => <React.Fragment key={i}><Boneco d={i % 2 ? NORA : GIL} x={-1.2 + i * 0.8} ry={0.15} p={p} t={t} /></React.Fragment>)}</> },
];
