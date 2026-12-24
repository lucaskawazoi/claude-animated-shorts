import React from "react";
import type { Peca } from "../Bancada";
import { CARAS, Cara, Saco } from "./saco";
import { FilaDeLampioes, Lampiao, Tipo } from "./lampiao";
const E = 0.56; // o tamanho da cabeça dele no filme
const DE: React.FC<{ cara: Cara; t: number; ry?: number; r?: [number, number, number]; y?: number; seed?: number; solto?: boolean; sopro?: number }> = ({ ry = 0, r, y = 0.345, ...s }) => <group position={[0, y, 0]} rotation={r ?? [0, ry, 0]} scale={E}><Saco {...s} ppu={760} /></group>;
const LP = (tipo: Tipo, seed: number, cor?: string, senha?: number): React.FC<{ t: number }> => ({ t }) => <Lampiao p={[0, 0.32, 0]} cam={[0.4, 0.5, 1.2]} t={t} seed={seed} tipo={tipo} cor={cor} senha={senha} luz={1} halo={0.55} />;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const LAMPIAO: Peca[] = [
  { nome: "saco-cara", cx: [0.66, 0.86, 0.62], c: [0, 0.4, 0], ry: 0.28, alto: 0.1, nova: ({ t }) => <DE cara={CARAS.torto} t={t} /> },
  { nome: "saco-costas", cx: [0.66, 0.86, 0.62], c: [0, 0.4, 0], ry: 0.45, alto: 0.3, nova: ({ t }) => <DE cara={CARAS.comum} t={t} ry={Math.PI} seed={2} /> },
  { nome: "saco-lado", cx: [0.66, 0.86, 0.62], c: [0, 0.4, 0], ry: 1.25, alto: 0.14, nova: ({ t }) => <DE cara={CARAS.torto} t={t} /> },
  { nome: "saco-cima", cx: [0.66, 0.7, 0.62], c: [0, 0.5, 0], ry: 0.35, alto: 0.95, nova: ({ t }) => <DE cara={{ ...CARAS.torto, vazio: true }} t={t} solto /> },
  { nome: "saco-voando", cx: [0.72, 0.8, 0.7], c: [0, 0.62, 0], ry: 0.2, alto: 0.05, nova: ({ t }) => <DE cara={{ ...CARAS.torto, vazio: true }} t={t} seed={3} solto sopro={0.8} y={0.62} r={[-0.5, 0.35, 0.3]} /> },
  { nome: "saco-modelos", cx: [2.6, 1.8, 0.8], c: [0, 0.9, 0], ry: 0.12, alto: 0.12, nova: ({ t }) => <>{[0, 1, 2, 3, 4, 5].map((i) => <group key={i} position={[(i % 3) * 0.86 - 0.86, i < 3 ? 1.32 : 0.42, 0]} rotation={[0, -0.25 + 0.2 * (i % 3), 0]} scale={E}><Saco cara={Object.values(CARAS)[[0, 4, 5, 6, 7, 8][i]]} t={t} seed={i + 1} modelo={i} /></group>)}</> },
  { nome: "lampiao", cx: [0.17, 0.34, 0.17], c: [0, 0.165, 0], ry: 0.35, alto: 0.16, luz: "noite", nova: LP("querosene", 0, undefined, 23) },
  { nome: "lampiao-pote", cx: [0.17, 0.34, 0.17], c: [0, 0.165, 0], ry: 0.25, alto: 0.2, luz: "noite", nova: LP("pote", 2) },
  { nome: "lampiao-papel", cx: [0.17, 0.34, 0.17], c: [0, 0.165, 0], ry: 0.4, alto: 0.2, luz: "noite", nova: LP("papel", 4, "#d8412c") },
  { nome: "lampiao-lata", cx: [0.17, 0.34, 0.17], c: [0, 0.165, 0], ry: 0.35, alto: 0.16, luz: "noite", nova: LP("lata", 7) },
  { nome: "lampiao-farol", cx: [0.17, 0.34, 0.17], c: [0, 0.165, 0], ry: 0.6, alto: 0.12, luz: "noite", nova: LP("farol", 9) },
  { nome: "lampiao-fila", cx: [2.2, 1.2, 1.2], c: [0, 0.6, 0], ry: 0.2, alto: 0.1, luz: "noite", nova: ({ t }) => <FilaDeLampioes t={t} cam={[0.6, 0.9, 4]} halo={0.4} q={Array.from({ length: 30 }, (_, i) => [[(i % 10) * 0.23 - 1.05, 0.36 + Math.floor(i / 10) * 0.4, -0.2 * Math.floor(i / 10)], i, i])} /> },
  { nome: "saco-caras", cx: [3.9, 1.7, 0.6], c: [0, 0.86, 0], ry: 0, alto: 0.02, nova: ({ t }) => <>{Object.values(CARAS).map((c, i) => <group key={i} position={[(i % 5) * 0.8 - 1.6, i < 5 ? 0.86 : 0, 0]}><DE cara={c} t={t} seed={i} /></group>)}</> },
];
