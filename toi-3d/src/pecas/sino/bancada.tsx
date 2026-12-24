import React from "react";
import type { Peca } from "../Bancada";
import { arte2 } from "../arte";
import { Sino, Torre } from "./torre";
const S = () => <group position={[0, -0.34, 0.35]}><Sino t={0} /></group>, T = () => <Torre t={0.4} sem="nl" />, R = () => <Torre t={0.4} sem="nl" />;
/** a torre inteira (sem duas paredes), o sino sozinho, o relógio por dentro e o canto do cachorro */
export const PECAS: Peca[] = [
  { nome: "torre-dentro", cx: [5.6, 4.6, 5.6], c: [0, 2.4, 0.6], ry: 2.7, alto: 0.16, luz: "noite", hoje: T, nova: T },
  { nome: "sino", cx: [2.0, 2.5, 2.0], c: [0, 1.15, 0], ry: 0.6, alto: 0.1, luz: "noite", hoje: S, nova: S },
  { nome: "torre-relogio", cx: [2.4, 2.4, 1.2], c: [-0.6, 3.0, 2.6], ry: 2.9, alto: 0.02, luz: "noite", hoje: R, nova: R },
  { nome: "torre-canto", cx: [1.7, 0.5, 1.4], c: [1.75, 0.15, 0.75], ry: 2.5, alto: 0.6, luz: "noite", hoje: R, nova: R },
  { nome: "torre-ninho", cx: [0.7, 0.5, 1.2], c: [2.55, 1.8, -1.9], ry: -1.2, alto: 0.4, luz: "noite", hoje: R, nova: R },
];
void arte2;
