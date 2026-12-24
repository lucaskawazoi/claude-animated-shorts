import React from "react";
import type { Peca } from "../Bancada";
import { PECAS as campo } from "../campo/bancada";
import { ChaveInglesa, Porca } from "../../elenco/objetos-adultos";
import { Fileira } from "./chave";
import { CaixaRobo, Digital, Manual, ParafusoCostas, Pecinha, PortinhaNova } from "./robo";
import { ImaNovo } from "./ima";
import { GuindasteNovo } from "./guindaste";
import { Pilar, Ponte } from "../../tp2b/lugar-ponte";
import { Caixa } from "../formas";
/** uma linha por peça: `hoje` e `nova` chamam a mesma casca, que escolhe pela arte do plano */
const nos = (f: (t: number) => React.ReactNode) => ({ nova: ({ t }: { t: number }) => <>{f(t)}</>, hoje: ({ t }: { t: number }) => <>{f(t)}</> });
export const PECAS: Peca[] = [
  { nome: "chaveinglesa", cx: [0.24, 0.72, 0.06], c: [0, 0.4, 0], alto: 0.15, ry: 0.35, ...nos(() => <ChaveInglesa p={[0, 0.4, 0]} />) },
  { nome: "porca", cx: [0.24, 0.4, 0.24], c: [0, 0.2, 0], alto: 0.35, ...nos(() => <Porca p={[0, 0.2, 0]} />) },
  { nome: "fileiraponte", cx: [0.9, 0.12, 0.3], c: [0, 0.05, 0], alto: 0.5, nova: ({ t }) => <><Caixa s={[1.1, 0.03, 0.34]} p={[0, 0.015, 0]} m="metalPintado" c="#e8574c" />{[-0.09, 0.09].map((z, i) => <Fileira key={i} a={[-0.45, 0.03, z]} b={[0.45, 0.03, z]} q={8} t={t} sem={i * 9} />)}</> },
  { nome: "ponteferro", cx: [6.5, 4.6, 1], c: [0, 2.4, 0], alto: 0.12, ry: 0.45, ...nos((t) => <group position={[-0.75, -9.1, 0.36]}><Ponte t={t} /></group>) },
  { nome: "pilarponte", cx: [7, 11, 7], c: [0, 5.2, -1], alto: 0.2, ry: 0.4, ...nos(() => <Pilar racha={0.6} />) },
  { nome: "ima", cx: [3.7, 3.9, 3.7], c: [0, 3.2, 0], alto: 0.1, ry: 0.4, nova: ({ t }) => <ImaNovo p={[0, 1.6, 0]} t={t} /> },
  { nome: "imaporbaixo", cx: [3.7, 0.7, 3.7], c: [0, 4, 0], alto: -0.7, ry: 0.4, nova: ({ t }) => <ImaNovo p={[0, 4, 0]} t={t} soDisco /> },
  { nome: "guindaste", cx: [13, 11.5, 3.6], c: [2, 5, 0], alto: 0.12, ry: 0.35, nova: ({ t }) => <GuindasteNovo t={t} /> },
  { nome: "guindastecabine", cx: [3.2, 2.6, 2.6], c: [2.8, 1.6, 0], alto: 0.12, ry: 0.55, nova: ({ t }) => <GuindasteNovo t={t} /> },
  { nome: "portinha", cx: [2.6, 2.3, 1.2], c: [0, 1.2, 0], alto: 0.12, ry: 0.3, nova: ({ t }) => <group position={[0, 1.2, 0]}><PortinhaNova giro={t} bate={0.5} /></group> },
  { nome: "pecinha", cx: [0.02, 0.008, 0.008], c: [0, 0.006, 0], alto: 0.3, ry: 0.2, nova: () => <><Pecinha p={[-0.005, 0.004, 0]} r={[0, 0.3, 0]} /><Pecinha p={[0.006, 0.004, 0.002]} r={[0, -0.4, 0]} queima={1} /></> },
  { nome: "parafusocostas", cx: [0.32, 0.14, 0.08], c: [0, 0.1, 0], alto: 0.1, ry: 0.4, nova: () => <><ParafusoCostas p={[-0.08, 0.1, 0]} /><ParafusoCostas p={[0.08, 0.1, 0]} soFuro /><Digital p={[0.02, 0.05, 0.02]} /></> },
  { nome: "caixarobo", cx: [1.4, 0.75, 1.1], c: [0.15, 0.36, 0], alto: 0.45, ry: 0.4, nova: () => <><CaixaRobo laco /></> },
  { nome: "manual", cx: [0.42, 0.05, 0.3], c: [0, 0.02, 0], alto: 0.8, ry: 0.1, nova: () => <Manual esq={1} dir={2} /> },
  ...campo,
];
