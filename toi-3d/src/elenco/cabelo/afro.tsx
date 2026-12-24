// CRESPO (`hair: "afro"`): Davi, Cora, seu Varal, a dona do pedalinho e quem passa na rua. Molinha de verdade: cada cacho é um tubo torneado em volta de um eixo, escuro por dentro e na raiz, claro por fora.
// As molas de uma cabeça viram UMA malha (feita uma vez, guardada pelo nome), então 200 custam como duas. As ferramentas daqui (`torno`, `junta`, `casco`, `molasM`, `Massa`) servem também a `cachos.tsx`.
import React from "react";
import * as THREE from "three";
import type { CabP } from "../../v4/estilos";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { GEO, INK, TM, Traco, toonM } from "../../v4/malha";
import { cabelo2 } from "../../pecas/cabelo";
import { C_ORELHA, DOBRA_ORELHA, gau, tecido } from "../panos";

/** de quem é a cabeça (cópia de `./index`) */
export const quemE = (id: string) => id.replace(/^m-/, "").split(/[~-](?=v?\d|antes|nu)/)[0];
/** número do nome: quem não está na tabela tira daqui o seu jeito */
export const semente = (q: string) => [...q].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 9973, 7);
const V = THREE.Vector3;
export const dir = (az: number, el: number) => new V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
/** linha por pontos [azimute, altura]; `az` vai de −π a π, espelhada quando só há pontos positivos */
export const porPontos = (K: [number, number][]) => { const esp = K[0][0] >= 0; return (az: number) => { const x = esp ? Math.abs(az) : az; if (x <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (x <= K[i][0]) return mix(K[i - 1][1], K[i][1], sm(K[i - 1][0], K[i][0], x)); return K[K.length - 1][1]; }; };

// ---------------- malha ----------------
export type Molde = { pos: number[]; nor: number[]; uv: number[]; idx: number[] };
export type No = { p: THREE.Vector3; r: number; /** para que lado fica o lado de fora do cacho */ fora: THREE.Vector3 };
/** tubo torneado pelos nós: u 0,5 = lado de fora, 0 e 1 = de dentro; v = raiz → ponta. `ach` achata o fio (fita) */
export const torno = (F: No[], m = 7, ach = 1): Molde => { const o: Molde = { pos: [], nor: [], uv: [], idx: [] }, n = F.length, T = new V(), N = new V(), B = new V();
  const anel = (c: THREE.Vector3, r: number, v: number, cap: number) => { for (let j = 0; j <= m; j++) { const a = (j / m - 0.5) * 2 * PI, ca = Math.cos(a), sa = Math.sin(a), q = new V().addScaledVector(N, ca * r).addScaledVector(B, sa * r * ach), nn = new V().addScaledVector(N, ca * ach).addScaledVector(B, sa).addScaledVector(T, cap).normalize(); o.pos.push(c.x + q.x, c.y + q.y, c.z + q.z); o.nor.push(nn.x, nn.y, nn.z); o.uv.push(j / m, v); } };
  let k = 0; const liga = () => { if (k++) { const b = o.pos.length / 3 - (m + 1), a = b - (m + 1); for (let j = 0; j < m; j++) o.idx.push(a + j, a + j + 1, b + j, b + j, a + j + 1, b + j + 1); } };
  for (let i = 0; i < n; i++) { T.copy(F[Math.min(n - 1, i + 1)].p).sub(F[Math.max(0, i - 1)].p).normalize(); N.copy(F[i].fora).addScaledVector(T, -F[i].fora.dot(T)).normalize(); B.crossVectors(T, N); const { p, r } = F[i], v = i / (n - 1);
    if (!i) { anel(p.clone().addScaledVector(T, -r * 0.6), r * 0.05, 0, -9); liga(); } anel(p, r, v, 0); liga(); if (i === n - 1) { anel(p.clone().addScaledVector(T, r * 0.55), r * 0.72, 1, 0.8); liga(); anel(p.clone().addScaledVector(T, r * 0.9), r * 0.03, 1, 9); liga(); } }
  return o; };
/** mola: `voltas` em torno de +y, raio R0 (raiz) → R1 (ponta), fio r0, `passo` por volta */
export const mola = (voltas: number, R0: number, R1: number, r0: number, passo: number, sent = 1, seg = 10, m = 7): Molde => { const n = Math.round(voltas * seg) + 1; return torno(Array.from({ length: n }, (_, i) => { const u = i / (n - 1), a = sent * u * voltas * 2 * PI, R = mix(R0, R1, u), f = u < 0.14 ? 0.7 + 2.1 * u : u > 0.68 ? 0.36 + 0.64 * Math.cos(((u - 0.68) / 0.32) * (PI / 2)) ** 0.8 : 1; return { p: new V(Math.cos(a) * R, u * voltas * passo, Math.sin(a) * R), r: r0 * f, fora: new V(Math.cos(a), 0.3, Math.sin(a)) }; }), m); };
export type Peca = { m: Molde; M: THREE.Matrix4; /** coluna da pintura: 0 fundo · 1 e 2 meio · 3 claro */ tom: number };
/** muitas peças numa malha só */
export const junta = (L: Peca[]): THREE.BufferGeometry => { const nv = L.reduce((s, x) => s + x.m.pos.length / 3, 0), ni = L.reduce((s, x) => s + x.m.idx.length, 0), P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = new Uint32Array(ni), v = new V(), nm = new THREE.Matrix3(); let a = 0, b = 0;
  for (const { m, M, tom } of L) { nm.getNormalMatrix(M); const q = m.pos.length / 3; for (let i = 0; i < q; i++) { v.set(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]).applyMatrix4(M).toArray(P, (a + i) * 3); v.set(m.nor[i * 3], m.nor[i * 3 + 1], m.nor[i * 3 + 2]).applyMatrix3(nm).normalize().toArray(N, (a + i) * 3); U[(a + i) * 2] = (tom + 0.04 + 0.92 * m.uv[i * 2]) / 4; U[(a + i) * 2 + 1] = m.uv[i * 2 + 1]; } for (let i = 0; i < m.idx.length; i++) I[b + i] = m.idx[i] + a; a += q; b += m.idx.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); return g; };
