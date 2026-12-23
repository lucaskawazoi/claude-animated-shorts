// TP2 · coisas das cenas 9, 10 e 23: a ladeira, o rolimã com freio e corda, a lesma, a barraca no meio da rua, a mesa que levanta, a sombra de menino, o espelho.
// A ladeira é escrita como se a rua fosse PLANA (y = 0, descendo para −z). O que é «em pé de verdade» (casa, céu, lago) mora em `Terra`, inclinado; `camL` gira a câmera para o prumo ficar certo na tela.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida } from "../v4/palco";
import { Def, F, Key, P, Pose, PoseP, World, seq, solve } from "../v4/cena-util";
import { PI, V3, add3, cl, cross3, dot3, mix, nrm3, rnd, sub3 } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, toonM } from "../v4/malha";
import { Arbusto, Arvore, Casa, Ceu, Cx, Morro, NuvemFofa, chaoM } from "../v4/mundo";
import { calc7, rep7 } from "../v4/lugar-rua";
import { emis } from "../v4/coisas";
import { Bandeirinhas } from "../v4/coisas-l1";
import { FitaCaida } from "../v4/coisas-l2";
import { HEROI, LIA, TEO } from "../v4/elenco";
import { V as Vv } from "../v4/l1-util";
import { Sol } from "../v4/luz";
import { ROSA, Rosa } from "./gente";
import { palma } from "./coisas-praca3";
import { CPAN, Gigante, LUG, Panela, Rolima2 } from "./coisas-parque2";

export const PL0: V3 = [-0.79, -0.51, 0.34], PL1: V3 = [0.79, -0.51, 0.34], POLO4 = { pl0: PL0, pl1: PL1 };
/** inclinação da rua */
export const ANG = 0.21;
const U: V3 = [0, Math.cos(ANG), Math.sin(ANG)];
/** câmera na ladeira: `k` 1 = prumo certo, 0 = a rua fica reta na tela */
export const camL = (p: V3, l: V3, fov: number, k = 1, o: Partial<Cam> = {}): Cam => { const f = nrm3(sub3(l, p)), r = nrm3(cross3(f, [0, 1, 0])), v = cross3(r, f); return { p, l, fov, near: 0.03, far: 900, roll: Math.atan2(-dot3(U, r), dot3(U, v)) * k, ...o }; };
export const Terra: React.FC<{ p: V3; ry?: number; children: React.ReactNode }> = ({ p, ry = 0, children }) => <group position={p} rotation={[ANG, 0, 0]}><group rotation={[0, ry, 0]}>{children}</group></group>;

