// A BOLA do menino: 12 gomos escuros e 20 claros de couro costurado (icosaedro truncado de verdade), forro de pano por baixo, bico de borracha.
// História: o Quase mordeu e rasgou um gomo; a costura do lado abriu, e a mãe recosturou com linha laranja; o raio de caneta azul é o sinal dele.
// Tudo em metros para raio 0,125 (`R`); `queda` diz quanto o couro afunda em cada direção, e gomos vizinhos leem a mesma regra na costura.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { GEO, Traco, desenho, inkM } from "../../v4/malha";
import { Gente } from "../arte";
import { P, Torno, geo, junta } from "../formas";

type V = THREE.Vector3; type XY = [number, number];
type Lado = { a: V; b: V; /** plano da costura, virado para dentro do gomo */ n: V; /** ao longo da costura, igual nos dois gomos */ u: V; meia: number; aberta: boolean };
type Gomo = { i: number; escuro: boolean; c: V; ex: V; ey: V; lados: Lado[]; apo: number; fino: boolean };
const R = 0.125, MM = 0.001, CEL = 0.112, vec = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------- os 32 gomos ----------------
const AU = (1 + Math.sqrt(5)) / 2;
const PONTA = ([[-1, AU, 0], [1, AU, 0], [-1, -AU, 0], [1, -AU, 0], [0, -1, AU], [0, 1, AU], [0, -1, -AU], [0, 1, -AU], [AU, 0, -1], [AU, 0, 1], [-AU, 0, -1], [-AU, 0, 1]] as V3[]).map((v) => vec(...v));
const FACE = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
/** gomos com história (de frente quando `giro` é zero): claros = 12 + número da face */
const BICO = 12, RAIO = 13, SOLTO = 17, MORDIDO = 27, VIZ = 9;
const corte = (a: number, b: number) => PONTA[a].clone().multiplyScalar(2).add(PONTA[b]).normalize();
const GOMOS: Gomo[] = [...PONTA.map((v, i) => ({ v, q: PONTA.map((w, j) => ({ j, d: v.distanceTo(w) })).filter((x) => x.d > 0.1 && x.d < 2.1).map((x) => corte(i, x.j)) })), ...FACE.map((f) => ({ v: f.reduce((s, k) => s.add(PONTA[k]), vec(0, 0, 0)), q: f.flatMap((a) => f.filter((b) => b !== a).map((b) => corte(a, b))) }))].map(({ v, q }, i) => {
  const c = v.clone().normalize(), ex = vec(0, 1, 0).cross(c).normalize(), ey = c.clone().cross(ex), ang = (p: V) => Math.atan2(p.dot(ey), p.dot(ex)), k = q.sort((a, b) => ang(a) - ang(b));
  const lados = k.map((a, j) => { const b = k[(j + 1) % k.length], n = a.clone().cross(b).normalize(), u = b.clone().sub(a).normalize(); if (n.dot(c) < 0) n.negate(); if (u.x * 1.13 + u.y * 1.71 + u.z * 0.37 < 0) u.negate(); return { a, b, n, u, meia: a.distanceTo(b) / 2, aberta: false }; });
  return { i, escuro: i < 12, c, ex, ey, lados, apo: Math.asin(lados[0].n.dot(c)) * R, fino: [BICO, SOLTO, MORDIDO, VIZ].includes(i) }; });
/** a costura que abriu: do gomo SOLTO com o mordido e com o escuro do lado */
const ABERTAS: Lado[] = GOMOS[SOLTO].lados.filter((l) => [MORDIDO, VIZ].some((g) => GOMOS[g].lados.some((m) => m.a.distanceTo(l.b) < 1e-6 && m.b.distanceTo(l.a) < 1e-6)));
for (const g of GOMOS) for (const l of g.lados) l.aberta = ABERTAS.some((m) => Math.min(m.a.distanceTo(l.a), m.a.distanceTo(l.b)) < 1e-6 && Math.min(m.b.distanceTo(l.a), m.b.distanceTo(l.b)) < 1e-6);
/** direção ⇄ plano do gomo, em metros */
const plano = (g: Gomo, u: V): XY => { const x = u.dot(g.ex), y = u.dot(g.ey), h = Math.hypot(x, y) || 1e-9, a = (Math.atan2(h, u.dot(g.c)) * R) / h; return [x * a, y * a]; };
const esfera = (g: Gomo, [x, y]: XY): V => { const h = Math.hypot(x, y) || 1e-9, a = h / R, s = Math.sin(a) / h; return g.c.clone().multiplyScalar(Math.cos(a)).addScaledVector(g.ex, x * s).addScaledVector(g.ey, y * s); };

