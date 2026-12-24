import React from "react";
import type { Peca } from "../Bancada";
import { PI } from "../../v4/num";
import { Baqueta, BarretinaNova, Batuta, BumboNovo, Flautim, PratoNovo, TromboneNovo, TubaNova } from "./banda";
/** o que só a rua da ladeira tem (TP7): poça com peixinho, pintor na escada em A, a banda, os oito cachorros */
export const PECAS: Peca[] = [
  { nome: "lad-tuba", cx: [0.5, 0.86, 0.3], c: [-0.08, 0.6, 0], ry: 0.3, alto: 0.2, luz: "rua", nova: () => <TubaNova p={[0, 0.425, 0]} /> },
  { nome: "lad-tuba-costas", cx: [0.5, 0.86, 0.3], c: [0.08, 0.6, 0], ry: 0.1, alto: 0.3, luz: "rua", nova: () => <TubaNova p={[0, 0.425, 0]} r={[0, PI - 0.5, 0]} sopra={1} /> },
  { nome: "lad-trombone", cx: [0.36, 0.3, 0.5], c: [0, 0.31, 0.22], ry: 0.95, alto: 0.24, luz: "rua", nova: () => <TromboneNovo p={[0, 0.25, 0]} vara={0.35} /> },
  { nome: "lad-bumbo", cx: [0.6, 0.7, 0.68], c: [0, 0.45, 0.06], ry: 0.75, alto: 0.2, luz: "rua", nova: () => <><BumboNovo p={[0, 0.455, 0]} bate={[0, 0.4]} /><Baqueta a={[0.42, 0.03, 0.34]} b={[0.3, 0.075, 0.5]} /><Baqueta i={1} a={[-0.1, 0.03, 0.72]} b={[0.1, 0.075, 0.6]} /></> },
  { nome: "lad-bumbo-barriga", cx: [0.6, 0.7, 0.68], c: [0, 0.45, 0], ry: 0.7, alto: 0.3, luz: "rua", nova: () => <BumboNovo p={[0, 0.455, 0]} r={[0, PI, 0]} bate={1} /> },
  { nome: "lad-prato", cx: [0.4, 0.34, 0.3], c: [0, 0.25, 0], ry: 0.5, alto: 0.12, luz: "rua", nova: () => <><PratoNovo p={[0.2, 0.25, 0]} r={[0, -0.7, 0]} /><PratoNovo lado={-1} p={[-0.2, 0.25, 0]} r={[0, -1.35, 0]} /></> },
  { nome: "lad-flautim", cx: [0.4, 0.14, 0.12], c: [-0.13, 0.06, 0.06], ry: 0.15, alto: 0.5, luz: "rua", nova: () => <><Flautim p={[0, 0.05, 0]} r={[0.45, 0, 0]} /><Batuta a={[-0.3, 0.02, 0.13]} b={[0.02, 0.012, 0.16]} /></> },
  { nome: "lad-barretina", cx: [1.45, 0.75, 0.8], c: [0, 0.52, 0], ry: 0.12, alto: 0.2, luz: "rua", nova: () => <>{[1, 0, 3].map((i, k) => <group key={i} position={[(k - 1) * 0.86, -0.27, k === 1 ? -0.1 : 0.1]} rotation={[0, (1 - k) * 0.25, 0]}><BarretinaNova t={0.4} i={i} c={i ? "#c93a3a" : "#ffffff"} /></group>)}</> },
  { nome: "lad-barretina-b", cx: [1.45, 0.75, 0.8], c: [0, 0.52, 0], ry: -0.3, alto: 0.42, luz: "rua", nova: () => <>{[2, 4, 5].map((i, k) => <group key={i} position={[(k - 1) * 0.86, -0.27, k === 1 ? -0.1 : 0.1]} rotation={[0, (1 - k) * 0.25, 0]}><BarretinaNova t={0.4} i={i} /></group>)}</> },
];
