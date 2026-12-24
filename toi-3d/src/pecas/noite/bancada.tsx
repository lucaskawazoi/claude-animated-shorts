import React from "react";
import type { Peca } from "../Bancada";
import { CasacoNovo, ConeNovo, PosteNovo, ToucaNova } from "./noite";
export const PECAS: Peca[] = [
  { nome: "casaco-vo", cx: [0.95, 0.95, 0.3], c: [0, 0.6, 0], ry: 0.3, nova: () => <CasacoNovo p={[0, 0.72, 0]} /> },
  { nome: "touca-vo", cx: [1.9, 1.2, 1.9], c: [0, 0.65, 0], ry: 0.35, nova: () => <ToucaNova p={[0, 0.2, 0]} /> },
  { nome: "poste-fino", cx: [0.5, 3.5, 0.5], ry: 0.3, luz: "noite", nova: () => <PosteNovo /> },
  { nome: "cone", cx: [0.42, 0.6, 0.42], ry: 0.5, nova: () => <ConeNovo /> },
];
