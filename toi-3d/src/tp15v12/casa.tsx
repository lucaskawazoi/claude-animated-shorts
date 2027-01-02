// As coisas da casa na cena 2 do TP15 v12: os cinco ímãs (a medida do filme inteiro), a avó solta na mesa, a gota que não cai, a louça da janta.
import React from "react";
import * as THREE from "three";
import { AVO, HEROI, LIA, MAE } from "../elenco/gente";
import { AvoE } from "../elenco/objetos-adultos";
import { CabecaBicho, GATO } from "../pecas/bichos/bichos";
import { cabeca, planisferio } from "../pecas/bichos/cabeca";
import { Xicara } from "../pecas/comida/servir";
import { ONDE } from "../pecas/cozinha/planta";
import { Torno } from "../pecas/formas";
import { GEO, Traco } from "../v4/malha";
import { PI, mix, mix3, type V3 } from "../v4/num";
import { F, solve, type Def, type PoseP } from "../v4/atuar";
import { atDe, VO, XICARA, type Joga } from "../tp15/familia";
import { PratoFe } from "../tp15/coisas";
import { bocaDe } from "../tp15/coisas06";
import { Eu, P0, TAMPO, type Cam, type Ctx } from "../tp15/util";
import { CALMO, sinc } from "./coisas";

// ---------------- os ímãs ----------------
export type Quem5 = "avo" | "mae" | "lia" | "gato" | "ele";
export const ORDEM: Quem5[] = ["avo", "mae", "lia", "gato", "ele"];
/** a fileira na porta da geladeira, do mais forte para o mais fraco: x do mundo, altura de cada um, e a frente da porta */
export const IMX = ONDE.geladeira[0] + 0.05, IMY: Record<Quem5, number> = { avo: 1.1, mae: 0.924, lia: 0.748, gato: 0.572, ele: 0.396 }, IMZ = ONDE.geladeira[2] + 0.318;
export const imaEm = (q: Quem5): V3 => [IMX, IMY[q], IMZ];
const COR: Record<Quem5, string> = { avo: "#c33a4c", mae: "#4d4a94", lia: "#f583ad", gato: "#ffc83a", ele: "#1fa694" };
/** as caras: a avó de sempre, a mãe que ganha dormindo, a Lia de boca cheia, o gato que se acha, e ele, sincero */
const CARA5: Record<"avo" | "mae" | "lia" | "ele", [Def, PoseP]> = { avo: [AVO, { ...F.sorriso, o0: 0, o1: 0, fe: 1, mc: 0.8, mw: 0.5 }], mae: [MAE, { ...F.dormindo, mo: 0.12, nr: 0.16 }], lia: [LIA, { ...F.sorriso, puff: 1, mc: 0.5, mw: 0.3, b0: 0.3, b1: 0.3, gx: -0.2 }], ele: [HEROI, sinc({ ...CALMO, mc: 0.3 })] };
const tGato = () => planisferio(GATO.tex, GATO.cor, GATO.pinta);
/** um ímã de biscuit: a cabeça da pessoa, achatada, num botão esmaltado da cor dela. `p` = centro, na frente da porta; `r` = giro no plano */
export const Ima: React.FC<{ q: Quem5; c: Ctx; cam: Cam; p?: V3; r?: number; ry?: number; s?: number }> = ({ q, c, cam, p = imaEm(q), r = 0, ry = 0, s = 1 }) => {
  const de = (d: Def, pose: PoseP) => { const w0: any = { pos: [0, 0, 0], ry: 0, k: 0.112 / d.headK }, P = P0({ ...pose, shk: 0 }), h = solve(d, P, w0).head.clone().multiplyScalar(w0.k), v: V3 = [cam.p[0] - p[0], cam.p[1] - p[1], (cam.p[2] - p[2]) / 0.5]; return <Eu d={d} c={c} cam={{ ...cam, p: v }} q={900} seed={1} vida={0} soCabeca semMola at={() => ({ p: P, w: { ...w0, pos: [-h.x, -h.y, -h.z] } })} />; };
  return <group position={p} rotation={[0, ry, r]} scale={s}><Torno r={[PI / 2, 0, 0]} pts={[[0, 0], [0.07, 0], [0.074, 0.003], [0.074, 0.008], [0.068, 0.012], [0, 0.012]]} rd={0.002} m="esmalte" c={COR[q]} /><Torno r={[PI / 2, 0, 0]} p={[0, 0, 0.002]} pts={[[0.066, 0.008], [0.0735, 0.008], [0.0735, 0.0125], [0.066, 0.0125], [0.066, 0.008]]} rd={0.0015} m="louca" c="#fff6e4" />
    <group position={[0, -0.004, 0.014]} scale={[1, 1, 0.5]}>{q === "gato" ? <Traco.Provider value={0.0021}><group scale={0.103} position={[0, -0.006, 0.03]}><CabecaBicho e={GATO} C={cabeca(GATO.cab)} tex={tGato()} f={{ palp: 0.42, sorri: 0.8 }} ore={0} t={0} /></group></Traco.Provider> : de(...CARA5[q])}</group></group>; };
