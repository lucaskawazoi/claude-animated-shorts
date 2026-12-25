// Coisas da cena 7 do TP11: a bochecha inchada DELA (dentista), ele com oito anos, a mochila nas costas, a mão que entra no bolso, a grade com as onze meninas, a bola de sorvete solta e a flor que ele deixa no degrau.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Vivo } from "../v4/palco";
import type { Cam, Ctx } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { Def, PoseP, World } from "../v4/cena-util";
import { solve } from "../v4/atuar";
import { GEO, TM, inkM, toonM } from "../v4/malha";
import { Dir } from "../v4/luz";
import { Mochila } from "../v4/mundo";
import { MAO } from "../v4/mao-gigante";
import { PI, V3, add3, cl, mix, rnd, sm } from "../v4/num";
import { DUDA, HEROI, TURMA } from "../elenco/gente";
import { MAE } from "../elenco/adultos";
import { Mae, Preso, naRoupa, palma } from "../elenco/objetos-adultos";
import { Caixa, Cano, Copias, P, superficie } from "../pecas/formas";
import { LuzSorveteria } from "../pecas/lojas/sorveteria";
import { BIA, LUA, NINA, TITA } from "./coisas-05";
import type { S } from "./coisas-04";
import { dedoADedo, dedos } from "./coisas-02";
import { comFala } from "./util";

export const seco: PoseP = { sweat: 0, tears: 0, shk: 0 }, KM = MAE.k ?? 0.58;
export type At7 = (u: number) => { p: any; w: World };

// ---------------- ela, com a bochecha
/** inchada de dentista: um volume só, da maçã do rosto ao queixo, na pele e no traço do elenco (com `TM` saía em outra matéria e sem contorno, uma bola colada no rosto) */
const Inchaco: React.FC<{ k: number }> = ({ k }) => <group position={[-0.25 - 0.03 * (k - 1), -0.2, 0.08]} scale={[0.6 * k, 0.52 * k, 0.58 * k]}><mesh geometry={GEO.sph} material={toonM(MAE.skin, "skin")} /><mesh geometry={GEO.sph} material={inkM(0.007)} /></group>;
/** a mãe; `inch` = quanto a bochecha está inchada (1 = na saída do dentista; 0 = três anos antes); do lado direito dela */
/** ela com o punho livre: `h1: "nenhuma"` tira a mão do boneco e a <MaoFecha semManga> entra na ponta do braço dela */
export const SEM_MAO_M: Def = { ...MAE, id: "mae-sem-mao", pessoa: { ...MAE.pessoa!, Mao: (x: any) => { const M = MAE.pessoa!.Mao as any; return x.h === "nenhuma" ? null : <M {...x} />; } } } as any;
export const Ela7: React.FC<{ c: Ctx; cam: V3; at: At7; q?: number; d?: Def; inch?: number | ((t: number) => number); diz?: [number, number]; solta?: number }> = ({ c, cam, at, q = 1600, inch = 1, diz, solta = 0.45, d }) => { const f = diz ? comFala(at, diz[0], diz[1]) : at, k = typeof inch === "number" ? inch : inch(c.t); return <><Mae d={d} at={f as any} t={c.t} t0={0} cam={cam} q={q} seed={2} vida={0.6} a={() => ({ vida: 0.6, solta })} />
  {k > 0.05 ? <Preso d={MAE} at={f as any} t={c.t} seed={2} vida={0.6}>{(j: any) => <group position={j.head} quaternion={j.qh} scale={MAE.headK}><Inchaco k={k} /></group>}</Preso> : null}</>; };

