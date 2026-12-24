// TP2 · AS BOLAS confiscadas (seis anos, sete feitios): couro de gomo, vôlei, de meia, dente-de-leite, remendada, basquete e a mordida pelo cachorro. Velhas, sujas, cada uma com a sua história.
//   <Bolas L={[{ p: [0, .14, 0], r: [0, 1, 0], k: 2, s: .13 }, …]} />     muitas (cópias; `murcha` só muda a malha: decida antes, não por quadro)
//   <Bola1 p={…} k={0} s={.14} />                                          uma só, com contorno se estiver na mão
//   <BolaTeo p={…} />                                                      a do Teo: gomo verde e um curativo
//   rola(q0, x, r)                                                         giro de quem rolou `x` metros para +x
//   MONTE(i), n = 312                                                      a ficha de cada bola do depósito (feitio, raio, giro)
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, rnd } from "../v4/num";
import { Copias, P, geo } from "../pecas/formas";
import { mat } from "../pecas/materia";

export type Bola = { p: V3; r?: V3; /** 0 couro · 1 vôlei · 2 meia · 3 dente-de-leite · 4 remendada · 5 basquete · 6 mordida */ k: number; s: number; murcha?: boolean };
const F = (1 + Math.sqrt(5)) / 2, un = (a: number[]): V3 => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
/** 12 pontas e 20 faces do icosaedro: os 32 gomos da bola de futebol */
const PONTA: V3[] = ([] as V3[]).concat(...[-1, 1].map((a) => ([] as V3[]).concat(...[-F, F].map((b) => [un([0, a, b]), un([a, b, 0]), un([b, 0, a])])))), FACE: V3[] = (() => { const o: V3[] = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) { const d = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (d(PONTA[i], PONTA[j]) > 0.4 && d(PONTA[j], PONTA[k]) > 0.4 && d(PONTA[i], PONTA[k]) > 0.4) o.push(un([0, 1, 2].map((n) => PONTA[i][n] + PONTA[j][n] + PONTA[k][n]))); } return o; })();
type C3 = [number, number, number];
const hex = (h: string): C3 => { const c = parseInt(h.slice(1), 16); return [c >> 16, (c >> 8) & 255, c & 255]; }, mx = (a: C3, b: C3, u: number): C3 => { const k = cl(u); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; };
/** ruído 3D barato (senos): sujeira, encardido */
const ruido = (d: V3, f: number, s: number) => 0.5 + 0.25 * Math.sin(d[0] * f + 1.7 * Math.sin(d[1] * f * 0.8 + s) + s) + 0.25 * Math.sin(d[2] * f * 1.1 + 1.9 * Math.sin(d[0] * f * 0.7 + s * 2) + s * 3);
const linha = (x: number, w: number) => cl(1 - Math.abs(x) / w);
/** gomo de futebol: [é pentágono?, distância até a costura] */
const gomo = (d: V3): [number, boolean, number] => { let a = -9, b = -9, q = 0; for (let i = 0; i < 32; i++) { const v = i < 12 ? PONTA[i] : FACE[i - 12], x = (d[0] * v[0] + d[1] * v[1] + d[2] * v[2]) / (i < 12 ? 2.32744 : 2.26728); if (x > a) { b = a; a = x; q = i; } else if (x > b) b = x; } return [q, q < 12, (a - b) * 2.3]; };
const PINTA: ((d: V3) => C3)[] = [
  // couro: creme e tinta gasta
  (d) => { const [q, pent, c] = gomo(d), base = pent ? hex("#3a3f55") : mx(hex("#f3e6cc"), hex("#d9bf95"), 0.35 * rnd(q)), z = mx(base, hex("#b98a5a"), 0.75 * cl(ruido(d, 5, q) * 1.6 - 0.85)); return mx(z, hex("#5b4636"), 0.85 * linha(c, 0.035)); },
  // vôlei: três cores em trança
  (d) => { const a = d.map(Math.abs), m = a[0] >= a[1] && a[0] >= a[2] ? 0 : a[1] >= a[2] ? 1 : 2, u = d[(m + 1) % 3] / a[m], v = d[(m + 2) % 3] / a[m], f = Math.atan(u) / (PI / 4), g = Math.atan(v) / (PI / 4), t = Math.floor((f + 1) * 1.5), e = Math.min(1 - Math.abs(f), 1 - Math.abs(g)), n = Math.abs(((f + 1) * 1.5) % 1 - 0.5); const base = [hex("#f6efdd"), hex("#4f86d6"), hex("#f3c33c")][(t + m) % 3]; const z = mx(base, hex("#a98b68"), 0.6 * cl(ruido(d, 4, 3) * 1.5 - 0.8)); return mx(z, hex("#6a5a4c"), 0.75 * Math.max(linha(e, 0.045), linha(n - 0.5, 0.05))); },
  // de meia: listra torta de tricô, uma meia por cima da outra
  (d) => { const w = 0.12 * Math.sin(d[0] * 4 + d[2] * 3) + 0.1 * Math.sin(d[2] * 6), q = d[1] * 0.8 + d[0] * 0.45 + w, n = Math.floor((q + 2) * 5.5), c = [hex("#e9574c"), hex("#f4ead6"), hex("#4b7fbf"), hex("#f4ead6"), hex("#f0b53a"), hex("#6d5a8c")][((n % 6) + 6) % 6], pt = 0.5 + 0.5 * Math.sin(q * 160), pu = 0.5 + 0.5 * Math.sin(Math.atan2(d[2], d[0]) * 60 + (Math.floor(q * 25) % 2) * PI); return mx(mx(c, hex("#5c4a52"), 0.32 * (1 - pt * pu)), hex("#8d6f55"), 0.5 * cl(ruido(d, 4, 8) * 1.6 - 0.95)); },
  // dente-de-leite: vermelha com duas faixas brancas e a rebarba do molde
  (d) => { const f = Math.abs(Math.abs(d[1]) - 0.36), b = f < 0.055 ? hex("#fbf4e6") : hex("#e2473f"); return mx(mx(b, hex("#f1a08c"), 0.55 * cl(ruido(d, 6, 1) * 1.7 - 1)), hex("#7e2a28"), 0.5 * linha(d[1], 0.012)); },
  // remendada: couro liso com três remendos pregados à mão
  (d) => { const [q, , c] = gomo(d); let z = mx(mx(hex("#c98a52"), hex("#a66a3a"), rnd(q * 3)), hex("#6b432a"), 0.8 * linha(c, 0.03)); ([[0.3, 0.55, 0.78, "#5f8fc4"], [-0.8, 0.1, 0.5, "#e8d6b0"], [0.4, -0.7, -0.5, "#d9584c"], [0.1, 0.2, -0.95, "#7fae5a"]] as [number, number, number, string][]).forEach(([x, y, w, h]) => { const n = un([x, y, w]), a = un([-n[2], 0, n[0]]), b: V3 = [n[1] * a[2], n[2] * a[0] - n[0] * a[2], -n[1] * a[0]], k = d[0] * n[0] + d[1] * n[1] + d[2] * n[2]; if (k < 0.4) return; const u = (d[0] * a[0] + d[2] * a[2]) / 0.34, v = (d[0] * b[0] + d[1] * b[1] + d[2] * b[2]) / 0.3, m = Math.max(Math.abs(u), Math.abs(v)); if (m < 1) z = m > 0.78 && m < 0.9 && Math.sin((Math.abs(u) > Math.abs(v) ? v : u) * 26) > 0 ? hex("#fff3da") : mx(hex(h), hex("#4a352b"), 0.35 * linha(m - 1, 0.08)); }); return z; },
  // basquete
  (d) => { const l = Math.max(linha(d[0], 0.022), linha(d[1], 0.022), linha(Math.acos(cl(Math.abs(d[2]), -1, 1)) - 0.92, 0.024)); return mx(mx(hex("#e27a35"), hex("#a9511f"), 0.5 * ruido(d, 7, 2)), hex("#3b2622"), 0.92 * l); },
  // a que o cachorro devolveu: azul, com a marca dos dentes em volta do buraco
  (d) => { const n = un([0.75, 0.55, 0.4]), a = Math.acos(cl(d[0] * n[0] + d[1] * n[1] + d[2] * n[2], -1, 1)), g = Math.atan2(d[1] - n[1], d[0] - n[0]), f = Math.abs(d[1] + 0.1) < 0.1 ? hex("#fff1c9") : hex("#3f9ec9"); let z = mx(f, hex("#d8e3dd"), 0.4 * cl(ruido(d, 5, 5) * 1.6 - 0.9)); if (a < 0.42) z = mx(hex("#23313f"), hex("#4a5a63"), a); if (a > 0.44 && a < 0.62 && Math.sin(g * 9) > 0.35) z = hex("#e9f0ee"); return z; },
  // a do Teo: gomo verde
  (d) => { const [q, pent, c] = gomo(d), base = pent ? hex("#2f9e6b") : mx(hex("#fbf3e0"), hex("#e8d6b4"), 0.4 * rnd(q)); return mx(mx(base, hex("#c0986a"), 0.5 * cl(ruido(d, 5, q) * 1.6 - 0.95)), hex("#5b4a3a"), 0.85 * linha(c, 0.035)); },
];
const pele = new Map<number, THREE.Texture>();
/** desenho da bola ponto a ponto na esfera (sem polo torcido) */
const peleT = (k: number) => { let t = pele.get(k); if (t) return t; const w = 768, h = 384, c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d")!, im = x.createImageData(w, h); for (let j = 0; j < h; j++) { const th = ((j + 0.5) / h) * PI, st = Math.sin(th), y = Math.cos(th); for (let i = 0; i < w; i++) { const ph = ((i + 0.5) / w) * 2 * PI, q = PINTA[k]([-Math.cos(ph) * st, y, Math.sin(ph) * st]), o = (j * w + i) * 4; im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 255; } } x.putImageData(im, 0, 0); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; pele.set(k, t); return t; };
const MA = ["couro", "couro", "malha", "borracha", "couro", "borracha", "borracha", "couro"] as const;
const bolaM = (k: number) => mat(MA[k], "#ffffff", { map: peleT(k), cf: k === 2 ? 0.5 : 0.25, nf: k === 2 ? 0.9 : 0.4, gasto: 0.15, mancha: 0.5 });
/** a malha: redonda · murcha (cara funda e barriga no chão) · de meia (caroço) · mordida (falta um pedaço) */
const bolaG = (k: number, murcha = false) => geo(`tp2-bola-${k === 2 || k === 6 ? k : 0}-${murcha}`, () => { const g = new THREE.SphereGeometry(1, 40, 26), a = g.attributes.position; for (let i = 0; i < a.count; i++) { let d: V3 = [a.getX(i), a.getY(i), a.getZ(i)], r = 1;
  if (k === 2) r = 1 + 0.045 * Math.sin(d[0] * 5 + d[1] * 3) + 0.04 * Math.sin(d[2] * 6 + 1) - 0.05 * d[1];
  if (k === 6) { const n = un([0.75, 0.55, 0.4]), q = Math.acos(cl(d[0] * n[0] + d[1] * n[1] + d[2] * n[2], -1, 1)); r = 1 - 0.42 * cl((0.46 - q) / 0.14) + 0.03 * cl(1 - Math.abs(q - 0.52) / 0.08); }
  let p: V3 = [d[0] * r, d[1] * r, d[2] * r]; if (murcha) { const n = un([0.35, 0.8, 0.45]), q = d[0] * n[0] + d[1] * n[1] + d[2] * n[2], f = 0.72 * cl((q - 0.35) / 0.65) ** 1.4; p = [p[0] * 1.06 - n[0] * f, (p[1] - n[1] * f) * 0.9, p[2] * 1.06 - n[2] * f]; if (p[1] < -0.62) p[1] = -0.62 - 0.25 * (p[1] + 0.62) * -1; }
  a.setXYZ(i, ...p); } g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j <= 26; j++) { const o = j * 41, e = o + 40, x = N.getX(o) + N.getX(e), y = N.getY(o) + N.getY(e), z = N.getZ(o) + N.getZ(e), l = Math.hypot(x, y, z) || 1; for (const v of [o, e]) N.setXYZ(v, x / l, y / l, z / l); } return g; });
