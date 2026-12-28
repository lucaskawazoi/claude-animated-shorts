import React from "react";
import type { Peca } from "../Bancada";
import { Caixa } from "../formas";
import { Apagador, Calha, Estrela, Gangorra, GizGrande } from "./index";
import { RiscoGiz, pontaRisco } from "./risco";
const M = () => <group position={[0, 0.02, 0]}><Calha t={0} /></group>;
const D = () => <><GizGrande p={[-0.3, 0, -0.28]} ry={0.2} L={1.0} papel i={1} /><GizGrande p={[0.28, 0, 0.18]} ry={-0.3} L={0.8} c="#8fd6ff" i={6} /></>;
const A = () => <Apagador p={[0, 0, 0]} />;
const Gg = () => <group position={[0, -0.6, -0.46]}><Caixa s={[0.76, 0.045, 0.5]} p={[0, 0.655, 0.46]} rd={0.012} m="madeira" c="#d99a52" /><Gangorra a={0.06} /></group>;
const E = () => <><Caixa s={[0.09, 0.0016, 0.07]} p={[0, 0.0008, 0]} rd={0.0005} m="papel" c="#fffaf0" /><Estrela p={[-0.012, 0.0028, 0.004]} r={[-Math.PI / 2, 0, 0.16]} s={0.02} /><Estrela p={[0.026, 0.0028, -0.006]} r={[-Math.PI / 2, 0, -0.22]} s={0.0185} i={3} /></>;
const PR = pontaRisco([-0.5, 0.01, 0.05], [0.5, 0.01, 0.02], 0.6, 1);
const R = () => <><Caixa s={[1.6, 0.02, 1]} m="asfalto" c="#6d6a7c" /><Caixa s={[1.6, 0.021, 0.5]} p={[0, 0, 0.42]} m="taco" c="#c8894e" /><RiscoGiz de={[-0.5, 0.01, -0.28]} ate={[0.5, 0.01, -0.3]} /><RiscoGiz de={[-0.5, 0.01, 0.05]} ate={[0.5, 0.01, 0.02]} u={0.6} sem={1} c="#ffe06a" /><group position={PR} rotation={[0, 0.5, 0.75]}><GizGrande p={[0.06, -0.03, 0]} L={0.12} r={0.03} c="#ffe06a" po={false} /></group><RiscoGiz de={[-0.5, 0.0112, 0.36]} ate={[0.5, 0.0112, 0.32]} sem={2} /><RiscoGiz de={[-0.5, 0.0112, 0.56]} ate={[0.5, 0.0112, 0.54]} sem={3} apaga={0.9} /></>;
/** a calha com a caixa do enquadramento do filme; o giz com e sem papel; o apagador; a gangorra num tampo; a estrela no papel. Com a câmera do filme de verdade: estudio.tsx */
export const PECAS: Peca[] = [
  { nome: "giz-calha", cx: [4, 2, 2], c: [0, 0.75, -0.6], ry: 0.12, alto: 0.2, hoje: M, nova: M },
  { nome: "giz-giz", cx: [1.5, 0.3, 0.9], c: [0, 0.14, -0.05], ry: 0.35, alto: 0.32, hoje: D, nova: D },
  { nome: "giz-apagador", cx: [1.25, 0.51, 0.62], c: [0, 0.25, 0], ry: 0.4, alto: 0.3, hoje: A, nova: A },
  { nome: "giz-gangorra", cx: [3.4, 0.4, 0.8], c: [0, 0.2, 0], ry: 0.2, alto: 0.3, hoje: Gg, nova: Gg },
  { nome: "giz-estrela", cx: [0.075, 0.01, 0.05], c: [0.006, 0.004, 0], ry: 0.15, alto: 0.95, hoje: E, nova: E },
  { nome: "giz-risco", cx: [1.6, 0.2, 1], c: [0, 0.02, 0.05], ry: 0.15, alto: 0.6, luz: "rua", nova: R },
];
