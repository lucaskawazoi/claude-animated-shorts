import React from "react";
import type { Peca } from "../Bancada";
import { Garfo, Prato } from "../../v4/festa-l2";
import { Colher, Jarra, Tigela } from "../../v4/coisas-l2";
import { Pao } from "../../v4/coisas-l3";
import { CopoLeite } from "../../v4/festa-l2";
import { CopoNovo, Pires, PratoNovo } from "./louca";
import { FatiaPao, Migalhas, PaoFrances } from "./pao";
import { ColherNova, FacaNova, GarfoNovo } from "./talher";
import { BuleNovo, CanecaNova, CopoTermica, GarrafaTermica, JarraNova, TigelaNova, Xicara } from "./servir";
import { BuleVelho } from "./servir-velho";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "prato", cx: [0.2, 0.02, 0.2], alto: 0.62, nova: () => <PratoNovo dono="ele" />, hoje: () => <Prato p={[0, 0, 0]} c="#2f6fd0" /> },
  { nome: "pratos", cx: [0.46, 0.06, 0.24], alto: 0.55, nova: () => <><PratoNovo p={[-0.13, 0, 0]} des="flor" c="#e0463c" dono="lia" sem={2} /><PratoNovo p={[0.11, 0, 0.02]} tipo="ambar" sem={3} lascas={[[0.9, 0.08]]} /><PratoNovo p={[-0.02, 0, -0.17]} fundo c="#2f9e86" sem={4} /></> },
  { nome: "copo", cx: [0.24, 0.1, 0.1], alto: 0.24, nova: () => <><CopoNovo p={[-0.085, 0, 0]} liq="agua" dono="ele" gotas /><CopoNovo p={[0, 0, 0.012]} liq="leite" dono="lia" sem={2} /><CopoNovo p={[0.085, 0, 0]} liq="suco" tipo="liso" cheio={0.6} sem={3} dono="vo" /></>, hoje: () => <CopoLeite p={[0, 0, 0]} /> },
  { nome: "pao", cx: [0.22, 0.06, 0.16], alto: 0.42, nova: () => <><PaoFrances p={[-0.03, 0, -0.035]} r={[0, 0.35, 0]} /><PaoFrances p={[0.045, 0, 0.05]} r={[0, -0.2, 0]} ate={0.62} sem={2} migalha /></>, hoje: () => <Pao p={[0, 0.06, 0]} /> },
  { nome: "fatia", cx: [0.13, 0.13, 0.04], alto: 0.16, ry: 0.35, nova: () => <><FatiaPao p={[0, 0.063, 0]} mordida /><Migalhas p={[0.02, 0, 0.04]} /></>, hoje: () => <Pao p={[0, 0.063, 0]} mordida /> },
  { nome: "talher", cx: [0.2, 0.02, 0.12], alto: 0.75, ry: 0.2, nova: () => <><GarfoNovo p={[0, 0, -0.035]} /><ColherNova p={[0.05, 0.0105, 0.005]} /><FacaNova p={[0, 0, 0.042]} /></>, hoje: () => <><Garfo p={[0, 0, -0.035]} /><Colher p={[0.05, 0.0105, 0.005]} /></> },
  { nome: "bule", cx: [0.4, 0.245, 0.25], alto: 0.3, ry: 0.25, nova: () => <BuleNovo />, hoje: () => <BuleVelho p={[0, 0, 0]} /> },
  { nome: "bule-aberto", cx: [0.4, 0.27, 0.25], alto: 0.62, ry: -0.5, nova: () => <BuleNovo tampa={[0.07, 0.03, -0.75]} />, hoje: () => <BuleVelho p={[0, 0, 0]} tampa={[0.07, 0.03, -0.75]} /> },
  { nome: "caneca", cx: [0.26, 0.1, 0.1], alto: 0.42, nova: ({ t }) => <><CanecaNova p={[-0.075, 0, 0]} ry={0.78} dono="ele" fumaca t={t} /><CanecaNova p={[0.065, 0, 0.01]} ry={0.1} c="#e2503f" f="#ffc531" des="bolinha" liq="leite" dono="mae" sem={2} /></> },
  { nome: "xicara", cx: [0.3, 0.09, 0.14], alto: 0.42, nova: ({ t }) => <><Xicara p={[-0.08, 0, 0]} ry={-0.35} fumaca t={t} /><Xicara p={[0.08, 0, 0.01]} c="#2f6fc9" ry={0.5} cheia={false} /></> },
  { nome: "termica", cx: [0.44, 0.29, 0.14], c: [0.02, 0.145, 0], alto: 0.24, ry: 0.3, nova: () => <><GarrafaTermica p={[-0.05, 0, 0]} /><GarrafaTermica p={[0.17, 0, -0.03]} c="#e2503f" tampa="#6fc3f0" semCopo ry={0.3} /><CopoTermica p={[0.09, 0, 0.09]} c="#6fc3f0" cheio={0.7} r={[0, 0.6, 0]} /></> },
  { nome: "jarra", cx: [0.3, 0.165, 0.12], alto: 0.24, ry: 0.3, nova: () => <><JarraNova p={[-0.075, 0, 0]} /><JarraNova p={[0.085, 0, 0.01]} liq="suco" nivel={0.105} pintura={false} sem={2} r={[0, -0.5, 0]} /></>, hoje: () => <Jarra p={[-0.075, 0, 0]} /> },
  { nome: "tigela", cx: [0.33, 0.075, 0.17], alto: 0.55, ry: 0.2, nova: ({ t }) => <><TigelaNova p={[-0.085, 0, 0]} c="#1fb7a4" leite={0.05} aneis={14} seed={5} t={t} dono="lia" /><TigelaNova p={[0.085, 0, 0]} c="#ffc83a" leite={0.05} aneis={9} seed={3} t={t} ondas={[0.35]} semAneis={[1, 4]} /></>, hoje: () => <><Tigela p={[-0.085, 0, 0]} c="#1fb7a4" leite={0.05} aneis={14} seed={5} t={0.4} /><Tigela p={[0.085, 0, 0]} c="#ffc83a" leite={0.05} aneis={9} seed={3} t={0.4} ondas={[0.35]} semAneis={[1, 4]} /></> },
];
void Pires;