// ---------------- as marcas ----------------
/** dentes do Quase, em mm no gomo mordido: [x, y, raio, fundo, arrasto x, arrasto y] */
const DENTES: number[][] = [[-17, 12, 2.7, 2.7, 2, -8], [-9.5, 17.5, 1.8, 1.5, 1, -4], [-3, 19.6, 1.7, 1.3, 0.5, -4], [3.4, 19.4, 1.7, 1.4, 0, -4], [9.6, 17, 1.8, 1.6, -1, -4], [-12.5, -14, 2.4, 2.4, 1.5, 6], [-6, -18.5, 1.6, 1.3, 0.5, 3], [0, -19.8, 1.5, 1.2, 0, 3], [6, -18.4, 1.6, 1.4, -0.5, 3], [12.4, -13.4, 2.4, 2.5, -1.5, 6]];
/** o canino que rasgou: base do rasgo e ponta da aba, em mm */
const RASGO: [XY, XY, XY] = [[10.5, 15.5], [22, 6.5], [7.8, 0.8]];
const reta = (p: XY, a: XY, b: XY) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return ((p[0] - a[0]) * y - (p[1] - a[1]) * x) / l; };
const noRasgo = (p: XY) => { const [a, b, c] = RASGO, s = Math.sign(reta(c, a, b)); return Math.min(reta(p, a, b) * s, reta(p, b, c) * Math.sign(reta(a, b, c)), reta(p, c, a) * Math.sign(reta(b, c, a))) + 0.55 * Math.sin(p[0] * 1.9 + p[1] * 0.8) + 0.2 * Math.sin(p[1] * 2.6 - p[0] * 1.3); };
const naCostura = (l: Lado, t: number) => l.a.clone().add(l.b).multiplyScalar(0.5).addScaledVector(l.u, t * l.meia).normalize();
const aoLado = (l: Lado, t: number, d: number) => { const e = naCostura(l, t); return e.multiplyScalar(Math.cos(d / R)).addScaledVector(l.n, Math.sin(d / R)).normalize(); };
/** pontos da mãe: nove por lado, tortos como mão que remenda à noite. [costura, furo no gomo solto, furo no vizinho] */
const PONTOS = ABERTAS.flatMap((l, k) => Array.from({ length: 9 }, (_, i) => { const s = k * 20 + i, t = mix(-0.88, 0.88, i / 8) + 0.05 * (rnd(s) - 0.5); return { l, k, i, A: aoLado(l, t - 0.09, (4.9 + 1.5 * rnd(s + 3)) * MM), B: aoLado(l, t + 0.09 + 0.05 * (rnd(s + 5) - 0.5), -(4.7 + 1.6 * rnd(s + 7)) * MM) }; }));

