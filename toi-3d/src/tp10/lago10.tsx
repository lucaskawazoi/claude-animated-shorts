// A BEIRA DO LAGO no TP10: os dois no banco. Cenas 4, 10, 11e, 14 e 15 usam daqui.
//   const eu = no("neto", (u) => seq(u, […])), vo = no("vo", (u) => seq(u, […]));   → `at` já sentado, com o pé no chão (o dele balança)
//   nos: <><BeiraLago …/><Dupla c={c} cam={cam} eu={eu} vo={vo} /></>
import { largo, macioA } from "./gente10";
import React from "react";
import { Cx, TM } from "./pecas10";
import * as THREE from "three";
import { Vivo, Ctx, Cam, Saida } from "../v4/palco";
import { Def, F, Pose, PoseP, World, seq, solve } from "../v4/atuar";
import { V3, cl, mix, sm } from "../v4/num";
import { GEO, toonM } from "../v4/malha";
import { mundo } from "../v4/util-l2";
import { BiciVo, corpoVo } from "./bicivo";
import { HEROI } from "../elenco/gente";
import { VELHO } from "../tp7/velho-corpo";
import { PELE } from "../pecas/materia";
import { P, geo } from "../pecas/formas";
import { BANCO, BeiraLago, BeiraP, LuzBeira, neblina } from "../pecas/lojas/beira";
import { altoMargem } from "../pecas/lojas/margem";
import type { HoraLago } from "../pecas/lojas/agua";

export type S10 = { p: Pose; w: World };
export type At10 = (u: number) => S10;
/** altura do tampo e profundidade de quem senta, no mundo */
export const TAMPO = BANCO[1] + 0.46, ZQ = BANCO[2] + 0.02;
/** x de cada um no banco: o avô no lugar gasto dele; o menino começa mais longe e escorrega para perto */
export const X_VO = -0.45, X_NETO = 0.42, X_PERTO = 0.16;
/** senta alguém no banco olhando a água (ry = π) ou virado `gira` rad para o meio. `x` pode andar */
export const no = (quem: "vo" | "neto", pose: (u: number) => Pose, o: { x?: number | ((u: number) => number); gira?: number | ((u: number) => number); balanca?: number; w?: (u: number) => Partial<World> } = {}): At10 => (u) => {
  const d = quem === "vo" ? VELHO : HEROI, k = d.k, f = <T,>(v: T | ((u: number) => T) | undefined, z: T): T => (typeof v === "function" ? (v as (u: number) => T)(u) : v ?? z), x = f(o.x, quem === "vo" ? X_VO : X_NETO), g = f(o.gira, quem === "vo" ? -0.28 : 0.28), ry = Math.PI + g, quadril = (d.foot + d.leg * 0.985) * k, p = pose(u);
  const frente = (lado: number, dz: number, y: number): V3 => { const s = lado * d.hip * 1.15 * k; return [x + s * Math.cos(ry) + dz * Math.sin(ry), y, ZQ - s * Math.sin(ry) + dz * Math.cos(ry)]; }, bal = (o.balanca ?? 1) * 0.045, chao = (z: number) => altoMargem(x, z) + d.foot * k;
  const pe = (i: 0 | 1): [V3, number] => { const s = i ? 1 : -1; if (quem === "vo") { const q = frente(s, 0.4 + 0.03 * i, 0); return [[q[0], chao(q[2]) + 0.005, q[2]], 1]; } const q = frente(s, 0.36 + bal * Math.sin(u * 2.1 + i * 2.2), 0); return [[q[0], TAMPO - 0.26 + 0.02 * Math.cos(u * 2.1 + i * 2.2), q[2]], 1]; };
  return { p: { ...p, f0: [0.02, 0.4, 0.5], f1: [0.02, 0.4, 0.5], pp: p.pp - 0.06 }, w: { pos: [x, TAMPO + 0.085 - quadril, ZQ], ry, k, wf0: pe(0), wf1: pe(1), ...(o.w?.(u) ?? {}) } }; };
export const Dupla: React.FC<{ c: Ctx; cam: Cam; eu?: At10; vo?: At10; q?: [number, number]; dizEu?: [number, number]; dizVo?: [number, number]; cabecaEu?: React.ReactNode; /** voltas de cachecol: [dele, sua] */ cach?: [number, number] }> = ({ c, cam, eu, vo, q = [1400, 1400], dizEu, dizVo, cabecaEu, cach = [0, 0] }) => { const T = c.t - c.tt, fx = (a: At10): At10 => (t) => a(t - T); return (<>
  {vo ? <Vivo d={VELHO} at={(t) => largo(macioA(fx(vo))(t), t, dizVo)} t={c.t} t0={T} cam={cam.p} q={q[1]} seed={3} /> : null}{eu ? <Vivo d={HEROI} at={(t) => largo(macioA(fx(eu))(t), t, dizEu)} t={c.t} t0={T} cam={cam.p} q={q[0]} seed={1} cabeca={cabecaEu} /> : null}{vo && cach[0] > 0 ? <Voltas10 s={vo(c.tt)} d={VELHO} v={cach[0]} /> : null}{eu && cach[1] > 0 ? <Voltas10 s={eu(c.tt)} v={cach[1]} /> : null}</>); };
