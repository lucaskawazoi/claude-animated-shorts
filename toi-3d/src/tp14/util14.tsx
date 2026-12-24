// O que toda cena do TP14 usa: atalho de plano, gente com o olho adiantado, coisas de metal grudadas nas costas dele, o plim, a portinha.
import React from "react";
import * as THREE from "three";
import { Ctx, Cam, Vivo } from "../v4/palco";
import { Def, J, Pose, World, solve, viva } from "../v4/atuar";
import { PI, V3, cl, rnd, sm } from "../v4/num";
import { GEO, Placa, Traco, desenho } from "../v4/malha";
import { ColherNova } from "../pecas/comida/talher";
import { arte2 } from "../pecas/arte";
import { Digital, ParafusoCostas, PortinhaNova } from "../pecas/ferro/robo";
import { Preso, mira, naRoupa } from "../elenco/objetos-adultos";
import { HEROI } from "../elenco/gente";
import { liso } from "./liso";
import type { Plano14, Rua, Saida14 } from "./Ep";

export type S = { p: Pose; w: World };
export type At = (T: number) => S;
/** escreve a atuação em segundos desde o corte; o olho chega 3 quadros antes da cabeça e a sobrancelha 1,5 */
export const L = (c: Ctx, f: (u: number) => S): At => (T) => { const u = T - (c.t - c.tt), s = liso(f, u), o = liso(f, u + 0.12).p, b = liso(f, u + 0.06).p; return { ...s, p: { ...s.p, gx: o.gx, gy: o.gy, b0: b.b0, b1: b.b1 } }; };
export const pl = (id: string, t0: number, f: Plano14["f"]): Plano14 => ({ id: `q${id}`, t0, f });
type GP = Omit<React.ComponentProps<typeof Vivo>, "at" | "t" | "t0" | "cam"> & { c: Ctx; cam: V3; f: (u: number) => S };
/** gente em cena: `f` em segundos desde o corte. Adulto com corpo próprio: `<Adulto de={NoraE} …>` */
export const Gente: React.FC<GP> = ({ c, cam, f, ...r }) => <Vivo {...r} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam} />;
export const Adulto: React.FC<{ de: React.FC<any>; c: Ctx; cam: V3; f: (u: number) => S; seed?: number; q?: number; a?: any }> = ({ de: C, c, cam, f, ...r }) => <C {...r} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam} />;
/** plano na rua ou no pátio (tela da cidade). `rua.sombra` = onde está a ação */
export const naRua = (cam: Cam, nos: React.ReactNode, o: Omit<Partial<Saida14>, "rua"> & { hora?: number; rua?: Partial<Rua> } = {}): Saida14 => { const { hora = 9.5, rua, ...r } = o; return { cam, nos, ...r, rua: { hora, ...rua } }; };
/** luz de frente, sem sombra: tira o rosto do azul */
export const LuzCara: React.FC<{ de: V3; a: V3; c?: string; k?: number }> = ({ de, a, c = "#ffe9cf", k = 0.6 }) => { const l = React.useMemo(() => new THREE.DirectionalLight(), []); l.color.set(c); l.intensity = k; l.position.set(...de); l.target.position.set(...a); l.target.updateMatrixWorld(); return <><primitive object={l} /><primitive object={l.target} /></>; };
/** ponto preso à cabeça (raio 0,5, frente +z) no mundo */
export const naCara = (d: Def, s: S, o: V3): V3 => { const j = solve(d, s.p, s.w), v = new THREE.Vector3(...o).multiplyScalar(d.headK).applyQuaternion(j.qh).add(j.head).applyMatrix4(j.root); return [v.x, v.y, v.z]; };

