// TP6 · o monstro debaixo da cama. Feito do que mora lá embaixo: poeira. Altura 1 na escala própria (sem as orelhas); `k` = metros.
// Régua de tamanho do filme inteiro: a meia cor-de-rosa da Lia tem sempre 8 cm no mundo, presa na ponta da orelha direita dele (à esquerda da tela).
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G } from "../paint";
import { arte2 } from "../pecas/arte";
import { MeiaQ, MonstroQ, MaoQ, PedacoQ } from "../pecas/quarto/monstro";
import { troca } from "./arte/troca";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, Tubo, desenho, dobra, inkM, toonM, useTubo } from "../v4/malha";

const V = (...a: V3) => new THREE.Vector3(...a);
export const COR = { pelo: "#6d5bd0", fundo: "#4b3aa6", ponta: "#a394f5", barriga: "#c9bdff", olho: "#ffe45e", meia: "#ff7fae", unha: "#fff3d6" };
/** meia largura do corpo na altura y (0 = chão, 1 = cocuruto): gota larga embaixo */
const PERF: [number, number][] = [[0.05, 0.27], [0.14, 0.37], [0.3, 0.405], [0.48, 0.385], [0.66, 0.35], [0.8, 0.295], [0.9, 0.215], [0.97, 0.11], [1, 0.001]];
export const raio = (y: number) => {
  if (y <= PERF[0][0]) return PERF[0][1];
  for (let i = 1; i < PERF.length; i++) if (y <= PERF[i][0]) { const [a, r] = PERF[i - 1], [b, s] = PERF[i], u = (y - a) / (b - a); return i === PERF.length - 1 ? r * Math.sqrt(1 - u * u) : mix(r, s, u); }
  return 0.001;
};
const PZ = 0.86;
/** ponto da superfície na frente: x, y → z */
export const naFrente = (x: number, y: number, sai = 0): V3 => { const r = raio(y); return [x, y, PZ * Math.sqrt(Math.max(0, r * r - x * x)) + sai]; };

