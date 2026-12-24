// COSTURA: o que as roupas do Teo e da Duda têm em comum. Retalho de pano recortado (feltro, remendo, joelheira), ponto de linha em 3D, tira que dá a volta, perna de calça que acaba antes do pé
// e o `relevo` com altura de verdade (em metros), que não some de perto nem estoura de longe.
import React from "react";
import * as THREE from "three";
import type { Def, J, Pessoa, Pose } from "../../v4/atuar";
import { cl, rnd } from "../../v4/num";
import { TM, dobra } from "../../v4/malha";
import type { G } from "../../paint";
import { arte2 } from "../arte";
import { Materia, OpM, mat } from "../materia";
import { Pano, dobraMembro } from "./pano";
import { par } from "./moletom";

const TAU = Math.PI * 2;
export type V2 = [number, number];
// ---------------- relevo em metros ----------------
// o `bumpMap` do three normaliza a escala da tela: de perto o relevo desaparece. Aqui a altura do desenho (0..1) vale `alto` metros, em qualquer distância.
const CHUNK = THREE.ShaderChunk.bumpmap_pars_fragment.replace("normalize( dFdx( surf_pos.xyz ) )", "dFdx( surf_pos.xyz )").replace("normalize( dFdy( surf_pos.xyz ) )", "dFdy( surf_pos.xyz )");
const FEITO = new WeakSet<THREE.Material>();
export const relevo = (m: THREE.MeshPhysicalMaterial, alto: number) => { if (FEITO.has(m)) return m; FEITO.add(m); m.bumpScale = alto; const antes = m.onBeforeCompile, k = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (s, r) => { antes.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <bumpmap_pars_fragment>", CHUNK); }; m.customProgramCacheKey = () => `${k()}|alt`; return m; };
/** pano com desenho e relevo próprios: `f(false)` = cor, `f(true)` = altura */
export const pano = (k: string, w: number, h: number, ppu: number, f: (rel: boolean) => (g: G) => void, nome: Materia, alto: number, o: OpM, /** penugem que acende na beirada: lã e pelúcia pedem pouco, senão o ponto ganha risco claro */ penugem?: number) => { const m = relevo(mat(nome, "#ffffff", { ...par(k, w, h, ppu, f), gasto: 0, ...o }), alto); if (penugem !== undefined) m.sheen = penugem; return m; };

// ---------------- prender coisa no pano ----------------
/** qualquer superfície em que dá para costurar: o pano, ou a barriga alisada de `acompanha` */
export type Base = Pick<Pano, "em">;
/** feltro grosso não entra na dobra miúda: devolve a superfície ALISADA em volta de um ponto (uma concha que segue a barriga), em unidades. Nela, x e u são px e py do recorte */
export const acompanha = (q: Base, [x0, u0]: [number, number], med: [number, number], giro: number, R: number): Base => { const c = Math.cos(giro), s = Math.sin(giro), n = 7, A: THREE.Vector3[] = [], O = new THREE.Vector3(), N = new THREE.Vector3(), Y = new THREE.Vector3(); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const px = (i / 3 - 1) * R * 0.85, py = (j / 3 - 1) * R * 0.85, e = q.em(u0 + (px * s + py * c) / med[1], x0 + (px * c - py * s) / med[0]); A.push(e.p); O.add(e.p); N.add(e.fora); Y.addScaledVector(e.p, j - 3); } O.multiplyScalar(1 / A.length); N.normalize(); Y.addScaledVector(N, -N.dot(Y)).normalize(); const X = new THREE.Vector3().crossVectors(Y, N);
  // mínimos quadrados de z = a + bx + cy + dx² + exy + fy²
  const M = Array.from({ length: 6 }, () => new Array(7).fill(0)), L = A.map((p) => { const d = p.clone().sub(O); return [d.dot(X), d.dot(Y), d.dot(N)]; }), B = (x: number, y: number) => [1, x, y, x * x, x * y, y * y]; for (const [x, y, z] of L) { const b = B(x, y); for (let i = 0; i < 6; i++) { for (let j = 0; j < 6; j++) M[i][j] += b[i] * b[j]; M[i][6] += b[i] * z; } } for (let i = 3; i < 6; i++) M[i][i] += 1e-6;
  for (let i = 0; i < 6; i++) { let k = i; for (let r = i + 1; r < 6; r++) if (Math.abs(M[r][i]) > Math.abs(M[k][i])) k = r; [M[i], M[k]] = [M[k], M[i]]; const v = M[i][i] || 1e-9; for (let j = i; j < 7; j++) M[i][j] /= v; for (let r = 0; r < 6; r++) if (r !== i) { const f = M[r][i]; for (let j = i; j < 7; j++) M[r][j] -= f * M[i][j]; } }
  const K = M.map((r, i) => (i > 2 ? cl(r[6], -2, i === 4 ? 2 : 0.5) : r[6])), f = (x: number, y: number) => B(x, y).reduce((t, b, i) => t + b * K[i], 0), sobe = Math.max(0, ...L.map(([x, y, z]) => z - f(x, y))) * 0.75;
  return { em: (u: number, x: number, off = 0) => { const fx = K[1] + 2 * K[3] * x + K[4] * u, fy = K[2] + K[4] * x + 2 * K[5] * u, fora = N.clone().addScaledVector(X, -fx).addScaledVector(Y, -fy).normalize(), p = O.clone().addScaledVector(X, x).addScaledVector(Y, u).addScaledVector(N, f(x, u) + (off < 0 ? off - 0.02 : sobe + off)), cima = Y.clone().addScaledVector(N, fy); cima.addScaledVector(fora, -cima.dot(fora)).normalize(); return { p, fora, cima, lado: new THREE.Vector3().crossVectors(cima, fora) }; } }; };
/** silhueta de pelúcia: cada ponto da malha sai ou entra um pouco, sem mexer na luz (o relevo do cachinho já faz a luz) */
export const felpuda = (q: Pano, amp: number, s = 0) => { const w = q.m + 1; for (let i = 2; i < q.n + 2; i++) for (let k = 0; k < w; k++) { const a = (i * w + k) * 3, h = amp * (rnd(i * 57.3 + (k % q.m) * 13.7 + s) + 0.6 * rnd((i >> 1) * 31.1 + ((k % q.m) >> 1) * 7.9 + s) - 0.8); for (let e = 0; e < 3; e++) q.P[a + e] += q.N[a + e] * h; } };
/** o quadril da calça: é ele, e não a barra da blusa, que fecha entre as pernas */
export const Quadril: React.FC<{ j: J; d: Def; c: string; mat: THREE.Material; y?: number }> = ({ j, d, c, mat: M, y = -0.035 }) => <TM geo={BACIA} c={c} mat={M} p={j.pel.clone().add(new THREE.Vector3(0, y, 0).applyQuaternion(j.qp)).toArray() as [number, number, number]} q={j.qp} s={[2 * (d.hip + d.lR * 1.08), 0.27, d.lR * 2.75]} rs pz={-1.4} />;
const BACIA = new THREE.SphereGeometry(0.5, 40, 24);
type Onde = { p: THREE.Vector3; lado: THREE.Vector3; cima: THREE.Vector3; fora: THREE.Vector3 };
export const quat = (e: Onde) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(e.lado, e.cima, e.fora));
/** grupo preso na superfície: x = volta, u = altura no eixo; `giro` no plano do pano */
export const Preso: React.FC<{ q: Base; x: number; u: number; off?: number; r?: [number, number, number]; children?: React.ReactNode }> = ({ q, x, u, off = 0, r = [0, 0, 0], children }) => { const e = q.em(u, x, off); return <group position={e.p} quaternion={quat(e)}><group rotation={r}>{children}</group></group>; };
/** ponto de linha: [x da volta, u do eixo, giro (0 = deitado na volta), comprimento em unidades] */
export type Ponto = [number, number, number, number];
const FIO = new THREE.CapsuleGeometry(0.5, 1, 3, 8), GRAO = new THREE.IcosahedronGeometry(0.5, 1), MB = new THREE.Matrix4(), QB = new THREE.Quaternion(), SB = new THREE.Vector3(), DX = new THREE.Vector3(), DY = new THREE.Vector3();
const useVarios = (geo: THREE.BufferGeometry, n: number) => React.useMemo(() => { const m = new THREE.InstancedMesh(geo, undefined as any, Math.max(1, n)); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; return m; }, [geo, n]);
/** linha costurada: cada ponto é um fio com volume, meio enterrado no pano */
export const Pontos: React.FC<{ q: Base; pts: Ponto[]; c: string; w?: number; off?: number; m?: Materia }> = ({ q, pts, c, w = 0.011, off = 0.004, m = "algodao" }) => { const im = useVarios(FIO, pts.length); pts.forEach(([x, u, a, L], i) => { const e = q.em(u, x, off); DY.copy(e.lado).multiplyScalar(Math.cos(a)).addScaledVector(e.cima, Math.sin(a)); DX.crossVectors(DY, e.fora); MB.makeBasis(DX, DY, e.fora); QB.setFromRotationMatrix(MB); im.setMatrixAt(i, MB.compose(e.p, QB, SB.set(w, L / 2, w * 0.85))); }); im.count = pts.length; im.instanceMatrix.needsUpdate = true; im.material = mat(m, c, { m: 0.04, gasto: 0 }); return pts.length ? <primitive object={im} /> : null; };
/** grão espalhado: farelo, poeira grossa. [x, u, tamanho] */
export const Graos: React.FC<{ q: Base; pts: [number, number, number][]; c: string; m: Materia; off?: number }> = ({ q, pts, c, m, off = 0.006 }) => { const im = useVarios(GRAO, pts.length); pts.forEach(([x, u, s], i) => { const e = q.em(u, x, off); im.setMatrixAt(i, MB.compose(e.p, QB.setFromEuler(new THREE.Euler(i * 1.7, i * 2.3, i)), SB.set(s, s * (0.6 + 0.4 * rnd(i)), s * 0.75))); }); im.instanceMatrix.needsUpdate = true; im.material = mat(m, c, { m: 0.05 }); return <primitive object={im} />; };

