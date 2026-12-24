// CENA 15 do TP14 · o meio da ponte depois do susto: o sofá, o guindaste parado, a cidade em roda, o vento de verdade; o casaco vestido até o queixo; o furo onde era o parafuso; e a ponte de noite.
// Medida a partir dele: `p15([lado, altura, frente])`. A frente é o leste (o sol); lado + = direita de quem o vê de frente.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, PoseP, World } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { P0, loc } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { Cidade } from "../cidade/Cidade";
import { LUGARES } from "../cidade/lugares/indice";
import { Multidao, Some } from "../cidade/gente";
import * as R from "../cidade/moradores";
import { DUDA, HEROI, LIA } from "../elenco/gente";
import { AVO, GIL, NORA } from "../elenco/adultos";
import { AvoE, GilE, NoraE, Preso, naRoupa } from "../elenco/objetos-adultos";
import { cabecaG } from "../pecas/ferro/chave";
import { Digital } from "../pecas/ferro/robo";
import { Cano, Copias, P, Torno } from "../pecas/formas";
import { veste } from "../pecas/roupa/tecidos";
import { ChapeuPalha } from "../tp2/velhos";
import type { Rua, Saida14 } from "./Ep";
import { CAIO_JOGO } from "./estadio";
import { VERMELHO, VIZINHO14 } from "./lugar04";
import { BENTO_JOGO } from "./lugar07";
import { HEROI_JOGO as EU8 } from "./estadio"; // de domingo em diante o uniforme já secou
import { Est12, Guindaste12, PISTA, ParafusosDela, Sofa12, ZF, ZM, ZT } from "./lugar12";
import { TEO16 } from "./lugar16";
import { Adulto, Gente, L, LuzCara, NaNuca, NasCostas, S, naRua } from "./util14";

// ---------------- onde ----------------
export const X15 = -9;
/** ponto do mundo a partir do meio da roda */
export const p15 = (o: V3): V3 => { const [x, y, z] = loc(X15, ZM, PI / 2, o); return [x, y + PISTA, z]; };
/** alguém em pé em [lado, frente], virado para outro ponto [lado, frente] */
export const em15 = (a: number, f: number, para: [number, number] = [a, f + 9], o: Partial<World> = {}): World => ({ pos: p15([a, 0, f]), ry: PI / 2 + Math.atan2(para[0] - a, para[1] - f), ...o });
export const ELE15: [number, number] = [-0.42, 0], MAE15: [number, number] = [0.42, -0.02];
/** o sofá caiu embaixo do ímã, de costas para o guindaste */
export const SOFA15: V3 = [-3.4, PISTA, ZM];
/** o guindaste parado, as quatro rodas no chão, o ímã com as geladeiras balançando de leve */
export const e15 = (t: number): Est12 => ({ px: 4.2, bal: [0.012 * Math.sin(t * 1.4), 0.01 * Math.cos(t * 1.1)], treme: 0 });
const TODOS = LUGARES.map((l) => l.nome);
type O15 = Omit<Partial<Saida14>, "rua" | "cam" | "nos"> & { em?: V3; r?: number; cara?: number; de?: V3; hora?: number; rua?: Partial<Rua>; guindaste?: boolean; sofa?: boolean; noite?: number };
/** plano na ponte depois do susto. De dia, sol baixo a leste; `noite` 1 = ponte acesa, sem guindaste */
export const na15 = (c: Ctx, cam: Cam, nos: React.ReactNode, { em = p15([0, 0.8, 0]), r = 4, cara = 0.55, de, hora = 7.2, rua, guindaste = true, sofa = true, noite = 0, ...o }: O15 = {}): Saida14 => naRua(cam, <><Some.Provider value={["heroi", "mae", "avo", "lia", "teo", "duda"]}><Cidade cam={cam.p} t={c.t + 40} hora={hora} noite={noite} sem={["passeio", "transito", "vida"]} semGente={TODOS} /></Some.Provider>
  {guindaste && !noite ? <Guindaste12 c={c} cam={cam.p} e={e15(c.t)} ima={{ sem: ["ele", "pombo", "sofa"], balanca: 0.15 }} motorista={false} /> : null}{sofa ? <Sofa12 p={SOFA15} r={[0, -PI / 2, 0]} t={0} /> : null}
  <LuzCara de={de ?? [cam.p[0], cam.p[1] + 1, cam.p[2]]} a={em} c={noite ? "#ffdcae" : "#ffe2c4"} k={cara} />{nos}</>, { hora, boke: 1.7, ao: 0.16, ...o, rua: { sombra: { p: em, r }, ...rua } });

