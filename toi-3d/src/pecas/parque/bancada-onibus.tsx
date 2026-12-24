import React from "react";
import type { Peca } from "../Bancada";
import { Onibus as Velho } from "../../v4/coisas-l3";
import { Onibus } from "./onibus";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const ONIBUS: Peca[] = [
  { nome: "onibus-fora", cx: [2.4, 2.9, 8], c: [0, 1.35, -4.05], ry: -0.72, alto: 0.2, luz: "rua", nova: ({ t }) => <Onibus t={t} farol={1} />, hoje: () => <Velho p={[0, 0, 0]} /> },
  { nome: "onibus-frente", cx: [2.4, 2.9, 2.4], c: [0, 1.4, -0.6], ry: 0.42, alto: 0.1, luz: "rua", nova: ({ t }) => <Onibus t={t} farol={1} seta={1} />, hoje: () => <Velho p={[0, 0, 0]} /> },
];
void React;
