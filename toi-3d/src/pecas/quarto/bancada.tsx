import React from "react";
import type { Peca } from "../Bancada";
import * as V from "./velho";
import { Janela } from "../../v4/quarto";
import { CE, CLI, JN, PT, S6 } from "./medidas";
import { CamaDele } from "./cama-dele";
import { BercoQ, CamaDaLia, MobileQ } from "./cama-dela";
import { JanelaNaBancada, ParedeDeProva } from "./janela";
import { ChineloAvo, Mesinha, VasoAvo } from "./mesinha";
import { PortaNaBancada } from "./porta";
import { GuardaQ } from "./guarda";
import { BrinquedosQ, TapeteQ } from "./chao";
import { LustreQ, PrateleiraQ, RabiscoQ } from "./prateleira";

const neg = (p: [number, number, number]) => [-p[0], -p[1], -p[2]] as [number, number, number];
const cort = (C: typeof V.Cortina6, t: number) => <>{[-1, 1].map((k) => <group key={k} position={[k * (JN.w / 2 + 0.26), 2.5 - JN.y, 0.15]}><C k={k as 1 | -1} t={t} vento={0.15} abre={0.42} /></group>)}</>;
const PORTA_R: [number, number][] = V.RISCOS_1ANO as any;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> }. Cada uma mexe só na sua linha */
export const PECAS: Peca[] = [
  { nome: "cama-dele", cx: [2.25, 1.26, 1.1], ry: 0.55, luz: "noite", nova: () => <group position={neg(CE.p)}><CamaDele /></group>, hoje: () => <group position={neg(CE.p)}><V.CamaEle /></group> },
  { nome: "cama-lia", cx: [1.9, 1.07, 0.95], ry: -0.55, luz: "noite", nova: () => <group position={neg(CLI.p)}><CamaDaLia /></group>, hoje: () => <group position={neg(CLI.p)}><V.CamaLia /></group> },
  { nome: "berco-irma", cx: [1.32, 1.16, 0.75], ry: 0.5, luz: "noite", nova: () => <group position={neg(CLI.p)}><BercoQ /></group>, hoje: () => <group position={neg(CLI.p)}><V.Berco /></group> },
  { nome: "mobile", cx: [0.6, 0.7, 0.6], c: [0, 0.42, 0], ry: 0.3, alto: 0.05, luz: "noite", nova: ({ t }) => <group position={[0, 0.77, 0]}><MobileQ gira={t} /></group> },
  { nome: "janela-quarto", cx: [2.7, 1.9, 0.4], c: [0, 0, -0.2], parede: true, ry: 0.35, luz: "noite", nova: ({ t }) => <JanelaNaBancada t={t} aberta={0.3} />, hoje: ({ t }) => <><ParedeDeProva w={JN.w} h={JN.h} /><Janela p={[0, 0, 0]} w={JN.w} h={JN.h} hora="noite" t={t} aberta={0.3} cortina={0} />{cort(V.Cortina6, t)}</> },
  { nome: "mesinha-vaso", cx: [0.5, 1.2, 0.5], ry: 0.4, luz: "noite", nova: () => <><Mesinha p={[0, 0, 0]} /><VasoAvo p={[0, 0.625, 0]} /></>, hoje: () => <><V.MesaVaso p={[0, 0, 0]} /><V.Vaso6 p={[0, 0.625, 0]} /></> },
  { nome: "chinelo-avo", cx: [0.14, 0.05, 0.28], c: [0, 0.02, 0], alto: 0.7, nova: () => <><ChineloAvo r={[-Math.PI / 2, 0, 0]} p={[0, 0.012, 0]} /><ChineloAvo r={[Math.PI / 2, 0, 0.35]} p={[0.17, 0.05, -0.02]} /></> },
  { nome: "porta-quarto", cx: [1.25, 2.25, 0.2], ry: 0.4, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group>, hoje: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><V.Porta6 riscos={PORTA_R as any} /></group></group> },
  { nome: "guarda-roupa", cx: [1.35, 2.45, 0.7], ry: 0.45, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ abre={0.35} /></group></group>, hoje: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><V.Guarda abre={0.35} /></group></group> },
  { nome: "tapete-trapo", cx: [2, 0.05, 2], alto: 0.6, luz: "noite", nova: () => <group position={[-0.1, 0, -0.62]}><TapeteQ /></group>, hoje: () => <group position={[-0.1, 0, -0.62]}><V.Tapete6 /></group> },
  { nome: "brinquedos-chao", cx: [3.2, 0.3, 1.6], c: [0.5, 0.12, 0.4], alto: 0.4, luz: "noite", nova: () => <BrinquedosQ />, hoje: () => <V.Miudezas /> },
  { nome: "prateleira-quarto", cx: [1.4, 0.5, 0.26], c: [0, 0.18, 0], parede: true, ry: 0.35, luz: "noite", nova: () => <PrateleiraQ />, hoje: () => <group position={[1.55, -1.86, -S6.z - 0.13]}><V.Miudezas semChao /></group> },
  { nome: "lustre-quarto", cx: [0.62, 0.5, 0.62], c: [0, -0.22, 0], ry: 0.3, alto: -0.1, luz: "noite", nova: () => <LustreQ p={[0, 0, 0]} acesa />, hoje: () => <V.Lustre p={[0, 0, 0]} acesa /> },
  { nome: "rabiscos-lia", cx: [1.1, 0.35, 0.02], c: [0, 0, 0], parede: true, ry: 0.2, nova: () => <>{[0, 1, 2].map((k) => <RabiscoQ key={k} k={k} p={[(k - 1) * 0.38, 0, 0]} rz={0.05 * (k - 1)} fundo={0.008} />)}</>, hoje: () => <>{[0, 1, 2].map((k) => <V.Rabisco key={k} k={k} p={[(k - 1) * 0.38, 0, 0]} rz={0.05 * (k - 1)} />)}</> },
  { nome: "porta-riscos", cx: [0.12, 0.36, 0.02], c: [0.5, 0.78, 0.08], ry: 0.3, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-maca", cx: [0.2, 0.3, 0.1], c: [0.34, 0.98, 0.06], ry: -0.45, alto: 0.15, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-pe", cx: [0.9, 0.4, 0.3], c: [0, 0.12, 0.1], ry: 0.35, alto: 0.5, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} /></group></group> },
  { nome: "porta-aberta", cx: [1.25, 2.25, 0.9], c: [0, 1.1, 0.3], ry: 0.7, alto: 0.2, luz: "noite", nova: () => <group rotation={[0, -Math.PI / 2, 0]} position={[PT.z, 0, 0]}><group position={[S6.w / 2, 0, 0]}><PortaNaBancada riscos={PORTA_R as any} abre={0.55} maca={0.6} /></group></group> },
  { nome: "guarda-dentro", cx: [1.3, 1.6, 0.6], c: [0, 1.2, 0.1], ry: 0.05, alto: 0.05, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ abre={0.95} /></group></group> },
  { nome: "guarda-cima", cx: [0.6, 0.4, 0.5], c: [0.1, 2.25, 0.1], ry: 0.4, alto: 0.5, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-baixo", cx: [0.9, 0.6, 0.3], c: [0.15, 0.4, 0.32], ry: 0.25, alto: 0.15, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-lado", cx: [0.1, 1.2, 0.6], c: [0.63, 0.6, 0], ry: 1.2, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-giz", cx: [0.1, 0.62, 0.45], c: [0.63, 0.6, 0], ry: 1.35, alto: 0.1, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
  { nome: "guarda-chave", cx: [0.4, 0.4, 0.1], c: [0, 0.95, 0.33], ry: -0.2, alto: 0.05, luz: "noite", nova: () => <group rotation={[0, Math.PI / 2, 0]}><group position={[-2.39, 0, -0.62]}><GuardaQ /></group></group> },
];
void React;
