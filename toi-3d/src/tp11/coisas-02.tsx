// Coisas da cena 2 do TP11, para as outras cenas usarem: a MÃO QUE FECHA (assinatura do filme), o LÍQUIDO que voa (língua de leite/suco, uma malha só) e a AVÓ QUE TRICOTA (com o tricô no colo, onde a mancha se espalha).
//   <MaoFecha u={0..1} p={[x, y, z]} q={qMao(dedos, costas)} />   u 0 = palma aberta, 1 = punho; mindinho primeiro, polegar por último, passa do ponto e assenta. s 0,112 = tamanho da mão dele. `estala` 0..1 = os risquinhos do estalo
//   <Liquido L={jorro(J, u)} c="leite" />   tudo é função de `u`: para voltar, passe 1 − u
import React from "react";
import * as THREE from "three";
import { PI, V3, add3, cl, cross3, ease, kf, mix, mix3, mul3, nrm3, ns, rnd, sm, sub3 } from "../v4/num";
import { World, Key, PoseP, W3, seq, solve } from "../v4/atuar";
import { GEO, desenho } from "../v4/malha";
import { MAO, MaoGigante, PoseMao, mixMao } from "../v4/mao-gigante";
import { mundo, SENTA } from "../v4/util-l2";
import { AvoE } from "../elenco/objetos-adultos";
import { AVO } from "../elenco/adultos";
import { P, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { MOLETOM } from "../pecas/roupa/moletom";

// ================= A MÃO QUE FECHA =================
/** dedo por dedo: mindinho, médio, indicador, polegar. `u` pode vir reto (0..1 no tempo); cada dedo tem a sua janela */
export const dedoADedo = (u: number, abre: PoseMao = MAO.aberta, fecha: PoseMao = MAO.punho): PoseMao => {
  const w = (a: number, b: number) => { const x = cl((u - a) / (b - a)); return x + 0.1 * Math.sin(PI * x) * x; }, k = [w(0.26, 0.72), w(0.13, 0.6), w(0, 0.48)], th = w(0.5, 0.95), pal = cl(u / 0.9);
  return { d: abre.d.map((d, i) => d.map((v, j) => mix(v, fecha.d[i][j], j === 3 ? cl(k[i] * 1.6) : k[i])) ) as PoseMao["d"], a: mix3(abre.a, fecha.a, th), b: mix3(abre.b, fecha.b, th), concha: mix(abre.concha, fecha.concha, pal) + 0.25 * Math.sin(PI * pal) };
};
const mangaG = () => superficie("tp11-manga", (u, v) => { const a = -2 * PI * u, y = -0.36 - 3.4 * v, dob = 0.035 * Math.sin(y * 7.5 + 1.3 * Math.sin(a)) * Math.exp(-v * 2.4) + 0.02 * Math.sin(y * 13 + 2 * Math.cos(a + 0.6)) * Math.exp(-v * 4), r = 0.47 + 0.12 * sm(0, 0.12, v) + 0.1 * v + dob; return [r * Math.cos(a), y, r * 0.86 * Math.sin(a)]; }, 64, 70);
const punhoG = () => superficie("tp11-punho", (u, v) => { const a = -2 * PI * u, w = Math.sin(PI * Math.min(1, v * 1.02)), rib = 0.012 * Math.cos(a * 30) * w, r = 0.405 + 0.062 * Math.sqrt(Math.max(0, w)) + 0.02 * v + rib - (v < 0.02 ? 0.06 : 0); return [r * Math.cos(a), 0.12 - 0.52 * v, r * 0.86 * Math.sin(a)]; }, 240, 26);
export type MaoFechaP = { u: number; p?: V3; q?: THREE.Quaternion; r?: V3; s?: number; /** −1 = a mão DIREITA dele */ lado?: 1 | -1; /** risquinhos do estalo, 0..1 */ estala?: number; braco?: V3; abre?: PoseMao; h?: number; children?: React.ReactNode };
export const MaoFecha: React.FC<MaoFechaP> = ({ u, p, q, r, s = 0.112, lado = -1, estala = 0, braco = [0, 0, 0], abre, h = 0.036, children }) => {
  const aperta = estala > 0 ? 0.05 * Math.sin(PI * cl(estala)) : 0;
  return (<group position={p} quaternion={q ?? new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r ?? [0, 0, 0])))} scale={[s * (1 + aperta), s * (1 - aperta), s * (1 + aperta)]}>
    <MaoGigante pose={dedoADedo(u, abre)} lado={lado} h={h} semManga ol={0.8} />
    <group rotation={braco}><P geo={punhoG()} m={MOLETOM.punho!() as any} /><P geo={mangaG()} m={MOLETOM.manga!(0) as any} /></group>
    {estala > 0 && estala < 1 ? Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI + 0.35, d = 0.98 + 0.5 * ease("out", estala), L = 0.3 * (1 - estala) * (i % 2 ? 0.7 : 1); return <mesh key={i} geometry={GEO.capo} position={[d * Math.cos(a) * 0.86, 0.62 + d * Math.sin(a), 0]} rotation={[0, 0, a - PI / 2]} scale={[0.035, L, 0.035]}><meshBasicMaterial color={i % 3 ? "#fff4c8" : "#ffc531"} toneMapped={false} /></mesh>; }) : null}
    {children}
  </group>);
};

