// TP2 · cena 6, coisas: a oitava série, a criança do picolé, A ONDA das 312 bolas (com gente em cima), o carro do Gil que sai do chão, a vaga e o giz do pátio.
import React from "react";
import * as THREE from "three";
import { Def, F, Pose, PoseP, World, naCabeca, seq, solve } from "../v4/cena-util";
import { PI, V3, cl, kf, mix, rnd, sm, win } from "../v4/num";
import { noPeito } from "../v4/coisas-l1";
import { GEO, TM, Traco } from "../v4/malha";
import { Caixa, Cano, P, superficie } from "../pecas/formas";
import { CAIO, POSTURA } from "../pecas/roupa/rivais";
import { Fixo } from "../cidade/malhas";
import { carro } from "../cidade/miudeza";
import { Bola, Bolas, MONTE, TODAS, rola } from "./bolas";
import { FioVivo, curva, trecho } from "./coisas-c03";
import { OURO } from "./fios";
import { HEROI, TURMA } from "./gente";

export type St = { p: Pose; w: World };
/** cotovelo por fora: mão na frente do corpo sem sumir na roupa */
export const PL = { pl0: [-0.79, -0.51, 0.34] as V3, pl1: [0.79, -0.51, 0.34] as V3 };
export const peito = (d: Def, s: St, v: V3 = [0.02, -0.3, 0.27]): V3 => noPeito(solve(d, s.p, s.w), v).p;
/** ponta do topete dele, no mundo */
export const PT = (s: St, sx = 0): V3 => { const b = 0.25 + s.p.tu + sx; return naCabeca(HEROI, solve(HEROI, s.p, s.w), [0.02 + 0.07 * Math.cos(b) + b * 0.13, 0.485 + 0.36 * (1 - 0.12 * b * b) - 0.07 * Math.sin(b), 0]); };
/** o fio de alguém: sai do peito, sobe por cima das cabeças e desce na ponta do topete. `u` 0..1 = quanto já andou; `morre` 0..1 = apaga da ponta para o peito */
export const FioDe: React.FC<{ a: V3; b: V3; u: number; t: number; cam: V3; sobe?: number; lado?: V3; c?: string; w?: number; op?: number; frente?: V3 }> = ({ a, b, u, t, cam, sobe = 0.5, lado = [0, 0, 0], c = OURO, w = 0.0105, op = 1, frente = [0, 0, 0.12] }) => { if (u <= 0.01 || op <= 0.02) return null; const m: V3 = [mix(a[0], b[0], 0.5) + lado[0], Math.max(a[1], b[1]) + sobe + lado[1], mix(a[2], b[2], 0.5) + lado[2]], q = curva([a, [a[0] + frente[0], a[1] + frente[1] + 0.05, a[2] + frente[2]], [mix(a[0], m[0], 0.55), mix(a[1], m[1], 0.7), mix(a[2], m[2], 0.55)], m, [mix(b[0], m[0], 0.3), b[1] + sobe * 0.45, mix(b[2], m[2], 0.3)], b]); return <FioVivo P={trecho(q, 0, u, t, { n: 46, bal: 0.012 })} cam={cam} w={w} c={c} ponta={u > 0.99 ? 0.5 : 0.9} op={op} haloK={0.8} />; };

