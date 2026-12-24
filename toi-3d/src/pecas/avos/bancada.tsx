import React from "react";
import { PI } from "../../v4/num";
import { CaixaCurativos, Curativo, Lanche } from "./lanche";
import { Caixa7, Lanche7, Tira7 } from "./velho-lanche";
import { RosquinhaGigante } from "./rosquinha";
import { Barraca } from "./barraca";
import { Padaria as PadariaVelha, Rosquinha as RosquinhaVelha } from "../../v4/coisas-l5";
import type { Peca } from "../Bancada";
import { PontoVelho } from "./ponto";
import { CadeiraBalanco } from "./cadeira";
import { Varanda } from "./varanda";
import { RelogioPulso } from "./pulso";
import { RelogioParede } from "./parede";
import { GuardaChuvaDele } from "./guardachuva";
import { Mala } from "./mala";
import { ColchaoListrado } from "./colchao";
import { Manga, Mangueira, Muda } from "./mangueira";
import { GuardaChuva } from "../../v4/gente-fila";
import * as H from "./velho";
import { MochilaRaio } from "./mochila";
export const PECAS: Peca[] = [
  { nome: "avo-mochila", cx: [0.9, 1.05, 0.8], ry: 0.45, alto: 0.12, nova: () => <group position={[0, 0.39, 0]} rotation={[0, PI, 0]}><MochilaRaio /></group> },
  { nome: "avo-mochila-a", cx: [0.9, 1.15, 0.8], ry: -0.4, alto: 0.3, nova: () => <group position={[0, 0.39, 0]} rotation={[0, PI, 0]}><MochilaRaio aberta /></group> },
  { nome: "avo-mochila-f", cx: [0.9, 1.05, 0.8], ry: 0.5, alto: 0.12, nova: () => <group position={[0, 0.39, 0]}><MochilaRaio /></group> },
  { nome: "avo-cadeira", cx: [1.25, 1.4, 0.72], ry: 0.95, nova: () => <CadeiraBalanco a={0.06} />, hoje: () => <H.CadeiraBalanco a={0.06} /> },
  { nome: "avo-varanda", cx: [5.4, 2.9, 3], c: [-0.2, 1.7, 0], ry: 0.45, alto: 0.12, luz: "manha", nova: ({ t }) => <group position={[0, 0.3, 0]}><Varanda t={t} semFrente /></group> },
  { nome: "avo-janela", cx: [2, 1.3, 0.5], c: [-1.72, 1.55, -1.3], ry: 0.3, luz: "manha", nova: ({ t }) => <group position={[0, 0.3, 0]}><Varanda t={t} semFrente /></group> },
  { nome: "avo-porta", cx: [1.9, 1.7, 0.5], c: [1.9, 1.25, -1.2], ry: -0.3, luz: "manha", nova: ({ t }) => <group position={[0, 0.3, 0]}><Varanda t={t} semFrente /></group> },
  { nome: "avo-pulso", cx: [0.24, 0.1, 0.24], c: [0, 0, 0.06], ry: 0.3, alto: 0.12, nova: () => <RelogioPulso />, hoje: () => <H.Relogio /> },
  { nome: "avo-parede", cx: [0.36, 0.36, 0.06], c: [0, 0, 0], ry: 0.4, parede: true, nova: ({ t }) => <RelogioParede p={[0, 0, 0]} h={4} m={12} t={t} />, hoje: ({ t }) => <H.RelogioParede p={[0, 0, 0]} h={4} m={12} t={t} /> },
  { nome: "avo-guardachuva", cx: [1.26, 1.24, 1.26], c: [0, 0.36, 0], ry: 0.4, alto: -0.1, nova: () => <GuardaChuvaDele abre={1} />, hoje: () => <GuardaChuva abre={1} c="#ffc42e" c2="#fff6df" /> },
  { nome: "avo-guardachuva-f", cx: [0.3, 1.24, 0.3], c: [0, 0.36, 0], ry: 0.4, nova: () => <GuardaChuvaDele abre={0} />, hoje: () => <GuardaChuva abre={0} c="#ffc42e" c2="#fff6df" /> },
  { nome: "avo-mala", cx: [0.62, 0.3, 0.46], ry: 0.6, alto: 0.5, nova: () => <Mala />, hoje: () => <H.Mala7 /> },
  { nome: "avo-mala-a", cx: [0.62, 0.55, 0.6], ry: 0.6, alto: 0.5, nova: () => <Mala abre={0.9} />, hoje: () => <H.Mala7 abre={0.9} /> },
  { nome: "avo-colchao", cx: [1.35, 0.35, 2.05], ry: 0.7, alto: 0.5, nova: () => <ColchaoListrado />, hoje: () => <H.Colchao7 /> },
  { nome: "avo-colchao-f", cx: [1.35, 0.6, 2.05], ry: 0.7, alto: 0.4, nova: () => <ColchaoListrado funda={[[0, 0.1, 0.9]]} dobra={0.35} />, hoje: () => <H.Colchao7 funda={[[0, 0.1, 0.9]]} dobra={0.35} /> },
  { nome: "avo-manga", cx: [0.24, 0.5, 0.24], c: [0, 0.05, 0], ry: 0.4, luz: "rua", nova: () => <Manga p={[0, 0.02, 0]} fio={0.22} /> },
  { nome: "avo-mangueira", cx: [5.6, 6.4, 3.4], ry: 0.35, alto: 0.02, luz: "rua", nova: ({ t }) => <Mangueira t={t} /> },
  { nome: "avo-tronco", cx: [1.6, 1.9, 1.2], c: [0, 0.9, 0], ry: 0.35, alto: 0.05, luz: "rua", nova: ({ t }) => <Mangueira t={t} /> },
  { nome: "avo-muda", cx: [0.7, 1.15, 0.6], ry: 0.4, alto: 0.25, luz: "rua", nova: ({ t }) => <Muda t={t} /> },
  { nome: "avo-lanche", cx: [0.5, 0.26, 0.3], ry: 0.4, alto: 0.4, nova: () => <><Lanche p={[-0.13, 0, 0]} r={[0, 0.3, 0]} /><Lanche p={[0.13, 0, 0.02]} r={[0, 0.3, 0]} outro /></>, hoje: () => <><Lanche7 p={[-0.13, 0, 0]} r={[0, 0.3, 0]} /><Lanche7 p={[0.13, 0, 0.02]} r={[0, 0.3, 0]} outro /></> },
  { nome: "avo-lanche-a", cx: [0.56, 0.24, 0.3], ry: 0.4, alto: 0.6, nova: () => <><Lanche p={[-0.14, 0, 0]} r={[0, 0.25, 0]} aberto={1} mordida={0.6} /><Lanche p={[0.19, 0, 0.02]} r={[0, 0.35, 0]} outro azul={0.8} /></>, hoje: () => <><Lanche7 p={[-0.14, 0, 0]} r={[0, 0.25, 0]} aberto={1} /><Lanche7 p={[0.19, 0, 0.02]} r={[0, 0.35, 0]} outro azul={0.8} /></> },
  { nome: "avo-caixa", cx: [0.42, 0.3, 0.3], ry: 0.5, alto: 0.5, nova: () => <CaixaCurativos velha={1} tesoura />, hoje: () => <Caixa7 velha={1} /> },
  { nome: "avo-caixa-a", cx: [0.42, 0.36, 0.34], ry: 0.5, alto: 0.6, nova: () => <CaixaCurativos abre={1} sobra={16} tesoura />, hoje: () => <Caixa7 abre={1} sobra={16} /> },
  { nome: "avo-curativo", cx: [0.3, 0.17, 0.05], c: [0, 0.06, 0], ry: 0.3, parede: true, nova: () => <><Curativo p={[-0.075, 0.115, 0.017]} r={[0, 0, 0.1]} sem={1} /><Curativo p={[0.075, 0.105, 0.017]} r={[0, 0, -0.12]} sem={2} /><Curativo p={[-0.065, 0.04, 0.017]} r={[0, 0, 0.06]} sem={0} /><Curativo p={[0.05, -0.012, 0.008]} em sem={2} /><Curativo p={[0.1, -0.016, 0.008]} r={[0, 0, -0.06]} em sem={1} /></>, hoje: () => <><Tira7 p={[-0.075, 0.115, 0.01]} r={[0, 0, 0.1]} /><Tira7 p={[0.075, 0.105, 0.01]} r={[0, 0, -0.12]} /><Tira7 p={[-0.065, 0.04, 0.01]} r={[0, 0, 0.06]} /><Tira7 p={[0.05, -0.012, 0.01]} em /><Tira7 p={[0.1, -0.016, 0.01]} r={[0, 0, -0.06]} em /></> },
  { nome: "avo-ponto", cx: [3.2, 2.7, 1.5], ry: 0.4, alto: 0.05, luz: "rua", nova: ({ t }) => <PontoVelho t={t} /> },
  { nome: "avo-rosquinha", cx: [3, 3, 1.1], c: [0, 1.52, 0], ry: 0.45, alto: 0.02, luz: "rua", nova: () => <group position={[0, 1.51, 0]}><RosquinhaGigante s={1.4} giro={0.35} /></group>, hoje: () => <group position={[0, 1.51, 0]}><RosquinhaVelha s={1.4} giro={0.35} /></group> },
  { nome: "avo-barraca", cx: [6, 6.6, 3], c: [0, 3, 0], ry: 0.4, alto: 0.0, luz: "rua", nova: ({ t }) => <Barraca t={t} nos={3} fios={2} />, hoje: ({ t }) => <group scale={1.25}><PadariaVelha t={t} /></group> },
];
