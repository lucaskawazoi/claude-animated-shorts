// O PANO do boneco (arte 2): tronco, manga e perna viram superfície fina que dobra. Duas ideias:
//  1. tronco: campos de dobra prontos (repouso, encolhe na frente, atrás, de cada lado, torce, braço erguido) que a pose mistura a cada quadro;
//  2. manga e perna: a dobra nasce por conta, no lado de dentro do cotovelo ou do joelho, e o pano sobra junto do punho e do pé.
// Tudo em unidades do boneco (o mesmo espaço do `solve`). Sem física: a mesma pose dá sempre a mesma dobra.
import * as THREE from "three";
import { cl, rnd, sm } from "../../v4/num";

const TAU = Math.PI * 2;
export const gs = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s));
/** a ponta arredondada (cabeça do ombro) repete o desenho de volta: sem isto a trama some ali e vira um boné liso */
const TAMPA = [0.11, 0.05];
/** superfície em volta de um eixo: n anéis × m gomos. x = volta (−0,5..0,5, com 0 no lado oposto à `frente` do começo), u = 0..1 ao longo */
export class Pano {
  g = new THREE.BufferGeometry(); P: Float32Array; N: Float32Array; /** centro, normal e lado de cada anel */ C: Float32Array; A: Float32Array; B: Float32Array; T: Float32Array;
  constructor(public n: number, public m: number, v0 = 0, v1 = 1, /** barra virada para dentro nas pontas: [começo, fim]; falso = fecha arredondado */ public oca: [boolean, boolean] = [true, false]) {
    const L = (n + 4) * (m + 1); this.P = new Float32Array(L * 3); this.N = new Float32Array(L * 3); [this.C, this.A, this.B, this.T] = [0, 0, 0, 0].map(() => new Float32Array(n * 3)) as any; const uv = new Float32Array(L * 2), ix: number[] = [];
    for (let i = 0; i < n + 4; i++) for (let j = 0; j <= m; j++) { const k = i * (m + 1) + j; uv[k * 2] = j / m; uv[k * 2 + 1] = v0 + (v1 - v0) * (i < 2 && !oca[0] ? TAMPA[i] : i > n + 1 && !oca[1] ? 1 - TAMPA[n + 3 - i] : cl((i - 2) / (n - 1))); if (i < n + 3 && j < m) { const b = k + m + 1; ix.push(k, k + 1, b, b, k + 1, b + 1); } }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("normal", new THREE.BufferAttribute(this.N, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.g.setIndex(ix); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  }
  /** só o eixo e as direções de cada anel (a dobra precisa delas para saber qual é o lado de dentro) */
  eixo(pts: THREE.Vector3[], frente: THREE.Vector3) { const { n, C, A, B, T } = this, t = new THREE.Vector3(), N = frente.clone(), b = new THREE.Vector3();
    for (let i = 0; i < n; i++) { t.copy(pts[Math.min(n - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]); if (t.lengthSq() < 1e-12) t.set(0, 1, 0); t.normalize(); N.addScaledVector(t, -N.dot(t)); if (N.lengthSq() < 1e-8) N.set(t.y, -t.x, 0.01).addScaledVector(t, -(t.y * t.y - t.x * t.x)); N.normalize(); b.crossVectors(t, N); pts[i].toArray(C, i * 3); N.toArray(A, i * 3); b.toArray(B, i * 3); t.toArray(T, i * 3); } return this; }
  /** ângulo (rad) em que a direção `d` aparece no anel `i` */
  lado(d: THREE.Vector3, i: number) { const k = Math.max(0, Math.min(this.n - 1, Math.round(i))) * 3; return Math.atan2(d.x * this.B[k] + d.y * this.B[k + 1] + d.z * this.B[k + 2], d.x * this.A[k] + d.y * this.A[k + 1] + d.z * this.A[k + 2]); }
  /** veste: raio [largura, fundo] por anel e dobra por ponto (para fora, em unidades) */
  pele(rad: (u: number, i: number) => [number, number], dobra: (i: number, j: number, u: number, a: number) => number, grossa = 0.03) { const { n, m, P, C, A, B, T, oca } = this, w = m + 1;
    const anel = (lin: number, i: number, kr: number, dt: number, com: number) => { const [r, rz] = rad(i / (n - 1), i), c = i * 3; let k = lin * w * 3; for (let j = 0; j <= m; j++) { const a = ((j % m) / m) * TAU, s = Math.sin(a), q = Math.cos(a), h = com ? dobra(i, j % m, i / (n - 1), a) * com : 0, x = (r * kr + h) * s, z = (rz * kr + h) * q; for (let e = 0; e < 3; e++) P[k++] = C[c + e] + B[c + e] * x + A[c + e] * z + T[c + e] * dt; } };
    for (let i = 0; i < n; i++) anel(i + 2, i, 1, 0, 1);
    const r0 = rad(0, 0)[0], r1 = rad(1, n - 1)[0]; if (oca[0]) { anel(0, 0, 0.86, grossa * 1.4, 0.4); anel(1, 0, 1 - (0.5 * grossa) / r0, -grossa * 0.3, 0.9); } else { anel(0, 0, 0.03, -r0 * 0.62, 0); anel(1, 0, 0.78, -r0 * 0.4, 0.6); }
    if (oca[1]) { anel(n + 3, n - 1, 0.86, -grossa * 1.4, 0.4); anel(n + 2, n - 1, 1 - (0.5 * grossa) / r1, grossa * 0.3, 0.9); } else { anel(n + 3, n - 1, 0.03, r1 * 0.62, 0); anel(n + 2, n - 1, 0.78, r1 * 0.4, 0.6); }
    this.normais(); return this.g; }
  normais() { const { n, m, P, N } = this, w = m + 1, L = n + 4; for (let i = 0; i < L; i++) for (let j = 0; j <= m; j++) { const k = (i * w + j) * 3, jj = j % m, a = (i * w + ((jj + m - 1) % m)) * 3, b = (i * w + ((jj + 1) % m)) * 3, c = (Math.max(0, i - 1) * w + jj) * 3, d = (Math.min(L - 1, i + 1) * w + jj) * 3;
      const jx = P[b] - P[a], jy = P[b + 1] - P[a + 1], jz = P[b + 2] - P[a + 2], ix = P[d] - P[c], iy = P[d + 1] - P[c + 1], iz = P[d + 2] - P[c + 2]; const x = jy * iz - jz * iy, y = jz * ix - jx * iz, z = jx * iy - jy * ix, l = Math.hypot(x, y, z) || 1; N[k] = x / l; N[k + 1] = y / l; N[k + 2] = z / l; }
    this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true; }
  /** ponto da superfície em (u, x), `off` para fora; devolve posição e as três direções (lado, cima, fora) */
  em(u: number, x: number, off = 0) { const { n, m, P, N } = this, w = m + 1, fi = cl(u) * (n - 1) + 2, i = Math.min(n, Math.floor(fi)), a = fi - i, fj = (((x + 0.5) % 1) + 1) % 1 * m, j = Math.min(m - 1, Math.floor(fj)), b = fj - j; const K = [(i * w + j) * 3, (i * w + j + 1) * 3, ((i + 1) * w + j) * 3, ((i + 1) * w + j + 1) * 3], W = [(1 - a) * (1 - b), (1 - a) * b, a * (1 - b), a * b]; const p = new THREE.Vector3(), no = new THREE.Vector3(), cima = new THREE.Vector3(); for (let e = 0; e < 4; e++) { p.x += P[K[e]] * W[e]; p.y += P[K[e] + 1] * W[e]; p.z += P[K[e] + 2] * W[e]; no.x += N[K[e]] * W[e]; no.y += N[K[e] + 1] * W[e]; no.z += N[K[e] + 2] * W[e]; } no.normalize(); for (let e = 0; e < 3; e++) cima.setComponent(e, P[K[2] + e] - P[K[0] + e]); cima.addScaledVector(no, -cima.dot(no)).normalize(); return { p: p.addScaledVector(no, off), fora: no, cima, lado: new THREE.Vector3().crossVectors(cima, no) }; }
}
/** remendo de pano preso na superfície: grade nu × nv que segue `f` (u, v 0..1 → [x da volta, u do eixo]), com beirada virada. É o bolso, o trilho do zíper, o remendo */
export class Aba { g = new THREE.BufferGeometry(); P: Float32Array;
  constructor(public nu: number, public nv: number) { const L = (nu + 1) * (nv + 1), uv = new Float32Array(L * 2), ix: number[] = []; this.P = new Float32Array(L * 3); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const k = j * (nu + 1) + i; uv[k * 2] = i / nu; uv[k * 2 + 1] = j / nv; if (i < nu && j < nv) ix.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); } this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.g.setIndex(ix); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); }
  set(q: Pano, f: (a: number, b: number) => [number, number], alto: (a: number, b: number) => number) { const { nu, nv, P } = this; let k = 0; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu, b = j / nv, bo = i === 0 || j === 0 || i === nu || j === nv, [x, u] = f(a, b), s = q.em(u, x, bo ? -0.004 : alto(a, b)); P[k++] = s.p.x; P[k++] = s.p.y; P[k++] = s.p.z; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }

// ---------------- dobras do tronco ----------------
/** risco de dobra: de (x0,u0) a (x1,u1), barriga, largura, altura */
type Risco = [number, number, number, number, number, number, number];
/** crista macia com o vale colado num lado: é o corte de uma dobra de pano grosso */
const perfil = (q: number) => Math.exp(-q * q) - 0.6 * Math.exp(-(((q - 1.45) / 0.8) ** 2)) - 0.22 * Math.exp(-(((q + 1.7) / 1.0) ** 2));
const campo = (n: number, m: number, VOLTA: number, H: number, rs: Risco[]) => { const F = new Float32Array(n * m), Q = 12; const L = rs.map(([x0, y0, x1, y1, c, w, a]) => { const X0 = x0 * VOLTA, X1 = x1 * VOLTA, Y0 = y0 * H, Y1 = y1 * H, dx = X1 - X0, dy = Y1 - Y0, l = Math.hypot(dx, dy) || 1; return { w, a, p: Array.from({ length: Q + 1 }, (_, i) => { const t = i / Q, b = c * 4 * t * (1 - t); return [X0 + dx * t - (dy / l) * b, Y0 + dy * t + (dx / l) * b] as [number, number]; }) }; });
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const Y = (i / (n - 1)) * H; let x = (j / m - 0.5) * VOLTA, s = 0; for (const r of L) { const meio = r.p[Q >> 1][0]; let X = x; while (X - meio > VOLTA / 2) X -= VOLTA; while (X - meio < -VOLTA / 2) X += VOLTA; let md = 1e9, mt = 0, ms = 0; for (let k = 0; k < Q; k++) { const [ax, ay] = r.p[k], ex = r.p[k + 1][0] - ax, ey = r.p[k + 1][1] - ay, ll = ex * ex + ey * ey, t = cl(((X - ax) * ex + (Y - ay) * ey) / ll), qx = X - ax - ex * t, qy = Y - ay - ey * t, d = qx * qx + qy * qy; if (d < md) { md = d; mt = (k + t) / Q; ms = Math.sign(ex * qy - ey * qx) || 1; } } const d = Math.sqrt(md) / r.w; if (d < 4) { const ta = Math.sin(Math.PI * (0.08 + 0.84 * mt)); s += r.a * perfil(d * ms) * ta * ta ** 0.2 * (mt <= 0 || mt >= 1 ? Math.exp(-d * d * 0.6) : 1); } } F[i * m + j] = s; } return F; };
export type Campos = { n: number; m: number; F: Float32Array[] };
const cc = new Map<string, Campos>();
/** `g` = grossura do pano (1 moletom, 0,6 camisa): dobra mais fina e mais junta; `sem` = cada pessoa amassa do seu jeito */
export const camposTronco = (id: string, n: number, m: number, volta: number, H: number, g = 1): Campos => { const key = `${id}|${n}|${m}|${g}|${volta.toFixed(2)}|${H.toFixed(2)}`; const ja = cc.get(key); if (ja) return ja; let s = 0; for (const c of id) s = (s * 31 + c.charCodeAt(0)) % 997; const R = (i: number) => rnd(s + i * 7.31) - 0.5, W = 0.021 * (0.45 + 0.55 * g), A = 0.0125 * (0.5 + 0.5 * g);
  const j = (r: Risco, i: number, k = 1): Risco => [r[0] + 0.02 * k * R(i), r[1] + 0.03 * k * R(i + 3), r[2] + 0.02 * k * R(i + 5), r[3] + 0.03 * k * R(i + 9), r[4] + 0.02 * k * R(i + 11), r[5] * (1 + 0.5 * R(i + 13)), r[6] * (1 + 0.6 * R(i + 17))];
  const vira = (rs: Risco[]): Risco[] => rs.map(([a, b, c, d, e, f, g]) => [-a, b, -c, d, -e, f, g]);
  const nf = Math.round(15 / (0.6 + 0.4 * g)), franze: Risco[] = Array.from({ length: nf }, (_, i) => { const x = (i + 0.5 + 0.7 * R(i * 3)) / nf - 0.5, l = 0.1 + 0.16 * rnd(s + i * 5.1); return [x, 0.055, x + 0.05 * R(i * 9), 0.075 + l, 0.02 * R(i * 4), W * (0.75 + 0.5 * rnd(s + i)), A * (0.55 + 0.6 * rnd(s + i * 2.7))]; });
  const axila: Risco[] = [[0.2, 0.67, 0.08, 0.57, -0.02, W * 1.35, A * 0.8], [0.215, 0.58, 0.1, 0.42, -0.03, W * 1.5, A * 0.85], [0.235, 0.5, 0.18, 0.26, -0.02, W * 1.6, A * 0.8], [0.32, 0.66, 0.41, 0.52, 0.02, W * 1.4, A * 0.8], [0.29, 0.54, 0.36, 0.34, 0.03, W * 1.6, A * 0.8]];
  const solto: Risco[] = [[-0.13, 0.36, -0.03, 0.27, -0.02, W * 1.6, A * 0.6], [0.1, 0.47, 0.19, 0.38, 0.02, W * 1.5, A * 0.6], [0.44, 0.42, 0.56, 0.32, 0.02, W * 1.8, A * 0.7], [0.4, 0.26, 0.33, 0.36, 0.0, W * 1.5, A * 0.7]];
  const repouso = [...franze, ...axila.map((r, i) => j(r, i)), ...vira(axila).map((r, i) => j(r, i + 40)), ...solto.map((r, i) => j(r, i + 80))];
  const deita = (cx: number, lg: number): Risco[] => [0.2, 0.29, 0.375, 0.46, 0.55].map((y, i) => j([cx - lg * (i % 2 ? 0.7 : 1) + 0.03 * (i % 3), y, cx + lg * (i % 2 ? 1 : 0.75), y + 0.02, -0.035 + 0.012 * i, W * 1.35, A * [1.1, 1.7, 2, 1.7, 1.1][i]], i + 100 + cx * 50, 1.2));
  const torce: Risco[] = Array.from({ length: 8 }, (_, i) => { const x = i / 8 - 0.5 + 0.05 * R(i + 200); return j([x - 0.07, 0.2, x + 0.1, 0.72, 0.02, W * 1.4, A * (0.9 + 0.5 * rnd(i + s))], i + 210); });
  const ergue: Risco[] = [[0.22, 0.7, 0.14, 0.18, 0.05, W * 1.6, A * 1.5], [0.25, 0.66, 0.22, 0.12, 0.03, W * 1.7, A * 1.6], [0.29, 0.68, 0.33, 0.16, -0.03, W * 1.6, A * 1.4], [0.19, 0.72, 0.05, 0.46, 0.05, W * 1.5, A * 1.2], [0.33, 0.72, 0.45, 0.46, -0.05, W * 1.5, A * 1.1]];
  const c: Campos = { n, m, F: [repouso, deita(0, 0.17), deita(0.5, 0.16), deita(-0.25, 0.12), deita(0.25, 0.12), torce, vira(torce), vira(ergue), ergue].map((r) => campo(n, m, volta, H, r)) }; cc.set(key, c); return c; };
