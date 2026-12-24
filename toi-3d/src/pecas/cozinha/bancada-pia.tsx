import React from "react";
import type { Peca } from "../Bancada";
import { Fundo } from "./bancada-janela";
import { CopoAmericano, FiltroDeBarro, Pia } from "./pia";
export { estudio } from "./bancada-janela";
Fundo.El = ({ t }) => <Pia p={[0.1, 0, -1.9]} t={t} />;
export const PECAS: Peca[] = [
  { nome: "pia", cx: [2.3, 1.45, 0.56], c: [0, 0.68, 0.28], parede: true, ry: 0.22, alto: 0.3, luz: "noite", nova: ({ t }) => <Pia t={t} /> },
  { nome: "filtro", cx: [0.34, 0.68, 0.34], c: [0, 0.33, 0], ry: 0.35, alto: 0.14, luz: "noite", nova: ({ t }) => <FiltroDeBarro t={t} /> },
  { nome: "pia-cuba", cx: [0.7, 0.3, 0.5], c: [0.1, 0.87, 0.28], parede: true, ry: 0.25, alto: 0.6, luz: "noite", nova: () => <Pia t={2.08} /> },
  { nome: "pia-louca", cx: [0.6, 0.35, 0.5], c: [0.75, 0.92, 0.3], parede: true, ry: 0.3, alto: 0.42, luz: "noite", nova: ({ t }) => <Pia t={t} /> },
  { nome: "pia-esquerda", cx: [0.75, 0.6, 0.5], c: [-0.7, 1.05, 0.3], parede: true, ry: 0.25, alto: 0.26, luz: "noite", nova: ({ t }) => <Pia t={t} /> },
  { nome: "pia-porta", cx: [1.2, 0.75, 0.5], c: [0.45, 0.4, 0.5], parede: true, ry: 0.35, alto: 0.12, luz: "noite", nova: ({ t }) => <Pia t={t} abre={0.55} agua={0.6} /> },
];
void CopoAmericano;