/** quanto o couro afunda (m) nesta direção: costura, barriga do gomo, bico, dentes, rasgo, ruga */
const queda = (g: Gomo, u: V): number => {
  let so = 0, perto = 0; for (const l of g.lados) { const d = Math.asin(cl(u.dot(l.n), 0, 1)) * R, t = cl(Math.abs(u.dot(l.u) / l.meia)), ab = l.aberta ? (1 - t ** 6) * (0.8 + 0.2 * Math.cos(t * 4 * 2 * PI)) : 0, W = (3.7 + 2.2 * ab) * MM, x = 1 - cl((d - 1.5 * MM * ab) / W); so += ((2.3 + 2.3 * ab) * MM * (1 - Math.sqrt(1 - x * x))) ** 3; perto += (d + 1e-5) ** -4; }
  let h = Math.cbrt(so) + 1.2 * MM * Math.exp(-(perto ** -0.25) / (9 * MM));
  h += 0.26 * MM * (1 + Math.sin(u.x * 41 + 2 * Math.sin(u.y * 23)) * Math.sin(u.z * 37 + 1.7 * Math.sin(u.x * 19)));
  if (g.fino) { const p = plano(g, u).map((v) => v / MM) as XY, r = Math.hypot(...p);
    if (g.i === BICO) h += 4.6 * MM * (1 - sm(5, 6, r)) - 0.35 * MM * Math.exp(-(((r - 7.4) / 1.3) ** 2));
    if (g.i === MORDIDO) { let f = 0, borda = 0; for (const [x, y, q, k, ax, ay] of DENTES) { const L = ax * ax + ay * ay, v = cl(((p[0] - x) * ax + (p[1] - y) * ay) / L), d = Math.hypot(p[0] - x - ax * v, p[1] - y - ay * v), e = q * (1 - 0.55 * v); f = Math.max(f, k * (1 - 0.72 * v) * Math.exp(-((d / e) ** 2) * 1.3)); borda = Math.max(borda, 0.34 * (1 - v) * Math.exp(-(((d - e * 1.75) / 0.9) ** 2))); } const z = noRasgo(p); h += (Math.max(f, 5 * sm(-0.3, 0.8, z)) - borda - 0.18 * Math.exp(-(((z + 1.6) / 1.4) ** 2))) * MM; }
    if (g.i !== BICO) for (const q of PONTOS) for (const f of [q.A, q.B]) { const d = f.distanceTo(u) * R; if (d < 5 * MM) h += 0.4 * MM * Math.exp(-((d / (2 * MM)) ** 2)); } }
  return h; };

