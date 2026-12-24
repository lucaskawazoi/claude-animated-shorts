import React from "react";
import type { Peca } from "../Bancada";
import { Antiguidades, BonecoCorda, Chapeus, Manequim, PanoVitrine, Sapatos, Tecido, TipoLoja, VIT, Vitrine, vaoDe } from "./vitrine";
const L = (tipo: TipoLoja, W: number, porta: -1 | 0 | 1, seed: number, acesa = 0): React.FC<{ t: number }> => ({ t }) => <Vitrine tipo={tipo} W={W} porta={porta} t={t} seed={seed} acesa={acesa} />;
/** o pano na frente da loja vazia: `u` 0 cobrindo → 1 no chão */
const C = (tecido: Tecido, tipo: TipoLoja, u: number, seed: number): React.FC<{ t: number }> => ({ t }) => { const v = vaoDe(2.5, 0); return <><Vitrine tipo={tipo} W={2.5} porta={0} t={t} seed={seed} semToldo vazia /><PanoVitrine p={[v.x, VIT.pano, VIT.panoZ]} W={v.w} H={VIT.panoH} u={u} t={t} tecido={tecido} seed={seed} vento={0.3} /></>; };
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const VITRINE: Peca[] = [
  { nome: "vitrine", cx: [3.6, 3.0, 1.0], nova: L("chapelaria", 3.5, 1, 1), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "vitrine-sapataria", cx: [3.2, 3.0, 1.0], nova: L("sapataria", 3.1, -1, 2), luz: "rua", alto: 0.1, ry: -0.35 },
  { nome: "vitrine-antiquario", cx: [2.7, 3.0, 1.0], nova: L("antiquario", 2.6, 0, 3, 1), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "vitrine-dentro", cx: [2.0, 1.5, 0.6], c: [-0.53, 1.2, -0.1], nova: L("chapelaria", 3.5, 1, 1), luz: "rua", alto: 0.0, ry: 0.22 },
  { nome: "vitrine-rente", cx: [0.95, 0.8, 0.5], c: [-1.02, 1.2, -0.25], nova: L("chapelaria", 3.5, 1, 1), luz: "rua", alto: 0.02, ry: 0.55 },
  { nome: "vitrine-baixo", cx: [1.15, 0.5, 0.7], c: [-0.75, 2.2, 0.4], nova: L("chapelaria", 3.5, 1, 1), luz: "rua", alto: -0.48, ry: -0.95 },
  { nome: "vitrine-porta", cx: [1.1, 1.3, 0.8], c: [1.0, 0.62, 0.2], nova: L("chapelaria", 3.5, 1, 1), luz: "rua", alto: 0.3, ry: 0.35 },
  { nome: "sapataria-dentro", cx: [1.8, 1.4, 0.6], c: [0.45, 1.15, -0.1], nova: L("sapataria", 3.1, -1, 2), luz: "rua", alto: 0.0, ry: -0.22 },
  { nome: "antiquario-dentro", cx: [2.1, 1.4, 0.6], c: [0, 1.15, -0.1], nova: L("antiquario", 2.6, 0, 3, 1), luz: "rua", alto: 0.0, ry: 0.22 },
  { nome: "pano-xadrez", cx: [2.6, 3.0, 0.8], nova: C("xadrez", "chapelaria", 0, 2), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "pano-florido", cx: [2.6, 3.0, 0.8], nova: C("florido", "sapataria", 0, 4), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "pano-retalho", cx: [2.6, 3.0, 0.8], nova: C("retalho", "antiquario", 0, 3), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "pano-lona", cx: [2.6, 3.0, 0.8], nova: C("lona", "sapataria", 0, 5), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "pano-caindo", cx: [2.6, 3.0, 1.2], nova: C("florido", "sapataria", 0.55, 4), luz: "rua", alto: 0.1, ry: 0.35 },
  { nome: "pano-chao", cx: [2.6, 3.0, 1.2], nova: C("xadrez", "chapelaria", 1, 2), luz: "rua", alto: 0.18, ry: 0.35 },
  { nome: "pano-argola", cx: [0.8, 0.5, 0.3], c: [0.62, 2.2, 0.1], nova: C("florido", "sapataria", 0, 4), luz: "rua", alto: 0.05, ry: 0.5 },
  { nome: "pano-monte", cx: [1.7, 0.6, 0.9], c: [0.15, 0.22, 0.35], nova: C("xadrez", "chapelaria", 1, 2), luz: "rua", alto: 0.35, ry: 0.35 },
  { nome: "chapeus", cx: [0.95, 1.05, 0.7], nova: ({ t }) => <Chapeus t={t} />, luz: "rua", ry: 0.2, alto: 0.2 },
  { nome: "manequim", cx: [0.55, 1.35, 0.5], nova: ({ t }) => <Manequim t={t} />, luz: "rua", ry: 0.35, alto: 0.16 },
  { nome: "sapatos", cx: [1.0, 0.65, 0.85], nova: ({ t }) => <Sapatos t={t} />, luz: "rua", ry: 0.25, alto: 0.5 },
  { nome: "antiguidades", cx: [1.25, 0.8, 0.6], nova: ({ t }) => <Antiguidades t={t} toca />, luz: "rua", ry: 0.2, alto: 0.3 },
  { nome: "boneco-corda", cx: [0.14, 0.26, 0.14], nova: ({ t }) => <BonecoCorda t={t} />, luz: "rua", ry: 0.3, alto: 0.25 },
];
void React;
