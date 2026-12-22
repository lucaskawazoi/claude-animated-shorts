// A mão de close: UMA malha só (palma + 3 dedos + polegar numa superfície contínua), com unha, pose por números e manga.
// Vale para qualquer lote: herói gigante, Gil, quem for. Só para close; no corpo inteiro quem aparece é a luva do `Ator`, sem unha.
// Espaço da mão: +y = para onde os dedos apontam, +z = costas da mão, polegar em −x·lado (igual à luva do `Ator`). Punho em y = 0,
// ponta do dedo médio aberto em y ≈ 1,7. Para casar com a luva do boneco: s = 0,2 · d.k · (d.hand ?? 1).
import React from "react";
import * as THREE from "three";
import { PI, V3, add3, cl, mix, mix3, nrm3, sub3 } from "./num";
import { GEO, INK, Seg, TM, Traco, inkM, toonM } from "./malha";

type Dedo = [number, number, number, number];
/** d = indicador, médio, mindinho: dobra das 3 juntas (rad; + fecha para a palma) e abertura para o lado do mindinho.
 *  a, b = para onde vão as 2 falanges do polegar ([para fora, para cima, para as costas]). concha = palma em cuia 0..1 */
export type PoseMao = { d: [Dedo, Dedo, Dedo]; a: V3; b: V3; concha: number };
const pm = (i: Dedo, m: Dedo, n: Dedo, a: V3, b: V3, concha = 0): PoseMao => ({ d: [i, m, n], a, b, concha });
export const MAO = {
  aberta: pm([0.1, 0.12, 0.08, -0.2], [0.06, 0.1, 0.06, 0], [0.12, 0.14, 0.08, 0.24], [0.86, 0.5, -0.12], [0.66, 0.74, -0.1]),
  solta: pm([0.35, 0.4, 0.25, -0.06], [0.42, 0.45, 0.3, 0.01], [0.5, 0.5, 0.3, 0.1], [0.6, 0.68, -0.4], [0.3, 0.88, -0.36], 0.2),
  /** palma-plataforma: deite a mão com a palma para cima, qMao([1,0,0],[0,-1,0]) */ plataforma: pm([0.05, 0.06, 0.05, -0.07], [0.02, 0.05, 0.04, 0], [0.05, 0.08, 0.05, 0.08], [0.92, 0.38, -0.05], [0.74, 0.67, -0.12], 0.25),
  tigela: pm([0.55, 0.45, 0.3, -0.04], [0.55, 0.45, 0.3, 0], [0.55, 0.45, 0.3, 0.05], [0.62, 0.36, -0.7], [0.2, 0.62, -0.75], 0.9),
  /** indicador e polegar se encostam; o resto abre em leque */ pinca: pm([0.72, 0.9, 0.55, 0.02], [0.3, 0.35, 0.22, 0.08], [0.16, 0.24, 0.16, 0.26], [0.42, 0.62, -0.66], [0.02, 0.62, -0.78]),
  aponta: pm([0.02, 0.05, 0.05, 0], [1.42, 1.55, 0.9, 0], [1.46, 1.55, 0.9, 0.05], [0.16, 0.6, -0.78], [-0.72, 0.42, -0.55]),
  /** empurra com a beira da unha */ unha: pm([0.2, 0.3, 0.2, 0], [1.1, 1.5, 0.9, 0], [1.25, 1.5, 0.9, 0.05], [0.3, 0.66, -0.7], [-0.42, 0.7, -0.58]),
  mindinho: pm([1.4, 1.55, 0.9, 0], [1.42, 1.55, 0.9, 0], [0.04, 0.1, 0.08, 0.2], [0.16, 0.6, -0.78], [-0.72, 0.42, -0.55]),
  punho: pm([1.42, 1.55, 0.9, 0], [1.45, 1.55, 0.9, 0], [1.46, 1.55, 0.9, 0.05], [0.16, 0.6, -0.78], [-0.75, 0.4, -0.55]),
  joia: pm([1.42, 1.55, 0.9, 0], [1.45, 1.55, 0.9, 0], [1.46, 1.55, 0.9, 0.05], [0.42, 0.9, -0.12], [0.16, 0.98, 0.05]),
  /** anda com dois dedos: fase f, um para a frente, outro para trás */ anda: (f: number): PoseMao => { const p = (x: number): Dedo => { const c = Math.sin(x), l = Math.max(0, Math.cos(x)); return [0.42 - 0.62 * c, 0.25 + 0.75 * l, 0.12, 0]; }; return pm(p(f), p(f + PI), [1.42, 1.55, 0.9, 0.04], [0.16, 0.6, -0.78], [-0.72, 0.42, -0.55]); },
};
export const mixMao = (a: PoseMao, b: PoseMao, u: number): PoseMao => ({ d: a.d.map((x, i) => x.map((v, j) => mix(v, b.d[i][j], u))) as PoseMao["d"], a: mix3(a.a, b.a, u), b: mix3(a.b, b.b, u), concha: mix(a.concha, b.concha, u) });
/** deita a mão: `dedos` = para onde os dedos apontam, `costas` = para onde olham as costas da mão */
export const qMao = (dedos: V3, costas: V3) => { const y = new THREE.Vector3(...dedos).normalize(), z = new THREE.Vector3(...costas); z.addScaledVector(y, -z.dot(y)).normalize(); const x = new THREE.Vector3().crossVectors(y, z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };

const BASE: [number, number][] = [[-0.29, 0.8], [0.0, 0.85], [0.29, 0.78]], RAIO = [0.142, 0.147, 0.132], FAL: V3[] = [[0.36, 0.28, 0.18], [0.39, 0.3, 0.19], [0.3, 0.24, 0.16]];
/** cápsula: ax ay az bx by bz ra rb grupo(1..4) raiz(1 = nasce da palma) */
type Cap = number[];
export type Ponta = { p: V3; dir: V3; n: V3; r: number };
const ossos = (po: PoseMao, s: number): { caps: Cap[]; pontas: Ponta[] } => {
  const caps: Cap[] = [], pontas: Ponta[] = [];
  po.d.forEach(([c1, c2, c3, ab], i) => {
    let x = BASE[i][0] * s, y = BASE[i][1] - 0.02, z = -po.concha * 0.12 * (i === 1 ? 0 : 1), th = 0; const r = RAIO[i], sx = Math.sin(ab) * s, cx = Math.cos(ab);
    [c1, c2, c3].forEach((c, j) => { th += c; const L = FAL[i][j], dx = Math.cos(th) * sx, dy = Math.cos(th) * cx, dz = -Math.sin(th), r1 = r * (1 - 0.05 * (j + 1)); caps.push([x, y, z, x + dx * L, y + dy * L, z + dz * L, r * (1 - 0.05 * j), r1, i + 1, j === 0 ? 1 : 0]); x += dx * L; y += dy * L; z += dz * L;
      if (j === 2) pontas.push({ p: [x, y, z], dir: [dx, dy, dz], n: [Math.sin(th) * sx, Math.sin(th) * cx, Math.cos(th)], r: r1 }); });
  });
  const T = (v: V3) => new THREE.Vector3(-v[0] * s, v[1], v[2]).normalize(), a = T(po.a), b = T(po.b), p0 = new THREE.Vector3(-0.27 * s, 0.24, -0.05 - po.concha * 0.06), p1 = p0.clone().addScaledVector(a, 0.44), p2 = p1.clone().addScaledVector(b, 0.3);
  caps.push([p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, 0.18, 0.152, 4, 1], [p1.x, p1.y, p1.z, p2.x, p2.y, p2.z, 0.152, 0.142, 4, 0]);
  const n = new THREE.Vector3(-0.55 * s, 0.1, 0.85); n.addScaledVector(b, -n.dot(b)).normalize(); pontas.push({ p: [p2.x, p2.y, p2.z], dir: [b.x, b.y, b.z], n: [n.x, n.y, n.z], r: 0.142 });
  return { caps, pontas };
};
/** ponta de um dedo (0 indicador, 1 médio, 2 mindinho, 3 polegar) no espaço da mão: polpa, beira da unha */
export const pontaMao = (po: PoseMao, lado: number, i: number, unha = false): V3 => { const q = ossos(po, lado).pontas[i], k = unha ? 1.5 : 1, u = unha ? 0.72 : 0; return [0, 1, 2].map((j) => q.p[j] + q.dir[j] * q.r * k + q.n[j] * q.r * u) as V3; };

const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const seg = (c: Cap, x: number, y: number, z: number) => { const ax = c[0], ay = c[1], az = c[2], bx = c[3] - ax, by = c[4] - ay, bz = c[5] - az, px = x - ax, py = y - ay, pz = z - az, h = cl((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - (c[6] + (c[7] - c[6]) * h); };
const palma = (x: number, y: number, z: number, co: number) => { const z1 = z + co * (0.55 * x * x - 0.05) - 0.02, w = 0.43 - 0.13 * cl((0.45 - y) / 0.5), r = 0.17, qx = Math.abs(x) - w + r, qy = Math.abs(y - 0.43) - 0.46 + r, qz = Math.abs(z1) - 0.185 + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r; };
/** superfície da mão por «surface nets» numa grade de lado `h`, com normal do próprio campo e a distância ao segundo dedo (vinco) */
const criaMao = (po: PoseMao, s: number, h: number) => {
  const { caps, pontas } = ossos(po, s), gd = new Float32Array(5);
  const f = (x: number, y: number, z: number) => { let d = palma(x, y, z, po.concha), e = 9; for (const c of caps) { const v = seg(c, x, y, z); if (c[9]) d = smin(d, v, c[8] === 4 ? 0.2 : 0.09); else e = Math.min(e, v); } return smin(d, e, 0.025); };
  /** distância ao segundo grupo mais próximo: 0 no vinco entre dois dedos ou entre o dedo dobrado e a palma */
  const vinco = (x: number, y: number, z: number) => { gd.fill(9); let solto = 9, gs = 0; for (const c of caps) { const v = seg(c, x, y, z); if (v < gd[c[8]]) gd[c[8]] = v; if (!c[9] && v < solto) { solto = v; gs = c[8]; } } let a = 9, b = 9; for (let i = 1; i < 5; i++) { if (gd[i] < a) { b = a; a = gd[i]; } else if (gd[i] < b) b = gd[i]; }
    if (gs) { let raiz = palma(x, y, z, po.concha); for (const c of caps) if (c[9] && c[8] !== gs) raiz = Math.min(raiz, seg(c, x, y, z)); const m = Math.max(raiz, solto); if (gd[gs] >= solto - 1e-6 && m < b) { const prox = caps.find((c) => c[8] === gs && c[9])!; if (seg(prox, x, y, z) > 0.05) b = m; } } return b; };
  const lo = [9, 0, 9], hi = [-9, 0, -9]; for (const c of caps) for (const o of [0, 3]) for (let k = 0; k < 3; k++) { const r = 0.24; lo[k] = Math.min(lo[k], c[o + k] - r); hi[k] = Math.max(hi[k], c[o + k] + r); } lo[0] = Math.min(lo[0], -0.55); hi[0] = Math.max(hi[0], 0.55); lo[1] = -0.1; hi[1] = Math.max(hi[1], 1.0); lo[2] = Math.min(lo[2], -0.42); hi[2] = Math.max(hi[2], 0.32);
  const N = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / h) + 1), [nx, ny, nz] = N, F = new Float32Array(nx * ny * nz), at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[at(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), P: number[] = [], Nn: number[] = [], Cr: number[] = [], I: number[] = [], e = 0.012;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0, x = 0, y = 0, z = 0; const v = (a: number, b: number, c: number) => F[at(i + a, j + b, k + c)]; const cruza = (a: number[], b: number[]) => { const u = v(a[0], a[1], a[2]), w = v(b[0], b[1], b[2]); if (u < 0 === w < 0) return; const m = u / (u - w); x += a[0] + (b[0] - a[0]) * m; y += a[1] + (b[1] - a[1]) * m; z += a[2] + (b[2] - a[2]) * m; n++; };
    for (const [a, b] of ARESTAS) cruza(a, b); if (!n) continue;
    let X = lo[0] + (i + x / n) * h, Y = lo[1] + (j + y / n) * h, Z = lo[2] + (k + z / n) * h, gx = 0, gy = 0, gz = 0;
    for (let it = 0; it < 2; it++) { gx = f(X + e, Y, Z) - f(X - e, Y, Z); gy = f(X, Y + e, Z) - f(X, Y - e, Z); gz = f(X, Y, Z + e) - f(X, Y, Z - e); const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; const d = cl(f(X, Y, Z), -h, h) * 0.9; X -= gx * d; Y -= gy * d; Z -= gz * d; }
    id[at(i, j, k)] = P.length / 3; P.push(X, Y, Z); Nn.push(gx, gy, gz); Cr.push(vinco(X, Y, Z));
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = F[at(i, j, k)] < 0; const q = (b: boolean, v: number[]) => { if (a === b) return; if (a) I.push(v[0], v[1], v[2], v[0], v[2], v[3]); else I.push(v[0], v[2], v[1], v[0], v[3], v[2]); };
    q(F[at(i + 1, j, k)] < 0, [id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)]]); q(F[at(i, j + 1, k)] < 0, [id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)]]); q(F[at(i, j, k + 1)] < 0, [id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)]]); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute("cr", new THREE.Float32BufferAttribute(Cr, 1)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.8, 0), 3);
  return { g, pontas };
};
const ARESTAS = [[[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 0, 1], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 0, 1], [0, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]]];
const feitas = new Map<string, ReturnType<typeof criaMao>>();
const chave = (po: PoseMao, s: number, h: number) => [...po.d.flat(), ...po.a, ...po.b, po.concha].map((v) => v.toFixed(2)).join() + `|${s}|${h}`;
const malhaDe = (po: PoseMao, s: number, h: number) => { const k = chave(po, s, h); let m = feitas.get(k); if (!m) { if (feitas.size > 60) feitas.clear(); m = criaMao(po, s, h); feitas.set(k, m); } return m; };

