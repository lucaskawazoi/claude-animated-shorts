// O chão do mundo: a serra (com o pico em topete), o vale do rio, a cachoeira por baixo do viaduto, a planície da cidade e o mar ao sul. `alto(x, z)` = altura do chão, em metros.
import * as THREE from "three";
import { V3, cl, mix, sm } from "../v4/num";
import { AGUA, CANAL, LAGO, RIACHO, TL, TRILHO, dRiacho, dTrilho, livre } from "./mapa";
import { M, Obra, guarda, rnd } from "./obra";
import { arte2 } from "../pecas/arte";
import { chao2, pico2, pinho2G } from "../pecas/rua/serra";

const h2 = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return mix(mix(h2(i, j), h2(i + 1, j), u), mix(h2(i, j + 1), h2(i + 1, j + 1), u), v); };
export const fbm = (x: number, y: number) => 0.52 * vn(x, y) + 0.27 * vn(x * 2.1 + 5, y * 2.1) + 0.14 * vn(x * 4.3, y * 4.3 + 9) + 0.07 * vn(x * 8.9 + 3, y * 8.9);
const crista = (x: number, y: number) => 1 - Math.abs(2 * fbm(x, y) - 1);
/** onde o rio despenca: atrás disto ele corre no alto da serra */
export const CACHOEIRA = { z: -442, topo: 50, w: 13 };
/** a garganta por onde a câmera desce do trem até o lago */
const VALE: V3[] = [[-166, 34, -398], [-184, 28, -368], [-203, 18, -326], [-209, 9, -270], [-207, 0.5, -212]];
const dVale = (x: number, z: number): [number, number] => { let d = 1e9, y = 0; for (let i = 0; i < VALE.length - 1; i++) { const a = VALE[i], b = VALE[i + 1], ux = b[0] - a[0], uz = b[2] - a[2], u = cl(((x - a[0]) * ux + (z - a[2]) * uz) / (ux * ux + uz * uz)), q = Math.hypot(a[0] + ux * u - x, a[2] + uz * u - z); if (q < d) { d = q; y = mix(a[1], b[1], u); } } return [d, y]; };
export const PICO: V3 = [0, 96, -548];
export const alto = (x: number, z: number): number => {
  const A = sm(-196, -500, z), lado = Math.abs(x), v = sm(30, 128, lado); let h = 0;
  if (A > 0) h += A * (26 + 96 * crista(x * 0.0052 + 2.3, z * 0.0058 + 0.7)) + A * A * 34 * fbm(x * 0.017, z * 0.017) + 5 * A * fbm(x * 0.07, z * 0.07);
  h *= mix(v, 1, sm(CACHOEIRA.z + 3, CACHOEIRA.z - 9, z)); // o vale do rio, fechado pelo paredão da cachoeira
  h += sm(250, 560, lado) * (30 + 80 * crista(x * 0.004 + 9, z * 0.004)) * sm(330, 40, z); // morros que abraçam a cidade
  if (z < -400) { h *= 1 - 0.42 * Math.exp(-(((x - PICO[0]) / 210) ** 2)); h += 62 * Math.exp(-(((x - PICO[0]) / 74) ** 2) - ((z - PICO[2]) / 78) ** 2); } // a crista abaixa em volta do pico: a silhueta tem de se ler contra o céu
  if (z < CACHOEIRA.z + 6) { const d = lado - CACHOEIRA.w * 0.8, f = sm(-560, -480, z); if (f > 0) h = Math.min(h, mix(400, CACHOEIRA.topo - 2 + Math.max(0, d) * 1.5, f)); if (lado < 60 && z > CACHOEIRA.z - 40) h = Math.max(h, CACHOEIRA.topo - 2 + Math.max(0, d) * 0.9); }
  if (z < -120) { const [dt, yt] = dTrilho(x, z); if (dt < 60) h = Math.min(h, yt - 0.7 - 1.2 * sm(4.5, 9, dt) + Math.max(0, dt - 13) * 0.95); const [dr, yr] = dRiacho(x, z); if (dr < 40) h = mix(Math.min(h, yr - 1.1 + Math.max(0, dr - 2.4) * 0.95), h, sm(26, 40, dr)); if (dr < 26) h = Math.max(h, yr - 1.1 - dr * 0.35 + 0.0); }
  if (x < -120 && x > -300 && z < -200 && z > -400) { const [d, y] = dVale(x, z); h = Math.min(h, y + Math.max(0, d - 7) * 0.85); }
  if (z > CACHOEIRA.z + 3 && lado < 36) h = Math.min(h, mix(AGUA - 2.4, h, sm(28, 35, lado)));
  const e = ((x - LAGO.x) / LAGO.rx) ** 2 + ((z - LAGO.z) / LAGO.rz) ** 2; if (e < 1.35) h = mix(-2.6, h, sm(0.72, 1.18, e));
  if (x > -124 && x < -28 && z > -176 && z < -150) { const u = cl((x - CANAL[0][0]) / (CANAL[1][0] - CANAL[0][0])), zc = mix(CANAL[0][2], CANAL[1][2], u); h = Math.min(h, mix(-4.6, h, sm(3.6, 6.4, Math.abs(z - zc)))); }
  if (z > 134) h = mix(h, -9, sm(136, 176, z) * sm(420, 300, lado)); // o porto
  return h; };

