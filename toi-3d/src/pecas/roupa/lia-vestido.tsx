// O VESTIDO DE CANTAR DA LIA (arte 2): festa da escola, feito em casa. Cetim de algodão com brilho contido, gola redonda creme, manga bufante no elástico, saia franzida com peso, faixa amarela e laço nas costas.
// Uso: ela cresceu, a barra foi descida e continua alta: o vinco velho ficou, com o pano mais vivo embaixo, e metade do alinhavo laranja ainda está lá; o elástico da manga esquerda cansou; o laço foi o irmão que deu, torto, uma volta maior que a outra.
// O pato veio junto: ela não canta sem ele, então a mãe o prendeu na saia com dois alfinetes. Segredo: a música tem sete notas, e o vestido, sete botões. O último falta; ficou a linha.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, cl, rnd, sm } from "../../v4/num";
import type { Def, J } from "../../v4/atuar";
import { GEO, TM } from "../../v4/malha";
import { LIA } from "../../elenco/gente";
import { OpM, mat } from "../materia";
import { Pano, gs } from "./pano";
import { ATRAS, Roupa2, SobreP } from "./Corpo";
import { Pontos, Ponto, casca, quat } from "./costura";
import { Anel, Pato, Quadril } from "./lia";
import { Botao, golaRedonda } from "./lia-pijama";
import { linha, mancha } from "./moletom";
import { desenhado, tece } from "./ponto";

const ROSA = "#f0669c", ROSA_V = "#e84a88", ROSA_E = "#b92f68", CREME = "#fff3dd", AM = "#ffcb3d", AM_E = "#dd9a1c", ROXO = "#6a5bd8", LAR = "#f0862c", TAU = PI * 2;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** cintura (u do tronco), onde a saia nasce */
const CIN = 0.43;

// ---------------- cetim de algodão: brilho contido, estrelinha da mesma cor tecida no pano ----------------
const CET: OpM & { nome: "algodao"; penugem: string } = { nome: "algodao", r: [0.4, 0.58], nf: 0.4, cf: 0.22, m: 0.1, vz: [0.1, 0.42], penugem: "#ffc4dc" };
const estrela = (g: G, r: number) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * PI) / 5, l = (k % 2 ? 0.45 : 1) * r; k ? g.lineTo(l * Math.sin(a), -l * Math.cos(a)) : g.moveTo(0, -l); } g.closePath(); g.fill(); };
/** `ux`, `uy` = unidades do boneco por unidade de desenho */
const cetim = (g: G, W: number, H: number, rel: boolean, ux: number, uy: number, s = 0) => { g.fillStyle = rel ? "#808080" : ROSA; g.fillRect(-W / 2, -H / 2, W, H); const n = Math.round((W * ux) / 0.02); for (let i = 0; i < n; i++) { g.fillStyle = rel ? `rgba(${rnd(i + s) > 0.5 ? "255,255,255" : "0,0,0"},0.07)` : rnd(i * 3 + s) > 0.5 ? "rgba(255,214,230,0.1)" : "rgba(170,24,86,0.08)"; g.fillRect(-W / 2 + (W * i) / n, -H / 2, (W / n) * (0.4 + rnd(i * 5)), H); }
  const d = 0.078, nx = Math.max(2, Math.round((W * ux) / d)), ny = Math.ceil((H * uy) / (d * 0.72)); for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) { const x = -W / 2 + ((i + (j & 1 ? 0.75 : 0.25)) * W) / nx, y = -H / 2 + (j * d * 0.72) / uy; g.save(); g.translate(x, y); g.scale(1 / ux, 1 / uy); g.rotate(0.5 * (rnd(i * 7 + j * 13 + s) - 0.5)); g.fillStyle = rel ? "#b4b4b4" : "rgba(255,200,222,0.62)"; estrela(g, 0.0155); g.restore(); } };
