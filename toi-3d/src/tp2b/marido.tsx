// O MARIDO DA DONA NORA · doze anos descascando batata num banquinho, sem sobremesa e sem reclamar. Magro, camisa azul listrada, avental, barba até o joelho, um monte de casca até a cintura.
import React from "react";
import * as THREE from "three";
import { Def, Pose, World, naCabeca, solve } from "../v4/cena-util";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, Seg, TM, Traco, fioLiso } from "../v4/malha";
import { GIL as BASE } from "../v4/elenco";
import { corpoTurma } from "../elenco/turma-corpo";
import { morador } from "../elenco/rosto/povo";
import { V as Boneco } from "../v4/l1-util";
import { Ctx } from "../v4/palco";
import { noPeito } from "../v4/coisas-l1";
import { mundo } from "../v4/util-l2";
import { Copias } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { Curativo } from "./coisas-c04";

const PELO = "#cfc8dc";
export const MARIDO: Def = morador("varal-ele", { ...BASE, id: "m-marido", pessoa: corpoTurma("marido"), k: 0.55, leg: 0.84, torso: 0.9, sh: 0.29, arm: 0.96, aR: 0.078, lR: 0.09, girth: 0.72, depth: 0.7, neck: 0.05, kind: "shirt", top: "#7fb2e8", topD: "#ffffff", legs: "#6d5a86", shoe: "#8a5a3c", shoeD: "#4a2f20", hair: "topo", hairC: PELO, hairD: "#a79fc0", glasses: undefined, paint: "listras", face: { ...BASE.face, stache: undefined, wr: false, bags: 0.4 } } as Def);

// ---------------- a barba de doze anos: uma folha grossa de fios, do queixo ao joelho ----------------
const NU = 40, NV = 34;
class BarbaLonga { g = new THREE.BufferGeometry(); P = new Float32Array((NU + 1) * (NV + 1) * 3);
  constructor() { const U: number[] = [], I: number[] = []; for (let i = 0; i <= NV; i++) for (let j = 0; j <= NU; j++) { U.push(j / NU, 1 - i / NV); if (i < NV && j < NU) { const a = i * (NU + 1) + j, b = a + NU + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } } this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); }
  /** `cam` = pontos do queixo à ponta, no mundo; `x` = eixo da largura */
  set(cam: V3[], x: THREE.Vector3, t: number) { const C = new THREE.CatmullRomCurve3(cam.map((p) => new THREE.Vector3(...p)), false, "centripetal"); let k = 0;
    for (let i = 0; i <= NV; i++) { const v = i / NV, q = C.getPoint(v), T = C.getTangent(v), N = T.clone().cross(x).normalize().multiplyScalar(-1), larg = mix(0.16, 0.1, sm(0.1, 0.7, v)) * Math.sqrt(cl(0.12 + v / 0.16)) * (1 - sm(0.62, 1, v) ** 1.6 * 0.86), gros = mix(0.075, 0.05, v) * (1 - 0.75 * sm(0.75, 1, v)), sx = 0.018 * Math.sin(v * 7 + t * 0.9) * v;
      for (let j = 0; j <= NU; j++) { const a = (j / NU) * 2 * PI, m = 1 + 0.085 * Math.sin(a * 9 + v * 5) + 0.05 * Math.sin(a * 17 - v * 9) * v, w = Math.cos(a) * larg * m + sx, h = Math.sin(a) * gros * m; this.P[k++] = q.x + x.x * w + N.x * h; this.P[k++] = q.y + x.y * w + N.y * h; this.P[k++] = q.z + x.z * w + N.z * h; } }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }
type S = { p: Pose; w: World };
const Barba: React.FC<{ s: S; t: number }> = ({ s, t }) => { const B = React.useMemo(() => new BarbaLonga(), []), j = solve(MARIDO, s.p, s.w), ry = s.w.ry ?? 0, X = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry)), f = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), q = naCabeca(MARIDO, j, [0, -0.36, 0.42]), pe = noPeito(j, [0, -0.42, 0.42]).p, jo = [0, 1].map((i) => j.kne[i].clone().applyMatrix4(j.root)), m = jo[0].clone().add(jo[1]).multiplyScalar(0.5), so = (a: V3, k: number, y: number): V3 => [a[0] + f.x * k, a[1] + y, a[2] + f.z * k], mm: V3 = [m.x, m.y, m.z];
  return <TM geo={B.set([q, so(pe, 0.1, 0.05), so(pe, 0.11, -0.08), so(mm, -0.02, 0.13), so(mm, 0.08, 0.06), so(mm, 0.13, -0.08)], X, t)} c="#f3eefb" mat={fioLiso("#f3eefb")} ol={0.6} />; };

