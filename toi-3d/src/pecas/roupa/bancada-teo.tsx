import React from "react";
import type { Peca } from "../Bancada";
import { DUDA, TEO } from "../../elenco/gente";
import { Boneco, DOBRA, Dobras } from "./boneco";
/** a roupa do Teo e a da Duda; `-costas` e `-perna` só mudam o lugar da câmera */
export const PECAS: Peca[] = [
  { nome: "teo-roupa", cx: [0.7, 0.86, 0.5], c: [0, 0.71, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={TEO} t={t} />, hoje: ({ t }) => <Boneco d={TEO} t={t} /> },
  { nome: "duda-roupa", cx: [0.6, 0.66, 0.5], c: [0, 0.48, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={DUDA} t={t} />, hoje: ({ t }) => <Boneco d={DUDA} t={t} /> },
  { nome: "teo-costas", cx: [0.7, 0.86, 0.5], c: [0, 0.71, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={TEO} t={t} ry={Math.PI + 0.2} /> },
  { nome: "duda-costas", cx: [0.6, 0.66, 0.5], c: [0, 0.48, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={DUDA} t={t} ry={Math.PI + 0.2} /> },
  { nome: "teo-perna", cx: [0.36, 0.44, 0.36], c: [0, 0.27, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={TEO} t={t} />, hoje: ({ t }) => <Boneco d={TEO} t={t} /> },
  { nome: "duda-perna", cx: [0.32, 0.34, 0.32], c: [0, 0.2, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={DUDA} t={t} />, hoje: ({ t }) => <Boneco d={DUDA} t={t} /> },
  { nome: "teo-peito", cx: [0.4, 0.4, 0.3], c: [0, 1.0, 0.1], ry: 0.15, alto: 0.1, nova: ({ t }) => <Boneco d={TEO} t={t} /> },
  { nome: "duda-peito", cx: [0.36, 0.34, 0.3], c: [0, 0.67, 0.1], ry: 0.15, alto: 0.1, nova: ({ t }) => <Boneco d={DUDA} t={t} /> },
  { nome: "teo-duda-dobra", cx: [1.5, 1.2, 0.6], c: [0, 0.72, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <><Dobras d={TEO} t={t} /><group position={[0, 0, 1.1]}>{DOBRA.map((p, i) => <Boneco key={i} d={DUDA} x={-0.8 + i * 0.8} ry={0.15} p={p} t={t} />)}</group></>, hoje: ({ t }) => <><Dobras d={TEO} t={t} /><group position={[0, 0, 1.1]}>{DOBRA.map((p, i) => <Boneco key={i} d={DUDA} x={-0.8 + i * 0.8} ry={0.15} p={p} t={t} />)}</group></> },
  { nome: "teo-dobra", cx: [1.5, 1.2, 0.6], c: [0, 0.72, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={TEO} t={t} /> },
  { nome: "duda-dobra", cx: [1.4, 1.1, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={DUDA} t={t} /> },
];