export const Bola1: React.FC<{ p?: V3; r?: V3; k?: number; s?: number; murcha?: boolean; traco?: boolean }> = ({ p = [0, 0, 0], r, k = 0, s = 0.14, murcha, traco }) => <P geo={bolaG(k, murcha)} p={p} r={r} s={s} m={bolaM(k)} traco={traco} />;
/** muitas bolas: agrupa por feitio. A ordem e o feitio de `L` não mudam entre quadros; para sumir com uma, `s: 0` */
export const Bolas: React.FC<{ L: Bola[]; sh?: boolean }> = ({ L, sh = true }) => { const G = new Map<string, Bola[]>(); L.forEach((b) => { const c = `${b.k}${b.murcha ? "m" : ""}`; const g = G.get(c); if (g) g.push(b); else G.set(c, [b]); }); return <>{[...G].map(([c, g]) => <Copias key={`${c}|${g.length}`} geo={bolaG(g[0].k, g[0].murcha)} m={bolaM(g[0].k)} ms={g.map((b) => [b.p, b.r, b.s] as [V3, V3?, number?])} sh={sh} />)}</>; };
/** a do Teo: o curativo cruzado que ele pôs quando furou */
export const BolaTeo: React.FC<{ p: V3; r?: V3; s?: number; traco?: boolean }> = ({ p, r, s = 0.15, traco }) => (<group position={p} rotation={r}><Bola1 k={7} s={s} traco={traco} />{[0.75, -0.75].map((a, i) => <mesh key={i} geometry={tira()} material={mat("borracha", "#f2b48a", { gasto: 0.1 })} rotation={[-0.35, 0.3, a]} scale={s * (1.012 + 0.006 * i)} castShadow />)}<mesh geometry={tira()} material={mat("algodao", "#fff6e6")} rotation={[-0.35, 0.3, 0.75]} scale={[s * 1.026, s * 0.36, s * 1.026]} /></group>);
/** fita curva colada na esfera, de cara para +z */
const tira = () => geo("tp2-bola-tira", () => { const g = new THREE.PlaneGeometry(1, 1, 14, 4), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) * 0.95, v = a.getY(i) * 0.26, q = Math.cos(v); a.setXYZ(i, Math.sin(u) * q, Math.sin(v), Math.cos(u) * q); } g.computeVertexNormals(); return g; });

