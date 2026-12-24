// Peças e gente dos blocos S7 (o fiscal que vê a própria avó), S9 (a chave da cidade) e S10 (ele volta pelo menor da escola): o fiscal, a avó dele, o pequeno, o molho de chaves, a prancheta, o cadeado e a tela do campinho.
import React from "react";
import * as THREE from "three";
import type { Def, Hand } from "../v4/atuar";
import { GEO } from "../v4/malha";
import { PI, V3, rnd } from "../v4/num";
import { Caixa, Cano, Copias, P, geo } from "../pecas/formas";
import { Fixas, canoG, entre, juntaS, matC } from "../pecas/campo/uteis";
import { ChineloAvo } from "../pecas/quarto/mesinha";
import { PASSANTES } from "../cidade/moradores";
import { TURMA } from "../elenco/gente";
import { VOZINHA, visto } from "./gente5";
import { TM } from "./prim5";

const BIG = "#5a3220";
/** o fiscal: grande, careca de brilhar, bigode de vassoura, sobrancelha de lagarta, colete refletivo (vem do `p3` do guarda-roupa) */
export const FISCAL: Def = { ...PASSANTES[3], id: "m-p3-fiscal", k: 0.66, leg: 0.86, torso: 1.02, sh: 0.4, arm: 0.98, aR: 0.104, lR: 0.122, girth: 1.3, depth: 0.95, hand: 1.12, kind: "shirt", paint: "liso", top: "#5b7fd0", topD: "#3a57a0", legs: "#6b5238", shoe: "#3b2a20", shoeD: "#241812", hood: false, cord: undefined, hair: "nenhum" as any, hairC: BIG, hairD: "#38200f", glasses: undefined, face: { ...PASSANTES[3].face, stache: BIG, brow: BIG, bw: 0.066, bl: 0.2, nose: 1.35, bags: 0, blush: 0.55 }, pessoa: PASSANTES[3].pessoa ? { ...PASSANTES[3].pessoa, Cabelo: () => null } : undefined };
/** a avó DELE no seu moletom: coque lilás, a mesma sobrancelha de lagarta, óculos na ponta do nariz */
export const VO_FISCAL: Def = visto({ ...VOZINHA, id: "vo-fiscal", hairC: "#e6def4", hairD: "#b3a5d4", glasses: undefined, face: { ...VOZINHA.face, brow: "#8d7fae", bw: 0.06, bl: 0.19, blush: 0.8 } });
/** o menor da escola, o mesmo do pátio (S3k): o último da TURMA em altura, com a mochila maior que ele (`p1` do guarda-roupa) */
export const MENOR: Def = { ...TURMA[8], id: "p1-yuki", k: TURMA[8].k * 0.68, headK: 1.12, face: { ...TURMA[8].face, gap: true, blush: 0.7 } };

/** os óculos de meia-lua na ponta do nariz (espaço da cabeça). `cai` 0..1 = escorregam mais um dedo */
export const OculosPonta: React.FC<{ cai?: number }> = ({ cai = 0 }) => <group position={[0, -0.115 - 0.035 * cai, 0.5]} rotation={[-0.12, 0, 0]}>{[-1, 1].map((s) => <group key={s}><TM geo={GEO.torF} c="#d9a441" m="latao" p={[s * 0.135, 0, 0]} r={[0, s * 0.24, 0]} s={[0.2, 0.15, 0.22]} ol={0.5} /><Cano pts={[[s * 0.23, 0.02, -0.02], [s * 0.37, 0.06, -0.16], [s * 0.45, 0.09, -0.4]]} d={0.014} m="latao" c="#d9a441" /></group>)}<Cano pts={[[-0.04, 0.02, 0.012], [0, 0.034, 0.02], [0.04, 0.02, 0.012]]} d={0.015} m="latao" c="#d9a441" /></group>;
/** o tufo de menino que o chapéu escondia. `u` = quanto está em pé (0 colado, 1 de pé, passa de 1 no balanço) */
export const Tufo: React.FC<{ u: number }> = ({ u }) => <group position={[0.02, 0.47, 0.04]} rotation={[1.25 * (1 - u), 0, 0]}>{[-0.32, 0, 0.36].map((a, i) => <TM key={i} geo={GEO.capo} c={BIG} p={[0.07 * Math.sin(a), 0.085, 0]} r={[0, 0, -a]} s={[0.055, 0.17 - 0.03 * Math.abs(i - 1), 0.05]} ol={0.6} />)}</group>;