/** põe uma peça em `p` com o eixo +y virado para `y`, girada `rot` em torno dele */
export const poe = (p: THREE.Vector3, y: THREE.Vector3, rot: number, s: V3 | number) => new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), y.clone().normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), rot)), typeof s === "number" ? new V(s, s, s) : new V(...s));
/** o volume por baixo das molas: da linha do cabelo (`linha`) até o alto, à distância `R` do centro; a beirada entra na pele */
export const casco = (linha: (az: number) => number, R: (az: number, el: number) => number, nu = 96, nv = 26): THREE.BufferGeometry => { const P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const az = ((i % nu) / nu) * 2 * PI - PI, e0 = linha(az), w = j < 1 ? 0 : (j - 1) / (nv - 1), el = mix(e0, PI / 2, w ** 1.25), r = j < 1 ? 0.47 : R(az, el), p = dir(az, el).multiplyScalar(r); P.push(p.x, p.y, p.z); U.push(i / nu, w); if (i < nu && j < nv) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal as THREE.BufferAttribute; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, q = new V().fromBufferAttribute(N, a).add(new V().fromBufferAttribute(N, b)).normalize(); N.setXYZ(a, q.x, q.y, q.z); N.setXYZ(b, q.x, q.y, q.z); } return g; };

// ---------------- pintura ----------------
const tom = (c: string, k: number, b = 0, com = "#ffffff") => `#${new THREE.Color(c).multiplyScalar(k).lerp(new THREE.Color(com), b).getHexString()}`;
const claro = (c: string) => { const q = new THREE.Color(c); return 0.3 * q.r + 0.55 * q.g + 0.15 * q.b; };
/** a pintura do cacho: quatro tons lado a lado; em cada um, dentro escuro, fora claro, raiz funda e ponta acesa, fio correndo no sentido do cacho */
export const molasM = (cor: string, luz?: string) => { const esc = claro(cor) < 0.05, L = luz ?? (esc ? tom(cor, 1.2, 0.46, "#9a90ea") : tom(cor, 1.25, 0.3, "#ffe2a0")); return cabelo2(tecido(`molas-${cor}-${L}`, 2, 1, 512, (g) => { g.lineCap = "round"; for (let c = 0; c < 4; c++) { const x0 = -1 + c * 0.5, k = (esc ? [0.6, 1, 1.45, 2.1] : [0.5, 0.86, 1.05, 1.28])[c], gr = g.createLinearGradient(0, 0.5, 0, -0.5); gr.addColorStop(0, tom(cor, 0.28 * k)); gr.addColorStop(0.3, tom(cor, 0.78 * k)); gr.addColorStop(0.75, tom(cor, k)); gr.addColorStop(1, tom(cor, 1.1 * k, 0.12, L)); g.fillStyle = gr; g.fillRect(x0, -0.5, 0.5, 1);
    for (let i = 0; i < 15; i++) { const x = x0 + 0.02 + 0.46 * ((i + 0.6 * rnd(i + c * 31)) / 15), y = 0.5 - 0.5 * rnd(i * 3 + c), q = 0.35 + 0.6 * rnd(i * 7 + c); g.strokeStyle = i % 3 ? tom(cor, 0.3) : L; g.globalAlpha = i % 3 ? 0.4 : 0.3; g.lineWidth = 0.007 + 0.009 * rnd(i * 5 + c); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.012, y - q); g.stroke(); }
    g.globalAlpha = 1; const s = g.createLinearGradient(x0, 0, x0 + 0.5, 0); const e = tom(cor, 0.16); s.addColorStop(0, e + "e0"); s.addColorStop(0.24, e + "40"); s.addColorStop(0.4, e + "00"); s.addColorStop(0.6, e + "00"); s.addColorStop(0.76, e + "40"); s.addColorStop(1, e + "e0"); g.fillStyle = s; g.fillRect(x0, -0.5, 0.5, 1);
    g.strokeStyle = L; for (const [dx, y0, y1, w, a] of [[0.25, 0.12, -0.36, 0.034, 0.72], [0.3, -0.02, -0.28, 0.014, 0.6], [0.205, 0.02, -0.12, 0.012, 0.5]]) { g.globalAlpha = a * [0.25, 0.7, 0.9, 1][c]; g.lineWidth = w; g.beginPath(); g.moveTo(x0 + dx, y0); g.lineTo(x0 + dx, y1); g.stroke(); } g.globalAlpha = 1; } },
  (g) => { g.fillStyle = "#808080"; g.fillRect(-1, -0.5, 2, 1); for (let i = 0; i < 84; i++) { const x = -1 + (i / 84) * 2, b = Math.round(50 + 180 * rnd(i)); g.strokeStyle = `rgb(${b},${b},${b})`; g.lineWidth = 0.018; g.beginPath(); g.moveTo(x, 0.5); g.lineTo(x + 0.012, -0.5); g.stroke(); } }, 0.45), cor); };
