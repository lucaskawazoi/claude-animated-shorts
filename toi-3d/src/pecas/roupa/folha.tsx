// A FOLHA GROSSA e o PORTADOR: a segunda roupa por cima da primeira (paletó, avental, lapela, tampa de bolso, cotoveleira).
//  · `portador` = um Pano que não se desenha: corre junto do tronco, com a folga e a dobra da peça de cima. Tudo o que é da peça de cima se prende nele.
//  · `Folha` = retalho com direito, avesso e beirada arredondada (espessura de verdade). `naPele` põe a folha em cima de um Pano.
//  · `relevo` = relevo em METROS: o do three se mede por ponto da tela e some quando a câmera chega perto; este não.
import React from "react";
import { comEstado } from "./estado";
import * as THREE from "three";
import { G } from "../../paint";
import { sm, cl, rnd } from "../../v4/num";
import type { J } from "../../v4/atuar";
import { GEO, TM, desenho } from "../../v4/malha";
import { mat } from "../materia";
import { Pano } from "./pano";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), PI = Math.PI;
export type Em = { p: THREE.Vector3; fora: THREE.Vector3; cima: THREE.Vector3; lado: THREE.Vector3 };
export const quat = (e: { lado: THREE.Vector3; cima: THREE.Vector3; fora: THREE.Vector3 }) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora));

// ---------------- relevo em metros ----------------
const pronto = new WeakSet<THREE.Material>(), CHAO = THREE.ShaderChunk.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )", "dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )", "dFdy( surf_pos.xyz )");
/** `alto` = quanto o branco do desenho de relevo fica acima do preto, em metros do filme; `pelo` = [força, cor] da penugem (o padrão é branco, e lava a cor) */
export const relevo = (m: THREE.MeshPhysicalMaterial, alto: number, pelo?: [number, string]) => { if (pronto.has(m)) return m; pronto.add(m); m.bumpScale = alto; if (pelo) { m.sheen = pelo[0]; m.sheenColor.set(pelo[1]); m.sheenRoughness = 0.55; m.specularIntensity = 0.3; } // pano não brilha
  const a = m.onBeforeCompile, k = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (s, r) => { a.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <bumpmap_pars_fragment>", CHAO).replace("#include <lights_physical_fragment>", "if (!(dot(normal, normal) > 0.25)) normal = vec3(0.0, 0.0, 1.0);\n#include <lights_physical_fragment>"); }; m.customProgramCacheKey = () => `${k()}|rl2`; return m; };
/** cor e relevo do mesmo desenho; `max` = maior lado em pontos */
export const dupla = (k: string, w: number, h: number, ppu: number, f: (rel: boolean) => (g: G) => void, max = 2048) => { const a = comEstado(k, w, h, f(false), (z, d) => desenho(`fl-${k}${z}`, w, h, ppu, d, max)), b = desenho(`flr-${k}`, w, h, ppu, f(true), max); b.colorSpace = THREE.NoColorSpace; for (const t of [a, b]) { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; } return { map: a, bump: b }; };

// ---------------- folha com espessura ----------------
const R = 3;
export class Folha { g = new THREE.BufferGeometry(); P: Float32Array; private a: THREE.Vector3[]; private n: THREE.Vector3[]; private vira = 0; private ix: number[] = [];
  /** `uv(u, v)` = lugar no desenho, 0..1 (v do desenho cresce para CIMA). u e v são os da `f` de `set` */
  constructor(public nu: number, public nv: number, uv: (u: number, v: number) => [number, number] = (u, v) => [u, 1 - v]) { const W = nu + 1 + 2 * R, H = nv + 1 + 2 * R, U = new Float32Array(W * H * 2); this.P = new Float32Array(W * H * 3); this.a = Array.from({ length: (nu + 1) * (nv + 1) }, () => V(0, 0, 0)); this.n = this.a.map(() => V(0, 0, 1));
    for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) { const k = i * W + j, [x, y] = uv(cl((j - R) / nu), cl((i - R) / nv)); U[k * 2] = x; U[k * 2 + 1] = y; if (i < H - 1 && j < W - 1) this.ix.push(k, k + 1, k + W, k + 1, k + W + 1, k + W); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); this.g.boundingSphere = new THREE.Sphere(V(0, 0, 0), 1e6); }
  /** `f` dá o ponto do direito e a direção para fora; `grossa` = espessura do pano */
  set(f: (u: number, v: number) => { p: THREE.Vector3; fora: THREE.Vector3 }, grossa = 0.012) { const { nu, nv, P, a, n } = this, w = nu + 1; for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const e = f(j / nu, i / nv); a[i * w + j].copy(e.p); n[i * w + j].copy(e.fora); }
    const out = V(0, 0, 0), t = V(0, 0, 0), H = nv + 1 + 2 * R, W = nu + 1 + 2 * R; let k = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i0 = y - R, j0 = x - R, i = Math.min(nv, Math.max(0, i0)), j = Math.min(nu, Math.max(0, j0)), r = Math.max(Math.abs(i0 - i), Math.abs(j0 - j)), q = i * w + j; let p = a[q]; const N = n[q]; let px = p.x, py = p.y, pz = p.z;
      if (r) { out.set(0, 0, 0); if (j0 !== j) out.add(t.copy(p).sub(a[i * w + (j ? j - 1 : 1)]).normalize()); if (i0 !== i) out.add(t.copy(p).sub(a[(i ? i - 1 : 1) * w + j]).normalize()); if (out.lengthSq() > 1e-9) out.normalize(); if (r === 3) { p = a[Math.min(nv - Math.min(2, nv >> 1), Math.max(Math.min(2, nv >> 1), i)) * w + Math.min(nu - Math.min(2, nu >> 1), Math.max(Math.min(2, nu >> 1), j))]; px = p.x; py = p.y; pz = p.z; } const o = [0, 0.32, 0, 0][r] * grossa, d = [0, 0.45, 1, 1.05][r] * grossa; px += out.x * o - N.x * d; py += out.y * o - N.y * d; pz += out.z * o - N.z * d; }
      P[k++] = px; P[k++] = py; P[k++] = pz; }
    if (!this.vira) { /* o lado do direito sai da folha INTEIRA: uma casa só, no meio de uma dobra funda, virava o bolso do avesso na pose sentada */ let S = 0; const e2 = V(0, 0, 0); for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const m = i * w + j; S += t.copy(a[m + 1]).sub(a[m]).cross(e2.copy(a[m + w]).sub(a[m])).dot(n[m]); } this.vira = S >= 0 ? 1 : -1; const I = this.ix; if (this.vira < 0) for (let q = 0; q < I.length; q += 3) { const s = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = s; } this.g.setIndex(I); }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals();
    // o bico dos quatro cantos fecha num ponto e ficava sem normal: um pixel ali é número inválido, e o brilho pinta o quadro inteiro de branco
    const O = this.g.attributes.normal.array as Float32Array; for (let q = 0; q < O.length; q += 3) if (!(O[q] * O[q] + O[q + 1] * O[q + 1] + O[q + 2] * O[q + 2] > 0.25)) { const e = q / 3, y = Math.floor(e / W), x = e - y * W, N = n[cl(y - R, 0, nv) * w + cl(x - R, 0, nu)]; O[q] = N.x; O[q + 1] = N.y; O[q + 2] = N.z; }
    return this.g; }
  /** em cima de um Pano: `f(u, v)` → [x da volta, u do eixo, quanto sai] */
  naPele(q: Pano, f: (u: number, v: number) => [number, number, number], grossa = 0.012, mexe?: (p: THREE.Vector3) => void) { return this.set((u, v) => { const [x, y, o] = f(u, v), e = q.em(y, x, o); mexe?.(e.p); return e; }, grossa); } }
