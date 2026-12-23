// Gente na cidade. `Alguem` = um boneco do elenco em coordenadas do MUNDO, que se simplifica sozinho com a distância e some atrás da câmera.
// `Multidao` = dezenas de passantes leves (uma malha repetida), que andam pela calçada e percebem a câmera chegar.
import React from "react";
import * as THREE from "three";
import { Def, Pose, World } from "../v4/atuar";
import { Traco } from "../v4/malha";
import { V3, cl, sm } from "../v4/num";
import { Vivo } from "../v4/palco";
import { Gente } from "../v4/coisas-l2";
import { rnd } from "./obra";

export type At = (t: number) => { p: Pose; w: World };
type VP = React.ComponentProps<typeof Gente>;
/** `at(t)` devolve pose e lugar (w.pos no mundo). `ate` = distância em que deixa de existir */
export const Alguem: React.FC<Omit<VP, "t0" | "at"> & { at: At; t0?: number; ate?: number }> = ({ at, cam, t, d, ate = 120, q, lod, corpo, t0, ...r }) => { const w = at(t).w.pos as V3, D = Math.hypot(w[0] - cam[0], w[1] + 0.8 - cam[1], w[2] - cam[2]); if (D > ate) return null; const P = { ...r, d, at, cam, t, t0: t0 ?? Math.max(0, t - 0.7), lod: lod ?? (D > 26 ? 2 : D > 8 ? 1 : 0), q: q ?? (D > 26 ? 160 : D > 12 ? 320 : D > 5 ? 640 : 1024) }; return corpo ? <Gente {...P} corpo={corpo} /> : <Vivo {...P} />; };
/** quem está num lugar com giro: escreve `at` em coordenadas do lugar, a cidade recebe no mundo */
export const noLugar = (a: { em: (p: V3) => V3; ry: number }, f: At): At => (t) => { const s = f(t); return { p: s.p, w: { ...s.w, pos: a.em(s.w.pos as V3), ry: (s.w.ry ?? 0) + a.ry } }; };
export { Traco };

