// Coisas da cena 6 (o pátio da primeira vitória): a panela da cantina, o papel do lanche, a lição de casa, o suco da Duda na boca, a gente da fila e quem senta no chão.
import React from "react";
import * as THREE from "three";
import { DUDA, TEO, TURMA } from "../elenco/gente";
import { IRIS } from "../elenco/rivais";
import { BOMBEIROS, CARTEIRO, DORRY, GOLEIRO, MAE_BEBE, PADEIRO, PASSANTES, PIPOQUEIRO, VELHINHO } from "../cidade/moradores";
import { Caderno } from "../pecas/papel/caderno";
import { Caixa, Cano, P, geo, superficie } from "../pecas/formas";
import { naCabeca, solve, type Def, type PoseP } from "../v4/atuar";
import { GEO, Traco, desenho } from "../v4/malha";
import { PI, mix, rnd, sm, type V3 } from "../v4/num";
import { PanelaFe } from "./coisas";
import { Eu, P0, type Cam, type Ctx } from "./util";

/** a panela da cantina, do tamanho de uma banheira (Ø 1,5) */
export const Panelao: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <PanelaFe p={p} r={r} s={3.1 * s} c="#aeb6c6" traco={0.35} />;
/** o papel do lanche aberto no tampo, com meio pão */
export const PapelLanche: React.FC<{ p: V3; ry?: number; pula?: number }> = ({ p, ry = 0, pula = 0 }) => <group position={[p[0], p[1] + 0.05 * pula, p[2]]} rotation={[0, ry, 0.1 * pula]}><P geo={superficie("tp15-lanche", (u, v) => { const x = (u - 0.5) * 0.34, z = (v - 0.5) * 0.24, b = Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) * 2; return [x, 0.004 + 0.022 * b ** 4 * (0.5 + 0.5 * Math.sin(u * 13 + v * 9)) + 0.004 * Math.abs(Math.sin(u * 23 + v * 17)), z]; }, 40, 30, 0.002)} m="liso" o={{ map: desenho("tp15-papel-lanche", 0.34, 0.24, 1200, (g) => { g.fillStyle = "#fff6e2"; g.fillRect(-0.2, -0.2, 0.4, 0.4); g.fillStyle = "#ff8f6b"; for (let i = -4; i < 5; i++) for (let j = -3; j < 4; j++) { g.beginPath(); g.arc(i * 0.05 + (j % 2 ? 0.025 : 0), j * 0.045, 0.009, 0, 7); g.fill(); } }), lado: THREE.DoubleSide }} /></group>;
/** a lição de casa: caderno aberto e o lápis na mão dele. `mao` = a mão; o lápis risca */
export const Licao: React.FC<{ p: V3; mao: V3; t: number }> = ({ p, mao, t }) => <><Caderno aberto p={p} r={[0, 0.28, 0]} c="#ff8a5c" sem={2} /><group position={[mao[0] + 0.055, p[1] + 0.012, mao[2] + 0.075]} rotation={[-0.12, 0, 0.42 + 0.05 * Math.sin(t * 9)]}><Cano pts={[[0, 0.022, 0], [0, 0.21, 0]]} d={0.02} reto m="madeiraPintada" c="#ffb52e" /><P geo={geo("tp15-ponta", () => new THREE.ConeGeometry(0.0095, 0.026, 16).rotateX(PI))} p={[0, 0.012, 0]} m="liso" c="#3a3050" /><Cano pts={[[0, 0.21, 0], [0, 0.235, 0]]} d={0.021} reto m="liso" c="#ff7a9a" /></group></>;
/** o pano de prato esticado entre duas mãos */
export const PanoEsticado: React.FC<{ a: V3; b: V3; c?: string }> = ({ a, b, c = "#ff8f6b" }) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.clone().normalize()); return <group position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}><P geo={superficie("tp15-esticado", (u, v) => [u - 0.5, (v - 0.5) * (0.07 + 0.16 * Math.sin(PI * u)) - 0.05 * Math.sin(PI * u), 0.02 * Math.sin(u * 14 + v * 8)], 30, 14, 0.004)} s={[d.length(), 1, 1]} m="toalha" o={{ map: desenho("tp15-pano-listra", 1, 1, 200, (g) => { g.fillStyle = "#fff8ec"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = c; for (const x of [-0.4, -0.3, 0.3, 0.4]) g.fillRect(x - 0.03, -0.5, 0.05, 1); }), lado: THREE.DoubleSide }} /></group>; };
/** o canudo do suco dela: listrado e mastigado na ponta. Zero = a ponta que vai na boca */
const listra = () => desenho("tp15-canudo", 1, 1, 128, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.5, 1, 1); g.strokeStyle = "#38b45a"; g.lineWidth = 0.13; for (let i = -6; i < 8; i++) { g.beginPath(); g.moveTo(-0.6, i * 0.25); g.lineTo(0.6, i * 0.25 + 0.3); g.stroke(); } });
export const SucoDuda: React.FC<{ boca: V3; ry?: number; s?: number; murcho?: number }> = ({ boca, ry = 0, s = 1, murcho = 0 }) => <Traco.Provider value={0.006}><group position={boca} rotation={[0, ry, 0]} scale={s}><Cano pts={[[0, -0.015, 0.012], [0.002, -0.05, 0.05], [0.006, -0.09, 0.062], [0.01, -0.19, 0.068]]} d={0.017} m="liso" o={{ map: listra() }} />
  {/* a ponta: achatada, com três mordidas */}<Caixa s={[0.026, 0.034, 0.008]} p={[0, -0.006, 0.006]} r={[-0.75, 0, 0.12]} rd={0.003} torta={1} m="liso" c="#ffffff" />{[0, 1, 2].map((i) => <Caixa key={i} s={[0.02, 0.0035, 0.004]} p={[0.001 * i, -0.006 - 0.009 * i, 0.0125 + 0.007 * i]} r={[-0.75, 0, 0.5 * (i - 1)]} rd={0.001} m="liso" c="#38b45a" />)}
  <group position={[0.004, -0.3, 0.07]}><Caixa s={[0.1 * (1 - 0.2 * murcho), 0.14, 0.064 * (1 - 0.35 * murcho)]} rd={0.01} p={[0, 0.05, 0]} m="liso" c="#7ad66b" /><Caixa s={[0.102, 0.05, 0.066]} rd={0.006} p={[0, 0.035, 0]} m="liso" c="#ffffff" sh={false} /><P geo={GEO.sphL} p={[0, 0.036, 0.034]} s={[0.044, 0.044, 0.012]} m="liso" c="#ff8a1f" sh={false} /></group></group></Traco.Provider>;
