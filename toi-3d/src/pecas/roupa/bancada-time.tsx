import React from "react";
import type { Peca } from "../Bancada";
import type { Def } from "../../v4/atuar";
import { Boneco, Dobras, Fila } from "./boneco";
import { HEROI_ESCOLA, HEROI_FUT, HEROI_MOLHADO, HEROI_SUJO, JOGADOR, JUIZ, LIA_ESCOLA, TEO_ESCOLA, TEO_FUT } from "./time";
const um = (nome: string, d: Def, alt = 0.52, ry?: number): Peca => ({ nome, cx: [0.6, alt * 1.2, 0.5], c: [0, alt, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={d} t={t} {...(ry === undefined ? {} : { ry })} /> });
/** uniforme de futebol e roupa de escola; `-costas` e `-perna` só mudam o lugar da câmera */
export const PECAS: Peca[] = [
  um("fut-heroi", HEROI_FUT, 0.42), um("fut-heroi-costas", HEROI_FUT, 0.42, Math.PI + 0.2), um("fut-teo", TEO_FUT, 0.66), um("fut-teo-costas", TEO_FUT, 0.66, Math.PI + 0.2), um("fut-jogador", JOGADOR, 0.42), um("fut-jogador-costas", JOGADOR, 0.42, Math.PI + 0.2), um("fut-juiz", JUIZ, 0.62), um("fut-molhado", HEROI_MOLHADO, 0.42), um("fut-sujo", HEROI_SUJO, 0.42, -0.6),
  { nome: "fut-perna", cx: [0.34, 0.3, 0.3], c: [0, 0.17, 0], ry: 0.25, alto: 0.1, nova: ({ t }) => <Boneco d={HEROI_FUT} t={t} /> },
  { nome: "fut-teo-perna", cx: [0.4, 0.46, 0.3], c: [0, 0.28, 0], ry: 0.25, alto: 0.1, nova: ({ t }) => <Boneco d={TEO_FUT} t={t} /> },
  { nome: "fut-molhado-barra", cx: [0.4, 0.3, 0.3], c: [0, 0.26, 0], ry: 0.2, alto: 0.05, nova: ({ t }) => <Boneco d={HEROI_MOLHADO} t={t} /> },
  { nome: "fut-sujo-coxa", cx: [0.4, 0.3, 0.3], c: [0, 0.24, 0], ry: 0.2, alto: 0.05, nova: ({ t }) => <Boneco d={HEROI_SUJO} t={t} ry={-0.9} p={[{ m1: [0.5, 0.75, 0.1] }]} /> },
  { nome: "fut-times", cx: [2.0, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => <Fila ds={[HEROI_FUT, TEO_FUT, JUIZ, JOGADOR]} t={t} passo={0.72} /> },
  { nome: "fut-dobra", cx: [1.5, 1.0, 0.6], c: [0, 0.6, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={HEROI_FUT} t={t} /> },
  { nome: "fut-teo-dobra", cx: [1.5, 1.2, 0.6], c: [0, 0.72, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={TEO_FUT} t={t} /> },
  um("esc-heroi", HEROI_ESCOLA, 0.42), um("esc-heroi-costas", HEROI_ESCOLA, 0.42, Math.PI + 0.2), um("esc-teo", TEO_ESCOLA, 0.66), um("esc-lia", LIA_ESCOLA, 0.32), um("esc-lia-costas", LIA_ESCOLA, 0.32, Math.PI + 0.2),
  { nome: "esc-turma", cx: [1.6, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => <Fila ds={[HEROI_ESCOLA, TEO_ESCOLA, LIA_ESCOLA]} t={t} passo={0.72} /> },
  { nome: "esc-dobra", cx: [1.5, 1.0, 0.6], c: [0, 0.6, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={HEROI_ESCOLA} t={t} /> },
  { nome: "esc-lia-dobra", cx: [1.4, 0.9, 0.6], c: [0, 0.5, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={LIA_ESCOLA} t={t} /> },
];
