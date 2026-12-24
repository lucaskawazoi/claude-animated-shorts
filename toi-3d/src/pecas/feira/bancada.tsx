import React from "react";
import type { Peca } from "../Bancada";
import { PECAS_FRUTA } from "./bancada-fruta";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  ...PECAS_FRUTA,
];
void React;
