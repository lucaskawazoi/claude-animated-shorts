import React from "react";
import type { Peca } from "../Bancada";
import { Torno } from "../formas";
import { LenteLonge } from "../cantina/escola-fora";
import { Mercado } from "./mercado";
import { Balanca, Escadinha, Estetoscopio, Maca, MaletaMedico, SalaMedico } from "./medico";
/** uma linha por peça (cada ajudante só acrescenta as suas) */
export const PECAS: Peca[] = [
  { nome: "mercado", cx: [4.8, 3.2, 4.8], c: [0, 1.6, 0], alto: 0.14, ry: 0.18, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} /></group></> },
  { nome: "mercadocorredor", cx: [2.2, 1.4, 1.4], c: [2.6, 1.2, 0], alto: 0.03, ry: -Math.PI / 2, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} semFrente={false} /></group></> },
  { nome: "mercadocaixa", cx: [1.9, 1.5, 1.2], c: [1.8, 1.05, -1.2], alto: 0.17, ry: -0.22, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} /></group></> },
  { nome: "mercadofrutas", cx: [1.05, 0.9, 0.9], c: [-2.55, 0.68, 1.4], alto: 0.27, ry: Math.PI - 0.5, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} semFrente={false} /></group></> },
  { nome: "mercadogondola", cx: [2.4, 1, 1], c: [-1.7, 0.85, -1.2], alto: 0.1, ry: 0.25, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><Mercado t={t} empurra={[1, 0]} /></group></> },
  { nome: "medico", cx: [2.9, 1.0, 0.6], c: [0, 1.36, 0], alto: 0.12, ry: 0.06, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><SalaMedico t={t} /></group></> },
  { nome: "medicomaca", cx: [1.9, 1.3, 0.8], c: [0.25, 0.78, 0], alto: 0.26, ry: 0.22, nova: () => <><LenteLonge /><Maca p={[-0.3, 0, 0]} /><Escadinha p={[-0.1, 0, 0.62]} r={[0, 0.07, 0]} /><Balanca p={[1.12, 0, 0.1]} r={[0, -0.12, 0]} /></> },
  { nome: "medicomesa", cx: [1.9, 1.2, 0.8], c: [1.3, 0.98, -0.3], alto: 0.24, ry: -0.3, nova: ({ t }) => <><LenteLonge /><group position={[0, 0.06, 0]}><SalaMedico t={t} /></group></> },
  { nome: "maletamedico", cx: [0.86, 0.33, 0.3], c: [0, 0.15, 0], alto: 0.42, ry: 0.16, nova: () => <><MaletaMedico p={[-0.27, 0, 0]} r={[0, 0.18, 0]} /><MaletaMedico abre={1} p={[0.27, 0, 0]} r={[0, -0.1, 0]} /></> },
  { nome: "estetoscopio", cx: [0.5, 0.55, 0.4], c: [0, 0.36, 0.05], alto: 0.2, ry: 0.35, nova: () => <><Torno pts={[[0, 0], [0.2, 0], [0.2, 0.03], [0.15, 0.05], [0.15, 0.72], [0.11, 0.82], [0, 0.84]]} rd={0.03} seg={40} m="madeira" c="#e0a050" /><group position={[0, 0.62, 0]}><Estetoscopio /></group></> },
];
