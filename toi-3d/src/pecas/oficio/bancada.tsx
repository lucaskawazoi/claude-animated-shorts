import React from "react";
import type { Peca } from "../Bancada";
import { PI } from "../../v4/num";
import { GEO, Seg, TM } from "../../v4/malha";
import { Tenis } from "../../v4/ator";
import { Balde, Bola } from "../../v4/mundo";
import { Martelo } from "../../v4/coisas";
import { HEROI } from "../../elenco/gente";
import { TenisNovo } from "./tenis";
import { BolaNova } from "./bola";
import { ColeiraNova, GuiaNova } from "./coleira";
import { CaixaFerramenta, MarteloNovo } from "./ferramenta";
import { LanternaNova } from "./lanterna";
import { GiganteNovo } from "./gigante";
import { BaldeNovo, RegadorNovo } from "./balde";
import { DespertadorNovo } from "./despertador";
import { CornetaNova, TamborNovo } from "./banda";
/** cada peça mora no seu arquivo; aqui só a linha dela */
export const PECAS: Peca[] = [
  { nome: "tenis", cx: [0.56, 0.26, 0.44], nova: () => <>{([-1, 1] as const).map((k) => <group key={k} position={[k * 0.15, 0.123, k > 0 ? 0.02 : -0.04]} rotation={[0, k * 0.16, 0]}><TenisNovo d={HEROI} lod={0} pe={k} /></group>)}</>, hoje: () => <>{[-1, 1].map((k) => <group key={k} position={[k * 0.15, 0.123, k > 0 ? 0.02 : -0.04]} rotation={[0, k * 0.16, 0]}><Tenis d={HEROI} lod={0} /></group>)}</> },
  { nome: "bola", cx: [0.27, 0.25, 0.27], nova: () => <BolaNova p={[0, 0.125, 0]} giro={[0.4, 0.6, 0.1]} />, hoje: () => <Bola p={[0, 0.125, 0]} giro={[0.4, 0.6, 0.1]} /> },
  { nome: "coleira", cx: [0.5, 0.16, 0.34], nova: () => <><ColeiraNova p={[-0.06, 0.03, 0]} /><GuiaNova a={[0.06, 0.03, 0.12]} b={[0.24, 0.02, -0.08]} /></>, hoje: () => <><TM geo={GEO.tor} c="#e2352f" p={[-0.06, 0.03, 0]} r={[PI / 2, 0, 0]} s={[0.26, 0.26, 0.4]} /><TM geo={GEO.sph} c="#ffcf3a" p={[-0.06, 0.02, 0.14]} s={[0.08, 0.08, 0.02]} /></> },
  { nome: "ferramenta", cx: [0.5, 0.34, 0.26], nova: () => <CaixaFerramenta p={[0, 0, 0]} abre={0.8} /> },
  { nome: "martelo", cx: [0.14, 0.34, 0.05], nova: () => <MarteloNovo p={[0, 0, 0]} />, hoje: () => <Martelo p={[0, 0, 0]} s={0.25} /> },
  { nome: "lanterna", cx: [0.3, 0.13, 0.13], nova: () => <LanternaNova a={[-0.02, 0.062, 0]} b={[1, 0.062, 0.2]} />, hoje: () => <><Seg a={[-0.14, 0.062, -0.02]} b={[0.06, 0.062, 0.016]} r={0.034} c="#e8453b" /><Seg a={[0.05, 0.062, 0.014]} b={[0.11, 0.062, 0.026]} r={0.036} r2={0.062} c="#ffc42e" /></> },
  { nome: "gigante", cx: [6, 5.6, 3.4], c: [0, 2.7, 0.2], ry: 0.15, alto: 0.1, nova: () => <GiganteNovo><ColeiraNova p={[0, 2.78, 0.1]} r={[0.12, 0, 0]} raio={1.02} larg={0.42} cai={0.12} /></GiganteNovo> },
  { nome: "coleira-costas", cx: [0.075, 0.05, 0.075], c: [0.1, 0.03, -0.09], ry: 2.3, nova: () => <ColeiraNova p={[0, 0.03, 0]} /> },
  { nome: "balde", cx: [0.5, 0.5, 0.5], nova: () => <BaldeNovo p={[0, 0, 0]} alca={0.3} />, hoje: () => <Balde p={[0, 0, 0]} /> },
  { nome: "regador", cx: [0.56, 0.42, 0.26], c: [0.1, 0.2, 0], nova: () => <RegadorNovo p={[0, 0.38, 0]} /> },
  { nome: "corneta", cx: [0.8, 0.26, 0.22], c: [-0.07, 0.14, 0], ry: -0.5, nova: () => <CornetaNova /> },
  { nome: "tambor", cx: [0.3, 0.17, 0.3], nova: () => <TamborNovo /> },
  { nome: "despertador", cx: [0.16, 0.21, 0.09], ry: 0.3, nova: () => <DespertadorNovo h={6} m={0} t={1.2} /> },
  { nome: "despertador-costas", cx: [0.16, 0.21, 0.09], ry: 3.5, nova: () => <DespertadorNovo h={6} m={0} t={1.2} toca={1} /> },
];