// ---------------- ele: hoje e com oito anos
export const OITO: Def = { ...HEROI, id: "heroi-oito", k: 0.42, leg: HEROI.leg * 0.86, torso: HEROI.torso * 0.92, segredos: false } as Def;
export const Ele7: React.FC<{ c: Ctx; cam: V3; at: At7; q?: number; d?: Def; mochila?: boolean; cabeca?: React.ReactNode }> = ({ c, cam, at, q = 1600, d = HEROI, mochila, cabeca }) => <><Vivo d={d} at={at as any} t={c.t} t0={0} cam={cam} q={q} seed={1} cabeca={cabeca} />
  {mochila ? <Preso d={d} at={at as any} t={c.t} seed={1}>{(j: any) => <group position={j.neck} quaternion={j.qc}><group scale={1.32}><Mochila p={[0, -0.5, -0.33]} c="#33407a" ry={PI} /></group>{[-1, 1].map((s) => <Cano key={s} pts={[[s * 0.2, -0.06, -0.2], [s * 0.21, 0.02, 0.02], [s * 0.23, -0.12, 0.26], [s * 0.27, -0.42, 0.3], [s * 0.36, -0.62, 0.02]]} d={0.075} seg={26} m="algodao" c="#ffb52e" />)}</group>}</Preso> : null}</>;

/** graxa na ponta das unhas: filho de <MaoFecha>, com a mesma pose dela */
export const GraxaUnha: React.FC<{ u: number; lado: 1 | -1 }> = ({ u, lado }) => <>{dedos(dedoADedo(u, MAO.aberta), lado).map((d, i) => (i === 3 ? null : <P key={i} geo={GEO.sph} m="liso" c="#4a4058" p={add3(add3(d.ponta, d.dir, 0.02 + d.r * 0.62), d.n, d.r * 0.62)} s={[d.r * 1.1, d.r * 0.62, d.r * 0.7]} />))}</>;

// ---------------- a grade e as onze
const vira = (d: Def, id: string, top: string, topD: string, hairC: string, hairD: string, k = 1): Def => ({ ...d, id, top, topD, hairC, hairD, k: d.k * k });
const [, , , , CORA, , MEL, , YUKI] = TURMA;
/** da esquerda para a direita, embaixo e em cima do murinho; a Duda por último: é a única que olha para a MÃE */
const BAIXO: [Def, number][] = [[vira(YUKI, "g7a", "#ff8fb4", "#c85a82", "#3a2438", "#241524", 0.92), 0.5], [LUA, 0.38], [CORA, 0.3], [NINA, 0.2], [MEL, 0.1], [TITA, 0.02]];
const ALTO: [Def, number][] = [[vira(CORA, "g7b", "#7bd3c4", "#3f9c8c", "#c8642a", "#8a3e14"), 0], [YUKI, 0.06], [vira(BIA, "g7c", "#ffd23f", "#d99a14", "#5a3018", "#371a0c"), 0.1], [BIA, 0.15], [DUDA, 0.2]];
export const GZ = 19.75;
export const Grade: React.FC = () => <group position={[0, 0.05, GZ]}><Caixa s={[4.4, 0.2, 0.26]} p={[0, 0.1, 0]} rd={0.02} m="tijolo" c="#d9a27a" /><Caixa s={[4.46, 0.05, 0.32]} p={[0, 0.215, 0]} rd={0.015} m="pedra" c="#efe0cf" />
  <Copias geo={GEO.cyl} ms={Array.from({ length: 19 }, (_, i) => [[-2.07 + i * 0.23, 0.44, 0], [0, 0, 0], [0.026, 0.44, 0.026]] as [V3, V3, V3])} m="metalPintado" c="#8f6fe0" /><Copias geo={GEO.sph} ms={Array.from({ length: 19 }, (_, i) => [[-2.07 + i * 0.23, 0.72, 0], [0, 0, 0], 0.048] as [V3, V3, number])} m="metalPintado" c="#ffb52e" /><Caixa s={[4.36, 0.035, 0.04]} p={[0, 0.66, 0]} rd={0.012} m="metalPintado" c="#8f6fe0" />
  <Caixa s={[4.2, 0.36, 0.42]} p={[0, 0.18, -0.86]} rd={0.03} m="tijolo" c="#c98a62" /></group>;