const pele = new Map<string, THREE.MeshToonMaterial>();
/** pele com o vinco entre os dedos em tinta, de espessura fixa na tela */
const peleM = (c: string) => { let m = pele.get(c); if (!m) { m = toonM(c, "skin").clone() as THREE.MeshToonMaterial; const k = new THREE.Color(INK);
  m.onBeforeCompile = (s) => { s.vertexShader = "attribute float cr;\nvarying float vCr;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vCr = cr;"); s.fragmentShader = "varying float vCr;\n" + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\n  float cw = max(fwidth(vCr) * 1.7, 0.012); diffuseColor.rgb = mix(vec3(${k.r.toFixed(4)}, ${k.g.toFixed(4)}, ${k.b.toFixed(4)}), diffuseColor.rgb, smoothstep(cw * 0.55, cw * 1.1, vCr));`); }; m.customProgramCacheKey = () => "mao-vinco"; pele.set(c, m); } return m; };
/** unha: placa abaulada, y = para a ponta, z = para fora do dedo; meia-largura ≈ 0,8, meio-comprimento 1 */
const unhaG = (() => { const g = new THREE.SphereGeometry(1, 40, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), X = Math.sign(x) * Math.abs(x) ** 0.72 * 0.8, Y = Math.sign(y) * Math.abs(y) ** 0.8; p.setXYZ(i, X, Y, z * 0.13 - 0.42 * X * X); } g.computeVertexNormals(); return g; })();
const Unha: React.FC<{ q: Ponta; c?: string; L?: number }> = ({ q, c = "#ffc4d6", L = 1 }) => { const r = q.r, R = qMao(q.dir, q.n), at = (d: number, n: number): V3 => [0, 1, 2].map((j) => q.p[j] + q.dir[j] * r * d + q.n[j] * r * n) as V3; return (<>
  <TM geo={unhaG} c="#fff6f8" mk="skin" p={at(0.34 + 0.24 * L, 0.93)} q={R} s={[r * 0.8, r * 0.86 * L, r * 0.8]} ol={0.8} />
  <TM geo={unhaG} c={c} mk="skin" p={at(0.12 + 0.12 * L, 0.99)} q={R} s={[r * 0.79, r * 0.78 * L, r * 0.8]} ol={0.35} />
  <mesh geometry={GEO.capo} material={toonM("#ffffff", "skin")} position={at(0.26, 1.13)} quaternion={R.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.1)))} scale={[r * 0.13, r * 0.26 * L, r * 0.05]} /></>); };

export type MaoP = { pose: PoseMao; p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; /** 1 = mão do lado direito da tela no boneco de frente */ lado?: 1 | -1; pele?: string; manga?: string; punho?: string; /** moletom: punho grosso; paleto: punho de camisa fino e manga larga */ tipo?: "moletom" | "paleto"; semManga?: boolean; semUnha?: boolean; /** gira o antebraço no punho */ braco?: V3; /** gruda a ponta de um dedo (ou a beira da unha) num ponto do mundo e ignora `p` */ ancora?: { dedo: number; em: V3; unha?: boolean }; /** comprimento da unha */ unhaL?: number; /** lado da grade: menor = mais liso */ h?: number; ol?: number; children?: React.ReactNode };
export const MaoGigante: React.FC<MaoP> = ({ pose, p = [0, 0, 0], r, q, s = 1, lado = 1, pele: cor = "#ffffff", manga = "#17a38f", punho = "#0d7466", tipo = "moletom", semManga, semUnha, braco = [0, 0, 0], ancora, unhaL = 1, h = 0.042, ol = 1, children }) => {
  const { g, pontas } = malhaDe(pose, lado, h), Q = q ?? new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r ?? [0, 0, 0]))); let P = p;
  if (ancora) { const v = new THREE.Vector3(...pontaMao(pose, lado, ancora.dedo, ancora.unha)).multiplyScalar(s).applyQuaternion(Q); P = [ancora.em[0] - v.x, ancora.em[1] - v.y, ancora.em[2] - v.z]; }
  const w = 0.02 * s * ol, pal = tipo === "paleto";
  return (<Traco.Provider value={w}><group position={P} quaternion={Q} scale={s}>
    <mesh geometry={g} material={peleM(cor)} castShadow receiveShadow /><mesh geometry={g} material={inkM(w)} />
    {semUnha ? null : pontas.map((x, i) => <Unha key={i} q={x} L={unhaL} />)}
    {semManga ? null : <group position={[0, 0.05, 0]} rotation={braco}><TM geo={pal ? GEO.cyl : punhoG} c={punho} p={[0, pal ? -0.1 : -0.12, 0]} s={pal ? [0.8, 0.3, 0.56] : [1, 1, 0.78]} rs /><TM geo={mangaG} c={manga} p={[0, pal ? -0.2 : -0.24, 0]} s={pal ? [1.1, 1, 0.84] : [1.02, 1, 0.84]} rs /></group>}
    {children}
  </group></Traco.Provider>);
};
/** pontos de cima para baixo: invertidos para a normal sair para fora */ const lathe = (pts: [number, number][]) => new THREE.LatheGeometry([...pts].reverse().map(([x, y]) => new THREE.Vector2(x, y)), 48);
/** punho de ribana: toro gordo e canelado só no contorno */ const punhoG = lathe([[0.001, 0.12], [0.34, 0.12], [0.4, 0.09], [0.425, 0], [0.42, -0.1], [0.38, -0.16], [0.001, -0.16]]);
const mangaG = lathe([[0.001, 0.02], [0.4, 0.02], [0.45, -0.04], [0.5, -0.3], [0.53, -1], [0.56, -2.4], [0.6, -5], [0.001, -5]]);
/** onde fica o pulso (mundo) para a ponta do dedo `dedo` cair em `em` */
export const pulsoEm = (pose: PoseMao, lado: number, dedo: number, em: V3, q: THREE.Quaternion, s: number, unha = false): V3 => { const v = new THREE.Vector3(...pontaMao(pose, lado, dedo, unha)).multiplyScalar(s).applyQuaternion(q); return [em[0] - v.x, em[1] - v.y, em[2] - v.z]; };
/** manga avulsa para a mão com `semManga`: pulso, cotovelo e ombro no mundo, para o braço vir de onde o boneco está. `anel`: punho de camisa em vez de bola (braço visto de lado) */
export const MangaSolta: React.FC<{ a: V3; b: V3; c?: V3; s: number; cor?: string; punho?: string; r2?: number; anel?: boolean }> = ({ a, b, c, s, cor = "#17a38f", punho = "#0d7466", r2 = 0.45, anel }) => (<Traco.Provider value={0.02 * s}>{anel ? <Seg a={a} b={add3(a, nrm3(sub3(b, a)), 0.42 * s)} r={0.47 * s} c={punho} /> : <TM geo={GEO.sphM} c={punho} p={a} s={0.86 * s} />}<Seg a={anel ? add3(a, nrm3(sub3(b, a)), 0.12 * s) : a} b={b} r={0.4 * s} r2={r2 * s} c={cor} />{c ? <><TM geo={GEO.sphM} c={cor} p={b} s={2 * r2 * s} /><Seg a={b} b={c} r={r2 * s} r2={r2 * 1.13 * s} c={cor} /></> : null}</Traco.Provider>);
