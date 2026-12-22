// Lote 7 · coisas do túnel: a Lia molhada (um laço só, bolso virado), o relógio como única luz, os seis na boia, os anéis que boiam.
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, Pose, PoseP, World, naCabeca, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, mix, mix3, rnd, sm, win } from "./num";
import { GEO, Seg, TM, Traco } from "./malha";
import { Despertador, casa } from "./coisas";
import { Cx } from "./mundo";
import { Anel, COR_ANEL, Gente } from "./coisas-l2";
import { Filhote } from "./coisas-l3";
import { FILHOS } from "./cena11";
import { C138 } from "./cena22";
import { Curativo, KHE, KL, LIAD } from "./cena22b";
import { At, mundo } from "./util-l2";

export const HT: Def = { ...HEROI, id: "heroi-tunel" }, LIT: Def = { ...LIAD, id: "lia-tunel", band: "#7a3a18" };
/** água no joelho (25) e tamanhos */
export const AG = 0.24, KT = KHE, KLT = KL, CHAO = 0.02;
type J = ReturnType<typeof solve>;
/** o laço que sobrou, do lado direito da tela */
export const LacoSo: React.FC = () => <group position={[0.47, 0.2, -0.06]} rotation={[0, 0, 0.35]}><TM geo={GEO.tor} c="#ffd23f" p={[0.07, -0.005, 0]} r={[0, 0, 0.55 + PI / 2]} s={[0.19, 0.19, 0.7]} /></group>;
/** o bolso amarelo; `vira` 0..1 = forro puxado para fora, como uma língua, com um farelo só */
export const BolsoVirado: React.FC<{ j: J; vira?: number; bal?: number }> = ({ j, vira = 1, bal = 0 }) => { const q = j.qp.clone(), at = (x: number, y: number, z: number): V3 => { const v = j.pel.clone().add(new THREE.Vector3(x, y, z).applyQuaternion(q)); return [v.x, v.y, v.z]; };
  return (<group position={at(0, 0.18, 0.285)} quaternion={q}><Cx s={[0.4, 0.3, 0.05]} c="#ffd23f" rd={0.024} mk="body" />{[-1, 1].map((k) => <Seg key={k} a={[k * 0.165, 0.11, 0.028]} b={[k * 0.165, -0.11, 0.028]} r={0.006} c="#d08a10" noOl />)}<Seg a={[-0.165, -0.11, 0.028]} b={[0.165, -0.11, 0.028]} r={0.006} c="#d08a10" noOl />
    {vira > 0.05 ? <group position={[0.01, 0.15, 0.03]} rotation={[0.1 + bal, 0, 0.13 + 0.05 * Math.sin(bal * 9)]}><TM geo={GEO.capo} c="#fff6da" p={[0, 0, 0.012]} r={[0, 0, PI / 2]} s={[0.05, 0.17, 0.045]} mk="soft" /><TM geo={LINGUA} c="#fff6da" p={[0, 0, 0.024]} s={[1, vira, 1]} mk="soft" /><Seg a={[-0.045, -0.03, 0.062]} b={[0.02, -0.075, 0.07]} r={0.0045} c="#c9ab72" noOl /><Seg a={[0.05, -0.035, 0.06]} b={[-0.005, -0.12, 0.071]} r={0.0045} c="#c9ab72" noOl /><TM geo={GEO.sphL} c="#f2a33c" p={[0.012, -0.375 * vira, 0.056]} s={[0.042, 0.036, 0.03]} ol={0.6} /></group> : null}</group>); };
