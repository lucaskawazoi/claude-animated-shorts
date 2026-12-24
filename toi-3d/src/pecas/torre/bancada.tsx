import React from "react";
import type { Peca } from "../Bancada";
import { RelogioTorre } from "../../v4/lugar-escola";
import { Roda } from "../../v4/lugar-relogio";
import { GEO, TM } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
import { RelogioGrande, PonteiroGrande } from "./relogio";
import { Maquinismo } from "./engrenagem";
import { Andaime } from "./andaime";
import { Microfone } from "./microfone";
import { Palco } from "./palco";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "relogio-torre", cx: [3.3, 3.3, 0.6], c: [0, 0, 0.2], parede: true, luz: "rua", ry: 0.35, alto: 0.12, nova: () => <RelogioGrande r={1.35} h={10} m={15} />, hoje: () => <RelogioTorre p={[0, 0, 0]} r={1.35} h={10} m={15} /> },
  { nome: "ponteiro-grande", cx: [1.9, 0.5, 0.2], c: [0.45, 0, 0.1], parede: true, luz: "rua", ry: 0.45, alto: 0.2, nova: () => <PonteiroGrande r={1.35} m={15} />, hoje: () => null },
  { nome: "relogio-porta", cx: [0.9, 0.9, 0.5], c: [0.5, 0.3, 0.15], parede: true, luz: "rua", ry: -0.35, alto: 0.1, nova: () => <RelogioGrande r={1.35} h={10} m={28} portinha={1} /> },
  { nome: "engrenagens", cx: [1.8, 1.6, 0.6], ry: 0.4, alto: 0.15, nova: ({ t }) => <Maquinismo t={t} />, hoje: () => <><Roda p={[0.3, 0.8, 0]} s={0.62} n={16} giro={0.1} c="#a8742e" cE="#6b4526" /><Roda p={[-0.6, 0.6, -0.1]} s={0.5} n={12} giro={0} c="#8a5a3a" cE="#4e3324" /></> },
  { nome: "andaime", cx: [2.4, 1.9, 0.8], luz: "rua", nova: () => <Andaime />, hoje: () => null },
  { nome: "microfone", cx: [0.42, 1.3, 0.42], nova: () => <Microfone h={1.2} />, hoje: () => <group position={[0, 1.1, 0]}><TM geo={GEO.cyl} c="#2b3050" s={[0.045, 0.24, 0.045]} /><TM geo={GEO.sph} c="#8a94b8" p={[0, 0.15, 0]} s={[0.1, 0.11, 0.1]} /><Cx s={[0.11, 0.08, 0.11]} c="#ff5f5f" p={[0, 0.07, 0]} rd={0.01} /></group> },
  { nome: "palco", cx: [5.4, 3.2, 2.6], alto: 0.18, nova: () => <Palco cortina={0.75} />, hoje: () => null },
];
