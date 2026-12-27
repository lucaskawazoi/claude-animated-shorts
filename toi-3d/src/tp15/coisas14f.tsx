// Coisas das cenas 14 e 15 longe da mesa: a turma da Lia, a escada da torre num lance só, a pia da cantina, o laço do centenário, o relógio do Gil na mão.
import React from "react";
import * as THREE from "three";
import { LIA, TURMA } from "../elenco/gente";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import { Ambiente } from "../pecas/luz";
import { ParedeEscada } from "../pecas/sino/escada";
import type { Def, PoseP } from "../v4/atuar";
import { F } from "../v4/atuar";
import { GEO, TM } from "../v4/malha";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import type { Cam } from "../v4/palco";
import { G as G06 } from "./coisas06";

// ---------------- marcar o lugar pela câmera ----------------
const dirDe = (cam: Cam): [number, number] => { const x = cam.l[0] - cam.p[0], z = cam.l[2] - cam.p[2], n = Math.hypot(x, z) || 1; return [x / n, z / n]; };
/** ponto do chão a `d` m da lente e `s` m para a direita da tela */
export const noQuadro = (cam: Cam, d: number, s: number, y = 0): V3 => { const [x, z] = dirDe(cam); return [cam.p[0] + x * d - z * s, y, cam.p[2] + z * d + x * s]; };
/** giro de quem olha para a lente, mais `g` rad para a direita da tela */
export const paraLente = (cam: Cam, g = 0) => { const [x, z] = dirDe(cam); return Math.atan2(-x, -z) + g; };

// ---------------- a turma da Lia ----------------
const PAL = [["#ff8a1f", "#d4650a"], ["#2f7df0", "#1c56b8"], ["#38c06a", "#1f8f4b"], ["#9a5bea", "#6f38bb"], ["#ffc42e", "#d8a91c"], ["#f05a8c", "#bf3566"], ["#19b5a5", "#0e8579"], ["#ff6f5e", "#c43f33"], ["#6cb8f5", "#3a82c4"], ["#a5d65a", "#6f9f2e"]], SO = [0, 1, 3, 4, 5, 6, 7, 8, 9];
/** as vinte crianças que subiram: a Lia na frente, dezenove colegas do tamanho dela */
export const VINTE: Def[] = [LIA, ...Array.from({ length: 19 }, (_, i) => { const b = TURMA[SO[(i * 4 + (i > 8 ? 1 : 0)) % 9]], p = PAL[(i * 3 + 2) % 10]; return { ...b, id: `vinte${i}`, k: b.k * (0.8 + 0.07 * rnd(i * 3.3)), top: p[0], topD: p[1] } as Def; })];

