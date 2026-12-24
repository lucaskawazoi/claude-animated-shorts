import React from "react";
import type { Peca } from "../Bancada";
import * as S from "./serio";
export const SERIO: Peca[] = [
  { nome: "xadrez", cx: [0.32, 0.18, 0.12], ry: 0.45, alto: 0.3, nova: ({ t }) => <S.RelogioXadrez t={t} vez={0} /> },
  { nome: "xadrez-frente", cx: [0.28, 0.17, 0.09], ry: 0.05, alto: 0.08, nova: ({ t }) => <S.RelogioXadrez t={t} vez={1} h={[0.2, 0.93]} /> },
  { nome: "xadrez-costas", cx: [0.3, 0.18, 0.12], ry: 2.6, alto: 0.3, nova: ({ t }) => <S.RelogioXadrez t={t} /> },
  { nome: "caderno-tadeu", cx: [0.32, 0.08, 0.24], ry: 0.12, alto: 1.1, nova: () => <S.CadernoTadeu perdeu={1} /> },
  { nome: "lancheira", cx: [0.27, 0.2, 0.14], ry: 0.45, alto: 0.3, nova: () => <S.Lancheira i={1} n={3} /> },
  { nome: "lancheiras", cx: [0.95, 0.5, 0.2], c: [0.12, 0.24, 0], ry: 0.2, alto: 0.2, nova: () => <S.PilhaLancheiras /> },
  { nome: "trouxa", cx: [0.27, 0.26, 0.2], ry: 0.3, alto: 0.25, nova: () => <S.Lancheira i={2} n={7} /> },
  { nome: "mesa-pedra", cx: [1.1, 0.8, 1.9], ry: 0.75, alto: 0.4, nova: ({ t }) => <><S.MesaPedra /><S.RelogioXadrez p={[0.3, S.MESA_PEDRA.y + 0.006, 0]} r={[0, Math.PI / 2, 0]} t={t} /></> },
  { nome: "mesa-pedra-tampo", cx: [0.7, 0.2, 0.6], c: [0.1, 0.74, 0], ry: 0.4, alto: 0.6, nova: () => <S.MesaPedra /> },
  { nome: "chave-cidade", cx: [0.42, 0.14, 0.06], c: [0, 0, 0], ry: 0.2, alto: 0.15, nova: () => <S.ChaveCidade /> },
  { nome: "almofada-chave", cx: [0.62, 0.2, 0.44], ry: 0.4, alto: 0.5, nova: ({ t }) => <S.AlmofadaChave t={t} /> },
  { nome: "almofada-perto", cx: [0.3, 0.1, 0.2], c: [-0.12, 0.12, 0.05], ry: 0.2, alto: 0.45, nova: ({ t }) => <S.AlmofadaChave t={t} /> },
];
