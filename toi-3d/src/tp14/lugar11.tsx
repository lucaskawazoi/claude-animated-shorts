// CENA 11 do TP14 · o menino pequeno da caixa, a risada da ponte, a mãe onze anos mais nova, o manual sem letra, a noite debaixo da ponte e a porta no sol.
// A cena 13 reusa: `MeninoCaixa` (com `jeito` do rosto e `bracos`), `RISADA` (a risada que acordou os patos) e `CaixaMenino`.
import React from "react";
import * as THREE from "three";
import type { Ctx } from "../v4/palco";
import { Def, F, Pessoa, PoseP, World } from "../v4/atuar";
import { PI, V3 } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { Raio } from "../v4/ator";
import { P0 } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { ROSTOS } from "../elenco/rosto/heroi";
import { arregala, proprio, type Rosto } from "../elenco/rosto/traco";
import { Couro, Tufo, cascoG, linhaCurta, pele } from "../elenco/cabelo/topo";
import { veste } from "../pecas/roupa/tecidos";
import type { Roupa2 } from "../pecas/roupa/Corpo";
import { Torno } from "../pecas/formas";
import { ParafusoCostas, PortinhaNova } from "../pecas/ferro/robo";
import { Preso, mira, naRoupa } from "../elenco/objetos-adultos";
import { Gente, L, S } from "./util14";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];

// ================= O MENINO PEQUENO DA CAIXA =================
// 52 cm: a cara dele com o olho maior e mais embaixo, uns fiapos e o raio que ainda não pegou firmeza, e o macacão da ponte cortado para caber.
const LAR = "#ff9226", AMA = "#ffcf3d", A = ROSTOS.A;
const BR: Rosto = { ...A, rubor: [0.66, 0.2, 0.12, 0.07, 0.34], olho: { ...A.olho, th: 0.33, y: 0.066, w: 0.118, h: 0.066, ci: -0.05, co: -0.075, irx: 0.094, iry: 0.138, iy: 0.012, lc: 0.034 }, sobr: { ...A.sobr, l: 0.13, g: [0.034, 0.04, 0.018], y: -0.17, d: { y: -0.196, arco: 0.032, cai: -0.05 } }, boca: { ...A.boca, w: 0.74, lw: 0.028 } };
const PR = proprio(BR), abreO = arregala(BR);
type Fiapo = [[number, number, number][], number];
const FIAPOS: Fiapo[] = [[[[-0.34, 0.98, -0.02], [-0.5, 1.02, 0.06], [-0.78, 0.98, 0.11]], 0.13], [[[0.3, 1.02, -0.02], [0.55, 1.08, 0.07], [0.95, 1.02, 0.12]], 0.13], [[[-0.05, 0.98, -0.01], [-0.1, 0.92, 0.06], [-0.2, 0.74, 0.05]], 0.11], [[[2.6, 1.05, -0.02], [2.5, 0.96, 0.07], [2.4, 0.72, 0.12]], 0.14], [[[-2.6, 0.9, -0.02], [-2.5, 0.8, 0.06], [-2.4, 0.56, 0.1]], 0.13]];
const CabeloMenino: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod, gira = 0 }) => { const s = pele(MENINO), c = MENINO.hairC, bal: V3 = [sx * 0.14, 0.035 * tu, sz * 0.12]; return (<><Couro g={cascoG("menino", s, { polo: [PI, 0.95], linha: linhaCurta({ testa: 0.9, costeleta: 0.1, nuca: -0.42 }), n: 18, alto: 0.022, relevo: 0.012, ponta: 0.12, sem: 5 })} c={c} lod={lod} />
  {FIAPOS.map(([q, w], i) => <Tufo key={i} S={s} P={q} w={w} th={0.05} c={c} lod={lod} ponta="cheia" ol={0.7} bal={bal} />)}
  <group rotation={[0, gira, 0]}><Raio p={[0.0, 0.5, 0.16]} r={[-0.08 + sz * 0.5, 0, -0.16 - sx * 0.6]} s={0.98} c={c} b={0.35 + sx * 1.4 - 0.4 * tu} /></group></>); };
