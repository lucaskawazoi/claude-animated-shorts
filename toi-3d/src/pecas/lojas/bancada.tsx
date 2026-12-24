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
import { BalcaoPadaria, CestoPao, FornoLenha } from "./padaria";
import { BolaCaida, Casquinha, VitrineSorvete } from "./sorveteria";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "banco-lago", cx: [1.95, 0.98, 0.7], nova: () => <BancoLago />, hoje: () => <Banco p={[0, 0, 0]} /> },
  { nome: "poste-lago", cx: [0.8, 3.5, 0.8], nova: () => <PosteLago aceso={1} />, hoje: () => <Poste7 p={[0, 0, 0]} aceso={1} cam={[0, 2, 8]} /> },
  { nome: "agua-lago", cx: [6, 0.4, 5], alto: 0.24, luz: "rua", nova: ({ t }) => <AguaLago t={t + 3} x={[-3, 3]} z={[-2.5, 2.5]} p={[0, 0.2, 0]} />, hoje: ({ t }) => <AguaDia y={0.2} x={[-3, 3]} z={[-2.5, 2.5]} t={t + 3} /> },
  { nome: "pier-lago", cx: [2.6, 1.8, 6], c: [0, 0.3, -3], alto: 0.4, luz: "rua", nova: ({ t }) => <><PierLago p={[0, 0.555, 0]} comp={6} /><AguaLago t={t + 3} x={[-7, 7]} z={[-9, 1]} beira={null} p={[0, 0.1, 0]} /></> },
  { nome: "margem-lago", cx: [6, 1.4, 4], c: [0, 0.3, 0.4], alto: 0.4, luz: "rua", nova: () => <MargemLago w={6} /> },
  { nome: "balcao-padaria", cx: [2.3, 1.4, 0.9], nova: () => <BalcaoPadaria /> },
  { nome: "forno-lenha", cx: [2.1, 2.2, 1.8], nova: ({ t }) => <FornoLenha abre={1} fogo={1} t={t} /> },
  { nome: "cesto-pao", cx: [0.65, 0.5, 0.45], nova: () => <CestoPao /> },
  { nome: "casquinha", cx: [0.3, 0.27, 0.1], nova: () => <><Casquinha p={[-0.11, 0, 0]} /><Casquinha p={[0, 0, 0]} sabores={["chocolate", "creme"]} derrete={0.75} r={[0, 1.2, 0]} /><Casquinha p={[0.1, 0, 0.01]} sabores={["morango"]} semBola r={[0, 0, -0.06]} /></> },
  { nome: "bola-caida", cx: [0.72, 0.13, 0.26], nova: () => <><BolaCaida p={[-0.24, 0, 0]} u={0} /><BolaCaida u={0.45} p={[0.02, 0, 0]} /><BolaCaida u={1} p={[0.3, 0, 0]} sabor="morango" /></> },
  { nome: "vitrine-sorvete", cx: [2.2, 1.35, 0.85], nova: () => <VitrineSorvete /> },
];
void React;
