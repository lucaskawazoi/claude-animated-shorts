import React from "react";
import type { Peca } from "../Bancada";
import { NaMao } from "../arte";
import { Chapeu, Corneta } from "./festa";
const PI = Math.PI;
/** `t0..t2` = um chapéu de cada cor de frente; `boca` = deitado, com o avesso à vista; `mao` = com o contorno de coisa segurada */
export const PECAS: Peca[] = [
  { nome: "chapeu0", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: 0.2, alto: 0.12, hoje: () => <Chapeu cor={0} />, nova: () => <Chapeu cor={0} /> },
  { nome: "chapeu1", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: 0.1, alto: 0.12, hoje: () => <Chapeu cor={1} />, nova: () => <Chapeu cor={1} /> },
  { nome: "chapeu2", cx: [0.3, 0.4, 0.3], c: [0, 0.29, 0], ry: -0.1, alto: 0.12, hoje: () => <Chapeu cor={2} />, nova: () => <Chapeu cor={2} /> },
  { nome: "chapeu-emenda", cx: [0.24, 0.2, 0.24], c: [-0.06, 0.12, 0.08], ry: -0.75, alto: 0.1, nova: () => <Chapeu cor={0} /> },
  { nome: "chapeu-boca", cx: [0.42, 0.4, 0.42], c: [0, 0.18, 0.1], ry: 0.35, alto: 0.25, nova: () => <Chapeu cor={0} p={[0, 0.17, 0.2]} r={[-PI / 2 - 0.33, 0, 0]} /> },
  { nome: "chapeus", cx: [0.85, 0.6, 0.5], c: [0, 0.27, 0], ry: 0.1, alto: 0.25, hoje: () => <><Chapeu p={[-0.42, 0, 0]} cor={0} /><Chapeu p={[0, 0, -0.1]} cor={1} /><Chapeu p={[0.42, 0, 0]} cor={2} /></>, nova: () => <><Chapeu p={[-0.42, 0, 0]} cor={0} /><Chapeu p={[0, 0, -0.1]} cor={1} /><Chapeu p={[0.42, 0, 0]} cor={2} /></> },
  { nome: "chapeu-mao", cx: [0.42, 0.42, 0.3], c: [0, 0.07, 0], ry: 0.1, alto: 0.1, parede: true, nova: () => <NaMao><Chapeu p={[-0.18, 0, 0]} s={0.4} cor={0} elastico /><Corneta p={[0.12, 0.1, 0]} s={0.4} r={[0, 0.9, 0]} cor={0} abre={0.55} /><Corneta p={[0.12, -0.1, 0]} s={0.4} r={[0, 0.9, 0]} cor={2} /></NaMao> },
  { nome: "cornetas", cx: [0.27, 0.2, 0.25], c: [0.0, 0.06, 0.0], ry: 0.0, alto: 0.42, nova: () => <><Corneta p={[-0.21, 0.02, 0.13]} r={[0, 1.2, 0]} cor={0} abre={0} /><Corneta p={[-0.2, 0.045, -0.0]} r={[-0.04, PI / 2 - 0.1, 0]} cor={1} abre={0.55} /><Corneta p={[-0.22, 0.09, -0.13]} r={[-0.05, PI / 2 - 0.03, 0]} cor={2} abre={1} /><Corneta p={[0.05, 0.02, 0.12]} r={[0, PI / 2 + 0.5, 0]} cor={2} abre={0} /></> },
  { nome: "corneta0", cx: [0.09, 0.08, 0.09], c: [0.045, 0.035, 0], ry: 0.1, alto: 0.35, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2 - 0.35, 0]} cor={0} /> },
  { nome: "corneta1", cx: [0.09, 0.08, 0.09], c: [0.045, 0.035, 0], ry: 0.1, alto: 0.35, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2 - 0.35, 0]} cor={1} /> },
  { nome: "p-rolo", cx: [0.07, 0.06, 0.05], c: [0.06, 0.05, 0], ry: 0.0, alto: 0.12, nova: () => <Corneta p={[-0.03, 0.02, 0]} r={[0, PI / 2, 0]} cor={0} /> },
  { nome: "p-dentes", cx: [0.035, 0.03, 0.035], c: [-0.022, 0.028, 0], ry: -0.35, alto: 0.55, nova: () => <Corneta p={[-0.04, 0.02, 0]} r={[0, PI / 2, 0]} cor={0} /> },
  { nome: "p-lingua", cx: [0.1, 0.05, 0.05], c: [0.14, 0.03, 0], ry: 0.1, alto: 0.5, nova: () => <Corneta p={[0, 0.035, 0]} r={[-0.05, PI / 2, 0]} cor={0} abre={0.8} /> },
  { nome: "p-pena", cx: [0.09, 0.07, 0.06], c: [0.4, 0.05, 0], ry: 0.1, alto: 0.4, nova: () => <Corneta p={[0, 0.06, 0]} r={[-0.05, PI / 2, 0]} cor={2} abre={1} /> },
  { nome: "p-brigadeiro", cx: [0.1, 0.09, 0.05], c: [0.075, 0.045, 0.165], ry: 0.4, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-durex", cx: [0.12, 0.09, 0.05], c: [0.165, 0.045, 0.08], ry: 1.1, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-grampo", cx: [0.1, 0.09, 0.05], c: [-0.155, 0.05, 0.1], ry: -0.95, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-no", cx: [0.06, 0.06, 0.05], c: [-0.185, 0.028, 0.01], ry: -1.3, alto: 0.12, nova: () => <Chapeu cor={0} /> },
  { nome: "p-pom0", cx: [0.17, 0.17, 0.1], c: [0, 0.48, 0], ry: 0.2, alto: 0.05, nova: () => <Chapeu cor={0} /> },
  { nome: "p-pom1", cx: [0.17, 0.17, 0.1], c: [0, 0.48, 0], ry: 0.2, alto: 0.05, nova: () => <Chapeu cor={1} /> },
  { nome: "p-poca", cx: [0.24, 0.2, 0.1], c: [-0.04, 0.1, 0.15], ry: -0.3, alto: 0.12, nova: () => <Chapeu cor={1} /> },
  { nome: "p-estrela", cx: [0.24, 0.2, 0.1], c: [0.02, 0.15, 0.13], ry: 0.15, alto: 0.12, nova: () => <Chapeu cor={2} /> },
];