const PeMenino: NonNullable<Pessoa["Pe"]> = () => <><TM geo={GEO.sph} c={AMA} p={[0, -0.005, 0.045]} s={[0.115, 0.082, 0.155]} ol={0.8} /><TM geo={GEO.sph} c="#fff4dc" p={[0, -0.05, 0.05]} s={[0.118, 0.034, 0.16]} noOl /></>;
const brim = (u: number, v: number) => () => veste("brim", LAR, { uv: [u, v] });
const ROUPA_M: Roupa2 = { blusa: brim(0.8, 0.4), manga: brim(0.3, 0.3), perna: brim(0.3, 0.3), punho: () => veste("malha", AMA, { uv: [0.3, 0.1] }), ribs: [0, 14], g: 0.8, dobra: [0.6, 0.6, 0.6], semCordao: true };
const PESSOA_M: Pessoa = { ...HEROI.pessoa!, mangaDe: () => undefined, Cabelo: CabeloMenino, Pe: PeMenino, Gola: undefined, Barra: undefined, Peito: undefined, blusa: undefined, manga: undefined, punho: undefined, perna: undefined, comum: undefined, roupa2: ROUPA_M };
export const MENINO: Def = { ...HEROI, pessoa: PESSOA_M, id: "menino-caixa", k: 0.3, leg: 0.2, foot: 0.09, torso: 0.46, sh: 0.2, hip: 0.1, arm: 0.5, aR: 0.07, lR: 0.088, girth: 0.62, depth: 0.82, hand: 1.0, hood: false, kind: "pj", cord: undefined, segredos: false, nos: false, paint: undefined, top: LAR, topD: AMA, legs: LAR, shoe: AMA, shoeD: AMA,
  face: { ...HEROI.face, plaster: false, proprio: { jeito: (f) => PR.jeito(f), olhos: (g, d, f, t, s) => proprio(abreO(f as Parameters<typeof abreO>[0])).olhos(g, d, f, t, s), boca: (...a) => PR.boca(...a) } } };

const BRACOS = { cruzados: { m0: [-0.78, -0.36, 0.56], m1: [-0.68, -0.52, 0.66], h0: "punho", h1: "punho", e0: 0.35, e1: 0.35, cp: -0.08 }, soltos: { m0: [0.18, -0.86, 0.12], m1: [0.18, -0.86, 0.12], h0: "solta", h1: "solta" }, segura: { m0: [-0.3, -0.2, 0.75], m1: [-0.3, -0.1, 0.75], h0: "punho", h1: "punho" }, colo: { m0: [0.4, 0.3, 0.7], m1: [0.4, 0.3, 0.7], h0: "aberta", h1: "aberta" } } satisfies Record<string, PoseP>;
export type Bracos = keyof typeof BRACOS | PoseP;
/** a carinha dele: sério de quem já decidiu */
export const JEITO_M = {
  /** «Não.»: o olho a meio, uma sobrancelha em cima, o bico */
  nao: { ...F.neutro, o0: 0.74, o1: 0.8, a0: -0.42, a1: -0.42, b0: -0.16, b1: 0.1, mc: -0.5, mw: 0.42, lb: 0.1, blush: 0.4, np: -0.08, tu: 0.3 },
  curioso: { ...F.neutro, o0: 1.12, o1: 1.12, b0: 0.4, b1: 0.5, mc: 0.15, mw: 0.34, blush: 0.35, tu: 0.2 },
  acorda: { ...F.neutro, o0: 0, o1: 0.95, b0: 0, b1: 0.4, mc: 0, mw: 0.34, blush: 0.35, tu: -0.3 },
  dorme: { ...F.dormindo, mo: 0, mw: 0.3, mc: 0.2, blush: 0.4, tu: -0.5 },
  mole: { ...F.neutro, o0: 0.62, o1: 0.62, a0: 0.2, a1: 0.2, b0: 0.1, b1: 0.1, mc: 0.5, mw: 0.42, blush: 0.6, tu: -0.2 },
} satisfies Record<string, PoseP>;
/** o menino num ponto do mundo (chão, palha, colo): rosto + braços */
export const menino = (w: World, jeito: PoseP = JEITO_M.nao, bracos: Bracos = "cruzados", mais: PoseP = {}): S => ({ p: P0(typeof bracos === "string" ? (BRACOS[bracos] as PoseP) : bracos, jeito, mais), w });
const BOTOES = [0.74, 0.44];
/** O MENINO PEQUENO DA CAIXA (52 cm). `f` dá pose e lugar, em segundos do plano (monte com `menino(w, jeito, bracos)`). Leva a portinha da nuca, o parafuso das costas e os botões de latão */
export const MeninoCaixa: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number; diz?: [number, number]; luz?: number; porta?: number }> = ({ c, cam, f, q = 1500, vida = 1, diz, luz = 0.6, porta = 0.03 }) => (<><Gente c={c} cam={cam} d={MENINO} f={f} seed={1} q={q} vida={vida} diz={diz} />
  <Preso d={MENINO} at={L(c, f)} t={c.t} seed={1} vida={vida}>{(j) => { const v = V(-0.42, -0.02, -0.9).normalize(), g = naRoupa(MENINO, j, 0.55, PI, 0.02); return <>
    <group position={v.clone().multiplyScalar(0.55).applyQuaternion(j.qh).add(j.head)} quaternion={j.qh.clone().multiply(mira(v))}><PortinhaNova s={0.16} abre={porta} luz={luz} /></group>
    <ParafusoCostas p={v3(g.p)} q={g.q} s={1.9} semRemendo />
    {BOTOES.map((u) => { const k = naRoupa(MENINO, j, u, 0, 0.045); return <group key={u} position={k.p} quaternion={k.q}><Torno pts={[[0, 0], [0.034, 0], [0.038, 0.006], [0.034, 0.014], [0.026, 0.01], [0, 0.01]]} rd={0.002} r={[PI / 2, 0, 0]} m="latao" c="#ffcf4a" /></group>; })}</>; }}</Preso></>);
