// PROVA do quarto montado: os lugares que o filme mostra, com a câmera e a luz do filme. `prova.sh 0,1,2 <folha.jpg>` (0 a 9 = novo; +20 = hoje, na mesma câmera)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Filme, Plano, Saida } from "../../v4/palco";
import { LuzQuarto } from "../../v4/quarto";
import { V3 } from "../../v4/num";
import { Ambiente } from "../luz";
import { HoraQ } from "./medidas";
import { Quarto } from "./quarto";
import { Quarto6 } from "./velho";
import { MonstroQ } from "./monstro";

type T = [string, V3, V3, number, HoraQ, object?, React.ReactNode?];
const TAKES: T[] = [
  ["geral", [0.5, 1.5, 5.4], [0, 1.12, -1], 40, "noite"],
  ["cama-dele", [-0.1, 1.25, 1.25], [-1.62, 0.86, -1.5], 38, "noite"],
  ["cama-lia", [0.05, 1.3, 1.0], [1.5, 1.05, -1.6], 40, "noite"],
  ["porta", [0.7, 1.25, 1.9], [-2.7, 1.05, 0.72], 34, "noite"],
  ["guarda", [-0.8, 1.35, 1.9], [2.6, 1.15, 0.1], 36, "noite"],
  ["chao", [-0.1, 0.42, 1.85], [-0.85, 0.02, 0.35], 36, "noite"],
  ["teto", [0.3, 0.8, 1.5], [-0.5, 2.72, -1.2], 44, "noite"],
  ["parede", [-1.5, 1.05, -0.75], [-1.98, 1.0, -1.9], 30, "noite"],
  ["geral-manha", [0.5, 1.5, 5.4], [0, 1.12, -1], 40, "manha", { janela: 0.6, vento: 0.4 }],
  ["frente", [0.2, 1.4, -1.5], [-0.15, 0.95, 2.1], 40, "manha", { frente: true }],
  ["mesa-perto", [-0.55, 1.15, 1.2], [-0.95, 0.76, 1.85], 34, "manha", { frente: true }],
  ["monstro", [-0.25, 0.85, 1.6], [-0.6, 0.55, -0.1], 38, "noite", {}, <MonstroQ key="m" k={0.95} p={[-0.6, 0, -0.1]} ry={0.35} />],
  ["monstro-rosto", [-0.42, 0.78, 0.95], [-0.52, 0.66, 0.2], 32, "noite", {}, <MonstroQ key="m" k={0.95} p={[-0.6, 0, -0.1]} ry={0.35} cara={{ o0: 0.95, o1: 0.95, b: 0.3, a: 0.4, mo: 0.35, mw: 0.7, mc: 0.9, te: 0.8, lingua: 1 }} />],
  ["janela-manha", [0.9, 1.35, 0.6], [1.35, 1.6, -1.9], 42, "manha", { janela: 0.6, vento: 0.4 }],
];
const faz = ([, p, l, fov, hora, x, mais]: T, v: 1 | 2): Saida => ({ arte: v, cam: { p, l, fov }, luz: <><LuzQuarto hora={hora === "madruga" ? "aurora" : hora} alvo={[l[0], Math.min(l[1], 1), l[2]]} r={3.2} />{hora === "noite" ? <pointLight position={[-2.3, 0.12, 0.78]} color="#ff8f45" intensity={0.33} distance={2.2} decay={1.6} /> : null}{v === 2 ? <Ambiente a={hora === "manha" ? "manha" : "abajur"} /> : null}</>, nos: <>{v === 2 ? <Quarto t={0.4} hora={hora} {...x} /> : <Quarto6 t={0.4} hora={hora} {...x} />}{mais}</> });
export const PLANOS: Plano[] = [2, 1].flatMap((v) => TAKES.map((q, i) => ({ id: `${q[0]}-${v}`, t0: (v === 2 ? 0 : 20) + i, f: () => faz(q, v as 1 | 2) })));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PLANOS} fim={40} lista={lista} />, conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => <><Composition id="QUARTO" component={Ep as any} durationInFrames={1000} fps={25} width={1920} height={1080} /><Composition id="QUARTOlista" component={Ep as any} calculateMetadata={conta} durationInFrames={1} fps={25} width={1920} height={1080} /></>);
