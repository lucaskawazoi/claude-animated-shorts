import React from "react";
import type { Peca } from "../Bancada";
import { GIL, NORA } from "../../elenco/gente";
import { Boneco, DOBRA } from "./boneco";
const costas = Math.PI + 0.3;
export const PECAS: Peca[] = [
  { nome: "gil-roupa", cx: [0.7, 0.78, 0.5], c: [0, 0.98, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} t={t} />, hoje: ({ t }) => <Boneco d={GIL} t={t} /> },
  { nome: "gil-costas", cx: [0.7, 0.78, 0.5], c: [0, 0.98, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} ry={costas} t={t} />, hoje: ({ t }) => <Boneco d={GIL} ry={costas} t={t} /> },
  { nome: "gil-perna", cx: [0.6, 0.66, 0.4], c: [0, 0.36, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={GIL} t={t} />, hoje: ({ t }) => <Boneco d={GIL} t={t} /> },
  { nome: "nora-roupa", cx: [0.72, 0.68, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={NORA} t={t} />, hoje: ({ t }) => <Boneco d={NORA} t={t} /> },
  { nome: "nora-costas", cx: [0.72, 0.68, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={NORA} ry={costas} t={t} />, hoje: ({ t }) => <Boneco d={NORA} ry={costas} t={t} /> },
  { nome: "gil-nora-dobra", cx: [3.0, 1.75, 0.6], c: [0, 0.86, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <>{DOBRA.map((p, i) => <React.Fragment key={i}><Boneco d={i % 2 ? NORA : GIL} x={-1.2 + i * 0.8} ry={0.15} p={p} t={t} /></React.Fragment>)}</>, hoje: ({ t }) => <>{DOBRA.map((p, i) => <React.Fragment key={i}><Boneco d={i % 2 ? NORA : GIL} x={-1.2 + i * 0.8} ry={0.15} p={p} t={t} /></React.Fragment>)}</> },
];