const PASSO = 6.6, CC = ["#ffb3a1", "#a9d8ff", "#ffe08a", "#d9c2ff", "#b8efc0", "#ffc7dc"], CT = ["#e8604a", "#5b78d8", "#c9553c", "#38a08a"];
let CTX: THREE.Texture;
const Chao: React.FC<{ s: [number, number]; p: V3; c: string; map?: THREE.Texture }> = ({ s, p, c, map }) => <mesh rotation={[-PI / 2, 0, 0]} position={p} receiveShadow material={chaoM(c, map)}><planeGeometry args={[s[0], s[1], Math.max(1, Math.round(s[0] / 6)), Math.round(s[1] / 6)]} /></mesh>;
/** a rua inteira. `z` = onde está a ação; `de`/`ate` = quantas casas para cima e para baixo; `longe` = metros até o lago; `sem(lado, z)` tira a casa */
export const Ladeira: React.FC<{ t: number; z: number; de?: number; ate?: number; longe?: number; sem?: (s: number, z: number) => boolean; semFita?: boolean; semArv?: boolean; children?: React.ReactNode }> = ({ t, z, de = 2, ate = 9, longe = 90, sem, semFita, semArv, children }) => { CTX ??= rep7(calc7(), 1, 230); const i0 = Math.round(-z / PASSO), L = Array.from({ length: de + ate + 1 }, (_, i) => i0 - de + i); return (<>
  <group rotation={[ANG, 0, 0]}><Ceu t={t} alto="#3a90ee" baixo="#d6ecff" nuvens={false} /></group>
  <Chao s={[7, 460]} p={[0, 0, -170]} c="#8f88b6" /><Chao s={[1.5, 460]} p={[-4.3, 0.05, -170]} c="#ffffff" map={CTX} /><Chao s={[1.5, 460]} p={[4.3, 0.05, -170]} c="#ffffff" map={CTX} /><Chao s={[60, 460]} p={[0, -0.05, -170]} c="#79cc5c" />
  {[-1, 1].map((s) => <Cx key={s} s={[0.14, 0.13, 460]} c="#e9e2f4" p={[s * 3.55, 0.02, -170]} rd={0.02} noOl />)}
  {L.map((i) => { const y = -i * PASSO, n = ((i % 60) + 60) % 60; return <React.Fragment key={i}>{[0.2, 0.7].map((u) => <mesh key={u} rotation={[-PI / 2, 0, 0]} position={[0, 0.008, y - u * PASSO]}><planeGeometry args={[0.16, 1.5]} /><meshBasicMaterial color="#ffe9a8" /></mesh>)}
    {[-1, 1].map((s) => sem?.(s, y) ? null : <Terra key={s} p={[s * 7.5, 0, y]} ry={-s * PI / 2}><Casa p={[0, 0.1, 0]} s={1.42} c={CC[(n * 2 + (s > 0 ? 3 : 0)) % 6]} tel={CT[(n + (s > 0 ? 1 : 0)) % 4]} /><Cx s={[4.6, 1.7, 3.9]} c="#e6d3bd" p={[0, -0.72, 0]} noOl />{n % 2 ? <Arbusto p={[-1.6, -0.1, 2.35]} s={0.7} flor={["#ff8fb4", "#ffd23f"][(n >> 1) % 2]} /> : null}</Terra>)}
    {!semArv && i % 3 === 0 && !sem?.(1, y) ? <Terra p={[5.4, 0, y - PASSO / 2]}><Arvore p={[0, 0, 0]} s={1.05} n={n % 4} t={t} /></Terra> : null}
    {!semFita && i % 2 === 0 ? <group><Bandeirinhas a={[-3.75, 4.1, y - 1.2]} b={[3.75, 4.1, y - 1.2]} n={11} t={t + i} s={0.36} />{[-1, 1].map((s) => <TM key={s} geo={GEO.cyl} c="#fff1d8" p={[s * 3.8, 2.1, y - 1.2]} s={[0.09, 4.2, 0.09]} />)}</group> : null}</React.Fragment>; })}
  <Fundo t={t} z={z - longe} />{children}</>); };
