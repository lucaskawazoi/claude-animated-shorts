// A casa dos espelhos (cenas 11 a 14). Você no centro (0,0,0); três voltas de espelhos olham para lá; tábua encerada, pano velho nas paredes, luz que entra pelas frestas do teto.
import { Seg, TM } from "./prim5";
import React from "react";
import * as THREE from "three";
import { GEO, desenho, toonM } from "../v4/malha";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { Ciscos } from "../v4/efeitos";
import { Dir } from "../v4/luz";
import { arte2 } from "../pecas/arte";
import { Cordas } from "../pecas/parque/espelho";
import { AmbienteEspelhos, LuzSala, SalaParque } from "../pecas/parque/sala";
import { Espelho, Pano, Vidro } from "./espelho";

export type Painel = { a: number; r: number; W: number; H: number; forma: 0 | 1 | 2; s: number; y: number; inc: number };
/** três voltas no chão (o vão de uma mostra o meio da de trás) e uma volta pendurada, inclinada para baixo */
export const PAINEIS: Painel[] = ([[2.7, 9, 0, 1.5, 0, 0], [4.15, 14, 0.3, 1.85, 0, 0], [5.9, 19, 0.1, 2.3, 0, 0], [4.9, 13, 0.2, 1.5, 2.35, 0.34]] as number[][]).flatMap(([r, n, o, h, y, inc], v) => Array.from({ length: n }, (_, i) => { const s = v * 20 + i + 1, H = h * mix(0.93, 1.1, rnd(s * 5)); return { a: ((i + o) / n) * 2 * PI, r: r + 0.4 * (rnd(s) - 0.5), W: H * mix(0.6, 0.74, rnd(s * 3)), H, forma: ((s * 7) % 3) as 0 | 1 | 2, s, y: y ? y + 0.4 * (rnd(s * 13) - 0.5) : 0, inc }; }));
/** posição e giro de um painel: a = 0 fica na frente dele (−z) */
export const lugarDe = (q: Painel): [V3, number] => [[Math.sin(q.a) * q.r, q.y, -Math.cos(q.a) * q.r], -q.a];
const chaoT = () => desenho("chao-espelhos", 1, 1, 1024, (g) => { g.fillStyle = "#4a4486"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 12; i++) { const x = -0.5 + i / 12; g.fillStyle = ["#544d95", "#4b4588", "#5b549e", "#46407f"][Math.floor(rnd(i * 7) * 4)]; g.fillRect(x, -0.5, 1 / 12 - 0.004, 1); g.strokeStyle = "rgba(26,21,48,0.8)"; g.lineWidth = 0.004; const y = rnd(i * 5) - 0.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1 / 12, y); g.stroke(); g.strokeStyle = "rgba(160,160,230,0.22)"; g.lineWidth = 0.003; for (let k = 0; k < 6; k++) { const X = x + rnd(i * 11 + k) / 12, Y = rnd(i * 13 + k) - 0.5; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 0.01, Y + 0.07, X, Y + 0.15); g.stroke(); } g.fillStyle = "rgba(20,16,40,0.8)"; for (const q of [0.015, 0.068]) { g.beginPath(); g.arc(x + q, y + 0.012, 0.0028, 0, 7); g.fill(); } } });
const pocaT = () => desenho("poca-luz", 1, 1, 256, (g) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); r.addColorStop(0, "rgba(214,228,255,0.95)"); r.addColorStop(0.5, "rgba(170,190,255,0.35)"); r.addColorStop(1, "rgba(150,170,255,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); });
const feixeM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { op: { value: 0.2 } }, vertexShader: "varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying vec2 u; uniform float op; void main() { float b = smoothstep(0.0, 0.3, u.x) * smoothstep(1.0, 0.7, u.x); gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * b * op * mix(0.25, 1.0, u.y), 1.0); }" });
const paredeT = () => desenho("lona-parede", 4, 1, 512, (g) => { for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? "#3c3678" : "#5a3f86"; g.fillRect(-2 + i / 6, -0.5, 1 / 6 + 0.002, 1); g.fillStyle = "rgba(20,14,44,0.35)"; g.fillRect(-2 + i / 6, -0.5, 0.02, 1); } g.fillStyle = "rgba(26,20,52,0.45)"; g.fillRect(-2, 0.2, 4, 0.3); });
/** a sala. `v(p, i)` diz o que cada vidro mostra; `cai(p, i)` e `pano(p, i)` são 0..1; `voltas` limita a quantidade */
export const SalaEspelhos: React.FC<{ t: number; v: (p: Painel, i: number) => Vidro; cai?: (p: Painel, i: number) => number; pano?: (p: Painel, i: number) => number | null; menos?: (p: Painel, i: number) => boolean; feixes?: number; limpo?: boolean }> = ({ limpo, t, v, cai, pano, menos, feixes = 1 }) => (<>
  {arte2() ? <SalaParque t={t} limpo={limpo} /> : <><mesh rotation={[-PI / 2, 0, 0]} receiveShadow><circleGeometry args={[11, 64]} /><primitive object={memoChao()} attach="material" /></mesh>
  <mesh position={[0, 3.4, 0]} material={toonM("#ffffff", "soft", paredeT(), { side: THREE.BackSide })}><cylinderGeometry args={[10.6, 10.6, 7, 48, 1, true]} /></mesh>
  <mesh rotation={[PI / 2, 0, 0]} position={[0, 6.9, 0]} material={toonM("#2a2458", "soft")}><circleGeometry args={[11, 40]} /></mesh>
  {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-8 + i * 2, 6.2, 0]} material={toonM("#3a2f66", "soft")}><boxGeometry args={[0.24, 0.4, 20]} /></mesh>)}</>}
  {Array.from({ length: 6 }, (_, i) => { const a = i * 1.13 + 0.4, r = 1.2 + 4.6 * rnd(i + 2); feixeM.uniforms.op.value = 0.16 * feixes; return <group key={i}><mesh position={[Math.sin(a) * r + 0.7, 3.4, -Math.cos(a) * r]} rotation={[0, 0.5 * i, -0.2]} material={feixeM} renderOrder={9}><planeGeometry args={[0.9 + 0.6 * rnd(i), 7]} /></mesh><mesh position={[Math.sin(a) * r, 0.012, -Math.cos(a) * r]} rotation={[-PI / 2, 0, i]} material={memoPoca()}><planeGeometry args={[2.6, 1.7]} /></mesh></group>; })}
  <Ciscos p={[0, 2.2, -1]} s={[11, 4.4, 10]} t={t} n={90} k={0.022} c="#e8eeff" op={0.75} />
  {PAINEIS.map((p, i) => { if (menos?.(p, i)) return null; const [q, ry] = lugarDe(p), u = pano?.(p, i); return <React.Fragment key={i}><Espelho p={q} ry={ry} W={p.W} H={p.H} forma={p.forma} seed={p.s} t={t} v={v(p, i)} cai={cl(cai?.(p, i) ?? 0)} inc={p.inc} lod={p.r > 5.4 ? 2 : 0} />{p.inc ? arte2() ? <Cordas q={p} /> : <><Seg a={[q[0] * 0.98, q[1] + p.H + 0.1, q[2] * 0.98]} b={[q[0] * 0.9, 6.2, q[2] * 0.9]} r={0.018} c="#c99a4a" /></> : null}{u === null || u === undefined || u >= 1.4 || (p.inc && u > 0.02) ? null : <Pano p={q} ry={ry} inc={p.inc} W={p.W + 0.35} H={p.H + 0.32} u={u} t={t} est={p.s % 5} seed={p.s} puxa={[0.6 * (rnd(p.s) - 0.5), 0, 0.7]} />}</React.Fragment>; })}
