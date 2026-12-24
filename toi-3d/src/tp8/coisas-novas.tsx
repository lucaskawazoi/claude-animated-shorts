// TP8 · objetos dos blocos novos (24/12): a medalha no peito, o cinto da mochila, o ônibus sem os bancos que tapam a câmera, a rua que passa, o papel do suspiro, a bandeja na mão, os pequenos da fila.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { Def, solve } from "../v4/atuar";
import { desenho } from "../v4/malha";
import { Arvore, Ceu } from "../v4/mundo";
import { PI, V3, rnd } from "../v4/num";
import { TURMA } from "../elenco/gente";
import { CAIO } from "../elenco/rivais";
import { Caixa, Cano, P, superficie } from "../pecas/formas";
import { Dir } from "../v4/luz";
import { Amb, Ambiente } from "../pecas/luz";
import { Bandeja } from "../tp2b/lugar-cantina";
import { JZ, Onibus } from "../pecas/parque/onibus";
import { ARGOLA, Medalha8, Tira } from "./medalha8";
import type { S } from "./util8";

// ---------------------------------------------------------------- o Caio (o oficial) e os pequenos da fila
export const CAIO8 = CAIO;
/** ponta do pé: quanto o corpo sobe (m) com a ponta girada `a` rad */
export const ALTO = (d: Def, a: number) => d.k * (d.lR / 0.095) * (0.27 * Math.sin(a) + 0.03 * Math.cos(a) - 0.03);
/** os pequenos da fila: a mesma gente boa, dois palmos menor, com outra blusa */
const COR_P: [number, string, string][] = [[4, "#ffb52e", "#cf8a12"], [3, "#ff7f9f", "#c9506f"], [8, "#4fb4f5", "#2a80c0"], [6, "#a5d84a", "#74a326"], [7, "#8f6fe0", "#6548b0"]];
export const PEQ: Def[] = COR_P.map(([n, top, topD]) => ({ ...TURMA[n], id: `${TURMA[n].id}-p`, k: 0.415, leg: TURMA[n].leg * 0.86, headK: TURMA[n].headK * 1.06, top, topD }));

// ---------------------------------------------------------------- a bandeja na mão
/** os dois pulsos vão às beiradas da bandeja; `y` = altura do tampo acima do chão dele, `f` = quanto à frente */
export const comBandeja = (s: S, y: number, f = 0.36, dx = 0): S => { const ry = s.w.ry ?? 0, c = Math.cos(ry), q = Math.sin(ry), o = s.w.pos, no = (x: number, h: number, z: number): V3 => [o[0] + x * c + z * q, o[1] + h, o[2] - x * q + z * c]; return { p: { ...s.p, h0: "punho", h1: "punho" }, w: { ...s.w, w0: [no(dx - 0.215, y - 0.035, f - 0.02), 1], w1: [no(dx + 0.215, y - 0.035, f - 0.02), 1] } }; };
export const BandejaNaMao: React.FC<{ s: S; y: number; f?: number; dx?: number; t: number; i?: number }> = ({ s, y, f = 0.36, dx = 0, t, i = 1 }) => { const ry = s.w.ry ?? 0, c = Math.cos(ry), q = Math.sin(ry), o = s.w.pos; return <Bandeja p={[o[0] + dx * c + f * q, o[1] + y, o[2] - dx * q + f * c]} ry={ry} i={i} t={t} />; };

// ---------------------------------------------------------------- a medalha do prefeito no peito de alguém
/** `cai` = quanto ela deita para a frente (sentada, descansa no colo); `s` = tamanho (1 = disco de 42 cm) */
export const MedalhaEm: React.FC<{ d: Def; s: S; t?: number; cai?: number; k?: number }> = ({ d, s, t = 0, cai = 0.12, k: tam = 0.5 }) => { const j = solve(d, s.p, s.w), k = s.w.k ?? d.k, p = j.neck.clone().applyMatrix4(j.root), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(j.root)).multiply(j.qc), e = tam / k, no: V3 = [0.03 * Math.sin(t * 4.6), -0.2, 0.36];
  return <group position={p} quaternion={q} scale={k}>{[-1, 1].map((x) => <React.Fragment key={x}><Tira a={[x * 0.2, 0.03, 0.06]} b={[x * 0.17, -0.07, 0.29]} n={[0, 1, 0.6]} w={0.1} /><Tira a={[x * 0.172, -0.062, 0.285]} b={[no[0] + x * 0.012, no[1] - 0.005, no[2]]} n={[0, 0.35, 1]} w={0.1} /></React.Fragment>)}<group position={no} rotation={[-cai, 0, 0.05 * Math.sin(t * 4.6)]}><Medalha8 p={[0, -ARGOLA * e, 0.02]} s={e} /></group></group>; };

