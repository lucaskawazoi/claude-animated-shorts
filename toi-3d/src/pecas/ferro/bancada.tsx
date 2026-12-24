import React from "react";
import type { Peca } from "../Bancada";
import { ChaveInglesa, Porca } from "../../elenco/objetos-adultos";
import { Fileira } from "./chave";
import { Caixa } from "../formas";
/** uma linha por peça: `hoje` e `nova` chamam a mesma casca, que escolhe pela arte do plano */
const nos = (f: (t: number) => React.ReactNode) => ({ nova: ({ t }: { t: number }) => <>{f(t)}</>, hoje: ({ t }: { t: number }) => <>{f(t)}</> });
export const PECAS: Peca[] = [
  { nome: "chaveinglesa", cx: [0.24, 0.72, 0.06], c: [0, 0.4, 0], alto: 0.15, ry: 0.35, ...nos(() => <ChaveInglesa p={[0, 0.4, 0]} />) },
  { nome: "porca", cx: [0.24, 0.4, 0.24], c: [0, 0.2, 0], alto: 0.35, ...nos(() => <Porca p={[0, 0.2, 0]} />) },
  { nome: "fileiraponte", cx: [0.9, 0.12, 0.3], c: [0, 0.05, 0], alto: 0.5, nova: ({ t }) => <><Caixa s={[1.1, 0.03, 0.34]} p={[0, 0.015, 0]} m="metalPintado" c="#e8574c" />{[-0.09, 0.09].map((z, i) => <Fileira key={i} a={[-0.45, 0.03, z]} b={[0.45, 0.03, z]} q={8} t={t} sem={i * 9} />)}</> },
];
