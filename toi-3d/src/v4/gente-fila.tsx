// A fila das senhas (cenas 13, 14 e 22): cada um com a sua urgência. Vários de uma vez, vistos de 3 a 20 m. Sem letras.
import React from "react";
import * as THREE from "three";
import { Def, F, M, Pose, PoseP, World, seq, solve } from "./cena-util";
import { P0, mundo } from "./l3-util";
import { TURMA } from "./elenco";
import { PI, V3, add3, ease, mix, rnd, win } from "./num";
import { GEO, Seg, TM, Traco, toonM } from "./malha";
import { Cx } from "./mundo";
import { Vivo } from "./palco";
import { Gente, Saia } from "./coisas-l2";
import { W3 } from "./atuar";
import { Senha } from "./coisas-l4b";
import { corpoTurma } from "../elenco/turma-corpo";
import { vestir as crianca } from "../elenco/rosto/quem";
import { morador } from "../elenco/rosto/povo";
import "../elenco/cabelo";

type O = Omit<Partial<Def>, "face"> & { face?: Partial<Def["face"]> };
/** rosto novo de cada adulto da fila (na arte 2; `src/elenco/rosto/povo`). `vizinho` e `noiva` tiram a cor da sobrancelha e do bigode da ficha: quem deriva deles muda `face.brow` e `face.stache` */
const ADULTO: Record<string, string> = { hsofa: "motorista", noiva: "noiva", padre: "velhinho", capitao: "vizinho", vizinho: "vizinho" };
const GRANDE: Record<string, string[]> = { ela: ["noiva", "varal-ela", "pedalinho"], ele: ["vizinho", "carteiro", "goleiro"] };
const FEITOS = new Map<string, Def>();
/** guardado por nome: a fila é montada a cada quadro, e pessoa nova a cada quadro refaz a cabeça inteira */
const faz = (b: Def, id: string, o: O, chave = id): Def => { let r = FEITOS.get(chave); if (!r) { const d = { ...b, id, pessoa: corpoTurma(b.id), ...o, face: { ...b.face, ...(o.face ?? {}) } } as Def, ela = ["bia", "nina", "cora", "mel", "yuki"].includes(b.id), a = ADULTO[id.replace(/\d+$/, "")] ?? (d.k > 0.57 ? GRANDE[ela ? "ela" : "ele"][Number(chave.match(/\d+/)?.[0] ?? 0) % 3] : undefined);
  FEITOS.set(chave, (r = a ? morador(a, d) : crianca(b.id === "nina" ? "mel" : b.id, d))); } return r; };
