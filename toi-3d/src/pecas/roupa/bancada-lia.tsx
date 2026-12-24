// Bancada da roupa da Lia: a de sempre, a de sempre em quatro poses e o pijama.
import React from "react";
import type { Peca } from "../Bancada";
import { LIA } from "../../elenco/gente";
import { Boneco, Dobras } from "./boneco";
import { LIA_PIJAMA } from "./lia-pijama";
/** de costas e no chão: o que o filme mostra quando ela sai correndo */
export const PECAS: Peca[] = [
  { nome: "lia-roupa", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-dobra", cx: [2.5, 0.9, 0.5], c: [0, 0.4, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={LIA} t={t} />, hoje: ({ t }) => <Dobras d={LIA} t={t} /> },
  { nome: "lia-pijama", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-costas", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <><Boneco d={LIA} x={-0.24} ry={Math.PI + 0.1} t={t} /><Boneco d={LIA_PIJAMA} x={0.24} ry={Math.PI + 0.3} t={t} /></> },
  { nome: "lia-pes", cx: [0.62, 0.2, 0.3], c: [0, 0.1, 0.03], ry: 0.2, alto: 0.3, nova: ({ t }) => <><Boneco d={LIA} x={-0.16} ry={0.35} t={t} /><Boneco d={LIA_PIJAMA} x={0.16} ry={0.35} t={t} /></> },
];
