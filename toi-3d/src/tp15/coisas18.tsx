// TP15 · coisas da cena 18: a cidade inteira na calçada, o portão que vira mesa, o suquinho de dois canudos.
import React from "react";
import type { Def } from "../v4/atuar";
import { BOMBEIROS, CARTEIRO, GOLEIRO, PADEIRO, PASSANTES } from "../cidade/moradores";
import { GIL } from "../elenco/adultos";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { Cano } from "../pecas/formas";
import { FOLHA, FolhaPortao, MAOS } from "../pecas/portao/portao";
import { F, M } from "../v4/cena-util";
import type { PoseP } from "../v4/atuar";
import { PI, type V3 } from "../v4/num";
import { NaCabeca, Presente15 } from "./coisas03";
import { SucoDuda, VELHINHA } from "./coisas06";
import { VINTE, pesDe } from "./coisas14f";
import { CHAO_Q, CadeirasFerro } from "./quintal";
import { Eu, P0, maoDe, type Cam, type Ctx } from "./util";

const PAPEL = [["#5a83f2", "#ffd23f"], ["#ef4a4a", "#ffffff"], ["#46b95c", "#ffe08a"], ["#ff9a3c", "#5a83f2"], ["#9a63e0", "#ffc8dc"], ["#35c4b0", "#ff5f9a"], ["#ffc62e", "#ef4a4a"]];
/** convidado de chapéu de papel, com um presente na mão. `punho` 0..1 = a mão direita fechada, parada no ar, onde seria a porta; `bate` 0..1 = o toque */
export const Conv: React.FC<{ d: Def; c: Ctx; cam: Cam; p: V3; ry: number; i: number; pose?: PoseP; punho?: number; bate?: number; tam?: number; semPresente?: boolean; amassa?: number; q?: number; lod?: 0 | 1 | 2 }> = ({ d, c, cam, p, ry, i, pose = {}, punho = 0, bate = 0, tam = 1, semPresente, amassa = 0, q = 600, lod = 1 }) => {
  const alto = (d.k ?? 0.6) > 0.62, so = punho > 0.5, F_ = (i === 0 ? 0.6 : alto ? 0.66 : 0.54) + 0.07 * bate, st: any = { p: P0(F.neutro, { mc: 0.35, b0: 0.25, b1: 0.25 }, so ? { m0: [0.06, 0.24 + 0.03 * (i % 3), 0.7 + 0.16 * bate] as V3, h0: "punho", m1: [-0.12, -0.45, 0.45] as V3, h1: "aberta" } : { m0: [-0.05, -0.42, 0.5] as V3, m1: [-0.05, -0.42, 0.5] as V3, h0: "aberta", h1: "aberta" }, pose), w: { pos: p, ry, ...(so ? { w0: [[p[0] + F_ * Math.sin(ry) - (i ? 0.06 : 0.2) * Math.cos(ry), p[1] + (i === 0 ? 1.13 : d === DUDA ? 0.8 : alto ? 1.26 : 0.98) + 0.02 * (i % 3), p[2] + F_ * Math.cos(ry) + (i ? 0.06 : 0.2) * Math.sin(ry)], 1], pl0: [0.2, -1, 0], al0: 1.35 } : {}) } };
  if (semPresente && !so) st.p = P0(F.neutro, { mc: 0.35 }, { m0: M.baixo, m1: M.baixo }, pose);
  const a = maoDe(d, st, 0, 0), b = maoDe(d, st, 1, 0), m: V3 = so ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [c1, c2] = PAPEL[i % 7];
  return <><Eu d={d} c={c} cam={cam} q={q} lod={lod} pes={pesDe(d, 1)} seed={i + 2} cabeca={<NaCabeca i={i} />} at={() => st} />{semPresente ? null : <Presente15 p={[m[0] + (so ? 0.02 : 0.04) * Math.sin(ry), m[1] + 0.075 * tam, m[2] + (so ? 0.02 : 0.04) * Math.cos(ry)]} r={[0, ry + 0.2 * Math.sin(i * 2.3), 0]} s={(alto ? 1.15 : 0.95) * tam} c={c1} fita={c2} amassa={amassa} />}</>;
};
/** quem está na calçada, do vão para trás: [quem, x, z]. O Gil é o 0 (na frente, no meio); o Teo é o 3, com o presente amassado de sempre */
export const CALCADA: [Def, number, number][] = [
  [GIL, 0.1, 0.66], [DUDA, -0.55, 0.8], [TURMA[0], -0.88, 0.86], [TEO, 0.72, 0.84], [TURMA[4], 1.04, 0.9], [TURMA[9], -1.24, 0.98],
  [TURMA[3], -0.62, 1.32], [TURMA[6], 0.44, 1.4], [TURMA[7], -1.08, 1.46], [TURMA[1], 0.86, 1.42], [TURMA[8], 1.3, 1.36], [TURMA[5], -0.22, 1.5],
  [PADEIRO, -0.8, 1.98], [VELHINHA, 0.14, 1.96], [GOLEIRO, 0.68, 2.05], [CARTEIRO, -0.32, 2.2], [BOMBEIROS[0], 1.2, 2.0], [BOMBEIROS[2], -1.3, 2.05]];