/** lá embaixo: a margem, o lago, o parque e os morros do outro lado */
const Fundo: React.FC<{ t: number; z: number }> = ({ t, z }) => (<Terra p={[0, 0, z]}><Chao s={[260, 30]} p={[0, 0.06, -14]} c="#79cc5c" /><Chao s={[30, 22]} p={[0, 0.1, -12]} c="#ffe4bf" /><Chao s={[900, 480]} p={[0, -0.1, -268]} c="#4fb8f0" />{Array.from({ length: 22 }, (_, i) => <mesh key={i} rotation={[-PI / 2, 0, 0]} position={[-90 + 180 * rnd(i * 3) + 1.5 * Math.sin(t + i), 0.02, -34 - 110 * rnd(i * 7)]}><planeGeometry args={[9 + 9 * rnd(i), 0.7]} /><meshBasicMaterial color="#e6fbff" /></mesh>)}
  <group position={[-13, 0, -17]} scale={1.15}><Gigante p={[0, 0, 0]} ang={t * 0.25} t={t} /></group>
  <group position={[0, 0, -4]}>{[-1, 1].map((s) => <group key={s}>{[0, 1, 2, 3, 4, 5].map((i) => <TM key={i} geo={GEO.cyl} c={i % 2 ? "#ffffff" : "#e8453b"} p={[s * 3.1, 0.35 + i * 0.7, 0]} s={[0.6, 0.7, 0.6]} />)}<TM geo={GEO.sph} c="#ffc42e" p={[s * 3.1, 4.6, 0]} s={0.9} /></group>)}<Cx s={[6.6, 0.9, 0.4]} c="#2f9be0" p={[0, 4.0, 0]} rd={0.1} />{[-2, -1, 0, 1, 2].map((i) => <mesh key={i} geometry={GEO.sphL} material={emis(["#fff3a0", "#ffd23f"][Math.abs(i) % 2])} position={[i * 1.2, 4.0, 0.25]} scale={0.4} />)}</group>
  {[[12, -14, "#ff6fa3"], [20, -10, "#a77bff"], [-24, -9, "#7ad66b"]].map(([x, y, c], i) => <group key={i} position={[x as number, 0, y as number]}><TM geo={GEO.cyl} c="#fff6e6" p={[0, 1.4, 0]} s={[5, 2.8, 5]} /><TM geo={GEO.cone} c={c as string} p={[0, 4.2, 0]} s={[6.4, 3, 6.4]} /></group>)}
  <Morro p={[-90, -4, -330]} s={1.25} seed={2} casas={12} /><Morro p={[40, -5, -350]} s={1.5} seed={5} casas={14} c="#55b566" /><Morro p={[190, -5, -310]} s={1.3} seed={9} casas={8} />{[[-90, 60, 12], [10, 78, 15], [110, 56, 12], [210, 70, 14], [-190, 74, 14]].map(([x, y, s], i) => <NuvemFofa key={i} p={[x + t * 0.4, y, -340]} s={s} n={i} />)}</Terra>);
export const LuzL: React.FC<{ alvo: V3; r?: number; dir?: V3 }> = ({ alvo, r = 4, dir = [-0.55, 0.95, 0.45] }) => <Sol alvo={alvo} r={r} far={Math.max(40, r * 6)} dir={dir} i={2.35} amb={1.62} />;
type LadO = Partial<Saida> & { z?: number; r?: number; alvo?: V3; dir?: V3; lad?: Partial<React.ComponentProps<typeof Ladeira>> };
export const naLad = (c: Ctx, cam: Cam, nos: React.ReactNode, o: LadO = {}): Saida => { const { z = cam.l[2], r, alvo, dir, lad, ...s } = o; return { cam, luz: <LuzL alvo={alvo ?? cam.l} r={r} dir={dir} />, faixa: 6, boke: 1.1, nevoa: ["#d6ecff", 60, 420], nos: <Ladeira t={c.t} z={z} {...lad}>{nos}</Ladeira>, ...s }; };

