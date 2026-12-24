// CENA 11 do TP14 · o menino pequeno da caixa, a risada da ponte, a mãe onze anos mais nova, o manual sem letra, a noite debaixo da ponte e a porta no sol.
// A cena 13 reusa: `MeninoCaixa` (com `jeito` do rosto e `bracos`), `RISADA` (a risada que acordou os patos), `CaixaMenino` e `noColo`.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, Pessoa, PoseP, World, seq, soma } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { emis } from "../v4/coisas";
import { GEO, TM, Traco, desenho } from "../v4/malha";
import { Raio } from "../v4/ator";
import { Sol } from "../v4/luz";
import { Arbusto, Arvore, Ceu, NuvemFofa } from "../v4/mundo";
import { P0, W, loc } from "../v4/util-l2";
import { Multidao } from "../cidade/gente";
import { MAE } from "../elenco/adultos";
import { HEROI } from "../elenco/gente";
import { pulso } from "../elenco/jeito";
import { PIVO } from "../elenco/mae";
import { ROSTOS } from "../elenco/rosto/heroi";
import { arregala, proprio, type Rosto } from "../elenco/rosto/traco";
import { Couro, Tufo, cascoG, linhaCurta, pele } from "../elenco/cabelo/topo";
import { Mae, Preso, mira, naRoupa } from "../elenco/objetos-adultos";
import { NaMao } from "../pecas/arte";
import { Ambiente } from "../pecas/luz";
import { Ave, PATO } from "../pecas/bichos/aves";
import { CasaFora } from "../pecas/fora/casa";
import { veste } from "../pecas/roupa/tecidos";
import type { Roupa2 } from "../pecas/roupa/Corpo";
import { Caixa, Cano, Copias, P, Torno, geo, superficie } from "../pecas/formas";
import { Barquinho } from "../pecas/ferro/rio";
import { CaixaRobo, Digital, ParafusoCostas, PortinhaNova } from "../pecas/ferro/robo";
import { Cidade, LuzPonte, Pilar, Ponte, VIGA } from "../tp2b/lugar-ponte";
import type { Saida14 } from "./Ep";
import { LanternaTesta } from "./lugar04";
import { Clarao, HP, Lampiao, m } from "./lugar10";
import { Gente, L, LuzCara, S } from "./util14";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), v3 = (q: THREE.Vector3): V3 => [q.x, q.y, q.z];

// ================= O MENINO PEQUENO DA CAIXA =================
// 52 cm: a cara dele com o olho maior e mais embaixo, uns fiapos e o raio que ainda não pegou firmeza, e o macacão da ponte cortado para caber.
const LAR = "#ff9226", AMA = "#ffcf3d", A = ROSTOS.A;
const BR: Rosto = { ...A, rubor: [0.66, 0.2, 0.12, 0.07, 0.34], olho: { ...A.olho, th: 0.33, y: 0.066, w: 0.118, h: 0.066, ci: -0.05, co: -0.075, irx: 0.094, iry: 0.138, iy: 0.012, lc: 0.034 }, sobr: { ...A.sobr, l: 0.13, g: [0.034, 0.04, 0.018], y: -0.17, d: { y: -0.196, arco: 0.032, cai: -0.05 } }, boca: { ...A.boca, w: 0.74, lw: 0.028 },
  /** a meia-boca sagaz ele ainda não aprendeu: bico é bico, reto */
  jeito: (c, w) => { const { ms, mc } = c; A.jeito(c, w); if (Math.abs(ms) < 0.1) { c.ms = ms; c.mc = mc; } } };
const PR = proprio(BR), abreO = arregala(BR);
type Fiapo = [[number, number, number][], number];
const FIAPOS: Fiapo[] = [[[[-0.34, 0.98, -0.02], [-0.5, 1.02, 0.06], [-0.78, 0.98, 0.11]], 0.13], [[[0.3, 1.02, -0.02], [0.55, 1.08, 0.07], [0.95, 1.02, 0.12]], 0.13], [[[-0.05, 0.98, -0.01], [-0.1, 0.92, 0.06], [-0.2, 0.74, 0.05]], 0.11], [[[2.6, 1.05, -0.02], [2.5, 0.96, 0.07], [2.4, 0.72, 0.12]], 0.14], [[[-2.6, 0.9, -0.02], [-2.5, 0.8, 0.06], [-2.4, 0.56, 0.1]], 0.13]];
const CabeloMenino: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod, gira = 0 }) => { const s = pele(MENINO), c = MENINO.hairC, bal: V3 = [sx * 0.14, 0.035 * tu, sz * 0.12]; return (<><Couro g={cascoG("menino", s, { polo: [PI, 0.95], linha: linhaCurta({ testa: 0.9, costeleta: 0.1, nuca: -0.42 }), n: 18, alto: 0.022, relevo: 0.012, ponta: 0.12, sem: 5 })} c={c} lod={lod} />
  {FIAPOS.map(([q, w], i) => <Tufo key={i} S={s} P={q} w={w} th={0.05} c={c} lod={lod} ponta="cheia" ol={0.7} bal={bal} />)}
  <group rotation={[0, gira, 0]}><Raio p={[0.0, 0.48, 0.16]} r={[-0.08 + sz * 0.5, 0, -0.16 - sx * 0.6]} s={[1.2, 0.84, 1.2]} c={c} b={0.35 + sx * 1.4 - 0.4 * tu} /></group></>); };
