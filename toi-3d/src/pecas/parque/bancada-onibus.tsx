import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { desenho } from "../../v4/malha";
import { rnd } from "../../v4/num";
import type { Peca } from "../Bancada";
import { Amb, Ambiente } from "../luz";
import { Onibus as Velho } from "../../v4/coisas-l3";
import { Banco, GuardaChuva, JZ, Onibus } from "./onibus";
/** a rua que a lataria devolve: céu largo em cima, linha das casas, asfalto */
const RUA: Amb = { ceu: "#9fd0ff", meio: "#f4ead8", chao: "#7a6c70", luzes: [[[-0.5, 0.8, 0.5], [0.22, 0.22], "#fff2cf", 24], [[-1, 0.55, 0.2], [1.6, 0.5], "#eaf5ff", 2.4], [[0.5, 0.5, 1], [1.6, 0.45], "#eaf5ff", 2]], i: 0.55 };
const { PI } = Math;
/** uma rua qualquer lá fora, só para a janela ter o que mostrar na foto */
const ruaT = () => desenho("on7-rua-foto", 40, 9, 100, (g: G) => { const q = g.createLinearGradient(0, -4.5, 0, 2.5); q.addColorStop(0, "#7fbdf5"); q.addColorStop(0.7, "#dff0f8"); q.addColorStop(1, "#f6e6c8"); g.fillStyle = q; g.fillRect(-20, -4.5, 40, 9); const C = ["#e9a48e", "#a9c4e0", "#f1cf86", "#b9a3d2", "#9fcfb8", "#eab0bc"]; for (let i = 0; i < 15; i++) { const x = -20 + i * 2.7, h = 3 + 1.8 * rnd(i * 5 + 2); g.fillStyle = C[i % 6]; g.fillRect(x, 3.2 - h, 2.6, h + 1); g.fillStyle = "#b8604e"; g.fillRect(x - 0.06, 3.1 - h, 2.72, 0.22); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { g.fillStyle = "#fff6e4"; g.fillRect(x + 0.32 + a * 1.16, 3.7 - h + b * 1.2, 0.8, 0.86); g.fillStyle = "#6f93bd"; g.fillRect(x + 0.4 + a * 1.16, 3.78 - h + b * 1.2, 0.64, 0.7); } } for (let i = 0; i < 9; i++) { const x = -19 + i * 4.6; for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? "#5fa35a" : "#7fbd62"; g.beginPath(); g.arc(x + (rnd(i * 9 + k) - 0.5) * 1.5, 0.9 + (rnd(i * 7 + k * 3) - 0.5) * 1.5, 0.32, 0, 2 * PI); g.fill(); } g.fillStyle = "#7a5238"; g.fillRect(x - 0.07, 1.4, 0.14, 2); } g.fillStyle = "#d9c3ae"; g.fillRect(-20, 3.2, 40, 1.4); }, 4096);
const Rua = () => <mesh position={[0, 3.4, 4]}><cylinderGeometry args={[8.8, 8.8, 9, 64, 1, true]} /><meshBasicMaterial map={ruaT()} side={THREE.BackSide} toneMapped={false} /></mesh>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const ONIBUS: Peca[] = [
  { nome: "onibus-fora", cx: [2.4, 2.9, 8], c: [0, 1.35, -4.05], ry: -0.72, alto: 0.2, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus t={t} farol={1} /></>, hoje: () => <Velho p={[0, 0, 0]} /> },
  { nome: "onibus-frente", cx: [2.4, 2.9, 2.4], c: [0, 1.4, -0.6], ry: 0.42, alto: 0.1, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus t={t} farol={1} seta={1} /></>, hoje: () => <Velho p={[0, 0, 0]} /> },
  // por dentro: o ônibus vem de costas para a câmera (a parede da bancada fica no fundo, em −z)
  { nome: "onibus-dentro", cx: [2.1, 1.9, 2.2], c: [0, 1.5, 1.2], ry: 0, alto: 0.05, luz: "rua", nova: ({ t }) => <><Rua /><Onibus ry={PI} t={t} farol={1} luz={0.8} /></>, hoje: () => <Velho p={[0, 0, 0]} ry={PI} /> },
  { nome: "onibus-fileira", cx: [2.2, 1.9, 2.2], c: [-0.6, 1.14, 2.66], ry: -0.62, alto: 0.07, luz: "rua", nova: ({ t }) => <><Rua /><Onibus ry={PI} t={t} farol={1} luz={0.8} /></>, hoje: () => <Velho p={[0, 0, 0]} ry={PI} /> },
  { nome: "onibus-banco", cx: [1.9, 1.25, 0.9], c: [0, 0.55, 0], ry: 0.35, alto: 0.24, luz: "rua", nova: ({ t }) => <><group position={[0.5, -0.6, 0]}><Banco p={[0, 0, 0]} sem={0.2} remendo={3} remX={0.2} /></group><group position={[-0.5, -0.6, 0]} rotation={[0, PI + 0.5, 0]}><Banco p={[0, 0, 0]} sem={0.6} remendo={1} remX={0.2} costas={0} /><GuardaChuva p={[-0.28, 1.812, -0.445]} ry={PI} bal={0.05 * Math.sin(t * 2.2)} /></group></> },
  { nome: "onibus-x1", cx: [1.6, 2.3, 1.6], c: [-1.0, 1.25, -1.0], ry: -1.25, alto: 0.12, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus t={t} porta={1} baixa={1} rodou={0.7} seta={1} /></>, hoje: () => null },
  { nome: "onibus-x2", cx: [2.4, 2.9, 3], c: [0, 1.35, 0.3], ry: -0.7, alto: 0.15, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus p={[0, 0, -6.6]} ry={PI} t={t} freia={0.6} /></>, hoje: () => null },
];
void JZ;
