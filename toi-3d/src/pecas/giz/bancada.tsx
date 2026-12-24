import React from "react";
import type { Peca } from "../Bancada";
import { Caixa } from "../formas";
import { Apagador, Calha, Estrela, Gangorra, GizGrande } from "./index";
const M = () => <group position={[0, 0.02, 0]}><Calha t={0} /></group>;
const D = () => <><GizGrande p={[-0.3, 0, -0.28]} ry={0.2} L={1.0} papel i={1} /><GizGrande p={[0.28, 0, 0.18]} ry={-0.3} L={0.8} c="#8fd6ff" i={6} /></>;
const A = () => <Apagador p={[0, 0, 0]} />;
const Gg = () => <group position={[0, -0.6, -0.46]}><Caixa s={[0.76, 0.045, 0.5]} p={[0, 0.655, 0.46]} rd={0.012} m="madeira" c="#d99a52" /><Gangorra a={0.06} /></group>;
const E = () => <><Caixa s={[0.09, 0.0016, 0.07]} p={[0, 0.0008, 0]} rd={0.0005} m="papel" c="#fffaf0" /><Estrela p={[-0.012, 0.0028, 0.004]} r={[-Math.PI / 2, 0, 0.16]} s={0.02} /><Estrela p={[0.026, 0.0028, -0.006]} r={[-Math.PI / 2, 0, -0.22]} s={0.0185} i={3} /></>;
/** a calha com a caixa do enquadramento do filme; o giz com e sem papel; o apagador; a gangorra num tampo; a estrela no papel. Com a câmera do filme de verdade: estudio.tsx */
export const PECAS: Peca[] = [
  { nome: "giz-calha", cx: [4, 2, 2], c: [0, 0.75, -0.6], ry: 0.12, alto: 0.2, hoje: M, nova: M },
  { nome: "giz-giz", cx: [1.5, 0.3, 0.9], c: [0, 0.14, -0.05], ry: 0.35, alto: 0.32, hoje: D, nova: D },
  { nome: "giz-apagador", cx: [1.25, 0.51, 0.62], c: [0, 0.25, 0], ry: 0.4, alto: 0.3, hoje: A, nova: A },
  { nome: "giz-gangorra", cx: [3.4, 0.4, 0.8], c: [0, 0.2, 0], ry: 0.2, alto: 0.3, hoje: Gg, nova: Gg },
  { nome: "giz-estrela", cx: [0.075, 0.01, 0.05], c: [0.006, 0.004, 0], ry: 0.15, alto: 0.95, hoje: E, nova: E },
];