const PeMenino: NonNullable<Pessoa["Pe"]> = () => <><TM geo={GEO.sph} c={AMA} p={[0, -0.005, 0.045]} s={[0.115, 0.082, 0.155]} ol={0.8} /><TM geo={GEO.sph} c="#fff4dc" p={[0, -0.05, 0.05]} s={[0.118, 0.034, 0.16]} noOl /></>;
const brim = (u: number, v: number) => () => veste("brim", LAR, { uv: [u, v] });
const ROUPA_M: Roupa2 = { blusa: brim(0.8, 0.4), manga: brim(0.3, 0.3), perna: brim(0.3, 0.3), punho: () => veste("malha", AMA, { uv: [0.3, 0.1] }), ribs: [0, 14], g: 0.8, dobra: [0.6, 0.6, 0.6], semCordao: true };
const PESSOA_M: Pessoa = { ...HEROI.pessoa!, mangaDe: () => undefined, Cabelo: CabeloMenino, Pe: PeMenino, Gola: undefined, Barra: undefined, Peito: undefined, blusa: undefined, manga: undefined, punho: undefined, perna: undefined, comum: undefined, roupa2: ROUPA_M };
export const MENINO: Def = { ...HEROI, pessoa: PESSOA_M, id: "menino-caixa", k: 0.3, leg: 0.2, foot: 0.09, torso: 0.46, sh: 0.2, hip: 0.1, arm: 0.5, aR: 0.07, lR: 0.088, girth: 0.62, depth: 0.82, hand: 1.0, hood: false, kind: "pj", cord: undefined, segredos: false, nos: false, paint: undefined, top: LAR, topD: AMA, legs: LAR, shoe: AMA, shoeD: AMA,
  face: { ...HEROI.face, plaster: false, proprio: { jeito: (f) => PR.jeito(f), olhos: (g, d, f, t, s) => proprio(abreO(f as Parameters<typeof abreO>[0])).olhos(g, d, f, t, s), boca: (...a) => PR.boca(...a) } } };

const BRACOS = { cruzados: { m0: [-0.46, -0.52, 0.52], m1: [-0.44, -0.34, 0.7], h0: "punho", h1: "punho", cp: -0.08, sh: 0.2 }, soltos: { m0: [0.18, -0.86, 0.12], m1: [0.18, -0.86, 0.12], h0: "solta", h1: "solta" }, segura: { m0: [-0.3, -0.2, 0.75], m1: [-0.3, -0.1, 0.75], h0: "punho", h1: "punho" }, colo: { m0: [0.4, 0.3, 0.7], m1: [0.4, 0.3, 0.7], h0: "aberta", h1: "aberta" } } satisfies Record<string, PoseP>;
export type Bracos = keyof typeof BRACOS | PoseP;
/** a carinha dele: sério de quem já decidiu */
export const JEITO_M = {
  /** «Não.»: o olho a meio, uma sobrancelha em cima, o bico */
  nao: { ...F.neutro, o0: 0.8, o1: 0.86, a0: -0.42, a1: -0.42, b0: -0.16, b1: 0.12, mc: -0.55, mw: 0.4, blush: 0.4, np: -0.08, tu: 0.3 },
  curioso: { ...F.neutro, o0: 1.12, o1: 1.12, b0: 0.4, b1: 0.5, mc: 0.15, mw: 0.34, blush: 0.35, tu: 0.2 },
  acorda: { ...F.neutro, o0: 0, o1: 0.95, b0: 0, b1: 0.4, mc: 0, mw: 0.34, blush: 0.35, tu: -0.3 },
  dorme: { ...F.dormindo, mo: 0, mw: 0.3, mc: 0.2, blush: 0.4, tu: -0.5 },
  /** com sono no colo, sem dar o braço a torcer */
  mole: { ...F.neutro, o0: 0.62, o1: 0.62, a0: 0.2, a1: 0.2, b0: 0.1, b1: 0.1, mc: 0.5, mw: 0.42, blush: 0.6, tu: -0.2 },
} satisfies Record<string, PoseP>;
/** o menino num ponto do mundo (chão, palha, colo): rosto + braços */
export const menino = (w: World, jeito: PoseP = JEITO_M.nao, bracos: Bracos = "cruzados", mais: PoseP = {}): S => ({ p: P0(typeof bracos === "string" ? (BRACOS[bracos] as PoseP) : bracos, jeito, mais), w });
/** os braços prontos, para quem escreve a pose com `seq` */
export const bracosM = (b: keyof typeof BRACOS): PoseP => BRACOS[b];
const PALHAS: V3[][] = [[[-0.36, 0.42, 0.16], [-0.2, 0.51, 0.2], [0.0, 0.5, 0.26], [0.1, 0.56, 0.3]], [[0.18, 0.5, 0.12], [0.32, 0.44, 0.14], [0.44, 0.46, 0.1], [0.56, 0.4, 0.16]], [[-0.3, 0.5, -0.1], [-0.42, 0.44, 0.0], [-0.5, 0.34, 0.12], [-0.6, 0.34, 0.2]]];
const BOTOES = [0.74, 0.44];
/** O MENINO PEQUENO DA CAIXA (52 cm). `f` dá pose e lugar, em segundos do plano (monte com `menino(w, jeito, bracos)`). Leva a portinha da nuca, o parafuso das costas e os botões de latão */
export const MeninoCaixa: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; vida?: number; diz?: [number, number]; luz?: number; porta?: number; /** três fios de palha no cabelo */ palha?: boolean }> = ({ c, cam, f, q = 1500, vida = 1, diz, luz = 0.6, porta = 0.03, palha }) => (<><Gente c={c} cam={cam} d={MENINO} f={f} seed={1} q={q} vida={vida} diz={diz} />
  <Preso d={MENINO} at={L(c, f)} t={c.t} seed={1} vida={vida}>{(j) => { const v = V(-0.42, -0.02, -0.9).normalize(), g = naRoupa(MENINO, j, 0.55, PI, 0.02); return <>
    <group position={v.clone().multiplyScalar(0.55).applyQuaternion(j.qh).add(j.head)} quaternion={j.qh.clone().multiply(mira(v))}><PortinhaNova s={0.16} abre={porta} luz={luz} /></group>
    <ParafusoCostas p={v3(g.p)} q={g.q} s={1.9} semRemendo />{palha ? <group position={j.head} quaternion={j.qh}>{PALHAS.map((q, i) => <Cano key={i} pts={q} d={0.011} m="palha" c={["#f0cf7a", "#e6bd5e", "#f7dd98"][i]} traco={0.5} />)}</group> : null}
    {BOTOES.map((u) => { const k = naRoupa(MENINO, j, u, 0, 0.045); return <group key={u} position={k.p} quaternion={k.q}><Torno pts={[[0, 0], [0.034, 0], [0.038, 0.006], [0.034, 0.014], [0.026, 0.01], [0, 0.01]]} rd={0.002} r={[PI / 2, 0, 0]} m="latao" c="#ffcf4a" /></group>; })}</>; }}</Preso></>);