/** quadrado → disco: a grade da folha vira um círculo de borda lisa */
export const disco = (u: number, v: number): [number, number] => { const x = u * 2 - 1, y = v * 2 - 1; return [x * Math.sqrt(1 - (y * y) / 2), y * Math.sqrt(1 - (x * x) / 2)]; };

// ---------------- portador: o Pano invisível da peça de cima ----------------
/** eixo do tronco, comprido `desce` (fração) além da barra; devolve o Pano já com o eixo. Depois, `.pele(...)` com a folga e a dobra dele */
export const eixoDoTronco = (q: Pano, tr: Pano, desce: number) => { const nT = tr.n, C = (i: number) => V(tr.C[i * 3], tr.C[i * 3 + 1], tr.C[i * 3 + 2]), P = Array.from({ length: nT }, (_, i) => C(i)); let L = 0; for (let i = 1; i < nT; i++) L += P[i].distanceTo(P[i - 1]); const T0 = P[1].clone().sub(P[0]).normalize();
  return q.eixo(Array.from({ length: q.n }, (_, k) => { const s = -desce + (1 + desce) * (k / (q.n - 1)); if (s < 0) return P[0].clone().addScaledVector(T0, s * L); const x = s * (nT - 1), i = Math.min(nT - 2, Math.floor(x)); return P[i].clone().lerp(P[i + 1], x - i); }), V(tr.A[0], tr.A[1], tr.A[2])); };
