import React from "react";
import type { Peca } from "../Bancada";
import { Chafariz } from "./chafariz";
export const PECAS: Peca[] = [
  { nome: "chafariz", cx: [5.0, 1.9, 5.0], c: [0, 0.7, 0], ry: 0.5, alto: 0.42, luz: "rua", nova: () => <Chafariz t={0.4} /> },
  { nome: "chafariz-perto", cx: [1.5, 0.5, 1.5], c: [1.0, 0.45, 1.7], ry: 0.55, alto: 0.55, luz: "rua", nova: () => <Chafariz t={0.4} /> },
];
void React;
