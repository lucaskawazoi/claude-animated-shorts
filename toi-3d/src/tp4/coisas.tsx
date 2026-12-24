// Os objetos do TP4. Cada um com a origem onde a mão (ou a cabeça) pega.
export { Chapeu } from "../pecas/festa/festa";
export { Lata, Biscoito, PeMeia, Almofada } from "../pecas/miudos/miudos";
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GEO, INK, Seg, TM, Traco, desenho } from "../v4/malha";
import { ell } from "../paint";
import { PI, V3, rnd } from "../v4/num";
import { lathe } from "./bichos";

const CX = new RoundedBoxGeometry(1, 1, 1, 3, 0.05), PLANO = new THREE.PlaneGeometry(1, 1);
const coneG = lathe([[0.001, 1], [0.03, 0.97], [0.5, 0.02], [0.52, 0], [0.47, 0]], 36);
const listra = (a: string, b: string) => desenho(`chapeu-${a}${b}`, 2, 1, 300, (g) => { g.fillStyle = a; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = b; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(-1.5 + i * 0.5, 0.5); g.lineTo(-1.28 + i * 0.5, 0.5); g.lineTo(-0.78 + i * 0.5, -0.5); g.lineTo(-1 + i * 0.5, -0.5); g.fill(); } g.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 26; i++) { g.beginPath(); ell(g, rnd(i) * 2 - 1, rnd(i * 3) - 0.5, 0.018, 0.018); g.fill(); } });
/** chapéu de papel de festa: origem no meio da boca, ponta para +y; s = altura. `cor` 0 = o dele (vermelho e amarelo), 1 = o seu (verde-água e laranja) */
/** copo de papel */
const copoG = lathe([[0.001, 0], [0.3, 0], [0.4, 1], [0.44, 1.03], [0.4, 1.05], [0.36, 1], [0.26, 0.1], [0.001, 0.1]], 28), copoT = desenho("copo-festa", 2, 1, 200, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#4dd6ff"; for (let i = 0; i < 10; i++) { g.beginPath(); ell(g, -0.9 + i * 0.2, 0.05 * (i % 2), 0.05, 0.05); g.fill(); } g.fillStyle = "#ff4d6a"; g.fillRect(-1, 0.3, 2, 0.12); });
export const Copo: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = 0.13 }) => <group position={p} rotation={r} scale={s}><TM geo={copoG} c="#ffffff" map={copoT} /></group>;
/** toldo de barraca preso nos chifres: pano listrado que bate. Origem no meio da borda da frente, comprimento para −z */
const TW = 14, TH = 8;
export const Toldo: React.FC<{ p?: V3; r?: V3; s?: V3; t: number; bate?: number; cor?: [string, string] }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = [1.5, 1, 1.1], t, bate = 1, cor = ["#2f7fd6", "#ffffff"] }) => { const g = React.useMemo(() => new THREE.PlaneGeometry(1, 1, TW, TH), []), tx = desenho(`toldo-${cor.join()}`, 1, 1, 300, (q) => { for (let i = 0; i < 8; i++) { q.fillStyle = cor[i % 2]; q.fillRect(-0.5 + i / 8, -0.5, 1 / 8 + 0.01, 1); } q.strokeStyle = INK; q.lineWidth = 0.022; q.strokeRect(-0.49, -0.49, 0.98, 0.98); }), P = g.attributes.position as THREE.BufferAttribute;
  for (let j = 0; j <= TH; j++) for (let i = 0; i <= TW; i++) { const x = i / TW - 0.5, v = j / TH; P.setXYZ(j * (TW + 1) + i, x, 0.05 * Math.cos(x * 5) - 0.12 * v + bate * v * (0.16 * Math.sin(t * 16 - v * 5 + x * 3) + 0.07 * Math.sin(t * 27 + x * 9)), -v); } P.needsUpdate = true; g.computeVertexNormals();
  return <group position={p} rotation={r} scale={s}><mesh geometry={g} castShadow><meshToonMaterial map={tx} side={THREE.DoubleSide} /></mesh>{Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[-0.4375 + i / 8, 0.05 * Math.cos((-0.4375 + i / 8) * 5) - 0.05, 0.004]} rotation={[0.35 + 0.35 * Math.sin(t * 19 + i) * bate, 0, 0]}><planeGeometry args={[0.122, 0.13]} /><meshToonMaterial color={cor[i % 2]} side={THREE.DoubleSide} /></mesh>)}</group>; };
/** a lata de atum do aluguel: um peixe no rótulo, nenhuma letra */
const lataT = desenho("lata", 2, 0.5, 300, (g) => { g.fillStyle = "#2f7fd6"; g.fillRect(-1, -0.25, 2, 0.5); g.fillStyle = "#ffc42e"; g.fillRect(-1, 0.12, 2, 0.06); for (const x of [-0.75, -0.25, 0.25, 0.75]) { g.fillStyle = "#ffffff"; g.beginPath(); ell(g, x, -0.03, 0.13, 0.07); g.fill(); g.beginPath(); g.moveTo(x + 0.11, -0.03); g.lineTo(x + 0.2, -0.1); g.lineTo(x + 0.2, 0.05); g.fill(); g.fillStyle = INK; g.beginPath(); ell(g, x - 0.07, -0.05, 0.014, 0.014); g.fill(); } });
void CX; void PLANO; void Traco;
/** biscoito redondo com gota de chocolate; `mordida` 0..1 */
const bisT = desenho("biscoito", 1, 1, 300, (g) => { g.fillStyle = "#e2a85c"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#c98640"; for (let i = 0; i < 40; i++) { g.beginPath(); ell(g, rnd(i) - 0.5, rnd(i * 3) - 0.5, 0.02, 0.014); g.fill(); } g.fillStyle = "#5a2f1a"; for (const [x, y] of [[-0.18, -0.16], [0.14, -0.2], [0.2, 0.12], [-0.08, 0.1], [-0.24, 0.14], [0.02, -0.02], [0.05, 0.26]]) { g.beginPath(); ell(g, x, y, 0.055, 0.05, x); g.fill(); } });
const bisG = (mord: boolean) => { const f = new THREE.Shape(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * PI * 2, r = 0.5 * (1 + 0.012 * Math.sin(a * 9)), k = mord && a > 0.5 && a < 1.65 ? 1 - 0.34 * Math.abs(Math.sin((a - 0.5) * 8.2)) ** 0.35 - 0.12 : 1; f[i ? "lineTo" : "moveTo"](r * k * Math.cos(a), r * k * Math.sin(a)); } const g = new THREE.ExtrudeGeometry(f, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + 0.5, p.getY(i) + 0.5); return g; };
const BIS = [bisG(false), bisG(true)];
/** meia que cobre um pé de criança, vista pela sola: `furo` = o dedão espia */
const meiaT = (a: string, b: string) => desenho(`meia-${a}`, 1, 1, 260, (g) => { g.fillStyle = a; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = b; for (let i = 0; i < 5; i++) g.fillRect(-0.5, -0.46 + i * 0.2, 1, 0.085); g.strokeStyle = "rgba(0,0,0,0.08)"; g.lineWidth = 0.006; for (let i = 0; i < 60; i++) { g.beginPath(); g.moveTo(-0.5 + i / 60, -0.5); g.lineTo(-0.5 + i / 60, 0.5); g.stroke(); } });
/** almofada fofa */
const almG = new RoundedBoxGeometry(1, 0.72, 0.34, 5, 0.16);
