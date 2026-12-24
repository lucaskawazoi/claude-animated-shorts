// Bancada da roupa da Lia: a de sempre, a de sempre em quatro poses e o pijama.
import React from "react";
import type { Peca } from "../Bancada";
import { LIA } from "../../elenco/gente";
import { Boneco, Dobras } from "./boneco";
import { LIA_PIJAMA } from "./lia-pijama";
export const PECAS: Peca[] = [
  { nome: "lia-roupa", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-dobra", cx: [2.5, 0.9, 0.5], c: [0, 0.4, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={LIA} t={t} />, hoje: ({ t }) => <Dobras d={LIA} t={t} /> },
  { nome: "lia-pijama", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
];
