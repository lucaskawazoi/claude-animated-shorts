// A corrente de monstros (cena 14 e 15): cada um segura o pé do outro, do seu pé até o bico do ganso. E o telhado onde ela escorrega.
import { ChamineFora, TelhadoFora } from "../pecas/fora/telhado";
import { arte2 } from "../pecas/arte";
import { Copias, superficie } from "../pecas/formas";
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { Seg, Traco, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { solve } from "../v4/atuar";
import { F } from "../v4/cena-util";
import { P0 } from "../v4/util-l2";
import { LIA } from "../elenco/gente";
import { O } from "./c01";
import { FILA, NaFila, Um } from "./medos2";
import { Escuro } from "./medos";
import { EU_RUA_CUR } from "./roupas";
import { LIAP, S, naCara } from "./util8";

type Elo = { f: NaFila; L: number };
const m13 = (f: NaFila): Elo => ({ f, L: 1.32 * f.s });
/** do seu pé para cima. `L` = quantos metros cada um ocupa, do pé dele à mão que segura o de cima */
export const ELOS: Elo[] = [{ f: { q: "escuro", s: 0.85 }, L: 2.35 }, { f: { q: "trovao", s: 0.95 }, L: 1.3 }, { f: { q: "ralo", s: 0.8 }, L: 1.6 }, { f: { q: "elevador", s: 0.6 }, L: 2.0 }, { f: { q: "olhos", s: 0.72 }, L: 1.4 }, { f: { q: "aranha", s: 0.8 }, L: 1.2 }, ...FILA.slice(4, 32).map(m13), m13({ q: "meia", s: 0.8 })];
const BASE = (() => { let s = 0; return ELOS.map((e) => { const a = s; s += e.L; return a; }); })();
export const COMPR = BASE[BASE.length - 1] + ELOS[ELOS.length - 1].L;
/** `curva(s)` = ponto do mundo a `s` metros do seu pé. Cada um segura o de baixo com uma mão e é segurado pela outra. `frente` = para onde a barriga deles olha. `de`/`ate` = quais elos desenhar. `vao(j)` = metros que ainda faltam para a mão `j` fechar (0 = agarrada). `mole` 0..1 = quanto o corpo fica em pé em vez de acompanhar a corrente */
export const Corrente: React.FC<{ curva: (s: number) => V3; t: number; frente?: V3; de?: number; ate?: number; cara?: (i: number) => object; vao?: (j: number) => number; mole?: number; zig?: number; /** metros que o corpo do elo sai de lado (+ = para a esquerda da corrente) */ lado?: (i: number) => number; balanca?: number }> = ({ curva, t, frente = [-1, 0, 0], de = 0, ate = ELOS.length, cara = () => ({}), vao = () => 0, mole = 0.35, zig = 0.3, lado = () => 0, balanca = 0.05 }) => {
  const Y1 = new THREE.Vector3(0, 1, 0), P = (q: number) => new THREE.Vector3(...curva(q)), garra = (j: number): THREE.Vector3 => { const q = j < ELOS.length ? BASE[j] : COMPR, a = P(q); if (j === 0 || j === ELOS.length) return a; const T1 = P(q + 0.1).sub(P(q - 0.1)).normalize(), X = new THREE.Vector3().crossVectors(T1, new THREE.Vector3(...frente)).normalize(); return a.addScaledVector(X, (j % 2 ? 1 : -1) * zig * Math.abs(T1.dot(Y1) * 0.5 + 0.5 * (1 - mole))); };
  let solto = 0; for (let j = 0; j < de; j++) solto += vao(j);
  return <>{ELOS.map(({ f, L }, i) => { if (i < de || i >= ate) return null; solto += vao(i); const A = garra(i), B = garra(i + 1), T1 = B.clone().sub(A).normalize(), g = Y1.clone().multiplyScalar(solto); A.add(g); B.add(g); const sg = T1.y >= -0.15 ? 1 : -1, up = Y1.clone().multiplyScalar(mole).addScaledVector(T1, sg * (1 - mole)).normalize(), Z = new THREE.Vector3(...frente); Z.addScaledVector(up, -Z.dot(up)).normalize(); const X = new THREE.Vector3().crossVectors(up, Z), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, up, Z)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), balanca * Math.sin(t * 3.1 + i * 1.3))), O1 = A.clone().add(B).multiplyScalar(0.5).addScaledVector(up, -0.5 * L).addScaledVector(X, lado(i)), inv = q.clone().invert(), loc = (v: THREE.Vector3): V3 => { const w = v.clone().sub(O1).applyQuaternion(inv).multiplyScalar(1 / f.s); return [w.x, w.y, w.z + 0.08]; }, a = loc(A), b = loc(B), e = new THREE.Euler().setFromQuaternion(q), baixoNaM0 = a[0] < b[0];
    return <Um key={i} f={f} p={[O1.x, O1.y, O1.z]} r={[e.x, e.y, e.z]} t={t + i * 0.37} m0={baixoNaM0 ? a : b} m1={baixoNaM0 ? b : a} h0="punho" h1="punho" br={0.8} bo={0.45} ab={1.15} ol={[0.5 * Math.sin(t * 2 + i), -0.6]} {...(f.q === "escuro" ? { manga: 6, km: [0.5, 0.5] as [number, number] } : {})} {...cara(i)} />; })}</>; };
