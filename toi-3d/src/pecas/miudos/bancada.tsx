import React from "react";
import type { Peca } from "../Bancada";
import { V3 } from "../../v4/num";
import { GEO, Traco } from "../../v4/malha";
import { NaMao } from "../arte";
import { Ave } from "../bichos/aves";
import { FILHOTE } from "../bichos/corre";
import { edreT } from "../../v4/quarto";
import { P } from "../formas";
import { Almofada, Manta, Biscoito, Bilhete, Botao, ChapeuFlor, Cone, Lata, Novelo, PeMeia, Queijo, Sardinha } from "./miudos";
import { Ninho } from "./ninho";
import { CaixaGato, Ovo, Travesseiro } from "./chegar";
import { Laranja } from "../feira/fruta";
const PI = Math.PI;
/** a mesma peça dos dois lados: a casca escolhe a velha ou a nova pela arte do quadro */
const so = (nome: string, cx: V3, F: React.FC<{ t: number }>, x: Partial<Peca> = {}): Peca => ({ nome, cx, nova: F, hoje: F, ...x });
export const PECAS: Peca[] = [
  so("ninho", [0.95, 0.5, 0.7], ({ t }) => <Ninho p={[0, 0.3, 0]} t={t} s={0.68} />, { c: [0, 0.28, 0], ry: 0.15, alto: 0.5, luz: "rua" }),
  so("ninho-filhote", [0.7, 0.42, 0.7], ({ t }) => <><Ninho p={[0, 0.3, 0]} t={t} s={0.68} /><Ave e={FILHOTE} p={[0, 0.28, 0.02]} ry={0.35} s={0.15} t={t} /></>, { c: [0, 0.36, 0], ry: 0.2, alto: 0.25, luz: "rua" }),
  so("lata-atum", [0.21, 0.11, 0.21], () => <Lata p={[0, 0.005, 0]} s={0.2} />, { ry: 0.2, alto: 0.42 }),
  so("queijo", [0.32, 0.25, 0.18], () => <Queijo p={[0, 0.108, 0]} s={0.3} />, { c: [0, 0.11, 0], ry: 0.45, alto: 0.38 }),
  so("sardinha", [0.3, 0.1, 0.06], () => <Sardinha p={[0.03, 0.055, 0]} s={0.24} />, { c: [0, 0.055, 0], ry: 0.25, alto: 0.2 }),
  so("novelo", [0.18, 0.17, 0.18], () => <Novelo p={[0, 0.084, 0]} s={0.17} />, { ry: 0.35, alto: 0.3 }),
  so("botao", [0.155, 0.155, 0.05], () => <Botao p={[0, 0.078, 0]} r={[1.35, 0, 0]} s={0.15} />, { c: [0, 0.078, 0], ry: 0.35, alto: 0.12 }),
  so("biscoito-mordido", [0.175, 0.175, 0.05], () => <Biscoito p={[0, 0.09, 0]} r={[-0.2, 0, 0]} s={0.17} />, { c: [0, 0.088, 0], ry: 0.3, alto: 0.25 }),
  so("biscoito-inteiro", [0.175, 0.175, 0.05], () => <Biscoito p={[0, 0.09, 0]} r={[-0.2, 0, 0]} s={0.17} mordido={false} />, { c: [0, 0.088, 0], ry: 0.3, alto: 0.25 }),
  so("pe-de-meia", [0.27, 0.26, 0.2], () => <><PeMeia p={[-0.07, 0.05, 0]} s={0.17} furo dedo={0.3} lado={1} /><PeMeia p={[0.07, 0.05, 0]} r={[0, 0.1, -0.08]} s={0.17} lado={-1} /></>, { c: [0, 0.125, 0], ry: 0.25, alto: 0.15 }),
  so("bilhete", [0.22, 0.13, 0.04], () => <Bilhete p={[0, 0.066, 0]} r={[-0.15, 0, 0.05]} s={0.72} />, { c: [0, 0.066, 0], ry: 0.3, alto: 0.2 }),
  so("cone", [0.4, 0.58, 0.4], () => <Cone p={[0, 0, 0]} />, { ry: 0.45, alto: 0.3 }),
  /** com o contorno que a mão dá: o traço só pega a silhueta, nunca o fio e o desenho */
  so("miudos-na-mao", [0.62, 0.36, 0.2], () => <Traco.Provider value={0.0045}><NaMao><Lata p={[-0.2, 0.02, 0]} r={[0.1, 0.4, 0]} s={0.2} /><Biscoito p={[0.02, 0.09, 0]} r={[0, 0.2, 0]} s={0.17} /><Botao p={[0.2, 0.07, 0]} r={[1.4, 0, 0]} s={0.12} /><Bilhete p={[-0.2, 0.24, 0]} r={[0, -0.2, 0.06]} s={0.72} /><Sardinha p={[0.05, 0.25, 0]} r={[0, -0.3, 0.1]} s={0.22} /><Queijo p={[0.27, 0.23, 0]} r={[0, 0.5, 0]} s={0.18} /></NaMao></Traco.Provider>, { c: [0.02, 0.16, 0], ry: 0.05, alto: 0.15 }),
  so("miudos-na-mao2", [0.9, 0.36, 0.3], () => <Traco.Provider value={0.0045}><NaMao><Cone p={[-0.32, 0, 0]} s={0.34} /><PeMeia p={[-0.06, 0.06, 0]} s={0.17} furo dedo={0.3} /><Novelo p={[0.12, 0.09, 0]} /><group position={[0.38, 0.02, 0]} scale={0.3}><ChapeuFlor /></group></NaMao></Traco.Provider>, { c: [0.02, 0.17, 0], ry: 0.05, alto: 0.25 }),
  so("chapeu-flor", [1.36, 0.5, 1.36], () => <group position={[0, -0.1, 0]}><ChapeuFlor /></group>, { c: [0, 0.32, 0], ry: 0.7, alto: 0.38 }),
  so("almofada", [0.46, 0.34, 0.2], () => <Almofada p={[0, 0.17, 0]} r={[-0.12, 0, 0]} s={0.42} />, { c: [0, 0.165, 0], ry: 0.3, alto: 0.22, luz: "abajur" }),
  so("almofada-aperta", [0.46, 0.34, 0.2], () => <Almofada p={[0, 0.17, 0]} r={[-0.12, 0, 0]} s={0.42} aperta={1} />, { c: [0, 0.165, 0], ry: 0.15, alto: 0.22, luz: "abajur" }),
  so("manta", [0.8, 0.42, 0.9], ({ t }) => <><P geo={GEO.sph} s={[0.38, 0.75, 0.34]} p={[0, 0.3, -0.03]} m="moletom" c="#8b5cf0" /><Manta p={[0, 0, 0]} s={0.9} mapa={edreT()} sobe={0} t={t} /></>, { c: [0, 0.2, 0.1], ry: 0.25, alto: 0.38, luz: "abajur" }),
  so("manta-queixo", [0.8, 0.6, 0.9], ({ t }) => <Manta p={[0, 0, 0]} s={0.9} mapa={edreT()} sobe={1} t={t} />, { c: [0, 0.28, 0.1], ry: 0.4, alto: 0.3, luz: "noite" }),
  { nome: "ovo", cx: [0.75, 0.2, 0.34], c: [0.05, 0.07, 0.03], ry: 0.15, alto: 0.4, luz: "rua", nova: () => <><Ovo p={[-0.3, 0.058, 0]} r={[PI / 2 - 0.1, 0, 0.7]} /><Ovo p={[-0.05, 0, 0.02]} quebra={0.3} sem={1} /><Ovo p={[0.33, 0, 0]} quebra={1} sem={2} /></> },
  { nome: "travesseiro", cx: [1.3, 0.3, 0.6], c: [0, 0.12, 0], ry: 0.25, alto: 0.4, luz: "rua", nova: () => <><Travesseiro p={[-0.38, 0, 0]} r={[0, 0.2, 0]} /><Travesseiro p={[0.38, 0, 0.05]} r={[0, -0.3, 0]} amassa={0.9} sem={2} vies="#3f7fd0" c="#eef4ff" /><Ovo p={[0.38, 0.16, 0.05]} r={[PI / 2, 0, 0.5]} /></> },
  { nome: "caixa-gato", cx: [1.2, 0.6, 1], c: [0, 0.22, 0], ry: 0.45, alto: 0.5, luz: "rua", nova: () => <><CaixaGato /><Laranja p={[0.55, 0, 0.42]} naMesa sem={1} /></> },
];