/** a fileira. `sem` = quem está na mão de alguém; o dele fica torto, sempre ficou */
export const Imas: React.FC<{ c: Ctx; cam: Cam; sem?: Quem5[]; torto?: number }> = ({ c, cam, sem = [], torto = 0.16 }) => <>{ORDEM.filter((q) => !sem.includes(q)).map((q) => <Ima key={q} q={q} c={c} cam={cam} r={q === "ele" ? torto : q === "gato" ? -0.05 : 0} />)}</>;

// ---------------- a avó ----------------
/** a avó no lugar dela, com a mão da força solta (`mao`) e a xícara em `xic`. `inc` = quanto a xícara vira para ela (rad) */
export const avoS = (mao: V3 | null, xic: V3, pose: PoseP = {}, cai = 0, j: Partial<Joga> = {}): any => { const s = atDe(-1, cai, { quem: "avo", pose: { ...VO, ...pose }, outra: xic, ...j })(0) as any; if (mao) s.w.w1 = [mao, 1]; return s; };
/** a mão da xícara em três lugares: no colo da mesa, a caminho, e na boca (calculada da cabeça dela) */
const LABIO = (() => { const b = bocaDe(AVO, avoS([0, 0.8, -0.3], [-0.7, 0.7, -0.1], { np: -0.1 }), -0.2, 0.47); return [b[0] + 0.03 - 0.07, b[1] - 0.06 + 0.05, b[2] + 0.06 - 0.03] as V3; })();
export const COLO: V3 = [-0.68, TAMPO + 0.19, -0.04];
export const gole = (k: number): V3 => { const q = mix3(COLO, LABIO, k); return [q[0] - 0.03 * Math.sin(PI * k), q[1], q[2] + 0.05 * Math.sin(PI * k)]; };
/** a xícara na mão dela: `m` = a mão */
export const xicP = (m: V3): V3 => [m[0] + 0.07, m[1] - 0.05, m[2] + 0.03];
export const AvoSolta: React.FC<{ c: Ctx; cam: Cam; s: any; q?: number }> = ({ c, cam, s, q = 1700 }) => <AvoE at={() => s} t={c.tt} t0={0} cam={cam.p} q={q} seed={3} />;
export const XicAvo: React.FC<{ c: Ctx; p: V3; inc?: number; s?: number; pires?: boolean }> = ({ c, p, inc = 0, s = 1.15, pires = false }) => <Xicara p={p} r={[0.35 * inc, PI, inc]} s={s} pires={pires} c={XICARA} t={c.t} fumaca />;

// ---------------- a gota ----------------
/** a gota de café que pula da xícara no golpe e volta para dentro dela. `k` 0..1 = do pulo à volta; alto = altura, m */
export const gotaEm = (de: V3, ate: V3, k: number, alto = 0.24): V3 => [mix(de[0], ate[0], k), mix(de[1], ate[1], k) + alto * 4 * k * (1 - k), mix(de[2], ate[2], k)];
export const Gota: React.FC<{ p: V3; s?: number; cai?: number }> = ({ p, s = 1, cai = 0 }) => <group position={p} scale={s} rotation={[cai > 0 ? 0 : PI, 0, 0]}><mesh geometry={GEO.sphM} scale={[0.026, 0.03, 0.026]}><meshStandardMaterial color="#5b3018" roughness={0.08} metalness={0} /></mesh><mesh position={[0, 0.018, 0]} scale={[0.008, 0.016 + 0.01 * Math.abs(cai), 0.008]}><coneGeometry args={[1, 2, 16]} /><meshStandardMaterial color="#5b3018" roughness={0.08} /></mesh><mesh geometry={GEO.sphL} position={[0.006, 0.004, 0.011]} scale={0.006}><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh></group>;
/** o anel na superfície do café quando a gota volta */
export const Anel: React.FC<{ p: V3; u: number }> = ({ p, u }) => u <= 0 || u > 0.6 ? null : <mesh position={p} rotation={[-PI / 2, 0, 0]} scale={0.01 + 0.055 * u}><torusGeometry args={[1, 0.08, 8, 32]} /><meshBasicMaterial color="#c98a5a" transparent opacity={0.9 * (1 - u / 0.6)} side={THREE.DoubleSide} /></mesh>;

// ---------------- a mesa da janta ----------------
/** três pratos de ferro já raspados; `pula` = metros que eles sobem no golpe */
export const Pratos: React.FC<{ pula?: number; gira?: number; semLia?: boolean }> = ({ pula = 0, gira = 0, semLia }) => <>{([[-0.72, 0.06, 0], [0.66, 0.1, 1], ...(semLia ? [] : [[0.34, 0.26, 2]])] as V3[]).map(([x, z, i]) => <PratoFe key={i} p={[x, TAMPO + 0.002 + pula * [1, 0.8, 1.15][i], z]} r={[gira * [0.5, -0.4, 0.6][i], 0, gira * [-0.3, 0.5, 0.35][i]]} s={0.8} />)}</>;