/** a digital de graxa dela na bochecha dele (só depois do primeiro colo) */
export const GraxaBochecha: React.FC<{ c: Ctx; f: (u: number) => S; op?: number }> = ({ c, f, op = 0.75 }) => op < 0.02 ? null : <Preso d={MENINO} at={L(c, f)} t={c.t} seed={1} vida={1}>{(j) => { const v = V(0.44, -0.2, 0.8).normalize(); return <Digital p={v3(v.clone().multiplyScalar(0.515).applyQuaternion(j.qh).add(j.head))} q={j.qh.clone().multiply(mira(v))} s={3.4} op={op} />; }}</Preso>;

// ================= A RISADA DA PONTE =================
// Prende (0,12) · escapa pelo nariz (0,46) · estoura de cabeça para trás (0,66) e sacode seis vezes · acaba num sorriso de olho fechado (2,0). Na 13 é a MESMA, onze anos depois.
const SACODE = [0.74, 0.94, 1.14, 1.34, 1.56, 1.8];
/** a risada que acordou os patos. `u` = segundos desde que ele disse «Não.» */
export const RISADA = (u: number): PoseP => { let b = 0; for (const c of SACODE) b += pulso(u, c, 0.1) * (1 - 0.1 * (c - 0.74)); return soma(seq(u, [[0, [F.espanto, { mo: 0.05, m0: [0.0, -0.8, 0.35], m1: [0.0, -0.8, 0.35], h0: "solta", h1: "solta", np: 0.1 }]], [0.12, [F.neutro, { o0: 1, o1: 1, mc: 0.35, mw: 0.34, mv: 0.3, b0: 0.7, b1: 0.7, a0: 0.3, a1: 0.3, puff: 0.7, blush: 0.45, sh: 0.45, np: 0.06 }], 0.1], [0.46, [F.sorriso, { o0: 0, o1: 0, fe: 1, mw: 0.6, puff: 0, blush: 0.5, np: 0.3, cp: 0.16, sh: 0, m0: [-0.3, -0.5, 0.5], h0: "aberta" }], 0.07], [0.66, [F.gargalha, { blush: 0.5, np: -0.32, nr: 0.14, cp: -0.18, sh: 0.2, m0: [-0.34, -0.56, 0.5], m1: [-0.3, -0.62, 0.5], h0: "aberta", h1: "aberta", tears: 0.15 }], 0.13], [1.5, [F.gargalha, { mo: 0.8, blush: 0.55, np: 0.02, nr: -0.12, cp: 0.12, tears: 0.35 }], 0.3], [2.02, [F.sorriso, { mc: 1, mw: 0.66, o0: 0, o1: 0, fe: 1, blush: 0.5, np: 0.02, nr: 0.1, cp: 0, sh: 0, tears: 0.35, m0: [-0.3, -0.5, 0.5], m1: [0.1, -0.8, 0.3], h1: "solta" }], 0.3]]), { sh: -0.4 * b, np: 0.1 * b, cp: 0.08 * b, y: -0.02 * b }); };

