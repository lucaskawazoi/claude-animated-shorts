import React from "react";
import type { Peca } from "../Bancada";
import { Garfo, Prato } from "../../v4/festa-l2";
import { Colher } from "../../v4/coisas-l2";
import { Pao } from "../../v4/coisas-l3";
import { CopoLeite } from "../../v4/festa-l2";
import { CopoNovo, Pires, PratoNovo } from "./louca";
import { CoxinhaNova, FatiaPudim, FioMacarrao, FormaPudim, Macarrao, PernilNovo, PratoFeito, PudimNovo, PudimVazio } from "./feita";
import { FatiaPao, Migalhas, PaoFrances } from "./pao";
import { ColherNova, FacaNova, GarfoNovo } from "./talher";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "prato", cx: [0.2, 0.02, 0.2], alto: 0.62, nova: () => <PratoNovo dono="ele" />, hoje: () => <Prato p={[0, 0, 0]} c="#2f6fd0" /> },
  { nome: "pratos", cx: [0.46, 0.06, 0.24], alto: 0.55, nova: () => <><PratoNovo p={[-0.13, 0, 0]} des="flor" c="#e0463c" dono="lia" sem={2} /><PratoNovo p={[0.11, 0, 0.02]} tipo="ambar" sem={3} lascas={[[0.9, 0.08]]} /><PratoNovo p={[-0.02, 0, -0.17]} fundo c="#2f9e86" sem={4} /></> },
  { nome: "copo", cx: [0.24, 0.1, 0.1], alto: 0.24, nova: () => <><CopoNovo p={[-0.085, 0, 0]} liq="agua" dono="ele" gotas /><CopoNovo p={[0, 0, 0.012]} liq="leite" dono="lia" sem={2} /><CopoNovo p={[0.085, 0, 0]} liq="suco" tipo="liso" cheio={0.6} sem={3} dono="vo" /></>, hoje: () => <CopoLeite p={[0, 0, 0]} /> },
  { nome: "pao", cx: [0.22, 0.06, 0.16], alto: 0.42, nova: () => <><PaoFrances p={[-0.03, 0, -0.035]} r={[0, 0.35, 0]} /><PaoFrances p={[0.045, 0, 0.05]} r={[0, -0.2, 0]} ate={0.62} sem={2} migalha /></>, hoje: () => <Pao p={[0, 0.06, 0]} /> },
  { nome: "fatia", cx: [0.13, 0.13, 0.04], alto: 0.16, ry: 0.35, nova: () => <><FatiaPao p={[0, 0.063, 0]} mordida /><Migalhas p={[0.02, 0, 0.04]} /></>, hoje: () => <Pao p={[0, 0.063, 0]} mordida /> },
  { nome: "talher", cx: [0.2, 0.02, 0.12], alto: 0.75, ry: 0.2, nova: () => <><GarfoNovo p={[0, 0, -0.035]} /><ColherNova p={[0.05, 0.0105, 0.005]} /><FacaNova p={[0, 0, 0.042]} /></>, hoje: () => <><Garfo p={[0, 0, -0.035]} /><Colher p={[0.05, 0.0105, 0.005]} /></> },
  { nome: "pudiminteiro", cx: [0.26, 0.075, 0.26], alto: 0.5, nova: () => <PudimNovo /> },
  { nome: "pudimfatia", cx: [0.4, 0.075, 0.26], c: [0.07, 0.037, 0], alto: 0.5, nova: () => <><PudimNovo fatias={2} /><PratoNovo p={[0.225, 0, 0.05]} s={0.75} sem={4} c="#e0463c" dono="lia" /><FatiaPudim p={[0.215, 0.0042, 0.05]} r={[0, 0.7, 0]} /></> },
  { nome: "pudimvazio", cx: [0.3, 0.05, 0.26], alto: 0.75, nova: () => <PudimVazio /> },
  { nome: "forma", cx: [0.2, 0.08, 0.2], alto: 0.55, nova: () => <FormaPudim /> },
  { nome: "pratofeito", cx: [0.2, 0.045, 0.2], alto: 0.62, nova: () => <PratoFeito dono="ele" /> },
  { nome: "pratocomido", cx: [0.62, 0.04, 0.2], alto: 0.7, ry: 0.1, nova: () => <><PratoFeito p={[-0.21, 0, 0]} cheio={0.72} c="#e0463c" dono="lia" /><PratoFeito cheio={0.42} c="#2f9e86" /><PratoFeito p={[0.21, 0, 0]} cheio={0} c="#f0a020" /></> },
  { nome: "pernil", cx: [0.47, 0.22, 0.34], alto: 0.42, nova: () => <PernilNovo /> },
  { nome: "pernilcorte", cx: [0.5, 0.22, 0.34], alto: 0.42, ry: -0.5, nova: () => <PernilNovo cortado={3} /> },
  { nome: "coxinha", cx: [0.24, 0.12, 0.12], alto: 0.34, ry: 0.35, nova: () => <><CoxinhaNova p={[-0.062, 0, -0.01]} farelo /><CoxinhaNova p={[0.052, 0, 0.012]} mordida sem={2} farelo /></> },
  { nome: "macarrao", cx: [0.2, 0.06, 0.2], alto: 0.55, nova: () => <Macarrao dono="lia" /> },
  { nome: "macarrao1", cx: [0.42, 0.06, 0.2], alto: 0.5, ry: 0.2, nova: () => <><Macarrao p={[-0.11, 0, 0]} n={26} sem={2} /><FioMacarrao pts={[[0.06, 0.1, 0], [0.066, 0.07, 0.004], [0.06, 0.045, 0.002], [0.068, 0.022, 0]]} /><FioMacarrao pts={[[0.1, 0.002, 0.03], [0.12, 0.002, 0.05], [0.15, 0.002, 0.03], [0.135, 0.004, 0.012], [0.12, 0.005, 0.034], [0.16, 0.002, 0.06]]} gota={0} /></> },
];
void Pires;
