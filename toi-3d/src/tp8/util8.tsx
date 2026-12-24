// TP8 · os atalhos que toda cena usa. O jeito de escrever: `c02.tsx`. A direção: ~/.local/share/my-hub/topete-ep2/linha/tp8/direcao.md.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Vivo, voz } from "../v4/palco";
import { Def, Pose, World, seq, solve } from "../v4/atuar";
import { F } from "./caras8";
import { PI, V3, mix, mix3, sm } from "../v4/num";
import { GEO, TM } from "../v4/malha";
import { mundo } from "../v4/util-l2";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import type { SaidaC } from "../cidade/cena";
import type { Plano8 } from "./Ep";
import { comSalto } from "./caretas8";
import { LUME, PELE } from "../pecas/materia";
import { Chinelo, LuzCasa } from "./lugar-casa";
import { EU_CASA, EU_CUR, EU_RUA_CUR, LIA_PJ } from "./roupas";

export type S = { p: Pose; w: World };
export type At = (T: number) => S;
/** a Lia de pijama rosa de patinho e meia (cenas de noite); de dia ela é `LIA` */
export const LIAP: Def = LIA_PJ;
export { DUDA, HEROI, LIA, TEO };
/** escreve a atuação em segundos desde o corte; devolve no relógio do filme (é o que `Vivo` recebe) */
export const L = (c: Ctx, f: (u: number) => S): At => (T) => f(T - (c.t - c.tt));
/** o mesmo, com a careta da hora (`caretas8.ts`) */
export const comCareta = (d: Def, at: At): At => (T) => { const s = at(T), p = comSalto(d.id, T, s.p, [!!s.w.w0, !!s.w.w1]); return p === s.p ? s : { ...s, p }; };
/** a boca na voz: larga e redonda. A `fala` do palco abre o dobro para baixo, e com a boca pequena da pose virava um rasgo do nariz ao queixo */
const comFala = (at: At, diz?: [number, number]): At => !diz ? at : (T) => { const s = at(T), v = T < diz[0] || T > diz[1] ? 0 : voz(T); if (v < 0.04) return s; const p = s.p, m = Math.min(1, v * 1.15); return { ...s, p: { ...p, mo: Math.max(p.mo * 0.4, 0.1 + 0.34 * m), mw: Math.max(p.mw, 0.56) * (1.05 + 0.14 * Math.sin(T * 21)), mr: Math.min(1, 0.3 + p.mr * 0.4 + 0.25 * Math.max(0, Math.sin(T * 35.7))), te: Math.max(p.te < 0.75 ? p.te : 0.3, 0.3), mv: 0, ms: p.ms * 0.5 } }; };
/** boca aberta de quem não está falando nunca fica parada: gargalhada abre e fecha, susto treme de leve, quem dorme ronca devagar (parada, lê como foto) */
export const bocaViva = (at: At, seed: number, diz?: [number, number]): At => (T) => { const s = at(T), p = s.p; if (p.mo <= 0.4 || (p as any).ct || (diz && T >= diz[0] && T <= diz[1] && voz(T) >= 0.04)) return s; const [v, a] = p.fe > 0.5 ? [13.4, 0.2] : p.o0 < 0.12 ? [3.1, 0.22] : [6.2, 0.11]; return { ...s, p: { ...p, mo: p.mo * (1 - a + a * Math.sin(T * v + seed * 1.7)) } }; };
/** gente com nome. `f(u)` = pose e lugar, em segundos desde o corte */
export const Gente: React.FC<{ d: Def; c: Ctx; cam: Cam; f: (u: number) => S } & Partial<Omit<React.ComponentProps<typeof Vivo>, "d" | "at" | "t" | "t0" | "cam">>> = ({ d, c, cam, f, q = 1000, seed = 1, diz, ...r }) => <Vivo d={d} at={bocaViva(comFala(comCareta(d, L(c, f)), diz), seed, diz)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={q} seed={seed} {...r} />;
export const Eu: React.FC<Omit<React.ComponentProps<typeof Gente>, "d"> & { d?: Def }> = ({ d = HEROI, ...r }) => <Gente d={d} seed={1} {...r} />;
/** você em casa, de noite: moletom, calça de pijama e meia */
export const EuCasa: typeof Eu = (r) => <Eu {...r} d={r.d ?? EU_CASA} />;
/** você na rua às três da manhã: calça de pijama e tênis (com o curativo) */
export const EuRua: typeof Eu = (r) => <Eu {...r} d={r.d ?? EU_RUA_CUR} />;
/** você de dia, da cena 4 (depois do conserto) em diante: o tênis direito tem o curativo na ponta */
export const EuCur: typeof Eu = (r) => <Eu {...r} d={r.d ?? EU_CUR} />;
export const Lia: React.FC<Omit<React.ComponentProps<typeof Gente>, "d"> & { d?: Def }> = ({ d = LIAP, ...r }) => <Gente d={d} seed={4} {...r} />;
/** na rua o rosto também é redondo: claro para o lado da lua ou do sol, lavanda do outro. A `TelaCidade` zera isto a cada quadro; por isso aqui também é a cada quadro */
const RostoRua8: React.FC = () => { PELE.value.y = 0.8; return null; };
/** deriva: câmera parada ganha um arco lento em volta do alvo (2% da altura do quadro por segundo) e um avanço de 1,5% por segundo, zero no MEIO do plano, que é o quadro aprovado. Câmera que já anda fica como está. `FIXA` = plano que não pode mexer (11.8: bloco preto quando ela anda) */
const FIXA = new Set(["11.8"]), QUIETA = new Map<string, number>();
const deriva = (id: string, c: Ctx, f: (c: Ctx) => SaidaC, s: SaidaC): SaidaC => { if (FIXA.has(id)) return s; let k = QUIETA.get(id);
  if (k === undefined) { const q = [0.05, 0.35, 0.65, 0.95].map((u) => { const tt = c.d * u, t = c.t - c.tt + tt; return f({ ...c, t, tt, f: Math.round(t * 25) }).cam; }); let m = 0; for (let i = 1; i < q.length; i++) { const D = [q[i - 1], q[i]].map((x) => new THREE.Vector3(...x.l).sub(new THREE.Vector3(...x.p))); m += D[0].angleTo(D[1]) + new THREE.Vector3(...q[i].p).distanceTo(new THREE.Vector3(...q[i - 1].p)) / D[0].length() + Math.abs(q[i].fov / q[i - 1].fov - 1); } k = Math.max(0, 1 - m / (0.9 * c.d) / 0.016); QUIETA.set(id, k); }
  if (k <= 0) return s; const u = c.tt - c.d / 2, lado = Math.sin([...id].reduce((n, x) => n * 31 + x.charCodeAt(0), 7) % 1000) > 0 ? 1 : -1, g = Math.max(-0.055, Math.min(0.055, lado * k * u * 0.02 * s.cam.fov * Math.PI / 180)), z = 1 - Math.max(-0.05, Math.min(0.05, 0.015 * k * u)), { p, l } = s.cam, x = p[0] - l[0], w = p[2] - l[2], C = Math.cos(g), S = Math.sin(g);
  return { ...s, cam: { ...s.cam, p: [l[0] + (x * C + w * S) * z, l[1] + (p[1] - l[1]) * z, l[2] + (w * C - x * S) * z] } }; };
/** plano de rua (cidade inteira em volta). `o`: hora, lugar, deixas, sem, semGente… (`src/cidade/USO.md`) */
export const pl = (id: string, t0: number, f: (c: Ctx) => SaidaC, o: Partial<Omit<Plano8, "id" | "t0" | "f">> = {}): Plano8 => ({ id: `m${id}`, t0, f: (c) => { const s = deriva(id, c, f, f(c)); return { ...s, nos: <><RostoRua8 />{s.nos}</> }; }, ...o });
/** rosto redondo por padrão (claro de um lado, sombra lavanda do outro). Só ao montar, como o `Zera` do palco: a luz do lugar, que vem depois, pode trazer a sua */
const Rosto8: React.FC = () => { React.useMemo(() => { PELE.value.set(0.96, 1, 0.4); LUME.value.w = 0; }, []); return null; };
/** plano de interior: palco da v4, com a luz que o plano trouxer */
export const pc = (id: string, t0: number, f: (c: Ctx) => SaidaC): Plano8 => ({ id: `m${id}`, t0, casa: true, f: (c) => { const s = deriva(id, c, f, f(c)); return { ...s, luz: <><Rosto8 />{s.luz}</> }; } });
/** interior da casa de noite. `banho` 0..1 a luz âmbar; `alvo`/`r` = onde a sombra é nítida */
/** o que se vê onde a casa cortada acaba (em vez do azul do palco) */
const Fora8: React.FC<{ c: string }> = ({ c }) => <mesh scale={60} renderOrder={-60} frustumCulled={false}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} side={THREE.BackSide} depthWrite={false} fog={false} /></mesh>;
export const deNoite = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { banho?: number; lua?: number; alvo?: V3; r?: number; frente?: number; de?: V3 } = {}): SaidaC => { const { banho = 0, lua = 1, alvo = cam.l, r = 2.6, frente, de, ...s } = o; return { cam, luz: <LuzCasa alvo={alvo} r={r} banho={banho} lua={lua} frente={frente} de={de} />, nos: <>{nos}<Fora8 c="#1b1650" /></>, vin: 0.42, ao: 0.16, boke: 1.6, faixa: 1.4, ...s }; };
/** interior da casa de manhã */
export const deDia = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { alvo?: V3; r?: number } = {}): SaidaC => { const { alvo = cam.l, r = 2.6, ...s } = o; return { cam, luz: <LuzCasa alvo={alvo} r={r} dia={1} />, nos: <>{nos}<Fora8 c="#ffe0b4" /></>, vin: 0.24, ao: 0.16, boke: 1.6, faixa: 1.6, ...s }; };
/** a palma da mão `i` (0 = direita dele, 1 = esquerda) no mundo */
export const mao = (d: Def, s: S, i: 0 | 1, dy = 0.02): V3 => mundo(solve(d, s.p, s.w), i, dy);
/** ponto preso à cabeça (raio 0,5, frente +z) no mundo */
export const naCara = (d: Def, s: S, o: V3 = [0, -0.2, 0.62]): V3 => { const j = solve(d, s.p, s.w), v = new THREE.Vector3(...o).multiplyScalar(d.headK).applyQuaternion(j.qh).add(j.head).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** ponto do mundo → espaço de quem está em `o`, girado `ry`, no tamanho `s` (para `m0`/`m1` dos medos) */
export const de = (p: V3, o: V3, ry = 0, s = 1): V3 => { const x = p[0] - o[0], z = p[2] - o[2]; return [(x * Math.cos(ry) - z * Math.sin(ry)) / s, (p[1] - o[1]) / s, (x * Math.sin(ry) + z * Math.cos(ry)) / s]; };
/** câmera que vai de `a` a `b` entre os instantes `t0` e `t1` */
export const vai = (a: Cam, b: Cam, t0: number, t1: number, tt: number): Cam => { const u = sm(t0, t1, tt); return { p: mix3(a.p, b.p, u), l: mix3(a.l, b.l, u), fov: mix(a.fov, b.fov, u), roll: mix(a.roll ?? 0, b.roll ?? 0, u) }; };
/** sentado: o quadril fica em `w.pos` (a altura do assento − 0,03) */
export const SENTADA = (y = 0.42): Partial<Pose> => ({ ag: 0.9, f0: [0.06, y * 0.25, 0.7], f1: [0.06, y * 0.25, 0.7] });
/** a Lia de meia branca (o chinelo é objeto: `NosPes`) */
export const LIAM: Def = LIA_PJ;
/** calça os chinelos nos pés de alguém. `c` = cor de cada pé (0 = direito dela, −x); `null` = pé sem chinelo */
export const NosPes: React.FC<{ d: Def; s: S; c?: [string | null, string | null] }> = ({ d, s, c = ["#ff8fc0", "#ff8fc0"] }) => { const j = solve(d, s.p, s.w), k = (s.w.k ?? d.k) * (d.lR / 0.095), ry = s.w.ry ?? 0; return <>{([0, 1] as const).map((i) => { if (!c[i]) return null; const a = j.ank[i].clone().applyMatrix4(j.root), pt = i ? s.p.p1 : s.p.p0; return <group key={i} position={[a.x, a.y - 0.085 * k, a.z]} rotation={[0, ry, 0]}><group rotation={[pt, 0, 0]}><Chinelo p={[0, -0.03 * k, 0.07 * k]} c={c[i]!} s={k * 2.05} /><TM geo={GEO.sph} c={c[i]!} p={[0, 0.083 * k, 0.125 * k]} s={[0.25 * k, 0.235 * k, 0.15 * k]} ol={0.7} /><TM geo={GEO.sphM} c="#ffffff" p={[0, 0.2 * k, 0.135 * k]} s={0.06 * k} ol={0.6} /></group></group>; })}</>; };
/** Lia de meia e chinelo, tudo junto */
export const LiaCh: React.FC<Omit<React.ComponentProps<typeof Gente>, "d"> & { pes?: [string | null, string | null] }> = ({ pes, ...r }) => <><Gente d={LIAM} seed={4} {...r} /><NosPes d={LIAM} s={r.f(r.c.tt)} c={pes} /></>;
/** deitado de costas, cabeça para trás do lado para onde aponta −(frente); rosto virado para a direita dele */
export const DEITADO8 = (o: Partial<Pose> = {}): Pose => ({ ...seq(1, [[0, [F.dormindo, { fx: -1.45, tu: 2.1, np: 0.12, cp: 0.2, ny: -0.75, nr: 0.05, m0: [0.35, -0.5, 0.35], m1: [0.35, -0.5, 0.35] }]]]), ...o });
/** você na sua cama (cabeça no travesseiro, em x −1,6) e a Lia na dela (cabeça em z 0,34) */
export const CAMA_EU: World = { pos: [-0.92, 0.34, -1.1], ry: PI / 2, k: 0.56 }, CAMA_LIA: World = { pos: [1.62, 0.26, 0.93], ry: 0 };
/** de mãos dadas: o ponto entre os dois, na altura da mão dela */
export const JUNTOS = (x: number, z: number, y = 0.4): V3 => [x, y, z];
