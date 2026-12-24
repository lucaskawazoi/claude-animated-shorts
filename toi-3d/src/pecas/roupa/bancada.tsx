import React from "react";
import type { Peca } from "../Bancada";
import { HEROI, TURMA } from "../../elenco/gente";
import { Boneco, DOBRA, Dobras, Fila } from "./boneco";
import { HEROI_PIJAMA } from "./pijama";
import { PoteNovo } from "./Pote";
import { PECAS as nora } from "./bancada-nora";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "pote", cx: [0.27, 0.34, 0.27], nova: () => <PoteNovo p={[0, 0, 0]} /> },
  { nome: "moletom", cx: [0.62, 0.6, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  { nome: "moletom-dobra", cx: [1.9, 1.3, 0.6], c: [0, 0.68, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={HEROI} t={t} />, hoje: ({ t }) => <Dobras d={HEROI} t={t} /> },
  ...([["festa", 0], ["agacha", 1], ["torce", 2]] as [string, number][]).map(([n, i]): Peca => ({ nome: `moletom-${n}`, cx: [0.8, 0.9, 0.5], c: [0, i ? 0.52 : 0.72, 0], ry: 0.2, alto: 0.1, nova: ({ t }) => <Boneco d={HEROI} p={DOBRA[i]} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} p={DOBRA[i]} t={t} /> })),
  { nome: "pijama", cx: [0.62, 0.6, 0.5], c: [0, 0.46, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  { nome: "turma-1", cx: [1.9, 1.1, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={[TURMA[0], TURMA[1], TURMA[3], TURMA[4], TURMA[5]]} t={t} />, hoje: ({ t }) => <Fila ds={[TURMA[0], TURMA[1], TURMA[3], TURMA[4], TURMA[5]]} t={t} /> },
  { nome: "turma-2", cx: [1.9, 1.1, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={TURMA.slice(6)} t={t} />, hoje: ({ t }) => <Fila ds={TURMA.slice(6)} t={t} /> },
  ...nora,
];
