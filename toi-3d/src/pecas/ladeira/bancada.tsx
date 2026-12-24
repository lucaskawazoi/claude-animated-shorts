import React from "react";
import type { Peca } from "../Bancada";
import { poeHora } from "../../cidade/materia";
import { Peixinho, Poca } from "./poca";
import { Coroa, Despejo, LugarPintor, Mancha, Onda, Respingo } from "./tinta";
/** o que só a rua da ladeira tem (TP7): poça com peixinho, pintor na escada em A, a banda, os oito cachorros */
export const PECAS: Peca[] = [
  { nome: "lad-poca", cx: [1.9, 0.3, 1.4], c: [0, 0.02, 0], ry: 0.2, alto: 0.5, luz: "rua", nova: ({ t }) => { poeHora(14.5, t); return <Poca t={t} onda={t} />; } },
  { nome: "lad-peixinho", cx: [0.5, 0.26, 0.26], c: [0, 0.14, 0], ry: 0.5, alto: 0.25, luz: "rua", nova: ({ t }) => <><Peixinho p={[-0.12, 0.12, 0]} r={[0, 0.9, 0]} t={t} /><Peixinho p={[0.14, 0.12, 0.02]} r={[-1.35, 0, 0]} t={t} boca={1} susto={1} /></> },
  { nome: "lad-pintor", cx: [5, 4, 3.4], c: [0, 1.6, 1], ry: 0.55, alto: 0.12, luz: "rua", nova: ({ t }) => <LugarPintor t={t} r={[0.3, 2.3, 0.16]} balde /> },
  { nome: "lad-tinta", cx: [3.2, 1.8, 1], c: [0, 0.8, 0], ry: 0.3, alto: 0.2, luz: "rua", nova: () => <><Onda a={[-1.6, 1.2, 0]} b={[1.2, 0.9, 0]} u={0.42} /><Mancha p={[-0.9, 0.001, 0.5]} /><Despejo p={[1.9, 2.4, -0.3]} v={0.06} alto={2.4} /></> },
  { nome: "lad-respingo", cx: [1.8, 1.2, 1.4], c: [0, 0.45, 0], ry: 0.2, alto: 0.25, luz: "rua", nova: () => <><Respingo p={[0, 0.03, 0]} u={0.16} n={26} /><Coroa p={[1.4, 0.02, -0.2]} u={0.3} s={0.8} c="#2f7df0" agua={false} /></> },
];
