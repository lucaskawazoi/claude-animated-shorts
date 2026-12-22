// A praça em festa (cena 17): gente que dança o galope de pulsos cruzados, bate palma ou posa; confete; enfeites.
import React from "react";
import * as THREE from "three";
import { PI, V3, rnd } from "./num";
import { F, PoseP } from "./cena-util";
import { Def } from "./atuar";
import { toonM } from "./malha";
import { TURMA } from "./elenco";
import { Vivo } from "./palco";
import { Bandeirinhas, Pano100, espalha } from "./coisas-l1";
import { BalaoNumero } from "./coisas";
import { CachoBaloes, comum, palma } from "./gente-fila";
import { Multidao, Pessoa } from "./coisas-l5";
import { P0, both } from "./l1-util";

export type Modo = "galope" | "palma" | "pose" | "olha";
export type Lugar = { i: number; x: number; z: number; y?: number; ry?: number };
export const festeiro = (i: number): Def => (i % 4 === 1 ? TURMA[(i * 3) % 10] : comum(i));

/** o galope de 2012, com a nossa música: pulsos cruzados na frente, um pé por vez (126 batidas por minuto) */
export const galope = (u: number, i = 0): PoseP => { const s = Math.sin((u + 0.03 * (i % 4)) * PI * 2.1), b = Math.abs(s); return { ag: 0.34 - 0.2 * b, y: 0.075 * b, m0: [-0.62, -0.3 + 0.14 * b, 0.6], m1: [-0.62, -0.16 + 0.14 * b, 0.72], h0: "punho", h1: "punho", f0: [0.1, 0.2 * Math.max(0, s), 0.08], f1: [0.1, 0.2 * Math.max(0, -s), 0.08], k0: 0.4, k1: 0.4, rol: 0.07 * s, cr: -0.06 * s, np: 0.05 - 0.1 * b, nr: 0.08 * s }; };
const CARAS = [F.alegre, F.gargalha, F.sorriso, F.alegre, F.esperanca];
export const poseFesta = (modo: Modo, u: number, i: number) => {
  if (modo === "galope") return P0(CARAS[i % 5], galope(u, i));
  if (modo === "palma") { const a = Math.abs(Math.sin(PI * (u * 1.7 + 0.37 * i))); return P0(CARAS[i % 5], i % 3 === 2 ? { ...both([0.3, 0.86 + 0.08 * a, 0.08]), y: 0.09 * a, p0: 0.5, p1: 0.5 } : { ...palma(u, 3.2, 0.29 * i), y: 0.03 * a }, { np: -0.2, nr: 0.06 * Math.sin(u * 3 + i) }); }
  if (modo === "pose") return P0(CARAS[(i * 2) % 5], [{ ...both([0.62, 0.74, 0.04]) }, { m0: [0.3, -0.6, 0.14], h0: "punho", m1: [0.3, 0.92, 0.06], h1: "joia" }, {}, { m1: [0.5, 0.7, 0.18], h1: "aberta" }, { m0: [0.3, -0.62, 0.14], m1: [0.3, -0.62, 0.14], h0: "punho", h1: "punho" }][i % 5] as PoseP, { cr: 0.05 * Math.sin(u * 2 + i), nr: 0.08 * (i % 2 ? 1 : -1) });
  return P0(CARAS[(i * 3) % 5], { np: -0.14, nr: 0.05 * Math.sin(u * 2 + i) });
};
/** gente de pé; olha para `olha` (ou para `ry` do lugar) */
export const Povo: React.FC<{ t: number; cam: V3; g: Lugar[]; modo: Modo; olha?: [number, number]; lod?: 1 | 2; q?: number }> = ({ t, cam, g, modo, olha = [0, 0], lod = 2, q = 192 }) => (<>{g.map((o) => <Vivo key={o.i} d={festeiro(o.i)} at={(u) => ({ p: poseFesta(modo, u, o.i), w: { pos: [o.x, o.y ?? 0, o.z], ry: o.ry ?? Math.atan2(olha[0] - o.x, olha[1] - o.z) } })} t={t} t0={0} cam={cam} lod={lod} q={q} seed={o.i} semMola />)}</>);
/** lugares numa grade torta entre x0..x1 e z0..z1 (`livre` diz onde pode) */
export const grade = (x0: number, x1: number, z0: number, z1: number, passo: number, livre: (x: number, z: number) => boolean = () => true, i0 = 0): Lugar[] => { const o: Lugar[] = []; let k = i0; for (let z = z0, l = 0; z <= z1; z += passo, l++) for (let x = x0 + (l % 2) * passo * 0.5; x <= x1; x += passo) { const a = x + 0.34 * passo * (rnd(k * 7 + 1) - 0.5), b = z + 0.34 * passo * (rnd(k * 13 + 2) - 0.5); if (livre(a, b)) o.push({ i: k, x: a, z: b }); k++; } return o; };
const ROUPA = ["#ff6f5e", "#ffd23f", "#4fb4ff", "#5fd06a", "#8d6bff", "#ff8fb4", "#ffffff", "#ff9a3c", "#38a0a8"], PELO = ["#2b2440", "#8a431d", "#c9662e", "#5a3a28", "#e0b04a", "#b7aed6"];
/** gente ao longe (sem rosto), pulando no compasso */
export const PovoLonge: React.FC<{ t: number; g: Lugar[]; olha?: [number, number]; pula?: number }> = ({ t, g, olha = [0, 0], pula = 0.09 }) => <Multidao g={g.map((o): Pessoa => ({ p: [o.x, (o.y ?? 0) + pula * Math.abs(Math.sin(PI * (t * 2.1 + 0.11 * (o.i % 7)))), o.z], ry: o.ry ?? Math.atan2(olha[0] - o.x, olha[1] - o.z), h: 1.05 + 0.4 * rnd(o.i * 3), c: ROUPA[(o.i * 7) % 9], k: PELO[(o.i * 5) % 6] }))} />;