/** a saia da peça assenta em cima da coxa quando a pessoa senta ou levanta o joelho */
export const naCoxa = (j: J, r: number, cima?: THREE.Vector3) => foraDe(j.hipJ, j.kne, r, cima);
/** empurra o ponto para fora de dois membros (de `A[i]` até `B[i]`, raio `r`); `mais` = quanto acima da pele deles.
 *  Com `cima`, o que ficaria embaixo do membro deitado (coxa de quem senta) cai no lado dele: sem isso o pano rasga ao meio, metade para cima e metade para baixo */
export const foraDe = (A: THREE.Vector3[], B: THREE.Vector3[], r: number, cima?: THREE.Vector3) => { const S = [0, 1].map((i) => { const a = A[i], d = B[i].clone().sub(a), l = d.length() || 1; return { a, d: d.divideScalar(l), l }; }), c = V(0, 0, 0), h = V(0, 0, 0); return (p: THREE.Vector3, mais = 0) => { const R = r + mais; for (const s of S) { const t = cl(c.copy(p).sub(s.a).dot(s.d), 0, s.l); c.copy(s.a).addScaledVector(s.d, t); let D = p.distanceTo(c); if (cima && D < R) { h.copy(cima).addScaledVector(s.d, -cima.dot(s.d)); const L = h.length(), k = sm(0.3, 0.8, L) * sm(0, s.l * 0.45, t); if (k > 0) { h.divideScalar(L); const y = p.dot(h) - c.dot(h); if (y < 0) { p.addScaledVector(h, -y * k * 0.72); D = p.distanceTo(c); } } } if (D < R && D > 1e-4) p.sub(c).multiplyScalar(R / D).add(c); } }; };

// ---------------- o que vai costurado ----------------
/** um grupo preso num ponto do Pano (+z para fora, +y para cima) */
export const Preso: React.FC<{ q: Pano; x: number; u: number; off?: number; r?: [number, number, number]; s?: number; children: React.ReactNode }> = ({ q, x, u, off = 0, r = [0, 0, 0], s = 1, children }) => { const e = q.em(u, x, off); return <group position={e.p} quaternion={quat(e)}><group rotation={r} scale={s}>{children}</group></group>; };
export type Ponto = { p: THREE.Vector3; q: THREE.Quaternion; s: [number, number, number] };
/** muitos pontos de linha num desenho só */
export const Pontos: React.FC<{ L: Ponto[]; m: THREE.Material; geo?: THREE.BufferGeometry }> = ({ L, m, geo = GEO.capo }) => { const I = React.useMemo(() => { const x = new THREE.InstancedMesh(geo, undefined as any, L.length); x.frustumCulled = false; x.castShadow = x.receiveShadow = true; return x; }, [L.length, geo]), M = new THREE.Matrix4(), S = V(1, 1, 1); L.forEach((e, i) => I.setMatrixAt(i, M.compose(e.p, e.q, S.set(...e.s)))); I.instanceMatrix.needsUpdate = true; I.material = m; return <primitive object={I} />; };
/** pontos ao longo de um caminho no Pano. `atravessa` = giro do ponto em relação ao caminho (0 corre com ele, PI/2 cruza) */
export const costura = (q: Pano, cam: [number, number][], n: number, o: { l: number; r: number; off: number; atravessa?: number; sem?: number; torto?: number }): Ponto[] => { const L: Ponto[] = [], N = cam.length - 1, Z = V(0, 0, 1); for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * N, k = Math.min(N - 1, Math.floor(t)), f = t - k, [x0, u0] = cam[k], [x1, u1] = cam[k + 1], e = q.em(u0 + (u1 - u0) * f, x0 + (x1 - x0) * f, o.off), a = q.em(u0, x0).p, d = q.em(u1, x1).p.sub(a), s = o.sem ?? 0, ang = Math.atan2(d.dot(e.cima), d.dot(e.lado)) - PI / 2 + (o.atravessa ?? 0) + (o.torto ?? 0.15) * (rnd(i * 7 + s) - 0.5) * 2; L.push({ p: e.p, q: quat(e).multiply(new THREE.Quaternion().setFromAxisAngle(Z, ang)), s: [o.r, o.l * (0.85 + 0.3 * rnd(i * 3 + s)) * 0.5, o.r] }); } return L; };

