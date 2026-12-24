// O que as cenas do TP12 têm em comum: luz do branco, quarto com o nada na janela, e atalhos de plano.
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { LuzQuarto } from "../v4/quarto";
import { V3 } from "../v4/num";
import { Dir } from "../v4/luz";
import { Ambiente } from "../pecas/luz";
import { Quarto, QuartoP } from "../pecas/quarto/quarto";
import { HEROI } from "../elenco/gente";
import type { Def } from "../v4/atuar";
import { MOLETOM_AVESSO } from "../pecas/roupa/avesso";
import { Branco, PAPEL } from "./papel";
import { POSES as CARA } from "../elenco/rosto/caretas";
import { PELE, PELE_K } from "../pecas/materia";
import { POSES_TURMA } from "../elenco/rosto/caretas/turma";
import type { PoseP } from "../v4/atuar";
PELE_K.value = 0.6; // no branco e de noite o rosto dele ficava lilás (11q, 15e; 24/12)

export const AR_BRANCO: Partial<Saida> = { arte: 2, nevoa: [PAPEL, 60, 400], vin: 0.2, sat: 0.12, contraste: 0.04, ao: 0.3 };
/** luz do branco: vem de todo lado, com um pouco mais de cima; a sombra é lilás e macia */
export const LuzBranco: React.FC<{ alvo?: V3; r?: number; k?: number }> = ({ alvo = [0, 0.5, 0], r = 3, k = 1 }) => { PELE.value.x = 1.3; return (<><hemisphereLight args={["#fffaf0", "#d9cfe6", 1.5 * k]} /><Dir dir={[-0.4, 1, 0.55]} alvo={alvo} c="#fff3df" i={1.5 * k} r={r} far={Math.max(14, r * 6)} sombra mole={0.35} /><Ambiente a="neutro" /></>); };
/** plano no mundo em branco */
export const noBranco = (cam: Cam, nos: React.ReactNode, o: Partial<Saida> & { alvo?: V3; r?: number; chao?: React.ComponentProps<typeof Branco> } = {}): Saida => { const { alvo, r, chao, ...s } = o; return { ...AR_BRANCO, cam, luz: <LuzBranco alvo={alvo ?? cam.l} r={r ?? 3} />, nos: <><Branco {...chao} />{nos}</>, ...s }; };
/** a colcha com ele embaixo (eixo da cama: +z = pés) */
const NA_CAMA = { cs: [[0, 0.0, 0, 0.62, 0.17, 0.27]] as [number, number, number, number, number, number][], dobra: 0.26 };
/** plano dentro do quarto; `nada` = pela janela só se vê papel */
export const noQuarto = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida> & { q?: Partial<QuartoP>; hora?: "manha" | "noite" | "madruga"; nada?: boolean; alvo?: V3; r?: number; antes?: React.ReactNode; /** alguém dorme na cama dele: a colcha sobe por cima */ dorme?: boolean } = {}): Saida => { const { dorme, q, hora = "manha", nada, alvo, r, antes, ...s } = o; return { arte: 2, vin: 0.3, ao: 0.3, cam, luz: <><LuzQuarto hora={hora === "madruga" ? "noite" : hora} alvo={alvo ?? cam.l} r={r ?? 2.6} dir={nada ? [0.35, 0.9, -0.55] : undefined} /><Ambiente a={hora === "manha" ? "neutro" : "noite"} /></>, nos: <>{antes}<Quarto t={c.t} hora={hora} ciscos={nada ? 0 : 1} fora={nada ? <Branco y={-3.4} semPauta /> : undefined} cama={dorme ? NA_CAMA : undefined} {...q} />{nos}</>, ...s }; };
/** plano do filme: o de sempre ou, com `cidade`, o da cidade (hora, lugar, sem, semGente, deixas: `src/cidade/USO.md`) */
export type Plano12 = { id: string; t0: number; f: (c: Ctx) => SaidaC; cidade?: boolean; hora?: number | ((tt: number) => number); lugar?: any; sem?: string[]; semGente?: string[]; some?: string[]; deixas?: Record<string, number>; marcas?: string[]; /** nascido no relógio novo da voz */ novo?: boolean };
/** planos com o começo tirado da fala: `[id, t0, f, opções da cidade]` */
export const cena = (L: [string, number, (c: Ctx) => SaidaC, Partial<Plano12>?][]): Plano12[] => L.map(([id, t0, f, o]) => ({ id, t0, f, ...o }));
/** careta dentro de um `seq`: a cara de antes fica parada; salta em 2 quadros, segura até `fim`, volta em 4 para `depois` (regra: `arte-primeiro/heroi/CARETAS-QUANDO.md`; no máximo uma a cada 8 s, nunca duas da mesma pessoa em 30 s) */
export const salta = (t: number, fim: number, qual: string | PoseP, mais: PoseP = {}, depois: PoseP[] = []): any[] => { const q = typeof qual === "string" ? CARA[qual] : qual; return [[t, [q, mais], 0.08, "back"], ...(depois.length ? [[fim, [...depois, { ct: (q as any).ct, cf: 0 }], 0.16, "out"]] : [])]; };
export { CARA, POSES_TURMA as CARA_TURMA };
/** sentado no chão, de pernas cruzadas: some à pose; a raiz desce `CHAO_Y` × k/0,56 */
export const NOCHAO = { f0: [0.1, 1.02, 0.9] as V3, f1: [0.1, 1.02, 0.9] as V3, p0: -0.4, p1: -0.4 }, CHAO_Y = -0.263;
/** ele de moletom do avesso, da cena 3 à 17: felpa clara, costura para fora e a etiqueta na nuca */
export const AVESSO: Def = { ...HEROI, id: "heroi-avesso", top: "#5cbfad", topD: "#2f9483", cord: undefined, pessoa: { ...HEROI.pessoa!, Gola: MOLETOM_AVESSO.Gola ?? HEROI.pessoa!.Gola, Peito: undefined, roupa2: MOLETOM_AVESSO } };
