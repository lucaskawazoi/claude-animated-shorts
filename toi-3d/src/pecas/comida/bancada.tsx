import React from "react";
import type { Peca } from "../Bancada";
import { Garfo, Prato } from "../../v4/festa-l2";
import { Colher } from "../../v4/coisas-l2";
import { Pao } from "../../v4/coisas-l3";
import { CopoLeite } from "../../v4/festa-l2";
import { CopoNovo, Pires, PratoNovo } from "./louca";
import { FatiaPao, Migalhas, PaoFrances } from "./pao";
import { ColherNova, FacaNova, GarfoNovo } from "./talher";
import { BoloAniversario, BoloCasamento, BoloNaCabeca, FatiaNova, NoivoAcucar } from "./bolo";
import { Bolo, FatiaBolo } from "../../v4/festa-l2";
import { GEO } from "../../v4/malha";
import { P } from "../formas";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "prato", cx: [0.2, 0.02, 0.2], alto: 0.62, nova: () => <PratoNovo dono="ele" />, hoje: () => <Prato p={[0, 0, 0]} c="#2f6fd0" /> },
  { nome: "pratos", cx: [0.46, 0.06, 0.24], alto: 0.55, nova: () => <><PratoNovo p={[-0.13, 0, 0]} des="flor" c="#e0463c" dono="lia" sem={2} /><PratoNovo p={[0.11, 0, 0.02]} tipo="ambar" sem={3} lascas={[[0.9, 0.08]]} /><PratoNovo p={[-0.02, 0, -0.17]} fundo c="#2f9e86" sem={4} /></> },
  { nome: "copo", cx: [0.24, 0.1, 0.1], alto: 0.24, nova: () => <><CopoNovo p={[-0.085, 0, 0]} liq="agua" dono="ele" gotas /><CopoNovo p={[0, 0, 0.012]} liq="leite" dono="lia" sem={2} /><CopoNovo p={[0.085, 0, 0]} liq="suco" tipo="liso" cheio={0.6} sem={3} dono="vo" /></>, hoje: () => <CopoLeite p={[0, 0, 0]} /> },
  { nome: "pao", cx: [0.22, 0.06, 0.16], alto: 0.42, nova: () => <><PaoFrances p={[-0.03, 0, -0.035]} r={[0, 0.35, 0]} /><PaoFrances p={[0.045, 0, 0.05]} r={[0, -0.2, 0]} ate={0.62} sem={2} migalha /></>, hoje: () => <Pao p={[0, 0.06, 0]} /> },
  { nome: "fatia", cx: [0.13, 0.13, 0.04], alto: 0.16, ry: 0.35, nova: () => <><FatiaPao p={[0, 0.063, 0]} mordida /><Migalhas p={[0.02, 0, 0.04]} /></>, hoje: () => <Pao p={[0, 0.063, 0]} mordida /> },
  { nome: "talher", cx: [0.2, 0.02, 0.12], alto: 0.75, ry: 0.2, nova: () => <><GarfoNovo p={[0, 0, -0.035]} /><ColherNova p={[0.05, 0.0105, 0.005]} /><FacaNova p={[0, 0, 0.042]} /></>, hoje: () => <><Garfo p={[0, 0, -0.035]} /><Colher p={[0.05, 0.0105, 0.005]} /></> },
  { nome: "bolocasamento", cx: [0.42, 0.51, 0.42], alto: 0.24, ry: 0.35, nova: () => <BoloCasamento /> },
  { nome: "bolodedo", cx: [0.24, 0.16, 0.24], c: [0, 0.13, 0.12], alto: 0.2, ry: 0.3, nova: () => <BoloCasamento r={[0, Math.PI - 0.42, 0]} /> },
  { nome: "noivo", cx: [0.05, 0.11, 0.05], alto: 0.12, ry: 0.3, nova: () => <NoivoAcucar /> },
  { nome: "bolonacabeca", cx: [0.44, 0.52, 0.44], c: [0, 0.42, 0], alto: 0.16, ry: 0.3, nova: () => <><P geo={GEO.esf} p={[0, 0.17, 0]} s={0.34} m="pele" c="#ffffff" />{[-1, 1].map((k) => <P key={k} geo={GEO.sph} p={[k * 0.052, 0.184, 0.158]} s={[0.05, 0.08, 0.02]} m="plasticoBrilho" c="#17122b" />)}<BoloNaCabeca p={[0, 0.34, 0]} /></> },
  { nome: "boloaniversario", cx: [0.34, 0.24, 0.34], alto: 0.42, nova: ({ t }) => <BoloAniversario p={[0, 0, 0]} f={(i) => (i < 5 ? 1 : 0)} t={t} />, hoje: ({ t }) => <Bolo p={[0, 0, 0]} f={(i) => (i < 5 ? 1 : 0)} t={t} /> },
  { nome: "fatiabolo", cx: [0.1, 0.09, 0.12], c: [0, 0.045, -0.05], alto: 0.4, ry: 0.75, nova: ({ t }) => <FatiaNova p={[0, 0, 0]} f={1} t={t} migalha />, hoje: ({ t }) => <FatiaBolo p={[0, 0, 0]} f={1} t={t} /> },
];
void Pires;