// ---------------- gente da cena ----------------
const VINHO = "#7a1f35", CREME = "#f3e2c8";
const mais = (i: number, n: number, o: Partial<Def>): Def => ({ ...TURMA[i], id: `${TURMA[i].id}-oit${n}`, k: 0.605, leg: TURMA[i].leg * 1.16, sh: TURMA[i].sh * 1.08, top: VINHO, topD: CREME, legs: ["#3c4a6e", "#4a4452", "#56617a"][n % 3], ...o });
/** os sete do Caio: a mesma altura entre si, casaco vinho, um cabelo de cada */
export const OITAVA: Def[] = [mais(1, 0, { hairC: "#d98a3a", hairD: "#a55f22" }), mais(6, 1, { hairC: "#2b2230", hairD: "#51405a" }), mais(3, 2, { hairC: "#e8c25a", hairD: "#b98a2c" }), mais(9, 3, { hairC: "#5a3420", hairD: "#87543a" }), mais(4, 4, { hairC: "#a8432c", hairD: "#742a1a" }), mais(7, 5, { hairC: "#33291f", hairD: "#5f4b38" }), mais(8, 6, { hairC: "#7a4f8a", hairD: "#553663", glasses: "redondo" })];
/** a criança do picolé: a menor da escola */
export const PICO: Def = { ...TURMA[6], id: "mel-pico", k: 0.43, top: "#ffb03a", topD: "#d9841c", hairC: "#6b3a22", hairD: "#96583a", legs: "#3f77c0" };
/** o picolé de uva mordido, já pingando */
export const Picole: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><Caixa s={[0.012, 0.09, 0.005]} p={[0, 0.02, 0]} m="madeiraCrua" c="#e8c48c" rd={0.002} traco /><Caixa s={[0.055, 0.1, 0.022]} p={[0, 0.112, 0]} m="cera" c="#a64fc4" rd={0.011} traco /><P geo={GEO.sphL} p={[0.02, 0.158, 0]} s={[0.034, 0.03, 0.026]} m="cera" c="#d9a6e8" /></group>);

// ---------------- A ONDA ----------------
/** segundo do filme em que o monte sai */
export const T0 = 309.7;
type Grao = { k: number; s: number; r: V3; murcha: boolean; a: V3; f: V3; ti: number; D: number; u: number; hop: number };
/** gente parada no caminho: a onda abre em volta [x, z, raio] */
const ILHA: [number, number, number][] = [[1.74, 2.74, 0.3]];
const GRAOS: Grao[] = (() => {
  const ini: [V3, number][] = []; for (let ix = 0; ix < 5; ix++) for (let iy = 0; iy < 9; iy++) for (let iz = 0; iz < 10; iz++) { const n = ix * 90 + iy * 10 + iz; ini.push([[0.06 - ix * 0.27 + 0.05 * (rnd(n) - 0.5), 0.14 + iy * 0.265, 0.36 + iz * 0.275 + 0.1 * ((iy + ix) % 2)], ix + 0.9 * rnd(n * 3.3) - 0.04 * iy]); }
  const A = ini.sort((p, q) => p[1] - q[1]).slice(0, TODAS).map((q) => q[0]);
  const livre = (x: number, z: number) => ILHA.every(([a, b, r]) => Math.hypot(x - a, z - b) > r) && !(z > 2.62 && x > 4.4), c0: V3[] = [], c1: [V3, number][] = [];
  for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) { const n = i * 9 + j, x = 1.6 + i * 0.263, z = 0.46 + j * 0.298 + 0.149 * (i % 2); if (z > 2.98) continue; const X = x + 0.03 * (rnd(n * 1.7) - 0.5), Z = z + 0.03 * (rnd(n * 2.9) - 0.5); if (livre(X, Z) && !(i > 22 && rnd(n * 6.1) < 0.35 * (i - 21))) c0.push([X, 0, Z]); const X1 = x + 0.13, Z1 = z + 0.15; if (Z1 < 2.9 && livre(X1, Z1)) c1.push([[X1, 0.225, Z1], Math.abs(X1 - 4.1) + 1.4 * rnd(n * 4.7)]); }
  const f = [...c0, ...c1.sort((p, q) => p[1] - q[1]).map((q) => q[0])].slice(0, TODAS).map((q, i) => [q, q[0] + 1.6 * rnd(i * 5.1)] as [V3, number]).sort((p, q) => q[1] - p[1]).map((q) => q[0]);
  return A.map((a, i) => { const m = MONTE(i), e = f[i], d = e[0] - a[0]; return { ...m, a, f: [e[0], m.s * (m.murcha ? 0.8 : 0.99) + e[1], e[2]], ti: 0.28 * (0.06 - a[0]) / 0.27 + 0.35 * rnd(i * 8.8) * (1 - a[1] / 2.4), D: 0.95 + 0.33 * d, u: cl(a[1] / 2.3), hop: rnd(i * 9.7) < 0.3 ? 0.16 + 0.22 * rnd(i) : 0.02 }; });
})();
/** a frente da onda (x) `u` segundos depois da saída */
export const FRENTE = (u: number) => 1.2 + 7.2 * (1 - (1 - cl(u / 3.5)) ** 2.4);
/** altura do monte de bolas em x, `u` segundos depois da saída */
export const CRISTA = (x: number, u: number, z = 1.6) => { const f = FRENTE(u), onda = mix(1.2, 0.3, sm(0.3, 3.0, u)) * sm(f + 0.25, f - 0.8, x) * (0.6 + 0.4 * Math.exp(-(((x - f + 1.0) / 1.2) ** 2))), porta = 1.95 * (1 - sm(0.05, 1.5, u)) * (1 - sm(0.9, 2.5, x)); return Math.max(0, Math.max(onda, porta) + 0.06 * Math.sin(x * 4.3 - u * 7 + z * 2.6) * (1 - sm(2.4, 3.4, u)) * sm(0, 0.3, onda + porta)); };
/** a bola `i` no segundo `t` do filme */
export const bolaEm = (i: number, t: number): Bola => { const g = GRAOS[i], u = t - T0, w = cl((u - g.ti) / g.D), e = 1 - (1 - w) ** 2.4, x = mix(g.a[0], g.f[0], e), zc = 1.6 + (g.a[2] - 1.6) * 0.42, z = mix(mix(g.a[2], zc, sm(-0.4, 1.0, x)), g.f[2], sm(1.35, 1.35 + Math.max(0.5, (g.f[0] - 1.35) * 0.6), x));
  const lev = CRISTA(x, u, z), y0 = Math.max(g.s, g.a[1] * (1 - 0.8 * sm(0.2, 1.7, u))), yw = g.s + g.u * Math.max(0, lev - g.s) + g.hop * Math.abs(Math.sin(w * 11 + i)) * (1 - w) * sm(1.2, 1.8, x), y = mix(mix(y0, yw, sm(0.35, 1.25, x)), g.f[1], sm(0.7, 1, w));
  const deitada = 0.17 * sm(3.5, 3.25, x) * sm(1.0, 1.35, x) * sm(0.95, 0.75, Math.abs(z - 1.6));
  return { k: g.k, s: g.s, murcha: g.murcha, p: [x, y + deitada, z], r: rola(g.r, (x - g.a[0]) * (g.murcha ? 0.45 : 1), g.s, 1, 0.12 * (g.f[2] - g.a[2])) }; };