// ---------------- a cidade em roda ----------------
type Da = { id: string; d: Def; de?: React.FC<any>; a?: any; seed: number; em: [number, number]; p?: PoseP };
const PE: PoseP = { h0: "solta", h1: "solta" };
export const RODA15: Da[] = [
  { id: "teo", d: TEO16, seed: 11, em: [-1.35, -0.85] }, { id: "duda", d: DUDA, seed: 61, em: [-0.86, -1.35] }, { id: "bento", d: BENTO_JOGO, seed: 53, em: [-1.98, -0.3] },
  { id: "lia", d: LIA, seed: 4, em: [1.28, -0.9] }, { id: "nora", d: NORA, de: NoraE, a: () => ({ pano: "nada" }), seed: 8, em: [1.05, -1.75] }, { id: "avo", d: AVO, de: AvoE, seed: 3, em: [1.9, -0.45] },
  { id: "caio", d: CAIO_JOGO, seed: 60, em: [0.12, -1.75] }, { id: "vizinho", d: VIZINHO14, seed: 21, em: [-1.62, -1.75] }, { id: "prefeito", d: R.PREFEITO, seed: 33, em: [0.72, -2.55] },
  { id: "carteiro", d: R.CARTEIRO, seed: 35, em: [1.95, -1.75] }, { id: "gil", d: GIL, de: GilE, seed: 9, em: [-0.55, -2.6] }, { id: "padeiro", d: R.PADEIRO, seed: 36, em: [-2.0, -2.6] } ];
/** a roda: `rosto(id, u)` = a cara de cada um · `tira` = quem o plano anima à parte · `n` = quanta gente atrás */
export const Roda15: React.FC<{ c: Ctx; cam: V3; tira?: string[]; so?: string[]; rosto?: (id: string, u: number, i: number) => PoseP; onde?: Record<string, [number, number]>; olha?: [number, number]; q?: number; n?: number; anda?: (u: number) => number }> = ({ c, cam, tira = [], so, rosto = () => F.esperanca, onde = {}, olha = [0, 0.1], q = 700, n = 110, anda }) => <>{RODA15.map((g, i) => { if (tira.includes(g.id) || (so && !so.includes(g.id))) return null; const [a, b] = onde[g.id] ?? g.em, f = (u: number): S => { const s = 1 + (anda?.(u) ?? 0); return { p: P0(PE, g.p ?? {}, { shk: 0 }, rosto(g.id, u, i)), w: em15(a * s, b * s + (s - 1) * -0.2, olha) }; }, r = { c, cam, f, seed: g.seed, q }; return g.de ? <Adulto key={g.id} de={g.de} a={g.a} {...r} /> : <Gente key={g.id} d={g.d} {...r} />; })}
  {n ? <Multidao n={n} t={c.t} cam={cam} v={0.01} perto={0} semente={15} anda={(i) => { const lin = Math.floor(i / 6), col = i % 6; return { p: p15([-2.05 + col * 0.82 + 0.3 * (rnd(i * 3) - 0.5), 0, -3.5 - lin * 0.8 - 0.4 * rnd(i)]), ry: PI / 2 + 0.24 * (rnd(i * 5) - 0.5), fase: 0, anda: 0 }; }} /> : null}</>;

// ---------------- o vento, agora de verdade ----------------
/** chapéus que ninguém segura, folhas e o que mais a rua tiver. `u` = segundos desde que o vento chegou */
const FOLHA = ["#8fcf5a", "#f2b53a", "#ff8a4a", "#d8e070"];
export const Vento15: React.FC<{ u: number; em?: V3; n?: number; chapeus?: number }> = ({ u, em = p15([0, 1.2, -0.4]), n = 46, chapeus = 6 }) => u < 0 ? null : <>
  {Array.from({ length: chapeus }, (_, i) => { const t0 = 0.05 + 0.13 * i, k = Math.max(0, u - t0), x = -2.6 + 0.85 * i, z = -0.5 - 1.6 * rnd(i * 3), a = p15([x + 2.1 * k + 1.6 * k * k, 1.5 + 0.45 * (i % 3) * k + 1.1 * k - 0.3 * k * k + 0.12 * Math.sin(k * 9 + i), z + 1.1 * k]); return k <= 0 || k > 2.6 ? null : <group key={i} position={a} rotation={[2.2 * k + i, 1.7 * k, 5.2 * k + i]} scale={0.27}><ChapeuPalha /></group>; })}
  {FOLHA.map((cor, j) => <Copias key={cor} geo={GEO.sphM} m="folha" c={cor} sh={false} ms={Array.from({ length: Math.ceil(n / 4) }, (_, i) => { const q = i * 4 + j, f = (u * (0.5 + 0.35 * rnd(q)) + rnd(q * 3)) % 1, k = cl(u * 3); return [[em[0] + (rnd(q * 5) - 0.4) * 4 + 0.5 * Math.sin(u * 3 + q), em[1] + (rnd(q * 7) - 0.45) * 2.4 + 0.25 * Math.sin(u * 4 + q * 2), em[2] + 3.2 - 6.4 * f], [u * 7 + q, u * 5 + q, q], [0.06 * k, 0.008 * k, 0.034 * k]] as [V3, V3, V3]; })} />)}</>;
