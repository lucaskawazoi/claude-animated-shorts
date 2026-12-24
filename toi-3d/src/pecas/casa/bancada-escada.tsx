import React from "react";
import type { Peca } from "../Bancada";
import { Escada } from "./escada";
export const PECAS: Peca[] = [
  { nome: "escada", cx: [1.1, 3.3, 3.3], ry: 0.75, alto: 0.12, nova: () => <Escada p={[0, 0, 1.6]} /> },
  { nome: "escada-pe", cx: [1.0, 1.05, 1.1], ry: 0.55, alto: 0.25, nova: () => <Escada p={[0, 0, 0.7]} /> },
  { nome: "escada-frente", cx: [0.95, 0.95, 0.3], c: [0.02, 0.5, 0.1], ry: -0.1, alto: 0.42, nova: () => <Escada p={[0, 0, 0.6]} /> },
  { nome: "escada-meia", cx: [0.5, 0.3, 0.25], c: [0.08, 0.76, 0], ry: 0.15, alto: 0.55, nova: () => <Escada p={[0, 0, 0.83]} /> },
  { nome: "escada-noite", cx: [1.0, 1.5, 1.1], ry: 0.55, alto: 0.2, luz: "abajur", nova: () => <Escada p={[0, 0, 0.7]} /> },
  { nome: "escada-vao", cx: [1.6, 1.2, 1.0], ry: 1.35, alto: 0.12, nova: () => <Escada p={[0, 0, 2.2]} /> },
];