// ---------------- o rolimã com freio e corda ----------------
const COR_CORDA = "#f1dfb4";
/** alavanca do freio; a origem é o pé. `s` solta na mão */
export const Alavanca: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1 }) => (<group position={p} rotation={r} scale={s}><Seg a={[0, 0, 0]} b={[0, 0.46, 0]} r={0.022} c="#cfd6ea" /><TM geo={GEO.capo} c="#e8453b" p={[0, 0.5, 0]} s={[0.085, 0.09, 0.085]} /><Cx s={[0.08, 0.05, 0.05]} c="#5b6488" p={[0, 0.02, 0]} rd={0.012} /></group>);
/** rolimã completo, frente em +z local. `freio` = ângulo da alavanca (null = arrancada, sobra o buraco) */
export const Rolima4: React.FC<{ giro?: number; freio?: number | null }> = ({ giro = 0, freio = 0 }) => (<><Rolima2 giro={giro} /><Cx s={[0.14, 0.1, 0.16]} c="#8a5a34" p={[-0.43, 0.24, -0.62]} rd={0.02} />{freio === null ? [0, 1, 2].map((i) => <Seg key={i} a={[-0.46 + 0.03 * i, 0.28, -0.62]} b={[-0.48 + 0.045 * i, 0.35 + 0.02 * (i % 2), -0.6]} r={0.007} c="#ffd98a" />) : <Alavanca p={[-0.43, 0.28, -0.62]} r={[freio, 0, 0]} />}</>);
/** panela da Rosa: `u` 0 = capacete, 1 = tampou os olhos */
export const PanelaR: React.FC<{ u?: number; alto?: number; gira?: number; c?: string }> = ({ u = 0, alto = 0, gira = 0.1, c = CPAN[0] }) => (<group position={[0, mix(0.3, -0.03, u) + alto, mix(-0.06, 0.02, u)]} rotation={[mix(-0.21, 0.04, u), 0, mix(gira, 0.03, u)]} scale={[mix(1, 1.19, u), mix(1, 1.95, u), mix(1, 1.19, u)]}><TM geo={GEO.cyl} c={c} p={[0, 0.12, 0]} s={[1.0, 0.36, 1.0]} /><TM geo={GEO.torF} c="#ffffff" p={[0, -0.05, 0]} r={[PI / 2, 0, 0]} s={[1.02, 1.02, 1.2]} /><TM geo={GEO.capo} c="#3a2440" p={[0.72, 0.06, -0.1]} r={[0, 0, PI / 2]} s={[0.11, 0.42, 0.11]} /></group>);

