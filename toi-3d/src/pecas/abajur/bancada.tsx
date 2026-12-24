import React from "react";
import type { Peca } from "../Bancada";
import { AbajurNovo } from "./abajur";
const pe = (c: React.ReactNode) => <group position={[0, 0.42, 0]}>{c}</group>;
export const PECAS: Peca[] = [
  { nome: "abajur", cx: [0.56, 0.66, 0.5], c: [0, 0.36, 0], ry: 0.5, alto: 0.3, luz: "noite", nova: ({ t }) => pe(<AbajurNovo on={1} t={t} />) },
  { nome: "abajur-off", cx: [0.56, 0.66, 0.5], c: [0, 0.36, 0], ry: -0.4, alto: 0.3, nova: ({ t }) => pe(<AbajurNovo on={0} t={t} />) },
];
