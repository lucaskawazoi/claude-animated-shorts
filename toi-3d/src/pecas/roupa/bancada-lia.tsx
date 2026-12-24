// Bancada da roupa da Lia: a de sempre, a de sempre em quatro poses e o pijama.
import React from "react";
import type { Peca } from "../Bancada";
import type { Def } from "../../v4/atuar";
import { HEROI, LIA } from "../../elenco/gente";
import { Boneco, DOBRA } from "./boneco";
import { LIA_PIJAMA } from "./lia-pijama";
import { LIA_VESTIDO } from "./lia-vestido";
import { vesteUrso } from "./urso";
/** ele aos três anos: as medidas da ficha do TP6 */
const TRES: Def = { ...HEROI, id: "eu-tres", k: 0.415, headK: 1.12, leg: 0.34, torso: 0.56, sh: 0.235, hip: 0.13, arm: 0.54, aR: 0.088, lR: 0.1, girth: 0.82, depth: 0.88, hand: 0.86, maoMin: 0.3, face: { ...HEROI.face, rx: (HEROI.face.rx ?? 0.08) * 1.12, ry: (HEROI.face.ry ?? 0.13) * 1.06, blush: 0.45, plaster: false } }, URSO = vesteUrso(TRES);
/** ela é pequena: as quatro poses mais juntas que as do irmão */
const poses = (d: Def, e = 0.48): React.FC<{ t: number }> => ({ t }) => <>{DOBRA.map((p, i) => <Boneco key={i} d={d} x={(i - 1.5) * e} ry={0.12} p={p} t={t} />)}</>;
const Poses = poses(LIA);
/** de costas e no chão: o que o filme mostra quando ela sai correndo */
export const PECAS: Peca[] = [
  { nome: "lia-roupa", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-dobra", cx: [1.18, 0.9, 0.5], c: [0, 0.42, 0], ry: 0.04, alto: 0.08, nova: Poses, hoje: Poses },
  { nome: "lia-pijama", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={LIA} t={t} /> },
  { nome: "lia-costas", cx: [0.46, 0.5, 0.4], c: [0, 0.31, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <><Boneco d={LIA} x={-0.24} ry={Math.PI + 0.1} t={t} /><Boneco d={LIA_PIJAMA} x={0.24} ry={Math.PI + 0.3} t={t} /></> },
  { nome: "lia-pes", cx: [0.3, 0.2, 0.3], c: [0, 0.12, 0.03], ry: 0.2, alto: 0.24, nova: ({ t }) => <><Boneco d={LIA} x={-0.16} ry={0.35} t={t} /><Boneco d={LIA_PIJAMA} x={0.16} ry={0.35} t={t} /></> },
  { nome: "urso", cx: [0.6, 0.72, 0.4], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={URSO} t={t} /> },
  { nome: "urso-capuz", cx: [0.3, 0.3, 0.3], c: [0.1, 0.7, 0.03], ry: 0.1, alto: 0.3, nova: ({ t }) => <Boneco d={URSO} ry={-0.2} t={t} /> },
  { nome: "urso-costas", cx: [0.6, 0.72, 0.4], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={URSO} ry={Math.PI + 0.35} t={t} /> },
  { nome: "urso-dobra", cx: [1.06, 0.9, 0.5], c: [0, 0.42, 0], ry: 0.04, alto: 0.08, nova: poses(URSO, 0.42) },
  { nome: "urso-pes", cx: [0.3, 0.2, 0.3], c: [0, 0.12, 0.03], ry: 0.2, alto: 0.24, nova: ({ t }) => <Boneco d={URSO} t={t} /> },
  { nome: "lia-vestido", cx: [0.6, 0.72, 0.4], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_VESTIDO} t={t} /> },
  { nome: "lia-vestido-costas", cx: [0.44, 0.44, 0.4], c: [0, 0.24, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={LIA_VESTIDO} ry={Math.PI + 0.35} t={t} /> },
  { nome: "lia-vestido-dobra", cx: [1.18, 0.9, 0.5], c: [0, 0.42, 0], ry: 0.04, alto: 0.08, nova: poses(LIA_VESTIDO) },
  { nome: "lia-vestido-saia", cx: [0.32, 0.3, 0.3], c: [0, 0.18, 0.03], ry: 0.2, alto: 0.2, nova: ({ t }) => <Boneco d={LIA_VESTIDO} t={t} /> },
];
