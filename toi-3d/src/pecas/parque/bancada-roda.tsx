import React from "react";
import type { Peca } from "../Bancada";
import { Gondola, Gondolas, RODA_M, RodaAro } from "./roda";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const RODA: Peca[] = [
  { nome: "gondola", cx: [1.8, 2.45, 1.6], c: [0, 1.32, 0], ry: 0.6, nova: ({ t }) => <Gondola n={0} t={t} p={[0, 2.08, 0]} />, luz: "noite" },
  { nome: "roda-aro", cx: [22, 22, 3], c: [0, RODA_M.HUB, 0], ry: 0.4, alto: 0.02, nova: ({ t }) => <><group position={[0, RODA_M.HUB, 0]}><RodaAro t={t} /></group><Gondolas t={t} /></>, luz: "noite" },
];
void React;