/** o fundo entre as molas: escuro, com anelzinho riscado */
export const fundoM = (cor: string) => tecido(`molas-fundo-${cor}`, 2, 1, 512, (g) => { g.fillStyle = tom(cor, 0.46); g.fillRect(-1, -0.5, 2, 1); g.lineCap = "round"; for (let i = 0; i < 620; i++) { const x = -1 + 2 * rnd(i * 3), y = -0.5 + rnd(i * 7), a = 6.28 * rnd(i * 5), r = 0.012 + 0.012 * rnd(i * 11); g.strokeStyle = i % 4 ? tom(cor, 0.16) : tom(cor, 0.85); g.globalAlpha = 0.75; g.lineWidth = 0.006; g.beginPath(); g.arc(x, y, r, a, a + 4.2); g.stroke(); } g.globalAlpha = 1; }, (g) => { g.fillStyle = "#808080"; g.fillRect(-1, -0.5, 2, 1); }, 0.1);

// ---------------- contorno de duas grossuras: fino entre um cacho e outro, cheio só na silhueta ----------------
const tf = new Map<string, THREE.MeshBasicMaterial>();
const silhuetaM = (w: number) => { const ww = Math.max(1e-6, Number(w.toPrecision(2))), k = String(ww); let m = tf.get(k); if (!m) { m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { olw: { value: ww } }); s.vertexShader = "uniform float olw;\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
  vec2 oD = (projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0)).xy; float oL = length(oD), oF = max(2.3 / 540.0 * gl_Position.w, olw * projectionMatrix[1][1]);
  if (oL > 1e-5) { oD /= oL; gl_Position.xy += vec2(oD.x * projectionMatrix[0][0] / projectionMatrix[1][1], oD.y) * oF; }
  { vec4 oQ = projectionMatrix * vec4(mvPosition.xyz - vec3(0.0, 0.0, olw * 11.0), 1.0); gl_Position.z = oQ.z / oQ.w * gl_Position.w; }`); }; m.customProgramCacheKey = () => "cabelo-silhueta"; tf.set(k, m); } return m; };
/** a malha de molas com os dois traços */
export const Massa: React.FC<{ g: THREE.BufferGeometry; c: string; mat: THREE.Material; ol?: number; pz?: number }> = ({ g, c, mat, ol = 0.42, pz = 0.6 }) => { const w = React.useContext(Traco); return <><TM geo={g} c={c} mat={mat} ol={ol} pz={pz} /><mesh geometry={g} material={silhuetaM(w)} /></>; };
/** o cabelo balança sem descolar: a raiz (altura `y0`) fica, o que está longe dela vai */
export const Balanco: React.FC<{ x: number; z: number; y?: number; y0?: number; children: React.ReactNode }> = ({ x, z, y = 0, y0 = 0.2, children }) => { const m = new THREE.Matrix4().set(1, x, 0, -x * y0, 0, 1 + y, 0, -y * y0, 0, z, 1, -z * y0, 0, 0, 0, 1); return <group matrixAutoUpdate={false} matrix={m}>{children}</group>; };
/** a mesma orelha de `turma-corpo`, para o corte que a deixa à vista */
const Orelhas: React.FC<{ c: string }> = ({ c }) => <>{[-1, 1].map((s) => <group key={s} position={[s * 0.52, -0.07, -0.02]} rotation={[0.08, s * 0.4, s * 0.12]}><TM geo={GEO.sphM} c={c} mk="skin" s={[0.08, 0.21, 0.155]} ol={0.85} /><mesh geometry={DOBRA_ORELHA} material={toonM("#b3a2d6")} position={[s * 0.038, 0.008, 0.004]} rotation={C_ORELHA} scale={[0.078, 0.112, 0.125]} /></group>)}</>;

// ---------------- crespo redondo ----------------
type Crespo = { /** linha do cabelo [az, el] */ linha: [number, number][]; /** centro e raios do volume */ c: V3; r: V3; /** 2 = ovo; mais que isso, mais cheio nos cantos */ cheio?: number; /** tamanho da mola e quanto cresce para fora */ k: number; alt: number; /** quantas na esfera inteira */ n: number; /** lado amassado: [direção, distância do corte] */ amassa?: [V3, number]; /** pontas que escapam: [az, el, comprimento, tombo] */ soltas?: [number, number, number, number][]; orelha?: boolean };
const CRESPO: Record<string, Crespo> = {
  davi: { linha: [[-PI, -0.6], [-2.5, -0.56], [-2.0, -0.4], [-1.62, -0.3], [-1.36, -0.32], [-1.16, -0.02], [-0.98, 0.36], [-0.72, 0.66], [-0.36, 0.76], [0, 0.74], [0.36, 0.77], [0.72, 0.68], [0.98, 0.38], [1.16, 0], [1.36, -0.34], [1.62, -0.32], [2.0, -0.42], [2.5, -0.56], [PI, -0.6]], c: [0.015, 0.13, -0.09], r: [0.625, 0.565, 0.565], k: 1, alt: 0.95, n: 440, amassa: [[-0.86, 0.42, -0.28], 0.53], soltas: [[-0.5, 1.2, 1.1, 0.2], [2.2, 0.8, 1.15, 0.3]] },
};
const MOLAS = [mola(2.3, 0.04, 0.034, 0.0235, 0.046), mola(1.8, 0.044, 0.036, 0.025, 0.05, -1), mola(2.7, 0.036, 0.03, 0.0215, 0.043), mola(2.1, 0.042, 0.026, 0.024, 0.05, -1), mola(1.5, 0.036, 0.028, 0.0225, 0.046)];
const MIUDA = [mola(1.35, 0.028, 0.02, 0.0165, 0.03), mola(1.6, 0.026, 0.019, 0.0155, 0.03, -1)], MOLA_L = [mola(4.2, 0.036, 0.026, 0.02, 0.05), mola(3.6, 0.036, 0.022, 0.02, 0.055, -1)];
const cresce = (q: string, longe: boolean) => { const C = CRESPO[q] ?? CRESPO.davi, s0 = semente(q), linha0 = porPontos(C.linha), linha = (az: number) => linha0(az) + 0.012 * Math.sin(az * 19 + s0) + 0.008 * Math.sin(az * 31), cx = new V(...C.c), F = C.amassa ? new V(...C.amassa[0]).normalize() : null;
  const cheio = C.cheio ?? 2.35, volume = (n: THREE.Vector3) => { let a = 0.2, b = 1.2; for (let i = 0; i < 16; i++) { const t = (a + b) / 2; if (Math.abs((n.x * t - cx.x) / C.r[0]) ** cheio + Math.abs((n.y * t - cx.y) / C.r[1]) ** cheio + Math.abs((n.z * t - cx.z) / C.r[2]) ** cheio < 1) a = t; else b = t; } return a; };
  const achata = (n: THREE.Vector3, r: number) => { if (!F || !C.amassa) return 0; const h = n.dot(F); return h > 0.2 ? Math.max(0, r - C.amassa[1] / h) : 0; };
  const R = (az: number, el: number) => { const n = dir(az, el), s = cl((el - linha0(az)) / 0.42), e = Math.sqrt(1 - (1 - s) ** 2); let r = volume(n); r -= achata(n, r) * 0.95; r += 0.012 * Math.sin(az * 5 + s0) * Math.cos(el * 7) * s; return Math.max(0.505, mix(0.506, r, e)); };
  const g0 = casco(linha, R, longe ? 48 : 96, longe ? 14 : 26); if (longe) return [g0, junta(longeDe(C, linha0, R, s0))] as const;
  const L: Peca[] = [], N = C.n;
  for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, a = i * 2.39996 + 0.16 * (rnd(i * 3 + s0) - 0.5), el = Math.asin(cl(y + 0.016 * (rnd(i * 5 + s0) - 0.5), -1, 1)), az = ((a + PI) % (2 * PI)) - PI, d = el - linha0(az); if (d < 0.1) continue;
    const n = dir(az, el), r = R(az, el), am = cl(achata(n, volume(n)) / 0.06), nn = n.clone().multiplyScalar(r).sub(cx).normalize().lerp(n, 0.35).normalize(); // para fora do volume, um pouco tombada, cada uma para um lado; no lado amassado, deitada para trás
    const t = new V(rnd(i * 7 + s0) - 0.5, rnd(i * 11 + s0) - 0.62, rnd(i * 13 + s0) - 0.5).multiplyScalar(0.95), e = nn.clone().add(t).addScaledVector(new V(-0.2, -0.55, -0.85), am * 1.1).normalize(), k = C.k * (0.86 + 0.36 * rnd(i * 17 + s0)) * mix(0.74, 1, sm(0.08, 0.36, d));
    const luz = 0.5 * nn.y - 0.3 * nn.x + 0.32 * nn.z + 0.5 * (rnd(i * 19 + s0) - 0.5); L.push({ m: MOLAS[i % 5], M: poe(n.multiplyScalar(r - 0.03 * k), e, 6.28 * rnd(i * 23 + s0), [k, k * C.alt * (0.85 + 0.4 * rnd(i * 29 + s0)) * (1 - 0.3 * am), k]), tom: luz > 0.42 ? 3 : luz > 0.12 ? 2 : luz > -0.22 ? 1 : 0 }); }
  // a linha da testa: molinhas miúdas deitadas na pele, uma ao lado da outra
  const nb = 74; for (let i = 0; i < nb; i++) { const az = -PI + (2 * PI * (i + 0.4 * rnd(i + s0))) / nb, el = linha0(az) + 0.035 + 0.03 * rnd(i * 3 + s0), n = dir(az, el), k = C.k * (0.95 + 0.4 * rnd(i * 5 + s0)), e = n.clone().multiplyScalar(0.75).add(new V(0.5 * (rnd(i * 7 + s0) - 0.5), -0.3, 0.2 * (rnd(i * 9) - 0.5))); L.push({ m: MIUDA[i % 2], M: poe(n.multiplyScalar(R(az, el) - 0.012), e, 6.28 * rnd(i * 11 + s0), k), tom: 1 + (i % 3 === 0 ? 1 : 0) }); }
  (C.soltas ?? []).forEach(([az, el, c, tomba], i) => { const n = dir(az, el), e = n.clone().add(new V(tomba, 0.25, 0)); L.push({ m: MOLA_L[i % 2], M: poe(n.multiplyScalar(R(az, el) - 0.02), e, i * 2, [0.85, c, 0.85]), tom: 3 }); });
  return [g0, junta(L)] as const; };
const ESFERA: Molde = (() => { const g = new THREE.IcosahedronGeometry(0.1, 1), p = g.attributes.position; const o: Molde = { pos: [], nor: [], uv: [], idx: [] }; for (let i = 0; i < p.count; i++) { const v = new V().fromBufferAttribute(p, i); o.pos.push(v.x, v.y, v.z); v.normalize(); o.nor.push(v.x, v.y, v.z); o.uv.push(0.5 + 0.2 * v.x, 0.55 + 0.4 * v.y); o.idx.push(i); } return o; })();
/** de longe: o mesmo volume com gomos grandes */
const longeDe = (C: Crespo, linha: (a: number) => number, R: (a: number, e: number) => number, s0: number): Peca[] => { const L: Peca[] = [], N = 96; for (let i = 0; i < N; i++) { const el = Math.asin(1 - (2 * (i + 0.5)) / N), az = ((i * 2.39996 + PI) % (2 * PI)) - PI; if (el - linha(az) < 0.12) continue; const n = dir(az, el), k = 0.85 + 0.35 * rnd(i + s0); L.push({ m: ESFERA, M: poe(n.clone().multiplyScalar(R(az, el) + 0.005), n, i, k * (0.6 + 0.4 * C.k)), tom: n.y - 0.5 * n.x > 0.3 ? 2 : 1 }); } return L; };
const feitos = new Map<string, readonly [THREE.BufferGeometry, THREE.BufferGeometry]>();
export const guarda = <T,>(m: Map<string, T>, k: string, f: () => T): T => { let x = m.get(k); if (!x) m.set(k, (x = f())); return x; };

export const Afro: React.FC<CabP> | undefined = ({ d, sx, sz, tu, lod }) => { const q = quemE(d.id), C = CRESPO[q] ?? CRESPO.davi, longe = lod > 1, [g0, g1] = guarda(feitos, `${q}|${longe}`, () => cresce(q, longe)), c = d.hairC;
  return (<><Balanco x={sx * 0.3} z={sz * 0.24} y={0.07 * cl(tu, -0.3, 1.1)} y0={0.16}><TM geo={g0} c={c} mat={longe ? undefined : fundoM(c)} ol={0.7} /><Massa g={g1} c={c} mat={molasM(c)} /></Balanco>{C.orelha && !longe ? <Orelhas c={d.skin} /> : null}</>); };