// ================= A CAIXA COM O LAÇO DA CIDADE =================
const FITA = "#ffd23f", FITA_E = "#f0b52a", LC = 0.66;
/** a caixa em que ele veio, com um laço amarelo grande demais. `abre` 0..1 · `pula` 0..1 = a tampa dá um pulinho */
export const CaixaMenino: React.FC<{ p?: V3; ry?: number; rz?: number; abre?: number; pula?: number; laco?: boolean }> = ({ p = [0, 0, 0], ry = 0, rz = 0, abre = 0, pula = 0, laco = true }) => (<group position={p} rotation={[0, ry, rz]}><CaixaRobo abre={abre} />
  {laco && abre < 0.02 ? <group position={[0, 0.68 + 0.035 * pula, 0]} rotation={[0.05 * pula, 0, 0.04 * pula]}><Caixa s={[LC + 0.05, 0.006, 0.075]} rd={0.002} m="algodao" c={FITA} /><Caixa s={[0.075, 0.006, LC + 0.05]} rd={0.002} m="algodao" c={FITA} />{[0, 1, 2, 3].map((i) => <Caixa key={i} s={[0.075, 0.64, 0.006]} rd={0.002} p={[Math.sin((i * PI) / 2) * (LC / 2 + 0.03), -0.32, Math.cos((i * PI) / 2) * (LC / 2 + 0.03)]} r={[0, (i * PI) / 2, 0]} m="algodao" c={FITA} />)}
    {[-1, 1].map((s) => <React.Fragment key={s}><P geo={superficie(`c11-laco${s}`, (u, v) => { const a = u * 2 * PI; return [s * 0.17 * (1 - Math.cos(a)) * 0.95, 0.105 * Math.sin(a) * (1 - 0.2 * Math.cos(a)) + 0.06, (v - 0.5) * 0.11 + 0.03 * Math.sin(a)]; }, 40, 6, 0.004)} m="algodao" c={FITA} o={{ lado: THREE.DoubleSide }} /><P geo={superficie(`c11-ponta${s}`, (u, v) => [s * (0.03 + 0.25 * v), 0.05 * Math.sin(v * 3) + 0.012, 0.06 + 0.17 * v + (u - 0.5) * 0.085], 6, 16, 0.004)} m="algodao" c={FITA_E} o={{ lado: THREE.DoubleSide }} /></React.Fragment>)}<P geo={GEO.sph} p={[0, 0.06, 0]} s={[0.065, 0.055, 0.075]} m="algodao" c={FITA_E} /></group> : null}</group>);

// ================= DEBAIXO DA PONTE, ONZE ANOS ANTES =================
/** o estrado de tábua ao pé do pilar do meio, rente à água: y do piso, onde ela aperta, onde a caixa fica */
export const CY = 0.74, M0: World = W(-0.55, 2.0, 0, undefined, CY), CX: V3 = [0.95, CY, 2.75];
/** o parafuso que ela aperta (o `PIVO` do gesto `aperta`, no mundo) */
export const BOLT: V3 = [M0.pos[0] + PIVO[0] * MAE.k, CY + PIVO[1] * MAE.k, M0.pos[2] + PIVO[2] * MAE.k];
/** sobe um lugar do chão para o estrado (pés inclusive) */
export const noEstrado = (w: World): World => { const s = (q?: [V3, number]): [V3, number] | undefined => q && [[q[0][0], q[0][1] + CY, q[0][2]], q[1]]; return { ...w, pos: [w.pos[0], w.pos[1] + CY, w.pos[2]], wf0: s(w.wf0), wf1: s(w.wf1) }; };
const Estrado: React.FC = () => <><Copias geo={geo("c11-tabua", () => new RoundedBoxGeometry(0.236, 0.05, 4.1, 2, 0.01))} m="madeiraCrua" o={{ gasto: 0.7, mancha: 0.6 }} ms={Array.from({ length: 27 }, (_, i) => [[-3.25 + i * 0.25, CY - 0.027 + 0.008 * (rnd(i) - 0.5), 3.2 + 0.07 * (rnd(i * 3) - 0.5)], [0.004 * (rnd(i * 5) - 0.5), 0.012 * (rnd(i * 7) - 0.5), 0], 1, ["#c9a27a", "#b8916c", "#d6b088", "#a98766"][Math.floor(rnd(i * 9) * 4)]])} />
  {[1.5, 3.2, 4.95].map((z) => <Caixa key={z} s={[6.7, 0.15, 0.12]} rd={0.01} p={[0, CY - 0.13, z]} m="madeiraCrua" c="#8f6d50" />)}<Copias geo={geo("c11-estaca", () => new THREE.CylinderGeometry(0.1, 0.12, 2.2, 14))} m="casca" ms={[-3.1, -1, 1.2, 3.1].map((x, i) => [[x, -0.42 + 0.05 * rnd(i), 5.2], [0.03 * (rnd(i) - 0.5), i, 0.04 * (rnd(i * 3) - 0.5)], 1, "#a8825e"])} />
  <Cano pts={[[3.1, 0.6, 5.2], [3.6, 0.4, 4.9], [4.3, 0.36, 4.4]]} d={0.028} m="corda" c="#f0e2b8" /></>;
