// A BEIRA DO LAGO no TP10: os dois no banco. Cenas 4, 10, 11e, 14 e 15 usam daqui.
//   const eu = no("neto", (u) => seq(u, […])), vo = no("vo", (u) => seq(u, […]));   → `at` já sentado, com o pé no chão (o dele balança)
//   nos: <><BeiraLago …/><Dupla c={c} cam={cam} eu={eu} vo={vo} /></>
import React from "react";
import * as THREE from "three";
import { Vivo, Ctx, Cam, Saida } from "../v4/palco";
import { Def, Pose, PoseP, World, solve } from "../v4/atuar";
import { V3, cl, mix, sm } from "../v4/num";
import { GEO, TM, Traco, toonM } from "../v4/malha";
import { mundo } from "../v4/util-l2";
import { HEROI } from "../elenco/gente";
import { VELHO } from "../tp7/velho-corpo";
import { BANCO, BeiraLago, BeiraP, LuzBeira, neblina } from "../pecas/lojas/beira";
import { altoMargem } from "../pecas/lojas/margem";
import type { HoraLago } from "../pecas/lojas/agua";

export type S10 = { p: Pose; w: World };
export type At10 = (u: number) => S10;
/** altura do tampo e profundidade de quem senta, no mundo */
export const TAMPO = BANCO[1] + 0.46, ZQ = BANCO[2] + 0.02;
/** x de cada um no banco: o avô no lugar gasto dele; o menino começa mais longe e escorrega para perto */
export const X_VO = -0.42, X_NETO = 0.34, X_PERTO = 0.08;
/** senta alguém no banco olhando a água (ry = π) ou virado `gira` rad para o meio. `x` pode andar */
export const no = (quem: "vo" | "neto", pose: (u: number) => Pose, o: { x?: number | ((u: number) => number); gira?: number | ((u: number) => number); balanca?: number; w?: (u: number) => Partial<World> } = {}): At10 => (u) => {
  const d = quem === "vo" ? VELHO : HEROI, k = d.k, f = <T,>(v: T | ((u: number) => T) | undefined, z: T): T => (typeof v === "function" ? (v as (u: number) => T)(u) : v ?? z), x = f(o.x, quem === "vo" ? X_VO : X_NETO), g = f(o.gira, quem === "vo" ? -0.28 : 0.28), ry = Math.PI + g, quadril = (d.foot + d.leg * 0.985) * k, p = pose(u);
  const frente = (lado: number, dz: number, y: number): V3 => { const s = lado * d.hip * 1.15 * k; return [x + s * Math.cos(ry) + dz * Math.sin(ry), y, ZQ - s * Math.sin(ry) + dz * Math.cos(ry)]; }, bal = (o.balanca ?? 1) * 0.045, chao = (z: number) => altoMargem(x, z) + d.foot * k;
  const pe = (i: 0 | 1): [V3, number] => { const s = i ? 1 : -1; if (quem === "vo") { const q = frente(s, 0.4 + 0.03 * i, 0); return [[q[0], chao(q[2]) + 0.005, q[2]], 1]; } const q = frente(s, 0.36 + bal * Math.sin(u * 2.1 + i * 2.2), 0); return [[q[0], TAMPO - 0.26 + 0.02 * Math.cos(u * 2.1 + i * 2.2), q[2]], 1]; };
  return { p: { ...p, f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], pp: p.pp - 0.06 }, w: { pos: [x, TAMPO + 0.085 - quadril, ZQ], ry, k, wf0: pe(0), wf1: pe(1), ...(o.w?.(u) ?? {}) } }; };
export const Dupla: React.FC<{ c: Ctx; cam: Cam; eu?: At10; vo?: At10; q?: [number, number]; dizEu?: [number, number]; dizVo?: [number, number]; cabecaEu?: React.ReactNode; semOl?: boolean }> = ({ c, cam, eu, vo, q = [1400, 1400], dizEu, dizVo, cabecaEu }) => { const T = c.t - c.tt, fx = (a: At10): At10 => (t) => a(t - T); return (<>
  {vo ? <Vivo d={VELHO} at={fx(vo)} t={c.t} t0={T} cam={cam.p} q={q[1]} seed={3} diz={dizVo} /> : null}{eu ? <Vivo d={HEROI} at={fx(eu)} t={c.t} t0={T} cam={cam.p} q={q[0]} seed={1} diz={dizEu} cabeca={cabecaEu} /> : null}</>); };
/** mão i de quem está em `s`, no mundo */
export const maoDe = (d: Def, s: S10, i: 0 | 1): V3 => mundo(solve(d, s.p, s.w), i, 0.02);