// ================= O LÍQUIDO =================
export type Gota = [number, number, number, number];
/** malha única das bolas `L` (x, y, z, raio), derretidas umas nas outras por `k` metros; grade de lado `h` */
const derrete = (L: Gota[], h: number, k: number): THREE.BufferGeometry => {
  const g = new THREE.BufferGeometry(); if (!L.length) return g; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], fora = 4.2 * k;
  for (const b of L) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], b[a] - b[3] - 2.2 * k - 2 * h); hi[a] = Math.max(hi[a], b[a] + b[3] + 2.2 * k + 2 * h); }
  const [nx, ny, nz] = [0, 1, 2].map((a) => Math.ceil((hi[a] - lo[a]) / h) + 1), S = new Float32Array(nx * ny * nz), at = (i: number, j: number, q: number) => i + nx * (j + ny * q);
  for (const [bx, by, bz, r] of L) { const R = r + fora, a0 = Math.max(0, Math.floor((bx - R - lo[0]) / h)), a1 = Math.min(nx - 1, Math.ceil((bx + R - lo[0]) / h)), b0 = Math.max(0, Math.floor((by - R - lo[1]) / h)), b1 = Math.min(ny - 1, Math.ceil((by + R - lo[1]) / h)), c0 = Math.max(0, Math.floor((bz - R - lo[2]) / h)), c1 = Math.min(nz - 1, Math.ceil((bz + R - lo[2]) / h));
    for (let q = c0; q <= c1; q++) for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) { const d = Math.hypot(lo[0] + i * h - bx, lo[1] + j * h - by, lo[2] + q * h - bz) - r; if (d < fora) S[at(i, j, q)] += Math.exp(-d / k); } }
  const F = (i: number) => (S[i] > 1e-9 ? -k * Math.log(S[i]) : fora), id = new Int32Array(nx * ny * nz).fill(-1), Pv: number[] = [], Nv: number[] = [], I: number[] = [];
  const C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float32Array(8);
  for (let q = 0; q < nz - 1; q++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let neg = 0; for (let c = 0; c < 8; c++) { v[c] = F(at(i + C[c][0], j + C[c][1], q + C[c][2])); if (v[c] < 0) neg++; } if (!neg || neg === 8) continue;
    let n = 0, x = 0, y = 0, z = 0; for (const [a, b] of E) { if (v[a] < 0 === v[b] < 0) continue; const m = v[a] / (v[a] - v[b]); x += mix(C[a][0], C[b][0], m); y += mix(C[a][1], C[b][1], m); z += mix(C[a][2], C[b][2], m); n++; } x /= n; y /= n; z /= n;
    const X = (a: number, b: number) => mix(v[a], v[b], x), Y = (e0: number, e1: number) => mix(e0, e1, y), gx = mix(mix(v[1] - v[0], v[3] - v[2], y), mix(v[5] - v[4], v[7] - v[6], y), z), gy = mix(X(2, 3) - X(0, 1), X(6, 7) - X(4, 5), z), gz = Y(X(4, 5), X(6, 7)) - Y(X(0, 1), X(2, 3)), l = Math.hypot(gx, gy, gz) || 1;
    id[at(i, j, q)] = Pv.length / 3; Pv.push(lo[0] + (i + x) * h, lo[1] + (j + y) * h, lo[2] + (q + z) * h); Nv.push(gx / l, gy / l, gz / l); }
  for (let q = 1; q < nz - 1; q++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = F(at(i, j, q)) < 0, w = (b: boolean, o: number[]) => { if (a === b || o.some((e) => e < 0)) return; if (a) I.push(o[0], o[1], o[2], o[0], o[2], o[3]); else I.push(o[0], o[2], o[1], o[0], o[3], o[2]); };
    w(F(at(i + 1, j, q)) < 0, [id[at(i, j - 1, q - 1)], id[at(i, j, q - 1)], id[at(i, j, q)], id[at(i, j - 1, q)]]); w(F(at(i, j + 1, q)) < 0, [id[at(i - 1, j, q - 1)], id[at(i - 1, j, q)], id[at(i, j, q)], id[at(i, j, q - 1)]]); w(F(at(i, j, q + 1)) < 0, [id[at(i - 1, j - 1, q)], id[at(i, j - 1, q)], id[at(i, j, q)], id[at(i - 1, j, q)]]); }
  g.setAttribute("position", new THREE.Float32BufferAttribute(Pv, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(Nv, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((Pv.length / 3) * 2), 2)); g.setIndex(I); return g;
};
export type Liq = "leite" | "suco";
const LM: Record<Liq, () => THREE.Material> = { leite: () => mat("plasticoBrilho", "#fffdf4", { gasto: 0, varia: 0, mancha: 0, cf: 0, nf: 0, r: [0.12, 0.2], vz: [1, 0.05], em: "#ffeedd", ei: 0.12 }), suco: () => mat("plasticoBrilho", "#ff8a12", { gasto: 0, varia: 0, mancha: 0, cf: 0, nf: 0, r: [0.1, 0.18], vz: [1, 0.05], em: "#ff7a00", ei: 0.28 }) };
export const Liquido: React.FC<{ L: Gota[]; c: Liq; h?: number; k?: number }> = ({ L, c, h = 0.0085, k = 0.011 }) => { const V = L.filter((b) => b[3] > 0.0018), ch = V.map((b) => b.map((x) => x.toFixed(3)).join()).join("|"), g = React.useMemo(() => derrete(V, h, k), [ch, h, k]); React.useEffect(() => () => g.dispose(), [g]); return V.length ? <mesh geometry={g} material={LM[c]()} castShadow receiveShadow frustumCulled={false} /> : null; };
/** a língua: sai de `de`, sobe `alto`, cai em `ate`; `r` = grossura da cabeça, `larg` = meia largura da língua; `sai` = fração do tempo em que ainda sai líquido da boca; `sem` = semente */
export type Jorro = { de: V3; ate: V3; alto: number; r: number; larg: number; sai?: number; n?: number; sem?: number; /** normal do lugar onde cai */ chao?: V3 };
/** quando a cabeça da língua toca o colo (em `u`) */
export const TOCA = 0.56;
export const jorro = (J: Jorro, u: number): Gota[] => {
  const { de, ate, alto, r, larg, sai = 0.38, n = 34, sem = 0 } = J, out: Gota[] = [], eixo = nrm3([ate[0] - de[0], 0, ate[2] - de[2]]), lado = cross3([0, 1, 0], eixo), onde = (a: number, dx: number, i: number): V3 => { const q = add3(mix3(de, ate, a), lado, dx * (0.25 + 0.75 * sm(0, 0.6, a))); q[1] += 4 * alto * a * (1 - a) + 0.014 * ns(i * 0.31 + u * 4, sem) * sm(0, 0.3, a); return q; };
  for (let i = 0; i < n; i++) { const f = i / (n - 1), a = (u - sai * f) / TOCA; if (a <= 0 || a >= 1.12) continue; const ra = r * (0.36 + 0.64 * Math.pow(1 - f, 0.8)) * (1 - 0.35 * Math.sin(PI * cl(a)) * f) * (a > 1 ? cl((1.12 - a) / 0.12) : 1) * (0.86 + 0.28 * rnd(i * 5 + sem)), w = larg * (1 - 0.62 * f) * (1 + 0.25 * ns(i * 0.7 + u * 3, sem + 4)); for (const s of w > 0.012 ? [-1, -0.33, 0.33, 1] : [0]) { const q = onde(cl(a) - 0.03 * s * s, s * w, i + s); out.push([q[0], q[1] - 0.012 * s * s, q[2], ra * (1 - 0.34 * s * s)]); } }
  // gotas soltas que vão na frente e dos lados
  for (let i = 0; i < 9; i++) { const f = -0.07 + 0.34 * rnd(i * 3 + sem), a = (u - f) / TOCA; if (a <= 0.12 || a >= 1) continue; const q = onde(a, (rnd(i * 7 + sem) - 0.5) * 4.4 * larg, i * 3); out.push([q[0], q[1] + 0.09 * (rnd(i * 11 + sem) - 0.35) * Math.sin(PI * a), q[2], r * (0.16 + 0.2 * rnd(i * 13 + sem)) * sm(0.1, 0.25, a)]); }
  // a coroa que espirra quando bate
  const c = J.chao ?? [0, 1, 0]; for (let i = 0; i < 16; i++) { const t0 = TOCA * (0.98 + 0.4 * rnd(i * 3 + 1 + sem)), a = (u - t0) / 0.32; if (a <= 0 || a >= 1) continue; const an = i * 2.4 + sem, v = 0.06 + 0.12 * rnd(i * 5 + sem), q = add3(ate, c, 0.6 * v * 4 * a * (1 - a)); out.push([q[0] + v * a * Math.cos(an), q[1], q[2] + v * a * Math.sin(an), r * (0.13 + 0.2 * rnd(i * 9 + sem)) * (1 - 0.6 * a)]); }
  return out;
};