export const SENTA4: PoseP = { f0: [0.08, 0.22, 0.55], f1: [0.08, 0.22, 0.55] }, SEG: PoseP = { m0: [-0.02, -0.36, 0.66], m1: [-0.02, -0.36, 0.66], h0: "punho", h1: "punho" };
export const DX4 = [0, 0.2, -0.2, 0.12], DY4 = [0.05, 0.1, 0.12, -0.13];
export type Traj = (u: number) => { x: number; z: number; yaw?: number; lean?: number; y?: number };
export type Q4P = { c: Ctx; cam: V3; tr: Traj; rosa: Key[]; ele: Key[]; lia: Key[]; teo: Key[]; mR?: (u: number) => PoseP; mE?: (u: number) => PoseP; mL?: (u: number) => PoseP; mT?: (u: number) => PoseP; pan?: number; cobre?: number; freio?: number | null; corda?: 0 | 1 | 2; q?: number; dizR?: [number, number]; dizT?: [number, number]; vento?: number; alavanca?: boolean; semFita?: boolean; puxa?: boolean; dz?: number[]; w?: (i: number, u: number) => Partial<World>; sem?: number[]; giro?: number };
/** lugar de quem senta em `i`, no mundo */
export const lugar4 = (tr: Traj, i: number, u: number, dz = 0): World => { const s = tr(u), ry = PI + (s.yaw ?? 0), ox = -DX4[i], oz = LUG[i] + dz; return { pos: [s.x + ox * Math.cos(ry) + oz * Math.sin(ry), (s.y ?? 0) + DY4[i], s.z - ox * Math.sin(ry) + oz * Math.cos(ry)], ry, ...POLO4 }; };
/** os quatro no rolimã, descendo para −z: Rosa, ele, Lia, Teo. `corda` 0 inteira · 1 arrebentada · 2 fita métrica no lugar */
export const Q4: React.FC<Q4P> = ({ c, cam, tr, rosa, ele, lia, teo, mR, mE, mL, mT, pan = 0, cobre = 0, freio = null, corda = 0, q = 800, dizR, dizT, vento = 0.4, alavanca = freio === null, semFita = corda === 2, puxa, dz = [0, 0, 0, 0], w, sem = [], giro }) => {
  const at = (i: number, ks: Key[], m?: (u: number) => PoseP) => (u: number): { p: Pose; w: World } => { const s = tr(u), k0 = ks[0][1]; return { p: { ...seq(u, [[0, [SENTA4, ...(i === 3 ? [{ f0: [0.12, 0.42, 0.62], f1: [0.12, 0.42, 0.62] } as PoseP] : []), SEG, ...(Array.isArray(k0) ? k0 : [k0])]], ...ks.slice(1)]), rol: s.lean ?? 0, ...(m?.(u) ?? {}) } as Pose, w: { ...lugar4(tr, i, u, dz[i]), ...(w?.(i, u) ?? {}) } }; };
  const s = tr(c.tt), aR = at(0, rosa, mR), sR = aR(c.tt), h0 = palma(ROSA, sR, 0), h1 = palma(ROSA, sR, 1), ry = PI + (s.yaw ?? 0), eixo = (k: number): V3 => { const ox = k * 0.4, oz = 1.14; return [s.x + ox * Math.cos(ry) + oz * Math.sin(ry), 0.2 + (s.y ?? 0), s.z - ox * Math.sin(ry) + oz * Math.cos(ry)]; }, E0 = eixo(-1), E1 = eixo(1);
  return <><group position={[s.x, s.y ?? 0, s.z]} rotation={[0, ry, s.lean ?? 0]}><Rolima4 giro={giro ?? c.t * 30} freio={freio} /></group>
    {sem.includes(0) ? null : corda === 0 ? <><Seg a={E0} b={h0} r={0.017} c={COR_CORDA} /><Seg a={E1} b={h1} r={0.017} c={COR_CORDA} /><Seg a={h0} b={h1} r={0.017} c={COR_CORDA} /></> : corda === 1 ? <>{[[E0, -1], [E1, 1]].map(([e, k], i) => { const b = e as V3, o = 0.1 * Math.sin(c.t * 23 + i * 2); return <React.Fragment key={i}><Seg a={b} b={[b[0] + 0.1 * o, b[1] + 0.12, b[2] + 0.2]} r={0.017} c={COR_CORDA} /><Seg a={[b[0] + 0.1 * o, b[1] + 0.12, b[2] + 0.2]} b={[b[0] + o, b[1] + 0.2 + o, b[2] + 0.42]} r={0.017} r2={0.008} c={COR_CORDA} /></React.Fragment>; })}{[h0, h1].map((h, i) => <Seg key={`h${i}`} a={h} b={[h[0], h[1] - 0.16, h[2] - 0.12 + 0.05 * Math.sin(c.t * 19 + i)]} r={0.017} r2={0.007} c={COR_CORDA} />)}</> : <>{[[E0, h0], [E1, h1]].map(([a, b], i) => <FitaCaida key={i} pts={[a, [(a[0] + b[0]) / 2 + 0.012 * Math.sin(c.t * 21 + i), (a[1] + b[1]) / 2 - 0.01, (a[2] + b[2]) / 2], b]} larg={0.05} cam={cam} />)}</>}
    {sem.includes(0) ? null : <Rosa barra={[-0.3, 0]} c={c} cam={cam} q={q} seed={3} diz={dizR} semFita={semFita} vento={[0.15 * Math.sin(c.t * 19) * (vento > 0.1 ? 1 : 0.2), -vento]} puxa={puxa ? (j) => [j.wri[1].x, j.wri[1].y, j.wri[1].z] : undefined} cabeca={<PanelaR u={cobre} alto={pan * (1 - cobre)} />} at={aR} />}
    {sem.includes(1) ? null : <Vv c={c} d={HEROI} cam={cam} q={q} seed={1} cabeca={<Panela c={CPAN[1]} alto={pan * 0.8 - 0.02} gira={-0.25} k={0.86} />} at={at(1, ele, mE)} />}
    {sem.includes(2) ? null : <Vv c={c} d={LIA} cam={cam} q={q} seed={5} cabeca={<Panela c={CPAN[2]} alto={pan * 1.2} gira={0.12} k={0.92} />} at={at(2, lia, mL)} />}
    {sem.includes(3) ? null : <Vv c={c} d={TEO} cam={cam} q={q} seed={2} diz={dizT} bone={-0.2} cabeca={<Panela c={CPAN[3]} alto={0.08 + pan} gira={-0.1} k={0.95} />} at={at(3, teo, mT)} mao1={alavanca ? <Alavanca p={[0, 0.1, 0.02]} r={[0.25, 0, 0.1]} s={1.5} /> : undefined} />}</>; };

