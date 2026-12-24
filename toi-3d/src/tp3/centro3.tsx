// A rua do bebê: Rua do Lago (corre em z, x −118), prédio amarelo a oeste (laje 16,5; fachada x −122,9) e vermelho a leste (laje 19,6; fachada x −113). O bebê do terceiro andar, o varal que desce andar por andar e a ponte onde ele passa de colo em colo.
import React from "react";
import { Seg, TM, feito } from "./t3";
import { CaboN, VaralN, arte2 } from "./novo";
import { HEROI } from "../elenco/gente";
import { MAE_BEBE } from "../cidade/moradores";
import { At } from "../cidade/gente";
import { Def } from "../v4/atuar";
import { Gente } from "../v4/coisas-l2";
import { GEO, Traco } from "../v4/malha";
import { V3, mix, rnd } from "../v4/num";
import { PeNu } from "./pe";
import { Ponte, pontes } from "./suspensa";
export { MAE_BEBE };

/** oito meses, cabeça enorme, um cacho só, macacão amarelo de pato; olha tudo e NUNCA pisca (até a última cena) */
export const BEBE3: Def = { ...HEROI, id: "tp3-bebe", pessoa: undefined, nos: false, segredos: false, remendo: false, k: 0.42, leg: 0.24, torso: 0.46, arm: 0.44, sh: 0.2, hip: 0.13, aR: 0.075, lR: 0.092, girth: 0.74, depth: 0.88, headK: 1.24, foot: 0.09, top: "#ffd84a", topD: "#f0a92c", legs: "#ffffff", hood: false, cord: undefined, kind: "sweater", paint: "liso", hair: "maluco", hairC: "#a35a2a", hairD: "#6d3616", hand: 0.86, face: { ...HEROI.face, rx: 0.088, ry: 0.128, th: 0.34, ey: 0.05, my: 0.262, bw: 0.026, bl: 0.09, plaster: false, blush: 0.6, brow: "#a35a2a" } };
/** `solaV` 0..1 = quanto a sola já está verde (0 antes da cena 7) */
export const Bebe3: React.FC<{ at: At; t: number; cam: V3; t0?: number; q?: number; seed?: number; solaV?: number; ol?: number }> = ({ at, t, cam, t0, q = 1400, seed = 5, solaV = 0, ol }) => { (globalThis as { BONS?: unknown[] }).BONS?.push({ d: BEBE3, at, t }); return <Gente d={BEBE3} at={at} t={t} t0={t0 ?? Math.max(0, t - 0.7)} cam={cam} q={q} seed={seed} vida={0} ol={ol} pes={[<PeNu key={0} d={BEBE3} i={0} enc={0.3} sola={solaV} />, <PeNu key={1} d={BEBE3} i={1} enc={0.3} />]}
  corpo={(j) => <group position={[j.pel.x, j.pel.y + 0.015, j.pel.z]} quaternion={j.qp}><TM geo={GEO.sph} c="#ffffff" s={[0.64, 0.34, 0.58]} p={[0, -0.01, 0]} />{[-1, 1].map((s) => <TM key={s} geo={GEO.sphL} c="#5fb8ff" p={[s * 0.18, 0.05, 0.24]} s={[0.14, 0.07, 0.05]} r={[0, s * 0.5, 0]} ol={0.7} />)}</group>} />; };

/** o varal do terceiro andar: sai da janela dele (y 12) e desce a rua, andar por andar, até um poste baixo no meio das flores (y 1,75) */
export const VARA: V3 = [-122.2, 12.0, -45.5], VARB: V3 = [-117.2, 1.75, -13.5];
export const noVaral = (u: number, t = 0): V3 => [mix(VARA[0], VARB[0], u), mix(VARA[1], VARB[1], u) - 1.1 * 4 * u * (1 - u) + 0.03 * Math.sin(t * 2 + u * 9) * 4 * u * (1 - u), mix(VARA[2], VARB[2], u)];
/** fração do varal em que ele passa pela altura do andar `n` (3, 2, 1, 0 = rente às flores) */
export const andar = (n: number): number => { const y = [2.0, 5.6, 8.7, 11.7][n]; let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; noVaral(m)[1] > y ? (a = m) : (b = m); } return a; };
/** o fio, o poste de baixo e a roupa pendurada (de `de` a `ate`; o cesto precisa do resto livre) */
const Varal3V: React.FC<{ t: number; de?: number; ate?: number; sacode?: number }> = ({ t, de = 0.04, ate = 0.2, sacode = 0 }) => { const C = ["#ff7fae", "#5fb8ff", "#ffd23f", "#ffffff", "#38c06a", "#ff8a1f", "#a98bff"], n = 9; if (arte2()) return <><CaboN no={(u) => noVaral(u, t)} varal /><Seg a={[VARB[0], 0, VARB[2]]} b={[VARB[0], VARB[1] + 0.2, VARB[2]]} r={0.07} c="#a96c3c" />{ate > de ? <VaralN no={(u) => noVaral(u, t)} {...{ de, ate, n, t, sacode }} cores={C} /> : null}</>; return <Traco.Provider value={0.012}>{Array.from({ length: 30 }, (_, i) => <Seg key={i} a={noVaral(i / 30, t)} b={noVaral((i + 1) / 30, t)} r={0.022} c="#f3efe2" ol={0.8} />)}<Seg a={[VARB[0], 0, VARB[2]]} b={[VARB[0], VARB[1] + 0.2, VARB[2]]} r={0.07} c="#a96c3c" />
  {Array.from({ length: n }, (_, i) => { const u = mix(de, ate, (i + 0.5) / n), p = noVaral(u, t), w = 0.22 * Math.sin(t * 2.4 + i * 1.7) + sacode * 0.6 * Math.sin(t * 23 + i), l = 0.5 + 0.35 * rnd(i * 3); return <group key={i} position={p} rotation={[0, Math.PI / 2 - 0.15, 0]}><group rotation={[w, 0, 0]}><TM geo={GEO.sphM} c={C[i % 7]} p={[0, -l / 2, 0]} s={[0.62, l, 0.05]} ol={0.7} />{[-0.2, 0.2].map((x) => <TM key={x} geo={GEO.sphL} c="#c67f3a" p={[x, 0.01, 0]} s={[0.05, 0.12, 0.05]} ol={0.6} />)}</group></group>; })}</Traco.Provider>; };
/** a ponte onde o bebê atravessa a rua todo dia: liga a laje amarela à vermelha, a 17 m do chão */
export const PONTE_BEBE = (): Ponte => pontes().reduce((m, q) => { const d = (p: Ponte) => Math.hypot((p.a[0] + p.b[0]) / 2 + 118, (p.a[2] + p.b[2]) / 2 + 31.5); return d(q) < d(m) ? q : m; });

// ---------------- de que cada coisa é feita (arte 2) ----------------
export const Varal3 = feito("algodao", Varal3V);
