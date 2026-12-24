import React from "react";
import type { Peca } from "../Bancada";
import { poeHora } from "../../cidade/materia";
import { Peixinho, Poca } from "./poca";
import { Coroa, Despejo, LugarPintor, Mancha, Onda, Respingo } from "./tinta";
import { PI, V3 } from "../../v4/num";
import { F, anda, seq } from "../../v4/atuar";
import { Vivo } from "../../v4/palco";
import { PASSANTES } from "../../cidade/moradores";
import { NaMao } from "../arte";
import { Baqueta, BarretinaNova, Batuta, BumboNovo, Flautim, PratoNovo, TromboneNovo, TubaNova } from "./banda";
/** um músico parado, com as mãos onde o filme as põe (contas de `Banda7`): serve para ver se a peça cai no lugar */
const Musico: React.FC<{ x: number; n: number; i: number; k?: number; m0: V3; m1: V3; children?: React.ReactNode }> = ({ x, n, i, k = 0.58, m0, m1, children }) => <><Vivo d={{ ...PASSANTES[n], id: `lad-mus${i}`, k, top: "#c93a3a", topD: "#8a1f2c", legs: "#f6ead2", shoe: "#2b2742", shoeD: "#1a1530", hood: false, cord: undefined, kind: "jacket", paint: "faixa" }} at={() => ({ p: seq(0, [[0, [F.shh, anda(0, 0.8), { cp: -0.1, np: -0.08, h0: "punho", h1: "punho", mr: 1, mw: 0.26 }]]]), w: { pos: [x, 0, 0], ry: 0, w0: [[x + m0[0], m0[1], m0[2]], 1], w1: [[x + m1[0], m1[1], m1[2]], 1], al0: 1.1, al1: 1.1 } })} t={0} t0={0} cam={[1.2, 1.6, 4]} q={640} seed={i} cabeca={<BarretinaNova t={0.4} i={i} />} /><NaMao><group position={[x, 0, 0]}>{children}</group></NaMao></>;
/** o que só a rua da ladeira tem (TP7): poça com peixinho, pintor na escada em A, a banda, os oito cachorros */
export const PECAS: Peca[] = [
  { nome: "lad-poca", cx: [1.9, 0.3, 1.4], c: [0, 0.02, 0], ry: 0.2, alto: 0.5, luz: "rua", nova: ({ t }) => { poeHora(14.5, t); return <Poca t={t} onda={t} />; } },
  { nome: "lad-peixinho", cx: [0.5, 0.26, 0.26], c: [0, 0.14, 0], ry: 0.5, alto: 0.25, luz: "rua", nova: ({ t }) => <><Peixinho p={[-0.12, 0.12, 0]} r={[0, 0.9, 0]} t={t} /><Peixinho p={[0.14, 0.12, 0.02]} r={[-1.35, 0, 0]} t={t} boca={1} susto={1} /></> },
  { nome: "lad-pintor", cx: [5, 4, 3.4], c: [0, 1.6, 1], ry: 0.55, alto: 0.12, luz: "rua", nova: ({ t }) => <LugarPintor t={t} r={[0.3, 2.3, 0.16]} balde /> },
  { nome: "lad-tinta", cx: [3.2, 1.8, 1], c: [0, 0.8, 0], ry: 0.3, alto: 0.2, luz: "rua", nova: () => <><Onda a={[-1.6, 1.2, 0]} b={[1.2, 0.9, 0]} u={0.42} /><Mancha p={[-0.9, 0.001, 0.5]} /><Despejo p={[1.9, 2.4, -0.3]} v={0.06} alto={2.4} /></> },
  { nome: "lad-respingo", cx: [1.8, 1.2, 1.4], c: [0, 0.45, 0], ry: 0.2, alto: 0.25, luz: "rua", nova: () => <><Respingo p={[0, 0.03, 0]} u={0.16} n={26} /><Coroa p={[1.4, 0.02, -0.2]} u={0.3} s={0.8} c="#2f7df0" agua={false} /></> },
  { nome: "lad-tuba", cx: [0.5, 0.86, 0.3], c: [-0.08, 0.6, 0], ry: 0.3, alto: 0.2, luz: "rua", nova: () => <TubaNova p={[0, 0.425, 0]} /> },
  { nome: "lad-tuba-costas", cx: [0.5, 0.86, 0.3], c: [0.08, 0.6, 0], ry: 0.1, alto: 0.3, luz: "rua", nova: () => <TubaNova p={[0, 0.425, 0]} r={[0, PI - 0.5, 0]} sopra={1} /> },
  { nome: "lad-trombone", cx: [0.36, 0.3, 0.38], c: [0, 0.31, 0.22], ry: 0.95, alto: 0.24, luz: "rua", nova: () => <TromboneNovo p={[0, 0.25, 0]} vara={0.35} /> },
  { nome: "lad-bumbo", cx: [0.6, 0.76, 0.68], c: [0, 0.41, 0.06], ry: 0.75, alto: 0.2, luz: "rua", nova: () => <><BumboNovo p={[0, 0.455, 0]} bate={[0, 0.4]} /><Baqueta a={[0.42, 0.03, 0.34]} b={[0.3, 0.075, 0.5]} /><Baqueta i={1} a={[-0.1, 0.03, 0.72]} b={[0.1, 0.075, 0.6]} /></> },
  { nome: "lad-bumbo-barriga", cx: [0.6, 0.7, 0.68], c: [0, 0.45, 0], ry: 0.7, alto: 0.3, luz: "rua", nova: () => <BumboNovo p={[0, 0.455, 0]} r={[0, PI, 0]} bate={1} /> },
  { nome: "lad-prato", cx: [0.33, 0.34, 0.3], c: [0, 0.25, 0], ry: 0.5, alto: 0.12, luz: "rua", nova: () => <><PratoNovo p={[0.2, 0.25, 0]} r={[0, -0.7, 0]} /><PratoNovo lado={-1} p={[-0.2, 0.25, 0]} r={[0, -1.35, 0]} /></> },
  { nome: "lad-flautim", cx: [0.245, 0.14, 0.12], c: [-0.13, 0.04, 0.07], ry: 0.15, alto: 0.5, luz: "rua", nova: () => <><Flautim p={[0, 0.05, 0]} r={[0.45, 0, 0]} /><Batuta a={[-0.3, 0.02, 0.13]} b={[0.02, 0.012, 0.16]} /></> },
  { nome: "lad-barretina", cx: [1.05, 0.75, 0.8], c: [0, 0.52, 0], ry: 0.12, alto: 0.2, luz: "rua", nova: () => <>{[1, 0, 3].map((i, k) => <group key={i} position={[(k - 1) * 0.86, -0.27, k === 1 ? -0.1 : 0.1]} rotation={[0, (1 - k) * 0.25, 0]}><BarretinaNova t={0.4} i={i} c={i ? "#c93a3a" : "#ffffff"} /></group>)}</> },
  { nome: "lad-barretina-b", cx: [1.05, 0.75, 0.8], c: [0, 0.52, 0], ry: -0.3, alto: 0.42, luz: "rua", nova: () => <>{[2, 4, 5].map((i, k) => <group key={i} position={[(k - 1) * 0.86, -0.27, k === 1 ? -0.1 : 0.1]} rotation={[0, (1 - k) * 0.25, 0]}><BarretinaNova t={0.4} i={i} /></group>)}</> },
  { nome: "lad-musicos", cx: [1.5, 1.3, 0.8], c: [0, 1.0, 0.2], ry: 0.45, alto: 0.12, luz: "rua", nova: () => <><Musico x={-1.05} n={5} i={3} m0={[0.12, 0.98, 0.42]} m1={[-0.2, 0.86, 0.36]}><TubaNova p={[-0.02, 1.0, 0.42]} s={1.12} /></Musico><Musico x={0} n={1} i={4} m0={[0.1, 1.27, 0.4]} m1={[-0.02, 1.25, 0.55]}><TromboneNovo p={[-0.04, 1.28, 0.34]} r={[0, 0, -1.1]} vara={0.34} /></Musico><Musico x={1.0} n={4} i={1} k={0.48} m0={[0.08, 1.07, 0.4]} m1={[-0.22, 1.07, 0.34]}><Flautim p={[0, 1.076, 0.378]} r={[0, -0.137, 0.086]} /></Musico></> },
];