// ---------------- a malha ----------------
const cela = (i: number): XY => [(i % 8) - 3.5, Math.floor(i / 8) - 1.5];
const malhaDo = (g: Gomo) => { const n = g.fino ? 34 : 14, apo = g.apo / MM, ds = g.fino ? [0, 0.06, 0.25, 0.6, 1.1, 1.7, 2.3, 3, 3.7, 4.5, 5.3, 6.1, 7] : [0, 0.06, 0.25, 0.6, 1.2, 2, 3, 4.3, 6.2, 9, 13, 19, 27]; if (g.fino) for (let d = 7.9; d < apo - 0.6; d += 0.9) ds.push(d);
  const borda = g.lados.flatMap((l) => Array.from({ length: n }, (_, k) => l.a.clone().lerp(l.b, k / n).normalize())), N = borda.length, [cx, cy] = cela(g.i), pos: number[] = [], uv: number[] = [], ix: number[] = [];
  const poe = (u: V, p: XY) => { const r = R - queda(g, u); pos.push(u.x * r, u.y * r, u.z * r); uv.push((cx + p[0] / CEL + 4) / 8, 1 - (cy - p[1] / CEL + 2) / 4); };
  for (const d of ds) { const s = 1 - d / apo, w = sm(0.05, 0.8, s); for (const b of borda) { const q = plano(g, b), h = Math.hypot(...q), e = (s * mix(g.apo, h, w)) / h, p: XY = [q[0] * e, q[1] * e]; poe(d ? esfera(g, p) : b, p); } } poe(g.c, [0, 0]);
  for (let j = 0; j < ds.length - 1; j++) for (let k = 0; k < N; k++) { const a = j * N + k, b = j * N + ((k + 1) % N); ix.push(a, b, a + N, b, b + N, a + N); } const f = (ds.length - 1) * N; for (let k = 0; k < N; k++) ix.push(f + k, f + ((k + 1) % N), f + N);
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); o.setIndex(ix); o.computeVertexNormals(); return o; };
const gomosG = (escuro: boolean) => geo(`of-bola-gomos-${escuro}`, () => junta(GOMOS.filter((g) => g.escuro === escuro).map(malhaDo)));
/** a linha de fábrica, encardida, no fundo de cada costura */
const linhaG = () => geo("of-bola-linha", () => { const L: THREE.BufferGeometry[] = [], M = new THREE.Matrix4(); GOMOS.forEach((g) => g.lados.forEach((l, j) => { if (l.aberta || GOMOS.some((o) => o.i < g.i && o.lados.some((m) => m.a.distanceTo(l.b) < 1e-6 && m.b.distanceTo(l.a) < 1e-6))) return; for (let i = 0; i < 9; i++) { const s = g.i * 90 + j * 11 + i; if (rnd(s) < 0.1) continue; const u = naCostura(l, mix(-0.88, 0.88, i / 8)), x = l.n.clone().addScaledVector(l.u, 0.55 + 0.3 * rnd(s + 1)).normalize(), z = u.clone().cross(x).normalize(), e = new THREE.SphereGeometry(1, 7, 5); e.applyMatrix4(M.makeBasis(x.multiplyScalar(1.3 * MM), u.clone().multiplyScalar(0.4 * MM), z.multiplyScalar(0.4 * MM)).setPosition(u.multiplyScalar(R - 2.05 * MM))); L.push(e); } })); return junta(L); });
/** fio torcido de duas pernas pelos pontos dados */
const torcido = (q: V[], fora: V, voltas: number, d = 1.75 * MM) => { const c = new THREE.CatmullRomCurve3(q, false, "centripetal"), n = Math.max(14, voltas * 9); return [0, PI].map((f) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = f + voltas * 2 * PI * t, b = c.getTangentAt(t).cross(fora).normalize(); return c.getPointAt(t).addScaledVector(fora, Math.cos(a) * d * 0.25).addScaledVector(b, Math.sin(a) * d * 0.25); })), n * 2, d * 0.31, 7)); };
const laranjaG = () => geo("of-bola-laranja", () => { const L: THREE.BufferGeometry[] = [], S = GOMOS[SOLTO], pele = (g: Gomo, u: V, z: number) => u.clone().normalize().multiplyScalar(R - queda(g, u.clone().normalize()) + z * MM);
  for (const { l, k, A, B } of PONTOS) { const O = GOMOS.find((g) => g.i !== SOLTO && g.lados.some((m) => m.aberta && m.a.distanceTo(l.b) < 1e-6))!, m = A.clone().add(B).normalize(); void k; L.push(...torcido([pele(S, A, -1), pele(S, A.clone().lerp(B, 0.06), 0.35), pele(S, A.clone().lerp(B, 0.24), 0.8), m.clone().multiplyScalar(R - 0.55 * MM), pele(O, A.clone().lerp(B, 0.76), 0.8), pele(O, A.clone().lerp(B, 0.94), 0.35), pele(O, B, -1)], m, 5)); }
  // o nó e as duas pontas que sobraram
  const f = PONTOS[0].A, no = pele(S, f, 1.1), lado = ABERTAS[0].n, u = ABERTAS[0].u; const t = new THREE.TorusKnotGeometry(1.25 * MM, 0.62 * MM, 48, 8, 2, 3); t.applyMatrix4(new THREE.Matrix4().makeBasis(lado.clone(), u.clone(), f.clone()).setPosition(no)); L.push(t);
  [[1, 0.5, 13], [0.55, -1, 10]].forEach(([a, b, q], j) => { const p = Array.from({ length: 6 }, (_, i) => { const v = i / 5, d = f.clone().addScaledVector(lado, ((a * v * q + 1.6 * Math.sin(v * 5 + j)) * MM) / R).addScaledVector(u, ((b * v * q * 0.6 + 1.3 * Math.sin(v * 4 + 2 * j)) * MM) / R); return pele(S, d, 0.9 + 1.6 * v * v); }); L.push(...torcido(p, f, 4, 1.6 * MM)); }); return junta(L); });