/** o do sofá: largo, bigode, vermelho de força */
export const HSOFA = faz(TURMA[1], "hsofa", { k: 0.64, hair: "topo", hairC: "#3a2c24", hairD: "#1f1712", top: "#ffd23f", topD: "#d69c1c", paint: "liso", kind: "shirt", hood: false, cord: undefined, girth: 1.26, legs: "#3b5aa8", face: { stache: "#3a2c24", bw: 0.06, blush: 0.5 } });
export const NOIVA = faz(TURMA[0], "noiva", { k: 0.6, hair: "coque", hairC: "#7a3f22", hairD: "#4a2412", top: "#ffffff", topD: "#dfe3f2", legs: "#ffffff", paint: "liso", shoe: "#ffffff", shoeD: "#dfe3f2", face: { lashes: true, blush: 0.6 } });
export const PADRE = faz(TURMA[9], "padre", { k: 0.6, hair: "topo", hairC: "#cfd4e6", hairD: "#9aa1bd", hood: false, cord: undefined, top: "#3a3558", topD: "#26223e", legs: "#26223e", paint: "liso", kind: "sweater", face: { bags: 0, blush: 0.35, brow: "#aab0c6", nose: 1.2 } });
/** capitão de navio: casaco azul, barba ruiva, quepe branco; os três são iguais (cena 13) */
export const capitao = (n: number) => faz(TURMA[9], `capitao${n}`, { k: 0.63, hair: "topo", hairC: "#c9662e", hairD: "#8a3f18", hood: false, cord: undefined, top: "#2b4bb0", topD: "#1d3380", legs: "#1d3380", paint: "liso", kind: "sweater", girth: 1.12, face: { bags: 0, brow: "#a34c1e", nose: 1.15 } });
/** o vizinho do regador (4.10): aqui de capacete e guarda-chuva */
export const VIZINHO = faz(TURMA[9], "vizinho", { k: 0.62, hair: "topo", hairC: "#d9dce8", hairD: "#a8aec4", hood: false, cord: undefined, kind: "sweater", top: "#ff8a5f", topD: "#d4602f", legs: "#5a6a8f", paint: "listras", face: { stache: "#d9dce8", wr: true, brow: "#b9bfd2" } });
const CORES: [string, string][] = [["#ff8a5f", "#d4602f"], ["#4fb4ff", "#2a7fc4"], ["#ffd23f", "#d69c1c"], ["#7fd06a", "#4f9a3f"], ["#ff9ac0", "#d9608f"], ["#9a7bea", "#6b4ebb"], ["#f4eee0", "#cfc3a8"], ["#e8453b", "#a82a22"]];
/** gente comum da fila: 24 variações da turma, em tamanhos de adulto e de criança */
export const comum = (i: number): Def => { const b = TURMA[(i * 7 + 3) % TURMA.length], [a, d] = CORES[(i * 5 + 1) % CORES.length]; return faz(b, `fila${i % 24}`, { k: 0.48 + 0.16 * rnd(i % 24 + 5), top: a, topD: d, paint: ["liso", "listras", "faixa", "bolinhas"][i % 4], girth: (b.girth ?? 1) * (0.88 + 0.3 * rnd((i % 24) * 3)) }, `fila-${i % 120}`); };

