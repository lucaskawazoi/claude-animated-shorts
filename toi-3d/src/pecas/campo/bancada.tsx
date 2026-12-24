import React from "react";
import type { Peca } from "../Bancada";
import { Cantos, GolNovo, Gramado, Refletores } from "./gramado";
import { W } from "./planta";
import { GuardaChuva, GuardaChuvas, cascoDe } from "./guarda-chuva";
/** o campo de futebol (planta em `planta.ts`): uma linha por peça. Pode importar o desenho velho de `src/cidade` só para o «hoje» */
export const PECAS: Peca[] = [
  { nome: "golcampo", cx: [3.2, 2.6, 5], c: [0.2, 1.1, 0], alto: 0.18, ry: -1.0, luz: "rua", nova: ({ t }) => <group position={[-W, 0, 0]}><group position={[0, 0.02, 0]}><Gramado t={t} foco={[W - 1.5, 1.5]} raio={3.4} /></group><GolNovo p={[W, 0.02, 0]} t={t} bate={[0.7, 0.5, 1]} /></group> },
  { nome: "golchuva", cx: [3.2, 2.6, 5], c: [0.2, 1.1, 0], alto: 0.18, ry: -1.0, luz: "chuva", nova: ({ t }) => <group position={[-W, 0, 0]}><group position={[0, 0.02, 0]}><Gramado t={t} foco={[W - 1.5, 1.5]} raio={3.4} molhado={1} /></group><GolNovo p={[W, 0.02, 0]} t={t} molhado={1} /></group> },
  { nome: "campointeiro", cx: [58, 11, 36], c: [0, 3, 0], alto: 0.45, ry: 0.4, luz: "rua", nova: ({ t }) => <group position={[0, 0.02, 0]}><Gramado t={t} /><GolNovo p={[W, 0, 0]} t={t} /><GolNovo p={[-W, 0, 0]} lado={-1} t={t} /><Refletores liga={1} t={t} /><Cantos t={t} /></group> },
  { nome: "guardachuva", cx: [3.3, 1.1, 1.1], c: [0, 1.25, 0], alto: 0.1, ry: 0.3, nova: () => <>{[0.05, 0.55, 1, 1.4].map((a, i) => <GuardaChuva key={i} p={[-1.35 + i * 0.9, 0.9, 0]} r={[0.2, 0.3, 0.1]} k={[0, 6, 2, 4][i]} abre={a} />)}</> },
  { nome: "casco", cx: [12.5, 2.4, 11], c: [0, 1.4, 0], alto: 0.5, ry: 0.3, nova: ({ t }) => <GuardaChuvas L={cascoDe(200, 6.2, t)} molhado={1} /> },
];
