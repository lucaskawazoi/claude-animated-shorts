// PROVA do quarto montado: os lugares que o filme mostra, com a câmera e a luz do filme, no estúdio de fotos.
//   src/pecas/quarto/prova.sh geral,cama-dele <folha.jpg>        (HOJE=1 põe o de hoje, mesma câmera, na frente · CHEIO=1 qualidade final)
import React from "react";
import { Plano, Saida } from "../../v4/palco";
import { LuzQuarto } from "../../v4/quarto";
import { V3 } from "../../v4/num";
import { arte2 } from "../arte";
import { dePlanos } from "../estudio/planos";
import { Ambiente } from "../luz";
import { HoraQ } from "./medidas";
import { Quarto, QuartoP } from "./quarto";
import { Quarto6 } from "./velho";
import { MonstroQ } from "./monstro";

const Sala: React.FC<QuartoP> = (p) => (arte2() ? <Quarto {...p} /> : <Quarto6 {...(p as any)} />), Ar: React.FC<{ a: string }> = ({ a }) => (arte2() ? <Ambiente a={a} /> : null), So2: React.FC<{ children: React.ReactNode }> = ({ children }) => (arte2() ? <>{children}</> : null);
type T = [string, V3, V3, number, HoraQ, Partial<QuartoP>?, React.ReactNode?];
const M = { p: [-0.6, 0, -0.1] as V3, ry: 0.35, k: 0.95 };
const TAKES: T[] = [
  ["geral", [0.5, 1.5, 5.4], [0, 1.12, -1], 40, "noite"],
  ["cama-dele", [-0.1, 1.25, 1.25], [-1.62, 0.86, -1.5], 38, "noite"],
  ["cama-lia", [0.05, 1.3, 1.0], [1.5, 1.05, -1.6], 40, "noite"],
  ["porta", [0.7, 1.25, 1.9], [-2.7, 1.05, 0.72], 34, "noite"],
  ["guarda", [-0.8, 1.35, 1.9], [2.6, 1.15, 0.1], 36, "noite"],
  ["chao", [-0.1, 0.42, 1.85], [-0.85, 0.02, 0.35], 36, "noite"],
  ["teto", [0.3, 0.8, 1.5], [-0.5, 2.72, -1.2], 44, "noite"],
  ["parede", [-1.5, 1.1, -0.75], [-2.0, 1.02, -1.9], 28, "noite"],
  ["luar", [0.7, 2.55, 1.9], [0.35, 0, -0.35], 52, "noite"],
  ["luar-aberta", [0.7, 2.55, 1.9], [0.35, 0, -0.35], 52, "noite", { janela: 0.9 }],
  ["luar-manha", [0.7, 2.55, 1.9], [0.35, 0, -0.35], 52, "manha"],
  ["vista", [1.25, 1.75, -0.7], [1.45, 1.6, -6], 44, "manha", { janela: 0.95 }],
  ["vista-noite", [1.25, 1.75, -0.7], [1.45, 1.6, -6], 44, "noite", { janela: 0.95 }],
  ["mesinha", [0.35, 1.0, 0.2], [0.06, 0.85, -1.6], 30, "noite"],
  ["interruptor", [-1.6, 1.15, 1.95], [-2.7, 1.0, 1.45], 34, "manha"],
  ["geral-manha", [0.5, 1.5, 5.4], [0, 1.12, -1], 40, "manha", { janela: 0.6, vento: 0.4 }],
  ["geral-tarde", [-1.2, 1.7, 3.2], [0.6, 0.9, -1.2], 48, "tarde", { janela: 0.3, vento: 0.2 }],
  ["frente", [0.2, 1.4, -1.5], [-0.15, 0.95, 2.1], 40, "manha", { frente: true }],
  ["mesa-perto", [-0.55, 1.15, 1.2], [-0.95, 0.76, 1.85], 34, "manha", { frente: true }],
  ["moletom", [0.55, 1.45, 0.95], [0.9, 1.28, 2.1], 34, "manha", { frente: true }],
  ["monstro", [-0.25, 0.85, 1.9], [-0.6, 0.55, -0.1], 38, "noite", {}, <MonstroQ key="m" {...M} />],
  ["monstro-rosto", [-0.42, 0.78, 0.95], [-0.52, 0.66, 0.2], 32, "noite", {}, <MonstroQ key="m" {...M} cara={{ o0: 0.95, o1: 0.95, b: 0.3, a: 0.4, mo: 0.35, mw: 0.7, mc: 0.9, te: 0.8, lingua: 1 }} />],
  ["monstro-mao", [0.25, 0.5, 0.95], [-0.05, 0.42, 0.1], 30, "noite", {}, <MonstroQ key="m" {...M} m0={[-0.3, 0.42, 0.5]} m1={[0.32, 0.5, 0.52]} h1="aberta" h0="gancho" v1={[0.1, 1, 0.1]} />],
  ["janela-manha", [0.9, 1.35, 0.6], [1.35, 1.6, -1.9], 42, "manha", { janela: 0.6, vento: 0.4 }],
];
const faz = ([, p, l, fov, hora, x, mais]: T): Saida => ({ arte: 2, cam: { p, l, fov }, luz: <><LuzQuarto hora={hora === "madruga" ? "aurora" : hora} alvo={[l[0], Math.min(l[1], 1), l[2]]} r={3.2} />{hora === "noite" ? <pointLight position={[-2.3, 0.12, 0.78]} color="#ff8f45" intensity={0.33} distance={2.2} decay={1.6} /> : null}<Ar a={hora === "manha" ? "manha" : "abajur"} /></>, nos: <><Sala t={0.4} hora={hora} {...x} /><So2>{mais}</So2></> });
export const PLANOS: Plano[] = TAKES.map((q, i) => ({ id: q[0], t0: i, f: () => faz(q) }));
export const estudio = dePlanos(PLANOS);