/** a fila da calçada, de presente na mão, ao longo do muro (todos olhando para o vão, à esquerda de quem filma da rua) */
export const FILA_MURO: [Def, number, number][] = [[TURMA[0], 1.95, 0.85], [TURMA[4], 2.3, 1.16], [VINTE[8], 2.68, 0.82], [TURMA[9], 3.02, 1.14], [VINTE[12], 3.38, 0.8], [TURMA[6], 3.72, 1.12], [PADEIRO, 4.3, 0.9], [VELHINHA, 4.88, 0.98], [CARTEIRO, 5.4, 0.84], [PASSANTES[0], 5.95, 1.02], [GOLEIRO, 6.5, 0.84], [BOMBEIROS[0], 7.05, 1.0]];

/** O PORTÃO DEITADO: a folha em seis cadeiras de ferro. A ponta do pé dela fica em `z`, e ela cresce para −z (as mãos com os dedos para longe do muro) */
export const TX = 1.4, TZ = -2.7, YM = CHAO_Q + 0.4;
export const MesaFerro: React.FC<{ s?: number; brilha?: number; y?: number; x?: number; z?: number; r?: number; semCadeira?: boolean; pula?: number }> = ({ s = 0.8, brilha = 1, y = YM, x = TX, z = TZ, r = 0, semCadeira, pula = 0 }) => { const L = FOLHA.w * s / 2, H = FOLHA.h * s; return <>{semCadeira ? null : <CadeirasFerro L={([[-0.78, 0.0, PI], [0.78, 0.0, PI], [-0.78, 1, 0], [0.78, 1, 0], [1, 0.5, -PI / 2], [-1, 0.5, PI / 2]] as V3[]).map(([a, b, ry]) => ({ p: [TX + a * L, CHAO_Q + 0.03 * pula, TZ - b * H + (b === 0 ? 0.02 : b === 1 ? -0.02 : 0)] as V3, ry }))} />}<group position={[x, y, z]} rotation={[-PI / 2 + r, 0, 0]} scale={s}><FolhaPortao brilha={brilha} /></group></>; };
/** onde está a marca `m` com o portão deitado */
export const marca = (m: { x: number; y: number }, s = 0.8, dy = 0.03): V3 => [TX + m.x * s, YM + (FOLHA.e / 2) * s + dy, TZ - m.y * s];
export const M_ = (ano: number, quem: number) => MAOS.find((m) => m.ano === ano && m.quem === quem) ?? MAOS[(ano * 4 + quem) % 28];
/** encostado por dentro do muro, ao lado do vão */
export const PortaoEncostado: React.FC<{ p?: V3; brilha?: number }> = ({ p = [3.25, CHAO_Q, -0.52], brilha = 0.35 }) => <group position={p} rotation={[0, PI, 0]}><group rotation={[-0.1, 0, 0]}><FolhaPortao brilha={brilha} /></group></group>;

/** O SUQUINHO DE DOIS CANUDOS: em pé na mesa em `p`. O mordido aponta para −z dele e o novo para o outro lado; `gira` vira a caixinha inteira */
export const Suco2: React.FC<{ p: V3; s?: number; gira?: number }> = ({ p, s = 1, gira = 0 }) => <group position={p} rotation={[0, gira, 0]} scale={s}><SucoDuda boca={[-0.004, 0.322, -0.07]} /><Cano pts={[[0.03, 0.12, 0.004], [0.032, 0.21, 0.008], [0.032, 0.262, 0.03], [0.03, 0.3, 0.078]]} d={0.017} m="liso" c="#ff7aa8" /></group>;