// ---------------- o que gruda nele ----------------
/** as vinte colheres: [altura no tronco 0..1 ou 2 = na nuca, ângulo em volta (PI = no meio das costas), para onde o cabo aponta (rad, 0 = direita de quem o vê de costas), quanto abre] */
const LEQUE: [number, number, number, number][] = [[0.62, 0.0, 1.5, 0.5], [0.44, 0.26, 0.35, 0.42], [0.46, -0.28, 2.8, 0.45], [0.7, 0.42, 0.7, 0.4], [0.72, -0.44, 2.5, 0.42], [0.26, 0.1, -1.1, 0.5], [0.24, -0.34, -2.2, 0.4], [0.6, 0.62, 0.1, 0.36], [0.62, -0.66, 3.1, 0.36], [0.3, 0.52, -0.5, 0.4], [0.8, 0.02, 1.75, 0.3], [0.1, 0.36, -0.95, 0.4], [0.1, -0.12, -1.75, 0.42], [0.6, 0.72, 0.35, 0.36], [0.6, -0.74, 2.8, 0.36], [0.42, 0.86, -0.15, 0.3], [0.44, -0.9, 3.4, 0.3], [2, -0.34, 2.7, 0.3], [2, 0.4, 0.45, 0.3], [0.7, -0.05, -1.45, 0.62]];
const AZ = new THREE.Vector3(0, 0, 1);
/** cabo colorido, nunca do verde do moletom: de longe é a cor que conta as colheres. A última (19) é a amarela do voo */
export const AMARELA = "#ffce26"; const CABOS = ["#ff6a8c", "#fff4e2", "#4fb2ff", "#ff8a2b", AMARELA];
/** colheres nas costas. `n` quantas · `treme` 0..1 tilinta · `chega` 0..1 da última (entra voando) */
export const NasCostas: React.FC<{ c: Ctx; f: (u: number) => S; d?: Def; n?: number; treme?: number; sem?: number[]; seed?: number; gola?: boolean; parafuso?: boolean; vida?: number; /** colher i → segundo do plano em que ela gruda (vem voando de fora do quadro) */ chega?: Record<number, number>; filhos?: (j: J, p: Pose) => React.ReactNode }> = ({ c, f, d = HEROI, n = 20, treme = 0.25, sem = [], seed = 1, gola = true, parafuso = true, vida = 1, chega, filhos }) => (<Preso d={d} at={L(c, f)} t={c.t} seed={seed} vida={vida}>{(j, p) => (<>
  {LEQUE.slice(0, n).map(([u, a, cabo, abre], i) => { if (sem.includes(i)) return null; const vem = chega?.[i], kv = vem === undefined ? 1 : cl((c.tt - vem) / 0.24 + 1); if (kv <= 0) return null; let P: THREE.Vector3, q: THREE.Quaternion; if (u > 1) { const dir = new THREE.Vector3(Math.sin(PI - a), -0.02 + 0.3 * (i % 2), Math.cos(PI - a)).normalize(); P = dir.clone().multiplyScalar(0.565 * d.headK).applyQuaternion(j.qh).add(j.head); q = j.qh.clone().multiply(mira(dir)); } else { /* em cima do capuz, não por dentro dele */ const cap = 0.105 * sm(0.5, 0.66, u) * (1 - sm(0.5, 0.95, Math.abs(a))); ({ p: P, q } = naRoupa(d, j, u, PI - a, 0.035 + cap)); } const tr = treme * 0.13 * Math.sin(c.t * (33 + 5 * rnd(i)) + i * 2.3) * (0.5 + 0.5 * Math.sin(c.t * 3.1 + i)) + (vem !== undefined && kv >= 1 ? 0.5 * Math.exp(-(c.tt - vem) * 8) * Math.sin((c.tt - vem) * 62) : 0), lon = 1 - kv ** 1.4; if (lon > 0) P = P.clone().add(new THREE.Vector3(a < 0 ? 0.55 : -0.55, 0.5, 0).multiplyScalar(lon)).add(AZ.clone().applyQuaternion(q).multiplyScalar(0.75 * lon));
    return <group key={i} position={P} quaternion={q}><group rotation={[0, 0, cabo + PI + tr + 7 * lon]}><group rotation={[0, abre + 0.9 * lon, 0]}><ColherNova r={[PI / 2, 0, 0]} s={2.8} cor={i === 19 ? AMARELA : CABOS[i % 5]} /></group></group></group>; })}
  {gola ? (() => { const g = naRoupa(d, j, 0.93, PI - 0.3, 0.05); return <Digital p={[g.p.x, g.p.y, g.p.z]} q={g.q} s={1.7} />; })() : null}
  {parafuso ? (() => { const g = naRoupa(d, j, 0.52, PI + 0.02, 0.006); return <ParafusoCostas p={[g.p.x, g.p.y, g.p.z]} q={g.q} s={1.5} sai={0.004 + 0.004 * Math.abs(p.y)} gira={treme * 0.2 * Math.sin(c.t * 21)} />; })() : null}
  {filhos?.(j, p)}</>)}</Preso>);
/** a portinha na cabeça dele: `dir` no espaço da cabeça (padrão: atrás da orelha esquerda de quem o vê de costas) */
export const NaNuca: React.FC<{ c: Ctx; f: (u: number) => S; d?: Def; dir?: V3; s?: number; abre?: number; giro?: number; luz?: number; bate?: number; r?: number; seed?: number; vida?: number; roda?: number }> = ({ c, f, d = HEROI, dir = [-0.42, -0.02, -0.9], s = 0.17, abre = 0.16, giro = 0, luz = 1, bate = 0, r = 0.55, seed = 1, vida = 1, roda = 0 }) => <Preso d={d} at={L(c, f)} t={c.t} seed={seed} vida={vida}>{(j) => { const v = new THREE.Vector3(...dir).normalize(); return <group position={v.clone().multiplyScalar(r * d.headK).applyQuaternion(j.qh).add(j.head)} quaternion={j.qh.clone().multiply(mira(v))}><group rotation={[0, 0, roda]}><PortinhaNova s={s} abre={abre} giro={giro} luz={luz} bate={bate} /></group></group>; }}</Preso>;

// ---------------- o plim ----------------
const anelT = () => desenho("tp14-anel", 2, 2, 200, (g) => { for (const [r, w, o] of [[0.8, 0.1, 0.35], [0.8, 0.045, 1]] as const) { g.strokeStyle = `rgba(255,232,140,${o})`; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, b = i % 2 ? 0.93 : 0.98; g.strokeStyle = "rgba(255,246,205,0.95)"; g.lineWidth = 0.03; g.beginPath(); g.moveTo(Math.cos(a) * 0.88, Math.sin(a) * 0.88); g.lineTo(Math.cos(a) * b, Math.sin(a) * b); g.stroke(); } });
/** anel de luz do plim em `p`; `u` = segundos desde o plim */
export const Plim: React.FC<{ p: V3; u: number; cam: V3; s?: number }> = ({ p, u, cam, s = 0.5 }) => { const k = cl(u / 0.45); return u < 0 || k >= 1 ? null : <><Placa t={anelT()} p={p} s={s * (0.25 + 1.0 * Math.sqrt(k))} cam={cam} op={1 - sm(0.45, 1, k)} o={16} rot={u * 2} /><Placa t={anelT()} p={p} s={s * (0.12 + 0.6 * Math.sqrt(k))} cam={cam} op={0.8 * (1 - sm(0.3, 0.8, k))} o={16} rot={-u * 3} /></>; };
void GEO; void Traco; void AZ; void arte2;
