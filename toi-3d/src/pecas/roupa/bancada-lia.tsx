// Bancada da roupa da Lia: a de sempre, a de sempre em quatro poses e o pijama.
import React from "react";
import type { Peca } from "../Bancada";
import { LIA } from "../../elenco/gente";
import { Boneco, DOBRA } from "./boneco";
import { LIA_PIJAMA } from "./lia-pijama";
/** ela é pequena: as quatro poses mais juntas que as do irmão */
const Poses: React.FC<{ t: number }> = ({ t }) => <>{DOBRA.map((p, i) => <Boneco key={i} d={LIA} x={-0.72 + i * 0.48} ry={0.12} p={p} t={t} />)}</>;
/** de costas e no chão: o que o filme mostra quando ela sai correndo */
export const PECAS: Peca[] = [
  { nome: "lia-roupa", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-dobra", cx: [1.18, 0.9, 0.5], c: [0, 0.42, 0], ry: 0.04, alto: 0.08, nova: Poses, hoje: Poses },
  { nome: "lia-pijama", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-costas", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <><Boneco d={LIA} x={-0.24} ry={Math.PI + 0.1} t={t} /><Boneco d={LIA_PIJAMA} x={0.24} ry={Math.PI + 0.3} t={t} /></> },
  { nome: "lia-pes", cx: [0.3, 0.2, 0.3], c: [0, 0.12, 0.03], ry: 0.2, alto: 0.24, nova: ({ t }) => <><Boneco d={LIA} x={-0.16} ry={0.35} t={t} /><Boneco d={LIA_PIJAMA} x={0.16} ry={0.35} t={t} /></> },
];