/** `u` = segundos desde que elas reparam; antes disso conversam. A onda vai da esquerda para a direita */
export const Onze: React.FC<{ c: Ctx; cam: V3; u: number; q?: number; lod?: 0 | 1 }> = ({ c, cam, u, q = 700, lod = 0 }) => <>{[...BAIXO.map((x, i) => [x, i, 0] as const), ...ALTO.map((x, i) => [x, i, 1] as const)].map(([[d, h], i, alto]) => { const X = alto ? -1.2 + i * 0.6 : -1.5 + i * 0.6, at = 0.12 + 0.055 * (X + 1.5) * 4, n = i + alto * 6, para: PoseP = { ny: cl(-X * 0.16, -0.3, 0.3), gx: cl(-X * 0.2, -0.4, 0.4) }, duda = d === DUDA, caras = [F.espanto, F.esperanca, F.espanto, F.fofo, F.espanto, F.esperanca];
  return <Vivo key={n} d={d} lod={lod} q={q} seed={30 + n} t={c.t} t0={0} cam={cam} at={(T) => { const v = T - c.t + u, s = Math.sin(T * 1.6 + n * 2); return { p: seq(v, [[-9, [n % 2 ? F.sorriso : F.alegre, seco, { ny: (n % 2 ? -0.6 : 0.6) + 0.06 * s, gx: n % 2 ? -0.6 : 0.6, ag: alto ? 0 : h, cp: alto ? 0.06 : 0.1, m0: [0.1, -0.35, 0.6], m1: [0.1, -0.35, 0.6], h0: "punho", h1: "punho" }]], [at, [caras[n % 6], seco, para, { np: 0.06, nr: 0.08 * (n % 2 ? 1 : -1), mo: 0.12 }], 0.14], [at + 0.55 + 0.1 * (n % 3), [duda ? F.murcha : n % 3 ? F.sorriso : F.fofo, seco, { ...para, tears: 0, nr: 0.16 * (n % 2 ? 1 : -1), ...(duda ? { gx: 0.2, gy: 0, mc: 0.25, mo: 0, a0: 0.5, a1: 0.5 } : {}) }], 0.18]]), w: { pos: [X, alto ? 0.41 + h * 0.55 : 0.05, GZ - (alto ? 0.86 : 0.32)], ry: 0, ...(alto ? {} : { w0: [[X - 0.14, 0.74, GZ + 0.01], 1] as [V3, number], w1: [[X + 0.14, 0.74, GZ + 0.01], 1] as [V3, number] }) } }; }} />; })}</>;
/** a faixa de pedestre em frente ao largo */
export const Zebra: React.FC = () => <>{Array.from({ length: 9 }, (_, i) => <Caixa key={i} s={[2.9, 0.014, 0.5]} p={[0, 0.03, 26.85 + i * 0.95]} rd={0.004} m="concreto" c="#f6f0e6" o={{ gasto: 1, poeira: 0.6 }} />)}</>;
export const zebraZ = (i: number) => 26.85 + i * 0.95;

// ---------------- a lembrança: luz de mel, sem letra
export const MEL7 = { filtro: "sepia(0.17) saturate(1.1)", vin: 0.4, dom: <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(255,224,160,0) 52%, rgba(255,204,124,0.32) 100%)" }} /> };
/** `n` = quantas vezes a luz já pulou (0..3): cada pulo muda a altura do sol e a cor */
export const LuzMel: React.FC<{ n?: number }> = ({ n = 0 }) => <><LuzSorveteria k={[0.76, 0.88, 0.76, 0.84][n % 4]} /><Dir dir={[[-1, 0.35, 0.8], [-0.4, 0.8, 0.9], [0.5, 0.7, 1], [0.9, 0.45, 0.8]][n % 4] as V3} alvo={[0, 0.8, 0.8]} c={["#ffb45e", "#ffe0a8", "#fff0cf", "#ffc27a"][n % 4]} i={[0.45, 0.65, 0.4, 0.5][n % 4]} /></>;