// ---------------------------------------------------------------- o cinto da mochila (`u` 0 solto … 1 fechado) e o papel
export const Cinto8: React.FC<{ p: V3; ry?: number; s?: number; u?: number }> = ({ p, ry = 0, s = 1, u = 1 }) => <group position={p} rotation={[0, ry, 0]} scale={s}>{[-1, 1].map((k) => <group key={k} position={[k * 0.22, 0.02, -0.06]} rotation={[0, k * 1.5 * (1 - u), k * 0.5 * (1 - u)]}><Cano pts={[[0, 0, 0], [-k * 0.03, 0.13, 0.08], [-k * 0.1, 0.19, 0.19], [-k * 0.215, 0.2, 0.215]]} d={0.034} m="algodao" c="#3f4a63" traco={0.6} /></group>)}<group visible={u > 0.92}><Caixa s={[0.085, 0.062, 0.026]} p={[0, 0.22, 0.165]} rd={0.01} m="inox" c="#dfe5ee" traco={0.6} /><Caixa s={[0.036, 0.036, 0.016]} p={[0, 0.22, 0.182]} rd={0.006} m="plasticoBrilho" c="#e23c34" /></group></group>;
/** folha de prova com rabisco (sem letra) */
const folhaT = () => desenho("tp8n-folha", 0.21, 0.3, 1600, (g: G) => { const x = g as unknown as CanvasRenderingContext2D; x.fillStyle = "#fffdf4"; x.fillRect(-0.2, -0.2, 0.4, 0.4); x.strokeStyle = "#a9c4ea"; x.lineWidth = 0.0016; for (let i = 0; i < 13; i++) { x.beginPath(); x.moveTo(-0.1, -0.11 + i * 0.02); x.lineTo(0.1, -0.11 + i * 0.02); x.stroke(); } x.strokeStyle = "#4a5a86"; x.lineWidth = 0.0034; x.lineCap = "round"; for (let i = 0; i < 9; i++) { x.beginPath(); const y = -0.094 + i * 0.02, n = 5 + Math.floor(rnd(i * 3) * 9); x.moveTo(-0.082, y); for (let k = 1; k <= n * 3; k++) x.lineTo(-0.082 + k * 0.0038, y + 0.0042 * Math.sin(k * 1.9 + i)); x.stroke(); } x.strokeStyle = "#e2453f"; x.lineWidth = 0.005; x.beginPath(); x.arc(0.066, 0.108, 0.02, 0, 7); x.stroke(); });
export const Papel8: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <P geo={superficie("tp8n-papel", (u, v) => [(u - 0.5) * 0.21, (v - 0.5) * 0.3, 0.022 * Math.sin(v * PI * 1.3) + 0.012 * Math.sin(u * PI * 2)], 16, 22)} p={p} r={r} s={s} m="papel" c="#ffffff" o={{ map: folhaT(), lado: THREE.DoubleSide }} />;

// ---------------------------------------------------------------- o ônibus por dentro
export const PISO_B = 0.6;
/** luz de dentro do ônibus (a da bancada dele) */
const RUA: Amb = { ceu: "#9fd0ff", meio: "#f4ead8", chao: "#7a6c70", luzes: [[[-0.5, 0.8, 0.5], [0.22, 0.22], "#fff2cf", 24], [[-1, 0.55, 0.2], [1.6, 0.5], "#eaf5ff", 2.4], [[0.5, 0.5, 1], [1.6, 0.45], "#eaf5ff", 2]], i: 0.55 };
export const LuzOnibus: React.FC<{ fora?: boolean }> = ({ fora }) => <><hemisphereLight args={["#d5e4fa", "#c39a86", fora ? 1.15 : 1.05]} /><Dir dir={fora ? [0.75, 0.8, -0.5] : [0.8, 0.62, 0.1]} alvo={[0, 1, fora ? -7 : -6]} c="#ffe9c6" i={2.7} r={fora ? 5 : 4.5} far={44} sombra mole={0.05} /><Dir dir={fora ? [-0.6, 0.5, -0.6] : [-0.3, 0.5, 0.8]} alvo={[0, 1, -6]} c={fora ? "#a9bcff" : "#ffe6d2"} i={fora ? 0.45 : 0.75} /><Ambiente a={RUA} /></>;
/** apaga os bancos `some` (fileiras 0..4) e as alças. Mora ANTES do ônibus na árvore: o efeito dele roda primeiro, e o modelo pronto lá de dentro (que manda desenhar na hora) já encontra tudo apagado */
const Apaga: React.FC<{ some: number[]; alcas: boolean }> = ({ some, alcas }) => { const ref = React.useRef<THREE.Group>(null), m = React.useMemo(() => new THREE.Matrix4(), []);
  React.useLayoutEffect(() => { ref.current?.parent?.traverse((o) => { if (Math.abs(Math.abs(o.position.x) - 0.72) < 0.004 && o.position.y === 0) for (let k = 0; k < 5; k++) if (Math.abs(o.position.z - JZ(k)) < 0.004) o.visible = !some.includes(k); const q = o as THREE.InstancedMesh; if (q.isInstancedMesh && q.count >= 10 && q.count <= 14) { q.getMatrixAt(0, m); const e = m.elements; if (Math.abs(Math.abs(e[12]) - 0.34) < 0.02 && e[13] > 1.5 && Math.abs(e[14] + 2.12) < 0.08) q.visible = alcas; } }); });
  return <group ref={ref} />; };
