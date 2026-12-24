import React from "react";
import type { Peca } from "../Bancada";
import { CasaFora, Ultimo } from "./fachada";
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const FACHADA: Peca[] = [
  { nome: "casa-fora", cx: [4.9, 3.4, 2], c: [0, 2.75, -1.2], ry: 0.38, alto: 0.12, luz: "rua", nova: ({ t }) => <CasaFora t={t} dentro={0.15} /> },
  { nome: "casa-nua", cx: [4.9, 3.4, 2], c: [0, 2.75, -1.2], ry: -0.3, alto: 0.08, luz: "rua", nova: ({ t }) => <CasaFora t={t} pano={null} porta={0} olho={0.45} /> },
  { nome: "casa-porta", cx: [1.9, 1.9, 0.6], c: [0, 1.6, 0.1], ry: 0.22, alto: 0.06, luz: "rua", nova: ({ t }) => <CasaFora t={t} pano={null} porta={0} /> },
  { nome: "casa-lona", cx: [3.6, 3.2, 1.2], c: [1.4, 2.8, 0.2], ry: 0.3, alto: 0.12, luz: "rua", nova: ({ t }) => <CasaFora t={t} pano={0.22} /> },
  { nome: "casa-lona-solta", cx: [4, 3.2, 1.2], c: [0.8, 2.6, 0.2], ry: 0.3, alto: 0.12, luz: "rua", nova: ({ t }) => <CasaFora t={t} pano={0.75} /> },
  { nome: "casa-cai", cx: [4.9, 3.4, 2.4], c: [0, 2.4, -1.2], ry: 0.3, alto: 0.14, luz: "rua", nova: ({ t }) => <CasaFora t={t} pano={null} cai={1.05} /> },
  { nome: "escombro", cx: [4.4, 1.6, 2.4], c: [0, 0.9, -1.4], ry: 0.25, alto: 0.24, luz: "rua", nova: ({ t }) => <><CasaFora t={t} cai={9} pano={null} /><Ultimo t={t} /></> },
  { nome: "casa-lado", cx: [4.6, 3.4, 2], c: [0, 2.4, 0], ry: 0.45, alto: 0.12, luz: "rua", nova: ({ t }) => <group rotation={[0, -1.35, 0]}><group position={[0, 0, 2.7]}><CasaFora t={t} pano={null} /></group></group> },
  { nome: "casa-fundo", cx: [4.6, 3.4, 2], c: [0, 2.4, 0], ry: 0.3, alto: 0.14, luz: "rua", nova: ({ t }) => <group rotation={[0, Math.PI, 0]}><group position={[0, 0, 2.7]}><CasaFora t={t} /></group></group> },
];