/** mão i de quem está em `s`, no mundo */
export const maoDe = (d: Def, s: S10, i: 0 | 1): V3 => mundo(solve(d, s.p, s.w), i, 0.02);

// ---------------- provisórios (a peça boa entra com o mesmo nome: src/pecas/lojas/vigia.tsx) ----------------
const CX = new THREE.BoxGeometry(1, 1, 1);
const VERSO = "#e8453b", FRENTE = "#fff6e4", NAIPE = ["#e8453b", "#2f7df0", "#f2a01c", "#38a05a"];
export const Carta10: React.FC<{ p: V3; r?: V3; vira?: boolean; k?: number; s?: number }> = ({ p, r = [0, 0, 0], vira, k = 0, s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={CX} c={vira ? FRENTE : VERSO} s={[0.075, 0.11, 0.004]} /><TM geo={CX} c={vira ? VERSO : FRENTE} p={[0, 0, -0.003]} s={[0.075, 0.11, 0.003]} />{vira ? [[0, 0], [0.018, 0.03], [-0.018, -0.03]].slice(0, 1 + (k % 3)).map(([x, y], i) => <mesh key={i} geometry={GEO.sph} material={toonM(NAIPE[k % 4])} position={[x, y, 0.003]} scale={[0.022, 0.022, 0.003]} />) : null}</group>);
/** leque na mão: as costas para quem olha de frente (−z local do dono) */
export const Leque10: React.FC<{ p: V3; ry?: number; n?: number; abre?: number; cai?: number }> = ({ p, ry = 0, n = 5, abre = 1, cai = 0 }) => (<group position={p} rotation={[0.25 + cai, ry, 0]}>{Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * 0.2 * abre; return <Carta10 key={i} p={[-0.07 * Math.sin(a) * 1.4, 0.055 * Math.cos(a), 0.004 * i]} r={[0, 0, a]} />; })}</group>);
/** a lanterna da bicicleta, a última luz da cidade: `aceso` 0..1. Traz a luz de verdade junto */
export const Lanterna10: React.FC<{ p: V3; aceso?: number; luz?: number }> = ({ p, aceso = 1, luz = 1 }) => (<group position={p}><TM geo={GEO.cyl} c="#c9d3e6" r={[Math.PI / 2, 0, 0]} s={[0.12, 0.1, 0.12]} /><mesh geometry={GEO.sph} material={new THREE.MeshBasicMaterial({ color: new THREE.Color("#5a5c86").lerp(new THREE.Color("#ffe2a0"), aceso) })} position={[0, 0, -0.05]} scale={[0.1, 0.1, 0.04]} />{aceso * luz > 0.01 ? <pointLight color="#ffbf70" intensity={9 * aceso * luz} distance={9} decay={1.5} position={[0, 0.06, -0.16]} /> : null}</group>);
/** cachecóis no pescoço, `v` voltas (0 a 4), um de cada cor, empilhados do ombro ao queixo (a boca fica livre: nele a pilha é mais baixa); as pontas caem no peito. `d` = de quem é o pescoço */
const LA10 = ["#f2643c", "#2f8fe0", "#ffc93a", "#b85ac8"];
export const volta = (i: number) => geo(`vl10-${i}`, () => { const R = [0.31, 0.35, 0.39, 0.42][i], g = new THREE.TorusGeometry(R, 0.082, 18, 132), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k), y = a.getY(k), z = a.getZ(k), t = Math.atan2(y, x), cx = R * Math.cos(t), cy = R * Math.sin(t), f = 1 + 0.07 * Math.cos(t * 44) + 0.1 * Math.sin(t * 3 + i * 2); a.setXYZ(k, cx + (x - cx) * f, cy + (y - cy) * f, z * f + 0.02 * Math.sin(t * 2 + i)); } g.computeVertexNormals(); return g; });
const ponta10 = (i: number) => geo(`pt10-${i}`, () => { const g = new THREE.BoxGeometry(0.17, 0.44 + 0.05 * i, 0.04, 14, 26, 2), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const y = a.getY(k); a.setZ(k, a.getZ(k) + 0.012 * Math.cos(a.getX(k) * 210) + 0.02 * Math.sin(y * 8 + i)); } g.computeVertexNormals(); return g; });
export const Voltas10: React.FC<{ s: S10; d?: Def; v: number }> = ({ s, d = HEROI, v }) => { const j = solve(d, s.p, s.w), n = j.neck.clone().applyMatrix4(j.root), h = j.head.clone().applyMatrix4(j.root), up = h.clone().sub(n).normalize(), qr = new THREE.Quaternion().setFromRotationMatrix(j.root), fr = new THREE.Vector3(0, 0, 1).applyQuaternion(j.qc).applyQuaternion(qr), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), up), qt = qr.clone().multiply(j.qc), k = s.w.k ?? d.k; return (<>{LA10.map((c, i) => { const a = cl(v - i); if (a <= 0) return null; const o = n.clone().addScaledVector(up, k * (d === HEROI ? -0.075 + 0.058 * i : -0.05 + 0.075 * i)), e = k * mix(1.5, 1, a), z = o.clone().addScaledVector(fr, k * (0.36 + 0.02 * i)).add(new THREE.Vector3((i % 2 ? 0.1 : -0.11) * k, -0.2 * k, 0)); return <React.Fragment key={i}><P geo={volta(i)} m="malha" c={c} o={{ varia: 0.3 }} p={[o.x, o.y, o.z]} q={q} s={e} />{a > 0.9 && i < 2 ? <P geo={ponta10(i)} m="malha" c={c} p={[z.x, z.y, z.z]} q={qt} s={k} /> : null}</React.Fragment>; })}</>); };