// ---------------- retalho recortado ----------------
/** pano recortado em qualquer contorno (estrelado em volta do centro), com espessura, que segue o corpo. Contorno em unidades do boneco, no sentido anti-horário */
export class Recorte { g = new THREE.BufferGeometry(); P: Float32Array; static S = [0.3, 0.58, 0.8, 0.93, 1, 1.004];
  constructor(public C: V2[]) { const n = C.length, K = Recorte.S.length, uv = new Float32Array((1 + n * K) * 2), ix: number[] = [], R = Math.max(...C.map(([a, b]) => Math.hypot(a, b))); this.P = new Float32Array((1 + n * K) * 3); uv[0] = uv[1] = 0.5; for (let k = 0; k < K; k++) for (let i = 0; i < n; i++) { const v = 1 + k * n + i, w = 1 + k * n + ((i + 1) % n); uv[v * 2] = 0.5 + (C[i][0] * Recorte.S[k]) / (2 * R); uv[v * 2 + 1] = 0.5 + (C[i][1] * Recorte.S[k]) / (2 * R); if (!k) ix.push(0, v, w); else ix.push(v - n, v, w, v - n, w, w - n); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.g.setIndex(ix); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); }
  /** `med` = [comprimento da volta, comprimento do eixo] em unidades (negativos na perna e na manga, onde o eixo desce); `alto` = altura do pano em cada ponto do recorte */
  set(q: Base, [x0, u0]: V2, med: V2, giro: number, alto: (px: number, py: number) => number) { const { C, P } = this, n = C.length, c = Math.cos(giro), s = Math.sin(giro); const poe = (k: number, px: number, py: number, h: number) => { const e = q.em(u0 + (px * s + py * c) / med[1], x0 + (px * c - py * s) / med[0], h); P[k] = e.p.x; P[k + 1] = e.p.y; P[k + 2] = e.p.z; }; poe(0, 0, 0, alto(0, 0)); Recorte.S.forEach((f, k) => C.forEach(([a, b], i) => poe((1 + k * n + i) * 3, a * f, b * f, k === Recorte.S.length - 1 ? -0.006 : alto(a * f, b * f) - (f === 1 ? 0.0035 : 0)))); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }
/** contorno com pontos a cada `passo`, e a direção da beirada em cada um */
export const adensa = (C: V2[], passo: number): V2[] => C.flatMap(([x, y], i) => { const [a, b] = C[(i + 1) % C.length], n = Math.max(1, Math.round(Math.hypot(a - x, b - y) / passo)); return Array.from({ length: n }, (_, k) => [x + ((a - x) * k) / n, y + ((b - y) * k) / n] as V2); });
export const circulo = (R: number, n = 48, f: (a: number) => number = () => 1): V2[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU; return [Math.cos(a) * R * f(a), Math.sin(a) * R * f(a)]; });
export const quadro = (w: number, h: number, r: number, torto = 0): V2[] => { const o: V2[] = []; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let k = 0; k <= 4; k++) { const a = (a0 + k / 4) * (Math.PI / 2); o.push([sx * (w / 2 - r) + Math.cos(a) * r + torto * (rnd(a0 * 7 + 1) - 0.5) * w, sy * (h / 2 - r) + Math.sin(a) * r + torto * (rnd(a0 * 5 + 3) - 0.5) * h]); } return adensa(o, 0.02); };
export const Retalho: React.FC<{ q: Base; C: V2[]; em: V2; med: V2; giro?: number; alto?: (px: number, py: number) => number; c: string; mat: THREE.Material; ol?: number; pz?: number }> = ({ q, C, em, med, giro = 0, alto = () => 0.012, c, mat: M, ol = 0.4, pz = -1 }) => { const r = React.useMemo(() => new Recorte(C), [C]); return <TM geo={r.set(q, em, med, giro, alto)} c={c} mat={M} ol={ol} rs pz={pz} />; };
/** pontos caseados em volta de um contorno: do pano para dentro do retalho. `pula(px, py)` = onde a linha arrebentou */
export const caseado = (C: V2[], em: V2, med: V2, giro: number, passo: number, L: number, pula: (px: number, py: number) => boolean = () => false, dentro = 0.5): Ponto[] => { const n = Math.max(3, Math.round(C.reduce((s, [x, y], i) => { const [a, b] = C[(i + 1) % C.length]; return s + Math.hypot(a - x, b - y); }, 0) / passo)), c = Math.cos(giro), s = Math.sin(giro), o: Ponto[] = []; const D = adensa(C, 0.004); for (let i = 0; i < n; i++) { const k = Math.floor(((i + 0.3 * (rnd(i) - 0.5)) / n) * D.length + D.length) % D.length, [x, y] = D[k], [a, b] = D[(k + 3) % D.length], l = Math.hypot(a - x, b - y) || 1, nx = -(b - y) / l, ny = (a - x) / l, px = x + nx * L * (dentro - 0.5), py = y + ny * L * (dentro - 0.5); if (pula(px, py)) continue; o.push([em[0] + (px * c - py * s) / med[0], em[1] + (px * s + py * c) / med[1], Math.atan2(ny * Math.sign(med[1]), nx * Math.sign(med[0])) + giro + 0.35 * (rnd(i * 3) - 0.5), L * (0.85 + 0.3 * rnd(i * 5))]); } return o; };