// ---------------- o sorvete
const ROSA = { m: 0.05, cf: 0.4, nf: 0.5, varia: 0.16, vz: [0.5, 0.2] as [number, number], r: [0.34, 0.6] as [number, number] };
const bolaG = () => superficie("tp11-bola7", (u, v) => { const a = -2 * PI * u, b = v * PI, s = Math.sin(b), y = Math.cos(b), saia = Math.exp(-(((y + 0.55) / 0.2) ** 2)) * (0.14 + 0.07 * Math.sin(a * 7 + 1) + 0.05 * Math.sin(a * 13)), r = 1 + 0.025 * Math.sin(y * 19 + 2 * Math.cos(a)) + 0.03 * Math.sin(a * 3 + y * 4); return [(r * s + saia * s) * Math.cos(a), y * r - 0.4 * saia, (r * s + saia * s) * Math.sin(a)]; }, 72, 44);
/** a bola solta, com pedacinhos; raio 1 = 3,85 cm × `s` */
export const Bola7: React.FC<{ p: V3; r?: V3; s?: number; amassa?: number; c?: string; cc?: string }> = ({ p, r, s = 1, amassa = 0, c = "#ff979c", cc = "#d92845" }) => { const R = 0.0385 * s; return <group position={p} rotation={r} scale={[R * (1 + 0.5 * amassa), R * (1 - 0.6 * amassa), R * (1 + 0.5 * amassa)]}><P geo={bolaG()} m="comida" c={c} o={ROSA} /><Copias geo={GEO.sph} ms={Array.from({ length: 22 }, (_, i) => { const y = 0.95 - 1.2 * rnd(i * 3 + 1), a = 6.28 * rnd(i * 5 + 2), q = Math.sqrt(Math.max(0, 1 - y * y)), t = 0.1 + 0.1 * rnd(i * 7); return [[q * Math.cos(a), y, q * Math.sin(a)], [a, a, 0], [t, t * 0.6, t]] as [V3, V3, V3]; })} m="comida" c={cc} o={{ vz: [0.5, 0.2] }} sh={false} /></group>; };
/** a bola no chão: achata, vira poça e respinga; `u` 0 inteira … 1 poça (o cone ficou na mão dele) */
export const Plof: React.FC<{ p: V3; u: number; s?: number }> = ({ p, u, s = 1.3 }) => { const w = cl(u), R = 0.0385 * s, k = sm(0, 0.35, w); return <><P geo={GEO.sph} m="comida" c="#ff979c" p={[p[0] + 0.01, p[1], p[2] + 0.01]} s={[R * (2.6 + 3.2 * k), 0.009, R * (2.3 + 2.6 * k)]} o={{ r: [0.16, 0.32], vz: [0.9, 0.08] }} /><Bola7 p={[p[0], p[1] + R * (0.95 - 0.5 * w), p[2]]} r={[0.4, 0.5, 0.2]} s={s} amassa={0.15 + 0.6 * w} />
  <Copias geo={GEO.sph} ms={Array.from({ length: 16 }, (_, i) => { const a = i * 2.4 + rnd(i), d = R * (2.0 + 4.2 * rnd(i * 3 + 1)) * (0.3 + 0.7 * k), t = R * (0.16 + 0.42 * rnd(i * 5 + 2)); return [[p[0] + d * Math.cos(a), p[1], p[2] + d * Math.sin(a)], [0, a, 0], [t * 1.4, t * 0.5, t]] as [V3, V3, V3]; })} m="comida" c="#ff979c" o={{ r: [0.16, 0.32], vz: [0.9, 0.08] }} sh={false} /></>; };
/** uma margarida do vaso, deitada */
export const Flor7: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0, 0, 0], [0.01, 0.07, 0.004], [-0.004, 0.15, 0]]} d={0.012} m="plastico" c="#3f9c4a" />{Array.from({ length: 7 }, (_, i) => { const a = (i * 2 * PI) / 7; return <P key={i} geo={GEO.sph} m="papel" c="#fffdf6" p={[-0.004 + 0.04 * Math.cos(a), 0.17 + 0.04 * Math.sin(a), 0.004]} r={[0, 0, a]} s={[0.052, 0.032, 0.014]} />; })}<P geo={GEO.sph} m="papel" c="#ffc42e" p={[-0.004, 0.17, 0.012]} s={[0.04, 0.04, 0.024]} /></group>;
void mix; void sm; void solve; export type { S, Cam };
