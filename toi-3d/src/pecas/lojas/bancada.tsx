import React from "react";
import type { Peca } from "../Bancada";
import { Banco } from "../../v4/mundo";
import { AguaDia } from "../../v4/lugar-parque";
import { Poste7 } from "../../v4/lugar-rua";
import { BancoLago } from "./banco";
import { PosteLago } from "./poste";
import { AguaLago } from "./agua";
import { PierLago } from "./pier";
import { MargemLago } from "./margem";
import { CabideBombeiro, CanecaBombeiro, MesaTelefone, PosteDescer, Quartel, SinoAlarme } from "./quartel";
import { BalcaoPadaria, CestoPao, FornoLenha } from "./padaria";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "banco-lago", cx: [1.95, 0.98, 0.7], nova: () => <BancoLago />, hoje: () => <Banco p={[0, 0, 0]} /> },
  { nome: "poste-lago", cx: [0.8, 3.5, 0.8], nova: () => <PosteLago aceso={1} />, hoje: () => <Poste7 p={[0, 0, 0]} aceso={1} cam={[0, 2, 8]} /> },
  { nome: "agua-lago", cx: [6, 0.4, 5], alto: 0.24, luz: "rua", nova: ({ t }) => <AguaLago t={t + 3} x={[-3, 3]} z={[-2.5, 2.5]} p={[0, 0.2, 0]} />, hoje: ({ t }) => <AguaDia y={0.2} x={[-3, 3]} z={[-2.5, 2.5]} t={t + 3} /> },
  { nome: "pier-lago", cx: [2.6, 1.8, 6], c: [0, 0.3, -3], alto: 0.4, nova: () => <PierLago comp={6} />, hoje: undefined },
  { nome: "margem-lago", cx: [6, 1.4, 4], c: [0, 0.3, 0.4], alto: 0.4, luz: "rua", nova: () => <MargemLago w={6} />, hoje: undefined },
  { nome: "balcao-padaria", cx: [2.3, 1.4, 0.9], nova: () => <BalcaoPadaria /> },
  { nome: "forno-lenha", cx: [2.1, 2.2, 1.8], nova: ({ t }) => <FornoLenha abre={1} fogo={1} t={t} /> },
  { nome: "cesto-pao", cx: [0.65, 0.5, 0.45], nova: () => <CestoPao /> },
  { nome: "poste-descer", cx: [2, 5.8, 2], c: [0, 2.6, 0], alto: 0.1, nova: () => <PosteDescer /> },
  { nome: "mesa-telefone", cx: [1.3, 0.85, 1.3], alto: 0.55, nova: ({ t }) => <MesaTelefone t={t} toca={0} /> },
  { nome: "caneca-bombeiro", cx: [0.18, 0.11, 0.12], nova: () => <CanecaBombeiro r={[0, -0.7, 0]} /> },
  { nome: "cabide-bombeiro", cx: [2.5, 2.1, 0.8], c: [0, 1.05, 0.4], ry: 0.3, alto: 0.12, parede: true, nova: () => <CabideBombeiro /> },
  { nome: "sino-alarme", cx: [0.7, 1.3, 0.4], c: [-0.05, -0.4, 0.2], ry: 0.6, alto: 0.05, parede: true, nova: ({ t }) => <SinoAlarme t={t} bate={0.4} /> },
  { nome: "quartel", cx: [9, 4.8, 7], ry: -0.5, alto: 0.28, nova: ({ t }) => <Quartel t={t} sem={["frente", "esq", "teto", "fora"]} /> },
];
void React;