const chaveG = (v: number) => geo(`sr-chavinha${v}`, () => juntaS([[new THREE.TorusGeometry(0.019, 0.0055, 8, 20), 0, -0.019, 0], [new THREE.CylinderGeometry(0.0052, 0.0052, 0.066, 8), 0, -0.07, 0], ...[0, 1, 2].slice(0, 2 + (v % 2)).map((i) => [new THREE.BoxGeometry(0.018 - 0.004 * ((i + v) % 2), 0.008, 0.005), 0.011, -0.079 - 0.011 * i, 0] as [THREE.BufferGeometry, number, number, number]), [new THREE.BoxGeometry(0.012, 0.012, 0.007), 0, -0.04, 0]]));
/** uma chave solta: argola em cima, dentes para baixo, 0,11 m */
export const Chavinha: React.FC<{ p?: V3; r?: V3; s?: number; v?: number; c?: string }> = ({ p, r, s = 1, v = 0, c = "#f0b83a" }) => <P geo={chaveG(v)} p={p} r={r} s={s} m="latao" c={c} traco={0.3} />;
const N = 38, RAIOS = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, a = i * 2.39996, q = Math.sqrt(1 - y * y), d = new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a)), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 1.7))); return { d, r: [e.x, e.y, e.z] as V3 }; });
/** o molho de chaves do tamanho de um repolho: 38 chaves em volta de uma argola. `bate` 0..1 = tilinta */
export const Molho: React.FC<{ p: V3; r?: V3; s?: number; t: number; bate?: number }> = ({ p, r, s = 1, t, bate = 0 }) => <group position={p} rotation={r} scale={s}><P geo={GEO.torF} p={[0, 0.045, 0]} s={[0.15, 0.15, 0.24]} m="aluminio" c="#d5dbe6" traco={0.3} />{[0, 1].map((v) => <Copias key={v} geo={chaveG(v)} m="latao" ms={RAIOS.filter((_, i) => i % 2 === v).map(({ d, r: q }, i) => { const b = bate * 0.22 * Math.sin(t * 34 + i * 2.1), k = 0.045 + 0.012 * rnd(i * 3 + v); return [[d.x * k, d.y * k, d.z * k], [q[0] + b, q[1], q[2] + b * 0.7], 1.05 + 0.25 * rnd(i * 5 + v), ["#f0b83a", "#d5dbe6", "#e08a3c", "#f7d774"][(i + v) % 4]] as [V3, V3, number, string]; })} />)}</group>;
/** a prancheta com a lista de tudo o que ele trancou: só risquinho */
export const Prancheta5: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.25, 0.34, 0.012]} m="madeira" c="#b5773f" o={{ gasto: 0.8 }} rd={0.012} traco={0.4} /><Caixa s={[0.21, 0.28, 0.004]} p={[0, -0.012, 0.009]} m="papel" c="#fffaf0" rd={0.002} /><Caixa s={[0.1, 0.034, 0.022]} p={[0, 0.15, 0.012]} m="aluminio" c="#cfd6e2" rd={0.006} traco={0.3} />{Array.from({ length: 6 }, (_, i) => <React.Fragment key={i}><Caixa s={[0.12 - 0.03 * rnd(i), 0.007, 0.002]} p={[0.022, 0.09 - 0.036 * i, 0.012]} m="papel" c="#8f8aa8" /><Caixa s={[0.018, 0.018, 0.002]} p={[-0.075, 0.09 - 0.036 * i, 0.012]} m="papel" c={i === 5 ? "#e8453b" : "#4fae52"} /></React.Fragment>)}</group>;
/** cadeado de latão, 0,17 m de largura no tamanho 1. `abre` 1 = arco solto, 0 = TOC */
export const Cadeado: React.FC<{ p: V3; r?: V3; s?: number; abre?: number }> = ({ p, r, s = 1, abre = 0 }) => { const R = 0.052; return <group position={p} rotation={r} scale={s}><group position={[0, 0.045 * abre, 0]} rotation={[0, 0.5 * abre, 0]}><Cano pts={[[-R, -0.02, 0], [-R, 0.07, 0], [-R * 0.72, 0.115, 0], [0, 0.133, 0], [R * 0.72, 0.115, 0], [R, 0.07, 0], [R, -0.02 + 0.03 * abre, 0]]} d={0.022} m="inox" c="#e6ebf4" traco={0.4} /></group><Caixa s={[0.17, 0.135, 0.062]} p={[0, -0.06, 0]} rd={0.018} m="latao" c="#e9b03c" o={{ gasto: 0.9 }} traco={0.5} />{[-0.025, -0.095].map((y) => <Caixa key={y} s={[0.158, 0.01, 0.066]} p={[0, y, 0]} rd={0.003} m="latao" c="#b57f24" />)}<P geo={GEO.sphL} p={[0, -0.052, 0.031]} s={[0.026, 0.026, 0.006]} m="liso" c="#241d2e" sh={false} /><Caixa s={[0.009, 0.03, 0.004]} p={[0, -0.072, 0.032]} m="liso" c="#241d2e" sh={false} /></group>; };
/** tela de arame em losango, L×H, com moldura; zero no chão, no meio */
export const TelaArame: React.FC<{ p?: V3; L: number; H: number; passo?: number }> = ({ p, L, H, passo = 0.15 }) => { const l = React.useMemo(() => { const o: { m: THREE.Matrix4 }[] = []; for (const s of [-1, 1]) for (let c = -H; c < L; c += passo) { const a = Math.max(0, c), b = Math.min(L, c + H); if (b - a < 0.03) continue; const X = (x: number) => (s > 0 ? x : L - x) - L / 2; o.push({ m: entre([X(a), a - c, 0.004 * s], [X(b), b - c, -0.004 * s], 0.011) }); } return o; }, [L, H, passo]); return <group position={p}><Fixas geo={canoG()} l={l} m={matC("aluminio", "#dfe6f0", { gasto: 0.5 })} />{[-1, 1].map((s) => <Cano key={s} pts={[[(s * L) / 2, 0, 0], [(s * L) / 2, H, 0]]} reto d={0.07} m="metalPintado" c="#3f9d8f" o={{ gasto: 1, lasca: 0.4 }} traco={0.3} />)}{[0.04, H].map((y) => <Cano key={y} pts={[[-L / 2, y, 0], [L / 2, y, 0]]} reto d={0.055} m="metalPintado" c="#3f9d8f" o={{ gasto: 1, lasca: 0.4 }} traco={0.3} />)}</group>; };
/** o pé da avó: meia grossa e o chinelo de dedo. Origem no tornozelo, ponta em +z */
export const PeAvo: React.FC = () => <group><TM geo={GEO.sph} c="#ffd7e4" m="malha" p={[0, -0.02, 0.07]} s={[0.21, 0.17, 0.36]} /><TM geo={GEO.sph} c="#ffd7e4" m="malha" p={[0, 0.05, -0.01]} s={[0.2, 0.22, 0.2]} ol={0.5} /><group position={[0, -0.085, 0.09]} rotation={[0, 0, PI]}><ChineloAvo r={[PI / 2, 0, 0]} s={0.56} /></group></group>;
export type { Hand };
