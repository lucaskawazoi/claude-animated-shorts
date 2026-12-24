import React from "react";
import * as THREE from "three";
import type { Peca } from "../Bancada";
import { Gente } from "../arte";
import { Quase as Velho } from "./velho/quase";
import { Escala, Pelo } from "./pelo";
import { Quase } from "./quase";
const G = (x: React.ReactNode) => <Gente.Provider value={true}>{x}</Gente.Provider>, bola = new THREE.SphereGeometry(0.5, 96, 64);
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "pelo", cx: [2.2, 1, 1], nova: () => <><Pelo geo={bola} c="#eeb04e" p={[-0.6, 0.5, 0]} cai={[0, -0.6, 0]} /><Escala.Provider value={6}><group scale={6} position={[3.2, -2.2, -2.2]}><Pelo geo={bola} c="#eeb04e" p={[0, 0.5, 0]} cai={[0, -0.6, 0]} /></group></Escala.Provider></> },
  { nome: "quase-senta", cx: [1.5, 1.9, 1.3], ry: 0.35, nova: ({ t }) => G(<Quase t={t} />), hoje: ({ t }) => G(<Velho t={t} />) },
  { nome: "quase-anda", cx: [1.3, 1.7, 2.1], ry: 0.9, nova: ({ t }) => G(<Quase t={t} pose="quatro" passo={[0.8, 0.6]} f={{ abre: 0.6, sorri: 0.8 }} rabo={0.4} />), hoje: ({ t }) => G(<Velho t={t} pose="quatro" passo={[0.8, 0.6]} f={{ abre: 0.6, sorri: 0.8 }} rabo={0.4} />) },
];
