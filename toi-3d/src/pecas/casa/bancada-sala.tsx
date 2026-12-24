import React from "react";
import type { Peca } from "../Bancada";
import { Abajur2, Bule2, CaoDePano, CestaDeLa, Mesinha, PoltronaVo, Tapete2, Televisao } from "./sala-moveis";
import { Cortina, Desenho, RelogioParede, Retrato } from "./sala-parede";
import { CORT } from "./planta-sala";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "sala-poltrona", cx: [0.95, 1.1, 0.8], ry: 0.35, nova: () => <PoltronaVo p={[0, 0, 0]} /> },
  { nome: "sala-cesta", cx: [0.32, 0.32, 0.32], ry: 0.4, alto: 0.5, nova: () => <CestaDeLa p={[0, 0, 0]} /> },
  { nome: "sala-abajur", cx: [0.6, 1.55, 0.6], ry: 0.2, alto: 0.15, luz: "abajur", nova: ({ t }) => <Abajur2 p={[0, 0, 0]} cam={[0, 1, 4]} t={t} /> },
  { nome: "sala-mesinha", cx: [0.52, 0.62, 0.52], ry: 0.35, alto: 0.5, nova: () => <Mesinha p={[0, 0, 0]} /> },
  { nome: "sala-bule", cx: [0.4, 0.27, 0.26], ry: 0.2, alto: 0.4, nova: () => <Bule2 p={[0, 0, 0]} ry={-0.2} tampa={[0.05, 0.03, -0.25]} /> },
  { nome: "sala-tapete", cx: [2.1, 0.05, 2.1], ry: 0.3, alto: 0.55, nova: () => <Tapete2 p={[0, 0, 0]} /> },
  { nome: "sala-cao", cx: [0.4, 0.45, 0.5], ry: 0.5, nova: () => <CaoDePano p={[0, 0, 0]} ry={0} boca={0.15} /> },
  { nome: "sala-tv", cx: [0.5, 0.62, 0.4], ry: 0.35, nova: () => <Televisao /> },
  { nome: "sala-tv-ligada", cx: [0.5, 0.62, 0.4], ry: -0.4, nova: () => <Televisao liga={1} /> },
  { nome: "sala-relogio", cx: [0.5, 0.75, 0.2], ry: 0.3, nova: ({ t }) => <RelogioParede p={[0, 0.42, 0]} h={20.35} t={t} /> },
  { nome: "sala-retratos", cx: [0.9, 0.42, 0.1], ry: 0.25, nova: () => <>{[0, 1, 2, 3].map((k) => <Retrato key={k} p={[-0.62 + k * 0.42, 0.22, 0]} k={k} s={0.3} vira={k % 2 === 0} c={["#e8b13a", "#3f8f6a", "#e2503f", "#8a4a2c"][k]} />)}</> },
  { nome: "sala-desenhos", cx: [0.9, 0.26, 0.05], nova: () => <>{[0, 1, 2].map((k) => <Desenho key={k} p={[-0.32 + k * 0.32, 0.13, 0]} k={k} />)}</> },
  { nome: "sala-cortina", cx: [1.3, 1.2, 0.2], nova: ({ t }) => <group position={[-CORT.x, -CORT.y0, -CORT.z]}><Cortina t={t} corpo={0.4} /></group> },
];
void React;