export type Passo = (i: number, t: number) => { p: V3; ry: number; /** passada: fase das pernas (rad); 0 parado */ fase: number; anda: number } | null;
const PE = (g: THREE.BufferGeometry, x: number, y: number, z: number, sx: number, sy: number, sz: number) => g.clone().scale(sx, sy, sz).translate(x, y, z);
const S = new THREE.SphereGeometry(0.5, 16, 12), C = new THREE.CapsuleGeometry(0.5, 1, 4, 10), DO = new THREE.SphereGeometry(0.5, 16, 8, 0, 6.3, 0, 1.5);
/** peças do passante, na altura de 1,5 m: cabeça grande, como o elenco */
const PEC = { cab: PE(S, 0, 0, 0, 0.6, 0.58, 0.58), cabelo: PE(DO, 0, 0.0, -0.015, 0.665, 0.65, 0.65).rotateX(-0.32), tronco: PE(C, 0, 0, 0, 0.36, 0.27, 0.3), perna: PE(C, 0, -0.17, 0, 0.13, 0.19, 0.13), braco: PE(C, 0, -0.17, 0, 0.1, 0.19, 0.1), olho: PE(S, 0, 0, 0, 0.075, 0.12, 0.03) };
const CR = ["#1f9e8f", "#8a55dd", "#ffb52e", "#3d7be0", "#e58ca4", "#38c06a", "#e8453b", "#79b4d6", "#ff7a4d", "#f3d7a0"], CC = ["#25213b", "#5a3018", "#ffcf4a", "#7a4524", "#c6ccdf", "#f0762a", "#2b2764"], CP = ["#3b3f78", "#5a4a7c", "#27509a", "#4b5b4a", "#6d3616"];
let RAMP: THREE.Texture | undefined; const tm = (c = "#ffffff") => new THREE.MeshToonMaterial({ color: c, gradientMap: (RAMP ??= (() => { const t = new THREE.DataTexture(new Uint8Array([120, 170, 215, 255]), 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })()) });
/** `n` pessoas; `anda(i, t)` diz onde cada uma está. Perto da câmera (menos de `v` m) a pessoa vira para ela, dá um pulinho e abre os braços */
export const Multidao: React.FC<{ n: number; t: number; cam: V3; anda: Passo; v?: number; ate?: number; semente?: number }> = ({ n, t, cam, anda, v = 9, ate = 150, semente = 0 }) => {
  const G = React.useMemo(() => { const g = new THREE.Group(), traco = new THREE.MeshBasicMaterial({ color: "#1a1530", side: THREE.BackSide }), mk = (geo: THREE.BufferGeometry, k: number, cor?: (i: number) => string, tinta?: boolean, base = "#ffffff") => { const m = new THREE.InstancedMesh(geo, tinta ? traco : tm(base), n * k); m.frustumCulled = false; m.castShadow = !tinta; if (cor) for (let i = 0; i < n * k; i++) m.setColorAt(i, new THREE.Color(cor(Math.floor(i / k)))); g.add(m); return m; }, r = (i: number, a: number) => rnd((i + semente) * 3.7 + a);
    const roupa = (i: number) => CR[Math.floor(r(i, 1) * CR.length)], cab = (i: number) => CC[Math.floor(r(i, 2) * CC.length)], calca = (i: number) => CP[Math.floor(r(i, 3) * CP.length)]; return { g, cab: mk(PEC.cab, 1), cabelo: mk(PEC.cabelo, 1, cab), tronco: mk(PEC.tronco, 1, roupa), perna: mk(PEC.perna, 2, calca), braco: mk(PEC.braco, 2, roupa), olho: mk(PEC.olho, 2, undefined, false, "#1a1530"), T: [mk(PEC.cab, 1, undefined, true), mk(PEC.cabelo, 1, undefined, true), mk(PEC.tronco, 1, undefined, true), mk(PEC.perna, 2, undefined, true), mk(PEC.braco, 2, undefined, true)] }; }, [n, semente]);
  const R = new THREE.Matrix4(), L = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), Z = new THREE.Matrix4().makeScale(0, 0, 0), U = new THREE.Vector3(1, 1, 1), poe = (m: THREE.InstancedMesh, i: number, x: number, y: number, z: number, rx: number, ry: number, rz: number, tr?: THREE.InstancedMesh) => { L.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), U).premultiply(R); m.setMatrixAt(i, L); if (tr) { L.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(1.055, 1.055, 1.055)).premultiply(R); tr.setMatrixAt(i, L); } };
  for (let i = 0; i < n; i++) { const a = anda(i, t), D = a ? Math.hypot(a.p[0] - cam[0], a.p[1] + 1 - cam[1], a.p[2] - cam[2]) : 1e9; if (!a || D > ate) { for (const m of [G.cab, G.cabelo, G.tronco, G.T[0], G.T[1], G.T[2]]) m.setMatrixAt(i, Z); for (const m of [G.perna, G.braco, G.olho, G.T[3], G.T[4]]) { m.setMatrixAt(i * 2, Z); m.setMatrixAt(i * 2 + 1, Z); } continue; }
    const k = sm(v, v * 0.55, D), alvo = Math.atan2(cam[0] - a.p[0], cam[2] - a.p[2]), dif = ((alvo - a.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI, ry = a.ry + dif * k * 0.8, f = a.fase * (1 - k), an = a.anda * (1 - k), pulo = k * 0.16 * Math.abs(Math.sin(t * 9 + i)), s = 0.86 + 0.26 * rnd(i * 1.9 + semente), b = 0.035 * an * Math.abs(Math.cos(f)); R.compose(new THREE.Vector3(a.p[0], a.p[1] + (b + pulo) * s, a.p[2]), Q.setFromEuler(E.set(0, ry, 0)), new THREE.Vector3(s, s, s)).clone();
    const cy = cl(((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI, -0.9, 0.9) * sm(v * 2.2, v, D); poe(G.tronco, i, 0, 0.68, 0, 0.05 * an, 0, 0, G.T[2]); poe(G.cab, i, 0, 1.23, 0.02, -0.1 * k, cy, 0.05 * Math.sin(f), G.T[0]); poe(G.cabelo, i, 0, 1.25, 0.02, -0.1 * k, cy, 0.05 * Math.sin(f), G.T[1]);
    for (const q of [0, 1]) { const z = q ? 1 : -1; poe(G.perna, i * 2 + q, z * 0.1, 0.42, 0, 0.62 * an * Math.sin(f) * z, 0, 0, G.T[3]); poe(G.braco, i * 2 + q, z * 0.2, 0.92, 0, -0.6 * an * Math.sin(f) * z - 0.3 * k, 0, z * (0.28 + 2.1 * k + 0.25 * k * Math.sin(t * 14 + i)), G.T[4]); const ca = Math.cos(cy), sa = Math.sin(cy), ex = z * 0.1, ez = 0.265; poe(G.olho, i * 2 + q, ex * ca + ez * sa, 1.24, 0.02 - ex * sa + ez * ca, 0, cy, 0); } }
  for (const m of [G.cab, G.cabelo, G.tronco, G.perna, G.braco, G.olho, ...G.T]) m.instanceMatrix.needsUpdate = true; return <primitive object={G.g} dispose={null} />; };