// ---------------- a lesma ----------------
export const Lesma: React.FC<{ p: V3; ry?: number; s?: number; t: number; olha?: number; susto?: number; children?: React.ReactNode }> = ({ p, ry = 0, s = 1, t, olha = 0, susto = 0, children }) => { const e = 0.03 * Math.sin(t * 6), L = 1 + 0.12 * Math.sin(t * 6), c = "#a8d84e"; return (<group position={p} rotation={[0, ry, 0]} scale={s}><Traco.Provider value={0.01}><group scale={[1, 1, L]}><TM geo={GEO.sph} c={c} p={[0, 0.07, -0.12]} s={[0.17, 0.15, 0.42]} /><TM geo={GEO.sph} c={c} p={[0, 0.06, -0.34]} s={[0.1, 0.09, 0.3]} noOl /><TM geo={GEO.sph} c={c} p={[0, 0.12, 0.1]} s={[0.17, 0.2, 0.19]} />{[-0.02, -0.14, -0.26].map((z, i) => <TM key={i} geo={GEO.sphL} c="#6fae2c" p={[0.02 * (i % 2 ? 1 : -1), 0.135 - 0.012 * i, z]} s={[0.05, 0.03, 0.06]} noOl />)}</group>
  {[-1, 1].map((k) => { const top: V3 = [k * 0.07 + olha * 0.04, 0.34 + 0.05 * susto + e * k * 0.4, 0.13 * L + 0.02]; return <React.Fragment key={k}><Seg a={[k * 0.04, 0.17, 0.12 * L]} b={top} r={0.016} c={c} /><TM geo={GEO.sph} c="#ffffff" p={top} s={0.105 * (1 + 0.35 * susto)} /><mesh geometry={GEO.sphL} material={toonM(INK)} position={[top[0] + olha * 0.035, top[1] + 0.008, top[2] + 0.04 * (1 - Math.abs(olha) * 0.4)]} scale={0.045 * (1 - 0.3 * susto)} /></React.Fragment>; })}<mesh position={[0.02 * olha, 0.1, 0.205 * L]} rotation={[0, 0, PI]}><torusGeometry args={[0.03, 0.007, 6, 12, PI]} /><meshBasicMaterial color={INK} /></mesh>{children}</Traco.Provider></group>); };

// ---------------- a mesa do dominó que levanta ----------------
/** tampo em `y`; pés nos cantos, para os quatro passarem por baixo */
export const MesaLev: React.FC<{ p: V3; pecas?: number; rz?: number }> = ({ p, pecas = 11, rz = 0 }) => (<group position={p} rotation={[0, 0, rz]}><Cx s={[1.62, 0.07, 1.0]} c="#7ad0b0" rd={0.03} />{[-1, 1].map((x) => [-1, 1].map((z) => <Seg key={`${x}${z}`} a={[x * 0.72, -0.03, z * 0.42]} b={[x * 0.74, -0.72, z * 0.44]} r={0.03} c="#4a8f7a" />))}{Array.from({ length: pecas }, (_, i) => <Cx key={i} s={[0.13, 0.026, 0.065]} c="#fffaf0" p={[-0.48 + (i % 7) * 0.145, 0.05, -0.16 + Math.floor(i / 7) * 0.24]} r={[0, i % 7 === 6 ? PI / 2 : 0, 0]} rd={0.008} />)}{[-1, 1].map((k) => [0, 1, 2].map((i) => <Cx key={`${k}${i}`} s={[0.02, 0.12, 0.07]} c="#fffaf0" p={[k * 0.68, 0.095, -0.1 + i * 0.1]} rd={0.008} />))}</group>);
export const Banqueta4: React.FC<{ p: V3; h?: number }> = ({ p, h = 0.46 }) => (<group position={p}><TM geo={GEO.cyl} c="#ff8a5c" p={[0, h - 0.04, 0]} s={[0.5, 0.08, 0.5]} /><TM geo={GEO.cyl} c="#a8522f" p={[0, h / 2 - 0.04, 0]} s={[0.12, h - 0.08, 0.12]} /><TM geo={GEO.cyl} c="#a8522f" p={[0, 0.03, 0]} s={[0.36, 0.05, 0.36]} /></group>);

