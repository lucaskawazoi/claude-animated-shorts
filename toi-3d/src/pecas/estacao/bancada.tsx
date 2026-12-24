import React from "react";
import type { Peca } from "../Bancada";
import { AltoFalante, Broche } from "./altofalante";
import { Plataforma } from "./plataforma";
import { BancoEstacao } from "./banco";
import { RelogioColuna } from "./relogio";
import * as H from "./velho";
export const PECAS: Peca[] = [
  { nome: "est-relogio", cx: [1.05, 3.85, 0.5], ry: 0.35, alto: 0.05, luz: "rua", nova: () => <RelogioColuna min={11.4} />, hoje: () => <H.Relogio7 min={11.4} /> },
  { nome: "est-banco", cx: [1.6, 0.95, 0.6], ry: 0.55, luz: "rua", nova: () => <BancoEstacao />, hoje: () => <H.BancoVelho /> },
  { nome: "est-piso", cx: [4.6, 1.2, 4.6], c: [1.6, 0.4, 0], ry: 0.5, alto: 0.42, luz: "rua", nova: ({ t }) => <group position={[8, 0, 13]}><Plataforma t={t} /></group>, hoje: () => <group position={[8, 0, 13]}><H.PlataformaVelha /></group> },
  { nome: "est-cobertura", cx: [7, 5.4, 7], c: [1.4, 3.1, 0], ry: 0.75, alto: -0.12, luz: "rua", nova: ({ t }) => <group position={[8, 0, 10]}><Plataforma t={t} /></group>, hoje: () => <group position={[8, 0, 10]}><H.PlataformaVelha /></group> },
  { nome: "est-altofalante", cx: [0.7, 0.7, 0.9], c: [0, 1.6, 0.2], ry: 0.6, alto: -0.1, luz: "rua", nova: ({ t }) => <AltoFalante p={[0, 1.6, 0]} t={t} fala={0} /> },
  { nome: "est-broche", cx: [0.16, 0.16, 0.05], c: [0, 0.1, 0], ry: 0.25, parede: true, nova: () => <Broche p={[0, 0, 0.01]} s={0.12} /> },
];