// ---------------- pelo: uma malha só, mechas viradas para baixo, com a cor na ponta ----------------
const mechaG = () => {
  const N = 7, M = 6, P: number[] = [], I: number[] = [];
  for (let i = 0; i <= N; i++) { const v = i / N, w = 0.5 * Math.sin(PI * Math.min(1, 0.18 + v * 0.42) ** 0.9) * (1 - v ** 2.6) + 0.004, y = -v, z = 0.2 * Math.sin(v * PI * 0.75); for (let j = 0; j < M; j++) { const a = (j / M) * 2 * PI; P.push(Math.cos(a) * w, y, Math.sin(a) * w * 0.42 + z); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + ((j + 1) % M), c = a + M, d = b + M; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
};
const pinta = (g: THREE.BufferGeometry, f: (v: number) => THREE.Color) => {
  const p = g.attributes.position, c = new Float32Array(p.count * 3); g.computeBoundingBox(); const a = g.boundingBox!.min.y, b = g.boundingBox!.max.y;
  for (let i = 0; i < p.count; i++) { const q = f((b - p.getY(i)) / (b - a)); c.set([q.r, q.g, q.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g;
};
const lerpC = (a: string, b: string, u: number) => new THREE.Color(a).lerp(new THREE.Color(b), cl(u));
let PELO: THREE.BufferGeometry | null = null;
const peloG = () => {
  if (PELO) return PELO;
  const L: THREE.BufferGeometry[] = [], base = mechaG();
  // miolo liso por baixo (ninguém vê, mas fecha os vãos)
  const pts = Array.from({ length: 26 }, (_, i) => { const y = 0.05 + (0.95 * i) / 25; return new THREE.Vector2(raio(y) * 0.965, y); }), mi = new THREE.LatheGeometry([new THREE.Vector2(0.001, 0.045), ...pts], 48);
  mi.scale(1, 1, PZ); mi.deleteAttribute("uv"); L.push(pinta(mi, () => new THREE.Color(COR.pelo)));
  const ROW = 13;
  for (let r = 0; r < ROW; r++) {
    const y = 0.985 - (r / (ROW - 1)) * 0.86, R = raio(y), n = Math.max(5, Math.round((2 * PI * R) / 0.098));
    for (let i = 0; i < n; i++) {
      const s = r * 97 + i * 13, a = ((i + (r % 2) * 0.5) / n) * 2 * PI + 0.12 * (rnd(s) - 0.5), x = Math.sin(a), z = Math.cos(a);
      if (z > 0.35 && Math.abs(R * x) < 0.24 && y > 0.545 && y < 0.93) continue; // o rosto fica limpo
      const bar = z > 0.55 && Math.abs(R * x) < 0.2 && y < 0.42, g = base.clone(), w = 0.118 * (0.86 + 0.3 * rnd(s + 1)), h = (0.155 + 0.05 * rnd(s + 2)) * (y > 0.9 ? 0.8 : 1);
      g.scale(w, h, w); g.rotateX(-(0.34 + 0.24 * rnd(s + 3))); g.rotateZ(0.3 * (rnd(s + 4) - 0.5)); g.rotateY(a); g.translate(x * R * 0.985, y, z * R * PZ * 0.985);
      const A = bar ? "#a99af0" : COR.fundo, B = bar ? COR.barriga : COR.pelo, C = bar ? "#efe9ff" : COR.ponta;
      L.push(pinta(g, (v) => (v < 0.55 ? lerpC(A, B, v / 0.45) : lerpC(B, C, (v - 0.55) / 0.6))));
    }
  }
  PELO = mergeGeometries(L.map((g) => (g.index ? g.toNonIndexed() : g)))!; return PELO;
};
let MP: THREE.MeshToonMaterial | null = null;
const peloM = () => { if (!MP) { MP = (toonM("#ffffff", "body") as THREE.MeshToonMaterial).clone(); MP.vertexColors = true; } return MP; };

// ---------------- a meia de bebê ----------------
const meiaT = () => desenho("meia-tp6", 1, 1, 256, (g: G) => { g.fillStyle = COR.meia; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#ffffff"; for (const y of [-0.42, -0.2, 0.02]) g.fillRect(-0.5, y, 1, 0.09); g.strokeStyle = "rgba(150,30,90,0.3)"; g.lineWidth = 0.012; for (let i = 0; i < 24; i++) { g.beginPath(); g.moveTo(-0.5 + i / 24, -0.5); g.lineTo(-0.5 + i / 24, 0.5); g.stroke(); } });
const MEIA = (() => {
  const t = new Tubo(9, 18), P = [[0, 0, 0], [0, 0.22, 0], [0, 0.44, 0.0], [0, 0.6, 0.02], [0, 0.72, 0.1], [0, 0.76, 0.24], [0, 0.74, 0.4], [0, 0.72, 0.52], [0, 0.71, 0.6]].map((p) => V(...(p as V3)));
  t.c0 = 0; return t.set(P, (u) => [0.17 + 0.02 * Math.sin(u * PI), 0.16 + 0.02 * Math.sin(u * PI)], V(0, 0, 1));
})();
/** a meia da Lia: 1 de altura, boca em y = 0, pé para +z. `s` em metros: 0,08 */
const MeiaV: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 0.08 }) => (<group position={p} rotation={r} scale={s}><Traco.Provider value={0.0024}>
  <TM geo={MEIA} c={COR.meia} mat={toonM("#ffffff", "body", meiaT())} /><TM geo={GEO.tor} c="#ffffff" p={[0, 0.03, 0]} r={[PI / 2, 0, 0]} s={[0.36, 0.34, 0.9]} /><TM geo={GEO.sphM} c="#ffffff" p={[0, 0.735, 0.6]} s={[0.3, 0.28, 0.22]} ol={0.8} /></Traco.Provider></group>);

// ---------------- rosto ----------------
export type Cara = { /** abertura das pálpebras 0..1,3 */ o0?: number; o1?: number; /** olhar */ gx?: number; gy?: number; /** pupila */ pu?: number; /** vesgo: 1 = as duas pupilas no nariz */ cv?: number; /** sobrancelha: altura e ângulo (+ = triste, − = bravo) */ b?: number; a?: number; /** boca: abre, largura, curva (+ sorri), dentes, língua */ mo?: number; mw?: number; mc?: number; te?: number; lingua?: number };
export const CARA: Record<string, Cara> = {
  mau: { o0: 0.72, o1: 0.72, b: -0.2, a: -0.9, mo: 0.62, mw: 0.95, mc: 0.5, te: 1 },
  ruge: { o0: 0.9, o1: 0.9, b: 0.1, a: -0.9, mo: 1, mw: 1, mc: 0.1, te: 1, lingua: 1 },
  espia: { o0: 1.12, o1: 1.12, b: 0.35, a: 0.1, mo: 0, mw: 0.5, mc: 0.4, pu: 0.9 },
  congela: { o0: 1.3, o1: 1.3, b: 0.9, a: 0.35, mo: 0.12, mw: 0.42, mc: -0.1, te: 0.6, pu: 0.6 },
  medo: { o0: 1.2, o1: 1.2, b: 0.8, a: 0.95, mo: 0.2, mw: 0.55, mc: -0.7, te: 0.4, pu: 0.75 },
  doce: { o0: 0.85, o1: 0.85, b: 0.3, a: 0.4, mo: 0, mw: 0.62, mc: 0.9, pu: 1.12 },
  dorme: { o0: 0, o1: 0, b: 0.1, a: 0.3, mo: 0.16, mw: 0.35, mc: 0.1 },
  triste: { o0: 0.7, o1: 0.7, b: 0.2, a: 1, mo: 0, mw: 0.45, mc: -0.8, pu: 1.1, gy: -0.3 },
};
const BY = 0.615, NB = 26, TINTA = new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }), PUPILA = new THREE.MeshBasicMaterial({ color: "#140f28" }), BRILHO = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
/** boca: contorno em pontos no plano do rosto, colado na curva do corpo */
const Boca: React.FC<{ c: Cara }> = ({ c }) => {
  const { mo = 0.3, mw = 0.7, mc = 0.4, te = 0.6, lingua = 0.6 } = c, W = 0.05 + 0.155 * mw, H = 0.008 + 0.125 * mo;
  const borda = (u: number, d: number): [number, number] => { const s = u * 2 - 1, cur = 0.07 * mc * (s * s - 0.35), ab = Math.sqrt(Math.max(0, 1 - Math.abs(s) ** 2.3)); return [W * s, BY + cur + (d > 0 ? 0.3 : -0.7) * H * ab]; };
  const forma = (sai: number, k = 0) => {
    const g = new THREE.BufferGeometry(), P: number[] = [], I: number[] = [];
    for (let i = 0; i <= NB; i++) { const u = i / NB, [x, a] = borda(u, 1), [, b] = borda(u, -1); for (let j = 0; j <= 4; j++) P.push(...naFrente(x * (1 + (k / W) * 0.9), mix(a + k, b - k, j / 4), sai)); }
    for (let i = 0; i < NB; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j, b = a + 1, c2 = a + 5, d = c2 + 1; I.push(a, b, c2, b, d, c2); }
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  const dentes: React.ReactNode[] = [];
  if (te > 0.05 && mo > 0.08) ([[-0.78, 1, 0.9], [-0.42, 1, 0.62], [0.42, 1, 0.62], [0.78, 1, 0.9], [-0.55, -1, 0.7], [0.5, -1, 0.7]] as [number, number, number][]).forEach(([s, d, q], i) => { const [x, y] = borda((s + 1) / 2, d), h = Math.min(0.055 * q, H * 0.72) * te; dentes.push(<TM key={i} geo={GEO.mecha} c={COR.unha} p={naFrente(x, y - d * h * 0.36, 0.026)} r={[0, 0, d > 0 ? PI : 0]} s={[0.036 * q + 0.008, h, 0.02]} ol={0.6} />); });
  return (<><mesh geometry={forma(0.014, 0.011)} material={TINTA} /><mesh geometry={forma(0.018)} material={toonM("#8e1f4c", "skin", undefined, { side: THREE.DoubleSide })} />
    {lingua > 0 && mo > 0.3 ? <mesh geometry={GEO.sphM} material={toonM("#ff6f91", "skin")} position={naFrente(0, BY - H * 0.52, 0.012)} scale={[W * 1.0, H * 0.5, 0.03]} /> : null}{dentes}</>);
};
const Olho: React.FC<{ s: -1 | 1; r: number; o: number; c: Cara }> = ({ s, r, o, c }) => {
  const { gy = 0, pu = 1, b = 0, a = 0 } = c, gx = (c.gx ?? 0) - s * (c.cv ?? 0), p = naFrente(s * 0.118, 0.775), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), V(s * 0.34, 0.12, 1).normalize()), ab = cl(o, 0, 1.15);
  return (<group position={[p[0], p[1], p[2] - r * 0.18]} quaternion={q}><TM geo={GEO.esf} c={COR.olho} mat={toonM(COR.olho, "skin", undefined, { em: "#ffb52e", ei: 0.35 })} s={[r * 2, r * 2.12, r * 1.7]} ol={1.1} />
    <mesh geometry={GEO.esf} material={PUPILA} position={[gx * r * 0.42, gy * r * 0.42, r * (0.62 - 0.1 * (gx * gx + gy * gy))]} scale={[r * 0.92 * pu, r * 1.06 * pu, r * 0.5]} />
    <mesh geometry={GEO.sphL} material={BRILHO} position={[gx * r * 0.42 - r * 0.17 * pu, gy * r * 0.42 + r * 0.22 * pu, r * 0.87]} scale={[r * 0.3 * pu, r * 0.34 * pu, r * 0.08]} />
    {/* pálpebra de cima: meia casca que gira */}{ab < 1.05 ? <group rotation={[mix(1.62, 0.2, cl(ab / 1.05)) - PI / 2, 0, -s * a * 0.22]}><TM geo={GEO.hemi} c={COR.pelo} s={[r * 2.16, r * 2.24, r * 1.98]} ol={0.8} mat={toonM(COR.pelo, "body", undefined, { side: THREE.DoubleSide })} /></group> : null}
    {/* sobrancelha: duas mechas grossas */}{[0, 1].map((i) => <TM key={i} geo={GEO.mecha} c={COR.fundo} p={[s * r * (i ? 0.55 : -0.35), r * (1.12 + 0.34 * b) - (i ? 0.55 : -0.35) * r * a * 0.55, r * 0.62]} r={[0, 0, -s * (PI / 2) - s * a * 0.5 + (i ? s * -0.1 : s * 0.1)]} s={[r * 0.5, r * 1.15, r * 0.4]} ol={0.8} />)}</group>);
};

// ---------------- braço, mão, orelha ----------------
export type MaoB = "aberta" | "punho" | "gancho" | "pinca";
const DEDOS: Record<MaoB, V3[]> = { punho: [[-0.34, 0.34, 0.22], [0, 0.4, 0.24], [0.34, 0.34, 0.22]], gancho: [[-0.4, 0.62, 0.36], [0, 0.72, 0.4], [0.4, 0.62, 0.36]], pinca: [[-0.36, 0.5, 0.42], [0.02, 0.62, 0.34], [0.4, 0.62, 0.05]], aberta: [[-0.5, 0.74, 0.06], [0, 0.9, 0], [0.5, 0.74, 0.06]] };
const MaoBichoV: React.FC<{ h: MaoB; lado: -1 | 1; s: number }> = ({ h, lado, s }) => (<group scale={s}><TM geo={GEO.sph} c={COR.pelo} p={[0, 0.12, 0]} s={[1.0, 0.92, 0.72]} />{DEDOS[h].map(([x, y, z], i) => { const d = V(x * 0.62, y, z), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), o = V(x * 0.55, 0.22, z * 0.2), m = d.clone().multiplyScalar(0.5).add(o), e = d.clone().add(o); return <React.Fragment key={i}><TM geo={GEO.capo} c={COR.pelo} p={[m.x, m.y, m.z]} q={q} s={[0.36, L * 0.62, 0.36]} /><TM geo={GEO.mecha} c={COR.unha} p={[e.x, e.y + 0.02, e.z + 0.06]} q={q} s={[0.2, 0.26, 0.18]} ol={0.7} /></React.Fragment>; })}
  <TM geo={GEO.capo} c={COR.pelo} p={[-lado * 0.52, 0.2, 0.14]} r={[0.2, 0, lado * 0.95]} s={[0.32, 0.36, 0.32]} /></group>);
/** mão fora do corpo: o fio tem o tamanho que teria no monstro dono dela */
const MaoSolta: React.FC<{ h: MaoB; lado: -1 | 1; s: number }> = (p) => <Traco.Provider value={(0.017 * p.s) / 0.115}><MaoQ {...p} /></Traco.Provider>;
export const MaoBicho = troca(MaoBichoV, MaoSolta);
const Tufos: React.FC<{ p: V3; q: THREE.Quaternion; r: number }> = ({ p, q, r }) => <group position={p} quaternion={q}>{Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 2 * PI; return <TM key={i} geo={GEO.mecha} c={i % 2 ? COR.pelo : COR.ponta} p={[Math.cos(a) * r * 0.86, -r * 0.35, Math.sin(a) * r * 0.86]} r={[PI + 0.5 * Math.sin(a), 0, -0.5 * Math.cos(a)]} s={[r * 0.95, r * 1.7, r * 0.6]} ol={0.8} />; })}</group>;
const Braco: React.FC<{ lado: -1 | 1; m: V3; h: MaoB; vira?: V3; cot?: V3; rm: number }> = ({ lado, m, h, vira, cot = [0, 0, 0], rm }) => {
  const t = React.useMemo(() => new Tubo(16, 14), []), A = V(lado * 0.31, 0.52, 0.02), C = V(...m), d = C.distanceTo(A), Lb = 0.66, f = Math.sqrt(Math.max(0.0009, (Lb / 2) ** 2 - (d / 2) ** 2)), pol = V(lado * 0.9 + cot[0], -0.5 + cot[1], -0.25 + cot[2]).normalize(), eixo = C.clone().sub(A).normalize(), pp = pol.sub(eixo.clone().multiplyScalar(pol.dot(eixo))).normalize(), B = A.clone().lerp(C, 0.5).addScaledVector(pp, f);
  const g = t.set(dobra(A, B, C, 16), (u) => { const r = mix(0.098, 0.074, u) + 0.014 * sm(0.75, 1, u); return [r, r]; }, V(0, 0, 1)), ante = C.clone().sub(B).normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), vira ? V(...vira).normalize() : ante), q2 = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), ante);
  return (<><TM geo={g} c={COR.pelo} /><Tufos p={[C.x, C.y, C.z]} q={q2} r={0.088} /><group position={m} quaternion={q}><MaoBichoV h={h} lado={lado} s={rm} /></group></>);
};
/** `sobe` 0 = caída, 1 = em pé; `bal` = atraso */
const Orelha: React.FC<{ lado: -1 | 1; sobe: number; bal: number; meia?: number }> = ({ lado, sobe, bal, meia }) => {
  const t = React.useMemo(() => new Tubo(14, 14), []), pts: THREE.Vector3[] = [], n = 14, L = 0.42 / (n - 1); let p = V(lado * 0.17, 0.9, -0.02), a = mix(1.25, 0.32, sobe);
  for (let i = 0; i < n; i++) { pts.push(p.clone()); a += mix(0.13, 0.05, sobe) + bal * 0.03; p = p.clone().add(V(lado * Math.sin(a) * L, Math.cos(a) * L, 0.02 * L)); }
  const g = t.set(pts, (u) => { const r = 0.034 + 0.05 * Math.sin(PI * cl(0.12 + u * 0.82)) ** 0.8; return [r * 1.25, r * 0.72]; }, V(0, 0, 1)), e = pts[n - 1], d = e.clone().sub(pts[n - 3]).normalize(), up = V(0, 1, 0);
  return (<><TM geo={g} c={COR.pelo} /><mesh position={[pts[7].x, pts[7].y, pts[7].z + 0.05]} quaternion={new THREE.Quaternion().setFromUnitVectors(up, pts[9].clone().sub(pts[5]).normalize())} geometry={GEO.sphM} material={toonM("#e79ad6", "skin")} scale={[0.085, 0.24, 0.035]} />
    {meia ? <group position={[e.x - d.x * meia * 0.42, e.y - d.y * meia * 0.42, e.z]} quaternion={new THREE.Quaternion().setFromUnitVectors(up, d)}><group rotation={[0, lado * 0.6, 0]}><Meia s={meia} /></group></group> : null}</>);
};