// ---------------- superfície por função, e o Peito antigo ----------------
export const casca = (nu: number, nv: number, f: (u: number, v: number) => [number, number, number], volta = true) => { const P: number[] = [], U: number[] = [], I: number[] = []; for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { P.push(...f(j / nu, i / nv)); U.push(j / nu, i / nv); if (i && j < nu) { const b = i * (nu + 1) + j, a = b - nu - 1; I.push(a, a + 1, b, b, a + 1, b + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  if (volta) { const N = g.attributes.normal; for (let i = 0; i <= nv; i++) { const a = i * (nu + 1), b = a + nu, n = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, n.x, n.y, n.z); N.setXYZ(b, n.x, n.y, n.z); } } return g; };
const VESTIU = new WeakSet<Pose>();
/** a roupa nova avisa que vestiu esta pose… */
export const vestiu = (p: Pose) => { VESTIU.add(p); };
/** …e o que era do `Peito` antigo some (senão aparecem os dois). Filme que troca a blusa continua com o Peito dele */
export const peitoAntigo = (C: NonNullable<Pessoa["Peito"]>): NonNullable<Pessoa["Peito"]> => (q) => (arte2() && q.p && VESTIU.has(q.p) ? null : <C {...q} />);

// ---------------- membro que acaba onde a peça manda ----------------
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const corta = (A: THREE.Vector3[], u0: number, u1: number, n: number) => Array.from({ length: n }, (_, i) => { const x = (u0 + ((u1 - u0) * i) / (n - 1)) * (A.length - 1), a = Math.min(A.length - 2, Math.floor(x)); return A[a].clone().lerp(A[a + 1], x - a); });
/** refaz a perna de pano para acabar em `fim` (0 quadril, 1 tornozelo) e devolve o caminho da canela dali para baixo. `r(u)` = raio em unidades, u ao longo da calça */
export const encurta = (P: Pano, j: J, d: Def, i: number, fim: number, r: (u: number) => number, sobra: number, fina = 1.25) => { const todo = dobra(j.hipJ[i], j.kne[i], j.ank[i], 80, 0.42), b = cl((1 - j.hipJ[i].distanceTo(j.ank[i]) / (d.leg * 1.02)) * 2.1), dD = j.hipJ[i].clone().add(j.ank[i]).multiplyScalar(0.5).sub(j.kne[i]), T = j.ank[i].clone().sub(j.kne[i]).normalize(), ju = 0.5 / fim; P.eixo(corta(todo, 0, fim, P.n), V(0, 0, 1)); const meio = Math.min(P.n - 1, Math.round((P.n - 1) * ju)); // calção acaba antes do joelho
  P.pele((u) => { const q = r(u); return [q, q]; }, dobraMembro({ b, dentro: P.lado(dD.lengthSq() > 1e-6 ? dD : V(0, 0, -1), meio), cai: P.lado(V(0, -1, 0), meio), deita: Math.abs(T.z) * 0.6, sobra, r: d.lR, sem: 31 + i * 7 + d.id.length, de: Math.min(0.85, 0.7 / fim), ju, fina }), 0.022); return corta(todo, fim - 0.05, 1, 16); };
/** o tronco que tem barra de malha termina numa cúpula que aparecia por baixo da barra: aqui ela vira tampa, dentro da barra */
export const tampa = (q: Pano) => { const w = q.m + 1, n = [q.C[0], q.C[1], q.C[2]], t = [q.T[0], q.T[1], q.T[2]]; for (let i = 0; i < 2; i++) for (let k = 0; k < w; k++) { const a = (i * w + k) * 3, b = (2 * w + k) * 3, f = i ? 0.96 : 0.1; for (let e = 0; e < 3; e++) q.P[a + e] = n[e] + (q.P[b + e] - n[e]) * f + t[e] * (i ? 0.004 : 0.03); } q.normais(); };
/** a direção e o lugar da ponta de um membro: Y sai pela ponta */
export const ponta = (P: Pano, i = P.n - 1) => { const k = i * 3, v = (A: Float32Array) => new THREE.Vector3(A[k], A[k + 1], A[k + 2]); return { p: v(P.C), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(v(P.B), v(P.T), v(P.A))) }; };