const DOBRA = 1.5;
/** a aba de couro que o canino virou do avesso: `cima` = a flor pintada; senão a beira e o avesso, couro cru */
const abaG = (cima: boolean) => geo(`of-bola-aba-${cima}`, () => { const g = GOMOS[MORDIDO], [a, b, c] = RASGO, nu = 12, nv = 22, pos: number[] = [], ix: number[] = [], f = (u: number, v: number, z: number): V => { const e = 1 - 0.86 * v + 0.05 * Math.sin(v * 19 + 5 * u), x = mix(a[0], b[0], 0.5 + (u - 0.5) * e), y = mix(a[1], b[1], 0.5 + (u - 0.5) * e), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, w = Math.hypot(c[0] - mx, c[1] - my), q = v * w * 0.92, D = 2.75 + 0.3 * Math.sin(u * 4), fi = Math.min(q / DOBRA, D), res = q - fi * DOBRA, k = (DOBRA * Math.sin(fi) + res * Math.cos(D) - z * Math.sin(fi)) / w, h = DOBRA * (1 - Math.cos(fi)) + res * Math.sin(D) + z * Math.cos(fi), X = x + (c[0] - mx) * k, Y = y + (c[1] - my) * k; return esfera(g, [X * MM, Y * MM]).multiplyScalar(R + (h - 0.1) * MM); };
  for (const z of [0, -1.1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = f(i / nu, j / nv, z); pos.push(p.x, p.y, p.z); } const W = nu + 1, L = W * (nv + 1); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * W + i; if (cima) ix.push(p, p + W, p + 1, p + 1, p + W, p + W + 1); else ix.push(p + L, p + 1 + L, p + W + L, p + 1 + L, p + W + 1 + L, p + W + L); } const beira = (p: number, q: number) => ix.push(p, q, p + L, q, q + L, p + L); if (!cima) for (let i = 0; i < nu; i++) beira(nv * W + i, nv * W + i + 1); if (!cima) for (let j = 0; j < nv; j++) { beira(j * W, (j + 1) * W); beira((j + 1) * W + nu, j * W + nu); }
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(ix); o.computeVertexNormals(); return o; });