const CC = ["#ff5f6d", "#ffd23f", "#4fb4ff", "#5fd06a", "#ff9ac0", "#9a7bea"], papel = new THREE.PlaneGeometry(1, 0.62);
/** papel picado caindo numa caixa de centro `c` e tamanho `s`; `k` = tamanho do papel */
export const Confete: React.FC<{ c: V3; s: V3; t: number; n?: number; k?: number; v?: number }> = ({ c, s, t, n = 70, k = 0.07, v = 0.8 }) => (<>{espalha(n, (i) => { const y = 1 - ((rnd(i * 7) + (t * v * (0.7 + 0.6 * rnd(i * 3))) / s[1]) % 1), a = t * (4 + 5 * rnd(i)) + i; return <mesh key={i} geometry={papel} material={toonM(CC[i % 6], "skin", undefined, { side: THREE.DoubleSide })} position={[c[0] + (rnd(i * 5) - 0.5) * s[0] + 1.6 * k * Math.sin(t * 3 + i), c[1] + (y - 0.5) * s[1], c[2] + (rnd(i * 11) - 0.5) * s[2]]} rotation={[a, i, a * 0.7]} scale={k} />; })}</>);

/** a praça vestida: bandeirinhas da torre aos postes, balões no portão, faixa na ala */
export const Enfeite: React.FC<{ t: number; cam: V3; portao?: boolean; faixa?: boolean; baloes?: boolean }> = ({ t, cam, portao = true, faixa = true, baloes = true }) => (<>
  {([[[-2.7, 6.3, 1], [-9, 3.7, 9]], [[2.7, 6.3, 1], [9, 3.7, 9]], [[-9, 3.7, 9], [0, 4.6, 17]], [[9, 3.7, 9], [0, 4.6, 17]], [[-9, 3.7, 9], [-9, 3.7, 20]], [[9, 3.7, 9], [9, 3.7, 20]]] as [V3, V3][]).map(([a, b], i) => <Bandeirinhas key={i} a={a} b={b} n={16} s={0.34} t={t} cai={0.1} />)}
  {faixa ? <group position={[-7.6, 4.7, 0.72]} scale={0.62}><Pano100 p={[0, 0, 0]} t={t} onda={0.03} /></group> : null}
  {portao ? <><CachoBaloes p={[-2.1, 1.0, 1.1]} n={13} alto={1.0} r={0.5} s={0.34} t={t} seed={2} /><CachoBaloes p={[2.1, 1.0, 1.1]} n={13} alto={1.0} r={0.5} s={0.34} t={t} seed={5} /></> : null}
  {baloes ? <BalaoNumero n="100" p={[4.9, 5.0 + 0.06 * Math.sin(t * 1.4), 1.6]} s={1.5} c="#ff5f9a" cam={cam} t={t} ate={[4.9, 0.4, 1.6]} /> : null}
</>);