/** o ônibus sem os bancos e as alças que tapam a câmera do fundo */
export const Onibus8: React.FC<{ t: number; rodou: number; some?: number[]; freia?: number; luz?: number; alcas?: boolean }> = ({ t, rodou, some = [], freia = 0, luz = 0.7, alcas = false }) => <group><Apaga some={some} alcas={alcas} /><Onibus t={t} rodou={rodou} farol={1} luz={luz} freia={freia} /></group>;
const casasT = () => desenho("tp8n-casas", 40, 9, 100, (g: G) => { const x = g as unknown as CanvasRenderingContext2D, C = ["#e9a48e", "#a9c4e0", "#f1cf86", "#b9a3d2", "#9fcfb8", "#eab0bc"]; x.clearRect(-20, -4.5, 40, 9); for (let i = 0; i < 15; i++) { const X = -20 + i * 2.667, h = 3.6 + 2.4 * rnd(i * 5 + 2); x.fillStyle = C[i % 6]; x.fillRect(X, 4.5 - h, 2.62, h); x.fillStyle = "rgba(60,30,80,0.12)"; x.fillRect(X + 2.3, 4.5 - h, 0.32, h); x.fillStyle = "#b8604e"; x.fillRect(X - 0.05, 4.4 - h, 2.7, 0.24); for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) { const wy = 5.0 - h + b * 1.35; if (wy > 3.3) continue; x.fillStyle = "#fff6e4"; x.fillRect(X + 0.3 + a * 1.14, wy, 0.8, 0.9); x.fillStyle = b % 2 ? "#7fa8cf" : "#6f93bd"; x.fillRect(X + 0.38 + a * 1.14, wy + 0.08, 0.64, 0.74); x.fillStyle = ["#ff8fa8", "#ffd23f", "#6cc06a"][(i + a + b) % 3]; x.fillRect(X + 0.32 + a * 1.14, wy + 0.9, 0.76, 0.1); } } }, 4096);
const casasM = [1, -1].map(() => ({ m: null as THREE.MeshBasicMaterial | null })), casas = (i: number) => { const q = casasM[i]; if (!q.m) { const t = casasT().clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(i ? -1.5 : 1.5, 1); t.needsUpdate = true; q.m = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, toneMapped: false, transparent: true, alphaTest: 0.5 }); } return q.m; };
/** a rua passando do lado de fora. O ônibus fica parado em z 0; `rodou` = metros andados para +z */
export const Rua8: React.FC<{ t: number; rodou: number }> = ({ t, rodou }) => { const vira = (z: number, L: number) => ((((z - rodou) % L) + L) % L); casas(0).map!.offset.x = (rodou / 40) % 1; casas(1).map!.offset.x = (rodou / 40) % 1; return <><Ceu t={t} nuvens={false} />
  {[-1, 1].map((k, i) => <mesh key={k} position={[k * 8.6, 4.3, -10]} rotation={[0, -k * (PI / 2), 0]} material={casas(i)}><planeGeometry args={[60, 9]} /></mesh>)}
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.02, -14]} receiveShadow><planeGeometry args={[7.6, 70]} /><meshStandardMaterial color="#8d8794" roughness={0.95} /></mesh>{[-1, 1].map((k) => <Caixa key={k} s={[4.4, 0.16, 70]} p={[k * 5.9, 0.03, -14]} rd={0.03} m="concreto" c="#dccbb9" />)}
  {Array.from({ length: 12 }, (_, i) => <mesh key={i} rotation={[-PI / 2, 0, 0]} position={[0.0, 0.0, vira(i * 4, 48) - 42]}><planeGeometry args={[0.16, 1.9]} /><meshBasicMaterial color="#fff2d8" toneMapped={false} /></mesh>)}
  {Array.from({ length: 8 }, (_, i) => { const k = i % 2 ? 1 : -1; return <Arvore key={i} p={[k * 5.4, 0.1, vira(i * 6, 48) - 40]} s={1.05 + 0.25 * rnd(i)} n={1 + (i % 2)} t={t} />; })}</>; };
