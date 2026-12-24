import React from "react";
import type { Peca } from "../Bancada";
import { EscadaNova } from "./escada";
import { Sino, Torre } from "./torre";
const S = () => <group position={[0, -0.34, 0.35]}><Sino t={0} /></group>, T = () => <group position={[0, 0.07, 0]} rotation={[0, Math.PI, 0]}><Torre t={0.4} sem="nl" /></group>;
/** com a parede que interessa em pé */
const TS = (sem: string) => () => <group position={[0, 0.07, 0]} rotation={[0, Math.PI, 0]}><Torre t={0.4} sem={sem} /></group>, TN = TS("ls"), TL = TS("on"), TO = TS("ln"), TC = TS("l");
/** a torre inteira (sem duas paredes, virada para a câmera), o sino sozinho, o relógio por dentro, o canto do cachorro e a caixa dos pombos */
export const PECAS: Peca[] = [
  { nome: "torre-dentro", cx: [3.2, 3.2, 3.2], c: [0, 2.3, -0.8], ry: -0.35, alto: 0.12, luz: "noite", hoje: T, nova: T },
  { nome: "sino", cx: [2.0, 2.5, 2.0], c: [0, 1.15, 0], ry: 0.6, alto: 0.1, luz: "noite", hoje: S, nova: S },
  { nome: "torre-canto", cx: [1.5, 0.5, 1.2], c: [-2.0, 0.16, -0.62], ry: -1.75, alto: 0.62, luz: "noite", hoje: T, nova: TC },
  { nome: "torre-ninho", cx: [0.6, 0.4, 0.9], c: [-2.5, 1.85, 1.9], ry: 1.2, alto: 0.4, luz: "noite", hoje: T, nova: TL },
  { nome: "torre-relogio", cx: [1.9, 1.9, 0.3], c: [0, 2.8, -3.0], ry: 0.06, alto: 0.3, luz: "noite", hoje: T, nova: T },
  { nome: "torre-facho", cx: [3.2, 3.2, 3.2], c: [0, 2.3, -0.8], ry: -0.35, alto: 0.12, luz: "noite", hoje: T, nova: () => <group position={[0, 0.07, 0]} rotation={[0, Math.PI, 0]}><Torre t={0.4} sem="nl" facho={0.8} fachoDe="leste" /></group> },
  { nome: "torre-casaco", cx: [1.2, 1.34, 0.5], c: [-2.1, 1.25, 3.0], ry: 2.75, alto: 0.12, luz: "noite", hoje: T, nova: TN },
  { nome: "torre-leste", cx: [1.9, 1.9, 0.5], c: [-3.0, 1.7, -2.0], ry: 1.35, alto: 0.1, luz: "noite", hoje: T, nova: TL },
  { nome: "torre-oeste", cx: [2.8, 2.0, 0.5], c: [3.0, 1.0, 1.0], ry: -1.25, alto: 0.16, luz: "noite", hoje: T, nova: TO },
  { nome: "torre-escada", cx: [4.2, 3.6, 2.0], c: [1.9, 1.6, 0], ry: -0.25, alto: 0.2, luz: "noite", nova: () => <EscadaNova t={0.4} /> },
  { nome: "torre-degrau", cx: [0.9, 0.5, 1.2], c: [1.2, 0.75, 0.1], ry: -0.5, alto: 0.6, luz: "noite", nova: () => <EscadaNova t={0.4} /> },
];