// ================= A AVÓ QUE TRICOTA =================
const TRI = { claro: "#1fae9c", base: "#17a08e", sombra: "#0c6d62", faixa: "#f7a13a", faixaS: "#c66f14" };
/** ponto meia de verdade: V em colunas; duas listras laranja, a cor do cordão dele */
const tricoT = () => desenho("tp11-trico", 0.42, 0.84, 1500, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, dx = 0.014, dy = 0.0105; g.fillStyle = TRI.sombra; g.fillRect(-0.21, -0.42, 0.42, 0.84); g.lineCap = "round"; for (let j = 0; j < 82; j++) for (let i = 0; i < 31; i++) { const x = -0.21 + i * dx, y = -0.42 + j * dy, f = (j > 14 && j < 20) || (j > 24 && j < 28) || (j > 58 && j < 64), q = 0.86 + 0.24 * rnd(i * 3 + j * 71); for (const s of [-1, 1]) { g.strokeStyle = f ? TRI.faixaS : TRI.sombra; g.lineWidth = 0.0078; g.beginPath(); g.moveTo(x, y + dy * 1.1); g.lineTo(x + s * dx * 0.42, y - dy * 0.1); g.stroke(); g.strokeStyle = f ? TRI.faixa : TRI.claro; g.globalAlpha = q > 1 ? 1 : q; g.lineWidth = 0.0056; g.stroke(); g.globalAlpha = 1; g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 0.0014; g.beginPath(); g.moveTo(x - 0.001, y + dy * 0.9); g.lineTo(x + s * dx * 0.36 - 0.001, y); g.stroke(); } } });
export type Colo = { S: (x: number, v: number) => V3; N: (x: number, v: number) => V3; maos: [V3, V3]; fr: V3 };
/** o colo dela no mundo: `x` −1..1 de um lado ao outro, `v` 0 na barriga .. 1 no joelho .. 1,8 pano pendurado */
export const coloDe = (p: PoseP & any, w: World): Colo => { const j = solve(AVO, p, w), pel = W3(j, j.pel), ry = w.ry ?? 0, fr: V3 = [Math.sin(ry), 0, Math.cos(ry)], la: V3 = [Math.cos(ry), 0, -Math.sin(ry)], a = add3(pel, fr, 0.08), L = 0.27, R = 0.1, y0 = pel[1] + 0.1;
  const S = (x: number, v: number): V3 => { const c = cl((v - 1) / 0.5) * PI * 0.5, z = v <= 1 ? v * L : L + R * Math.sin(c), d = v <= 1 ? 0 : R * (1 - Math.cos(c)) + 0.3 * Math.max(0, v - 1.5), abre = 1 - 0.1 * sm(1, 2, v), y = y0 - d - 0.05 * Math.abs(x) ** 3 - 0.016 * Math.exp(-((x / 0.24) ** 2)) * (v < 1.4 ? 1 : 0.4) + 0.004 * Math.sin(x * 9 + v * 5) + 0.012 * Math.sin(PI * cl(v)), q = add3(add3(a, fr, z + (v > 1.2 ? 0.012 * Math.sin(x * 7 + 1) * cl(v - 1.2) : 0)), la, x * 0.255 * abre); return [q[0], y, q[2]]; };
  const N = (x: number, v: number): V3 => { const e = 0.03, A = sub3(S(x + e, v), S(x - e, v)), B = sub3(S(x, v + e), S(x, v - e)), n = nrm3(cross3(A, B)); return n[1] + dotF(n, fr) < 0 ? mul3(n, -1) : n; };
  return { S, N, maos: [mundo(j as any, 0), mundo(j as any, 1)], fr }; };
