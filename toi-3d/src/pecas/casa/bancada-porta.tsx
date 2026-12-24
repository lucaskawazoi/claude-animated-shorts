import React from "react";
import type { Peca } from "../Bancada";
import { PI } from "../../v4/num";
import { DegrauFrente, ParedePorta2, Porta } from "./porta";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } (o de hoje das portas: `HOJE=1` no plano do filme) */
export const PECAS: Peca[] = [
  { nome: "porta-banheiro", cx: [1.1, 2.1, 0.3], c: [0, 1.02, 0], ry: 0.42, alto: 0.12, nova: () => <group rotation={[0, PI, 0]}><ParedePorta2 zp={0} tipo="banheiro" /><Porta zp={0} tipo="banheiro" /></group> },
  { nome: "porta-mancha", cx: [0.9, 0.8, 0.2], c: [-0.1, 0.45, 0], ry: 0.85, alto: 0.2, nova: () => <group rotation={[0, PI, 0]}><ParedePorta2 zp={0} tipo="banheiro" /><Porta zp={0} tipo="banheiro" /></group> },
  { nome: "porta-banheiro-dentro", cx: [1.1, 2.1, 0.3], c: [0, 1.02, 0], ry: 0.42, alto: 0.12, nova: () => <><ParedePorta2 zp={0} tipo="banheiro" /><Porta zp={0} tipo="banheiro" /></> },
  { nome: "porta-dois-lados", cx: [0.9, 0.8, 0.2], c: [0.1, 0.45, 0], ry: 0.6, alto: 0.2, nova: () => <><ParedePorta2 zp={0} tipo="banheiro" /><Porta zp={0} tipo="banheiro" doisLados pendurado={false} /></> },
  { nome: "porta-quarto", cx: [1.1, 2.1, 0.3], c: [0, 1.02, 0], ry: 0.42, alto: 0.12, nova: () => <><ParedePorta2 zp={0} tipo="quarto" /><Porta zp={0} tipo="quarto" a={0.12} /></> },
  { nome: "porta-canto", cx: [0.55, 0.6, 0.2], c: [0.3, 0.3, 0.05], ry: 0.4, alto: 0.25, nova: () => <><ParedePorta2 zp={0} tipo="quarto" /><Porta zp={0} tipo="quarto" /></> },
  { nome: "porta-frente", cx: [1.1, 2.1, 0.5], c: [0, 1.0, 0.1], ry: 0.42, alto: 0.2, nova: () => <group position={[0, 0.17, 0]}><ParedePorta2 zp={0} tipo="frente" /><Porta zp={0} tipo="frente" /><DegrauFrente p={[0, -0.17, 0.08]} /><mesh position={[0, -0.085, 0]}><boxGeometry args={[4.4, 0.17, 0.12]} /><meshStandardMaterial color="#8a7a70" /></mesh></group> },
  { nome: "porta-frente-dentro", cx: [0.9, 1.2, 0.3], c: [0.1, 1.05, 0], ry: 0.5, alto: 0.12, nova: () => <group rotation={[0, PI, 0]}><ParedePorta2 zp={0} tipo="frente" /><Porta zp={0} tipo="frente" /></group> },
  { nome: "porta-corte", cx: [0.5, 1.75, 0.3], c: [0.4, 0.86, 0], ry: 1.32, alto: 0.06, nova: () => <><ParedePorta2 zp={0} tipo="banheiro" corte /><Porta zp={0} tipo="banheiro" corte /></> },
  { nome: "degrau-frente", cx: [1.2, 0.3, 0.4], c: [0, 0.1, 0.18], ry: 0.4, alto: 0.6, nova: () => <DegrauFrente /> },
];
