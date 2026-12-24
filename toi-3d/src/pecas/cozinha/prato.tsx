// O PRATO DO JANTAR (arte 2): o prato de ágata da casa, arroz soltinho, feijão, couve, farofa e a carne em pedaços que o avô divide. Mesmas props e medidas do `Prato7`.
//   <PratoJantar p={LUGAR.eu.prato} carne={7} vapor={1} t={c.t} />      `carne` = pedaços · `inteira` = bife que ainda não foi cortado · `remendo` = o lascado, com o curativo · `arroz` 1 → 0 = quanto resta
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { PI, V3, cl, rnd } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { Caixa, P, geo, superficie } from "../formas";
import { PratoNovo } from "../comida/louca";
import { PratoFeito } from "../comida/feita";
import { GarfoNovo } from "../comida/talher";
import { VaporPanela } from "./fogao";

const E = 1.66, TAU = PI * 2; type C2 = CanvasRenderingContext2D;
const onda = (x: number, y: number, z: number, s: number) => Math.sin(x * 95 + s * 3) * Math.sin(y * 120 + s * 5) * 0.5 + Math.sin(z * 140 + x * 60 + s) * 0.5;
/** face do pedaço: fibra da carne, borda tostada, molho que escorreu */
const carneT = (k: number) => desenho(`pj-carne${k}`, 1, 1, 256, (g0) => { const g = g0 as unknown as C2; g.fillStyle = ["#a85a3a", "#95492d", "#b56a48"][k]; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 90; i++) { const y = rnd(i + k * 50) - 0.5, x = rnd(i * 3 + k) - 0.5, L = 0.12 + 0.3 * rnd(i * 7); g.strokeStyle = i % 3 ? `rgba(74,28,18,${0.12 + 0.25 * rnd(i)})` : `rgba(236,170,130,${0.1 + 0.3 * rnd(i * 2)})`; g.lineWidth = 0.008 + 0.018 * rnd(i * 5); g.beginPath(); g.moveTo(x - L, y); g.quadraticCurveTo(x, y + 0.05 * (rnd(i * 9) - 0.5), x + L, y + 0.03); g.stroke(); }
  for (let i = 0; i < 46; i++) { const a = rnd(i * 11 + k) * TAU, d = 0.4 + 0.14 * rnd(i * 13), r = 0.05 + 0.09 * rnd(i * 17), x = cl(d * Math.cos(a) * 1.3 + 0.5) - 0.5, y = cl(d * Math.sin(a) * 1.3 + 0.5) - 0.5, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(46,16,10,0.75)"); q.addColorStop(1, "rgba(46,16,10,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } });
