import React from "react";
import { PI } from "../../v4/num";
import type { Peca } from "../Bancada";
import { CabideVazio, Interruptor, Lampada2, ParedeCorredor, QuadroFamilia, Tabuas2, Tomada } from "./corredor";
import { Z } from "./planta";
/** a parede k virada para a câmera da bancada, com o meio do corredor em x 0 (k = 1: x cresce para o banheiro; k = −1: para o quarto) */
const DeFrente: React.FC<{ k: 1 | -1; children: React.ReactNode }> = ({ k, children }) => <group rotation={[0, (k * PI) / 2, 0]}><group position={[-k * 0.95, 0, -(Z.c0 + Z.c1) / 2]}>{children}</group></group>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  // o corredor (src/pecas/casa/corredor.tsx)
  { nome: "cor-tabuas", cx: [1.9, 0.1, 1.6], c: [0, 0.1, 0], ry: 0.25, alto: 0.75, nova: () => <group position={[0, 0.1, -5]}><Tabuas2 /></group> },
  { nome: "cor-tabuas-luz", cx: [1.9, 0.1, 1.6], c: [0, 0.1, 0], ry: 0.25, alto: 0.6, nova: () => <group position={[0, 0.1, -5]}><Tabuas2 brilho={(i) => [0, 0, 0, 0.05, 0.16, 0.4, 1, 0][i] ?? 0} /></group> },
  { nome: "cor-parede", cx: [1.5, 1.4, 0.1], c: [0.75, 0.95, 0], ry: 0.3, alto: 0.1, parede: true, nova: () => <DeFrente k={1}><ParedeCorredor k={1} /></DeFrente> },
  { nome: "cor-rodape", cx: [0.7, 0.5, 0.1], c: [2.45, 0.25, 0], ry: -0.4, alto: 0.25, parede: true, nova: () => <DeFrente k={-1}><ParedeCorredor k={-1} /></DeFrente> },
  { nome: "cor-interruptor", cx: [0.16, 0.16, 0.04], c: [0, 0.4, 0.01], ry: 0.4, alto: 0.2, parede: true, nova: () => <group><Interruptor p={[-0.05, 0.4, 0]} noite /><Tomada p={[0.05, 0.4, 0]} /></group> },
  { nome: "cor-quadros", cx: [1.7, 0.6, 0.06], c: [0, 0.4, 0.02], ry: 0.25, alto: 0.1, parede: true, nova: () => <group>{([0, 1, 2, 3] as const).map((n) => <QuadroFamilia key={n} n={n} p={[-0.63 + n * 0.42, 0.36, 0]} rz={[0.02, -0.02, -0.09, 0.012][n]} />)}</group> },
  { nome: "cor-lampada", cx: [0.4, 0.5, 0.3], c: [0.06, 0.45, 0], ry: 0.4, alto: 0.02, parede: true, nova: ({ t }) => <Lampada2 t={t} p={[0, 0.3, 0]} /> },
  { nome: "cor-cabide", cx: [0.7, 2.2, 0.7], ry: 0.6, alto: 0.14, nova: () => <CabideVazio /> },
];