/** sofá de dois lugares: 1,5 × 0,75 × 0,7 m, origem no chão, no centro */
export const Sofa: React.FC<{ p: V3; r?: V3; c?: string; d?: string; s?: number }> = ({ p, r, c = "#ff7f8f", d = "#c94a60", s = 1 }) => (<group position={p} rotation={r} scale={s}><Cx s={[1.42, 0.24, 0.66]} p={[0, 0.24, 0]} c={d} rd={0.05} /><Cx s={[1.42, 0.5, 0.2]} p={[0, 0.52, -0.25]} c={c} rd={0.09} />{[-1, 1].map((k) => <React.Fragment key={k}><Cx s={[0.2, 0.36, 0.7]} p={[k * 0.68, 0.4, 0]} c={c} rd={0.09} /><Cx s={[0.56, 0.17, 0.5]} p={[k * 0.29, 0.42, 0.06]} c={c} rd={0.07} />{[-1, 1].map((q) => <TM key={q} geo={GEO.cyl} c="#7a4a20" p={[k * 0.6, 0.06, q * 0.24]} s={[0.07, 0.13, 0.07]} />)}<TM geo={GEO.sphL} c={d} p={[k * 0.29, 0.6, -0.14]} s={0.045} ol={0.5} /></React.Fragment>)}</group>);
/** barba cheia (coordenadas da cabeça) */
export const Barba: React.FC<{ c: string }> = ({ c }) => (<>{[[-0.3, -0.2, 0.34, 0.2], [0.3, -0.2, 0.34, 0.2], [-0.17, -0.36, 0.4, 0.24], [0.17, -0.36, 0.4, 0.24], [0, -0.44, 0.4, 0.27], [-0.39, -0.04, 0.24, 0.14], [0.39, -0.04, 0.24, 0.14]].map(([x, y, z, s], i) => <TM key={i} geo={GEO.sph} c={c} mk="soft" p={[x, y, z]} s={[s * 1.12, s, s * 0.8]} ol={0.8} />)}</>);
export const QuepeMar: React.FC = () => (<group position={[0, 0.34, 0]} rotation={[-0.08, 0, 0]}><TM geo={GEO.cyl} c="#1d3380" s={[0.98, 0.16, 0.98]} /><TM geo={GEO.cyl} c="#ffd23f" p={[0, -0.03, 0]} s={[1.0, 0.04, 1.0]} noOl /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[0, 0.14, 0]} s={[1.2, 0.24, 1.2]} /><TM geo={GEO.sph} c="#1d2550" p={[0, -0.05, 0.46]} r={[0.25, 0, 0]} s={[0.72, 0.05, 0.4]} /><TM geo={GEO.sphL} c="#ffd23f" p={[0, 0.06, 0.52]} s={[0.15, 0.15, 0.06]} ol={0.6} /></group>);
export const CapaceteObra: React.FC<{ c?: string }> = ({ c = "#ffd23f" }) => (<group position={[0, 0.2, 0]} rotation={[-0.1, 0, 0]}><TM geo={GEO.hemi} c={c} s={[1.16, 0.96, 1.2]} /><TM geo={GEO.sph} c={c} p={[0, 0.02, 0.12]} s={[1.28, 0.08, 1.5]} /><TM geo={GEO.capo} c="#e0a81a" p={[0, 0.45, 0]} r={[PI / 2, 0, 0]} s={[0.12, 0.4, 0.09]} /></group>);
/** véu de noiva com três flores (coordenadas da cabeça) */
export const Veu: React.FC<{ bal?: number }> = ({ bal = 0 }) => (<><mesh geometry={GEO.hemi} material={toonM("#ffffff", "skin", undefined, { op: 0.62, side: THREE.DoubleSide })} position={[0, 0.14, -0.1]} rotation={[-0.5 + bal, 0, 0]} scale={[1.42, 1.0, 1.7]} /><TM geo={GEO.cone} c="#ffffff" mat={toonM("#ffffff", "skin", undefined, { op: 0.62, side: THREE.DoubleSide })} p={[0, -0.36, -0.56]} r={[-0.2 + bal, 0, 0]} s={[1.3, 1.5, 0.5]} noOl />{[[-0.26, "#ff9ac0"], [0, "#ffd23f"], [0.26, "#ff9ac0"]].map(([x, c], i) => <TM key={i} geo={GEO.sph} c={c as string} p={[x as number, 0.5 - 0.35 * Math.abs(x as number), 0.2]} s={0.17} ol={0.8} />)}</>);
/** guarda-chuva: origem na mão; `abre` 0 fechado .. 1 aberto */
export const GuardaChuva: React.FC<{ abre: number; c?: string; c2?: string; s?: number }> = ({ abre, c = "#4f7df0", c2 = "#ffffff", s = 1 }) => { const R = mix(0.1, 0.62, abre), H = mix(0.62, 0.3, abre); return (<group scale={s}><Seg a={[0, -0.22, 0]} b={[0, 0.98, 0]} r={0.014} c="#8a5a34" /><TM geo={GEO.torF} c="#8a5a34" p={[0.05, -0.23, 0]} s={0.1} />{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * PI * 2, b = ((i + 1) / 8) * PI * 2; const pt = (q: number, r: number, y: number): V3 => [Math.cos(q) * r, y, Math.sin(q) * r]; return <React.Fragment key={i}><Gomo a={pt(a, R, 0.95 - H)} b={pt(b, R, 0.95 - H)} t={[0, 0.95, 0]} m={pt((a + b) / 2, R * 0.72, 0.95 - H * 0.34)} c={i % 2 ? c2 : c} /><TM geo={GEO.sphL} c={c} p={pt(a, R, 0.95 - H)} s={0.03} ol={0.5} /></React.Fragment>; })}</group>); };
/** gomo de pano: triângulo curvo feito de tiras */
const Gomo: React.FC<{ a: V3; b: V3; t: V3; m: V3; c: string }> = ({ a, b, t, m, c }) => { const g = React.useMemo(() => new THREE.BufferGeometry(), []); const N = 8, P: number[] = [], I: number[] = []; for (let i = 0; i <= N; i++) { const u = i / N, f = Math.sin((u * PI) / 2), y = 1 - Math.cos((u * PI) / 2); for (const e of [a, b]) P.push(mix(t[0], e[0], f), mix(t[1], e[1], y), mix(t[2], e[2], f)); if (i < N) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } void m; g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); g.computeBoundingSphere(); return <mesh geometry={g} material={toonM(c, "soft", undefined, { side: THREE.DoubleSide })} castShadow />; };
/** cacho de balões presos num ponto `p` (mundo); cor e lugar fixos por índice */
export const CachoBaloes: React.FC<{ p: V3; n?: number; alto?: number; r?: number; s?: number; t: number; seed?: number }> = ({ p, n = 16, alto = 1.3, r = 0.55, s = 0.34, t, seed = 1 }) => (<Traco.Provider value={0.008}>{Array.from({ length: n }, (_, i) => { const a = i * 2.4 + seed, R = r * Math.sqrt((i + 0.6) / n), y = alto + 0.62 * r * (1 - (R / r) ** 2) + 0.16 * rnd(i + seed) + 0.03 * Math.sin(t * 1.7 + i), q: V3 = [p[0] + Math.cos(a) * R + 0.03 * Math.sin(t * 1.3 + i), p[1] + y, p[2] + Math.sin(a) * R * 0.8]; return <React.Fragment key={i}><Seg a={p} b={[q[0], q[1] - 0.5 * s, q[2]]} r={0.004} c="#ffffff" ol={0.4} /><TM geo={GEO.sph} c={["#ff5f6d", "#ffd23f", "#4fb4ff", "#5fd06a", "#ff9ac0", "#9a7bea"][i % 6]} mk="skin" p={q} s={[s, s * 1.18, s]} /></React.Fragment>; })}</Traco.Provider>);

