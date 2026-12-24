import React from "react";
import type { Peca } from "../Bancada";
import { AviaoNovo, CachecolNovo, CadeiraPraiaNova, ColherPauNova, LanternaNova, PastaNova, PilhaPrato, PlacaNova, PoteNovo, TenisNovo } from "./coisas";
import { CasacoNovo, ConeNovo, PosteNovo, ToucaNova } from "./noite";
export const PECAS: Peca[] = [
  { nome: "casaco-vo", cx: [0.95, 0.95, 0.3], c: [0, 0.6, 0], ry: 0.3, nova: () => <CasacoNovo p={[0, 0.72, 0]} /> },
  { nome: "touca-vo", cx: [1.9, 1.2, 1.9], c: [0, 0.65, 0], ry: 0.35, nova: () => <ToucaNova p={[0, 0.2, 0]} /> },
  { nome: "poste-fino", cx: [0.5, 3.5, 0.5], ry: 0.3, luz: "noite", nova: () => <PosteNovo /> },
  { nome: "cone", cx: [0.42, 0.6, 0.42], ry: 0.5, nova: () => <ConeNovo /> },
  { nome: "lanterna", cx: [0.26, 0.5, 0.26], c: [0, 0.24, 0], ry: 0.4, luz: "noite", nova: ({ t }) => <LanternaNova p={[0, -0.37, 0]} t={t} /> },
  { nome: "pote-agua-cao", cx: [0.6, 0.12, 0.6], ry: 0.3, alto: 0.5, nova: ({ t }) => <PoteNovo p={[0, 0, 0]} t={t} bate={0.4} /> },
  { nome: "cadeira-praia", cx: [0.7, 0.9, 0.75], ry: 0.7, nova: () => <CadeiraPraiaNova p={[0, 0, 0]} /> },
  { nome: "pasta", cx: [0.5, 0.06, 0.5], c: [0.15, 0.03, 0], ry: 0.2, alto: 0.8, nova: () => <PastaNova p={[0, 0.004, 0]} k={0.93} /> },
  { nome: "cachecol", cx: [1.15, 0.9, 1.15], c: [0, 0.75, 0], ry: 0.3, nova: ({ t }) => <CachecolNovo p={[0, 0, 0]} ry={0} s={1} t={t} /> },
  { nome: "miudezas", cx: [0.7, 0.4, 0.3], c: [0, 0.18, 0], ry: 0.2, nova: () => <><group position={[-0.22, 0.02, 0]} rotation={[0, 0.7, 0]}><TenisNovo /></group><group position={[0.02, 0.09, 0]}><ColherPauNova /></group><AviaoNovo p={[0.26, 0.12, 0]} r={[-0.1, 0.8, 0.15]} /></> },
  { nome: "placa-ponto", cx: [0.5, 1.95, 0.3], ry: 0.3, nova: () => <PlacaNova p={[0, 0, 0]} /> },
  { nome: "pilha", cx: [0.42, 0.44, 0.42], ry: 0.4, nova: ({ t }) => <PilhaPrato p={[0, 0, 0]} n={58} t={t} /> },
];
