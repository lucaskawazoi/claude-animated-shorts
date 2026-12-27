// Coisas do jantar com o Valdir e das bolachas (cenas 11 e 13): sopa, concha, vela, luva solta, bolacha, manteiga, faca, guardanapo, panos na parede e a janela da cozinha vista de fora.
import React from "react";
import * as THREE from "three";
import type { Def, PoseP, World } from "../v4/atuar";
import { VALDIR } from "../elenco/campeao";
import { maosDele } from "../elenco/campeao-luva";
import { HEROI } from "../elenco/gente";
import { Caixa, Cano, P, Torno, geo, superficie } from "../pecas/formas";
import { FUNDO } from "../pecas/cozinha/planta";
import { CantoFogao } from "../pecas/cozinha/fogao";
import { LuzCozinha } from "../pecas/cozinha/luz";
import { LustreCozinha, SalaCozinha } from "../pecas/cozinha/sala";
import { ONDE } from "../pecas/cozinha/planta";
import { naCabeca, solve } from "../v4/cena-util";
import { desenho } from "../v4/malha";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { ColherFe, PratoFe } from "./coisas";
import { raizDe } from "./familia";
import { Eu, P0, SENTA, TAMPO, type At, type Cam, type Ctx } from "./util";
type L = { p?: V3; r?: V3; s?: number };

// ---------------- o Valdir à mesa ----------------
const quadril = (d: Def) => d.k * (d.foot + d.leg * 0.985);
/** raiz dele sentado, com o quadril na altura da cadeira da cozinha */
export const YV = raizDe(1) + quadril(HEROI) - quadril(VALDIR);
/** ele no lugar do adversário (direita) na queda de braço de casa: vai em `dir` do `Duelo` */
export const NA_MESA = (pose: PoseP = {}): any => ({ quem: VALDIR, y: YV, dx: 0.3, dz: -0.2, al: 1.25, outra: [1.12, TAMPO + 0.05, -0.12] as V3, pose: { h1: "solta", ...pose } });
/** a C1 aberta para caber ele */
export const C1V = (z = 0, dx = 0, o: Partial<Cam> = {}): Cam => ({ p: [0.16 + dx, 1.0, 2.3 - z], l: [0.16 + dx * 0.6, 0.98, -0.5], fov: 42, ...o });
/** o Valdir (ou o Bigorna: `d`) solto na cozinha, sentado: `pos` = onde fica a cadeira */
export const sentaV = (pos: V3, ry: number, pose: PoseP = {}, w: Partial<World> = {}): At => () => ({ p: P0(SENTA, { h0: "solta", h1: "solta" }, pose), w: { pos: [pos[0], YV + pos[1], pos[2]], ry, ...w } as any });
/** a ponta da mesa, à direita: a sexta cadeira */
export const PONTA: V3 = [1.62, 0, 0.02];
/** um banquinho que some embaixo dele */
export const Banquinho: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Torno pts={[[0, 0.3], [0.15, 0.3], [0.165, 0.315], [0.16, 0.335], [0, 0.34]]} rd={0.006} m="madeira" c="#c8823f" />{[0, 1, 2].map((i) => <Cano key={i} pts={[[0.1 * Math.cos(i * 2.1), 0.3, 0.1 * Math.sin(i * 2.1)], [0.16 * Math.cos(i * 2.1), 0, 0.16 * Math.sin(i * 2.1)]]} d={0.026} m="madeira" c="#b06c30" />)}</group>;

