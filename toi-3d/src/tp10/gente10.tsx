// Gente do TP10 que não é do elenco comum, e como se senta alguém em qualquer lugar. ESBOÇO: a cara boa do médico vem da diretora com o mesmo nome (é o mesmo homem que fez o parto do menino no TP5).
import React from "react";
import type { Ctx, Cam } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { Def, F, Pose, PoseP, World, solve } from "../v4/atuar";
import { V3, mix, sm } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PADEIRO } from "../cidade/moradores";
import { GIL } from "../v4/elenco";
import { corpoTurma } from "../elenco/turma-corpo";
import { AVO } from "../elenco/adultos";
import { HEROI } from "../elenco/gente";
import { P } from "../pecas/formas";
import { Sofa } from "../v4/gente-fila";
import * as THREE from "three";

export type A10 = { p: Pose; w: World };
/** o homem da maleta: terno amassado de um ano, careca com tufo, óculos redondo, bigode que guarda migalha */
export const MEDICO: Def = { ...PADEIRO, id: "medico10", pessoa: corpoTurma("medico10"), k: 0.6, girth: 1.02, leg: 0.86, torso: 0.96, kind: "jacket", top: "#8d9bb8", topD: "#e8eefc", legs: "#6b7694", shoe: "#5a3a2a", hood: false, cord: undefined, hair: "topo", hairC: "#cfd4e6", hairD: "#9aa1bd", band: undefined, glasses: "redondo", paint: "gil", face: { ...GIL.face, stache: "#b9bfd4", blush: 0.4, bags: 0 } as Def["face"] } as Def;

/** senta quem quiser onde quiser: `y` = altura do assento, `ry` = para onde olha (0 = câmera). Pé: no chão se alcança; senão balança */
export const senta10 = (d: Def, pos: V3, ry: number, pose: Pose, o: { pe?: number; t?: number; w?: Partial<World>; chao?: number; k?: number } = {}): A10 => { const k = o.k ?? d.k, [x, y, z] = pos, q = (d.foot + d.leg * 0.985) * k, L = o.pe ?? 0.3, ch = o.chao ?? 0, t = o.t ?? 0, f = (s: number, i: number): [V3, number] => { const a = s * d.hip * 1.1 * k, b = 0.03 * Math.sin(t * 2.1 + i * 2.2), yy = Math.max(ch + d.foot * k, y - 0.27); return [[x + a * Math.cos(ry) + (L + b * (yy > ch + d.foot * k ? 1 : 0)) * Math.sin(ry), yy, z - a * Math.sin(ry) + (L + b) * Math.cos(ry)], 1]; };
  return { p: { ...pose, f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], pp: pose.pp - 0.06 }, w: { pos: [x, y + 0.085 - q, z], ry, k, wf0: f(-1, 0), wf1: f(1, 1), ...(o.w ?? {}) } }; };
/** mais curto: mesma assinatura do `Vivo`, com o relógio do plano */
export const Ator: React.FC<{ d: Def; at: (u: number) => A10; c: Ctx; cam: Cam; q?: number; seed?: number; diz?: [number, number]; cabeca?: React.ReactNode }> = ({ d, at, c, cam, q = 1200, seed = 1, diz, cabeca }) => { const T = c.t - c.tt; return <Vivo d={d} at={(t) => at(t - T)} t={c.t} t0={T} cam={cam.p} q={q} seed={seed} diz={diz} cabeca={cabeca} />; };
export { AVO, F, HEROI };
export type { PoseP };

