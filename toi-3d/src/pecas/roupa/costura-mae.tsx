// A CAIXA DE COSTURA (arte 2): o que a roupa de adulto pede além do `Pano` e da `Aba`. Tudo refeito a cada quadro, em unidades do boneco.
//   Cinta: faixa fechada que aperta o tronco (cinto, cós) · Tira: fita com espessura por um caminho (passador, alça, laço, fita métrica) · Folha: pano solto por função (avental, trapo) · Volta: pano fechado por função (saia)
import React from "react";
import { comEstado } from "./estado";
import * as THREE from "three";
import type { G } from "../../paint";
import { rnd, sm } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { Pano } from "./pano";

export const TAU = Math.PI * 2;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const FORA = new THREE.Sphere(new THREE.Vector3(), 1e6);
export type Base = { p: THREE.Vector3; lado: THREE.Vector3; cima: THREE.Vector3; fora: THREE.Vector3 };
/** giro que põe +y para cima no pano e +z saindo dele; `vira` = o eixo do pano corre para baixo (manga, perna) */
export const giro = (e: Base, vira = false) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(vira ? e.lado.clone().negate() : e.lado, vira ? e.cima.clone().negate() : e.cima, e.fora));
/** põe os filhos em (u, x) do pano */
export const Em: React.FC<{ q: Pano; u: number; x: number; off?: number; vira?: boolean; r?: [number, number, number]; s?: number; children?: React.ReactNode }> = ({ q, u, x, off = 0, vira, r = [0, 0, 0], s = 1, children }) => { const e = q.em(u, x, off); return <group position={e.p} quaternion={giro(e, vira)}><group rotation={r} scale={s}>{children}</group></group>; };
/** na manga e na perna, a volta `x` do lado que olha para o ângulo `f` (0 = frente, + = direita da tela) */
export const vF = (f: number) => 0.5 - f / TAU;