// ---------------- mesa ----------------
/** prato fundo de sopa: `k` cheio 0..1 */
export const Sopa: React.FC<L & { k?: number; t?: number }> = ({ p, r, s = 1, k = 1, t = 0 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.07, 0], [0.076, 0.004], [0.1, 0.04], [0.135, 0.05], [0.135, 0.058], [0.1, 0.05], [0.07, 0.012], [0, 0.01]]} rd={0.003} m="esmalte" c="#fff6e6" />{k > 0.05 ? <><P geo={geo("tp15-sopa", () => new THREE.CircleGeometry(1, 48).rotateX(-PI / 2) as THREE.BufferGeometry)} p={[0, 0.012 + 0.03 * k, 0]} s={0.07 + 0.026 * k} m="comida" c="#ef8a2e" o={{ r: [0.12, 0.2] }} />{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0.055 * Math.cos(i * 1.3 + 0.1 * Math.sin(t)), 0.014 + 0.031 * k, 0.05 * Math.sin(i * 2.2)]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.012, 14, 10]} /><meshStandardMaterial color={["#7cba4a", "#ffd86a", "#e8603c"][i % 3]} roughness={0.5} /></mesh>)}</> : null}</group>;
/** a concha de ferro: a origem é a mão, a cuia em −y */
export const ConchaFe: React.FC<L & { cheia?: boolean }> = ({ p, r, s = 1, cheia }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0, 0.08, 0], [0, -0.1, 0.004], [0, -0.26, 0]]} d={0.014} m="ferro" c="#8b93a6" /><group position={[0, -0.28, 0.05]}><Torno pts={[[0, -0.045], [0.03, -0.04], [0.052, -0.015], [0.058, 0.01], [0.052, 0.01], [0.045, -0.012], [0.026, -0.03], [0, -0.034]]} rd={0.002} m="ferro" c="#8b93a6" />{cheia ? <mesh position={[0, 0.002, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.049, 28]} /><meshStandardMaterial color="#ef8a2e" roughness={0.2} /></mesh> : null}</group></group>;
/** vela no castiçal de ferro: `h` = quanto sobrou (m) */
export const Vela15: React.FC<L & { h?: number; t: number }> = ({ p, s = 1, h = 0.18, t }) => { const f = 1 + 0.12 * Math.sin(t * 17) + 0.08 * Math.sin(t * 29); return <group position={p} scale={s}><Torno pts={[[0, 0], [0.07, 0], [0.075, 0.006], [0.07, 0.014], [0.024, 0.016], [0.022, 0.04], [0, 0.04]]} rd={0.003} m="ferro" c="#7b8397" /><Torno pts={[[0, 0.03], [0.017, 0.03], [0.018, 0.034 + h], [0.013, 0.04 + h], [0, 0.034 + h]]} rd={0.003} m="louca" c="#fff3d2" /><group position={[0, 0.062 + h, 0]} scale={[f, 1.1 * f, f]}><mesh scale={[0.013, 0.03, 0.013]}><sphereGeometry args={[1, 18, 14]} /><meshBasicMaterial color="#ffb53a" toneMapped={false} /></mesh><mesh position={[0, -0.006, 0.006]} scale={[0.007, 0.016, 0.007]}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#fff6d0" toneMapped={false} /></mesh></group><pointLight position={[0, 0.16 + h, 0.06]} color="#ffb060" intensity={1.5 * f} distance={3.4} decay={1.3} /></group>; };
/** a luva roxa dele, solta: origem no punho, dedos em +y */
const MaoL = maosDele(true) as React.FC<any>;
export const LuvaSolta: React.FC<L> = ({ p, r, s = 0.9 }) => <group position={p} rotation={r} scale={s}><MaoL h="solta" s={-1} k={1} lod={0} /></group>;
/** guardanapo xadrez amarrado no pescoço de `d` */
export const Guardanapo: React.FC<{ d: Def; s: { p: any; w: World }; c?: string }> = ({ d, s, c = "#d8344a" }) => { const j = solve(d, s.p, s.w), R = 0.36 * (d.girth ?? 1); return <group matrixAutoUpdate={false} matrix={j.root}><group position={[j.neck.x, j.neck.y, j.neck.z]} quaternion={j.qc}><P geo={superficie("tp15-guard3" + d.id, (u, v) => { const a = (u - 0.5) * 2.5 * (1 - 0.8 * v), q = Math.sin(Math.min(1, v / 0.62) * PI / 2), r = R * (0.52 + 0.52 * q); return [Math.sin(a) * r, -0.05 - 0.6 * Math.pow(v, 1.35), Math.cos(a) * r * 0.96 + 0.035 + 0.012 * Math.sin(a * 7) * v]; }, 48, 36, 0.008)} m="toalha" o={{ map: xad(c), lado: THREE.DoubleSide }} /></group></group>; };
export const xad = (c: string) => desenho("tp15-xad2" + c, 1, 1, 512, (g) => { g.fillStyle = "#fff8ec"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = c; g.globalAlpha = 0.55; for (let i = -5; i < 6; i++) { g.fillRect(i * 0.1, -0.5, 0.05, 1); g.fillRect(-0.5, i * 0.1, 1, 0.05); } g.globalAlpha = 1; });
/** bolacha redonda, fina, com furinhos; `mant` 0..1 = manteiga em cima */
export const Bolacha15: React.FC<L & { mant?: number }> = ({ p, r, s = 1, mant = 0 }) => <group position={p} rotation={r} scale={s}><Torno pts={[[0, 0], [0.05, 0], [0.054, 0.003], [0.053, 0.008], [0.048, 0.0105], [0, 0.011]]} rd={0.0016} m="pao" c="#e9b566" /><mesh position={[0, 0.0116, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.044, 36]} /><meshStandardMaterial map={furosT()} transparent roughness={0.8} polygonOffset polygonOffsetFactor={-2} /></mesh>{mant > 0.03 ? <mesh position={[0.018 * (mant - 1), 0.0135, 0]} scale={[0.038 * mant, 0.0055, 0.034]}><sphereGeometry args={[1, 26, 14]} /><meshStandardMaterial color="#ffe27a" roughness={0.3} /></mesh> : null}</group>;
const furosT = () => desenho("tp15-furos", 1, 1, 256, (g) => { g.fillStyle = "#a9682c"; for (let i = 0; i < 12; i++) { const a = i * 0.524; g.beginPath(); g.arc(0.36 * Math.cos(a), 0.36 * Math.sin(a), 0.03, 0, 7); g.fill(); } for (let i = 0; i < 5; i++) { const a = i * 1.257; g.beginPath(); g.arc(0.16 * Math.cos(a), 0.16 * Math.sin(a), 0.03, 0, 7); g.fill(); } });
/** a manteiga dura no pratinho e a faca de ferro */
export const Manteiga: React.FC<L & { falta?: number }> = ({ p, r, s = 1, falta = 0 }) => <group position={p} rotation={r} scale={s}><PratoFe s={0.8} c="#959cae" /><Caixa s={[0.12 * (1 - 0.6 * falta), 0.05, 0.065]} p={[0.03 * falta, 0.037, 0]} rd={0.006} m="comida" c="#ffdf78" /></group>;
export const FacaFe: React.FC<L & { mant?: boolean }> = ({ p, r, s = 1, mant }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.022, 0.1, 0.016]} p={[0, -0.05, 0]} rd={0.007} m="madeira" c="#8a4a2a" /><P geo={geo("tp15-faca", () => { const h = new THREE.Shape(); h.moveTo(-0.011, 0); h.lineTo(0.011, 0); h.lineTo(0.013, 0.1); h.quadraticCurveTo(0.012, 0.135, -0.004, 0.14); h.lineTo(-0.011, 0.1); h.closePath(); return new THREE.ExtrudeGeometry(h, { depth: 0.003, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.001, bevelSegments: 2 }); })} m="ferro" c="#a6aec0" />{mant ? <mesh position={[0, 0.1, 0.005]} scale={[0.012, 0.03, 0.006]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#ffe27a" roughness={0.3} /></mesh> : null}</group>;
/** puf: a bolacha virou farelo. `u` = segundos desde o puf (< 0 = nada); `y0` = o tampo */
export const Farelo: React.FC<{ p: V3; u: number; n?: number; y0?: number; seed?: number }> = ({ p, u, n = 26, y0 = TAMPO, seed = 0 }) => u < 0 ? null : <>{Array.from({ length: n }, (_, i) => { const a = 6.283 * rnd(i * 3.1 + seed), v = 0.25 + 0.5 * rnd(i * 5.7 + seed), vy = 0.6 + 0.9 * rnd(i * 7.3 + seed), d = p[1] - y0, tc = (vy + Math.sqrt(vy * vy + 2 * 6 * d)) / 6, q = Math.min(u, tc); return <mesh key={i} position={[p[0] + Math.cos(a) * v * q * 0.6, Math.max(y0 + 0.004, p[1] + vy * q - 3 * q * q), p[2] + Math.sin(a) * v * q * 0.45]} rotation={[i, i * 2, 0]} scale={0.005 + 0.009 * rnd(i * 9.1)} castShadow><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={i % 3 ? "#e9b566" : "#c98a3e"} roughness={0.9} /></mesh>; })}</>;
/** o monte de farelo num prato: `k` 0..1 */
export const PratoFarelo: React.FC<{ p: V3; k?: number }> = ({ p, k = 1 }) => <group position={p}><PratoFe c="#959cae" />{Array.from({ length: Math.round(40 * k) }, (_, i) => <mesh key={i} position={[0.07 * Math.sqrt(rnd(i * 2.3)) * Math.cos(i * 2.4), 0.02 + 0.03 * (1 - i / 40) * k, 0.07 * Math.sqrt(rnd(i * 2.3)) * Math.sin(i * 2.4)]} rotation={[i, i * 2, 0]} scale={0.009 + 0.008 * rnd(i * 4.1)} castShadow><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={i % 3 ? "#e9b566" : "#c98a3e"} roughness={0.9} /></mesh>)}</group>;
/** a gota de café que se abre no pano; `k` 0..1 */
export const GotaCafe: React.FC<{ p: V3; k: number; s?: number }> = ({ p, k, s = 0.03 }) => k < 0.02 ? null : <mesh position={p} rotation={[-PI / 2, 0, 0]} scale={[s * k, s * k * 0.92, 1]} renderOrder={4}><planeGeometry args={[2, 2]} /><meshStandardMaterial map={gotaT()} transparent depthWrite={false} roughness={0.8} polygonOffset polygonOffsetFactor={-6} polygonOffsetUnits={-6} /></mesh>;
const gotaT = () => desenho("tp15-gota", 2, 2, 256, (g) => { g.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * 6.283, r = 0.8 + 0.05 * Math.sin(a * 5) + 0.04 * Math.sin(a * 9 + 1); g[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); } g.closePath(); g.fillStyle = "rgba(122,66,30,.78)"; g.fill(); g.strokeStyle = "rgba(78,38,16,.85)"; g.lineWidth = 0.07; g.stroke(); });
/** pano de prato pendurado: origem no meio da beira de cima */
export const PanoPende: React.FC<L & { c?: string; i?: number }> = ({ p, r, s = 1, c = "#d8344a", i = 0 }) => <group position={p} rotation={r} scale={s}><P geo={superficie("tp15-pende" + (i % 3), (u, v) => { const x = (u - 0.5) * (0.3 - 0.05 * v); return [x, -0.4 * v + 0.012 * Math.sin(u * 9 + i), 0.03 + 0.018 * Math.sin(u * 14 + i * 2) * (0.3 + v)]; }, 40, 24, 0.004)} m="toalha" o={{ map: xad(c), lado: THREE.DoubleSide }} /></group>;
/** uma meia, pendurada pelo cano */
export const Meia15: React.FC<L> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Cano pts={[[0, 0, 0], [0.004, -0.1, 0.004], [0, -0.2, 0.01], [0.05, -0.27, 0.02], [0.12, -0.28, 0.02]]} d={0.075} m="algodao" c="#7cc7b8" /><Cano pts={[[0, 0.005, 0], [0.002, -0.035, 0.001]]} d={0.084} m="algodao" c="#fff3e2" /><Cano pts={[[0.1, -0.28, 0.02], [0.135, -0.281, 0.02]]} d={0.08} m="algodao" c="#f08a6c" /></group>;

// ---------------- a janela da cozinha, vista de fora ----------------
/** o lado de fora da parede da cozinha, de noite: reboco amarelo, venezianas azuis abertas e a luz de dentro. Zero = o da cozinha; a câmera fica em z < −2,2 e olha para +z */
export const JAN_FORA = { x0: -0.85, x1: 0.85, y0: 1.17, y1: 2.23, z: FUNDO - 0.2 };
export const foraDaJanela = (c: Ctx, cam: Cam, nos: React.ReactNode, o: { luz?: number } & Record<string, any> = {}) => { const { luz = 1, ...s } = o, J = JAN_FORA, z = J.z, q = { m: "parede" as const, c: "#f7c873" }; return { arte: 2, vin: 0.35, ao: 0.25, cam, luz: <><LuzCozinha alvo={[0, 1.2, -2.6]} k={0.75} dir={[-0.5, 1, -1.1]} /><pointLight position={[0, 1.95, -1.2]} color="#ffc476" intensity={5.5 * luz} distance={5} decay={1.2} /></>, nos: <><SalaCozinha /><CantoFogao t={c.t} aceso={1} semVapor /><LustreCozinha p={ONDE.lustre} k={luz} t={c.t} />
  <Caixa s={[4.2, 3.6, 0.16]} p={[J.x1 + 2.1, 1.8, z]} {...q} /><Caixa s={[4.2, 3.6, 0.16]} p={[J.x0 - 2.1, 1.8, z]} {...q} /><Caixa s={[1.72, J.y0, 0.16]} p={[0, J.y0 / 2, z]} {...q} /><Caixa s={[1.72, 1.4, 0.16]} p={[0, J.y1 + 0.7, z]} {...q} />
  {[-1, 1].map((k) => <Caixa key={k} s={[0.07, 1.14, 0.24]} p={[k * 0.86, 1.7, z]} m="madeiraPintada" c="#fff4e0" />)}<Caixa s={[1.9, 0.08, 0.34]} p={[0, 1.15, z - 0.04]} m="madeiraPintada" c="#fff4e0" /><Caixa s={[1.8, 0.08, 0.24]} p={[0, 2.26, z]} m="madeiraPintada" c="#fff4e0" />
  {[-1, 1].map((k) => <group key={k} position={[k * 1.32, 1.7, z - 0.12]}><Caixa s={[0.82, 1.1, 0.05]} p={[0, 0, 0]} m="madeiraPintada" c="#3f7fc4" />{Array.from({ length: 9 }, (_, i) => <Caixa key={i} s={[0.66, 0.05, 0.05]} p={[0, -0.42 + 0.105 * i, -0.028]} r={[0.5, 0, 0]} m="madeiraPintada" c="#5a9ade" />)}</group>)}
  <mesh position={[0, 0, z - 4]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[16, 8]} /><meshStandardMaterial color="#7d8f5a" roughness={1} /></mesh>{nos}</>, ...s } as any; };
/** lenço de bolinha na cabeça da avó da avó (vai em `cabeca`) */
export const Lenco: React.FC<{ c?: string; b?: string }> = ({ c = "#d8574a", b = "#fff1d8" }) => <group rotation={[-0.5, 0, 0]}><P geo={geo("tp15-lenco", () => { const g = new THREE.SphereGeometry(1, 64, 32, 0, 2 * PI, 0, PI * 0.5); g.scale(0.69, 0.72, 0.7); return g; })} p={[0, 0.1, -0.02]} m="algodao" o={{ map: bolinhas(c, b), lado: THREE.DoubleSide }} /><P geo={geo("tp15-lenco-barra", () => new THREE.TorusGeometry(0.695, 0.026, 14, 80).rotateX(PI / 2) as THREE.BufferGeometry)} p={[0, 0.1, -0.02]} m="algodao" c={b} />{[-1, 1].map((k) => <P key={k} geo={geo("tp15-lenco-no", () => { const g = new THREE.SphereGeometry(1, 24, 16); g.scale(0.15, 0.09, 0.06); return g; })} p={[k * 0.13, 0.8, 0.12]} r={[0.3, 0, k * 0.5]} m="algodao" o={{ map: bolinhas(c, b) }} />)}</group>;
const bolinhas = (c: string, b: string) => desenho("tp15-bolinha" + c, 1, 0.5, 1200, (g) => { g.fillStyle = c; g.fillRect(-0.5, -0.25, 1, 0.5); g.fillStyle = b; for (let i = 0; i < 30; i++) for (let j = 0; j < 10; j++) { g.beginPath(); g.arc(-0.5 + (i + (j % 2) / 2) / 30, -0.25 + (j + 0.5) / 20, 0.0055, 0, 7); g.fill(); } });
void cl; void mix; void sm; void Eu; void naCabeca; void ColherFe;