// ---------------- o que o uso pintou (uma célula por gomo) ----------------
const usoT = () => desenho("of-bola-uso", 8, 4, 512, (x) => { for (const g of GOMOS) { let sem = g.i * 1000; const z = () => rnd(++sem), [cx, cy] = cela(g.i), E = g.escuro, terra = sm(-0.1, 0.9, g.c.dot(vec(-0.5, -0.45, -0.74))), H = CEL / 2; x.save(); x.beginPath(); x.rect(cx - 0.5, cy - 0.5, 1, 1); x.clip(); x.translate(cx, cy); x.scale(1 / CEL, -1 / CEL);
  const nuvem = (X: number, Y: number, r: number, c: string, a: number) => { const q = x.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.5, `rgba(${c},${a * 0.55})`); q.addColorStop(1, `rgba(${c},0)`); x.fillStyle = q; x.fillRect(X - r, Y - r, 2 * r, 2 * r); };
  const onde = (k = 1): XY => { const a = z() * 2 * PI, r = Math.sqrt(z()) * g.apo * k; return [Math.cos(a) * r, Math.sin(a) * r]; };
  const contorno = () => { x.beginPath(); g.lados.forEach((l) => { for (let k = 0; k < 6; k++) x.lineTo(...plano(g, l.a.clone().lerp(l.b, k / 6).normalize())); }); x.closePath(); };
  x.fillStyle = E ? ["#2f2459", "#33265c", "#2a2152"][g.i % 3] : ["#fff0d2", "#fbe6be", "#fff4de", "#f8e0b4"][g.i % 4]; x.fillRect(-H, -H, 2 * H, 2 * H);
  // encardido: escuro na costura, terra vermelha de um lado da bola, mão suja
  for (const [w, a] of [[30, 0.07], [20, 0.09], [13, 0.12], [8, 0.17], [4.4, 0.3], [2.6, 0.45], [1.3, 0.6]]) { contorno(); x.lineWidth = w * MM; x.strokeStyle = E ? `rgba(16,10,40,${a})` : `rgba(${w < 5 ? "74,40,36" : "122,74,48"},${a})`; x.stroke(); }
  for (let i = 0; i < 6; i++) { const [X, Y] = onde(1.1); nuvem(X, Y, (10 + 18 * z()) * MM, E ? "120,84,92" : "164,108,62", (E ? 0.14 : 0.16) + 0.3 * terra * z()); }
  // onde bate no asfalto: a barriga do gomo perde tinta
  const surra = 0.45 + 0.55 * z(), m = onde(0.3); if (E) { for (let i = 0; i < 46; i++) { const a = z() * 2 * PI, r = z() * 0.72 * g.apo; nuvem(m[0] + Math.cos(a) * r, m[1] + Math.sin(a) * r, (3 + 9 * z()) * MM, "172,156,196", 0.3 * surra); } } else for (let i = 0; i < 12; i++) { const a = z() * 2 * PI, r = z() * 0.6 * g.apo; nuvem(m[0] + Math.cos(a) * r, m[1] + Math.sin(a) * r, (4 + 8 * z()) * MM, "140,116,112", 0.07 * surra); }
  for (let k = 0; k < 9; k++) { const [X, Y] = onde(0.72), a = z() * PI, n = 5 + 12 * z(), C = E ? (z() < 0.75 ? "206,192,220" : "226,176,132") : (z() < 0.6 ? "96,78,92" : "150,96,60"); for (let i = 0; i < n; i++) { const u = (z() - 0.5) * 11 * MM, v = (z() - 0.5) * 9 * MM, L = (1.5 + 6 * z()) * MM, b = a + 0.25 * (z() - 0.5), px = X + Math.cos(a) * v - Math.sin(a) * u, py = Y + Math.sin(a) * v + Math.cos(a) * u; x.strokeStyle = `rgba(${C},${(0.18 + 0.4 * z()) * surra})`; x.lineWidth = (0.16 + 0.34 * z()) * MM; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(b) * L, py + Math.sin(b) * L); x.stroke(); } }
  // tinta que soltou: o couro cru por baixo
  for (let k = 0; k < 4; k++) { const [X0, Y0] = onde(0.92); for (let j = 0, N = 2 + Math.floor(5 * z()); j < N; j++) { const X = X0 + (z() - 0.5) * 7 * MM, Y = Y0 + (z() - 0.5) * 5 * MM, r = (0.3 + 1.1 * z() ** 2) * MM, n = 9, q = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, e = r * (0.55 + 0.75 * z()); return [X + Math.cos(a) * e * 1.5, Y + Math.sin(a) * e] as XY; }); x.beginPath(); q.forEach((p) => x.lineTo(...p)); x.closePath(); x.fillStyle = E ? "#a98290" : "#cf9e6c"; x.fill(); x.strokeStyle = E ? "rgba(20,12,44,0.7)" : "rgba(122,70,40,0.55)"; x.lineWidth = 0.18 * MM; x.stroke(); } }
  // costura aberta: beira crua do couro e a fila dos furos velhos
  for (const l of g.lados) if (l.aberta) { const d = (p: number, t: number) => plano(g, aoLado({ ...l }, t, p * MM)); for (const [p, w, c] of [[0.8, 3.4, "#b9824f"], [2.6, 0.9, "rgba(92,52,34,0.6)"]] as [number, number, string][]) { x.strokeStyle = c; x.lineWidth = w * MM; x.beginPath(); for (let i = 0; i <= 14; i++) x.lineTo(...d(p + 0.3 * Math.sin(i * 2.1), mix(-0.9, 0.9, i / 14))); x.stroke(); } x.fillStyle = "rgba(48,24,24,0.85)"; for (let i = 0; i < 12; i++) { const [X, Y] = d(3.6, mix(-0.86, 0.86, i / 11)); x.beginPath(); x.arc(X, Y, 0.42 * MM, 0, 7); x.fill(); } }
  if (g.i === BICO) { nuvem(0, 0, 16 * MM, "110,70,56", 0.4); x.strokeStyle = "rgba(92,58,48,0.5)"; x.lineWidth = 0.5 * MM; x.beginPath(); x.arc(0, 0, 9.6 * MM, 0, 7); x.stroke(); x.fillStyle = "#a87448"; x.beginPath(); x.arc(0, 0, 6 * MM, 0, 7); x.fill(); }
  if (g.i === MORDIDO) { for (const [X, Y, q, k, ax, ay] of DENTES) { nuvem(X * MM, Y * MM, q * 2.3 * MM, "104,58,38", 0.55); x.strokeStyle = "rgba(122,72,48,0.45)"; x.lineWidth = q * 0.5 * MM; x.beginPath(); x.moveTo(X * MM, Y * MM); x.lineTo((X + ax * 1.2) * MM, (Y + ay * 1.2) * MM); x.stroke(); x.fillStyle = `rgba(74,38,30,${0.22 * k})`; x.beginPath(); x.arc(X * MM, Y * MM, q * 0.5 * MM, 0, 7); x.fill(); } x.fillStyle = "#a06a42"; for (let X = 4; X < 25; X += 0.25) for (let Y = -2; Y < 19; Y += 0.25) if (noRasgo([X, Y]) > -0.1) x.fillRect(X * MM, Y * MM, 0.3 * MM, 0.3 * MM); }
  // o raio de caneta azul: contorno repassado três vezes e o miolo riscado, com a mão dele
  if (g.i === RAIO) { const q: XY[] = [[5, 25], [-13, -2.5], [-2.5, -1], [-9, -25], [14, 6], [3, 5], [13, 23]], C = "44,74,214"; x.save(); x.rotate(-0.16); for (let k = 0; k < 3; k++) { x.strokeStyle = `rgba(${C},${0.75})`; x.lineWidth = (0.75 + 0.3 * z()) * MM; x.beginPath(); q.forEach(([X, Y]) => x.lineTo((X + 1.3 * (z() - 0.5)) * MM, (Y + 1.3 * (z() - 0.5)) * MM)); x.closePath(); x.stroke(); } x.beginPath(); q.forEach(([X, Y]) => x.lineTo(X * MM, Y * MM)); x.closePath(); x.clip(); x.strokeStyle = `rgba(${C},0.62)`; x.lineWidth = 0.7 * MM; x.beginPath(); for (let i = 0; i < 44; i++) x.lineTo(((i % 2 ? 15 : -15) + 3 * z()) * MM, (26 - i * 1.2 + (i % 2 ? 5 : -5) + z()) * MM); x.stroke(); x.restore(); }
  x.restore(); } }, 4096);

