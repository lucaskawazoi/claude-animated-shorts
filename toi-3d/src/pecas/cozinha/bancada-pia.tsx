import React from "react";
import type { Peca } from "../Bancada";
import { GEO, TM } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
import { Fundo } from "./bancada-janela";
import { FiltroDeBarro, Pia } from "./pia";
export { estudio } from "./bancada-janela";
Fundo.El = ({ t }) => <Pia p={[0.1, 0, -1.9]} t={t} />;
/** a pia de antes (cópia do desenho velho, só para a comparação) */
const Velha: React.FC = () => <><Cx s={[2.2, 0.78, 0.5]} p={[0, 0.39, 0.27]} c="#f7ead8" rd={0.02} />{[-0.8, -0.26, 0.28, 0.82].map((x, i) => <React.Fragment key={x}><Cx s={[0.48, 0.58, 0.03]} p={[x, 0.38, 0.53]} r={[0, 0, i === 2 ? 0.016 : 0]} c="#ffffff" rd={0.015} ol={0.8} /><TM geo={GEO.sphL} c="#4d78d8" p={[x + 0.17, 0.52, 0.56]} s={0.045} ol={0.7} /></React.Fragment>)}<Cx s={[2.28, 0.05, 0.56]} p={[0, 0.8, 0.27]} c="#c8794a" rd={0.015} /></>;
export const PECAS: Peca[] = [
  { nome: "pia", cx: [2.0, 1.3, 0.56], c: [0, 0.68, 0.28], parede: true, ry: 0.22, alto: 0.3, luz: "noite", nova: ({ t }) => <Pia t={t} />, hoje: () => <Velha /> },
  { nome: "filtro", cx: [0.34, 0.68, 0.34], c: [0, 0.33, 0], ry: 0.35, alto: 0.14, luz: "noite", nova: ({ t }) => <FiltroDeBarro t={t} /> },
  { nome: "pia-cuba", cx: [0.62, 0.3, 0.56], c: [0.1, 0.84, 0.28], parede: true, ry: 0.25, alto: 0.6, luz: "noite", nova: () => <Pia t={2.08} /> },
  { nome: "pia-louca", cx: [0.6, 0.35, 0.56], c: [0.72, 0.9, 0.28], parede: true, ry: 0.3, alto: 0.42, luz: "noite", nova: ({ t }) => <Pia t={t} /> },
  { nome: "pia-esquerda", cx: [0.75, 0.6, 0.56], c: [-0.7, 1.05, 0.28], parede: true, ry: 0.25, alto: 0.26, luz: "noite", nova: ({ t }) => <Pia t={t} /> },
  { nome: "pia-porta", cx: [1.2, 0.75, 0.56], c: [0.45, 0.45, 0.28], parede: true, ry: 0.35, alto: 0.12, luz: "noite", nova: ({ t }) => <Pia t={t} abre={0.55} agua={0.6} /> },
];