/** grade nu × nv com a última fileira de cada lado virada para dentro: é dela que nascem a grossura e o traço */
export class Folha { g = new THREE.BufferGeometry(); P: Float32Array;
  constructor(public nu: number, public nv: number) { const w = nu + 3, n = w * (nv + 3), U = new Float32Array(n * 2), I: number[] = []; this.P = new Float32Array(n * 3); for (let i = 0; i < nv + 3; i++) for (let j = 0; j < w; j++) { const k = i * w + j; U[k * 2] = this.c(j, nu); U[k * 2 + 1] = this.c(i, nv); if (i < nv + 2 && j < nu + 2) I.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = FORA; }
  c(j: number, n: number) { return Math.min(1, Math.max(0, (j - 1) / n)); }
  /** `f(a, b, d)`: a para a direita, b para cima; `d` = é a beirada que vira (desça-a um pouco para dentro do pano) */
  set(f: (a: number, b: number, d: boolean) => THREE.Vector3) { const { nu, nv, P } = this; let k = 0; for (let i = 0; i < nv + 3; i++) for (let j = 0; j < nu + 3; j++) { const p = f(this.c(j, nu), this.c(i, nv), i === 0 || j === 0 || i === nv + 2 || j === nu + 2); P[k++] = p.x; P[k++] = p.y; P[k++] = p.z; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; }
  /** costurada num `Pano`: `f` → [volta, altura], `alto` = grossura; a beirada desce reta, com quina de pano dobrado */
  no(q: Pano, f: (a: number, b: number) => [number, number], alto: (a: number, b: number) => number, fundo = -0.004) { return this.set((a, b, d) => { const [x, u] = f(a, b); return q.em(u, x, d ? fundo : alto(a, b)).p; }); } }

/** pano fechado em volta: `a` dá a volta (a emenda some), `b` sobe; as duas bocas viram para dentro */
export class Volta { g = new THREE.BufferGeometry(); P: Float32Array;
  constructor(public nu: number, public nv: number) { const w = nu + 1, n = w * (nv + 1), U = new Float32Array(n * 2), I: number[] = []; this.P = new Float32Array(n * 3); for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const k = i * w + j; U[k * 2] = j / nu; U[k * 2 + 1] = i / nv; if (i < nv && j < nu) I.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = FORA; }
  set(f: (a: number, b: number) => THREE.Vector3) { const { nu, nv, P } = this; let k = 0; for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const p = f((j % nu) / nu, i / nv); P[k++] = p.x; P[k++] = p.y; P[k++] = p.z; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); const N = this.g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i <= nv; i++) { const a = i * (nu + 1), b = a + nu, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return this.g; } }

/** corte de uma fita: [largura −1..1, altura 0..1 da grossura], fechado */
const CORTE: [number, number][] = [[-1, 0], [-1, 0.62], [-0.93, 1], [-0.4, 1.04], [0.4, 1.04], [0.93, 1], [1, 0.62], [1, 0], [0.5, -0.02], [-0.5, -0.02], [-1, 0]];
export type No = { p: THREE.Vector3; /** para que lado a largura cresce */ l: THREE.Vector3; /** para fora */ n: THREE.Vector3; /** meia largura e grossura */ w: number; e: number };
/** fita com grossura por um caminho de nós. No desenho, x = largura (de −1 a 1 em cima, o avesso repete), y = comprimento */
export class Tira { g = new THREE.BufferGeometry(); P: Float32Array;
  constructor(public n: number) { const m = CORTE.length, L = (n + 2) * m, U = new Float32Array(L * 2), I: number[] = []; this.P = new Float32Array(L * 3); for (let i = 0; i < n + 2; i++) for (let j = 0; j < m; j++) { const k = i * m + j; U[k * 2] = (CORTE[j][0] + 1) / 2; U[k * 2 + 1] = Math.min(1, Math.max(0, (i - 1) / (n - 1))); if (i < n + 1 && j < m - 1) I.push(k, k + 1, k + m, k + 1, k + m + 1, k + m); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = FORA; }
  set(N: No[]) { const { n, P } = this, h = n >> 1, s = Math.sign(N[h].l.clone().cross(N[Math.min(n - 1, h + 1)].p.clone().sub(N[h - 1].p)).dot(N[h].n)) || 1; let k = 0; for (let i = 0; i < n + 2; i++) { const q = N[Math.min(n - 1, Math.max(0, i - 1))], ponta = i === 0 || i === n + 1; for (const [x, y] of CORTE) { const w = s * x * q.w * (ponta ? 0.9 : 1), e = q.e * (ponta ? 0.35 : y); P[k++] = q.p.x + q.l.x * w + q.n.x * e; P[k++] = q.p.y + q.l.y * w + q.n.y * e; P[k++] = q.p.z + q.l.z * w + q.n.z * e; } } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }
export const useTira = (n: number) => React.useMemo(() => new Tira(n), [n]);
export const useFolha = (nu: number, nv: number) => React.useMemo(() => new Folha(nu, nv), [nu, nv]);

/** faixa que aperta o tronco: pega a volta do pano em `u`, tira a dobra (o couro não entra no vinco) e assenta por cima */
export class Cinta { g = new THREE.BufferGeometry(); P: Float32Array; R: Float32Array; c = new THREE.Vector3(); A = new THREE.Vector3(); B = new THREE.Vector3(); T = new THREE.Vector3(); off = 0; e = 0;
  static S: [number, number][] = [[-0.5, -0.2], [-0.5, 0.6], [-0.46, 0.92], [-0.4, 1], [0, 1.05], [0.4, 1], [0.46, 0.92], [0.5, 0.6], [0.5, -0.2]];
  constructor(public m = 96, public cai: (x: number) => number = () => 0) { const S = Cinta.S.length, w = m + 1, L = w * S, U = new Float32Array(L * 2), I: number[] = []; this.P = new Float32Array(L * 3); this.R = new Float32Array(m); for (let i = 0; i < S; i++) for (let j = 0; j <= m; j++) { const k = i * w + j; U[k * 2] = j / m; U[k * 2 + 1] = Cinta.S[i][0] + 0.5; if (i < S - 1 && j < m) I.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = FORA; }
  set(q: Pano, u: number, alto: number, off: number, e: number) { const { m, P, R, c, A, B, T } = this, f = u * (q.n - 1), i = Math.min(q.n - 2, Math.floor(f)), w = f - i, le = (X: Float32Array, o: THREE.Vector3) => { for (let k = 0; k < 3; k++) o.setComponent(k, X[i * 3 + k] * (1 - w) + X[(i + 1) * 3 + k] * w); }; le(q.C, c); le(q.A, A); le(q.B, B); le(q.T, T); A.normalize(); B.normalize(); T.normalize(); this.off = off; this.e = e;
    let r = Array.from({ length: m }, (_, j) => { const p = q.em(u, j / m - 0.5).p.sub(c); return Math.hypot(p.dot(A), p.dot(B)); }); for (let n = 0; n < 4; n++) r = r.map((x, j) => Math.max(0.35 * x + 0.65 * (0.5 * (r[(j + m - 1) % m] + r[(j + 1) % m])), 0.5 * (r[(j + m - 3) % m] + r[(j + 3) % m]))); r.forEach((x, j) => (R[j] = x));
    let k = 0; for (const [y, z] of Cinta.S) for (let j = 0; j <= m; j++) { const x = (j % m) / m - 0.5, p = this.em(x, y * alto, z * e - e); P[k++] = p.p.x; P[k++] = p.p.y; P[k++] = p.p.z; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); const N = this.g.attributes.normal as THREE.BufferAttribute; for (let s = 0; s < Cinta.S.length; s++) { const a = s * (m + 1), b = a + m; N.setXYZ(b, N.getX(a), N.getY(a), N.getZ(a)); } return this.g; }
  /** ponto da face de fora em `x` (volta −0,5..0,5), `y` acima do meio, `z` para fora */
  em(x: number, y = 0, z = 0): Base { const { m, R, c, A, B, T } = this, f = (((x + 0.5) % 1) + 1) % 1 * m, j = Math.floor(f) % m, w = f - Math.floor(f), dir = (g: number) => { const a = (g / m) * TAU; return new THREE.Vector3().addScaledVector(B, Math.sin(a)).addScaledVector(A, Math.cos(a)); }, r = R[j] * (1 - w) + R[(j + 1) % m] * w, d = dir(f); const g0 = dir(f - 0.5).multiplyScalar(R[j]), g1 = dir(f + 0.5).multiplyScalar(R[(j + 1) % m]), lado = g1.sub(g0).normalize(), fora = new THREE.Vector3().crossVectors(lado, T).normalize(); return { p: c.clone().addScaledVector(d, r).addScaledVector(fora, this.off + this.e + z).addScaledVector(T, y + this.cai(x)), lado, cima: T.clone(), fora }; } }

// ---------------- desenho de costura ----------------
/** cor e relevo do mesmo desenho, com nitidez à escolha */
export const dois = (k: string, w: number, h: number, ppu: number, f: (rel: boolean) => (g: G) => void, max = 2048) => { const a = comEstado(k, w, h, f(false), (z, d) => desenho(`cost-${k}${z}`, w, h, ppu, d, max)), b = desenho(`costr-${k}`, w, h, ppu, f(true), max); b.colorSpace = THREE.NoColorSpace; for (const t of [a, b]) { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; } return { map: a, bump: b }; };
type Pt = [number, number];
const traca = (g: G, P: Pt[], c: string, w: number, d?: Pt) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = d ? "butt" : "round"; g.lineJoin = "round"; if (d) g.setLineDash(d); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); };
/** pesponto: linha grossa que afunda o pano; `c` = um tom acima do pano, `s` = a sombra dela */
export const ponto = (g: G, P: Pt[], rel: boolean, c: string, s: string, w = 0.006) => { traca(g, P, rel ? "#5a5a5a" : s, w * 1.9); traca(g, P, rel ? "#ffffff" : c, w, [w * 3, w * 1.3]); };
/** costura dupla de lona: a beirada dobrada (alta), o sulco, duas carreiras de ponto e o pano que engruvinha junto. (nx, ny) = para que lado a dobra fica */
export const costura2 = (g: G, P: Pt[], nx: number, ny: number, rel: boolean, o: { c: string; s: string; claro: string; k?: number; sem?: number }) => { const k = o.k ?? 1, L = 0.03 * k, des = (q: number): Pt[] => P.map(([x, y]) => [x + nx * q, y + ny * q]);
  traca(g, des(L * 0.55), rel ? "#a2a2a2" : o.claro, L * 1.1, undefined); traca(g, P, rel ? "#181818" : o.s, 0.005 * k);
  // o engruvinhado: de tanto lavar, a costura encolhe mais que o pano
  let acc = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i], l = Math.hypot(c - a, d - b), n = Math.round(l / (0.017 * k)); for (let q = 0; q < n; q++, acc++) { const u = (q + 0.5) / n, z = rnd(acc * 3 + (o.sem ?? 0)), X = a + (c - a) * u, Y = b + (d - b) * u; g.strokeStyle = rel ? (acc % 2 ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.45)") : acc % 2 ? `rgba(255,226,180,${0.08 + 0.2 * z})` : `rgba(110,40,0,${0.03 + 0.09 * z})`; g.lineCap = "round"; g.lineWidth = 0.006 * k; g.beginPath(); g.moveTo(X + nx * L * 0.12, Y + ny * L * 0.12); g.lineTo(X + nx * L * (0.9 + 0.35 * z) + 0.006 * (z - 0.5), Y + ny * L * (0.9 + 0.35 * z) + 0.006 * (rnd(acc) - 0.5)); g.stroke(); } }
  for (const q of [0.3, 0.82]) ponto(g, des(L * q), rel, o.c, o.s, 0.0052 * k); };
export { traca };
/** quanto o tempo gastou: nuvem irregular, não mancha redonda */
export const gasta = (g: G, x: number, y: number, rx: number, ry: number, c: string, a: number, sem = 0) => { for (let i = 0; i < 7; i++) { const X = x + rx * 0.5 * (rnd(i * 3 + sem) - 0.5), Y = y + ry * 0.5 * (rnd(i * 5 + sem) - 0.5), k = 0.55 + 0.45 * rnd(i * 7 + sem); g.save(); g.translate(X, Y); g.scale(rx * k, ry * k); const r = g.createRadialGradient(0, 0, 0.05, 0, 0, 1); r.addColorStop(0, `rgba(${c},${a * 0.26})`); r.addColorStop(0.5, `rgba(${c},${a * 0.14})`); r.addColorStop(1, `rgba(${c},0)`); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.restore(); } };
void sm;
