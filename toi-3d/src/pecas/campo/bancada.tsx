import React from "react";
import type { Peca } from "../Bancada";
import { Cantos, GolNovo, Gramado, Refletores } from "./gramado";
import { ArquibancadaNova } from "./arquibancada";
import { AlambradoNovo, BancoReserva, CabineNova, PlacarNovo } from "./cabine";
import { ALAMBRADO, BANCO, CABINE, LANCES, PLACAR, W } from "./planta";
import { GuardaChuva, GuardaChuvas, cascoDe } from "./guarda-chuva";
/** o campo de futebol (planta em `planta.ts`): uma linha por peça. Pode importar o desenho velho de `src/cidade` só para o «hoje» */
export const PECAS: Peca[] = [
  { nome: "golcampo", cx: [3.2, 2.6, 5], c: [0.2, 1.1, 0], alto: 0.18, ry: -1.0, luz: "rua", nova: ({ t }) => <group position={[-W, 0, 0]}><group position={[0, 0.02, 0]}><Gramado t={t} foco={[W - 1.5, 1.5]} raio={3.4} /></group><GolNovo p={[W, 0.02, 0]} t={t} bate={[0.7, 0.5, 1]} /></group> },
  { nome: "golchuva", cx: [3.2, 2.6, 5], c: [0.2, 1.1, 0], alto: 0.18, ry: -1.0, luz: "chuva", nova: ({ t }) => <group position={[-W, 0, 0]}><group position={[0, 0.02, 0]}><Gramado t={t} foco={[W - 1.5, 1.5]} raio={3.4} molhado={1} /></group><GolNovo p={[W, 0.02, 0]} t={t} molhado={1} /></group> },
  { nome: "campointeiro", cx: [58, 11, 36], c: [0, 3, 0], alto: 0.45, ry: 0.4, luz: "rua", nova: ({ t }) => <group position={[0, 0.35, 0]}><Gramado t={t} /><GolNovo p={[W, 0, 0]} t={t} /><GolNovo p={[-W, 0, 0]} lado={-1} t={t} /><Refletores liga={1} t={t} /><Cantos t={t} /></group> },
  { nome: "guardachuva", cx: [3.3, 1.1, 1.1], c: [0, 1.25, 0], alto: 0.1, ry: 0.3, nova: () => <>{[0.05, 0.55, 1, 1.4].map((a, i) => <GuardaChuva key={i} p={[-1.35 + i * 0.9, 0.9, 0]} r={[0.2, 0.3, 0.1]} k={[0, 6, 2, 4][i]} abre={a} />)}</> },
  { nome: "casco", cx: [12.5, 2.4, 11], c: [0, 1.4, 0], alto: 0.5, ry: 0.3, nova: ({ t }) => <GuardaChuvas L={cascoDe(200, 6.2, t)} molhado={1} /> },
  { nome: "arquibancada", cx: [15, 6.4, 8], c: [0, 2.5, 0], alto: 0.16, ry: 0.62, luz: "rua", nova: ({ t }) => <group position={[-17.5, 0, 24]}><ArquibancadaNova l={LANCES[0]} t={t} /></group> },
  { nome: "arquibancadachuva", cx: [15, 6.4, 8], c: [0, 2.5, 0], alto: 0.16, ry: 0.62, luz: "chuva", nova: ({ t }) => <group position={[-17.5, 0, 24]}><ArquibancadaNova l={LANCES[0]} t={t} molhado={1} /></group> },
  { nome: "cabinecampo", cx: [4.4, 3.8, 3.2], c: [0, 1.4, 0], alto: 0.06, ry: 0.42, luz: "rua", nova: ({ t }) => <group position={CABINE.p.map((v) => -v) as [number, number, number]}><CabineNova t={t} aberta={1} /></group> },
  { nome: "alambrado", cx: [4.6, 1.4, 1.4], c: [0, 0.62, 0], alto: 0.14, ry: 0.35, luz: "rua", nova: ({ t }) => <group position={[0, 0, -ALAMBRADO.z]}><AlambradoNovo t={t} /></group> },
  { nome: "placarcampo", cx: [5, 3.6, 2], c: [0, 1.4, 0], alto: -0.06, ry: 0.3, luz: "rua", nova: ({ t }) => <group position={[0, 1.2, 0]} rotation={[0, Math.PI / 2, 0]}><group position={PLACAR.map((v) => -v) as [number, number, number]}><PlacarNovo a={3} b={2} t={t} /></group></group> },
  { nome: "bancoreserva", cx: [4.6, 2, 1.6], c: [0, 0.95, 0], alto: 0.12, ry: 0.45, luz: "rua", nova: () => <group rotation={[0, Math.PI, 0]}><group position={BANCO.map((v) => -v) as [number, number, number]}><BancoReserva /></group></group> },
];
