import React from "react";
import type { Peca } from "../Bancada";
import { PECAS_FRUTA } from "./bancada-fruta";
import { Alface, Laranja, Limao, Pilha, Tomate } from "./fruta";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM, toonM } from "../../v4/malha";
import { Balanca, BancaNova, Caixote, Cavalete, ToldoLona } from "./banca";
// as velhas, na medida delas (TP4 cena 10 e TP5 cena 1), só para comparar
const ToldoVelho: React.FC<{ t: number }> = ({ t }) => <>{Array.from({ length: 9 }, (_, i) => <React.Fragment key={i}><mesh position={[-1.28 + 0.32 * i, 2.62, 0.2]} rotation={[-1.29, 0, 0]} material={toonM(i % 2 ? "#fff3dc" : "#e8453b", "soft", undefined, { side: 2 })} castShadow><planeGeometry args={[0.325, 2.2]} /></mesh><TM geo={GEO.sph} c={i % 2 ? "#fff3dc" : "#e8453b"} p={[-1.28 + 0.32 * i, 2.26 + 0.03 * Math.sin(t * 7 + i * 0.9), 1.26]} s={[0.32, 0.2, 0.05]} /></React.Fragment>)}{[-1.32, 1.32].map((x) => <React.Fragment key={x}><Seg a={[x, 0, 0.6]} b={[x, 2.45, 0.6]} r={0.045} c="#c98a4a" /><Seg a={[x, 0, -0.6]} b={[x, 2.8, -0.6]} r={0.045} c="#c98a4a" /></React.Fragment>)}</>;
const BancaVelha: React.FC<{ t: number }> = ({ t }) => <><Cx s={[2.2, 0.78, 0.8]} p={[0, 0.41, 0]} c="#38a0a8" rd={0.04} /><Cx s={[2.36, 0.08, 0.96]} p={[0, 0.84, 0]} c="#ffe0b0" rd={0.02} /><Cx s={[0.7, 0.34, 0.5]} p={[-0.7, 1.05, 0]} c="#e0a24e" rd={0.03} /><ToldoVelho t={t} /></>;
/** a banca cheia, do jeito que o filme usa */
const Cheia = () => <><Pilha de="laranja" n={14} base={[0.56, 0.4]} p={[0.16, 0, -0.08]} sem={1} /><Alface p={[-0.3, 0, 0.14]} naMesa sem={0} /><Alface p={[-0.26, 0, -0.2]} naMesa sem={2} /><Limao p={[0.52, 0, 0.26]} naMesa sem={0} r={[1.2, 0.3, 0]} /><Limao p={[0.4, 0, 0.32]} naMesa sem={1} /></>;
const noCx = <Pilha de="tomate" n={14} base={[0.5, 0.34]} />;
const banca = ({ t }: { t: number }) => <BancaNova t={t} noCaixote={noCx}><Cheia /></BancaNova>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "banca", cx: [3.1, 2.8, 2.3], c: [0, 1.38, 0.1], ry: 0.42, alto: 0.2, luz: "rua", nova: banca, hoje: BancaVelha },
  { nome: "banca-tampo", cx: [1.5, 0.5, 1], c: [-0.12, 0.92, -0.05], ry: 0.3, alto: 0.62, luz: "rua", nova: banca, hoje: BancaVelha },
  { nome: "banca-dela", cx: [2, 1, 1], c: [0, 0.72, 0.15], ry: 0.4, alto: 0.5, luz: "rua", nova: (x) => <group rotation={[0, Math.PI, 0]}>{banca(x)}</group>, hoje: (x) => <group rotation={[0, Math.PI, 0]}><BancaVelha {...x} /></group> },
  { nome: "banca-vizinhas", cx: [5.6, 2.8, 2.3], c: [0, 1.38, 0.1], ry: 0.2, alto: 0.2, luz: "rua", nova: ({ t }) => <><BancaNova p={[-1.55, 0, 0]} t={t} sem={0} /><BancaNova p={[1.75, 0, 0]} t={t} sem={3} c="#3f8f4a" saia="#e0862c" /><BancaNova p={[0.2, 0, -3.4]} t={t} sem={2} c="#3f7fd6" saia="#c8506a" simples /></> },
  { nome: "banca-saia", cx: [3.4, 3.4, 2.8], c: [0, 1.7, 0.1], ry: 0.42, alto: 0.15, luz: "rua", nova: ({ t }) => <BancaNova t={t} toldo={{ saia: 0.8, semPeso: true }} noCaixote={noCx}><Cheia /></BancaNova> },
  { nome: "caixote", cx: [0.62, 0.24, 0.44], ry: 0.45, nova: () => <Caixote s={[0.62, 0.19, 0.44]}><Tomate p={[0.1, 0.01, 0.02]} naMesa /></Caixote>, hoje: () => <Cx s={[0.7, 0.34, 0.5]} p={[0, 0.17, 0]} c="#e0a24e" rd={0.03} /> },
  { nome: "toldo", cx: [3.3, 2.9, 2.3], c: [0, 1.6, 0.2], ry: 0.45, alto: 0.34, luz: "rua", nova: ({ t }) => <ToldoLona t={t} />, hoje: ToldoVelho },
  { nome: "balanca", cx: [0.4, 0.88, 0.36], c: [0, 0.46, 0], ry: 0.3, alto: 0.16, nova: ({ t }) => <Balanca p={[0, 0.88, 0]} t={t} peso={0.22}><Laranja p={[0, 0.0, 0]} naMesa s={0.8} /></Balanca> },
  { nome: "cavalete", cx: [0.6, 0.86, 0.9], ry: 0.55, nova: () => <Cavalete chinelo /> },
  ...PECAS_FRUTA,
];
