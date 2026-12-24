import React from "react";
import type { Peca } from "../Bancada";
import { HEROI } from "../../elenco/gente";
import { Boneco, Dobras } from "./boneco";
import { HEROI_PIJAMA } from "./pijama";
import { PoteNovo } from "./Pote";
import { PECAS as nora } from "./bancada-nora";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "pote", cx: [0.27, 0.34, 0.27], nova: () => <PoteNovo p={[0, 0, 0]} /> },
  { nome: "moletom", cx: [0.62, 0.6, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  { nome: "moletom-dobra", cx: [3.0, 1.3, 0.6], c: [0, 0.68, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={HEROI} t={t} />, hoje: ({ t }) => <Dobras d={HEROI} t={t} /> },
  { nome: "pijama", cx: [0.62, 0.6, 0.5], c: [0, 0.46, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  ...nora,
];