const dotF = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const useSup = (f: (u: number, v: number) => V3, nu: number, nv: number) => { const g = React.useMemo(() => { const g = new THREE.BufferGeometry(), uv = new Float32Array((nu + 1) * (nv + 1) * 2), ix: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = j * (nu + 1) + i; uv[q * 2] = i / nu; uv[q * 2 + 1] = 1 - j / nv; if (i < nu && j < nv) ix.push(q, q + nu + 1, q + 1, q + 1, q + nu + 1, q + nu + 2); } g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((nu + 1) * (nv + 1) * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(ix); return g; }, [nu, nv]), a = g.attributes.position; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) a.setXYZ(j * (nu + 1) + i, ...f(i / nu, j / nv)); a.needsUpdate = true; g.computeVertexNormals(); return g; };
/** o tricô: nasce nas agulhas, cai no colo, dobra no joelho e pende */
const PanoTrico: React.FC<{ C: Colo }> = ({ C }) => { const [A, B] = C.maos, m = mix3(A, B, 0.5), g = useSup((u, v) => { const x = (u - 0.5) * 2, topo = add3(add3(m, sub3(B, A), x * 0.42), [0, 0.035 - 0.02 * x * x, 0]), w = sm(0, 0.26, v), S = C.S(x, mix(0.5, 2, cl((v - 0.14) / 0.86))), q = mix3(topo, S, w); q[1] += 0.004 * Math.sin(u * 22 + v * 6) * w; return q; }, 40, 70); return <mesh geometry={g} material={mat("moletom", "#ffffff", { map: tricoT(), lado: THREE.DoubleSide, cf: 0.4, nf: 0.7, m: 0.12, gasto: 0 })} castShadow receiveShadow />; };
const Agulha: React.FC<{ p: V3; d: V3; c?: string }> = ({ p, d, c = "#ffd23f" }) => { const D = nrm3(d), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...D)), at = (k: number) => add3(p, D, k); return <><P geo={GEO.cyl} m="plasticoBrilho" c={c} p={at(0.05)} q={q} s={[0.013, 0.32, 0.013]} /><P geo={GEO.cone} m="plasticoBrilho" c={c} p={at(0.223)} q={q} s={[0.013, 0.03, 0.013]} /><P geo={GEO.sphL} m="plasticoBrilho" c="#e8483f" p={at(-0.115)} s={0.034} /></>; };
/** a mancha no colo: `u` 0..1 espalha; `esc` = pingos que escorrem pela frente (0..1) */
export const Mancha: React.FC<{ C: Colo; u: number; c: Liq; r?: number; em?: [number, number]; esc?: number; sem?: number; e?: number }> = ({ C, u, c, r = 0.62, em = [0, 0.95], esc = 0, sem = 0, e = 0.012 }) => { const cresce = cl(ease("back", cl(u)) , 0, 1.1), R = (a: number) => r * cresce * (0.8 + 0.13 * Math.sin(a * 3 + sem) + 0.1 * Math.sin(a * 5 + 1.7 + sem) + 0.07 * Math.sin(a * 8 + sem * 2)) + 0; const g = useSup((p, q) => { const a = p * 2 * PI, ro = R(a) * q, desce = esc * 0.75 * Math.max(0, Math.sin(a)) ** 6 * (0.6 + 0.6 * Math.cos(a * 9 + sem)) * q * q, x = em[0] + ro * Math.cos(a), v = em[1] + ro * 0.95 * Math.sin(a) + desce, s = C.S(cl(x, -1.05, 1.05), cl(v, 0.02, 1.98)), n = C.N(cl(x, -1, 1), cl(v, 0.05, 1.95)), alto = e * Math.sqrt(Math.max(0, 1 - q ** 4)) - 0.004 * sm(0.9, 1, q); return add3(s, n, alto + 0.0035); }, 90, 16); return u > 0.01 ? <mesh geometry={g} material={LM[c]()} receiveShadow castShadow /> : null; };
export type VoP = { t: number; cam: V3; at: V3; ry: number; ks: Key[]; /** fase das agulhas em radianos: constante = parou */ fase: number; leite?: number; suco?: number; esc?: number; q?: number; vida?: number; children?: (C: Colo) => React.ReactNode };
/** o jeito de tricotar: as duas mãos na frente da barriga, uma sobe quando a outra desce */
export const poseTrico = (ks: Key[], u: number, fase: number) => { const p = seq(u, [[ks[0][0], [SENTA, { cp: 0.1, h0: "punho", h1: "punho", m0: [-0.2, -0.2, 0.72], m1: [-0.2, -0.2, 0.72] }, ...(Array.isArray(ks[0][1]) ? ks[0][1] : [ks[0][1]])]], ...ks.slice(1)]), c = Math.cos(fase), s = Math.sin(fase); p.m0 = add3(p.m0, [0.03 * c, 0.035 * s, 0]); p.m1 = add3(p.m1, [0.03 * c, -0.035 * s, 0]); return p; };
export const VoTricota: React.FC<VoP> = ({ t, cam, at, ry, ks, fase, leite = 0, suco = 0, esc = 0, q = 900, vida = 0.35, children }) => { const w: World = { pos: at, ry, pl0: [-0.9, -0.5, 0.25], pl1: [0.9, -0.5, 0.25] }, F2 = (u: number) => ({ p: poseTrico(ks, u, fase), w }), C = coloDe(F2(t).p, w), [A, B] = C.maos, la = nrm3(sub3(B, A)), c = Math.cos(fase), s = Math.sin(fase);
  return <><AvoE at={F2} t={t} cam={cam} q={q} seed={3} vida={vida} /><PanoTrico C={C} /><Agulha p={A} d={[la[0] + 0.25 * C.fr[0], 0.42 + 0.22 * s, la[2] + 0.25 * C.fr[2]]} /><Agulha p={B} d={[-la[0] + 0.3 * C.fr[0], 0.42 - 0.22 * s, -la[2] + 0.3 * C.fr[2]]} c="#ff8f3c" />
    {leite > 0 ? <Mancha C={C} u={leite} c="leite" /> : null}{suco > 0 ? <Mancha C={C} u={suco} c="suco" sem={2} r={0.7} esc={esc} /> : null}{children?.(C)}{void c}</>; };
void kf;
