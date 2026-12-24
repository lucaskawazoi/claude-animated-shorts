import React from "react";
import type { Peca } from "../Bancada";
import { PECAS_AVES } from "./bancada-aves";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  ...PECAS_AVES,
];
void React;