/** malha do chão: passo fino perto do vale e do pico, largo na planície */
export const chao = (o: Obra) => { if (o.v2) return chao2(o);
  const faixa = (a: number, b: number, f: (x: number) => number) => { const L = [a]; while (L[L.length - 1] < b) L.push(Math.min(b, L[L.length - 1] + f(L[L.length - 1]))); return L; };
  const X = faixa(-820, 820, (x) => (Math.abs(x) < 60 ? 4 : x > -226 && x < -100 ? 2.6 : Math.abs(x) < 330 ? 7 : 22)), Z = faixa(-980, 330, (z) => (z < -640 ? 24 : z < -204 ? 6 : z < -126 ? 2.4 : z < 130 ? 10 : 9));
  const H = X.map((x) => Z.map((z) => alto(x, z))), g = new THREE.BufferGeometry(), P: number[] = [], I: number[] = []; // uma malha só por fatia de 12 colunas, para o recorte por quadra funcionar
  void g; void P; void I;
  const nor = (i: number, j: number): V3 => { const a = H[Math.min(X.length - 1, i + 1)][j] - H[Math.max(0, i - 1)][j], b = H[i][Math.min(Z.length - 1, j + 1)] - H[i][Math.max(0, j - 1)], dx = X[Math.min(X.length - 1, i + 1)] - X[Math.max(0, i - 1)], dz = Z[Math.min(Z.length - 1, j + 1)] - Z[Math.max(0, j - 1)], n = [-a / dx, 1, -b / dz], l = Math.hypot(...n); return [n[0] / l, n[1] / l, n[2] / l]; };
  const cor = (x: number, z: number, h: number, ny: number): [string, number, number] => { if (h < -0.25 && z > 120) return ["#e8cf9a", M.terra, 0]; if (h < -0.3 && x < -110 && z < -120) return ["#dcc48e", M.terra, 0]; if (h < -0.6) return ["#7d8a78", M.terra, 0]; if (h > 3 && (ny < 0.80 || h > 128)) return [["#a99aa8", "#9c8fa6", "#b3a3a6"][Math.floor(rnd(Math.round(x / 40) + Math.round(z / 40) * 7) * 3)], M.rocha, 1]; if (h > 3) return ["#6fae5a", M.rocha, 1]; return ["#7abb5e", M.grama, 0]; };
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) o.terra([[X[i], H[i][j], Z[j]], [X[i], H[i][j + 1], Z[j + 1]], [X[i + 1], H[i + 1][j + 1], Z[j + 1]], [X[i + 1], H[i + 1][j], Z[j]]], [nor(i, j), nor(i, j + 1), nor(i + 1, j + 1), nor(i + 1, j)], cor);
};
// ---------------- o pico em topete: a silhueta do raio do cabelo dele (ator.tsx), dobrada para o lado e quebrada em pedra ----------------
const R: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]];
const bordas = (y: number): [number, number] => { const xs: number[] = []; for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i + 1) % R.length]; if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); } return xs.length ? [Math.min(...xs), Math.max(...xs)] : [0.069, 0.071]; };
/** escala: 0,36 do topete = 151 m de pedra */
export const PK = 420, DOBRA = 0.42;
/** ponto do pico: v 0..1 em altura, a = ângulo */
export const topete = (v: number, a: number): V3 => { const y = mix(-0.03, 0.3585, v); let l = 0, r = 0; for (const d of [-0.012, -0.004, 0.004, 0.012]) { const [p, q] = bordas(cl(y + d, -0.029, 0.359)); l += p / 4; r += q / 4; } const abre = 1 + 1.5 * sm(0.2, 0, v) ** 1.4 + 1.7 * sm(0.46, 0.06, v) ** 1.5, cx = (l + r) / 2, hw = ((r - l) / 2) * abre + 0.0012, ca = Math.cos(a), sa = Math.sin(a), q = 1 + 0.18 * (fbm(ca * 1.7 + 7, v * 9 + sa * 1.7) - 0.5) + 0.13 * (fbm(ca * 4 + 13, v * 26 + sa * 4) - 0.5), x = cx + Math.cos(a) * hw * q, z = Math.sin(a) * (hw * mix(0.8, 0.5, sm(0, 0.35, v)) + 0.004) * q, u = Math.max(0, y / 0.36), th = DOBRA * u * u, X = x * Math.cos(th) + DOBRA * 0.13 * u * u, Y = y * (1 - 0.12 * DOBRA * DOBRA * u) - x * Math.sin(th); return [PICO[0] + (X - 0.03) * PK, PICO[1] + (Y - 0.09 * sm(0.12, 0, v)) * PK, PICO[2] + z * PK]; };
export const BICO = topete(0.985, 0);
export const pico = (o: Obra) => { if (o.v2) return pico2(o); const n = 72, m = 44, parte = (i0: number, i1: number, c: string, k: number) => { const g = new THREE.BufferGeometry(), P: number[] = [], I: number[] = []; for (let i = i0; i <= i1; i++) for (let j = 0; j <= m; j++) P.push(...topete(i / n, (-j / m) * Math.PI * 2)); for (let i = 0; i < i1 - i0; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((P.length / 3) * 2).fill(0), 2)); o.geo(g, [0, 0, 0], 1, c, { m: M.rocha, k: [0, k], ol: 0 }); }; parte(0, 19, "#7f9f84", 1); parte(19, 27, "#8b96a0", 0.9); parte(27, n, "#8f82ac", 0.7); };
/** o pico nasce da mata: pinheiros agarrados na saia de pedra, cada vez mais ralos e menores */
const naSaia = (): Pe[] => { const L: Pe[] = []; for (let i = 0; i < 620; i++) { const v = 0.08 + 0.32 * rnd(i * 2.3 + 5) ** 1.3, a = rnd(i * 3.7 + 1) * Math.PI * 2; if (fbm(a * 2.2 + 3, v * 14) < 0.3 + v * 0.6) continue; const p = topete(v, a); L.push([p[0], p[1] - 0.8, p[2], (1.3 - 2.4 * v) * (0.75 + 0.7 * rnd(i * 5.3)), rnd(i * 6.1)]); } return L; };