const Q0 = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), EU = new THREE.Euler(), ZZ = new THREE.Vector3(0, 0, 1), YY = new THREE.Vector3();
/** giro de quem partiu de `q0` e rolou `d` metros na direção (dx, dz) */
export const rola = (q0: V3, d: number, r: number, dx = 1, dz = 0): V3 => { Q0.setFromEuler(EU.set(...q0)); const l = Math.hypot(dx, dz) || 1; Q1.setFromAxisAngle(dz ? YY.set(dz / l, 0, -dx / l) : ZZ, dz ? d / r : -d / r); EU.setFromQuaternion(Q1.multiply(Q0)); return [EU.x, EU.y, EU.z]; };
/** quantas o Caio guardou */
export const TODAS = 312;
/** ficha da bola `i`: feitio sorteado com peso, raio, giro; uma em cada onze é murcha */
export const MONTE = (i: number): { k: number; s: number; r: V3; murcha: boolean } => { const q = rnd(i * 3.17 + 0.4), k = q < 0.26 ? 0 : q < 0.42 ? 1 : q < 0.55 ? 2 : q < 0.72 ? 3 : q < 0.82 ? 4 : q < 0.93 ? 5 : 6, s = [0.142, 0.138, 0.112, 0.135, 0.142, 0.155, 0.13][k] * (0.94 + 0.12 * rnd(i * 7.3)); return { k, s, r: [rnd(i * 1.9) * 6.28, rnd(i * 2.7) * 6.28, rnd(i * 4.1) * 6.28], murcha: (k === 0 || k === 3) && rnd(i * 5.9) < 0.24 }; };