/** o avô na bicicleta, em qualquer ponto: `s` = metros andados (pedal), saco de pão no guidão */
export const Vem: React.FC<{ c: Ctx; cam: V3; /** saco de pão no guidão */ pao?: boolean; /** outra cara, outro corpo (memória) */ d?: Def; cara?: (u: number) => PoseP; /** a mão 1 vai a este ponto (mundo) */ mao?: V3; lanterna?: number; p: V3; ry: number; s: number; acena?: number; q?: number; diz?: [number, number] }> = ({ c, cam, p, ry, s, acena = 0, q = 900, diz, pao, d = VELHO, cara, mao, lanterna }) => { const a = s * 3.2, r = (x: number, y: number, z: number): V3 => [p[0] + x * Math.cos(ry) + z * Math.sin(ry), p[1] + y, p[2] - x * Math.sin(ry) + z * Math.cos(ry)], T = c.t - c.tt, W = corpoVo(r, s, ry, d);
  const at = (t: number) => { const u = t - T, k = acena * (0.5 + 0.5 * Math.sin(u * 9)); return { p: seq(u, [[0, [F.alegre, { fe: 0, o0: 0.9, o1: 0.9, mo: 0.1, cp: 0.24, np: -0.16 }, cara?.(u) ?? {}]]]), w: { ...W, w1: mao ? ([mao, 1] as [V3, number]) : acena > 0.5 ? ([[p[0] + 0.5, p[1] + 1.8 + 0.12 * k, p[2] + 0.1], 1] as [V3, number]) : W.w1 } }; };
  return (<><BiciVo p={p} ry={ry} s={s} acesa={lanterna} />{pao ? <group position={r(0.3, 0.7, 0.36)} rotation={[0, ry, 0.06 * Math.sin(a)]}><Cx s={[0.2, 0.3, 0.14]} c="#e2b57c" rd={0.04} />{[-0.05, 0.02, 0.07].map((x, i) => <TM key={i} geo={GEO.capo} c="#e8a24a" p={[x, 0.2 + 0.03 * i, 0]} r={[0, 0, 0.2 * (i - 1)]} s={[0.07, 0.2, 0.07]} />)}</group> : null}<Vivo d={d} at={(t) => largo(macioA(at)(t), t, diz)} t={c.t} t0={T} cam={cam} q={q} seed={3} /></>); };
// ---------------- o quadro ----------------
export type Q10 = { cam: Cam; nos?: React.ReactNode; hora?: HoraLago; beira?: Partial<BeiraP>; luz?: React.ReactNode; k?: number; foco?: V3; faixa?: number; boke?: number; tremor?: [number, number, number]; vin?: number; sat?: number };
/** a luz do lugar não pinta a pele: um banho quase frio de frente para o rosto, e a pele sem o calor da lâmpada (`e` = exposição) */
export const Pele10: React.FC<{ p: V3; e?: number; i?: number; c?: string }> = ({ p, e = 1.1, i = 1.4, c = "#dbe6ff" }) => { PELE.value.set(e, 1, 0); return <pointLight position={p} color={c} intensity={i} distance={9} decay={1} />; };
/** uma `Saida` na beira do lago, com a arte nova, a luz e a névoa da hora */
export const naBeira = (c: Ctx, q: Q10): Saida => { const hora = q.hora ?? "noite", lz = q.beira?.acesas === 0 && hora === "noite" ? "estrelas" : hora, poste = q.beira?.poste ?? (hora === "noite" ? 1 : 0); return { arte: 2, cam: { near: 0.05, far: 260, ...q.cam }, foco: q.foco, faixa: q.faixa ?? 1.6, boke: q.boke ?? 1, ao: 0.3, vin: q.vin ?? 0.08, sat: q.sat, tremor: q.tremor, nevoa: neblina(lz), luz: <><LuzBeira hora={lz} poste={poste} k={q.k} />{lz === "tarde" || lz === "manha" || lz === "dia" ? <Pele10 p={[0, 2, -1.3]} /> : null}{q.luz}</>, nos: <><BeiraLago t={c.t} hora={hora} {...q.beira} poste={poste} luz={false} />{q.nos}</> }; };
export { sm };