/** quanto cada campo pesa nesta pose: [repouso, frente, costas, lado −, lado +, torce +, torce −, braço 0 no alto, braço 1 no alto] */
export const pesosTronco = (q: { qp: THREE.Quaternion; qc: THREE.Quaternion; sho: THREE.Vector3[]; elb: THREE.Vector3[]; hipJ: THREE.Vector3[]; kne: THREE.Vector3[] }) => { const ip = q.qp.clone().invert(), ic = q.qc.clone().invert(), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q.qc).applyQuaternion(ip), fr = new THREE.Vector3(0, 0, 1).applyQuaternion(q.qc).applyQuaternion(ip), tw = Math.atan2(fr.x, fr.z), br = [0, 1].map((i) => sm(-0.55, 0.75, q.elb[i].clone().sub(q.sho[i]).normalize().applyQuaternion(ic).y)), co = Math.max(...[0, 1].map((i) => sm(-0.55, 0.35, q.kne[i].clone().sub(q.hipJ[i]).normalize().applyQuaternion(ip).y)));
  const f = cl(up.z * 2.6 + 0.75 * co), t = cl(-up.z * 2.8), e = cl(-up.x * 3), d = cl(up.x * 3); return [1 - 0.35 * Math.max(br[0], br[1]), f, t, e, d, cl(tw * 2.2), cl(-tw * 2.2), br[0], br[1]]; };