void Escuro;

// ---------------- o último telhado da cidade: casa do lado sul da avenida, em frente de onde estava o tênis
/** beirada (calha) e cumeeira; `x0` = onde a corrente passa */
export const CASA = { x0: -200.55, xc: -199.9, w: 9.9, yB: 5.7, zB: 5.84, yC: 9.56, zC: 10.6 };
/** metros de telha da calha à cumeeira */
export const LT = Math.hypot(CASA.yC - CASA.yB, CASA.zC - CASA.zB);
/** ponto da telha: `v` 0 = calha, 1 = cumeeira; `n` = quanto acima dela */
export const noTelhado = (x: number, v: number, n = 0): V3 => { const dy = CASA.yC - CASA.yB, dz = CASA.zC - CASA.zB, L = Math.hypot(dy, dz); return [x, mix(CASA.yB, CASA.yC, v) + (n * dz) / L, mix(CASA.zB, CASA.zC, v) - (n * dy) / L]; };
export const INCL = Math.atan2(CASA.yC - CASA.yB, CASA.zC - CASA.zB);
const telhaG = (() => { const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 1, false, -PI / 2, PI); g.rotateX(PI / 2); return g; })();
const CT = ["#e8694a", "#d95a3e", "#f07c58", "#c94f38"];
/** telhas em fileiras, a calha e a cumeeira. `solta(i, j)` 0..1 = a telha pulou */
type Tel = { solta?: (x: number, v: number) => number };
/** o telhado do catálogo (`pecas/fora/telhado`) no lugar deste: telha uma a uma, musgo, calha; por cima, só as telhas que pulam */
const telhaSoltaG = () => superficie("tp8-telha-solta", (u, v) => { const x = (u - 0.5) * 0.36, r = v < 0.22 ? Math.sqrt(1 - (1 - v / 0.22) ** 2) : 1; return [x * r, 0.03 - 0.34 * x * x + 0.002 * Math.sin(v * 30), 0.36 - 0.72 * v]; }, 16, 20, 0.026);
const TelhadoArte: React.FC<Tel> = ({ solta = () => 0 }) => { const E = 1.5, NX = 24, NV = 12, ms: [V3, V3, number, string][] = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NV; j++) { const x = CASA.xc + ((i + 0.5) / NX - 0.5) * CASA.w, v = (j + 0.5) / NV, k = solta(x, v); if (k < 0.015) continue; const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(-INCL + 0.06 - 1.2 * k, 0.5 * k * (rnd(i + j) - 0.5), 1.4 * k * (rnd(i * 3 + j) - 0.5), "YXZ"))); ms.push([noTelhado(x, v, 0.06 + 0.5 * k), [e.x, e.y, e.z], 1, CT[Math.floor(rnd(i * 3.1 + j) * 4)]]); }
  return <><group position={noTelhado(CASA.xc, 0.5, 0)} rotation={[PI / 2 - 0.78 - INCL, 0, 0]}><group rotation={[0, PI, 0]} scale={E}><TelhadoFora p={[0, 0, 0]} w={CASA.w / E} d={LT / E} uso={false} trilha={null} condutor={false} chao={5} sem={7} atras oitao="#ffd9a8" /></group></group>{ms.length ? <Copias geo={telhaSoltaG()} ms={ms} m="barro" o={{ m: 0.42, gasto: 0.5, lasca: 0.2, sob: "#f2a681", lado: THREE.DoubleSide }} /> : null}</>; };