// ---------------- botões ----------------
const FURO = 0.12;
/** polo ou canto fechado num ponto fica com normal zero, e um pixel ali estoura o quadro: aponta para fora do meio da peça */
export const semZero = <T extends THREE.BufferGeometry>(g: T): T => { const N = g.attributes.normal, p = g.attributes.position, n = V(0, 0, 0); g.computeBoundingBox(); const c = g.boundingBox!.getCenter(V(0, 0, 0)); for (let i = 0; i < N.count; i++) if (!(n.fromBufferAttribute(N, i).lengthSq() > 0.25)) { n.fromBufferAttribute(p, i).sub(c).normalize(); N.setXYZ(i, n.x, n.y, n.z || 1e-3); } return g; };
const prato = (() => { const s = new THREE.Shape().absarc(0, 0, 0.43, 0, PI * 2, false); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s.holes.push(new THREE.Path().absarc(a * FURO, b * FURO, 0.06, 0, PI * 2, true)); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 40 }); g.translate(0, 0, -0.03); return semZero(g); })();
const aro = (() => { const g = new THREE.LatheGeometry([[0.37, -0.06], [0.45, -0.06], [0.5, -0.01], [0.495, 0.05], [0.45, 0.09], [0.4, 0.085], [0.37, 0.04]].map(([x, y]) => new THREE.Vector2(x, y)), 48); g.rotateX(PI / 2); return g; })();
/** botão de quatro furos de verdade, com aro. `d` = diâmetro; `linha` = cor do fio; `x` = costurado em X (senão, em dois traços) */
export const BotaoFuros: React.FC<{ d: number; c: string; linha: string; m?: "plasticoBrilho" | "madeira" | "ceramica"; x?: boolean }> = ({ d, c, linha, m = "plasticoBrilho", x = true }) => { const M = mat(m, c, { m: 0.12 }), F = mat("algodao", linha, { m: 0.05, gasto: 0 }); return <group scale={d}><mesh geometry={GEO.cyl} material={mat("borracha", "#2a2035", { m: 0.1 })} position={[0, 0, -0.04]} rotation={[PI / 2, 0, 0]} scale={[0.86, 0.04, 0.86]} /><mesh geometry={prato} material={M} castShadow receiveShadow /><TM geo={aro} c={c} mat={M} ol={0.3} rs />{(x ? [PI / 4, -PI / 4] : [0, 0]).map((r, i) => <mesh key={i} geometry={GEO.capo} material={F} position={[x ? 0 : (i ? 1 : -1) * FURO, 0, 0.05 + 0.012 * i]} rotation={[0, 0, r]} scale={[0.075, x ? 0.18 : 0.135, 0.05]} castShadow />)}</group>; };
/** botão de couro trançado (o do paletó de tweed): quatro tiras que passam uma por cima da outra */
export const BotaoCouro: React.FC<{ d: number; c?: string }> = ({ d, c = "#9a5a2c" }) => { const M = mat("couro", c, { m: 0.1, gasto: 0.5 }), E = mat("couro", "#5a3018", { m: 0.1 }); return <group scale={d}><TM geo={GEO.sphM} c={c} mat={E} s={[1, 1, 0.42]} ol={0.35} rs />{[0, 1, 2, 3].map((k) => <group key={k} rotation={[0, 0, (k * PI) / 2 + 0.4]}><mesh geometry={GEO.sphM} material={M} position={[0.17, 0.2, 0.09]} rotation={[-0.42, 0.42, 0]} scale={[0.66, 0.36, 0.3]} castShadow receiveShadow /></group>)}<mesh geometry={GEO.sphM} material={M} position={[0, 0, 0.17]} rotation={[0, 0, 0.4]} scale={[0.26, 0.26, 0.14]} castShadow /></group>; };

// ---------------- fita: tira de pano que segue um caminho (alça, cadarço, laço) ----------------
/** `c(v)` = meio da fita; `lado(v)` = para onde corre a largura (sem ele, a fita deita no Pano e a largura cruza o caminho); `w(v)` = largura */
export const fita = (F: Folha, c: (v: number) => { p: THREE.Vector3; fora?: THREE.Vector3 }, w: (v: number) => number, grossa = 0.008, lado?: (v: number) => THREE.Vector3, curva = 0.12) => { let v0 = -1, e: { p: THREE.Vector3; fora: THREE.Vector3 } = { p: V(0, 0, 0), fora: V(0, 0, 1) }, L = V(1, 0, 0); return F.set((u, v) => { if (v !== v0) { v0 = v; const h = 0.012, m = c(v), t = c(Math.min(1, v + h)).p.clone().sub(c(Math.max(0, v - h)).p).normalize(); if (lado) { L = lado(v).clone(); L.addScaledVector(t, -L.dot(t)).normalize(); e = { p: m.p, fora: L.clone().cross(t).normalize() }; } else { L = m.fora!.clone().cross(t).normalize(); e = { p: m.p, fora: m.fora! }; } } const x = u - 0.5, W = w(v); return { p: e.p.clone().addScaledVector(L, x * W).addScaledVector(e.fora, W * curva * (0.25 - x * x)), fora: e.fora }; }, grossa); };