/** as 312. Paradas no lugar antes de `T0` e depois de 314,6 */
export const Onda312: React.FC<{ t: number; tira?: (x: number, z: number) => boolean }> = ({ t, tira }) => <Bolas L={Array.from({ length: TODAS }, (_, i) => { const b = bolaEm(i, t); return tira?.(b.p[0], b.p[2]) ? { ...b, s: 0 } : b; })} />;

/** como cada um vai: xs, z, y0 (em cima do monte) · onde para (x, z) · atraso · jeito */
type Jeito6 = "barriga" | "sentado" | "costas" | "boia" | "ajoelha";
const VAI: { d: Def; s: V3; f: [number, number]; ti: number; j: Jeito6 }[] = [
  { d: CAIO, s: [0.92, 0, 1.6], f: [6.3, 1.15], ti: 0.04, j: "barriga" }, { d: OITAVA[0], s: [0.64, 0, 0.95], f: [5.3, 0.8], ti: 0.18, j: "sentado" }, { d: OITAVA[1], s: [0.64, 0, 2.25], f: [5.1, 2.3], ti: 0.22, j: "boia" }, { d: OITAVA[2], s: [0.32, 0.45, 1.28], f: [4.75, 1.5], ti: 0.28, j: "costas" }, { d: OITAVA[3], s: [0.32, 0.45, 1.92], f: [4.2, 2.4], ti: 0.26, j: "ajoelha" }, { d: OITAVA[4], s: [-0.02, 0.8, 0.96], f: [3.2, 0.85], ti: 0.4, j: "sentado" }, { d: OITAVA[5], s: [-0.02, 0.86, 2.24], f: [2.95, 2.12], ti: 0.46, j: "barriga" }, { d: OITAVA[6], s: [-0.05, 1.02, 1.6], f: [2.7, 1.5], ti: 0.55, j: "boia" }];