// ---------------- o canto dele ----------------
const cascaG = () => { const P: THREE.Vector3[] = [], n = 26; const g = new THREE.BufferGeometry(), V: number[] = [], I: number[] = []; for (let i = 0; i <= n; i++) { const u = i / n, a = u * 4.4, r = 0.05 - 0.016 * u, w = 0.013 * Math.sin(PI * Math.min(0.94, u + 0.06)); for (const s of [-1, 1]) V.push(Math.cos(a) * r, 0.032 * u + s * w, Math.sin(a) * r); if (i < n) { const b = i * 2; I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } g.setAttribute("position", new THREE.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); void P; return g; };
let cg: THREE.BufferGeometry | null = null, ms: [V3, V3, V3, string][] | null = null;
/** monte de casca: um cone em volta do banquinho, furado no meio, onde ficam as pernas dele */
const monte = () => (ms ??= Array.from({ length: 520 }, (_, i): [V3, V3, V3, string] => { const lado = i % 3 === 0 ? -1 : 1, a = rnd(i * 3.1) * 2 * PI, d = Math.sqrt(rnd(i * 7.7)), cx = lado * 0.4, R = lado > 0 ? 0.36 : 0.3, H = lado > 0 ? 0.52 : 0.36, x = cx + R * d * Math.cos(a), z = 0.06 + R * 0.9 * d * Math.sin(a), y = H * (1 - d) ** 0.85 * (0.9 + 0.2 * rnd(i)) + 0.015, k = 0.95 + 0.6 * rnd(i * 5); return [[x, y, z], [rnd(i * 2) * 6, rnd(i * 4) * 6, rnd(i * 6) * 6], [k, k, k], ["#b57f45", "#9c6a35", "#e9cf92", "#c79556", "#f1dcab"][i % 5]]; }));
export const Cascas: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => { cg ??= cascaG(); return (<group position={p} rotation={[0, ry, 0]}>{[[0.4, 0.33, 0.48], [-0.4, 0.27, 0.32]].map(([x, r, h], i) => <mesh key={i} position={[x, h / 2, 0.06]} material={mat("comida", "#a87844", { varia: 0.4 })} receiveShadow castShadow><coneGeometry args={[r, h, 24]} /></mesh>)}<Copias geo={cg} ms={monte()} m={mat("comida", "#ffffff", { lado: THREE.DoubleSide, cf: 0.2 })} /></group>); };
const batG = () => { const g = new THREE.SphereGeometry(0.5, 32, 22), P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.07 * Math.sin(x * 9 + 1) + 0.06 * Math.sin(y * 8 + z * 6); P.setXYZ(i, x * k * 1.35, y * k, z * k * 0.95); } g.computeVertexNormals(); return g; };
let bG: THREE.BufferGeometry | null = null;
export const Batata: React.FC<{ p: V3; r?: V3; s?: number; nua?: number }> = ({ p, r, s = 0.1, nua = 0 }) => (<group position={p} rotation={r} scale={s}><mesh geometry={(bG ??= batG())} material={mat("comida", "#c08a4c", { varia: 0.4, mancha: 0.4 })} castShadow receiveShadow />{nua > 0 ? <mesh geometry={bG} material={mat("comida", "#ffe9a8", { cf: 0.4 })} scale={[1.02, 1.03, 1.04]} position={[0.02, 0.03, 0.05]} rotation={[0, 0, 0.1]} castShadow /> : null}</group>);
/** banquinho de três pés, com o assento gasto. `y` = altura do assento */
export const Banquinho: React.FC<{ p: V3; y?: number }> = ({ p, y = 0.25 }) => (<group position={p}><mesh geometry={GEO.cyl} material={mat("madeira", "#c98a4a", { gasto: 0.9 })} position={[0, y - 0.022, 0]} scale={[0.32, 0.044, 0.32]} castShadow receiveShadow />{[0.5, 2.6, 4.7].map((a, i) => <Seg key={i} a={[0.1 * Math.cos(a), y - 0.03, 0.1 * Math.sin(a)]} b={[0.17 * Math.cos(a), 0, 0.17 * Math.sin(a)]} r={0.018} c="#a86c34" />)}</group>);
/** avental amarrado no pescoço e na cintura: pano que cai do peito ao colo, com o bolso remendado */
const avG = () => { const g = new THREE.PlaneGeometry(1, 1, 22, 26), P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const u = P.getX(i) + 0.5, v = 0.5 - P.getY(i), a = (u - 0.5) * 2, larg = mix(0.2, 0.33, sm(0.2, 0.55, v)); P.setXYZ(i, a * larg, -0.3 - 0.46 * v, 0.31 - 0.19 * a * a - 0.02 * Math.cos(a * 9) * v + 0.035 * Math.sin(PI * v)); } g.computeVertexNormals(); return g; };
let aG: THREE.BufferGeometry | null = null;