</>);
let cM: THREE.Material | null = null, pM: THREE.Material | null = null;
const memoChao = () => (cM ??= (() => { const tx = chaoT().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(7, 7); tx.needsUpdate = true; return toonM("#ffffff", "soft", tx); })());
const memoPoca = () => (pM ??= new THREE.MeshBasicMaterial({ map: pocaT(), transparent: true, depthWrite: false, opacity: 0.55, blending: THREE.AdditiveBlending }));
/** luz prata: vem do teto, fria; `quente` 0..1 é o lampião da multidão que entra pela porta (+z) */
export const LuzEspelhos: React.FC<{ alvo?: V3; r?: number; quente?: number }> = ({ alvo = [0, 0.8, 0], r = 5, quente = 0 }) => arte2() ? (<><LuzSala alvo={alvo} r={Math.max(r, 5)} morna={0.55 + 0.6 * quente} />{quente > 0.01 ? <Dir dir={[0.5, 0.35, 1]} alvo={alvo} c="#ffb25a" i={1.5 * quente} /> : null}<AmbienteEspelhos /></>) : (<><hemisphereLight args={["#cfd9ff", "#5a4fa0", 1.55]} /><Dir dir={[-0.35, 1, 0.45]} alvo={alvo} c="#eef3ff" i={1.7} r={r} far={40} sombra />{quente > 0.01 ? <Dir dir={[0.5, 0.35, 1]} alvo={alvo} c="#ffb25a" i={1.6 * quente} /> : null}</>);
void GEO; void Seg; void TM;