export const SETE = VAI.map((v) => v.d);
const CORPO: Record<Jeito6, PoseP> = {
  barriga: { m0: [0.35, 0.88, 0.25], m1: [0.35, 0.88, 0.25], h0: "aberta", h1: "aberta", np: -1.3, cp: -0.16, f0: [0.12, 0.1, -0.18], f1: [0.12, 0.05, 0.1], p0: 0.9, p1: 0.9 },
  sentado: { ag: 0.95, f0: [0.16, 0.42, 0.85], f1: [0.16, 0.5, 0.85], cp: -0.12, m0: [0.75, 0.5, 0.1], m1: [0.75, 0.6, 0.1], h0: "aberta", h1: "aberta" },
  costas: { m0: [0.8, 0.5, 0.15], m1: [0.8, 0.6, 0.2], h0: "aberta", h1: "aberta", f0: [0.16, 0.42, 0.5], f1: [0.12, 0.55, 0.62], np: 0.45 },
  boia: { ag: 0.9, f0: [0.2, 0.3, 0.7], f1: [0.2, 0.36, 0.7], m0: [-0.2, -0.25, 0.62], m1: [-0.2, -0.25, 0.62], h0: "aberta", h1: "aberta" },
  ajoelha: { ag: 1, f0: [0.1, 0.3, -0.42], f1: [0.1, 0.3, -0.42], p0: 1, p1: 1, m0: [0.95, 0.1, 0.15], m1: [0.95, 0.24, 0.15], h0: "aberta", h1: "aberta", cp: -0.06 } };
const CARA_V: PoseP[] = [{ ...F.dormindo, fe: 0, mo: 0.0, mc: 0.35, mw: 0.5, b0: 0.7, b1: 0.7, a0: 0.5, a1: 0.5 }, F.gargalha, F.esperanca, F.susto, F.alegre, F.espanto, F.gargalha, F.fofo];
/** a pessoa `i` (0 = Caio) no segundo `t`: ri encostada na porta, vira sem entender, vai na onda, para sentada nas bolas */
export const naOnda = (i: number, t: number): St => { const v = VAI[i], K = v.d.k, cH = (v.d.foot + v.d.leg) * K, u = t - T0 - v.ti, D = 1.15 + 0.38 * (v.f[0] - v.s[0]), w = cl(u / D), e = 1 - (1 - w) ** 2.3, x = mix(v.s[0], v.f[0], e), z = mix(mix(v.s[2], 1.6 + (v.s[2] - 1.6) * 0.6, sm(0.6, 1.2, x)), v.f[1], sm(1.5, v.f[0] - 0.4, x)), a = sm(0, 0.42, u), H = CRISTA(x, t - T0, z);
  const vira = 308.24 + 0.06 * ((i * 5) % 8), ry = mix(-PI / 2, PI / 2 + (z - 1.6) * -0.25, sm(vira, vira + 0.34, t)) + 0.35 * Math.sin(u * 2.1 + i) * a * (1 - w), base: PoseP = i ? {} : POSTURA.caio;
  // ri → o sorriso fica, a sobrancelha sobe → o sorriso cai → já está em cima da onda
  const p = seq(t, [[300, [F.gargalha, base, { np: -0.12 }]], [vira + 0.05, [F.sorriso, base, { b0: 0.15, b1: 0.15, np: 0, m0: [0.3, -0.85, 0.12], m1: [0.3, -0.85, 0.12], h0: "aberta", h1: "aberta" }], 0.2], [308.8 + 0.05 * i, [{ o0: 1.12, o1: 1.12, b0: 0.7, b1: 0.7, mc: 0.5, ny: 0.25 * Math.sin(i * 2) }], 0.12], [309.3 + 0.04 * i, [F.espanto, { mo: 0.05, mc: -0.1, mw: 0.4, ny: 0, np: 0.12, gy: -0.6 }], 0.14], [T0 + v.ti, [i === 0 ? F.susto : i % 2 ? F.espanto : F.susto, { sh: 0.6 }], 0.08], [T0 + v.ti + 0.3, [CARA_V[i], CORPO[v.j], { sh: 0, gy: 0 }], 0.26], ...(i === 0 ? [[314.0, [{ o1: 0.95, b1: 0.8, mc: 0.1 }], 0.12], [314.6, [{ gx: 0.8 }], 0.12]] as any[] : [[T0 + v.ti + D + 0.1, [[F.gargalha, F.tonto, F.alegre][i % 3], {}], 0.2]] as any[])]);
  const fx = a * ({ barriga: 1.32, sentado: -0.22, costas: -1.15, boia: -0.35, ajoelha: 0.12 }[v.j]), hip = v.j === "barriga" || v.j === "costas" ? cH : K * (v.d.foot + v.d.leg * 0.3), alto = ({ barriga: 0.15, sentado: 0.02, costas: 0.12, boia: -0.02, ajoelha: 0.1 }[v.j]);
  const ri = i ? 0.03 * Math.abs(Math.sin(t * 15 + i)) * (1 - sm(vira - 0.1, vira + 0.1, t)) : 0.02 * Math.abs(Math.sin(t * 13)) * (1 - sm(vira - 0.1, vira + 0.1, t));
  return { p: { ...p, fx, fz: 0.22 * Math.sin(u * 5.2 + i * 2) * a * (1 - w), bob: p.bob + ri, y: 0.05 * Math.abs(Math.sin(u * 6 + i)) * a * (1 - w) / K, nr: p.nr + 0.12 * Math.sin(u * 6 + i) * a * (1 - w) }, w: { pos: [x, mix(v.s[1] + 0.02, H + alto - hip, a), z], ry, ...PL } }; };

