import { SERIO } from "./bancada-serio";
import { PARTO } from "./bancada-parto";
import React from "react";
import type { Peca } from "../Bancada";
import { Forma, Modelo, Moldura } from "./moldura";
import { VidroProva } from "./vidro";
import { HISTORIA } from "./bancada-historia";
import { MULTIDAO } from "./bancada-multidao";
import { ONIBUS } from "./bancada-onibus";
import { VITRINE } from "./bancada-vitrine";
import { RODA } from "./bancada-roda";
import { LAMPIAO } from "./bancada-lampiao";
import { FACHADA } from "./bancada-fachada";
const M = (W: number, H: number, forma: Forma, modelo: Modelo, seed: number, cor?: number): React.FC<{ t: number }> => ({ t }) => <><Moldura W={W} H={H} forma={forma} modelo={modelo} seed={seed} cor={cor} t={t} /><VidroProva W={W} H={H} forma={forma} seed={seed} /></>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "espelho-parque", cx: [1.25, 2.1, 0.4], nova: M(0.95, 1.7, 0, "parque", 3, 0) },
  { nome: "espelho-entalhe", cx: [1.25, 2.1, 0.4], nova: M(0.9, 1.6, 2, "entalhe", 5) },
  { nome: "espelho-camarim", cx: [1.25, 2.0, 0.4], nova: M(0.95, 1.6, 2, "camarim", 8) },
  { nome: "espelho-pe", cx: [1.35, 2.1, 0.7], nova: M(0.9, 1.7, 1, "pe", 11) },
  { nome: "espelho-porta", cx: [1.2, 2.1, 0.4], nova: M(0.85, 1.75, 2, "porta", 7, 1) },
  { nome: "espelho-latao", cx: [1.2, 2.1, 0.4], nova: M(0.9, 1.6, 0, "latao", 9, 2) },
  { nome: "espelho-costas", cx: [1.25, 2.1, 0.6], nova: ({ t }) => <group rotation={[0, Math.PI, 0]}><Moldura W={0.95} H={1.7} forma={0} modelo="parque" seed={23} cor={3} t={t} /></group> },
  ...ONIBUS,
  ...VITRINE,
  ...RODA,
  ...LAMPIAO,
  ...FACHADA,
  ...PARTO, ...HISTORIA,
  ...MULTIDAO, ...SERIO,
];
