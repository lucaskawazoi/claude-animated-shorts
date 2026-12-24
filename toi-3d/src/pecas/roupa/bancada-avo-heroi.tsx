// O avô do TP7 na bancada. A ficha de teste leva as MEDIDAS da ficha dele (`velho-corpo.tsx`, ramo do TP7) na cabeça do herói; a cara velha mora no filme.
import React from "react";
import type { Peca } from "../Bancada";
import { HEROI } from "../../elenco/gente";
import type { Def, Pessoa, PoseP } from "../../v4/atuar";
import { F, anda } from "../../v4/atuar";
import { Ator, Mao as MaoComum } from "../../v4/ator";
import { RelogioPulso } from "../avos/pulso";
import { P0 } from "../../v4/l1-util";
import { Caixa } from "../formas";
import { AVO_HEROI_ROUPA, PROF_AVO } from "./avo-heroi";
import { Boneco, DOBRA } from "./boneco";
/** a mão dele leva o relógio de pulso (peça de avos/pulso): aqui só para provar que a manga não o cobre */
const Mao: NonNullable<Pessoa["Mao"]> = ({ h, s, k = 1, lod }) => <><MaoComum h={h} s={s} c="#ffffff" k={k} lod={lod} />{s > 0 ? <group position={[0, -0.075, 0]}><RelogioPulso /></group> : null}</>;
export const AVO_HEROI_TESTE: Def = { ...HEROI, id: "avo-heroi", pessoa: { ...HEROI.pessoa, Mao, prof: PROF_AVO, roupa2: AVO_HEROI_ROUPA }, k: 0.6, leg: 0.7, torso: 0.9, sh: 0.32, arm: 0.92, aR: 0.092, lR: 0.094, girth: 0.92, depth: 0.86, hand: 1.08, manga: 0.88, hood: false, cord: undefined, kind: "sweater", top: "#e8812c", topD: "#a94c12", legs: "#5d5a92", hairC: "#eef1ff", hairD: "#a3abd2", shoe: "#fbeecb", shoeD: "#f5892a", paint: "liso" };
const D = AVO_HEROI_TESTE, SENTA: PoseP[] = [F.sorriso, { ag: 0.8, cp: 0.12, f0: [0.04, 0, 0.5], f1: [-0.02, 0, 0.56], m0: [0.02, -0.52, 0.5], m1: [0.02, -0.5, 0.52], h0: "solta", h1: "solta" }];
const POSES: [string, PoseP[], number][] = [["festa", DOBRA[0], 0.62], ["agacha", DOBRA[1], 0.45], ["torce", DOBRA[2], 0.5], ["soco", [F.determinado, { cy: 0.35, cp: 0.12, m0: [-0.05, -0.1, 0.35], m1: [-0.15, 0.1, 0.95], h0: "punho", h1: "punho", f0: [0.05, 0, 0.25], f1: [0.1, 0, -0.25] }], 0.5]];
const ola = (ry: number, x = 0) => ({ t }: { t: number }) => <Boneco d={D} ry={ry} x={x} t={t} />;
export const PECAS: Peca[] = [
  { nome: "avoh-roupa", cx: [0.66, 0.66, 0.5], c: [0, 0.5, 0], ry: 0.3, alto: 0.12, nova: ola(0.25), hoje: ola(0.25) },
  { nome: "avoh-costas", cx: [0.66, 0.66, 0.5], c: [0, 0.5, 0], ry: 0.3, alto: 0.12, nova: ola(3.44), hoje: ola(3.44) },
  { nome: "avoh-lado", cx: [0.66, 0.66, 0.5], c: [0, 0.5, 0], ry: 0.3, alto: 0.12, nova: ola(1.7), hoje: ola(1.7) },
  { nome: "avoh-bolso", cx: [0.3, 0.3, 0.3], c: [0.06, 0.45, 0.18], ry: 0.4, alto: 0.12, nova: ola(0.1) },
  { nome: "avoh-gola", cx: [0.26, 0.26, 0.24], c: [0, 0.73, 0.08], ry: 0.3, alto: 0.12, nova: ola(0.25) },
  { nome: "avoh-retalho", cx: [0.3, 0.3, 0.3], c: [0, 0.57, 0.02], ry: 0.3, alto: 0.12, nova: ola(2.45, 0.0) },
  { nome: "avoh-pulso", cx: [0.2, 0.2, 0.2], c: [0.27, 0.42, 0.06], ry: 0.3, alto: 0.12, nova: ola(0.25) },
  { nome: "avoh-calca", cx: [0.42, 0.42, 0.34], c: [0, 0.24, 0.05], ry: 0.2, alto: 0.12, nova: ola(0.1) },
  ...POSES.map(([k, p, y]): Peca => ({ nome: `avoh-${k}`, cx: [0.76, 0.76, 0.5], c: [0, y, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Boneco d={D} p={p} t={t} /> })),
  { nome: "avoh-balanca", cx: [0.76, 0.76, 0.5], c: [0, 0.5, 0], ry: 0.3, alto: 0.1, nova: ({ t }) => <Ator d={D} p={P0(F.sorriso, anda(1.0))} w={{ pos: [0, 0, 0], ry: 0.35 }} sec={[0.75, 0.35]} t={t} cam={[1.5, 1.0, 2.8]} q={1024} /> },
  { nome: "avoh-senta-lado", cx: [0.62, 0.62, 0.5], c: [0, 0.4, 0.08], ry: 0.5, alto: 0.16, nova: ({ t }) => <><Boneco d={D} ry={-0.9} p={SENTA} t={t} /><Caixa s={[0.42, 0.13, 0.3]} p={[0, 0.065, -0.06]} m="madeira" c="#b98452" rs /></> },
  { nome: "avoh-senta", cx: [0.62, 0.62, 0.5], c: [0, 0.4, 0.08], ry: 0.5, alto: 0.16, nova: ({ t }) => <><Boneco d={D} ry={0.1} p={SENTA} t={t} /><Caixa s={[0.42, 0.13, 0.3]} p={[0, 0.065, -0.06]} m="madeira" c="#b98452" rs /></> },
];