// ---------------- o pátio ----------------
/** a vaga do Gil: retângulo de cal, mancha de óleo do formato do mesmo carro, vinte anos no mesmo lugar. Origem no meio da vaga, carro ao comprido em x */
export const Vaga6: React.FC = () => (<group>{([[0, 1.05, 3.7, 0.08], [-1.85, 0, 0.08, 2.18], [1.85, 0, 0.08, 2.18]] as [number, number, number, number][]).map(([x, z, a, b], i) => <mesh key={i} position={[x, 0.012, z]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[a, b]} /><meshLambertMaterial color="#fdf6e6" transparent opacity={0.86} /></mesh>)}{([[0.3, 0.1, 0.36, 0.2], [0.62, 0.28, 0.14, 0.1], [-0.6, -0.2, 0.1, 0.07]] as [number, number, number, number][]).map(([x, z, a, b], i) => <mesh key={i} position={[x, 0.01, z]} rotation={[-PI / 2, 0, 0]} scale={[a, b, 1]}><circleGeometry args={[1, 32]} /><meshBasicMaterial color="#3a2f3c" transparent opacity={0.42} depthWrite={false} /></mesh>)}</group>);
/** o carro verde do Gil (o mesmo da cidade, semente 5): frente +x, 3,1 × 1,6 × 1,56 m, base das rodas em y 0. Janela dele = lado +z, x 0,35, y 1,15 */
export const Carro6: React.FC<{ p?: V3; r?: V3; cam: V3; children?: React.ReactNode }> = ({ p = [0, 0, 0], r = [0, 0, 0], cam, children }) => (<group position={p} rotation={r}><Fixo nome="c06-carro" f={(o) => o.em([0, 0, 0], 0, () => carro(o, "#8fb98f", 5))} cam={cam} perto={400} />{children}</group>);
/** linha de giz no chão, em x, tremida como quem riscou andando de costas */
export const Giz6: React.FC<{ L: number; w?: number }> = ({ L, w = 0.07 }) => <mesh geometry={superficie(`tp2-giz${L}`, (u, v) => { const x = (u - 0.5) * L; return [x, 0, (v - 0.5) * w * (0.8 + 0.4 * rnd(Math.round(u * 60))) + 0.03 * Math.sin(x * 1.7)]; }, 60, 1)} position={[0, 0.013, 0]} receiveShadow><meshLambertMaterial color="#fffdf4" transparent opacity={0.92} side={THREE.DoubleSide} /></mesh>;