// ---------------- a escada ----------------
export const DG = { w: 0.36, h: 0.2, z: 0.95 };
/** o pé de quem está no degrau `s` (pode ser quebrado), do lado `z` */
export const noDegrau = (s: number, z: number): V3 => { const i = Math.floor(s), f = s - i, b = f > 0.55 ? 1 : sm(0, 0.55, f); return [(s + 0.5) * DG.w, (i + 1 + b) * DG.h, z]; };
/** altura do corrimão em x */
export const CORR = (x: number) => (x / DG.w) * DG.h + 0.1 + 0.56;
/** quantos degraus já desceram em `u`, dadas as batidas; e o quanto do passo atual (0..1) */
export const passos = (u: number, bat: number[], dur = 0.36): { n: number; q: number } => { let n = 0, q = 0; for (const b of bat) { const k = cl((u - b) / dur); n += k; if (k > 0 && k < 1) q = k; } return { n, q }; };
/** o corpo no meio de um passo de descida: `q` 0..1, `par` = qual pé vai */
export const DESCE = (q: number, par: number): PoseP => { const s = Math.sin(PI * q), a: V3 = [0.02, 0.16 * s, 0.34 * s], b: V3 = [0.02, 0.05 * s, -0.16 * s]; return { ag: 0.06 + 0.2 * s * (q > 0.5 ? 1 : 0.4), f0: par ? a : b, f1: par ? b : a, cp: 0.05, np: 0.16, cy: (par ? 0.08 : -0.08) * s }; };
type Cai = { y: number; r: V3 } | null;
/** um lance comprido, da porta (x < 0) para cima, em +x. `cai(i)` tira o degrau i do lugar; `luz` 0..1 = quanto a porta ilumina */
export const LanceT: React.FC<{ t: number; ate?: number; cai?: (i: number) => Cai; /** degraus [de, até) onde a perna da escada e o corrimão da frente se partiram */ vao?: [number, number]; frente?: boolean; porta?: boolean; /** fecha o lado de cá e a ponta de cima, para a lente que olha ao longo da escada */ cerca?: boolean }> = ({ t, ate = 26, cai = () => null, vao, frente = true, porta = true, cerca }) => { const L = ate * DG.w, inc = Math.atan(DG.h / DG.w), TR: [number, number][] = vao ? [[0, vao[0]], [vao[1], ate]] : [[0, ate]], C = ["#c98a55", "#bb7a48", "#d29560", "#c08250"];
  const trilha = (z: number, a = -0.15, b = L) => <><Cano pts={[[a, CORR(a), z], [(a + b) / 2, CORR((a + b) / 2), z], [b, CORR(b), z]]} reto d={0.07} m="madeira" c="#d9925a" o={{ gasto: 1, mancha: 0.6 }} /></>;
  return <><Caixa s={[17, 0.1, 5.2]} p={[5.6, -0.052, 0.4]} m="tabua" c="#a5714a" o={{ gasto: 1, mancha: 0.8 }} /><ParedeEscada /><group position={[10.4, 0, 0]}><ParedeEscada /></group>{cerca ? <><group position={[5.2, 0, 1.75]} rotation={[0, PI, 0]}><ParedeEscada /></group><group position={[10.4, 0, 1.0]} rotation={[0, -PI / 2, 0]}><ParedeEscada /></group><group position={[10.4, 8.228, 1.0]} rotation={[0, -PI / 2, 0]}><ParedeEscada /></group></> : <><group position={[0, -8.228, 0]}><ParedeEscada /></group><group position={[10.4, -8.228, 0]}><ParedeEscada /></group></>}
    {Array.from({ length: ate }, (_, i) => { const q = cai(i), x = (i + 0.5) * DG.w, y = (i + 1) * DG.h; return <group key={i} position={[x, y + (q?.y ?? 0), 0]} rotation={q?.r ?? [0, 0, 0.006 * (rnd(i) - 0.5)]}><Caixa s={[0.41, 0.055, 1.9]} p={[-0.015, -0.0275, 0]} rd={0.018} torta={0.7} m="tabua" c={C[i % 4]} o={{ gasto: 1, eixo: 2, sem: i }} /><Caixa s={[0.03, DG.h - 0.055, 1.84]} p={[-0.15, -0.125, 0]} rd={0.004} m="tabua" c={i % 3 ? "#93603f" : "#855537"} o={{ eixo: 2, gasto: 0.6 }} /><mesh rotation={[-PI / 2, 0, 0]} position={[-0.02, 0.002, 0]} material={lustre()} receiveShadow><planeGeometry args={[0.36, 1.1]} /></mesh></group>; })}
    {TR.flatMap(([a, b]) => [-0.94, 0.95].map((z) => <Caixa key={`${z}${a}`} s={[((b - a) * DG.w) / Math.cos(inc), 0.2, 0.05]} rd={0.012} torta={0.6} p={[((a + b) / 2) * DG.w, ((a + b) / 2) * DG.h - 0.03, z]} r={[0, 0, inc]} m="metalPintado" c="#3f8f86" o={{ gasto: 1, sob: "#8a5638" }} />))}
    {trilha(-DG.z + 0.07)}{frente ? <>{TR.map(([a, b]) => <React.Fragment key={a}>{trilha(DG.z - 0.03, a ? a * DG.w : -0.15, b * DG.w)}</React.Fragment>)}{Array.from({ length: Math.floor(ate / 5) + 1 }, (_, k) => { const x = (k * 5 + 0.5) * DG.w, y = (k * 5 + 1) * DG.h; return vao && k * 5 >= vao[0] && k * 5 < vao[1] ? null : <Torno key={k} pts={[[0, 0], [0.04, 0], [0.04, 0.05], [0.024, 0.09], [0.034, 0.3], [0.024, 0.5], [0, 0.55]]} rd={0.01} p={[x, y, DG.z - 0.03]} m="madeira" c="#b87848" o={{ gasto: 1 }} />; })}</> : null}
    {/* duas janelinhas de dia na parede, com o vão de pedra */}{[2.2, 6.4].map((x) => { const y = CORR(x) + 0.95; return <group key={x} position={[x, y, -DG.z - 0.03]}><Caixa s={[0.72, 1.15, 0.1]} rd={0.02} p={[0, 0, 0]} m="pedra" c="#f0dab6" o={{ gasto: 0.8 }} /><mesh position={[0, 0, 0.056]}><planeGeometry args={[0.44, 0.88]} /><meshBasicMaterial color="#dff3ff" toneMapped={false} /></mesh><Caixa s={[0.9, 0.09, 0.26]} rd={0.02} torta={0.6} p={[0, -0.6, 0.06]} m="pedra" c="#ecd6b2" o={{ gasto: 0.8 }} />{[-0.09, 0.09].map((q) => <Cano key={q} pts={[[q, -0.44, 0.07], [q, 0.44, 0.07]]} d={0.022} m="ferro" c="#5a5370" />)}</group>; })}
    {/* patamar da porta e o dia lá fora */}<Copias geo={geo("tp15-laje", () => new THREE.BoxGeometry(0.58, 0.1, 0.6))} ms={Array.from({ length: 20 }, (_, i): [V3, V3, number, string] => [[-0.31 - 0.6 * Math.floor(i / 4), -0.05 + 0.006 * rnd(i), -0.72 + 0.62 * (i % 4)], [0, 0, 0], 1, ["#cdb0a4", "#bfa098", "#d8bcae"][i % 3]])} m="pedra" o={{ gasto: 0.8 }} />
    {porta ? <group position={[-3.0, 0, 0]} rotation={[0, PI / 2, 0]}><mesh position={[0, 1.1, -0.02]}><planeGeometry args={[2.4, 3.6]} /><meshBasicMaterial color="#fff3c8" toneMapped={false} /></mesh></group> : null}
    {Array.from({ length: 26 }, (_, i) => { const u = (t * (0.05 + 0.05 * rnd(i * 7)) + rnd(i)) % 1; return <mesh key={i} geometry={GEO.sphM} position={[L * rnd(i * 3), 0.4 + 4.4 * rnd(i * 3) * 0.55 + 2.4 * (1 - u), -0.4 + 1.2 * rnd(i * 7)]} scale={0.013}><meshBasicMaterial color="#ffe6a8" transparent opacity={0.75} toneMapped={false} /></mesh>; })}</>; };