// ---------------- provisórios (a peça boa entra com o mesmo nome: src/pecas/lojas/vigia.tsx) ----------------
const CX = new THREE.BoxGeometry(1, 1, 1);
const VERSO = "#e8453b", FRENTE = "#fff6e4", NAIPE = ["#e8453b", "#2f7df0", "#f2a01c", "#38a05a"];
export const Carta10: React.FC<{ p: V3; r?: V3; vira?: boolean; k?: number; s?: number }> = ({ p, r = [0, 0, 0], vira, k = 0, s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={CX} c={vira ? FRENTE : VERSO} s={[0.075, 0.11, 0.004]} /><TM geo={CX} c={vira ? VERSO : FRENTE} p={[0, 0, -0.003]} s={[0.075, 0.11, 0.003]} />{vira ? [[0, 0], [0.018, 0.03], [-0.018, -0.03]].slice(0, 1 + (k % 3)).map(([x, y], i) => <mesh key={i} geometry={GEO.sph} material={toonM(NAIPE[k % 4])} position={[x, y, 0.003]} scale={[0.022, 0.022, 0.003]} />) : null}</group>);
/** leque na mão: as costas para quem olha de frente (−z local do dono) */
export const Leque10: React.FC<{ p: V3; ry?: number; n?: number; abre?: number; cai?: number }> = ({ p, ry = 0, n = 5, abre = 1, cai = 0 }) => (<group position={p} rotation={[0.25 + cai, ry, 0]}>{Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * 0.2 * abre; return <Carta10 key={i} p={[-0.07 * Math.sin(a) * 1.4, 0.055 * Math.cos(a), 0.004 * i]} r={[0, 0, a]} />; })}</group>);
/** a lanterna da bicicleta, a última luz da cidade: `aceso` 0..1. Traz a luz de verdade junto */
export const Lanterna10: React.FC<{ p: V3; aceso?: number; luz?: number }> = ({ p, aceso = 1, luz = 1 }) => (<group position={p}><TM geo={GEO.cyl} c="#c9d3e6" r={[Math.PI / 2, 0, 0]} s={[0.12, 0.1, 0.12]} /><mesh geometry={GEO.sph} material={new THREE.MeshBasicMaterial({ color: new THREE.Color("#5a5c86").lerp(new THREE.Color("#ffe2a0"), aceso) })} position={[0, 0, -0.05]} scale={[0.1, 0.1, 0.04]} />{aceso * luz > 0.01 ? <pointLight color="#ffbf70" intensity={3.4 * aceso * luz} distance={7} decay={1.6} position={[0, 0.06, -0.16]} /> : null}</group>);
/** cachecol enrolado no pescoço, `v` voltas (0 a 4): cada volta de uma cor, a última sobe até o nariz */
export const Voltas10: React.FC<{ s: S10; d?: Def; v: number }> = ({ s, d = HEROI, v }) => { const j = solve(d, s.p, s.w), n = j.neck.clone().applyMatrix4(j.root), h = j.head.clone().applyMatrix4(j.root), up = h.clone().sub(n).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), up), k = s.w.k ?? d.k; return (<Traco.Provider value={0.01}>{["#ff7a4d", "#2f9df0", "#ffd23f", "#c75fd0"].map((c, i) => { const a = cl(v - i); if (a <= 0) return null; const o = n.clone().addScaledVector(up, k * (0.02 + 0.085 * i)); return <TM key={i} geo={GEO.torF} c={c} p={[o.x, o.y, o.z]} q={q} s={[k * (0.66 + 0.05 * i) * mix(1.6, 1, a), k * (0.6 + 0.05 * i) * mix(1.6, 1, a), k * 0.62]} />; })}</Traco.Provider>); };

// ---------------- o quadro ----------------
export type Q10 = { cam: Cam; nos?: React.ReactNode; hora?: HoraLago; beira?: Partial<BeiraP>; luz?: React.ReactNode; k?: number; foco?: V3; faixa?: number; boke?: number; tremor?: [number, number, number]; vin?: number; sat?: number };
/** uma `Saida` na beira do lago, com a arte nova, a luz e a névoa da hora */
export const naBeira = (c: Ctx, q: Q10): Saida => { const hora = q.hora ?? "noite", lz = q.beira?.acesas === 0 && hora === "noite" ? "estrelas" : hora, poste = q.beira?.poste ?? (hora === "noite" ? 1 : 0); return { arte: 2, cam: { near: 0.05, far: 260, ...q.cam }, foco: q.foco, faixa: q.faixa ?? 1.6, boke: q.boke ?? 1, ao: 0.3, vin: q.vin ?? 0.08, sat: q.sat, tremor: q.tremor, nevoa: neblina(lz), luz: <><LuzBeira hora={lz} poste={poste} k={q.k} />{q.luz}</>, nos: <><BeiraLago t={c.t} hora={hora} {...q.beira} poste={poste} luz={false} />{q.nos}</> }; };
export { sm };