/** a perna de ferro da ponte: um parafuso solto por vez; os já apertados têm a digital dela */
export const Escora: React.FC<{ gira?: number }> = ({ gira = 0 }) => { const z = BOLT[2] - 0.035, x = BOLT[0] + 0.15, h = VIGA - CY; return <><Caixa s={[0.52, h, 0.05]} rd={0.012} p={[x, CY + h / 2, z - 0.025]} m="metalPintado" c="#a64ea0" o={{ gasto: 1, sob: "#d79ad0", m: 1.6 }} /><Caixa s={[0.06, h, 0.34]} rd={0.012} p={[x, CY + h / 2, z - 0.22]} m="metalPintado" c="#8d3f8f" o={{ gasto: 1, m: 1.6 }} /><Caixa s={[0.52, h, 0.05]} rd={0.012} p={[x, CY + h / 2, z - 0.4]} m="metalPintado" c="#8d3f8f" /><Caixa s={[0.86, 0.07, 0.8]} rd={0.015} p={[x, CY + 0.035, z - 0.2]} m="ferro" c="#6b6296" />
  {[-0.6, -0.3, 0, 0.3, 0.6, 0.9].flatMap((dy, i) => [0, 1].map((k) => { const meu = !dy && !k, p: V3 = [BOLT[0] + k * 0.3, BOLT[1] + dy, z]; return <React.Fragment key={`${i}${k}`}><ParafusoCostas p={p} s={1.5} gira={meu ? gira : rnd(i * 7 + k) * 2} semRemendo />{meu || (dy > 0.5 && k) ? null : <Digital p={[p[0] + (k ? -0.09 : 0.1), p[1] - 0.06, z + 0.003]} r={[0, 0, 0.5 * (rnd(i + k) - 0.5)]} s={1.5} />}</React.Fragment>; }))}</>; };
export type PonteP = Omit<Partial<Saida14>, "cam" | "nos"> & { em?: V3; r?: number; k?: number; cara?: number; lamp?: number; gira?: number; barco?: boolean; semEscora?: boolean };
/** onde o lampião da obra fica pendurado */
export const LAMPIAO: V3 = [BOLT[0] + 0.47, CY + 1.86, BOLT[2] + 0.12];
/** a noite debaixo da ponte: o pilar atrás, a viga lá em cima, a cidade acesa nas margens, a água em volta */
export const noitePonte = (c: Ctx, cam: Cam, nos: React.ReactNode, { em = [0, CY + 0.9, 2.5], r = 3, k = 0.85, cara = 0.4, lamp = 1, gira = 0, barco, semEscora, ...o }: PonteP = {}): Saida14 => ({ cam, luz: <><LuzPonte alvo={em} r={r} k={k} /><LuzCara de={[cam.p[0], cam.p[1] + 0.8, cam.p[2]]} a={em} c="#ffdcae" k={cara} /></>, ao: 0.22, sat: 0.1, contraste: 0.08, vin: 0.32, boke: 1.8, nevoa: ["#2a2080", 60, 700], ...o,
  nos: <><Cidade t={c.t} /><Pilar /><Ponte t={c.t} /><Estrado />{semEscora ? null : <><Escora gira={gira} /><Cano pts={[[LAMPIAO[0] - 0.22, LAMPIAO[1] + 0.06, BOLT[2] - 0.05], [LAMPIAO[0] - 0.1, LAMPIAO[1] + 0.1, BOLT[2] + 0.06], [LAMPIAO[0], LAMPIAO[1] + 0.02, LAMPIAO[2]]]} d={0.02} m="ferro" c="#5b5480" /><group position={LAMPIAO} rotation={[0.03 * Math.sin(c.t * 1.3), 0, 0.05 * Math.sin(c.t * 1.1)]}><Lampiao t={c.t} c="#ffc42e" luz={lamp} s={1.1} /></group><Clarao p={LAMPIAO} k={lamp} cam={cam.p} forca={2.4} d={5.5} s={1.1} /></>}{barco ? <Barquinho p={[4.9, 0.02, 3.7]} ry={PI / 2 + 0.1} t={c.t} c="#4fb4c8" /> : null}{nos}</> });

/** a mãe, onze anos mais nova: sem olheira, o cabelo no lugar, a lanterna na testa. `chave` = a inglesa na mão, apontada para o parafuso */
export const MaeJovem: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; chave?: boolean; bolha?: number; lanterna?: number; halo?: number; vida?: number; solta?: number }> = ({ c, cam, f, q = 1700, chave, bolha = 0, lanterna = 1, halo = 0.35, vida = 1, solta = 0.05 }) => <><Mae d={MAE} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam} q={q} seed={2} vida={vida} a={() => { let n = 0; /* sem `chave`, a do cordão também some: ela está em outro lugar da cena (`Mae` lê duas vezes) */ return { solta, bolha, vida, get chave() { return chave ? true : n++ % 2 === 0; } }; }} />{lanterna < 0 ? null : <LanternaTesta c={c} f={f} cam={cam} luz={lanterna} halo={halo} k={0.5} vida={vida} />}</>;