let lM: THREE.Material | undefined; const lustre = () => (lM ??= new THREE.MeshStandardMaterial({ color: "#f2bd84", transparent: true, opacity: 0.28, roughness: 0.25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
/** o dia que entra na escada: sol pela janelinha, claridade da porta de baixo. `porta` 0..1 */
export const LuzEsc: React.FC<{ alvo: V3; porta?: number }> = ({ alvo, porta = 0.4 }) => { const L0 = React.useMemo(() => { const l = new THREE.DirectionalLight("#ffeacb", 3); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = c.bottom = -4; c.right = c.top = 4; c.near = 0.1; c.far = 18; l.shadow.bias = -0.0008; l.shadow.normalBias = 0.03; l.shadow.radius = 4; return l; }, []); L0.intensity = 1.25; L0.position.set(alvo[0] - 3.4, alvo[1] + 5.2, alvo[2] + 5.0); L0.target.position.set(...alvo); L0.target.updateMatrixWorld();
  return <><primitive object={L0} /><primitive object={L0.target} /><pointLight position={[-2.2, 1.5, 0.5]} color="#ffe09a" intensity={15 * porta} distance={9} decay={1.3} /><Ambiente a={{ ceu: "#a9a4bc", meio: "#a89aa4", chao: "#7a5e58", luzes: [[[-1, 0.25, 0.4], [1.2, 1.2], "#ffe7b0", 3], [[0.4, 0.7, 1], [1, 1], "#ffe4cc", 2.4], [[0.6, 0.4, -1], [0.6, 0.9], "#a8c8ff", 1.6]], i: 0.42 }} /></>; };

// ---------------- a pia da cantina ----------------
/** pia de cozinha grande, de inox, embaixo do janelão: altura de adulto (tampo a 0,93). Zero = chão, no meio; a frente em +z */
export const PIA_Y = 0.93;
export const PiaC: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Caixa s={[2.5, 0.8, 0.54]} p={[0, 0.4, 0]} rd={0.02} m="madeiraPintada" c="#ff9a6a" o={{ gasto: 0.6 }} />{[-0.94, -0.32, 0.32, 0.94].map((x) => <React.Fragment key={x}><Caixa s={[0.56, 0.62, 0.02]} p={[x, 0.42, 0.275]} rd={0.012} m="madeiraPintada" c="#ffb184" o={{ gasto: 0.8 }} /><P geo={GEO.sphL} p={[x + 0.2, 0.6, 0.3]} s={0.045} m="latao" c="#ffd65a" /></React.Fragment>)}
  {/* tampo de inox com a cuba aberta */}{[[-0.86, 0, 0.88, 0.62], [0.86, 0, 0.88, 0.62], [0, 0.27, 0.86, 0.08], [0, -0.27, 0.86, 0.08]].map(([x, z, w, d], i) => <Caixa key={i} s={[w, 0.05, d]} p={[x, PIA_Y - 0.025, z]} rd={0.014} m="inox" c="#dfe6ee" />)}<Caixa s={[0.84, 0.02, 0.5]} p={[0, PIA_Y - 0.12, 0]} m="inox" c="#b9c4d4" />
  <Cano pts={[[0.0, PIA_Y, -0.24], [0.0, PIA_Y + 0.34, -0.24], [0.0, PIA_Y + 0.42, -0.14], [0.0, PIA_Y + 0.36, -0.03]]} d={0.04} m="inox" c="#eef3fa" />{[-1, 1].map((k) => <Torno key={k} pts={[[0, 0], [0.03, 0], [0.024, 0.05], [0.045, 0.06], [0.045, 0.08], [0, 0.085]]} p={[k * 0.14, PIA_Y, -0.24]} m="inox" c={k < 0 ? "#ff8a7a" : "#8ac6ff"} />)}</group>;

// ---------------- o laço do centenário ----------------
/** fita vermelha em volta da torre e um laço na frente. Vai dentro da `Torre15` (coordenada do mundo) */
export const LacoTorre: React.FC = () => <><Laco1 /><group position={[152.95, 0, -36.9]} rotation={[0, PI / 2, 0]}><group position={[-150, 0, 33.68]}><Laco1 so /></group></group></>;
const Laco1: React.FC<{ so?: boolean }> = ({ so }) => { const V = { m: "toalha" as const, c: "#ef3f4e" }, E = { m: "toalha" as const, c: "#c92c40" }, y = 5.9; return <>{so ? null : <><Caixa s={[5.62, 0.46, 0.05]} p={[150, y, -33.87]} rd={0.02} {...V} />{[-1, 1].map((k) => <Caixa key={k} s={[0.05, 0.46, 6.0]} p={[150 + k * 2.86, y, -36.9]} rd={0.02} {...V} />)}</>}<group position={[150, y, -33.68]} scale={1.15}>{[-1, 1].map((k) => <React.Fragment key={k}><P geo={GEO.sphL} p={[k * 0.62, 0.2, 0]} r={[0, 0, k * 0.36]} s={[1.15, 0.72, 0.34]} {...V} /><P geo={GEO.sphL} p={[k * 0.66, 0.2, 0.12]} r={[0, 0, k * 0.36]} s={[0.66, 0.34, 0.16]} {...E} /><Caixa s={[0.42, 1.25, 0.06]} p={[k * 0.36, -0.68, 0.02]} r={[0, 0, k * 0.3]} rd={0.03} torta={1.5} {...V} /></React.Fragment>)}<P geo={GEO.sphL} p={[0, 0.06, 0.14]} s={[0.42, 0.46, 0.34]} {...E} /></group></>; };

/** tijolo que cai: `u` = segundos desde que soltou, de `h` m de altura; quica e fica */
export const TijoloCai: React.FC<{ p: V3; h?: number; u: number; s?: number; i?: number }> = ({ p, h = 5, u, s = 1, i = 0 }) => { if (u < 0) return null; const T = Math.sqrt(h / 4.9), y = u < T ? h - 4.9 * u * u : 0.16 * Math.max(0, Math.sin(PI * cl((u - T) / 0.24))), k = Math.min(u, T + 0.24); return <Caixa s={[0.26 * s, 0.12 * s, 0.14 * s]} p={[p[0], p[1] + 0.07 * s + y, p[2]]} r={[k * 5 + i, k * 2, u > T + 0.24 ? 0 : k * 3]} rd={0.014} torta={0.4} m="tijolo" c={["#d9a05a", "#e08a4e", "#e8c07a"][i % 3]} o={{ gasto: 0.8 }} />; };
/** cara de quem desce contando: concentrada, sem susto */
export const ATENTA = (i: number): PoseP => ({ ...F.neutro, o0: 0.88, o1: 0.88, mo: 0, mc: [0.12, 0, 0.2, -0.08, 0.05][i % 5], gy: -0.45, b0: 0.1, b1: 0.1, a0: -0.1, a1: -0.1, sweat: 0, sh: 0.25 });
void ease; void mix;
/** a louça da festa: pratos de cor empilhados, um copo no alto. `n` pratos */
export const PilhaFesta: React.FC<{ p: V3; n?: number; de?: number; bal?: number }> = ({ p, n = 14, de = 0, bal = 0 }) => { const C = ["#f3c64d", "#f08a6c", "#7cc7b8", "#f7efe0", "#9fb7ea", "#e8709a"]; return <group position={p}>{Array.from({ length: n }, (_, i) => <Torno key={i} pts={[[0, 0], [0.075, 0], [0.082, 0.004], [0.118, 0.022], [0.126, 0.026], [0.126, 0.034], [0.114, 0.032], [0.078, 0.014], [0, 0.012]]} rd={0.003} p={[0.016 * (rnd(i * 3.1 + de) - 0.5) + bal * (i / n) ** 1.7, i * 0.0265, 0.016 * (rnd(i * 5.7 + de) - 0.5)]} m="louca" c={C[Math.floor(6 * rnd(i * 4.7 + de))]} />)}<Torno pts={[[0, 0], [0.034, 0], [0.042, 0.1], [0.046, 0.102], [0.038, 0.012], [0, 0.01]]} p={[bal + 0.02, n * 0.0265 + 0.012, 0]} m="louca" c="#ffd9e2" /></group>; };
/** o tênis de quem está longe: três bolas em vez de 100 mil triângulos (o TenisNovo custa isso em qualquer `lod`). Vai em `pes` */
const peLeve = (d: Def): [React.ReactNode, React.ReactNode] => { const k = d.lR / 0.095, P1 = <group scale={k}><TM geo={GEO.sphM} c={d.shoe} p={[0, -0.015, 0.075]} s={[0.21, 0.17, 0.36]} /><TM geo={GEO.sphM} c={d.shoeD} p={[0, -0.075, 0.08]} s={[0.235, 0.075, 0.4]} ol={0.8} /></group>; return [P1, P1]; };
export const pesDe = (d: Def, lod = 1) => (lod < 1 || d.pessoa?.Pe ? undefined : peLeve(d));
/** o `G` da cena 6, com o tênis leve em quem está em `lod` 1 ou 2 */
export const G: typeof G06 = (q) => <G06 pes={pesDe(q.d, q.lod)} {...q} />;
