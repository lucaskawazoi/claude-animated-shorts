import React from "react";
import type { Peca } from "../Bancada";
import { Caderno as Velho } from "../../v4/lugar-sala";
import { Prova as ProvaVelha } from "../../tp2/coisas";
import { FolhaLia } from "../../v4/coisas-l4b";
import { Caderno } from "./caderno";
import { Baralho, CaixaPapelao, Carta, Envelope, Jornal, Moeda, Nota, Notas, Sacola } from "./miudos";
import { DesenhoCrianca, FolhaSolta, Prova } from "./folha";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "caderno", cx: [0.75, 0.05, 0.3], alto: 0.75, nova: () => <><Caderno p={[-0.19, 0, 0]} aberto /><Caderno p={[0.2, 0, 0.02]} r={[0, 0.2, 0]} c="#ff8a5c" /></>, hoje: () => <><Velho p={[-0.19, 0, 0]} aberto /><Velho p={[0.2, 0, 0.02]} r={[0, 0.2, 0]} /></> },
  { nome: "folha-solta", cx: [0.75, 0.12, 0.3], alto: 0.7, nova: () => <><FolhaSolta p={[-0.24, 0.002, 0]} /><FolhaSolta p={[0.03, 0.002, 0.02]} r={[0, 0.3, 0]} amassa={0.45} /><FolhaSolta p={[0.29, 0.05, 0]} amassa={1} /></>, hoje: () => <FolhaLia p={[0, 0.005, 0]} r={[-Math.PI / 2, 0, 0]} /> },
  { nome: "prova", cx: [0.3, 0.03, 0.32], alto: 0.85, nova: () => <Prova p={[0, 0.002, 0]} />, hoje: () => <ProvaVelha p={[0, 0.005, 0]} /> },
  { nome: "desenho-crianca", cx: [0.75, 0.03, 0.24], alto: 0.85, nova: () => <><DesenhoCrianca p={[-0.2, 0.002, 0]} qual={0} /><DesenhoCrianca p={[0.18, 0.002, 0]} r={[0, -0.15, 0]} qual={1} /></>, hoje: () => <FolhaLia p={[0, 0.005, 0]} r={[-Math.PI / 2, 0, 0]} /> },
  { nome: "baralho", cx: [0.3, 0.03, 0.14], alto: 0.75, nova: () => <><Baralho p={[-0.1, 0, 0]} r={[0, 0.2, 0]} />{([[0, 1], [1, 3], [2, 5], [3, 2]] as const).map(([k, n], i) => <Carta key={i} p={[0.0 + i * 0.038, 0.0006 + i * 0.0009, 0.006 * i]} r={[0, 0.25 - i * 0.16, 0.012]} naipe={k} n={n} />)}</> },
  { nome: "dinheiro", cx: [0.36, 0.03, 0.14], alto: 0.75, nova: () => <><Notas p={[-0.1, 0, 0]} r={[0, 0.15, 0]} /><Nota p={[0.07, 0, -0.025]} r={[0, -0.2, 0]} k={1} sem={2} /><Nota p={[0.09, 0.002, 0.03]} r={[0, 0.12, 0]} k={2} sem={3} /><Moeda p={[0.0, 0, 0.055]} /><Moeda p={[0.022, 0, 0.068]} m="cobre" d={0.021} /><Moeda p={[0.012, 0.0024, 0.057]} r={[0, 1, 0.09]} m="aluminio" d={0.024} /></> },
  { nome: "carta-jornal", cx: [0.75, 0.04, 0.26], alto: 0.7, nova: () => <><Jornal p={[-0.2, 0, 0]} /><Envelope p={[0.08, 0, -0.02]} r={[0, 0.12, 0]} abre={0} /><Envelope p={[0.28, 0, 0.03]} r={[0, -0.2, 0]} frente /></> },
  { nome: "caixa-sacola", cx: [0.95, 0.5, 0.4], nova: () => <><CaixaPapelao p={[-0.2, 0, 0]} r={[0, 0.2, 0]} /><Sacola p={[0.27, 0, 0.03]} r={[0, -0.25, 0]} /></> },
];