/** franzido: risco macio que nasce na costura e some no pano. `y0` costura, `dir` para onde some */
const franzido = (g: G, W: number, n: number, y0: number, dir: number, l: number, rel: boolean, s = 0) => { for (let i = 0; i < n; i++) { const x = -W / 2 + ((i + 0.6 * rnd(i + s)) * W) / n, h = l * (0.4 + 0.8 * rnd(i * 3 + s)), gr = g.createLinearGradient(0, y0, 0, y0 + dir * h); gr.addColorStop(0, rel ? "rgba(0,0,0,0.75)" : "rgba(150,20,76,0.42)"); gr.addColorStop(1, rel ? "rgba(0,0,0,0)" : "rgba(150,20,76,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(x - (0.26 * W) / n, y0); g.lineTo(x + (0.26 * W) / n, y0); g.lineTo(x + (0.1 * W * (rnd(i * 5) - 0.5)) / n, y0 + dir * h); g.closePath(); g.fill(); } };
const pesp = (g: G, a: [number, number], b: [number, number], rel: boolean, w = 0.005, c = "#ffd0e2") => { linha(g, [a, b], rel ? "#404040" : "rgba(140,16,70,0.35)", w * 2.2); linha(g, [a, b], rel ? "#e8e8e8" : c, w * 0.9, [w * 2.8, w * 1.4]); };
const corpoM = () => desenhado("lia2v-corpo", { w: 2048, h: 900, tam: [2, 1], f: (rel) => (g) => { cetim(g, 2, 1, rel, 0.86, 0.66); const yc = 0.5 - CIN * 0.875; franzido(g, 2, 74, yc, -1, 0.13, rel); if (!rel) { for (const s of [-1, 1]) mancha(g, s * 0.5, -0.1, 0.2, "150,20,76", 0.35); mancha(g, 0.3, -0.25, 0.3, "255,220,234", 0.35); mancha(g, -0.35, -0.2, 0.3, "255,220,234", 0.3); }
  // a vista dos botões, e a costura do lado
  for (const x of [-0.042, 0.042]) { linha(g, [[x, -0.5], [x, yc]], rel ? "#303030" : "rgba(140,16,70,0.5)", 0.005); pesp(g, [x * 0.82, -0.5], [x * 0.82, yc], rel, 0.0036); } for (const s of [-1, 1]) linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(140,16,70,0.5)", 0.006); } }, { ...CET, uv: [1.72, 0.58], forca: 0.012 });
const mangaM = (i: number) => desenhado(`lia2v-manga${i}`, { w: 900, h: 640, tam: [1, 1], f: (rel) => (g) => { cetim(g, 1, 1, rel, 0.95, 0.34, 3 + i); franzido(g, 1, 34, -0.42, 1, 0.36, rel, i); franzido(g, 1, 26, 0.5, -1, 0.3, rel, 9 + i); if (!rel) mancha(g, 0.1, 0.05, 0.3, "255,224,236", 0.45); } }, { ...CET, uv: [0.95, 0.34], forca: 0.03 });
/** a barra que foi descida: vinco de anos, pano que o sol não viu e metade do alinhavo */
const VINCO = 0.3, saiaM = () => desenhado("lia2v-saia", { w: 3072, h: 640, tam: [3, 1], f: (rel) => (g) => { cetim(g, 3, 1, rel, 0.84, 0.4, 11); franzido(g, 3, 100, -0.5, 1, 0.5, rel, 4);
  if (!rel) { mancha(g, 0.7, 0.0, 0.5, "255,214,230", 0.3); mancha(g, -0.8, 0.05, 0.5, "255,214,230", 0.3); g.fillStyle = "rgba(226,44,122,0.42)"; g.fillRect(-1.5, VINCO, 3, 0.2); }
  linha(g, [[-1.5, VINCO], [1.5, VINCO]], rel ? "#ffffff" : "rgba(255,222,234,0.85)", 0.012); linha(g, [[-1.5, VINCO + 0.014], [1.5, VINCO + 0.014]], rel ? "#202020" : "rgba(130,14,66,0.4)", 0.01); for (let i = 0; i < 120; i++) { g.fillStyle = rel ? "#000000" : "rgba(110,10,54,0.6)"; g.beginPath(); ell(g, -1.5 + i * 0.025, VINCO - 0.022, 0.0024, 0.005); g.fill(); }
  pesp(g, [-1.5, 0.435], [1.5, 0.435], rel, 0.0075); linha(g, [[-1.5, 0.48], [1.5, 0.48]], rel ? "#404040" : "rgba(130,14,66,0.35)", 0.014); } }, { ...CET, uv: [2.5, 0.4], forca: 0.018 });
/** meia-calça de fio: canelada fina, joelho que cedeu, um cerzido roxo que não é do mesmo roxo */
const pernaM = (i: number) => tece(`lia2v-perna${i}`, { w: 1024, h: 768, nx: 40, ny: 34, ra: 0.86, cano: true, fundo: "#4436a4", cor: (c, r) => (i && Math.abs(((c + 20) % 40) - 20) < 4 && r > 13 && r < 20 ? "#a99cff" : ROXO), abre: (u, v) => { const x = Math.min(u, 1 - u), k = 0.05 * gs(x, 0.12) * gs(v - 0.48, 0.12); return [u + (u < 0.5 ? -1 : 1) * k * 0.6 * x * 4, v - (v - 0.48) * k * 6]; }, tam: [1, 1], pinta: (g) => { for (const x of [-0.5, 0.5]) mancha(g, x, -0.02, 0.2, "150,138,255", 0.35); mancha(g, 0, 0.3, 0.4, "50,36,140", 0.3); } }, { uv: [0.5, 0.4], forca: 0.014, penugem: "#a79dff" });
const quadrilM = () => mat("malha", ROXO, { uv: [1.4, 0.3], m: 0.08, gasto: 0, cf: 0.4, nf: 0.6 });
const fita = (c: string, s = 0, lado?: THREE.Side) => mat("algodao", c, { r: [0.36, 0.55], vz: [0.14, 0.4], nf: 0.5, cf: 0.25, m: 0.07, gasto: 0, sem: 0.2 + s, lado }), li = (c: string) => mat("algodao", c, { m: 0.03, gasto: 0 }), aco = () => mat("aluminio", "#e8ecf2", { m: 0.05, gasto: 0 });

// ---------------- a saia: da cintura até a barra, cai com peso e atrasa quando ela para ----------------
type F = (a: number, w: number, f: number) => THREE.Vector3;
const saia = (q: Pano, j: J, d: Def, sx: number, sz: number, t: number): F => { const K = [0, 1].map((i) => j.hipJ[i].clone().lerp(j.kne[i], 0.96)), c = K[0].clone().add(K[1]).multiplyScalar(0.5), U = j.pel.clone().sub(c).normalize(), X = V(1, 0, 0).applyQuaternion(j.qp); X.addScaledVector(U, -X.dot(U)).normalize(); const Z = V(0, 0, 0).crossVectors(X, U), D = K[1].clone().sub(K[0]), ex = Math.abs(D.dot(X)) / 2, ez = Math.abs(D.dot(Z)) / 2, r = d.lR * 1.1, rx = Math.max(0.43, ex + r + 0.12), rz = Math.max(0.4, ez + r + 0.13), H = c.clone().addScaledVector(X, sx * 0.16).addScaledVector(Z, sz * 0.16), cache = new Map<number, [THREE.Vector3, THREE.Vector3]>();
  return (a, w, f) => { let e = cache.get(a); if (!e) { const s = q.em(CIN, a / TAU, 0.004), b = q.em(CIN + 0.05, a / TAU, 0.004); e = [s.p, s.p.clone().sub(b.p).normalize().addScaledVector(s.fora, 0.42).normalize()]; cache.set(a, e); }
    const [A, T] = e, s = Math.sin(a), k = Math.cos(a), fr = 0.092 * Math.sin(a * 9 + 0.6 + sx * 1.5) + 0.036 * Math.sin(a * 17 + 1 - sz * 1.5) + 0.02 * Math.sin(a * 4 + t * 1.3), M = H.clone().addScaledVector(X, s * rx * (1 + fr)).addScaledVector(Z, k * rz * (1 + fr)).addScaledVector(U, 0.014 * Math.sin(a * 9 + 0.6) + 0.02 * Math.abs(sx) * s * Math.sign(sx || 1)), C = A.clone().addScaledVector(T, A.distanceTo(M) * 0.46), m = 1 - w, P = A.clone().multiplyScalar(m * m).addScaledVector(C, 2 * m * w).addScaledVector(M, w * w), mi = 0.0065 * Math.sin(a * 46 + 2 * Math.sin(a * 5)) * Math.sin(PI * cl(w * 1.6 + 0.06)) * (1 - 0.8 * w);
    return P.addScaledVector(X, s * (f + mi)).addScaledVector(Z, k * (f + mi)); }; };
/** pano em volta: u dá a volta (frente em 0,5), v desce */
class Volta { g = new THREE.BufferGeometry(); P: Float32Array; constructor(public m: number, public n: number) { const w = m + 1, uv: number[] = [], ix: number[] = []; for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) { uv.push(k / m, 1 - i / n); if (i && k < m) { const b = i * w + k, a = b - w; ix.push(a, b, a + 1, a + 1, b, b + 1); } } this.P = new Float32Array((n + 1) * w * 3); this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); this.g.setIndex(ix); this.g.boundingSphere = new THREE.Sphere(V(0, 0, 0), 1e6); }
  set(f: (a: number, v: number) => THREE.Vector3) { const { m, n, P } = this, w = m + 1; for (let i = 0; i <= n; i++) for (let k = 0; k < m; k++) { const p = f((k / m - 0.5) * TAU, i / n), o = (i * w + k) * 3; P[o] = p.x; P[o + 1] = p.y; P[o + 2] = p.z; if (!k) { const z = (i * w + m) * 3; P[z] = p.x; P[z + 1] = p.y; P[z + 2] = p.z; } } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); const N = this.g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i <= n; i++) { const a = i * w, b = a + m, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return this.g; } }

// ---------------- o laço que o irmão deu ----------------
/** alça de fita: sai do nó, dá a volta e volta; larga na ponta, amassada no nó */
const alca = (L: number, W: number, s: number) => casca(56, 12, (u, v) => { const t = u, x = L * Math.sin(PI * t) ** 0.72 * (1 - 0.06 * Math.cos(TAU * t)), z = 0.05 * Math.sin(TAU * t) * (0.5 + 0.5 * Math.sin(PI * t)), w = W * (0.26 + 0.74 * sm(0.03, 0.4, Math.sin(PI * t) * 0.62)), h = (v - 0.5) * w, am = 0.011 * Math.sin(v * 15 + s) * sm(0.7, 0.05, x / L); return [x, h + 0.012 * Math.sin(PI * t) * Math.cos(v * 5), z + am + 0.03 * (v - 0.5) ** 2 * Math.sin(TAU * t)]; }, false);
const ALCAS = (() => { let g: THREE.BufferGeometry[] | null = null; return () => (g ??= [alca(0.205, 0.17, 0), alca(0.15, 0.13, 2)]); })();
/** ponta da fita: cai do nó por cima da saia e acaba em bico */
class Tira { g = new THREE.BufferGeometry(); P: Float32Array; constructor(public nu: number, public nv: number) { const uv: number[] = [], ix: number[] = [], w = nu + 1; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { uv.push(i / nu, 1 - j / nv); if (j && i < nu) { const c = j * w + i, a = c - w; ix.push(a, c, a + 1, a + 1, c, c + 1); } } this.P = new Float32Array((nv + 1) * w * 3); this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); this.g.setIndex(ix); this.g.boundingSphere = new THREE.Sphere(V(0, 0, 0), 1e6); }
  set(f: (u: number, v: number) => THREE.Vector3) { let k = 0; for (let j = 0; j <= this.nv; j++) for (let i = 0; i <= this.nu; i++) { f(i / this.nu, j / this.nv).toArray(this.P, k); k += 3; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }
const PONTA: [number, number, number][] = [[-0.3, 0.62, 0], [0.12, 0.86, 1.7]];
const NO = (() => { const g = new THREE.SphereGeometry(0.5, 32, 22), P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); P.setXYZ(i, x * (1 + 0.1 * Math.sin(y * 22)), y, z * (1 + 0.12 * Math.sin(x * 19 + y * 8))); } g.computeVertexNormals(); return g; })();
const Laco: React.FC<{ sx: number; t: number }> = ({ sx, t }) => { const m = fita(AM, 1, THREE.DoubleSide), b = 0.04 * Math.sin(t * 2); return <group rotation={[0, 0, 0.3]} scale={1.22}>
  <group rotation={[0.1, -0.35, 0.1 + b + sx * 0.5]}><TM geo={ALCAS()[0]} c={AM} mat={m} ol={0.5} rs pz={ATRAS} /></group><group rotation={[-0.1, PI + 0.45, 0.42 - sx * 0.5]}><TM geo={ALCAS()[1]} c={AM} mat={m} ol={0.5} rs pz={ATRAS} /></group>
  <TM geo={NO} c={AM} mat={fita("#ffc22a", 2)} r={[0, 0, 0.25]} s={[0.062, 0.078, 0.056]} ol={0.5} pz={-1} /></group>; };

/** alfinete de segurança: duas hastes, a mola e a cabecinha */
const Alfinete: React.FC<{ r?: number }> = ({ r = 0 }) => <group rotation={[0, 0, r]}>{[-0.006, 0.006].map((y) => <mesh key={y} geometry={GEO.capo} material={aco()} position={[0, y, 0]} rotation={[0, 0, PI / 2 + y * 6]} scale={[0.0045, 0.03, 0.0045]} castShadow />)}<mesh geometry={GEO.torF} material={aco()} position={[-0.034, 0, 0]} scale={[0.016, 0.016, 0.05]} castShadow /><mesh geometry={GEO.capo} material={aco()} position={[0.032, 0, 0]} scale={[0.012, 0.008, 0.009]} castShadow /></group>;

/** sete lugares, do queixo à cintura; no último ficou só a linha */
const BOTOES = Array.from({ length: 7 }, (_, i) => 0.805 - 0.05 * i);
const manguinha = (P: Pano, aR: number, i: number) => { const cede = i ? 0 : 1; P.pele((u) => { const r = aR * (1.12 + (1.12 - 0.1 * cede) * Math.sin(PI * cl(0.1 + 0.9 * u - 0.05 * cede)) ** 0.75 + (0.06 + 0.3 * cede) * sm(0.8, 1, u)); return [r, r]; }, (_a, _b, u, a) => 0.0075 * Math.sin(a * 15 + 1.4 * Math.sin(a * 3 + i)) * (gs(u - 0.08, 0.13) + 1.1 * gs(u - 0.93, 0.15)) + 0.012 * Math.sin(a * 5 + u * 4 + i) * Math.sin(PI * u), 0.016); };
const Babado: React.FC<{ q: Pano; i: number }> = ({ q, i }) => { const el = React.useMemo(() => new Anel(5, 72), []), ba = React.useMemo(() => new Anel(7, 110), []), fr = (a: number, s = 1) => 0.004 * s * Math.cos(a * TAU * 20 + 1.4 * Math.sin(a * TAU * 3 + i)); el.set(q, (b, a) => [0.9 + 0.07 * b, (b < 0.01 || b > 0.99 ? -0.004 : 0.003 + 0.005 * Math.sin(PI * b)) + fr(a, 0.7), 0]); ba.set(q, (b, a) => [Math.min(1, 0.955 + 0.08 * b), b < 0.01 ? -0.004 : 0.001 + 0.026 * b + fr(a, 1 + 2 * b), 0.034 * b - (b > 0.99 ? 0.004 : 0)]); return <><TM geo={ba.g} c={ROSA} mat={fita(ROSA, 3 + i, THREE.DoubleSide)} ol={0.6} rs pz={-1.4} /><TM geo={el.g} c={ROSA_E} mat={fita(ROSA_V, 4)} ol={0.3} rs pz={-1.6} /></>; };
/** meia curta com babado, por cima da meia-calça: é ela que assenta no tênis */
const Soquete: React.FC<{ q: Pano; i: number }> = ({ q, i }) => { const an = React.useMemo(() => new Anel(12, 120), []); an.set(q, (b, a) => { const o = Math.sin(a * TAU * 9 + i) * sm(0.2, 1, b); return [0.7 + 0.3 * sm(0, 0.72, b), (b < 0.01 ? -0.004 : 0.012 + 0.012 * gs(b - 0.12, 0.1) + 0.044 * sm(0.15, 0.7, b)) + 0.0085 * o - (b > 0.98 ? 0.006 : 0), 0.03 * sm(0.62, 1, b) + 0.004 * o]; }); return <TM geo={an.g} c={CREME} mat={soqueteM()} ol={0.7} rs pz={ATRAS} />; };
const soqueteM = () => tece("lia2v-soquete", { w: 1024, h: 320, nx: 54, ny: 14, ra: 0.8, fundo: "#d9c39a", cor: (c, r) => (r === 2 ? (c % 2 ? AM : CREME) : r === 0 ? "#ff9cc2" : CREME) }, { uv: [0.8, 0.2], forca: 0.045, penugem: "#ffffff" });

const Sobre: React.FC<SobreP> = ({ tronco: q, mangas, pernas, j, d, sx, sz, t, lod }) => { const S = React.useMemo(() => new Volta(170, 22), []), A = React.useMemo(() => new Volta(170, 7), []), fx = React.useMemo(() => new Volta(96, 6), []), rab = React.useMemo(() => [0, 1].map(() => new Tira(8, 26)), []);
  // cintura marcada; dali para baixo o tronco some debaixo da saia
  const w = q.m + 1; for (let i = 0; i < q.n + 2; i++) { const u = Math.max(0, i - 2) / (q.n - 1), k = -0.022 * gs(u - CIN, 0.07) - 0.05 * sm(CIN - 0.03, CIN - 0.16, u); for (let e = 0; e < w * 3; e++) q.P[i * w * 3 + e] += q.N[i * w * 3 + e] * k; } q.normais(); mangas.forEach((m, i) => manguinha(m, d.aR, i));
  const K = saia(q, j, d, sx, sz, t), em = (a: number, v: number, off = 0) => { const p = K(a, v, off), l = K(a + 0.05, v, off).sub(K(a - 0.05, v, off)).normalize(), c = K(a, v - 0.03, off).sub(K(a, v + 0.03, off)); c.addScaledVector(l, -c.dot(l)).normalize(); return { p, lado: l, cima: c, fora: V(0, 0, 0).crossVectors(l, c) }; };
  fx.set((a, v) => { const e = q.em(CIN + 0.045 - 0.085 * v, a / TAU, 0.011 + 0.009 * Math.sin(PI * v) + 0.0035 * Math.sin(v * 13 + a * 3) - (v < 0.01 || v > 0.99 ? 0.014 : 0)); return e.p; });
  const g = S.set((a, v) => K(a, Math.min(1, v * 1.045), v > 0.96 ? -0.012 : 0.0)), at = q.em(CIN - 0.005, 0.505, 0.03), falta = q.em(BOTOES[6], 0, 0.006);
  // o pato é duro: apoia em três pontos da saia
  const pa = -0.62, p0 = em(pa, 0.5), pL = em(pa - 0.4, 0.5).p, pR = em(pa + 0.4, 0.5).p, lado = pR.clone().sub(pL).normalize(), cima = K(pa, 0.25, 0).sub(K(pa, 0.8, 0)); cima.addScaledVector(lado, -cima.dot(lado)).normalize(); const fora = V(0, 0, 0).crossVectors(lado, cima), AL: Ponto[] = [];
  void AL; return (<><Quadril j={j} d={d} m={quadrilM()} c={ROXO} />
    <TM geo={A.set((a, v) => K(a, 0.8 + 0.27 * v, -0.02 + 0.006 * Math.sin(a * 30) * v))} c={CREME} mat={mat("algodao", CREME, { uv: [2.4, 0.1], m: 0.08, gasto: 0, nf: 0.8, lado: THREE.DoubleSide })} ol={0.5} rs pz={ATRAS} />
    <TM geo={g} c={ROSA} mat={saiaM()} rs pz={ATRAS} /><mesh geometry={g} material={mat("algodao", "#ffd9e6", { m: 0.1, gasto: 0, lado: THREE.BackSide })} receiveShadow />
    <TM geo={fx.g} c={AM} mat={fita(AM)} ol={0.5} rs pz={ATRAS} />
    {mangas.map((m, i) => <Babado key={i} q={m} i={i} />)}{pernas.map((m, i) => <Soquete key={i} q={m} i={i} />)}
    {PONTA.map(([gi, L, s], i) => <TM key={`f${i}`} geo={rab[i].set((u, v) => { const w = 0.1 + 0.16 * sm(0, 0.6, v), x = (u - 0.5) * w, bico = v > 0.84 ? (1 - 2 * Math.abs(u - 0.5)) * 0.09 * ((v - 0.84) / 0.16) : 0, vv = Math.max(0.002, (v - bico) * L); return K(PI + 0.02 + gi * v + x + 0.05 * Math.sin(v * 5 + s) * v - sx * 0.5 * v, vv, 0.017 + 0.012 * Math.sin(v * 11 + s) * sm(0, 0.2, v) + 0.012 * Math.sin(u * 6 + v * 4) * v); })} c={AM} mat={fita(AM, 1, THREE.DoubleSide)} ol={0.5} rs pz={ATRAS} />)}
    <group position={at.p} quaternion={quat(at)}><Laco sx={sx} t={t} /></group>
    <group position={p0.p.clone().addScaledVector(fora, 0.012)} quaternion={quat({ p: p0.p, lado, cima, fora })}><group rotation={[0, 0, 0.1]} scale={0.74}><Pato sx={sx} sz={sz} t={t} /></group>{lod > 1 ? null : <><group position={[-0.1, 0.066, 0.012]}><group scale={1.35}><Alfinete r={0.5} /></group></group><group position={[0.085, 0.112, 0.02]}><group scale={1.35}><Alfinete r={-0.35} /></group></group></>}</group>
    {lod > 1 ? null : <>{BOTOES.slice(0, 6).map((u, i) => { const e = q.em(u, 0, 0.012); return <group key={i} position={e.p} quaternion={quat(e)}><group rotation={[0, 0, rnd(i + 5) * 1.5]}><Botao d={0.034} c={AM} l={ROSA_E} /></group></group>; })}
      <group position={falta.p} quaternion={quat(falta)}>{[-0.5, 0.35, 0.9].map((r, i) => <mesh key={i} geometry={GEO.capo} material={li(ROSA_E)} position={[0.006 * (i - 1), -0.007 * i, 0.007]} rotation={[0.5, 0, r]} scale={[0.0042, 0.012 + 0.004 * i, 0.0042]} castShadow />)}</group>
      <Alinhavo em={em} /></>}</>); };
/** alinhavo laranja da barra: dá um terço da volta e acaba na linha solta */
const Alinhavo: React.FC<{ em: (a: number, v: number, off?: number) => { p: THREE.Vector3; lado: THREE.Vector3; cima: THREE.Vector3; fora: THREE.Vector3 } }> = ({ em }) => { const fim = em(1.5, 0.93, 0.008); return <>{Array.from({ length: 17 }, (_, i) => { const e = em(-0.45 + 0.118 * i, 0.93 + 0.012 * (rnd(i) - 0.5), 0.006); return <group key={i} position={e.p} quaternion={quat(e)}><mesh geometry={GEO.capo} material={li(LAR)} rotation={[0, 0, PI / 2 + 0.3 * (rnd(i * 3) - 0.5)]} scale={[0.0075, 0.013, 0.0075]} castShadow /></group>; })}<group position={fim.p} quaternion={quat(fim)}><mesh geometry={GEO.capo} material={li(LAR)} position={[0.004, -0.022, 0.004]} rotation={[0.1, 0, 0.3]} scale={[0.006, 0.02, 0.006]} castShadow /></group></>; };

export const VESTIDO_LIA: Roupa2 = { blusa: corpoM, manga: mangaM, perna: pernaM, ribs: [0, 0], dobra: [0.4, 0.2, 0.35], g: 0.5, folga: [1.1, 0.98], reta: false, Sobre, semCordao: true, Gola: golaRedonda(CREME, ROSA_V, "#f6e2bd") };
export const LIA_VESTIDO: Def = { ...LIA, id: "lia-vestido", top: ROSA, topD: ROSA_E, legs: ROXO, kind: "shirt", pessoa: { ...LIA.pessoa!, Gola: VESTIDO_LIA.Gola, Peito: undefined, Barra: undefined, folga: (u) => 0.05 + 0.34 * Math.max(0, 1 - u / 0.6), roupa2: VESTIDO_LIA } };
void AM_E; void Pontos;