/** o forro: uma meia mole pendurada na boca do bolso, passando da barra */
const LINGUA = (() => { const g = new THREE.LatheGeometry([[0.001, -0.4], [0.045, -0.392], [0.078, -0.36], [0.092, -0.31], [0.088, -0.22], [0.098, -0.13], [0.108, -0.05], [0.1, 0.0], [0.001, 0.012]].map(([x, y]) => new THREE.Vector2(x, y)), 40); g.scale(1, 1, 0.42); return g; })();
/** a Lia no túnel, com curativos, um laço só e o bolso virado */
export const LiaT: React.FC<{ at: At; t: number; t0?: number; cam: V3; q?: number; vira?: number; seed?: number; vida?: number; diz?: [number, number]; ol?: number; bal?: number; mais?: React.ReactNode }> = ({ at, t, t0 = 0, cam, q = 1280, vira = 1, seed = 6, vida = 0.5, diz, ol, bal, mais }) => <Gente d={LIT} at={at} t={t} t0={t0} cam={cam} q={q} seed={seed} vida={vida} diz={diz} ol={ol} molas={{ g: 1.5 }} mao0={<Curativo />} mao1={<Curativo />} cabeca={<><LacoSo />{mais}</>} corpo={(j) => <BolsoVirado j={j} vira={vira} bal={bal} />} />;
/** o relógio aceso, centrado em `p` (meio do mostrador) */
export const RelT: React.FC<{ p: V3; ry?: number; rx?: number; s?: number; t: number; cam: V3; b?: number }> = ({ p, ry = 0, rx = 0, s = 0.1, t, cam, b = 1 }) => { const e = new THREE.Vector3(0, 1.28 * s, 0).applyEuler(new THREE.Euler(rx, ry, 0, "YXZ")); return <Despertador p={[p[0] - e.x, p[1] - e.y, p[2] - e.z]} r={[rx, ry, 0]} s={s} t={t} ponteiro={casa(C138)} brilho={b} noite cam={cam} />; };
/** onde fica a luz de um relógio em `p` virado para `ry` */
export const luzDe = (p: V3, ry: number, d = 0.2): V3 => [p[0] + Math.sin(ry) * d, p[1] + 0.05, p[2] + Math.cos(ry) * d];
/** anel de cereal boiando (diâmetro ≈ 6 cm, para se ler) */
export const AnelB: React.FC<{ p: V3; i?: number; t: number; s?: number }> = ({ p, i = 0, t, s = 0.06 }) => <Anel p={[p[0], p[1] + 0.008 + 0.004 * Math.sin(t * 4 + i * 2), p[2]]} r={[PI / 2 + 0.12 * Math.sin(t * 3 + i), 0, t * 0.8 + i]} s={s} c={COR_ANEL[i % 5]} />;
/** um filhote nadando: `ry` direção, meio corpo dentro d'água */
export const Nada: React.FC<{ i: number; p: V3; ry: number; t: number; bico?: number; cab?: V3; olho?: number; colar?: boolean; asa?: number; s?: number; sq?: number }> = ({ i, p, ry, t, bico, cab, olho, colar, asa, s = 1.25, sq }) => { const f = FILHOS[i], k = f.s * s; return <Filhote p={[p[0], p[1] - 0.17 * k + 0.006 * Math.sin(t * 5 + i * 1.7), p[2]]} ry={ry} rz={0.07 * Math.sin(t * 9 + i * 2)} s={k} tufo={f.tufo} nada bico={bico} cab={cab} olho={olho} olhar={f.olhar} asa={asa} sq={sq}>{colar ? <TM geo={GEO.tor} c="#ff7f5a" p={[0, -0.27, -0.03]} r={[PI / 2 - 0.2, 0, 0]} s={[0.56, 0.56, 1.1]} ol={0.9} /> : null}</Filhote>; };
/** os seis sentados na boia que ele veste; `c` = centro da boia, `fr` = para onde é a frente (rad) */
export const SeisNaBoia: React.FC<{ c: V3; fr: number; t: number; r?: number; olha?: (i: number) => V3; bico?: (i: number) => number; pula?: (i: number) => number; abaixa?: number; n?: number; colar?: boolean; cheia?: (i: number) => number; asa?: (i: number) => number }> = ({ c, fr, t, r = 0.32, olha, bico, pula, abaixa = 0, n = 6, colar = true, cheia, asa }) => (<>{Array.from({ length: n }, (_, i) => { const a = fr + mix(-1.25, 1.25, i / 5), f = FILHOS[i], k = f.s * 1.25, h = pula ? pula(i) : 1; if (h <= 0.02) return null; const cb = olha ? olha(i) : [-0.35, 0, 0] as V3; return <Filhote key={i} p={[c[0] + Math.sin(a) * r, c[1] + 0.075 - 0.02 * abaixa - 0.25 * (1 - h) + 0.12 * Math.sin(PI * cl(h)) * (h < 1 ? 1 : 0), c[2] + Math.cos(a) * r]} ry={a} s={k} tufo={f.tufo} a={0} ag={0.75 + 0.25 * abaixa} cab={cb} bico={bico ? bico(i) : 0} olho={1 + 0.08 * Math.sin(t + i)} olhar={[0, 0.6]} cheia={cheia ? cheia(i) : 0} asa={asa ? asa(i) : 0}>{colar && i === 5 ? <TM geo={GEO.tor} c="#ff7f5a" p={[0, -0.27, -0.03]} r={[PI / 2 - 0.2, 0, 0]} s={[0.56, 0.56, 1.1]} ol={0.9} /> : null}</Filhote>; })}</>);
/** onde os cordões do capuz saem, no mundo (k = −1, 1) */
export const cordao = (j: J, k: number, desce = 0): V3 => { const v = j.neck.clone().add(new THREE.Vector3(k * 0.09, -0.1 - desce, 0.31).applyQuaternion(j.qc)).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
void F; void M; void P; void add3; void ease; void kf; void mix3; void rnd; void sm; void win; void naCabeca; void mundo; void Traco; type _x = Pose | PoseP | World;