/** um pato dormindo no estrado ou na água. `acorda` = segundos desde o susto (negativo = dorme) */
export const Pato11: React.FC<{ p: V3; ry: number; t: number; acorda?: number; i?: number; s?: number; bate?: boolean }> = ({ p, ry, t, acorda = -1, i = 0, s = 0.27, bate }) => { const k = sm(0, 0.12, acorda), y = 0.05 * Math.max(0, Math.sin(cl(acorda / 0.24) * PI)); return <Ave e={PATO} p={[p[0], p[1] + y - 0.02 * (1 - k), p[2]]} ry={ry} s={s} t={t} seed={i} cab={[mix(0.5, -0.12, k), mix(i % 2 ? 1.9 : -1.9, 0.5 * Math.sin(acorda * 4 + i) * sm(0.3, 0.6, acorda), k), mix(0.12, 0, k)]} f={{ palp: k > 0.4 ? 0 : 1, arreg: 0.9 * k, abre: 0.55 * k * (1 - sm(0.3, 0.45, acorda)), sb: k }} asas={bate ? [0.7 * k, 0.7 * k] : [0.12 * k, 0.12 * k]} bate={bate ? k : 0} />; };

// ================= A PORTA DE CASA, AO SOL =================
/** a frente da casa de manhã: a porta aberta em x 2,15, o caminho de pedra, o mato com flor */
export const PortaSol: React.FC<{ t: number; porta?: number }> = ({ t, porta = 1 }) => <><Ceu t={t} nuvens={false} /><NuvemFofa p={[-7 + 0.05 * t, 11, -24]} s={2.4} n={1} /><mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.012, 0]} receiveShadow><planeGeometry args={[70, 70, 16, 16]} /><meshLambertMaterial color="#8fcf74" /></mesh>
  <Copias geo={geo("c11-laje", () => new THREE.CylinderGeometry(0.5, 0.52, 0.05, 32))} m="pedra" ms={Array.from({ length: 8 }, (_, i) => [[2.15 + 0.12 * Math.sin(i * 2), 0, 0.62 + i * 0.72], [0, i * 1.7, 0], [1.15, 1, 0.66], ["#e9dcc6", "#dccbb2", "#efe5d2"][i % 3]])} /><CasaFora t={t} porta={porta} />{/* há onze anos a porta era azul-esverdeada */}<Caixa s={[0.05, 1.9, 0.9]} rd={0.01} p={[1.785, 0.99, -0.42]} m="madeiraPintada" c="#2f9e96" o={{ gasto: 0.6 }} /><Arbusto p={[3.75, 0, 0.75]} s={0.8} flor="#fff2a8" /><Arbusto p={[1.0, 0, 0.6]} s={0.5} flor="#ffd23f" /><Arvore p={[5.6, 0, -1.6]} s={1.3} n={2} t={t} /><Arvore p={[5.3, 0, -6.4]} s={1.5} n={1} t={t} />{[4.1, 4.9, 5.8].map((x, i) => <Arbusto key={x} p={[x, 0, -4.2 - 0.3 * i]} s={1.25 - 0.1 * i} flor={["#fff2a8", "#ffb3c7", "#ffffff"][i]} />)}</>;
export const solPorta = (c: Ctx, cam: Cam, nos: React.ReactNode, { em = [2.1, 1.1, 1.1], r = 2.6, cara = 0.35, ...o }: Omit<Partial<Saida14>, "cam" | "nos"> & { em?: V3; r?: number; cara?: number } = {}): Saida14 => ({ cam, luz: <><Sol alvo={em} r={r} dir={[-0.6, 0.85, 0.8]} /><Ambiente a="manha" /><pointLight position={[2.15, 1.7, -0.5]} color="#ffd9a0" intensity={1.8} distance={3} decay={1.2} /><LuzCara de={[cam.p[0], cam.p[1] + 0.6, cam.p[2]]} a={em} c="#fff0d6" k={cara} /></>, ao: 0.2, sat: 0.05, vin: 0.2, boke: 1.8, ...o, nos: <><PortaSol t={c.t} />{nos}</> });
/** ele no colo dela: em pé no braço, virado `giro` em relação a ela, a `alt` m do chão dela. Devolve o lugar dele e as duas mãos dela */
export const noColo = (w: World, giro = 0, alt = 0.68, lado = 0.2, frente = 0.29): { bebe: World; maos: Pick<World, "w0" | "w1"> } => { const [x, y, z] = w.pos, ry = w.ry ?? 0, at = (o: V3): V3 => { const p = loc(x, z, ry, o); return [p[0], p[1] + y, p[2]]; }, b = at([lado, alt, frente]); return { bebe: { ...W(b[0], b[2], ry + giro), pos: b, wf0: [at([lado - 0.05, alt - 0.01, frente + 0.07]), 0.8], wf1: [at([lado + 0.05, alt - 0.01, frente + 0.07]), 0.8] }, maos: { w0: [at([lado - 0.03, alt - 0.03, frente + 0.08]), 1], w1: [at([lado + 0.09, alt + 0.02, frente + 0.1]), 1] } }; };