/** bate palma: `f` por segundo; 0 = mãos paradas em frente ao peito */
export const palma = (u: number, f = 3.4, fase = 0): PoseP => { const a = Math.abs(Math.sin(PI * (u * f + fase))); return { m0: [-0.4 + 0.34 * a, 0.02, 0.62], m1: [-0.4 + 0.34 * a, 0.02, 0.62], h0: "aberta", h1: "aberta" }; };
export type Quem = "sofa" | "sofa2" | "noiva" | "capitao" | "capitao2" | "padre" | "vizinho" | "comum";
/** um da fila, no lugar `x, z`, virado para `olha`. `clap` = instante em que ele entra na palma (∞ = não bate) */
export const DaFila: React.FC<{ quem: Quem; i: number; x: number; z: number; y?: number; olha: [number, number]; t: number; tt: number; clap?: number; para?: number; cam: V3; lod?: number; cara?: PoseP; q?: number; /** número da senha, presa na barriga */ senha?: string }> = ({ quem, i, x, z, y = 0, olha, t, tt, clap = 1e9, para = 1e9, cam, lod = 1, cara, q = 256, senha }) => {
  const ry = Math.atan2(olha[0] - x, olha[1] - z), bate = tt > clap && tt < para, carrega = quem === "sofa" || quem === "sofa2";
  const d = quem === "comum" ? comum(i) : { sofa: HSOFA, sofa2: HSOFA, noiva: NOIVA, capitao: capitao(0), capitao2: capitao(1), padre: PADRE, vizinho: VIZINHO }[quem];
  const f0: PoseP = [F.sorriso, F.esperanca, F.neutro, F.alegre, F.esperanca][i % 5];
  const at = (u: number): { p: Pose; w: World } => { const b = u - (T0 + clap), p = P0(cara ?? f0, { np: -0.06, ...(quem === "vizinho" ? { m1: [0.12, -0.05, 0.42], h1: "punho" } : quem === "noiva" ? { m0: [-0.34, -0.25, 0.55], m1: [-0.34, -0.25, 0.55], h0: "punho", h1: "punho" } : carrega ? { m0: [0.3, 0.95, 0.05], m1: [0.3, 0.95, 0.05], h0: "aberta", h1: "aberta", ...F.forca, vein: 0, blush: 0.7, ag: 0.12 + 0.05 * Math.sin(u * 5), nk: -0.06 } : {}) } as PoseP); if (bate && !carrega && quem !== "vizinho" && quem !== "padre") Object.assign(p, F.alegre, palma(b, 3.4), { y: 0.03 * Math.abs(Math.sin(PI * 3.4 * b)) }); return { p, w: { pos: [x, y + (quem === "padre" ? 0.34 + 0.05 * Math.sin(u * 1.9) : 0), z], ry } }; }, T0 = t - tt;
  const s = at(t), k = d.k, topo = k * 2.35, cap = quem === "capitao" || quem === "capitao2";
  const mao = quem === "vizinho" || quem === "padre" ? mundo(solve(d, s.p, s.w), 1) : null;
  const js = senha ? solve(d, s.p, s.w) : null, papel = js ? W3(js, quem === "noiva" ? new THREE.Vector3(0, 0.56, 0.74) : js.pel.clone().lerp(js.neck, 0.36).add(new THREE.Vector3(0, 0, quem === "padre" ? 0.42 : 0.43 * d.girth * d.depth + 0.09).applyQuaternion(js.qc))) : null;
  const corpo = quem === "noiva" ? (j: any) => <><Saia d={d} j={j} c="#ffffff" bainha={1.02} larg={0.86} /><TM geo={GEO.sph} c="#ff9ac0" p={[0, 0.98, 0.52]} s={0.3} /><TM geo={GEO.sph} c="#ffd23f" p={[0.14, 1.06, 0.5]} s={0.2} /><TM geo={GEO.sph} c="#ffffff" p={[-0.13, 1.07, 0.52]} s={0.2} /></> : quem === "padre" ? (j: any) => <Saia d={d} j={j} c="#3a3558" bainha={1.0} larg={0.52} /> : undefined;
  const cabeca = quem === "noiva" ? <Veu bal={0.05 * Math.sin(t * 2)} /> : cap ? <><Barba c="#c9662e" /><QuepeMar /></> : quem === "vizinho" ? <CapaceteObra /> : undefined;
  return (<><Gente d={d} at={at} t={t} t0={T0} cam={cam} lod={lod as any} q={q} seed={i} semMola corpo={corpo} cabeca={cabeca} />
    {carrega ? <Traco.Provider value={0.012}><group rotation={[0, ry, 0]} position={[x, y + topo - 0.03 + 0.01 * Math.sin(t * 5), z]}><Sofa p={[0, 0, 0]} r={[0, 0.06, 0.03 * Math.sin(t * 2.3)]} />{quem === "sofa2" ? <Sofa p={[0.05, 0.74, 0]} r={[0, -0.12, 0.05 * Math.sin(t * 2.3 + 0.5)]} c="#5fd8c2" d="#2aa08b" /> : null}</group></Traco.Provider> : null}
    {papel ? <group position={papel} rotation={[0, ry, 0]}><Senha n={senha!} r={[quem === "noiva" ? -0.32 : -0.1, 0, 0.07 * Math.sin(i * 5 + 1)]} s={2.1} /></group> : null}
    {quem === "padre" && mao ? <CachoBaloes p={add3(s.w.pos, [0, k * 1.62, 0])} n={22} alto={0.95} r={0.7} s={0.36} t={t} /> : null}</>);
};
void seq; void M; void ease; void win; void Vivo;