export type BichoP = { p?: V3; ry?: number; /** altura em metros */ k: number; cara?: Cara; /** mãos no sistema dele, em alturas do corpo: [x, y, z] */ m0?: V3; m1?: V3; h0?: MaoB; h1?: MaoB; /** para onde os dedos apontam */ v0?: V3; v1?: V3; cot0?: V3; cot1?: V3; orelha?: [number, number]; bal?: number; t?: number; incl?: V3; estica?: number; /** meia em alturas do corpo; padrão = 8 cm no mundo; null = sem meia */ meia?: number | null; semPe?: boolean; pe0?: V3; pe1?: V3; ol?: number; rm?: number; /** pelo mais fino, na arte nova, quando a câmera anda em cima dele */ fino?: number };
const BichoV: React.FC<BichoP> = ({ p = [0, 0, 0], ry = 0, k, cara = CARA.mau, m0 = [-0.5, 0.3, 0.16], m1 = [0.5, 0.3, 0.16], h0 = "aberta", h1 = "aberta", v0, v1, cot0, cot1, orelha = [0.7, 0.55], bal = 0, t = 0, incl = [0, 0, 0], estica = 0, meia, semPe, pe0 = [-0.17, 0.05, 0.12], pe1 = [0.17, 0.05, 0.12], ol = 1, rm = 0.115 }) => {
  const sy = 1 + estica + 0.012 * Math.sin(t * 1.9), sx = 1 / Math.sqrt(sy), g = peloG(), M = meia === null ? undefined : (meia ?? 0.08 / k);
  return (<group position={p} rotation={[0, ry, 0]} scale={k}><Traco.Provider value={0.0095 * ol * Math.min(1, k / 0.8)}><group rotation={incl} scale={[sx, sy, sx]}><mesh geometry={g} material={peloM()} castShadow receiveShadow /><mesh geometry={g} material={inkM(0.006 * k * ol)} />
    <Orelha lado={-1} sobe={orelha[0]} bal={bal} meia={M} /><Orelha lado={1} sobe={orelha[1]} bal={bal} /><Olho s={-1} r={0.104} o={cara.o0 ?? 0.9} c={cara} /><Olho s={1} r={0.088} o={cara.o1 ?? 0.9} c={cara} /><Boca c={cara} />
    <Braco lado={-1} m={m0} h={h0} vira={v0} cot={cot0} rm={rm} /><Braco lado={1} m={m1} h={h1} vira={v1} cot={cot1} rm={rm} /></group>
    {semPe ? null : [pe0, pe1].map((q, i) => <group key={i} position={q}><TM geo={GEO.sph} c={COR.pelo} s={[0.25, 0.15, 0.34]} />{[-0.075, 0, 0.075].map((x) => <TM key={x} geo={GEO.sphM} c={COR.ponta} p={[x, -0.012, 0.15 - Math.abs(x) * 0.3]} s={[0.085, 0.09, 0.09]} ol={0.8} />)}</group>)}</Traco.Provider></group>);
};

