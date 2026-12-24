import React from "react";
import type { Peca } from "../Bancada";
import { CARAS, Cara, Saco } from "./saco";
const E = 0.56; // o tamanho da cabeça dele no filme
const DE: React.FC<{ cara: Cara; t: number; ry?: number; r?: [number, number, number]; y?: number; seed?: number; solto?: boolean; sopro?: number }> = ({ ry = 0, r, y = 0.345, ...s }) => <group position={[0, y, 0]} rotation={r ?? [0, ry, 0]} scale={E}><Saco {...s} ppu={760} /></group>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const LAMPIAO: Peca[] = [
  { nome: "saco-cara", cx: [0.66, 0.86, 0.62], c: [0, 0.4, 0], ry: 0.28, alto: 0.1, nova: ({ t }) => <DE cara={CARAS.torto} t={t} /> },
  { nome: "saco-costas", cx: [0.66, 0.86, 0.62], c: [0, 0.4, 0], ry: 0.45, alto: 0.3, nova: ({ t }) => <DE cara={CARAS.comum} t={t} ry={Math.PI} seed={2} /> },
  { nome: "saco-voando", cx: [0.72, 0.8, 0.7], c: [0, 0.62, 0], ry: 0.2, alto: 0.05, nova: ({ t }) => <DE cara={{ ...CARAS.torto, vazio: true }} t={t} seed={3} solto sopro={0.8} y={0.62} r={[-0.5, 0.35, 0.3]} /> },
  { nome: "saco-caras", cx: [3.9, 1.7, 0.6], c: [0, 0.86, 0], ry: 0, alto: 0.02, nova: ({ t }) => <>{Object.values(CARAS).map((c, i) => <group key={i} position={[(i % 5) * 0.8 - 1.6, i < 5 ? 0.86 : 0, 0]}><DE cara={c} t={t} seed={i} /></group>)}</> },
];