/** a bola: mesma assinatura de `Bola` (v4/mundo): `sq` amassa na direção `dir`, `giro` gira por dentro do amasso */
export const BolaNova: React.FC<{ p: V3; r?: number; giro?: V3; sq?: number; dir?: V3 }> = ({ p, r = R, giro = [0, 0, 0], sq = 0, dir = [1, 0, 0] }) => { const w = React.useContext(Traco), mao = React.useContext(Gente), k = r / R, l = k / Math.sqrt(1 + sq), q = new THREE.Quaternion().setFromUnitVectors(vec(1, 0, 0), vec(...dir).normalize()), map = usoT(), bico = GOMOS[BICO].c;
  return <group position={p} quaternion={q} scale={[k * (1 + sq), l, l]}><group quaternion={q.clone().invert()}><group rotation={giro}>
    <P geo={gomosG(false)} m="couro" o={{ map, m: 0.15, cf: 0.32, nf: 0.75, gasto: 0.3, sob: "#d9b083", mancha: 0.5, varia: 0.08, r: [0.36, 0.62], vz: [0.22, 0.34] }} traco={false} />
    <P geo={gomosG(true)} m="couro" o={{ map, m: 0.12, cf: 0.4, nf: 0.85, gasto: 0.34, sob: "#8f80ac", mancha: 0.6, varia: 0.1, sem: 0.4, r: [0.3, 0.6], vz: [0.35, 0.28] }} traco={false} />
    <P geo={GEO.sph} s={(R - 3.4 * MM) * 2} m="algodao" c="#8f6248" o={{ m: 0.045 }} traco={false} />
    <P geo={linhaG()} m="corda" c="#c4a67c" o={{ m: 0.02 }} traco={false} sh={false} />
    <P geo={laranjaG()} m="algodao" c="#ff7a1f" o={{ m: 0.02, cf: 0.3, varia: 0.12 }} traco={false} />
    <P geo={abaG(true)} m="couro" c="#efdcb8" o={{ m: 0.15, cf: 0.32, sob: "#cf9e6c", gasto: 0.6 }} traco={false} /><P geo={abaG(false)} m="couro" c="#e0b078" o={{ m: 0.08, cf: 0.5, vz: [0, 1], r: [0.8, 1] }} traco={false} />
    <group position={bico.clone().multiplyScalar(R - 3.2 * MM)} quaternion={new THREE.Quaternion().setFromUnitVectors(vec(0, 1, 0), bico)}><Torno pts={[[0, 0.0002], [0.0007, 0.0002], [0.0010, 0.0018], [0.0020, 0.0027], [0.0035, 0.0025], [0.0042, 0.0017], [0.0050, 0.0016], [0.0058, 0.0013], [0.0061, 0]]} rd={0.0005} seg={36} m="borracha" c="#5a4664" o={{ m: 0.05 }} traco={false} /></group>
    {mao ? <mesh geometry={GEO.sph} scale={(R - 0.6 * MM) * 2} material={inkM(w * 0.8)} /> : null}
  </group></group></group>; };