// ---------------- dobras da manga e da perna ----------------
/** dobra de tubo que dobra no meio. `b` = quanto está dobrado (0..1), `dentro` = ângulo do lado de dentro, `cai` = ângulo para o chão, `deita` = quanto está na horizontal, `sobra` = pano a mais junto da ponta, `r` = raio */
export const dobraMembro = (o: { b: number; dentro: number; cai: number; deita: number; sobra: number; r: number; sem: number; /** onde é a junta */ ju?: number; /** começo da sobra */ de?: number; fina?: number }) => { const { b, dentro, cai, deita, sobra, r, sem } = o, ju = o.ju ?? 0.5, de = o.de ?? 0.6, p1 = rnd(sem) * TAU, p2 = rnd(sem + 3) * TAU, p3 = rnd(sem + 5) * TAU, F = o.fina ?? 1;
  return (_i: number, _j: number, u: number, a: number) => { const th = a - dentro, c = Math.cos(th), k = sm(-0.55, 0.75, c), lam = (0.088 + 0.1 * (1 - c) * 0.5) * F, v = u - ju;
    // cotovelo: gomos apertados por dentro, que abrem em leque para os lados; por fora o pano estica
    let h = b * r * (0.34 * k * Math.cos((TAU * v) / lam + 0.5 * Math.sin(th + p1)) * gs(v, 0.1 + 0.03 * k) - 0.16 * k * gs(v, 0.05) + 0.1 * (1 - k) * gs(v, 0.075));
    // sobra junto do punho: gomos tortos que não dão a volta inteira
    const w = sm(de, de + 0.22, u) * (1 - 0.35 * sm(0.93, 1, u)), on = Math.cos((TAU * u) / (0.083 * F) + 0.95 * Math.sin(a + p1) + 0.45 * Math.sin(2 * a + p2)), vai = 0.55 + 0.45 * Math.sin(a * 1 + u * 21 + p3); h += sobra * r * w * (0.17 * vai * (on > 0 ? on : on * 0.75) + 0.07);
    // o meio do braço nunca é um cano liso: puxados compridos, em diagonal
    h += r * 0.055 * Math.sin(a * 2 + u * 7 + p2) * Math.sin(u * 9 + p1) + r * 0.05 * gs(u - 0.13, 0.06) * Math.cos(a * 5 + p3);
    // o pano cai: embaixo sobra, em cima encosta
    return h + deita * r * 0.13 * Math.cos(a - cai) * Math.sin(Math.PI * cl(u * 1.05)); }; };
/** canelado: colunas de verdade */
export const canelado = (n: number, alto: number) => (_i: number, _j: number, _u: number, a: number) => alto * (Math.abs(Math.cos((a * n) / 2)) ** 0.8 - 0.5);