// ---------------- a sombra ----------------
/** sombra chapada de um boneco numa parede em x = `x`. Desenha as juntas dele, com bigode e tufos se `gil` */
export const Silhueta: React.FC<{ d: Def; s: { p: Pose; w: World }; x: number; cor?: string; gil?: boolean }> = ({ d, s, x, cor = "#9a78b4", gil }) => { const j = solve(d, s.p, s.w), k = s.w.k ?? d.k, m = emis(cor), Q = (v: THREE.Vector3): V3 => { const q = v.clone().applyMatrix4(j.root); return [x, q.y, q.z]; }, h = Q(j.head), n = Q(j.neck), pl = Q(j.pel), S = (key: string, a: V3, b: V3, r: number, r2 = r) => <Seg key={key} a={a} b={b} r={r * k} r2={r2 * k} c={cor} mat={m} noOl sh={false} />, R = 0.5 * d.headK * k; return <group>{S("t", n, pl, d.girth * 0.3, d.girth * 0.34)}{[0, 1].map((i) => { const a = Q(j.ank[i]); return <React.Fragment key={i}>{S("b", Q(j.sho[i]), Q(j.elb[i]), d.aR * 1.2)}{S("a", Q(j.elb[i]), Q(j.wri[i]), d.aR * 1.1, d.aR * 1.4)}{S("c", Q(j.hipJ[i]), Q(j.kne[i]), d.lR * 1.2)}{S("p", Q(j.kne[i]), a, d.lR * 1.1)}{S("s", a, [x, a[1] - 0.02, a[2] - 0.16 * k], d.lR * 1.3)}</React.Fragment>; })}
  <mesh geometry={GEO.sph} material={m} position={h} scale={[0.02, R * 2, R * 2]} />{gil ? <>{[[0.5, 0.42, 0.75], [0.3, 0.62, 0.2], [0.05, 0.62, -0.35]].map(([dz, dy, a], i) => <mesh key={i} geometry={GEO.mecha} material={m} position={[x, h[1] + R * 1.6 * dy, h[2] + R * 1.7 * dz]} rotation={[a, 0, 0]} scale={[0.02, R * 1.15, R * 0.5]} />)}{[0, 1].map((i) => <mesh key={`m${i}`} geometry={GEO.mecha} material={m} position={[x, h[1] - R * (0.42 + 0.16 * i), h[2] - R * (0.98 - 0.12 * i)]} rotation={[-1.25 - 0.5 * i, 0, 0]} scale={[0.02, R * 0.85, R * 0.3]} />)}</> : null}</group>; };