// com `arte: 2`, as peças de `src/pecas/quarto/monstro.tsx`: mesma escultura, mesmas caras, pelo de verdade
export const Meia: React.FC<React.ComponentProps<typeof MeiaV>> = (p) => (arte2() ? <MeiaQ {...p} /> : <MeiaV {...p} />);
export const Bicho: React.FC<BichoP> = (p) => (arte2() ? <MonstroQ {...p} /> : <BichoV {...p} />);
/** pedaço solto dele (braço, orelha, pálpebra): `k` = altura que ele teria, `tubo` = [raio, comprimento] se dobra. No desenho antigo é a forma lisa de sempre */
export const Pele: React.FC<{ geo: THREE.BufferGeometry; k: number; tubo?: [number, number]; c?: string; p?: V3; r?: V3; s?: V3 | number; q?: THREE.Quaternion; mat?: THREE.Material; ol?: number }> = ({ geo, k, tubo, c = COR.pelo, p, r, s, q, mat, ol }) => (arte2() ? <PedacoQ geo={geo} k={k} tubo={tubo} p={p} r={r} s={s} q={q} {...(c === COR.ponta ? { c: "#9184dc" } : {})} /> : <TM geo={geo} c={c} p={p} r={r} s={s} q={q} mat={mat} ol={ol} />);
/** braço ou perna reta dele, de `a` a `b`: na arte nova é tubo de pelo; na antiga, o mesmo `Seg` liso */
export const SegPele: React.FC<{ a: V3; b: V3; r: number; r2?: number; k?: number; mk?: "body" | "soft"; bola?: boolean }> = ({ a, b, r, r2 = r, k = r / 0.088, mk = "body", bola }) => { const t = useTubo(12, 18); if (!arte2()) return <><Seg a={a} b={b} r={r} r2={r2} c={COR.pelo} mk={mk} />{bola ? <TM geo={GEO.sph} c={COR.pelo} p={b} s={r2 * 2.15} /> : null}</>; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B); return <><Pele geo={t.set(Array.from({ length: 12 }, (_, i) => A.clone().lerp(B, i / 11)), (u) => { const q = r + (r2 - r) * u; return [q, q]; }, new THREE.Vector3(0.01, 1, 0.02))} k={k} tubo={[(r + r2) / 2, L]} />{bola ? <Pele geo={GEO.sph} k={k} p={b} s={r2 * 2.08} /> : null}</>; };
