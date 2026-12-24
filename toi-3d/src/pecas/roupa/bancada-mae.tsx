// A roupa da mãe e da avó na bancada: de frente, de costas, e as duas nas poses que fazem o pano dobrar.
import React from "react";
import type { Peca } from "../Bancada";
import { AVO, MAE } from "../../elenco/adultos";
import { AvoE, Mae } from "../../elenco/objetos-adultos";
import { F, M, PoseP } from "../../v4/atuar";
import { P0, both } from "../../v4/l1-util";
import { Boneco, DOBRA, Dobras } from "./boneco";

/** as duas nas quatro poses: a mãe atrás, a avó na frente e entre elas */
const Duas: React.FC<{ t: number }> = ({ t }) => <>{DOBRA.map((p, i) => <React.Fragment key={i}><Boneco d={MAE} x={-1.45 + i * 0.96} z={-0.42} ry={0.15} p={p} t={t} /><Boneco d={AVO} x={-1.05 + i * 0.96} z={0.42} ry={0.05} p={p} t={t} /></React.Fragment>)}</>;
/** como o filme usa as duas: a mãe com a corda e a chave por cima; a avó erguendo o avental e puxando a fita */
const no = (x: number, ry: number, ...p: PoseP[]) => ({ at: () => ({ p: P0(F.sorriso, { m0: M.baixo, m1: M.baixo, h0: "solta", h1: "solta" }, ...p), w: { pos: [x, 0, 0] as [number, number, number], ry } }), t0: 0, cam: [1.5, 1, 2.8] as [number, number, number], vida: 0 });
export const PECAS: Peca[] = [
  { nome: "mae-filme", cx: [1.5, 1.0, 0.6], c: [0, 0.6, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => <><Mae {...no(-0.42, 0.2)} t={t} /><Mae {...no(0.42, 2.6)} t={t} /></> },
  { nome: "avo-filme", cx: [1.5, 0.8, 0.6], c: [0, 0.45, 0], ry: 0.1, alto: 0.12, nova: ({ t }) => <><AvoE {...no(-0.42, 0.2, both([0.05, -0.02, 0.62], "punho"))} a={() => ({ avental: 1 })} t={t} /><AvoE {...no(0.42, 0.1, { m1: [0.3, 0.1, 0.6], h1: "punho" })} a={() => ({ puxa: 1 })} t={t} /></> },
  { nome: "mae-roupa", cx: [0.62, 0.8, 0.5], c: [0, 0.6, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={MAE} t={t} />, hoje: ({ t }) => <Boneco d={MAE} t={t} /> },
  { nome: "mae-costas", cx: [0.62, 0.8, 0.5], c: [0, 0.6, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={MAE} ry={3.5} t={t} />, hoje: ({ t }) => <Boneco d={MAE} ry={3.5} t={t} /> },
  { nome: "mae-peito", cx: [0.3, 0.3, 0.3], c: [0, 0.88, 0.1], ry: 0.25, alto: 0.12, nova: ({ t }) => <Boneco d={MAE} ry={0.1} t={t} /> },
  { nome: "mae-pernas", cx: [0.4, 0.42, 0.34], c: [0, 0.38, 0.05], ry: -0.1, alto: 0.12, nova: ({ t }) => <Boneco d={MAE} ry={0} t={t} /> },
  { nome: "avo-roupa", cx: [0.62, 0.55, 0.5], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={AVO} t={t} />, hoje: ({ t }) => <Boneco d={AVO} t={t} /> },
  { nome: "avo-costas", cx: [0.62, 0.55, 0.5], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={AVO} ry={3.5} t={t} />, hoje: ({ t }) => <Boneco d={AVO} ry={3.5} t={t} /> },
  { nome: "mae-lado", cx: [0.62, 0.8, 0.5], c: [0, 0.6, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={MAE} ry={1.75} t={t} /> },
  { nome: "avo-lado", cx: [0.62, 0.55, 0.5], c: [0, 0.4, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={AVO} ry={-1.0} t={t} /> },
  ...([["mae", MAE], ["avo", AVO]] as [string, typeof MAE][]).map(([n, d]): Peca => ({ nome: `${n}-poses`, cx: [3.4, 1.25, 0.6], c: [0, 0.66, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={d} t={t} />, hoje: ({ t }) => <Dobras d={d} t={t} /> })),
  { nome: "mae-avo-dobra", cx: [3.9, 1.3, 1.4], c: [0, 0.62, 0], ry: 0.1, alto: 0.16, nova: ({ t }) => <Duas t={t} />, hoje: ({ t }) => <Duas t={t} /> },
];