// ---------------- o espelho do banheiro ----------------
/** parede de azulejo com um espelho-janela em z = 0. O que aparece «no espelho» é posto atrás, em z < 0 */
export const Espelho: React.FC<{ y?: number; w?: number; h?: number }> = ({ y = 1.5, w = 1.5, h = 1.25 }) => { const c = "#8fd6d0", L = 4, X = w / 2, Y = h / 2; return (<><Cx s={[L, 2, 0.08]} c={c} p={[0, y + Y + 1, -0.04]} rd={0.004} noOl /><Cx s={[L, 2, 0.08]} c={c} p={[0, y - Y - 1, -0.04]} rd={0.004} noOl />{[-1, 1].map((s) => <Cx key={s} s={[2, h, 0.08]} c={c} p={[s * (X + 1), y, -0.04]} rd={0.004} noOl />)}
  {Array.from({ length: 9 }, (_, i) => <mesh key={`h${i}`} position={[0, 0.35 + i * 0.32, 0.004]}>{Math.abs(0.35 + i * 0.32 - y) < Y ? null : <planeGeometry args={[L, 0.014]} />}<meshBasicMaterial color="#c9f0ec" /></mesh>)}
  {[-1, 1].map((s) => <React.Fragment key={s}><Cx s={[0.09, h + 0.18, 0.1]} c="#ffc42e" p={[s * (X + 0.02), y, 0.02]} rd={0.03} /><Cx s={[w + 0.18, 0.09, 0.1]} c="#ffc42e" p={[0, y + s * (Y + 0.02), 0.02]} rd={0.03} /></React.Fragment>)}
  <mesh position={[0, y, -3]}><planeGeometry args={[12, 8]} /><meshBasicMaterial color="#bfe9f2" /></mesh>{[-1.4, 0.1, 1.5].map((x, i) => <mesh key={i} position={[x, y, -2.9]} rotation={[0, 0, -0.45]}><planeGeometry args={[0.5, 9]} /><meshBasicMaterial color="#d3f3f8" /></mesh>)}
  <mesh position={[0, y, 0.0]} renderOrder={6}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#e6fbff" transparent opacity={0.13} depthWrite={false} /></mesh>{[[-0.42, 0.16], [-0.2, 0.06]].map(([x, l], i) => <mesh key={`r${i}`} position={[x, y + 0.12, 0.005]} rotation={[0, 0, -0.5]} renderOrder={7}><planeGeometry args={[l, h * 0.72]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.28} depthWrite={false} /></mesh>)}
  <Cx s={[1.5, 0.07, 0.3]} c="#fffaf0" p={[0, y - Y - 0.13, 0.14]} rd={0.03} /><group position={[0.56, y - Y - 0.09, 0.16]}><TM geo={GEO.cyl} c="#ff8fb4" p={[0, 0.07, 0]} s={[0.1, 0.14, 0.1]} />{[-1, 0, 1].map((i) => <group key={i} position={[0.02 * i, 0.14, 0]} rotation={[0, 0, -0.22 * i]}><Seg a={[0, 0, 0]} b={[0, 0.17, 0]} r={0.01} c={["#4fb4ff", "#ffc42e", "#7ad66b"][i + 1]} /><Cx s={[0.035, 0.06, 0.03]} c="#ffffff" p={[0.008, 0.18, 0]} rd={0.006} /></group>)}</group></>); };
/** cadeira de escola sozinha (para grudar em alguém): origem no meio do assento, frente em +z */
export const CadeiraE: React.FC<{ p: V3; r?: V3 }> = ({ p, r = [0, 0, 0] }) => (<group position={p} rotation={r}><Cx s={[0.42, 0.045, 0.4]} c="#f3bd72" rd={0.02} /><Cx s={[0.42, 0.2, 0.04]} c="#f3bd72" p={[0, 0.31, -0.215]} r={[-0.1, 0, 0]} rd={0.02} />{[-1, 1].map((s) => <group key={s}><Seg a={[s * 0.17, 0.39, -0.23]} b={[s * 0.18, -0.29, -0.19]} r={0.017} c="#e8574c" /><Seg a={[s * 0.17, -0.01, 0.16]} b={[s * 0.19, -0.29, 0.19]} r={0.017} c="#e8574c" /></group>)}</group>);
/** alfinete de cabeça colorida */
export const Alfinete: React.FC<{ a: V3; b: V3; c?: string; s?: number }> = ({ a, b, c = "#ff5f5f", s = 1 }) => <Traco.Provider value={0.004}><Seg a={a} b={b} r={0.005 * s} c="#cfd6ea" ol={0.5} /><TM geo={GEO.sphL} c={c} p={b} s={0.034 * s} ol={0.7} /></Traco.Provider>;
export const P1 = (...ps: PoseP[]): Pose => seq(1, [[0, P(...ps)]]);
void F; void add3; void cl;
