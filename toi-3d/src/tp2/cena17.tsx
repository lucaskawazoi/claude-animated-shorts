// TP2 · cena 17 (425,24 a 449,0 s): sábado à noite, a caixa de costura e a foto antiga. A foto é o mesmo instante do plano único da cena 21.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Ctx, Plano, Saida } from "../v4/palco";
import { F, M, P, PoseP, seq, solve } from "../v4/cena-util";
import { PI, V3, add3, cl, ease, kf3, mix, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { mundo } from "../v4/util-l2";
import { DOZE, Doze } from "./gente";
import { DuasXicaras, MESA, atrasMesa, naCoz } from "./casa";
import { fotoAntiga } from "./uau";

/** peça de dominó 1-1 */
export const Peca: React.FC<{ p: V3; r?: V3; s?: number; a?: number; b?: number }> = ({ p, r = [0, 0, 0], s = 1, a = 1, b = 1 }) => (<group position={p} rotation={r} scale={s}><Cx s={[0.052, 0.1, 0.016]} c="#fffaf0" rd={0.008} /><Cx s={[0.044, 0.004, 0.018]} c={INK} rd={0.001} noOl />{[[0.025, a], [-0.025, b]].map(([y, n], k) => ((n as number) === 1 ? [[0, 0]] : [[-0.01, 0.01], [0.01, -0.01]]).map(([x, z], i) => <mesh key={`${k}${i}`} geometry={GEO.cyl} material={toonM(INK)} position={[x, (y as number) + z, 0.0085]} rotation={[PI / 2, 0, 0]} scale={[0.013, 0.002, 0.013]} />))}</group>);
/** a caixa de costura da avó, vista de cima: carretéis, dedal, botões, tesoura; no fundo, a foto */
export const CaixaCostura: React.FC<{ p: V3; ry?: number; afasta?: number; tampa?: number; semFoto?: boolean }> = ({ p, ry = 0, afasta = 0, tampa = 1.9, semFoto }) => (<group position={p} rotation={[0, ry, 0]}><Traco.Provider value={0.005}><Cx s={[0.46, 0.02, 0.32]} c="#a9653a" p={[0, 0.01, 0]} rd={0.006} />{[[0, 0.16, 0.46, 0.02], [0, -0.16, 0.46, 0.02]].map(([x, z, w, d], i) => <Cx key={i} s={[w, 0.16, d]} c="#c9803f" p={[x, 0.08, z]} rd={0.008} />)}{[-0.23, 0.23].map((x) => <Cx key={x} s={[0.02, 0.16, 0.34]} c="#c9803f" p={[x, 0.08, 0]} rd={0.008} />)}<group position={[0, 0.165, -0.165]} rotation={[-tampa, 0, 0]}><Cx s={[0.5, 0.03, 0.34]} c="#e0944a" p={[0, 0.0, 0.17]} rd={0.012} /><Cx s={[0.42, 0.01, 0.26]} c="#ff8fb4" p={[0, -0.018, 0.17]} rd={0.004} noOl /></group>
  {semFoto ? null : <group position={[0.02, 0.024, 0]} rotation={[-PI / 2, 0, 0.12]}><mesh material={toonM("#f3e6c8")}><planeGeometry args={[0.26, 0.19]} /></mesh></group>}
  {["#e8483f", "#4fb4ff", "#ffc42e", "#1fb7a4", "#ff6fa3", "#8a55dd", "#ff8a3c"].map((c, i) => { const x = -0.16 + (i % 4) * 0.105, z = i < 4 ? -0.08 : 0.07, s = Math.sign(x + 0.001) * 0.07 * afasta; return <group key={c} position={[x + s, 0.055 + 0.01 * (i % 2), z + (i < 4 ? -0.02 : 0.05) * afasta]} rotation={[0, 0, i % 3 ? 0 : 1.4]}><TM geo={GEO.cyl} c={c} s={[0.066, 0.05, 0.066]} ol={0.4} />{[-1, 1].map((k) => <TM key={k} geo={GEO.cyl} c="#f0cf94" p={[0, k * 0.031, 0]} s={[0.08, 0.012, 0.08]} ol={0.35} />)}</group>; })}
  {Array.from({ length: 9 }, (_, i) => <TM key={i} geo={GEO.cyl} c={["#ff6fa3", "#4fc3ff", "#ffd23f", "#ffffff"][i % 4]} p={[-0.17 + 0.042 * i, 0.03, 0.12 - 0.02 * (i % 3)]} s={[0.034, 0.008, 0.034]} ol={0.3} />)}</Traco.Provider></group>);
const versoT = () => desenho("tp2-foto-verso", 2.6, 1.9, 300, (g) => { g.fillStyle = "#f0e0bd"; g.fillRect(-1.3, -0.95, 2.6, 1.9); g.fillStyle = "rgba(160,110,50,0.18)"; g.beginPath(); g.arc(0.9, 0.6, 0.3, 0, 7); g.fill(); g.strokeStyle = "#6b6478"; g.lineWidth = 0.075; g.lineCap = "round"; for (const x of [-0.24, 0.2]) { g.beginPath(); g.moveTo(x - 0.13, -0.18); g.lineTo(x + 0.03, -0.34); g.lineTo(x + 0.05, 0.36); g.stroke(); } });
const frenteT = () => desenho("tp2-foto-frente", 2.6, 1.9, 300, (g) => { g.fillStyle = "#fff7e4"; g.fillRect(-1.3, -0.95, 2.6, 1.9); g.fillStyle = "#b39a72"; g.fillRect(-1.2, -0.85, 2.4, 1.55); g.fillStyle = "#e9d6ae"; g.fillRect(-1.2, -0.85, 1.5, 0.95); for (let i = 0; i < 7; i++) { const x = -1.0 + (i % 4) * 0.36 + (i > 3 ? 0.16 : 0), y = i > 3 ? 0.18 : -0.04; g.fillStyle = "#4a3a2a"; g.beginPath(); g.arc(x, y - 0.03, 0.13, 0, 7); g.fill(); g.fillStyle = "#fff3da"; g.beginPath(); g.arc(x, y, 0.11, 0, 7); g.fill(); g.fillStyle = "#5d4a34"; g.fillRect(x - 0.13, y + 0.11, 0.26, 0.22); } g.fillStyle = "#5d4a34"; g.fillRect(0.42, 0.12, 0.26, 0.4); g.fillStyle = "#4a3a2a"; g.beginPath(); g.arc(0.55, -0.02, 0.17, 0, 7); g.fill(); g.fillStyle = "#fff3da"; g.beginPath(); g.arc(0.59, 0.01, 0.14, 0, 7); g.fill(); g.fillStyle = "#fffaf0"; g.fillRect(0.92, -0.7, 0.22, 0.9); });
/** a foto na mão: frente e verso */
export const Foto: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => (<group position={p} rotation={r} scale={s}><Traco.Provider value={0.004}><Cx s={[0.27, 0.197, 0.004]} c="#fff7e4" rd={0.002} /></Traco.Provider><mesh position={[0, 0, 0.0035]} material={toonM("#ffffff", "soft", frenteT())}><planeGeometry args={[0.26, 0.19]} /></mesh><mesh position={[0, 0, -0.0035]} rotation={[0, PI, 0]} material={toonM("#ffffff", "soft", versoT())}><planeGeometry args={[0.26, 0.19]} /></mesh></group>);

const mesaM: PoseP = { m0: [0.02, -0.28, 0.66], m1: [0.02, -0.28, 0.66], h0: "aberta", h1: "aberta" };
const PLe: V3 = [-0.79, -0.51, 0.34], PL: V3 = [0.79, -0.51, 0.34], DW = { ...atrasMesa(0, 0), pl0: PLe, pl1: PL };
const NOITE = { hora: "noite" as const };
const cozN = (c: Ctx, cam: Saida["cam"], nos: React.ReactNode, o: object = {}) => naCoz(c, cam, nos, { ...NOITE, r: 2, alvo: [0, 0.8, -0.3], faixa: 0.9, boke: 1.8, vin: 0.5, ...o });

const p1 = (c: Ctx): Saida => { const { tt } = c, cam = { p: [mix(0.4, 0.2, sm(0, 3.2, tt)), 1.05, 1.5] as V3, l: [0.06, 0.86, -0.4] as V3, fov: 34 };
  const at = (u: number) => ({ p: seq(u, [[0, [P(F.murcha), mesaM, { np: 0.18, m1: [-0.1, -0.02, 0.72], h1: "punho" }]], [1.2, [F.tedio, { np: 0.26, ny: 0.1 }], 0.3], [2.2, [F.murcha, { m1: [0.15, -0.12, 0.8], np: 0.32 }], 0.4]]), w: DW }), s = at(tt), m = mundo(solve(DOZE, s.p, s.w), 1, 0.02);
  return cozN(c, cam, <><Doze c={c} cam={cam.p} at={at} seed={1} q={1000} /><Peca p={add3(m, [0, 0.05, 0.03])} r={[0, 0, 0.12]} /><CaixaCostura p={[0.3, MESA, -0.02]} ry={-0.2} /><DuasXicaras /></>, { foco: [0.1, 0.85, -0.3] }); };
const p2 = (c: Ctx): Saida => { const { tt } = c, cam = { p: [0.3, MESA + 0.72 - 0.1 * sm(0, 2.2, tt), 0.24] as V3, l: [0.3, MESA + 0.03, -0.03] as V3, fov: 34 }, a = sm(0.4, 1.1, tt);
  return cozN(c, cam, <><CaixaCostura p={[0.3, MESA, -0.02]} afasta={a} tampa={2.3} />{[-1, 1].map((k) => <group key={k}><TM geo={GEO.esf} c="#ffffff" mk="skin" p={[0.3 + k * mix(0.03, 0.17, a), MESA + 0.1, 0.0]} s={[0.085, 0.07, 0.09]} ol={0.3} /><Seg a={[0.3 + k * mix(0.05, 0.19, a), MESA + 0.12, 0.04]} b={[0.3 + k * 0.3, MESA + 0.2, 0.3]} r={0.036} c="#17a38f" ol={0.4} /></group>)}</>, { alvo: [0.3, MESA, 0], r: 1, foco: undefined, faixa: 1, boke: 0.6 }); };
/** a foto na tela cheia: a câmera anda por dentro dela */
const A: V3 = [3.4, 5.73, 38.2];
const f3 = (c: Ctx) => fotoAntiga(c, { p: A, l: [-0.4 - 0.06 * c.tt, 5.6, 38.6], fov: 33 });
const f4 = (c: Ctx) => fotoAntiga(c, { p: [0.4, 5.6, 39.4], l: kf3(c.tt, [[0, [-3.2, 5.35, 38.9]], [1.7, [-3.4, 5.35, 42.2]]]), fov: 26 }, { faixa: 9 });
const f5 = (c: Ctx) => { const u = sm(1.3, 3.4, c.tt); return fotoAntiga(c, { p: [mix(2.3, 2.5, u), mix(4.85, 5.6, u), mix(38.7, 38.5, u)], l: [mix(0.0, 0.05, u), mix(4.55, 5.35, u), 37.3], fov: 33 }); };
const f6 = (c: Ctx) => fotoAntiga(c, { p: [1.6, 5.75, 38.35], l: [0.1, 5.42 - 0.02 * c.tt, 37.45], fov: 26 });
const f7 = (c: Ctx) => fotoAntiga(c, { p: [3.4, 5.73, 38.2], l: [-1.6, 5.45, 39.0], fov: mix(33, 27, sm(0, 2, c.tt)) });
const f8 = (c: Ctx) => fotoAntiga(c, { p: [2.7, 5.8, 38.6], l: [mix(-0.2, 0.25, sm(0.2, 1.4, c.tt)), 5.6, mix(37.8, 36.9, sm(0.2, 1.4, c.tt))], fov: 34 });
const f9 = (c: Ctx) => fotoAntiga(c, { p: [1.05, 5.78, 37.5], l: [0.14, 5.62, 37.38], fov: 30 - 2 * c.tt }, { vin: 0.7 });
const p10 = (c: Ctx): Saida => { const { tt } = c, g = PI * ease("io", cl((tt - 0.9) / 0.55)), cam = { p: [0.0, 0.95, 1.12 - 0.06 * tt] as V3, l: [0.02, 0.86, -0.4] as V3, fov: 34 };
  const at = (u: number) => ({ p: seq(u, [[0, [P(F.espanto), { m0: [-0.02, -0.04, 0.74], m1: [-0.02, -0.04, 0.74], h0: "punho", h1: "punho", np: 0.2 }]], [1.2, [F.desconfia, { np: 0.24 }], 0.2], [2.35, [F.espanto, { np: 0.1, o0: 1, o1: 1 }], 0.12], [3.0, [F.esperanca, { np: -0.02 }], 0.3]]), w: DW });
  return cozN(c, cam, <><Doze c={c} cam={cam.p} at={at} seed={1} q={1200} /><Foto p={[0.0, 0.67, -0.04]} r={[0.18, g, 0]} s={0.86} /><DuasXicaras /></>, { foco: [0, 0.9, -0.3], faixa: 0.8 }); };
export const C17: Plano[] = [{ id: "t17.1", t0: 425.24, f: p1 }, { id: "t17.2", t0: 428.45, f: p2 }, { id: "t17.3", t0: 430.65, f: f3 }, { id: "t17.4", t0: 432.28, f: f4 }, { id: "t17.5", t0: 433.85, f: f5 }, { id: "t17.6", t0: 438.38, f: f6 }, { id: "t17.7", t0: 440.5, f: f7 }, { id: "t17.8", t0: 442.45, f: f8 }, { id: "t17.9", t0: 444.2, f: f9 }, { id: "t17.10", t0: 445.4, f: p10 }];
void AbsoluteFill; void M;