/** mureta de tijolo pintado onde a Duda senta: topo em 0,42 */
export const Mureta6: React.FC = () => (<group position={[0, 0, -0.12]}><Caixa s={[3.4, 0.38, 0.3]} p={[0, 0.19, 0]} m="tijolo" c="#e39a6a" rd={0.01} /><Caixa s={[3.5, 0.06, 0.38]} p={[0, 0.4, 0]} m="concreto" c="#f3e2c4" rd={0.015} />{[-1.55, 1.55].map((x) => <Caixa key={x} s={[0.34, 0.6, 0.36]} p={[x, 0.3, 0]} m="tijolo" c="#d98a5c" rd={0.012} />)}</group>);
/** portão do pátio: dois pilares e uma folha de grade azul que abre `abre` rad para +z, dobradiça na direita */
export const Portao6: React.FC<{ abre?: number }> = ({ abre = 1.2 }) => (<group>{[-1, 1].map((k) => <group key={k}><Caixa s={[0.24, 1.35, 0.24]} p={[k * 0.98 + (k > 0 ? 0.28 : 0), 0.675, -0.1]} m="tijolo" c="#e39a6a" rd={0.01} /><Caixa s={[0.32, 0.07, 0.32]} p={[k * 0.98 + (k > 0 ? 0.28 : 0), 1.385, -0.1]} m="concreto" c="#f3e2c4" rd={0.015} /></group>)}<group position={[1.12, 0, -0.1]} rotation={[0, abre, 0]}>{[0.16, 1.16].map((y) => <Caixa key={y} s={[1.5, 0.05, 0.03]} p={[-0.77, y, 0]} m="metalPintado" c="#3f77c0" />)}{Array.from({ length: 11 }, (_, i) => <Caixa key={i} s={[0.026, 1.12, 0.026]} p={[-0.05 - i * 0.145, 0.66, 0]} m="metalPintado" c={i % 5 ? "#4f86d6" : "#ffb03a"} />)}</group></group>);

// ---------------- pecinhas ----------------
/** o molho do Caio na palma: argola e cinco chaves */
export const Molho: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><P geo={GEO.torF} s={[0.075, 0.075, 0.09]} m="ferro" c="#d5dbe4" traco />{[-0.9, -0.42, 0, 0.45, 0.95].map((a, i) => <group key={i} rotation={[0.12 * (i % 2 ? 1 : -1), 0, a]}><P geo={GEO.torF} p={[0, -0.056, 0]} s={[0.036, 0.036, 0.08]} m="latao" c={["#e0b040", "#c9ced6", "#d98a4a", "#e0b040", "#c9ced6"][i]} traco /><Caixa s={[0.009, 0.06 + 0.012 * (i % 3), 0.006]} p={[0, -0.103, 0]} m="latao" c={["#e0b040", "#c9ced6", "#d98a4a", "#e0b040", "#c9ced6"][i]} rd={0.002} traco /><Caixa s={[0.02, 0.012, 0.006]} p={[0.008, -0.122, 0]} m="latao" c={["#e0b040", "#c9ced6", "#d98a4a", "#e0b040", "#c9ced6"][i]} rd={0.002} /></group>)}</group>);
/** a dobradiça culpada, com o parafuso torto */
export const Dobradica: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><Caixa s={[0.06, 0.13, 0.008]} p={[-0.034, 0, 0]} m="ferro" c="#9aa2ad" traco /><P geo={GEO.cyl} s={[0.022, 0.15, 0.022]} m="ferro" c="#7f8a96" traco /><Cano pts={[[-0.04, 0.035, 0], [-0.04, 0.036, 0.03], [-0.046, 0.05, 0.05]]} d={0.012} m="ferro" c="#c9ced6" /></group>);
void TM; void Traco; void kf; void win;
