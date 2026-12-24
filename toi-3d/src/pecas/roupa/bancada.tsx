import React from "react";
import type { Peca } from "../Bancada";
import { Pote } from "../../tp2b/coisas";
import { PoteNovo } from "./Pote";
import type { Def, PoseP } from "../../v4/atuar";
import { F, M } from "../../v4/atuar";
import { P0, both } from "../../v4/l1-util";
import { Vivo } from "../../v4/palco";
import { V3 } from "../../v4/num";
import { HEROI } from "../../elenco/gente";

import { HEROI_PIJAMA } from "./pijama";

const CAM: V3 = [1.5, 1.0, 2.8];
/** uma pessoa parada numa pose, no lugar `x` */
const Boneco: React.FC<{ d: Def; x?: number; z?: number; ry?: number; p?: PoseP[]; t: number }> = ({ d, x = 0, z = 0, ry = 0.25, p = [], t }) => <Vivo d={d} at={() => ({ p: P0(F.sorriso, { m0: M.baixo, m1: M.baixo, h0: "solta", h1: "solta" }, ...p), w: { pos: [x, 0, z], ry } })} t={t} t0={0} cam={CAM} q={1024} semMola vida={0} />;
const DOBRA: PoseP[][] = [
  [F.alegre, both([0.45, 0.85, 0.1], "aberta")], // festa: os dois braços no alto
  [F.neutro, { ag: 0.5, cp: 0.5, pp: 0.2, m0: [-0.1, -0.45, 0.6], m1: [-0.1, -0.45, 0.6], h0: "punho", h1: "punho" }], // agachado, encolhido
  [F.determinado, { cy: 0.75, py: -0.3, m0: [0.7, 0.05, 0.4], m1: [-0.1, -0.2, 0.5], h0: "punho", h1: "punho", f0: [0.2, 0, 0.2], f1: [0.2, 0, -0.35] }], // torcido
  [F.prosa, { cr: 0.32, pr: -0.1, m0: [0.35, 0.8, 0.1], m1: [0.25, -0.5, 0.2], h0: "aberta", h1: "punho" }], // tomba de lado
];
const Dobras: React.FC<{ t: number }> = ({ t }) => <>{DOBRA.map((p, i) => <Boneco key={i} d={HEROI} x={-1.2 + i * 0.8} ry={0.15} p={p} t={t} />)}</>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "pote", cx: [0.27, 0.34, 0.27], nova: () => <PoteNovo p={[0, 0, 0]} />, hoje: () => <Pote p={[0, 0, 0]} /> },
  { nome: "moletom", cx: [0.62, 0.6, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  { nome: "moletom-dobra", cx: [3.0, 1.3, 0.6], c: [0, 0.68, 0], ry: 0.12, alto: 0.1, nova: Dobras, hoje: Dobras },
  { nome: "pijama", cx: [0.62, 0.6, 0.5], c: [0, 0.46, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
];