/** o que o vento faz com cada um: topete, ombro, olho */
export const noVento = (t: number, k: number, i = 0): PoseP => ({ tu: 0.9 * k * Math.sin(t * 13 + i * 2) - 0.5 * k, nr: 0.05 * k * Math.sin(t * 5 + i), rol: 0.05 * k + 0.012 * k * Math.sin(t * 7 + i) });

// ---------------- o casaco no corpo ----------------
const LA = "#fff1d6", la = (c: string, uv: [number, number]) => () => veste("toalha", c, { uv, m: 0.12 });
/** ele de casaco: a mesma cara, o casaco vermelho fechado até o queixo. Planos da cintura para cima */
export const EU15: Def = { ...HEROI, id: "heroi-casaco", top: VERMELHO, topD: "#a3121f", legs: "#ff8f2e", hood: false, cord: undefined, segredos: false, nos: false, paint: undefined, girth: HEROI.girth * 1.12, pessoa: { ...HEROI.pessoa!, mangaDe: () => undefined, Gola: () => null, Barra: undefined, Peito: undefined, blusa: undefined, manga: undefined, punho: undefined, comum: undefined, roupa2: { blusa: la(VERMELHO, [1.6, 0.6]), manga: la(VERMELHO, [0.7, 0.3]) as any, punho: la(LA, [0.4, 0.12]), barra: la(LA, [1.4, 0.12]), ribs: [0, 0], dobra: [0.8, 0.8, 0.6], g: 1.25, folga: [1.2, 1.1], semCordao: true } } };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];
/** `fecha` 0..1 = os botões de madeira entram na alça, de baixo para cima; a gola sobe até o queixo */
export const Eu15: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number; fecha?: number; diz?: [number, number] }> = ({ c, cam, f, q = 1700, vida = 1, fecha = 1, diz }) => <><Gente c={c} cam={cam} d={EU15} f={f} seed={1} q={q} vida={vida} diz={diz} />
  <Preso d={EU15} at={L(c, f)} t={c.t} seed={1} vida={vida}>{(j) => { const na = (u: number, a: number, o: number) => v3(naRoupa(EU15, j, u, a, o).p), g = naRoupa(EU15, j, 0.86, 0.62, 0.05); return <>
    <Cano pts={Array.from({ length: 9 }, (_, i) => na(0.04 + 0.108 * i, 0, 0.035))} d={0.1} m="toalha" c={LA} o={{ m: 0.06 }} />
    {([[1.0, 0.075, 0.15], [1.08, 0.02, 0.13]] as const).map(([u, o, d], k) => <Cano key={k} pts={Array.from({ length: 25 }, (_, i) => { const a = 0.12 + (i / 24) * (2 * PI - 0.24), p = naRoupa(EU15, j, Math.min(1, u), a, o + 0.05).p; return [p.x, p.y + (u > 1 ? 0.09 : 0) + 0.02 * (1 - fecha), p.z] as V3; })} d={d} m="toalha" c={LA} o={{ m: 0.06 }} />)}
    {[0.2, 0.44, 0.68].map((u, i) => { const k = sm(0.3 * i, 0.3 * i + 0.3, fecha), a = naRoupa(EU15, j, u, mix(0.34, 0.02, k), 0.1), b = na(u, -0.24, 0.07); return <group key={u}><Cano pts={[na(u, 0.26, 0.06), v3(a.p), b]} d={0.022} m="corda" c="#ffe7b8" /><group position={a.p} quaternion={a.q}><P geo={GEO.capo} r={[0, 0, PI / 2 + 0.1]} s={[0.052, 0.062, 0.052]} m="madeira" c="#d99a55" /></group></group>; })}
    <Digital p={v3(g.p)} q={g.q} s={1.7} /></>; }}</Preso><NaNuca c={c} f={f} d={EU15} abre={0} luz={0} vida={vida} /></>;