export const Telhado: React.FC<Tel> = (q) => (arte2() ? <TelhadoArte {...q} /> : <TelhadoV {...q} />);
const TelhadoV: React.FC<Tel> = ({ solta = () => 0 }) => { const NX = 24, NV = 12, m = React.useMemo(() => { const q = new THREE.InstancedMesh(telhaG, toonM("#ffffff", "body"), NX * NV); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; const c = new THREE.Color(); for (let i = 0; i < NX * NV; i++) q.setColorAt(i, c.set(CT[Math.floor(rnd(i * 3.1) * 4)])); return q; }, []);
  const o = React.useMemo(() => { const q = new THREE.InstancedMesh(telhaG, new THREE.MeshBasicMaterial({ color: "#2a1b3d", side: THREE.BackSide }), NX * NV); q.frustumCulled = false; return q; }, []), M = new THREE.Matrix4(), Qd = new THREE.Quaternion(), P = new THREE.Vector3(), S3 = new THREE.Vector3(), lt = CASA.w / NX, lv = Math.hypot(CASA.yC - CASA.yB, CASA.zC - CASA.zB) / NV;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NV; j++) { const x = CASA.xc + (i - NX / 2 + 0.5) * lt, v = (j + 0.5) / NV, k = solta(x, v), p = noTelhado(x, v, 0.02 + 0.5 * k); P.set(...p); Qd.setFromEuler(new THREE.Euler(-INCL + 0.06 - 1.2 * k, 0.5 * k * (rnd(i + j) - 0.5), 1.4 * k * (rnd(i * 3 + j) - 0.5), "YXZ")); m.setMatrixAt(i * NV + j, M.compose(P, Qd, S3.set(lt * 1.12, 0.17, lv * 1.18))); o.setMatrixAt(i * NV + j, M.compose(P, Qd, S3.set(lt * 1.22, 0.215, lv * 1.24))); } m.instanceMatrix.needsUpdate = o.instanceMatrix.needsUpdate = true;
  const xa = CASA.xc - CASA.w / 2, xb = CASA.xc + CASA.w / 2; return <><primitive object={m} dispose={null} /><primitive object={o} dispose={null} /><mesh position={noTelhado((xa + xb) / 2, 0.5, -0.1)} rotation={[-INCL + PI / 2, 0, 0]} receiveShadow><planeGeometry args={[CASA.w, LT]} /><meshToonMaterial color="#a8432f" side={THREE.DoubleSide} /></mesh>
    <Traco.Provider value={0.025}><Seg a={[xa, CASA.yB - 0.12, CASA.zB - 0.12]} b={[xb, CASA.yB - 0.12, CASA.zB - 0.12]} r={0.1} c="#fff4e2" /><Seg a={[xa, CASA.yC + 0.05, CASA.zC]} b={[xb, CASA.yC + 0.05, CASA.zC]} r={0.17} c="#c94f38" />{[-1, 1].map((k) => <Seg key={k} a={[k < 0 ? xa : xb, CASA.yB - 0.1, CASA.zB]} b={[k < 0 ? xa : xb, CASA.yC, CASA.zC]} r={0.1} c="#fff4e2" />)}</Traco.Provider></>; };
export const Chamine: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => arte2() ? <group position={p} scale={1.6 * s}><ChamineFora p={[0, 0, 0]} sem={3} /></group> : <Traco.Provider value={0.03}><group position={p} scale={s}><Cx s={[0.8, 1.8, 0.8]} p={[0, 0.7, 0]} c="#b5654a" rd={0.05} mk="body" /><Cx s={[1.0, 0.18, 1.0]} p={[0, 1.62, 0]} c="#fff4e2" rd={0.05} mk="body" /></group></Traco.Provider>;
/** a corrente pendurada na calha: sobe reta do seu pé até a beirada e segue deitada pela telha até o ganso */
export const pelaCalha = (pe: V3) => (s: number): V3 => { const y0 = pe[1], topo = CASA.yB + 0.32, h = topo - y0; if (s < h) { const u = s / h; return [mix(pe[0], CASA.x0, u), y0 + s, mix(pe[2], CASA.zB - 0.3, u * u)]; } return noTelhado(CASA.x0, (s - h) / LT, 0.32); };

// ---------------- você de cabeça para baixo, nariz com nariz
export const LIA15: V3 = [-201.2, 0.15, 3.42], CHAO15 = 0.15;
const cabY = (d: typeof LIA, s: S) => naCara(d, s, [0, 0, 0])[1];
const LIA_Y = cabY(LIAP, { p: P0(F.neutro, {}), w: { pos: LIA15, ry: PI / 2 } });
/** `dy` = quanto acima do ponto de parada; a cabeça para na altura da dela */
/** pendurado pelo pé direito em qualquer lugar do ar: `pos` = onde fica o quadril */
export const PENDE = (p: any = {}) => ({ ...P0(F.neutro, { m0: [0.28, 0.86, 0.1], m1: [0.28, 0.86, 0.1], h0: "solta", h1: "solta", tu: 0.1 }), ...p, fz: PI, f0: [0, 0, 0], f1: [0.16, 0.24, 0.34], p1: 0.5, ag: 0.04 }) as any;
export const aoContrario = (p: any, dy = 0, dx = 0, ry = O): S => { const pose = PENDE(p), s0: S = { p: { ...P0(F.neutro, { fz: PI }) }, w: { pos: [CASA.x0 + dx, 0, 3.42], ry } }, y = cabY(EU_RUA_CUR, s0); return { p: pose, w: { pos: [CASA.x0 + dx, LIA_Y - y + dy, 3.42], ry } }; };
/** tornozelo que o escuro segura */
export const peDele = (s: S): V3 => { const j = solve(EU_RUA_CUR, s.p, s.w), v = j.ank[0].clone().applyMatrix4(j.root); return [v.x, v.y, v.z]; };
void cl;
