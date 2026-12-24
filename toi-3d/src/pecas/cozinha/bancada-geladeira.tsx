import React from "react";
import type { Peca } from "../Bancada";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM } from "../../v4/malha";
import { Geladeira, PUDIM_P, Pinguim, Pudim } from "./geladeira";

/** o desenho velho (tp7/casa7.tsx, `Cozinha7`), na origem da peça */
const Velha: React.FC = () => <><Cx s={[0.78, 1.72, 0.62]} p={[0, 0.88, 0]} c="#9adfc8" rd={0.09} mk="body" /><Cx s={[0.79, 0.02, 0.02]} p={[0, 1.22, 0.315]} c="#5fae98" rd={0.004} noOl /><Seg a={[-0.3, 1.32, 0.35]} b={[-0.3, 1.6, 0.35]} r={0.018} c="#e6eefa" /><Seg a={[-0.3, 0.9, 0.35]} b={[-0.3, 1.14, 0.35]} r={0.018} c="#e6eefa" />{([[0.06, 1.46, 0.05], [-0.03, 1.0, -0.08], [0.18, 0.74, 0.1]] as const).map(([x, y, r], k) => <group key={k} position={[x, y, 0.322]} rotation={[0, 0, r]}><TM geo={GEO.sphL} c={["#fffdf4", "#eaf6ff", "#fff0f4"][k]} s={[0.3, 0.22, 0.002]} noOl /><TM geo={GEO.sphL} c={["#e8604f", "#4d78d8", "#48a96a"][k]} p={[0, 0.095, 0.01]} s={[0.04, 0.04, 0.02]} ol={0.6} /></group>)}</>;
const N = (a: Partial<React.ComponentProps<typeof Geladeira>> = {}) => { const C: React.FC<{ t: number }> = ({ t }) => <Geladeira t={t} {...a} />; return C; };
export const PECAS: Peca[] = [
  { nome: "geladeira", cx: [0.78, 1.95, 0.62], c: [0, 0.98, 0], ry: -0.42, alto: 0.14, nova: N(), hoje: Velha },
  { nome: "geladeira-aberta", cx: [1.1, 1.9, 0.9], c: [0.08, 0.92, 0.1], ry: -0.3, alto: 0.12, nova: N({ abre: 0.8, abreCong: 0.62 }), hoje: Velha },
  { nome: "gel-puxador", cx: [0.24, 0.42, 0.1], c: [-0.24, 1.06, 0.32], ry: -0.35, alto: 0.1, nova: N() },
  { nome: "gel-pe", cx: [0.4, 0.3, 0.2], c: [-0.26, 0.13, 0.24], ry: -0.55, alto: 0.12, nova: N() },
  { nome: "gel-topo", cx: [0.6, 0.42, 0.4], c: [-0.02, 1.78, 0.1], ry: -0.3, alto: 0.12, nova: N() },
  { nome: "gel-papel", cx: [0.6, 0.5, 0.2], c: [0.1, 0.98, 0.32], ry: 0.3, alto: 0.05, nova: N() },
  { nome: "gel-lado", cx: [0.4, 0.7, 0.62], c: [0.3, 1.25, 0.2], ry: 1.1, alto: 0.1, nova: N() },
  { nome: "gel-dentro", cx: [0.7, 0.7, 0.4], c: [0, 0.72, 0.1], ry: -0.12, alto: 0.1, nova: N({ abre: 0.95 }) },
  { nome: "pudim", cx: [0.24, 0.1, 0.24], nova: () => <Pudim ry={0.4} /> },
  { nome: "pinguim", cx: [0.15, 0.24, 0.15], nova: () => <Pinguim /> },
];
void PUDIM_P;