// ---------------- a sala (esboço): sofá com o molde dele, planta vizinha, abajur, rádio, porta para a cozinha ----------------
const BX = new THREE.BoxGeometry(1, 1, 1);
/** folha da planta que cresceu até o ombro dele */
const Planta: React.FC<{ p: V3; t: number }> = ({ p, t }) => (<group position={p}><TM geo={GEO.cyl} c="#c9683c" p={[0, 0.15, 0]} s={[0.3, 0.3, 0.3]} /><TM geo={GEO.cyl} c="#5a3a2a" p={[0, 0.3, 0]} s={[0.27, 0.02, 0.27]} />{Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, h = 0.45 + 0.075 * i, r = 0.24 - 0.008 * i, b = 0.03 * Math.sin(t * 1.1 + i); return <group key={i} rotation={[0, a, 0]}><TM geo={GEO.sph} c={i % 2 ? "#3f9f55" : "#58b868"} p={[r, h + 0.3, 0]} r={[0.2, 0, -0.6 + b]} s={[0.34, 0.03, 0.2]} /><TM geo={GEO.cyl} c="#4a8f4f" p={[r * 0.5, h * 0.5 + 0.32, 0]} r={[0, 0, -0.35]} s={[0.016, h + 0.1, 0.016]} /></group>; })}</group>);
export const Maleta10: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}><Cx s={[0.42, 0.26, 0.2]} p={[0, 0.13, 0]} c="#6b3f2a" rd={0.06} /><Cx s={[0.4, 0.03, 0.06]} p={[0, 0.27, 0]} c="#d9a441" rd={0.01} /><TM geo={GEO.torF} c="#4a2a1c" p={[0, 0.3, 0]} s={[0.16, 0.12, 0.3]} /></group>);
/** sala vista de frente: sofá em (0, −0.9), assento a 0,40; quem senta nele usa `ASSENTO_SOFA` */
export const ASSENTO_SOFA: V3 = [0, 0.42, -0.78];
export const Sala10: React.FC<{ t: number; noite?: number; semSofa?: boolean; children?: React.ReactNode }> = ({ t, noite = 0, semSofa, children }) => (<><mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[9, 8]} /><meshStandardMaterial color="#b9774a" roughness={0.75} /></mesh><P geo={BX} m="parede" c="#f2c98a" p={[0, 1.6, -1.6]} s={[9, 3.4, 0.14]} /><P geo={BX} m="madeiraPintada" c="#fff0d6" p={[0, 0.1, -1.51]} s={[9, 0.2, 0.05]} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, -0.1]}><circleGeometry args={[1.35, 48]} /><meshStandardMaterial color="#d65a4a" roughness={1} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, -0.1]}><ringGeometry args={[1.05, 1.15, 48]} /><meshStandardMaterial color="#ffe2a8" roughness={1} /></mesh>
  {semSofa ? null : <Sofa p={[0, 0, -0.95]} s={1.12} />}<Planta p={[1.12, 0, -1.02]} t={t} /><group position={[-1.2, 0, -1.05]}><Cx s={[0.42, 0.46, 0.4]} p={[0, 0.23, 0]} c="#a8623c" rd={0.03} /><TM geo={GEO.cyl} c="#d9a441" p={[0, 0.58, 0]} s={[0.05, 0.26, 0.05]} /><TM geo={GEO.cone} c="#ffe2a0" p={[0, 0.82, 0]} s={[0.36, 0.3, 0.36]} /></group><pointLight position={[-1.2, 0.95, -0.75]} color="#ffc070" intensity={mix(1.2, 4.2, noite)} distance={4.5} />
  {[[-0.42, 1.62, "#8fd0ff"], [0.12, 1.72, "#ffb0c0"], [0.6, 1.56, "#bfe08a"]].map(([x, y, k], i) => <group key={i} position={[x as number, y as number, -1.5]} rotation={[0, 0, 0.03 * (i - 1)]}><Cx s={[0.36, 0.44, 0.03]} c="#7a4a2a" rd={0.01} /><Cx s={[0.28, 0.36, 0.034]} c={k as string} rd={0.004} /><TM geo={GEO.sph} c="#ffd9bf" p={[0, 0.03, 0.02]} s={[0.13, 0.13, 0.02]} /><TM geo={GEO.sph} c="#5a3a7a" p={[0, -0.1, 0.018]} s={[0.2, 0.14, 0.02]} /></group>)}{children}</>);
export { sm };
// ---------------- gente em roda, para cena de rua ----------------
/** [quem, onde, giro, pose no segundo u, resto do World] · quem = ficha (`Def`) ou pessoa pronta (`AvoE`, `NoraE`, `GilE`) */
export type Quem10 = [Def | React.FC<any>, [number, number, number], number, (u: number) => Pose, ((u: number) => Partial<World>)?, React.ReactNode?];
export const Gente10: React.FC<{ G: Quem10[]; c: Ctx; cam: Cam; q?: number }> = ({ G, c, cam, q = 900 }) => { const T = c.t - c.tt; return <>{G.map(([d, pos, ry, pose, w, cabeca], i) => { const at = (t: number) => ({ p: pose(t - T), w: { pos, ry, ...w?.(t - T) } }); if (typeof d === "function") { const C = d; return <C key={i} at={at} t={c.t} t0={T} cam={cam.p} q={q} seed={i} />; } return <Vivo key={d.id + i} d={d} at={at} t={c.t} t0={T} cam={cam.p} q={q} seed={i} cabeca={cabeca} />; })}</>; };
/** o sineiro da torre: boné de lã, luneta, um olho sempre no alto */
export const SINEIRO: Def = { ...PADEIRO, id: "sineiro10", pessoa: corpoTurma("sineiro10"), girth: 0.8, leg: 1.0, top: "#3f6fb0", topD: "#294b7c", legs: "#3b3560", band: undefined } as Def;
/** o guarda da avenida: azul com botão dourado; `QUEPE` vai na cabeça (6º campo de `Quem10`) */
export const GUARDA: Def = { ...PADEIRO, id: "guarda10", pessoa: corpoTurma("guarda10"), girth: 0.96, leg: 1.0, kind: "jacket", top: "#2f55b0", topD: "#ffd23f", legs: "#24346e", shoe: "#1f1a30", band: undefined } as Def;
export const QUEPE = <group key="quepe" position={[0, 0.42, 0]} rotation={[-0.12, 0, 0]}><TM geo={GEO.cyl} c="#2f55b0" p={[0, 0.02, 0]} s={[0.62, 0.12, 0.62]} /><TM geo={GEO.cyl} c="#3a66cc" p={[0, 0.13, -0.01]} s={[0.76, 0.11, 0.76]} /><TM geo={GEO.sph} c="#1f1a30" p={[0, -0.03, 0.3]} r={[0.35, 0, 0]} s={[0.5, 0.04, 0.3]} /><TM geo={GEO.sph} c="#ffd23f" p={[0, 0.05, 0.31]} s={0.09} /></group>;