/** a boca de alguém no mundo */
export const bocaDe = (d: Def, s: { p: any; w: any }, y = -0.2, z = 0.47): V3 => naCabeca(d, solve(d, s.p, s.w), [0, y, z]);

/** a velhinha do tricô */
export const VELHINHA: Def = { ...VELHINHO, id: "velhinha15", hair: "coque", hairC: "#f0f1fb", hairD: "#bcc2dc", top: "#b99be0", topD: "#8a5fd0", legs: "#5a4a7c", shoe: "#ff8fb4", paint: "bolinhas", glasses: "redondo", girth: 0.94, face: { ...VELHINHO.face, stache: undefined, blush: 0.6 } } as Def;
export const OUTROS = { IRIS, PADEIRO, GOLEIRO, BOMBEIROS };
/** a fila do dia seguinte, na ordem. A última é sempre a Duda */
export const FILA15: Def[] = [TURMA[3], IRIS, GOLEIRO, TURMA[9], VELHINHA, PADEIRO, BOMBEIROS[0], TURMA[0], PIPOQUEIRO, TURMA[7], PASSANTES[0], TURMA[4], CARTEIRO, TURMA[1], BOMBEIROS[2], DORRY, TURMA[8], PASSANTES[2], TURMA[5], MAE_BEBE, TURMA[6], PASSANTES[1], BOMBEIROS[1], PASSANTES[3], VELHINHO, PASSANTES[4], DUDA];
/** por onde a fila passa: sai da mesa, dá a volta no mastro (5,5; 5,1) e vai embora pelo portão do muro da rua */
export const CAMINHO: [number, number][] = [[1.55, 0.5], [2.9, 1.5], [4.5, 3.3], [6.6, 3.9], [7.0, 6.0], [5.2, 6.9], [2.8, 8.2], [0.4, 10.6], [-1.6, 13.6], [-2.2, 17], [-2.2, 21], [-2.2, 25]];
const COMP = CAMINHO.map((q, i) => (i ? Math.hypot(q[0] - CAMINHO[i - 1][0], q[1] - CAMINHO[i - 1][1]) : 0)).reduce<number[]>((L, q) => [...L, (L[L.length - 1] ?? 0) + q], []);
export const naFila = (m: number): { p: V3; ry: number } => { let i = 1; while (i < COMP.length - 1 && m > COMP[i]) i++; const a = CAMINHO[i - 1], b = CAMINHO[i], u = (m - COMP[i - 1]) / (COMP[i] - COMP[i - 1]); return { p: [mix(a[0], b[0], u), 0, mix(a[1], b[1], u)], ry: Math.atan2(a[0] - b[0], a[1] - b[1]) }; };
/** gente parada num lugar, com pose própria */
export const G: React.FC<{ d: Def; c: Ctx; cam: Cam; p: V3; ry: number; pose?: PoseP | PoseP[]; w?: any; k?: number; q?: number; lod?: 0 | 1 | 2 } & Record<string, any>> = ({ d, c, cam, p, ry, pose = {}, w = {}, k = 1, q = 700, lod = 1, ...r }) => <Eu d={d} c={c} cam={cam} q={q} lod={lod} seed={k} {...r} at={() => ({ p: P0(...(Array.isArray(pose) ? pose : [pose])), w: { pos: p, ry, ...w } as any })} />;
/** sentado no chão de perna aberta: pose e altura da raiz */
export const CHAO: PoseP = { f0: [0.26, 0.93, 0.8], f1: [0.26, 0.93, 0.78], k0: 0.5, k1: 0.5, t0: 0.5, t1: 0.5 };
export const raizChao = (d: Def) => 0.085 - d.k * (d.foot + d.leg * 0.985);
/** mochila largada no chão, que serve de travesseiro */
export const Almofada: React.FC<{ p: V3; ry?: number; c?: string }> = ({ p, ry = 0, c = "#4fa4f0" }) => <group position={p} rotation={[0, ry, 0]}><Caixa s={[0.4, 0.3, 0.24]} p={[0, 0.15, 0]} rd={0.09} torta={0.5} m="brim" c={c} /><Caixa s={[0.28, 0.14, 0.08]} p={[0, 0.1, 0.13]} rd={0.035} torta={0.5} m="brim" c="#ffc42e" /><Cano pts={[[-0.05, 0.29, 0], [-0.03, 0.35, 0], [0.03, 0.35, 0], [0.05, 0.29, 0]]} d={0.02} m="brim" c="#2b4a8f" /></group>;
/** farinha que sobe em nuvem: `u` 0..1 */
export const Farinha: React.FC<{ p: V3; u: number; s?: number; n?: number; seed?: number }> = ({ p, u, s = 1, n = 16, seed = 0 }) => (u <= 0 || u >= 1 ? null : <group position={p}>{Array.from({ length: n }, (_, i) => { const a = rnd(i * 2.7 + seed) * 6.28, r = (0.15 + 0.6 * rnd(i * 4.1 + seed)) * s * Math.sqrt(u), h = (0.1 + 0.7 * rnd(i * 6.3 + seed)) * s * Math.sqrt(u), q = (0.22 + 0.3 * rnd(i * 8.9 + seed)) * s * sm(0, 0.15, u) * (1 - 0.7 * u); return <mesh key={i} geometry={GEO.sphL} position={[r * Math.cos(a), h, r * Math.sin(a)]} scale={q}><meshStandardMaterial color="#fffaf0" roughness={1} transparent opacity={0.5 * (1 - 0.6 * u)} depthWrite={false} /></mesh>; })}</group>);
void geo; void TEO;