// ================= O MANUAL, SEM LETRA NEM NÚMERO =================
type XY = [number, number];
/** página do manual, 0,20 × 0,28 m: 0 = o ajudante passando a chave para uma mão grande · 1 = ele com um saquinho em cada mão, e o risco em cima */
const paginaT = (k: number) => desenho(`c11-pag${k}`, 0.2, 0.28, 3400, (g) => { g.scale(1, -1); g.fillStyle = "#fff6df"; g.fillRect(-0.1, -0.14, 0.2, 0.28); const AZ = "#3a3270"; g.strokeStyle = AZ; g.fillStyle = AZ; g.lineWidth = 0.0026; g.lineCap = g.lineJoin = "round";
  const l = (p: XY[], f?: string) => { g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); if (f) { g.closePath(); g.fillStyle = f; g.fill(); } g.stroke(); }, o = (x: number, y: number, rx: number, ry: number, f?: string, t = true) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); if (f) { g.fillStyle = f; g.fill(); } if (t) g.stroke(); };
  /** o bonequinho: cabeça, raio, macacão */
  const boneco = (x: number, y: number, s: number, bracos: XY[][]) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 0.0026 / s; for (const b of bracos) { g.lineWidth = 0.011 / s; l(b); g.strokeStyle = "#ff9226"; g.lineWidth = 0.0065 / s; l(b); g.strokeStyle = AZ; g.lineWidth = 0.0026 / s; } for (const k2 of [-1, 1]) { l([[k2 * 0.004, 0.05], [k2 * 0.02, 0.05], [k2 * 0.018, 0.074], [k2 * 0.005, 0.074]], "#ff9226"); o(k2 * 0.013, 0.078, 0.011, 0.006, "#ffcf3d"); } l([[-0.022, 0.002], [0.022, 0.002], [0.025, 0.054], [-0.025, 0.054]], "#ff9226"); o(0, 0.02, 0.0035, 0.0035, "#ffcf3d");
    o(0, -0.026, 0.035, 0.032, "#ffffff"); l([[-0.034, -0.036], [-0.02, -0.052], [0.0, -0.046], [0.018, -0.054], [0.034, -0.036], [0.026, -0.058], [0, -0.0665], [-0.026, -0.058]], "#2b2470"); l([[-0.004, -0.062], [0.008, -0.078], [0.003, -0.078], [0.013, -0.094], [-0.007, -0.074], [-0.001, -0.074]], "#2b2470"); for (const k2 of [-1, 1]) { o(k2 * 0.013, -0.02, 0.0062, 0.0088, "#1f9c8c"); o(k2 * 0.013 + 0.002, -0.024, 0.002, 0.0026, "#ffffff", false); } l([[-0.005, -0.006], [0.0, -0.004], [0.006, -0.0075]]); g.restore(); };
  if (k === 0) { // uma mão grande pede, ele entrega a chave
    boneco(-0.03, 0.02, 1.1, [[[0.018, 0.014], [0.034, 0.0]], [[-0.018, 0.014], [-0.032, 0.032]]]); g.save(); g.translate(0.024, -0.012); g.rotate(0.75); l([[-0.004, 0.034], [-0.004, -0.012], [-0.012, -0.02], [-0.012, -0.036], [-0.004, -0.028], [0.004, -0.028], [0.012, -0.036], [0.012, -0.02], [0.004, -0.012], [0.004, 0.034]], "#cfd6e6"); g.restore(); l([[0.1, -0.062], [0.072, -0.052], [0.05, -0.05], [0.046, -0.041], [0.062, -0.037], [0.052, -0.028], [0.058, -0.02], [0.072, -0.02], [0.1, -0.026]], "#ffd9b0"); g.setLineDash([0.005, 0.006]); g.beginPath(); g.arc(0.02, 0.0, 0.092, -2.5, -0.9); g.stroke(); g.setLineDash([]); l([[0.066, -0.084], [0.078, -0.07], [0.06, -0.068]]); }
  else { boneco(0, 0.026, 1.12, [[[-0.02, 0.012], [-0.05, 0.004]], [[0.02, 0.012], [0.05, 0.004]]]);
    for (const s of [-1, 1]) { const x = s * 0.057; g.beginPath(); g.moveTo(x - 0.005, 0.03); g.bezierCurveTo(x - 0.03, 0.05, x - 0.022, 0.08, x, 0.08); g.bezierCurveTo(x + 0.022, 0.08, x + 0.03, 0.05, x + 0.005, 0.03); g.closePath(); g.fillStyle = "#e6c07a"; g.fill(); g.stroke(); l([[x - 0.011, 0.02], [x, 0.031], [x + 0.011, 0.02]]); l([[x - 0.007, 0.032], [x + 0.007, 0.032]]); }
    // o risco: até aqui
    g.strokeStyle = "#2f7fd6"; g.lineWidth = 0.0068; l([[-0.084, -0.094], [0.084, -0.092]]); g.lineWidth = 0.0028; for (let i = 0; i < 12; i++) { const x = -0.08 + i * 0.0142; l([[x, -0.098], [x + 0.008, -0.108]]); } for (const s of [-1, 1]) { l([[s * 0.074, 0.01], [s * 0.074, -0.078]]); l([[s * 0.074 - 0.007, -0.068], [s * 0.074, -0.08], [s * 0.074 + 0.007, -0.068]]); } g.strokeStyle = AZ; }
  g.fillStyle = "rgba(160,110,60,0.14)"; g.beginPath(); g.arc(k ? -0.07 : 0.07, 0.12, 0.022, 0, 7); g.fill(); });