const pedacoG = (k: number) => geo(`pj-pedaco${k}`, () => { const g = new RoundedBoxGeometry(0.031 + 0.005 * rnd(k), 0.024 + 0.005 * rnd(k + 3), 0.029 + 0.006 * rnd(k + 7), 6, 0.0055), a = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < a.count; i++) { const h = 0.0016 * onda(a.getX(i), a.getY(i), a.getZ(i), k); a.setXYZ(i, a.getX(i) + n.getX(i) * h, a.getY(i) + n.getY(i) * h, a.getZ(i) + n.getZ(i) * h); } g.computeVertexNormals(); return g; });
const CARNE = { r: [0.24, 0.5] as [number, number], vz: [0.6, 0.16] as [number, number], cf: 0.25, nf: 0.6, m: 0.05, varia: 0.12, gasto: 0 };
/** um pedaço de carne na chapa (≈ 3 cm), base em y = 0 */
export const PedacoCarne: React.FC<{ p?: V3; r?: V3; s?: number; i?: number }> = ({ p, r, s = 1, i = 0 }) => <group position={p} rotation={r} scale={s}><P geo={pedacoG(i % 5)} p={[0, 0.0125, 0]} m="comida" c="#ffffff" o={{ ...CARNE, map: carneT(i % 3), sem: i * 0.13 }} /></group>;
/** o bife inteiro: capa de gordura, marca de grelha, borda torta. ≈ 17 × 12 cm, base em y = 0 */
const bifeT = () => desenho("pj-bife", 1, 1, 700, (g0) => { const g = g0 as unknown as C2; g.fillStyle = "#93492c"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 260; i++) { const x = rnd(i) - 0.5, y = rnd(i * 3) - 0.5; g.strokeStyle = i % 3 ? "rgba(66,24,14,0.25)" : "rgba(224,150,108,0.28)"; g.lineWidth = 0.004 + 0.008 * rnd(i * 5); g.beginPath(); g.moveTo(x - 0.07, y - 0.02); g.quadraticCurveTo(x, y + 0.02, x + 0.07, y + 0.01); g.stroke(); } g.lineCap = "round"; for (let i = -3; i < 4; i++) { g.strokeStyle = "rgba(38,14,10,0.8)"; g.lineWidth = 0.028 + 0.008 * rnd(i + 9); g.beginPath(); g.moveTo(i * 0.13 - 0.2, -0.42); g.lineTo(i * 0.13 + 0.2, 0.42); g.stroke(); } g.strokeStyle = "rgba(246,214,164,0.9)"; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.475, PI * 0.95, PI * 1.75); g.stroke(); });
const bifeG = () => { const g = superficie("pj-bife", (u, v) => { const a = u * TAU, R = (0.084 + 0.007 * Math.sin(a * 2 + 1) + 0.004 * Math.sin(a * 5)) * Math.min(1, v * 1.12), h = v < 0.89 ? 0.026 * (1 - 0.35 * (v / 0.89) ** 6) + 0.0016 * Math.sin(R * 160 * Math.cos(a) + 2) : 0.0169 * Math.cos(((v - 0.89) / 0.11) * (PI / 2)); return [R * Math.cos(a), h, R * 0.7 * Math.sin(a)]; }, 72, 28), U = g.attributes.uv, Q = g.attributes.position; if (!g.userData.uv) { g.userData.uv = 1; for (let i = 0; i < Q.count; i++) U.setXY(i, Q.getX(i) / 0.19 + 0.5, Q.getZ(i) / 0.134 + 0.5); U.needsUpdate = true; } return g; };
export const Bife: React.FC<{ p?: V3; ry?: number; s?: V3 | number }> = ({ p, ry = 0, s = 1 }) => <group position={p} rotation={[0, ry, 0]} scale={s}><P geo={bifeG()} m="comida" c="#ffffff" o={{ ...CARNE, map: bifeT(), lado: THREE.DoubleSide }} /></group>;
/** o curativo na beirada lascada: o avô também conserta prato */
const Curativo: React.FC<{ p: V3; r: V3 }> = ({ p, r }) => <group position={p} rotation={r}><Caixa s={[0.078, 0.0022, 0.028]} rd={0.0011} m="plastico" c="#f0b088" o={{ gasto: 0.5, mancha: 0.9 }} /><Caixa s={[0.026, 0.0034, 0.024]} rd={0.0014} p={[0, 0.0008, 0]} m="algodao" c="#ffe6d2" /></group>;
export const PratoJantar: React.FC<{ p: V3; ry?: number; carne?: number; inteira?: number; arroz?: number; vapor?: number; t?: number; remendo?: boolean; borda?: string; vazio?: boolean; s?: number }> = ({ p, ry = 0, carne = 8, inteira = 0, arroz = 1, vapor = 0, t = 0, remendo, borda = "#4d78d8", vazio, s = 1 }) => { const sem = Math.round((p[0] + 2) * 7 + (p[2] + 2) * 13) % 9;
  return (<><group position={p} rotation={[0, ry, 0]} scale={s}><PratoNovo s={E} c={borda} sem={sem} {...(remendo ? { lascas: [[-0.38, 0.2], [2.2, 0.06]] as [number, number][] } : {})} />
    {vazio ? null : <group scale={E * 0.96} rotation={[0, 0.9, 0]}><PratoFeito prato={false} ovo={false} cheio={arroz >= 1 ? 1 : Math.max(0.1, arroz)} sem={1 + (sem % 3)} /></group>}
    {vazio ? null : <>{inteira > 0.05 ? <Bife p={[0.066 - 0.05 * (1 - inteira), 0.03, 0.05]} ry={0.25} s={[inteira, 1, 0.95]} /> : null}{Array.from({ length: carne }, (_, i) => <PedacoCarne key={i} i={i + sem} p={[0.032 + 0.036 * (i % 3) + 0.006 * rnd(i), 0.031 - 0.004 * Math.floor(i / 3), 0.018 + 0.034 * Math.floor(i / 3)]} r={[0.12 * (rnd(i + 4) - 0.5), 1.4 * (rnd(i * 3) - 0.5), 0.2 * (rnd(i + 8) - 0.5)]} />)}</>}
    {remendo ? <Curativo p={[0.148, 0.0335, -0.059]} r={[0, 1.15, 0.1]} /> : null}</group>{vapor > 0 ? <VaporPanela p={[p[0] - 0.02, p[1] + 0.06, p[2] - 0.02]} t={t + p[0] * 3} s={0.5 * vapor} n={7} op={0.2} /> : null}</>); };
/** o garfo em pé na mão (dentes para +y), como o `Garfo` do TP7; `carne` = com um pedaço espetado */
const Q_PE = new THREE.Quaternion(0.5, 0.5, 0.5, 0.5);
export const GarfoJantar: React.FC<{ carne?: boolean }> = ({ carne }) => <group><group quaternion={Q_PE}><GarfoNovo /></group>{carne ? <PedacoCarne p={[0, 0.088, 0]} r={[0, 0, 0.1]} s={1.05} /> : null}</group>;