/** onde ele senta: canto do balcão, encostado na ponta direita */
export const CANTO: V3 = [-0.62, 0, -3.42], RY_M = 0.3;
const L = (x: number, z: number): V3 => [CANTO[0] + Math.cos(RY_M) * x + Math.sin(RY_M) * z, 0, CANTO[2] - Math.sin(RY_M) * x + Math.cos(RY_M) * z];
export const sentaM = (p: Pose, o: Partial<World> = {}): S => { const a = L(-0.2, 0.4), b = L(0.2, 0.4), y = 0.25 + 0.05 - (MARIDO.foot + MARIDO.leg) * MARIDO.k; return { p, w: { pos: [CANTO[0], y, CANTO[2]], ry: RY_M, wf0: [[a[0], 0.06, a[2]], 1], wf1: [[b[0], 0.06, b[2]], 1], pl0: [-0.79, -0.51, 0.34], pl1: [0.79, -0.51, 0.34], ...o } }; };
/** o marido inteiro, com barba, avental, faca de legume e a batata nas mãos. `corta` 0..1 = a fita de casca que cresce */
export const Marido: React.FC<{ c: Ctx; cam: V3; at: (u: number) => S; q?: number; seed?: number; vida?: number; batata?: boolean; corta?: number; diz?: [number, number]; semMonte?: boolean }> = ({ c, cam, at, q = 1200, seed = 3, vida = 0.5, batata = true, corta = 0.5, diz, semMonte }) => { const s = at(c.tt), j = solve(MARIDO, s.p, s.w), pt = noPeito(j, [0, 0, 0]), K = MARIDO.k, A = mundo(j, 0, 0.09), B = mundo(j, 1, 0.09); aG ??= avG();
  return (<><Boneco c={c} d={MARIDO} cam={cam} q={q} seed={seed} vida={vida} at={at} diz={diz} mao0={<Curativo />} /><Banquinho p={CANTO} />{semMonte ? null : <Cascas p={CANTO} ry={RY_M} />}
    <Traco.Provider value={0.0195 * K}><Barba s={s} t={c.t} /><group position={pt.p} quaternion={pt.q} scale={K}><mesh geometry={aG} material={mat("brim", "#fff1d6", { lado: THREE.DoubleSide })} castShadow receiveShadow /></group>
      {batata ? <><Batata p={[A[0], A[1] + 0.035, A[2]]} r={[0.2, 0.5, 0.3 + 0.4 * corta]} s={0.1} nua={1} /><group position={[B[0], B[1] + 0.03, B[2]]} rotation={[0.2, 0.3, 1.1]}><TM geo={GEO.capo} c="#e8453b" s={[0.022, 0.04, 0.022]} /><mesh geometry={GEO.capo} material={mat("aluminio", "#dfe4ee")} position={[0, 0.07, 0]} scale={[0.02, 0.045, 0.006]} /></group>
        <Copias geo={(cg ??= cascaG())} m={mat("comida", "#ffffff", { lado: THREE.DoubleSide, cf: 0.2 })} ms={Array.from({ length: 5 }, (_, i): [V3, V3, V3, string] => { const k = cl(corta * 5 - i) * 0.9; return [[A[0] + 0.02, A[1] - 0.03 - 0.036 * i, A[2] + 0.04], [0, i * 4.4, 0.1 * Math.sin(c.t * 4 + i)], [k, k, k], i % 2 ? "#e9cf92" : "#b57f45"]; })} /></> : null}</Traco.Provider></>); };
void PI;