const folha11 = (l: number, sub = 0) => superficie(`c11-folha${l}|${sub}`, (u, v) => { const x = l > 0 ? u : 1 - u; return [l * (0.004 + 0.196 * x), 0.012 + 0.02 * Math.sin(Math.min(1, x * 1.15) * PI) * (1 - 0.35 * x) - 0.002 * sub, (v - 0.5) * 0.28]; }, 24, 3);
/** o manual aberto (0,40 × 0,28), na mão de quem lê. `p` = a lombada · `ry` = para onde o leitor olha · `tomba` = o quanto as páginas se viram para ele · `gira` 0..1 = de cabeça para baixo · `vira` 0..1 = página passando */
export const Manual11: React.FC<{ p: V3; ry: number; tomba?: number; gira?: number; s?: number; vira?: number }> = ({ p, ry, tomba = 0.9, gira = 0, s = 1, vira }) => <Traco.Provider value={0.0018}><NaMao><group position={p} rotation={[0, ry + PI, 0]}><group rotation={[tomba, 0, 0]}><group rotation={[0, PI * gira, 0]} scale={s}>{[-1, 1].map((l) => <React.Fragment key={l}><Caixa s={[0.205, 0.0035, 0.29]} rd={0.0015} p={[l * 0.105, 0.002, 0]} m="papelao" c="#2f8f9a" />{[1, 2, 3, 4].map((k) => <P key={k} geo={folha11(l, k)} m="papel" c="#fff2d6" o={{ lado: THREE.DoubleSide }} />)}<P geo={folha11(l)} m="papel" o={{ map: paginaT(l > 0 ? 1 : 0), lado: THREE.DoubleSide }} /></React.Fragment>)}{vira !== undefined ? <group rotation={[0, 0, PI * vira]}><P geo={folha11(1, 9)} m="papel" c="#fff6df" o={{ lado: THREE.DoubleSide }} /></group> : null}<Digital p={[0.165, 0.021, 0.115]} r={[-PI / 2, 0, 0.5]} s={0.7} /></group></group></group></NaMao></Traco.Provider>;
/** ponto preso ao manual (x da lombada para a direita de quem lê, y para fora da página, z para o pé da página) */
export const noManual = (p: V3, ry: number, tomba: number, o: V3, s = 1): V3 => { const v = new THREE.Vector3(...o).multiplyScalar(s).applyEuler(new THREE.Euler(tomba, 0, 0)).applyEuler(new THREE.Euler(0, ry + PI, 0)); return [p[0] + v.x, p[1] + v.y, p[2] + v.z]; };

// ================= A CIDADE EM VOLTA DELE =================
/** anéis de gente virada para ele: [raio, quantos] */
const ANEIS: [number, number][] = [[3.3, 17], [4.25, 23], [5.2, 29], [6.2, 35], [7.25, 41], [8.3, 47]];
/** sem vermelho: ele é só do casaco dela */
const BLUSAS = ["#1f9e8f", "#8a55dd", "#ffb52e", "#3d7be0", "#e58ca4", "#38c06a", "#79b4d6", "#f3d7a0", "#5f6fd0"];
/** a cidade em anéis em volta dele, todo mundo virado para o meio. `corta` = quantos rad em volta da frente dele ficam livres para a câmera */
export const CidadeEmVolta: React.FC<{ c: Ctx; cam: V3; corta?: number; de?: number; ate?: number }> = ({ c, cam, corta = 0, de = 0, ate = 6 }) => { const G = ANEIS.slice(de, ate).flatMap(([r, n], k) => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5 * (k % 2) + 0.35 * (rnd(i * 7 + k * 31) - 0.5)) / n) * 2 * PI; return [a, r + 0.32 * (rnd(i * 3 + k * 17) - 0.5)] as const; })).filter(([a]) => Math.min(a, 2 * PI - a) > corta);
  return <><Multidao n={G.length} t={c.t} cam={cam} v={0.01} perto={0} semente={40} blusa={(i) => BLUSAS[(i * 5 + (i >> 2)) % BLUSAS.length]} anda={(i) => { const [a, r] = G[i], p = m([Math.sin(a) * r, 0, Math.cos(a) * r]); return { p, ry: Math.atan2(HP[0] - p[0], HP[2] - p[2]), fase: 0, anda: 0 }; }} />{/* um em cada quatro trouxe lampião */}<Copias geo={GEO.sphL} m={emis("#ffdf94")} sh={false} rs={false} ms={G.filter((_, i) => i % 4 === 0).map(([a, r]) => [m([Math.sin(a) * (r - 0.36) + 0.2 * Math.cos(a), 0.86, Math.cos(a) * (r - 0.36) - 0.2 * Math.sin(a)]), [0, 0, 0], [0.13, 0.17, 0.13]])} /></>; };