/** ele de uniforme, sem o parafuso: ficou o furo, com a beira desfiada. `mais` = o que vai por cima do furo */
export const EuFuro: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number; mais?: (g: { p: THREE.Vector3; q: THREE.Quaternion }, j: any) => React.ReactNode; portinha?: number }> = ({ c, cam, f, q = 1700, vida = 1, mais, portinha = 0 }) => <><Gente c={c} cam={cam} d={EU8} f={f} seed={1} q={q} vida={vida} />
  <NasCostas c={c} f={f} d={EU8} n={0} parafuso={false} vida={vida} filhos={(j) => { const g = naRoupa(EU8, j, 0.52, PI + 0.02, 0.012); return <><Furo15 p={g.p} q={g.q} />{mais?.(g, j)}</>; }} /><NaNuca c={c} f={f} d={EU8} abre={portinha} luz={0} vida={vida} /></>;
export const Furo15: React.FC<{ p: THREE.Vector3; q: THREE.Quaternion; s?: number }> = ({ p, q, s = 1 }) => <group position={p} quaternion={q} scale={s}><mesh renderOrder={2}><circleGeometry args={[0.062, 28]} /><meshBasicMaterial color="#15112a" polygonOffset polygonOffsetFactor={-3} /></mesh><Torno pts={[[0.05, 0], [0.066, 0.006], [0.082, 0.004], [0.088, -0.004], [0.05, -0.006]]} rd={0.003} r={[PI / 2, 0, 0]} m="algodao" c="#0f6f63" />{Array.from({ length: 7 }, (_, i) => { const a = i * 0.9 + 0.3, r = 0.07, l = 0.03 + 0.02 * rnd(i); return <Cano key={i} pts={[[r * Math.cos(a), r * Math.sin(a), 0.006], [(r + l * 0.5) * Math.cos(a + 0.2), (r + l * 0.5) * Math.sin(a + 0.2), 0.018], [(r + l) * Math.cos(a + 0.1), (r + l) * Math.sin(a + 0.1), 0.01]]} d={0.007} m="algodao" c="#5fd6c2" />; })}</group>;

// ---------------- o parafuso do chão ----------------
/** uma cabeça de parafuso da ponte, no asfalto, com a digital preta dela */
export const ParafusoChao: React.FC<{ p: V3; s?: number }> = ({ p, s = 1.7 }) => <group position={p} scale={s}><Torno pts={[[0, 0.0], [0.085, 0.0], [0.085, 0.006], [0, 0.006]]} rd={0.002} m="metalPintado" c="#8d6fa8" /><group position={[0, 0.004, 0]}><P geo={cabecaG()} m="metalPintado" c="#ffc65a" o={{ sob: "#d98a4a", gasto: 1, lasca: 0.3, m: 0.4 }} /></group><Digital p={[0, 0.062, 0]} r={[-PI / 2, 0, 0.4]} s={0.55} /></group>;

// ---------------- a ponte de noite ----------------
/** fileiras de lâmpadas nas duas treliças, para a ponte ler acesa de longe */
export const LuzesPonte: React.FC<{ cam: V3 }> = ({ cam }) => { void cam; return <>{[ZF - 0.14, ZT + 0.14].map((z) => <Copias key={z} geo={GEO.sphL} m={new THREE.MeshBasicMaterial({ color: "#ffe2a0", toneMapped: false })} sh={false} rs={false} ms={Array.from({ length: 41 }, (_, i): [V3, V3, number] => [[-30 + i * 1.5, PISTA + 3.1 + 0.05 * Math.sin(i * 1.7), z], [0, 0, 0], 0.075])} />)}</>; };
export { ParafusosDela };

/** as costas do casaco erguidas até o ombro: o rolo vermelho e a barra creme, com o uniforme aparecendo embaixo. `k` 0..1 = sobe */
export const CasacoErguido: React.FC<{ j: any; k: number }> = ({ j, k }) => <>{([[mix(0.2, 0.97, k), 0.07, 0.3, VERMELHO], [mix(0.1, 0.86, k), 0.1, 0.22, VERMELHO], [mix(0.0, 0.75, k), 0.09, 0.1, LA]] as const).map(([u, o, d, cor], n) => <Cano key={n} pts={Array.from({ length: 21 }, (_, i) => { const a = PI + (i / 20 - 0.5) * 3.6, q = naRoupa(EU8, j, u, a, o).p; return [q.x, q.y + 0.012 * Math.sin(i * 1.9 + n), q.z] as V3; })} d={d} m="toalha" c={cor} o={{ m: 0.06 }} />)}</>;