// ---------------- árvores: milhares, repetidas por instância ----------------
export type Pe = [number, number, number, number, number]; // x, y, z, escala, semente
const inclina = (x: number, z: number) => Math.hypot(alto(x + 2, z) - alto(x - 2, z), alto(x, z + 2) - alto(x, z - 2)) / 4;
export const pinheiros = (): Pe[] => { const L: Pe[] = []; for (let i = 0; i < 15000 && L.length < 6200; i++) { const x = (rnd(i * 1.7) - 0.5) * 1240, z = mix(-700, -190, rnd(i * 2.9 + 3)), y = alto(x, z); if (y < 2.5 || y > 142 || inclina(x, z) > 0.95 || fbm(x * 0.012 + 4, z * 0.012) < 0.40 + 0.0008 * y) continue; if (dTrilho(x, z)[0] < 6.5 || dRiacho(x, z)[0] < 4.2 || dVale(x, z)[0] < 3.4 || (z > CACHOEIRA.z - 90 && Math.abs(x) < 20)) continue; L.push([x, y - 0.3, z, 0.75 + 0.85 * rnd(i * 5.1), rnd(i * 7.7)]); } return [...L, ...naSaia()]; };
/** mato baixo, moita e árvore de copa espalhados entre a cidade e a serra */
export const mato = (): Pe[] => { const L: Pe[] = []; for (let i = 0; i < 5200; i++) { const x = (rnd(i * 1.9 + 1) - 0.5) * 660, z = mix(-400, -124, rnd(i * 3.1 + 8)), y = alto(x, z), g = fbm(x * 0.03 + 9, z * 0.03); if (y < -0.1 || y > 46 || g < 0.44 || Math.abs(x) < 40 || dTrilho(x, z)[0] < 7 || dRiacho(x, z)[0] < 4 || dVale(x, z)[0] < 3.4 || !livre([x - 1, z - 1, x + 1, z + 1]) || inclina(x, z) > 0.8) continue; const r = rnd(i * 5.9); L.push([x, y - 0.25, z, r > 0.86 ? 0.8 + 0.5 * rnd(i) : 0.16 + 0.24 * rnd(i * 2.3), rnd(i * 8.1)]); } return L; };
export const pinhoG = () => arte2() ? pinho2G() : guarda("pinho", () => { const P: number[] = [], U: number[] = [], N: number[] = [], add = (r0: number, y0: number, y1: number, r1: number, lados: number, id: number, tw: number) => { for (let i = 0; i < lados; i++) { const a = (i / lados) * 6.283 + tw, b = ((i + 1) / lados) * 6.283 + tw, w = (k: number, r: number, y: number): V3 => [Math.cos(k) * r, y, Math.sin(k) * r], d = id && i % 2 ? 0.28 : 0; const p = [w(a, r0, y0 - (id && i % 2 ? 0 : d)), w(a, r1, y1), w(b, r1, y1), w(b, r0, y0)]; for (const k of [0, 1, 2, 0, 2, 3]) { P.push(...p[k]); const q = p[k], l = Math.hypot(q[0], q[2]) || 1; N.push((q[0] / l) * 0.83, 0.55, (q[2] / l) * 0.83); U.push(id, 0); } } }; add(0.22, 0, 1.4, 0.2, 6, 0, 0); add(1.75, 1.0, 3.4, 0.55, 9, 1, 0); add(1.38, 2.5, 4.9, 0.36, 9, 1, 0.4); add(0.98, 4.1, 6.7, 0.02, 9, 1, 0.9); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); return g; });
/** a chegada na Estação: os últimos `reto` metros são planos na altura `y` (a plataforma os cobre); antes deles, `rampa` metros de emenda com a descida da serra */
export const CHEGADA = { y: 0.75, reto: 8, rampa: 44 };
/** ponto do trilho a s metros do começo, com a direção */
export const noTrilho = (s: number): { p: V3; d: V3 } => { const u = cl(s / TL), p = TRILHO.getPointAt(u), d = TRILHO.getTangentAt(u), { y, reto, rampa } = CHEGADA, w = cl((s - (TL - reto - rampa)) / rampa); if (w <= 0) return { p: [p.x, p.y, p.z], d: [d.x, d.y, d.z] }; const k = w * w * (3 - 2 * w); return { p: [p.x, mix(p.y, y, k), p.z], d: [d.x, d.y * (1 - k) + ((y - p.y) * 6 * w * (1 - w)) / rampa, d.z] }; };
export const noRiacho = (u: number): { p: V3; d: V3 } => { const p = RIACHO.getPointAt(cl(u)), d = RIACHO.getTangentAt(cl(u)); return { p: [p.x, p.y, p.z], d: [d.x, d.y, d.z] }; };
