// A RODA-GIGANTE de perto e o que fica no pé dela (arte 2): gôndola, aro de treliça, pernas com plataforma, bilheteria, varal de luz, carrinho de pipoca.
// Mesmas medidas da roda da cidade (`cidade/lugares/praca.tsx`): eixo a 13,7 m, aro de 10,2 m, pino da gôndola a 10,9 m, 14 gôndolas, 0,1 rad/s. Origem no chão, embaixo do eixo; a roda gira no plano xy e olha para ±z.
// Tudo o que se repete é geometria juntada por matéria (`Kit`) e desenhada de uma vez (`Copias`): a roda inteira são ≈ 100 desenhos, não milhares. `longe` corta rebite, costura, corrente e parafuso.
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PI, V3, cl, mix, rnd } from "../../v4/num";
import { Copias, P, almofada, geo, junta, macio, superficie } from "../formas";
import { Materia, OpM, mat } from "../materia";
import { Modelo } from "../modelo";
import { Lampadas, aoLongo, varre } from "./moldura";

type P2 = [number, number];
type Ms = [V3, V3?, (V3 | number)?, string?][];
const TAU = 2 * PI;

// ---------- medidas e movimento: os da cidade ----------
export const RODA_M = { HUB: 13.7, R: 10.2, RI: 7.4, RC: 10.9, N: 14, Z: 0.95, DECK: 0.65 };
const { HUB, R, RI, RC, N: NG, Z: ZA, DECK } = RODA_M, SET = TAU / NG;
/** ângulo da gôndola i: a mesma conta de `angulo` em `cidade/lugares/praca.tsx` */
export const anguloRoda = (i: number, t: number) => PI / 2 + 0.1 * (t - 20) + (i / NG) * TAU;
/** balanço da gôndola i (rad): o mesmo da cidade */
export const balancoRoda = (i: number, t: number) => 0.07 * Math.sin(t * 1.4 + i * 1.7);
/** pino da gôndola i, com a origem no chão embaixo do eixo */
export const pinoRoda = (i: number, t: number, ang = anguloRoda(0, t)): V3 => { const a = ang + (i / NG) * TAU; return [RC * Math.cos(a), HUB + RC * Math.sin(a), 0]; };
/** onde se senta (metro, a partir do pino; a gôndola olha para +x): dois lugares, z = ±0,31 */
export const ASSENTO: V3 = [-0.2, -1.5, 0.31];
/** piso da gôndola, a partir do pino */
export const PISO_G = -1.96;

// ---------- as cores ----------
export const CORES_G = ["#dc443a", "#f4b62e", "#2f86d8", "#36a866", "#f07cab", "#7f5cd2"];
const CREME = "#f8ead0", FERRO = "#6d7280", AZUL = "#2f8fe0", AMARELO = "#f6bb30", ROSA = "#f07cab", VERM = "#d9423a", ACO = "#c9ced6", LATAO = "#dba648";
const TINTA: OpM = { gasto: 1, lasca: 0.42, sob: "#8d5a3c", mancha: 0.8 };

// ---------- a mesa de montagem: junta por matéria ----------
type X3 = { p?: V3; r?: V3; s?: V3 | number };
type Parte = { geo: THREE.BufferGeometry; m: Materia; c: string; o: OpM };
const VT = (v: V3) => new THREE.Vector3(...v);
const M4 = (x: X3) => new THREE.Matrix4().compose(VT(x.p ?? [0, 0, 0]), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(x.r ?? [0, 0, 0]))), typeof x.s === "object" ? VT(x.s) : new THREE.Vector3().setScalar(x.s ?? 1));
/** base com Y de a para b e Z o mais perto possível de `up` */
const entre = (a: V3, b: V3, up: V3 = [0, 0, 1]) => { const A = VT(a), Y = VT(b).sub(A), L = Y.length() || 1e-5; Y.divideScalar(L); let Z = VT(up).addScaledVector(Y, -VT(up).dot(Y)); if (Z.lengthSq() < 1e-6) Z = new THREE.Vector3(1, 0, 0).addScaledVector(Y, -Y.x); Z.normalize(); const X = new THREE.Vector3().crossVectors(Y, Z), m = new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(A); return { m, L }; };
const cx = (s: V3, rd = 0.006, seg = 1) => geo(`rcx${s.map((v) => v.toFixed(4))}|${rd}|${seg}`, () => { const g = new RoundedBoxGeometry(s[0], s[1], s[2], seg, Math.min(rd, ...s.map((v) => v / 2 - 1e-4))); g.deleteAttribute("uv"); return mergeVertices(g, 1e-5); });
const cil = (n: number) => geo(`rcil${n}`, () => new THREE.CylinderGeometry(0.5, 0.5, 1, n));
const bola = (n = 14) => geo(`rbola${n}`, () => new THREE.SphereGeometry(0.5, n, Math.round(n * 0.7)));
/** cabeça de rebite, para +z */
const rebite = () => geo("rreb", () => { const g = new THREE.SphereGeometry(0.5, 9, 4, 0, TAU, 0, PI / 2); g.rotateX(PI / 2); g.scale(1, 1, 0.8); return g; });
/** parafuso sextavado com arruela, para +z, d = 1 */
const sext = () => geo("rsext", () => { const a = new THREE.CylinderGeometry(0.66, 0.7, 0.14, 16), b = new THREE.CylinderGeometry(0.44, 0.5, 0.42, 6).toNonIndexed(); b.computeVertexNormals(); b.translate(0, 0.26, 0); const g = junta([a, b]); g.rotateX(PI / 2); return g; });
const torno = (pts: P2[], seg = 32, rd = 0.004) => geo(`rto${pts}|${seg}|${rd}`, () => new THREE.LatheGeometry((rd ? macio(pts, rd, 3) : pts).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg));
/** anel em volta de z: perfil fechado [raio, z] */
const anel = (pts: P2[], seg = 48, rd = 0.006) => geo(`ran${pts}|${seg}|${rd}`, () => { const q = macio(pts, rd, 2, true); const g = new THREE.LatheGeometry([...q, q[0]].map(([a, b]) => new THREE.Vector2(a, b)), seg); g.rotateX(PI / 2); const n = g.attributes.normal, p = g.attributes.position; /* o perfil corre no sentido que põe a face para fora? */ let v = 0; const ix = g.index!; for (let i = 0; i < ix.count; i += 3) { const a = VT([0, 0, 0]).fromBufferAttribute(p, ix.getX(i)), b = VT([0, 0, 0]).fromBufferAttribute(p, ix.getX(i + 1)), c = VT([0, 0, 0]).fromBufferAttribute(p, ix.getX(i + 2)); v += a.dot(b.cross(c)); } if (v < 0) { vira(g); for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); } return g; });
const vira = (g: THREE.BufferGeometry) => { if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, k) => k)); const ix = g.index!; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, a); } };
const chapa = (pts: P2[], e: number, ch = 0.003, rd = 0, furos: P2[][] = []) => geo(`rch${pts}|${e}|${ch}|${rd}|${furos.join("/")}`, () => { const F = (q: P2[], alvo: THREE.Path) => { (rd ? macio(q, rd, 4, true) : q).forEach(([a, b], i) => (i ? alvo.lineTo(a, b) : alvo.moveTo(a, b))); alvo.closePath(); return alvo; }, sh = F(pts, new THREE.Shape()) as THREE.Shape; furos.forEach((f) => sh.holes.push(F(f, new THREE.Path()))); const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, e - 2 * ch), bevelEnabled: ch > 0, bevelSize: ch, bevelThickness: ch, bevelOffset: -ch, bevelSegments: 2 }); g.translate(0, 0, -(e - 2 * ch) / 2); g.deleteAttribute("uv"); return g; });
const tuboG = (pts: V3[], d: number, seg = 0, n = 8, fecha = false) => geo(`rtu${pts}|${d}|${seg}|${n}|${fecha}`, () => { const c = new THREE.CatmullRomCurve3(pts.map(VT), fecha, "centripetal"), L: THREE.BufferGeometry[] = [new THREE.TubeGeometry(c, seg || Math.max(6, pts.length * 5), d / 2, n, fecha)]; if (!fecha) for (const q of [pts[0], pts[pts.length - 1]]) { const b = new THREE.SphereGeometry(d / 2, n, 6); b.translate(...q); L.push(b); } return junta(L); });
const roda2 = (n: number, r: number, r2 = r, f = 0): P2[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + f; return [Math.cos(a) * r, Math.sin(a) * r2]; });
const estrela = (r: number, k = 0.44, n = 5): P2[] => Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * TAU + PI / 2, q = i % 2 ? r * k : r; return [Math.cos(a) * q, Math.sin(a) * q]; });

class Kit {
  L = new Map<string, { m: Materia; c: string; o: OpM; gs: THREE.BufferGeometry[] }>(); B = new THREE.Matrix4();
  g(g: THREE.BufferGeometry, m: Materia, c: string, x: X3 | THREE.Matrix4 = {}, o: OpM = {}) { const k = `${m}|${c}|${JSON.stringify(o)}`; let q = this.L.get(k); if (!q) this.L.set(k, (q = { m, c, o, gs: [] })); const T = this.B.clone().multiply(x instanceof THREE.Matrix4 ? x : M4(x)), n = g.clone(); n.applyMatrix4(T); if (T.determinant() < 0) vira(n); q.gs.push(n); return this; }
  em(x: X3 | THREE.Matrix4, f: () => void) { const a = this.B; this.B = a.clone().multiply(x instanceof THREE.Matrix4 ? x : M4(x)); f(); this.B = a; return this; }
  cx(s: V3, p: V3, m: Materia, c: string, o: OpM = {}, r: V3 = [0, 0, 0], rd = 0.006) { return this.g(cx(s, rd), m, c, { p, r }, { eixo: s[0] >= s[1] && s[0] >= s[2] ? 0 : s[2] > s[1] ? 2 : 1, ...o }); }
  barra(a: V3, b: V3, d: number, m: Materia, c: string, o: OpM = {}, n = 8) { const { m: T, L } = entre(a, b); return this.g(cil(n), m, c, T.multiply(M4({ p: [0, L / 2, 0], s: [d, L, d] })), o); }
  /** barra chata: largura `w`, espessura `e` na direção `up` */
  ripa(a: V3, b: V3, w: number, e: number, m: Materia, c: string, o: OpM = {}, up: V3 = [0, 0, 1], rd = 0.004) { const { m: T, L } = entre(a, b, up); return this.g(cx([w, L, e], rd), m, c, T.multiply(M4({ p: [0, L / 2, 0] })), o); }
  tubo(pts: V3[], d: number, m: Materia, c: string, o: OpM = {}, seg = 0, n = 8, fecha = false) { return this.g(tuboG(pts, d, seg, n, fecha), m, c, {}, o); }
  bola(p: V3, s: V3 | number, m: Materia, c: string, o: OpM = {}, n = 14) { return this.g(bola(n), m, c, { p, s }, o); }
  sai(): Parte[] { return [...this.L.values()].map(({ m, c, o, gs }) => ({ geo: junta(gs), m, c, o })); }
}
const kits = new Map<string, Parte[]>();
const kit = (k: string, f: (K: Kit) => void) => { let q = kits.get(k); if (!q) { const K = new Kit(); f(K); kits.set(k, (q = K.sai())); } return q; };
/** desenha um kit: uma vez, ou uma vez por linha de `ms`. A cor `*` do kit vira `cor`, ou a cor da cópia */
const Kits: React.FC<{ k: Parte[]; cor?: string; ms?: Ms; sh?: boolean }> = ({ k, cor = "#ffffff", ms, sh = true }) => (<>{k.map((q, i) => ms ? <Copias key={i} geo={q.geo} ms={q.c === "*" ? ms : ms.map(([p, r, s]) => [p, r, s])} m={q.m} c={q.c === "*" ? "#ffffff" : q.c} o={q.o} sh={sh} /> : <P key={i} geo={q.geo} m={q.m} c={q.c === "*" ? cor : q.c} o={q.o} sh={sh} traco={false} />)}</>);

// ---------- desenhos ----------
const telas = new Map<string, THREE.Texture>();
const tela = (k: string, w: number, h: number, f: (g: CanvasRenderingContext2D) => void) => { let t = telas.get(k); if (!t) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; telas.set(k, t); } return t; };
/** plaquinha de esmalte com número: fundo, filete e algarismo pintado à mão (um pouco torto) */
const placaT = (n: number) => tela(`pl${n}`, 256, 192, (g) => { g.fillStyle = "#fbf3e0"; g.fillRect(0, 0, 256, 192); g.strokeStyle = "#2c4a92"; g.lineWidth = 9; g.beginPath(); g.ellipse(128, 96, 108, 76, 0, 0, TAU); g.stroke(); g.save(); g.translate(128, 100); g.rotate(0.05 * (rnd(n * 7) - 0.5) * 2); g.font = "900 118px 'Arial Black', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#c8372f"; g.fillText(String(n), 0, 4); g.restore(); g.globalAlpha = 0.9; for (let i = 0; i < 7; i++) { const a = rnd(i * 3 + n) * TAU, q = 0.86 + 0.2 * rnd(i + n * 5); g.fillStyle = "#6d3f2a"; g.beginPath(); g.ellipse(128 + 118 * q * Math.cos(a), 96 + 86 * q * Math.sin(a), 4 + 10 * rnd(i * 9 + n), 3 + 6 * rnd(i * 5 + n), a, 0, TAU); g.fill(); } });
const brilhoM = () => { const k = "brilho"; let m = brilhos.get(k); if (!m) { const t = tela(k, 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,214,140,0.8)"); r.addColorStop(0.25, "rgba(255,180,90,0.3)"); r.addColorStop(1, "rgba(255,150,60,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }); m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5, side: THREE.DoubleSide }); brilhos.set(k, m); } return m; };
const brilhos = new Map<string, THREE.Material>();
const plano = () => geo("rplano", () => new THREE.PlaneGeometry(1, 1));
const bulbo = () => geo("rbulbo", () => new THREE.LatheGeometry(macio([[0, -1.02], [0.3, -0.98], [0.5, -0.72], [0.5, -0.45], [0.34, -0.12], [0.26, 0.1]], 0.2, 5).map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-4), y)).reverse(), 18));
/** material da lâmpada: acesa (cor quente), fraca ou apagada */
const luzM = (acende: number, c = "#fff1cf", em = "#ffb45a") => acende > 0.02 ? mat("plasticoBrilho", c, { em, ei: Number((1.35 * acende).toFixed(1)), gasto: 0, varia: 0 }) : mat("plasticoBrilho", "#b9aa98", { gasto: 0, mancha: 1, op: 0.86 });

// ====================================================================================================
// 1. A GÔNDOLA: pino na origem, olha para +x, banco para dois lado a lado (z), piso em −1,96, teto de lona por cima do pino
// ====================================================================================================
const LADO: P2[] = macio([[-0.6, -2.0], [0.6, -2.0], [0.8, -1.88], [0.87, -1.72], [0.78, -1.62], [0.58, -1.6], [0.47, -1.48], [0.43, -1.28], [0.34, -1.19], [-0.08, -1.19], [-0.34, -1.13], [-0.48, -0.98], [-0.58, -0.84], [-0.74, -0.81], [-0.84, -0.92], [-0.79, -1.12], [-0.67, -1.36], [-0.62, -1.64]], 0.11, 4, true);
const MX = 0.86, yLona = (x: number) => 0.33 - 0.43 * Math.pow(Math.abs(x) / MX, 2.1);
/** recorte da saia de lona: largura 1, cai `h` no meio do bico */
const bicoG = (w: number, h: number, sem: number) => geo(`rbico${w}|${h}|${sem}`, () => superficie(`rbico${w}|${h}|${sem}`, (u, v) => [(u - 0.5) * w, -v * h * (0.52 + 0.48 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2))), 0.014 * Math.sin(u * 7 + sem * 2.1) * v + 0.008 * Math.sin(v * 5 + sem)], 8, 3, 0.004));
const TILT = 0.32;
const kitGondola = (longe: boolean) => kit(`gond|${longe}`, (K) => {
  const FE: OpM = { ...TINTA, lasca: 0.36 }, MP: OpM = { gasto: 1, lasca: 0.34, mancha: 0.8 };
  for (const s of [-1, 1]) K.em({ p: [0, 0, s * 0.665], s: [1, 1, s] }, () => { // lado: chapa de madeira recortada, fita de ferro com rebite, filete pintado, estrela
    K.g(chapa(LADO, 0.024, 0.004), "madeiraPintada", "*", {}, { ...MP, eixo: 0 }).g(mergeVertices(varre(`rgl${longe}`, LADO, macio([[-0.012, -0.022], [0.013, -0.022], [0.013, 0.022], [-0.012, 0.022]], 0.006, 1, true)).clone().deleteAttribute("uv"), 1e-5), "metalPintado", CREME, {}, FE);
    if (!longe) { for (const [x, y] of aoLongo(LADO, 34, -0.03)) K.g(rebite(), "latao", LATAO, { p: [x, y, 0.012], s: 0.017 }, { gasto: 0.9 }); K.tubo(aoLongo(LADO, 64, -0.058).map(([x, y]) => [x, y, 0.012] as V3), 0.009, "metalPintado", CREME, FE, 128, 5, true); K.g(chapa(estrela(0.062), 0.008, 0.002, 0.004), "madeiraPintada", CREME, { p: [0.62, -1.78, 0.015], r: [0, 0, 0.2] }).g(chapa(estrela(0.045), 0.008, 0.002, 0.004), "madeiraPintada", CREME, { p: [-0.67, -0.97, 0.015], r: [0, 0, -0.1] }); }
    // plaquinha: aro de latão e chapa azul; o número é de quem chama
    K.g(chapa(roda2(24, 0.142, 0.106), 0.014, 0.004), "latao", LATAO, { p: [-0.1, -1.5, 0.016] }); if (!longe) for (const x of [-0.115, 0.115]) K.g(rebite(), "aluminio", ACO, { p: [-0.1 + x, -1.5, 0.026], s: 0.014 });
    // braço de ferro: do pino ao lado, em A, com travessa e parafuso
    const hf: V3 = [0.32, -1.24, 0.045], hb: V3 = [-0.5, -1.06, 0.045]; K.ripa([0.03, -0.12, 0.05], hf, 0.055, 0.016, "metalPintado", CREME, FE).ripa([-0.03, -0.12, 0.05], hb, 0.055, 0.016, "metalPintado", CREME, FE).ripa([0.17, -0.68, 0.05], [-0.26, -0.6, 0.05], 0.036, 0.012, "metalPintado", CREME, FE);
    K.g(chapa([[-0.09, -0.36], [0.09, -0.36], [0.055, -0.02], [-0.055, -0.02]], 0.018, 0.004, 0.02), "ferro", FERRO, { p: [0, 0, 0.062] });
    if (!longe) for (const [x, y, d] of [[0.32, -1.24, 0.034], [-0.5, -1.06, 0.034], [0.17, -0.68, 0.026], [-0.26, -0.6, 0.026], [0.05, -0.29, 0.026], [-0.05, -0.29, 0.026]]) K.g(sext(), "aluminio", ACO, { p: [x, y, y > -0.35 ? 0.071 : 0.058], r: [0, 0, x * 9], s: d }, { mancha: 1 });
    // gancho no pino, com graxa que escorreu
    const G: P2[] = [...Array.from({ length: 15 }, (_, i) => { const a = -0.45 + (i / 14) * (PI + 1.35); return [Math.cos(a) * 0.108, Math.sin(a) * 0.108] as P2; }), ...Array.from({ length: 13 }, (_, i) => { const a = -0.45 + ((12 - i) / 12) * (PI + 1.05); return [Math.cos(a) * 0.05, Math.sin(a) * 0.05] as P2; })];
    K.g(chapa(G, 0.036, 0.006), "ferro", "#5b6070", { p: [0, 0, 0.078], r: [0, 0, 0.1] }).g(cx([0.07, 0.17, 0.034], 0.008), "ferro", "#5b6070", { p: [-0.03, -0.17, 0.078] });
    if (!longe) for (const [x, y, z, a, b, c] of [[0, 0.062, 0.095, 0.1, 0.05, 0.05], [0.05, 0.03, 0.098, 0.05, 0.07, 0.04], [-0.06, 0.0, 0.098, 0.04, 0.09, 0.034], [-0.05, -0.13, 0.099, 0.022, 0.13, 0.016], [-0.01, -0.2, 0.099, 0.014, 0.1, 0.012], [-0.05, -0.2, 0.1, 0.026, 0.03, 0.02]]) K.bola([x, y, z], [a, b, c], "plasticoBrilho", "#2b211c", { vz: [1, 0.08], gasto: 0 }, 10);
    // escora do teto
    for (const x of [-1, 1]) K.barra([x * 0.8, yLona(0.8) - 0.02, 0.055], [x > 0 ? 0.13 : -0.17, -0.5, 0.055], 0.02, "metalPintado", CREME, FE, 6);
  });
  // piso de tábua sobre cantoneira, bico de pé e estribo
  for (let i = 0; i < 6; i++) K.cx([0.2, 0.026, 1.29], [-0.46 + i * 0.207, -1.973 + 0.003 * Math.sin(i * 5), 0], "madeira", i % 2 ? "#b97843" : "#ab6a38", { gasto: 1, sob: "#e6c08e", mancha: 1 }, [0, 0.006 * Math.sin(i * 3), 0], 0.005);
  for (const z of [-0.5, 0.5]) K.cx([1.24, 0.03, 0.05], [0.02, -2.0, z], "metalPintado", CREME, FE);
  K.cx([0.022, 0.27, 1.29], [0.79, -1.83, 0], "madeiraPintada", "*", { ...MP, eixo: 2 }, [0, 0, -0.42], 0.006).barra([0.62, -1.88, -0.64], [0.62, -1.88, 0.64], 0.034, "aluminio", ACO, { gasto: 1, mancha: 1 });
  // banco: frente, travessas, duas almofadas de courvin com vivo e botão
  const CV: OpM = { vz: [0.55, 0.22], sob: "#f0d9b4", gasto: 0.9, mancha: 1, m: 0.22 }, cv = "#b8323c";
  K.cx([0.024, 0.15, 1.29], [0.1, -1.72, 0], "madeiraPintada", CREME, { ...MP, eixo: 2 }).cx([0.024, 0.24, 1.29], [0.06, -1.86, 0], "madeira", "#8a4f2c", { eixo: 2 }).cx([0.66, 0.03, 1.29], [-0.22, -1.645, 0], "madeira", "#a9683a", { eixo: 2 });
  for (const z of [-1, 1]) { K.g(almofada([0.6, 0.15, 0.63], 0.5, z + 2), "couro", cv, { p: [-0.2, -1.565, z * 0.318], r: [0, 0, 0.03] }, CV); if (longe) continue;
    K.tubo(macio([[-0.285, -0.3], [0.285, -0.3], [0.285, 0.3], [-0.285, 0.3]], 0.07, 4, true).map(([x, y]) => [-0.2 + x, -1.562 + x * 0.03, z * 0.318 + y] as V3), 0.014, "couro", CREME, { gasto: 0.6 }, 80, 6, true); for (const [x, w] of [[-0.12, -0.13], [0.1, -0.13], [-0.12, 0.13], [0.1, 0.13]]) K.bola([-0.2 + x, -1.499 + x * 0.03, z * 0.318 + w], [0.034, 0.014, 0.034], "couro", "#8f222c", CV, 10); }
  // encosto: cinco tábuas atrás, estofado em gomos na frente, corrimão de madeira que a mão poliu
  K.em({ p: [-0.49, -1.6, 0], r: [0, 0, TILT] }, () => { for (let i = 0; i < 5; i++) K.cx([0.022, 0.138, 1.29], [-0.05, 0.075 + i * 0.142, 0], "madeiraPintada", i === 2 ? CREME : "*", { ...MP, eixo: 2 }, [0, 0, 0], 0.007);
    const n = longe ? 5 : 9; K.g(superficie(`rgomo${n}`, (u, v) => [0.012 + 0.07 * Math.pow(Math.sin(PI * cl(v * 0.98 + 0.01)), 0.35) * (0.45 + 0.55 * Math.pow(Math.abs(Math.sin(u * n * PI)), 0.55)), 0.05 + 0.6 * v, (0.5 - u) * 1.24], n * (longe ? 3 : 7), longe ? 5 : 12, 0.02), "couro", cv, {}, CV); if (!longe) for (const y of [0.05, 0.65]) K.barra([0.012, y, -0.62], [0.012, y, 0.62], 0.02, "couro", CREME, { gasto: 0.6 }, 6);
    K.barra([-0.035, 0.735, -0.66], [-0.035, 0.735, 0.66], 0.058, "madeira", "#a65f30", { gasto: 1, sob: "#efc894", vz: [0.8, 0.12] }, 12); });
  // barra de segurança, manguito de borracha, trinco com pino, corrente e bolinha
  K.barra([0.52, -1.12, -0.66], [0.52, -1.12, 0.66], 0.04, "inox", "#d5dae2", { mancha: 1 }, 12); for (const z of [-0.31, 0.31]) K.barra([0.52, -1.12, z - 0.17], [0.52, -1.12, z + 0.17], 0.062, "borracha", "#3a3440", { gasto: 1, sob: "#8a8390" }, 12);
  for (const z of [-0.7, 0.7]) K.tubo([[0.24, -1.23, z], [0.4, -1.17, z], [0.52, -1.12, z]], 0.032, "inox", "#d5dae2", { mancha: 1 }, 10, 8);
  K.cx([0.13, 0.17, 0.012], [0.4, -1.32, 0.686], "ferro", FERRO, {}, [0, 0, 0.1], 0.004).barra([0.34, -1.3, 0.705], [0.5, -1.285, 0.705], 0.026, "aluminio", ACO, { gasto: 1 }).bola([0.335, -1.3, 0.72], 0.052, "plasticoBrilho", "#d9423a", { gasto: 1 }, 14);
  if (!longe) { for (const x of [0.375, 0.43]) K.cx([0.022, 0.05, 0.034], [x, -1.296, 0.703], "ferro", "#5b6070", {}, [0, 0, 0.1], 0.004); for (const [x, y] of [[0.36, -1.385], [0.45, -1.375]]) K.g(rebite(), "aluminio", ACO, { p: [x, y, 0.692], s: 0.018 }); for (let i = 0; i < 9; i++) { const u = i / 8; K.g(geo("relo", () => { const g = new THREE.TorusGeometry(0.5, 0.17, 5, 10); g.scale(0.7, 1, 1); return g; }), "aluminio", ACO, { p: [0.36 + 0.13 * u, -1.34 - 0.1 * Math.sin(PI * u), 0.712], r: [0, i % 2 ? PI / 2 : 0, 1.1 - 2.2 * u + PI / 2], s: 0.026 }); } }
  // teto: três cavernas de ferro, terças, lona em faixas que cede entre elas, saia de bicos com pompom
  const rib = (z: number): V3[] => Array.from({ length: 11 }, (_, i) => { const x = mix(-MX, MX, i / 10); return [x, yLona(x) - 0.012, z] as V3; }); for (const z of [-0.72, 0, 0.72]) K.tubo(rib(z), 0.024, "metalPintado", CREME, FE, longe ? 12 : 24, 6); for (const [x, y] of [[-MX, yLona(MX) - 0.01], [0, 0.31], [MX, yLona(MX) - 0.01]]) K.barra([x, y, -0.74], [x, y, 0.74], 0.022, "metalPintado", CREME, FE, 6);
  const NF = 7, wf = 1.52 / NF, zona = (z: number) => Math.abs(Math.sin((PI * z) / 0.72)); for (let f = 0; f < NF; f++) K.g(superficie(`rlona${f}|${longe}`, (u, v) => { const x = mix(-MX - 0.012, MX + 0.012, u), z = -0.76 + (f + v) * wf; return [x, yLona(x) + 0.008 - 0.03 * zona(z) * (0.4 + 0.6 * Math.abs(Math.sin(u * PI))) + 0.004 * Math.sin(u * 17 + f), z]; }, longe ? 10 : 20, 2, 0.005), "algodao", f % 2 ? CREME : "*", {}, { gasto: 0.3, varia: 0.2, mancha: 0.6, eixo: 0 });
  const h = 0.15; for (const s of [-1, 1]) { const n = 8, w = (2 * MX) / n; for (let i = 0; i < n; i++) { const x = -MX + (i + 0.5) * w, dy = (yLona(x + w / 2) - yLona(x - w / 2)) / w, a = Math.atan(dy); K.g(bicoG(w / Math.cos(a) + 0.002, h, i), "algodao", i % 2 ? CREME : "*", { p: [x, (yLona(x + w / 2) + yLona(x - w / 2)) / 2 + 0.014, s * 0.764], r: [0, 0, a * 0.96] }, { varia: 0.2, mancha: 0.6 }); if (!longe && i) { const X = -MX + i * w; K.bola([X, yLona(X) - h * 0.54, s * 0.766], 0.036, "toalha", "#f6c24a", {}, 9); } }
    for (let i = 0; i < NF; i++) { K.g(bicoG(wf + 0.002, h, i + 9), "algodao", i % 2 ? CREME : "*", { p: [s * (MX + 0.014), yLona(MX) + 0.01, -0.76 + (i + 0.5) * wf], r: [0, (s * PI) / 2, 0] }, { varia: 0.2, mancha: 0.6 }); if (!longe && i) K.bola([s * (MX + 0.016), yLona(MX) - h * 0.55, -0.76 + i * wf], 0.036, "toalha", "#f6c24a", {}, 9); } }
  // soquete da lâmpada do teto
  K.barra([0, 0.3, 0.2], [0, 0.18, 0.2], 0.05, "latao", LATAO, {}, 10);
});
/** a marca de quem já andou em cada gôndola (número da gôndola, 0..13) */
const Marca: React.FC<{ n: number; t: number }> = ({ n, t }) => { switch (n % 14) {
  case 0: return <><P geo={almofada([0.44, 0.05, 0.42], 0.8, 4)} m="toalha" c="#5fb7c4" p={[-0.2, -1.475, 0.31]} r={[0, 0.2, 0.03]} /><P geo={torno([[0, 0], [0.07, 0], [0.085, 0.045], [0.075, 0.045], [0.06, 0.012], [0, 0.012]], 24)} m="louca" c="#f4efe4" p={[0.34, -1.958, 0.46]} />{[0, 1, 2, 3].map((i) => <P key={i} geo={cx([0.004, 0.15 + 0.03 * (i % 2), 0.003], 0.001)} m="madeiraCrua" c="#e8c79a" p={[-0.36 + i * 0.022, -1.33 - 0.01 * i, 0.6785]} r={[0, 0, -0.16 - 0.03 * i]} />)}</>; // a cama e o pratinho do gato, o arranhado
  case 3: return <P geo={superficie("rremendo", (u, v) => { const x = 0.1 + 0.32 * u, z = 0.12 + 0.3 * v; return [x, yLona(x) + 0.016 - 0.03 * Math.abs(Math.sin((PI * z) / 0.72)), z + 0.02 * u]; }, 8, 6, 0.006)} m="algodao" c="#ffffff" o={{ map: xadrez() }} />;
  case 5: return <group position={[0.52, -1.1, 0.02]}><P geo={tuboG([[0, 0, 0], [0.03, 0.05, 0.01], [0.09, -0.12, 0.02], [0.08, -0.4, 0.0]], 0.006, 24, 5)} m="algodao" c="#fff6e6" /><group position={[0.08, -0.42, 0]} rotation={[0.1 * Math.sin(t * 1.4), 0, 0.12 * Math.sin(t * 1.1)]}><P geo={torno([[0, 0], [0.012, 0], [0.016, -0.02], [0.05, -0.07], [0.062, -0.12], [0.045, -0.165], [0, -0.18]].reverse() as P2[], 20, 0.02)} m="borracha" c="#e0457a" o={{ vz: [0.3, 0.3], varia: 0.2 }} /></group></group>; // balão murcho que ficou amarrado
  case 6: return <><P geo={cx([0.026, 0.142, 1.3], 0.007)} m="madeiraCrua" c="#e3bd85" p={[-0.683, -1.2, 0]} r={[0, 0, TILT]} o={{ eixo: 2 }} /></>; // tábua nova no encosto
  case 8: return <group position={[0.18, -1.36, 0.6775]} rotation={[0, 0, 0.12]}><P geo={geo("rcor", () => { const L: V3[] = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * TAU; return [0.0036 * 16 * Math.sin(a) ** 3, 0.0036 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)), 0] as V3; }); return tuboG(L, 0.006, 60, 5, true); })} m="madeiraCrua" c="#ecca9a" />{[-0.02, 0.018].map((x, i) => <P key={i} geo={cx([0.005, 0.034, 0.004], 0.001)} m="madeiraCrua" c="#ecca9a" p={[x, 0.004 * i, 0]} r={[0, 0, 0.1 * i]} />)}</group>; // coração a canivete com dois risquinhos
  case 10: return <group position={[0.52, -1.14, -0.02]}><P geo={superficie("rcachecol", (u, v) => [0.036 * Math.sin(u * 0.7 + v * 5) * v + (u - 0.5) * 0.02, 0.05 - 0.55 * v, (u - 0.5) * 0.13 * (1 - 0.15 * v)], 6, 22, 0.012)} m="malha" c="#36a0a8" r={[0, 0, 0.05 * Math.sin(t * 1.3)]} /><P geo={tuboG([[0, 0.03, -0.05], [0.045, 0.0, -0.02], [0, -0.03, 0.03], [-0.045, 0.0, 0.05], [0, 0.034, 0.02]], 0.05, 30, 8)} m="malha" c="#36a0a8" /></group>; // cachecol esquecido
  default: return n % 2 ? <P geo={superficie(`rfita${n % 3}`, (u, v) => { const x = -0.33 + 0.2 * u + 0.05 * (n % 3), z = -0.42 + 0.26 * v; return [x, -1.488 + 0.03 * x + 0.004 * Math.sin(u * 9), z + 0.05 * u]; }, 6, 6, 0.004)} m="plastico" c="#b9bcc4" o={{ varia: 0.2 }} /> : null; // fita no rasgo
} };
const xadrez = () => tela("rxadrez", 128, 128, (g) => { g.fillStyle = "#f7ead2"; g.fillRect(0, 0, 128, 128); g.globalAlpha = 0.55; g.fillStyle = "#3b86c9"; for (let i = 0; i < 128; i += 32) { g.fillRect(i, 0, 16, 128); g.fillRect(0, i, 128, 16); } g.globalAlpha = 1; g.strokeStyle = "#c0392f"; g.lineWidth = 4; g.setLineDash([9, 7]); g.strokeRect(5, 5, 118, 118); });
const PlacaN: React.FC<{ n: number }> = ({ n }) => <>{[-1, 1].map((s) => <P key={s} geo={geo("rface", () => new THREE.CircleGeometry(0.5, 36))} m="esmalte" c="#ffffff" p={[-0.1, -1.5, s * 0.6895]} r={[0, s > 0 ? 0 : PI, 0]} s={[0.262, 0.19, 1]} o={{ map: placaT(n + 1), gasto: 0.3 }} sh={false} />)}</>;
/** `n` = número da gôndola (0..13: a cor, a placa e a marca saem dele) · `bal` = balanço em rad (padrão: o da cidade) · `barra`: nada a mover, a barra é fixa · filhos entram no referencial do pino */
export const Gondola: React.FC<{ n?: number; cor?: string; t: number; bal?: number; longe?: boolean; acende?: number; p?: V3; ry?: number; children?: React.ReactNode }> = ({ n = 0, cor, t, bal, longe = false, acende = 1, p, ry = 0, children }) => (<group position={p} rotation={[0, ry, 0]}><group rotation={[0, 0, bal ?? balancoRoda(n, t)]}><Kits k={kitGondola(longe)} cor={cor ?? CORES_G[n % 6]} /><PlacaN n={n} />{longe ? null : <Marca n={n} t={t} />}<P geo={bulbo()} m={luzM(acende)} p={[0, 0.2, 0.2]} s={0.11} sh={false} traco={false} />{acende > 0.02 ? <mesh geometry={plano()} material={brilhoM()} position={[0, 0.12, 0.2]} scale={0.6} /> : null}{children}</group></group>);
/** as 14 gôndolas nos seus pinos, desenhadas de uma vez. `quem(i)` senta gente (referencial do pino) */
export const Gondolas: React.FC<{ t: number; ang?: number; longe?: boolean; acende?: number; quem?: (i: number) => React.ReactNode }> = ({ t, ang, longe = false, acende = 1, quem }) => { const L = Array.from({ length: NG }, (_, i) => ({ i, p: pinoRoda(i, t, ang), b: balancoRoda(i, t) })), ms: Ms = L.map(({ i, p, b }) => [p, [0, 0, b], 1, CORES_G[i % 6]]), luz = (y: number, s: number): Ms => L.map(({ p, b }) => [[p[0] - Math.sin(b) * y, p[1] + Math.cos(b) * y, 0.2], [0, 0, b], s]);
  return (<><Kits k={kitGondola(longe)} ms={ms} /><Copias geo={bulbo()} ms={luz(0.2, longe ? 0.17 : 0.11)} m={luzM(acende)} sh={false} rs={false} />{acende > 0.02 ? <Copias geo={plano()} ms={luz(0.12, longe ? 1 : 0.6)} m={brilhoM()} sh={false} rs={false} /> : null}{longe && !quem ? null : L.map(({ i, p, b }) => <group key={i} position={p} rotation={[0, 0, b]}>{longe ? null : <><PlacaN n={i} /><Marca n={i} t={t} /></>}{quem?.(i)}</group>)}</>); };

// ====================================================================================================
// 2. O ARO: dois anéis de treliça, raios em escada, tirante com esticador, cubo com estrela, polia, correia e motor. Origem no eixo
// ====================================================================================================
const pol = (a: number, r: number, z = 0): V3 => [r * Math.cos(a), r * Math.sin(a), z];
const RT = 9.5; // corda de dentro da treliça
/** um setor de um lado: o raio está no ângulo 0, z = 0 é o plano do anel, +z é para fora */
const kitSetor = (longe: boolean) => kit(`setor|${longe}`, (K) => { const T = TINTA, h = SET / 2;
  // raio em escada: dois montantes e a renda; a ponta vermelha segura o pino
  for (const s of [-1, 1]) K.ripa([1.05, s * 0.105, 0], [RT + 0.55, s * 0.075, 0], 0.036, 0.07, "metalPintado", CREME, T); const n = longe ? 14 : 26; for (let i = 0; i < n; i++) { const a = mix(1.25, RT, i / n), b = mix(1.25, RT, (i + 1) / n), s = i % 2 ? 1 : -1; K.ripa([a, s * 0.1, 0], [b, -s * 0.1, 0], 0.026, 0.012, "metalPintado", CREME, T); }
  K.g(chapa([[RT + 0.25, -0.15], [R + 0.1, -0.12], [RC + 0.1, -0.075], [RC + 0.16, 0], [RC + 0.1, 0.075], [R + 0.1, 0.12], [RT + 0.25, 0.15]], 0.045, 0.008, 0.05), "metalPintado", VERM, { p: [0, 0, 0.02] }, T);
  // renda da treliça do aro
  const m = 8; for (let i = 0; i < m; i++) { const A = pol((i / m) * SET, i % 2 ? RT : R), B = pol(((i + 1) / m) * SET, i % 2 ? R : RT); K.ripa(A, B, 0.05, 0.018, "metalPintado", AMARELO, T); }
  // mãos-francesas do anel do meio ao aro, e tirantes cruzados com esticador
  for (const s of [-1, 1]) { K.ripa(pol(s * h, RI, 0.02), pol(s * 0.02, RT, 0.02), 0.06, 0.02, "metalPintado", AMARELO, T); const A = pol(-s * 0.75, 1.16, s * 0.02 - 0.05), B = pol(s * h, RT, s * 0.02 - 0.05); K.barra(A, B, 0.024, "aluminio", ACO, { gasto: 1, mancha: 1 }, 6);
    if (!longe) { const q = (u: number): V3 => [mix(A[0], B[0], u), mix(A[1], B[1], u), A[2]], E = entre(q(0.42), q(0.465), [0, 0, 1]); K.em(E.m, () => { const L = E.L; for (const x of [-0.034, 0.034]) K.cx([0.018, L, 0.024], [x, L / 2, 0], "ferro", FERRO, { eixo: 1 }); for (const y of [0, L]) K.cx([0.092, 0.05, 0.04], [0, y, 0], "ferro", FERRO, {}, [0, 0, 0], 0.01).barra([0, y - 0.05, 0], [0, y + 0.05, 0], 0.045, "aluminio", ACO, {}, 6); }); } }
  // chapa de nó no raio e emenda no meio do setor
  K.g(chapa([[RT - 0.16, -0.12], [RT + 0.1, -0.3], [R - 0.1, -0.3], [R - 0.1, 0.3], [RT + 0.1, 0.3], [RT - 0.16, 0.12]], 0.014, 0.003, 0.03), "metalPintado", AMARELO, { p: [0, 0, 0.05] }, T); K.g(cx([0.12, 0.42, 0.016], 0.004), "metalPintado", AMARELO, { p: pol(h, R, 0.078), r: [0, 0, h] }, T).g(cx([0.2, 0.3, 0.014], 0.004), "metalPintado", ROSA, { p: [RI, 0, 0.055] }, T);
  if (!longe) { for (const [x, y] of [[RT + 0.02, -0.2], [RT + 0.02, 0.2], [R - 0.18, -0.24], [R - 0.18, 0.24], [RT + 0.3, -0.24], [RT + 0.3, 0.24], [RT - 0.08, 0], [RT + 0.17, 0]]) K.g(rebite(), "metalPintado", AMARELO, { p: [x, y, 0.057], s: 0.044 }, T); K.em({ p: pol(h, R, 0.086), r: [0, 0, h] }, () => { for (const y of [-0.17, -0.1, 0.1, 0.17]) K.g(sext(), "ferro", FERRO, { p: [0, y, 0], r: [0, 0, y * 40], s: 0.05 }); }); for (const [x, y] of [[-0.07, -0.11], [0.07, -0.11], [-0.07, 0.11], [0.07, 0.11]]) K.g(sext(), "ferro", FERRO, { p: [RI + x, y, 0.062], r: [0, 0, y * 30], s: 0.036 }); K.g(sext(), "aluminio", ACO, { p: [RC, 0, 0.046], s: 0.1 }, { mancha: 1 }).bola([RC - 0.02, -0.075, 0.05], [0.04, 0.09, 0.02], "plasticoBrilho", "#2b211c", { vz: [1, 0.08], gasto: 0 }, 9); }
});
const ret = (r: number, a: number, z: number, b: number): P2[] => [[r - a, z - b], [r + a, z - b], [r + a, z + b], [r - a, z + b]];
/** o que é inteiro em cada lado: três anéis, flange do cubo com parafuso, estrela */
const kitLado = (longe: boolean) => kit(`lado|${longe}`, (K) => { const S = longe ? 84 : 168; K.g(anel(ret(R, 0.055, 0, 0.075), S, 0.012), "metalPintado", AMARELO, {}, TINTA).g(anel(ret(RT, 0.035, 0, 0.055), S, 0.01), "metalPintado", AMARELO, {}, TINTA).g(anel(ret(RI, 0.04, 0, 0.05), S, 0.01), "metalPintado", ROSA, {}, TINTA);
  K.g(anel([[0.3, 0.03], [0.3, -0.06], [1.32, -0.06], [1.32, 0.05], [1.22, 0.05], [1.18, 0.03]], 72, 0.012), "metalPintado", VERM, {}, TINTA).g(chapa(estrela(1.0, 0.46), 0.05, 0.012, 0.03, [roda2(28, 0.26)]), "metalPintado", AMARELO, { p: [0, 0, 0.07], r: [0, 0, 0.14] }, TINTA).g(anel([[0.2, 0.0], [0.4, 0.0], [0.36, 0.13], [0.2, 0.16]], 40, 0.02), "ferro", FERRO, {}, {});
  for (let i = 0; i < NG; i++) { const a = i * SET; K.g(sext(), "ferro", FERRO, { p: pol(a, 1.1, 0.035), r: [0, 0, i], s: 0.09 }); if (!longe) K.g(rebite(), "metalPintado", AMARELO, { p: pol(a + 0.14, 0.33 + 0.02 * (i % 2), 0.095), s: 0.04 }, TINTA); } });
/** o que atravessa de um lado ao outro (z = 0 no meio): pinos, travessas, tambor, eixo, polia */
const kitMeio = (longe: boolean) => kit(`meio|${longe}`, (K) => { for (let i = 0; i < NG; i++) { const a = i * SET, h = a + SET / 2; K.barra(pol(a, RC, -1.08), pol(a, RC, 1.08), 0.07, "aluminio", ACO, { gasto: 1, mancha: 1 }, 12).barra(pol(h, R, -0.95), pol(h, R, 0.95), 0.075, "metalPintado", AMARELO, TINTA).barra(pol(a, RI, -0.95), pol(a, RI, 0.95), 0.06, "metalPintado", ROSA, TINTA); if (!longe) K.barra(pol(h, R, i % 2 ? -0.9 : 0.9), pol(a, RI, i % 2 ? 0.9 : -0.9), 0.02, "aluminio", ACO, {}, 5); }
  K.g(anel([[0.12, -0.95], [0.62, -0.95], [0.46, -0.75], [0.42, 0], [0.46, 0.75], [0.62, 0.95], [0.12, 0.95]], 40, 0.06), "metalPintado", VERM, {}, TINTA); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; K.ripa(pol(a, 0.62, -0.88), pol(a, 0.62, 0.88), 0.24, 0.03, "metalPintado", VERM, TINTA, pol(a + PI / 2, 1)); }
  K.barra([0, 0, -2.3], [0, 0, 2.3], 0.28, "inox", "#aeb4c0", { mancha: 1, gasto: 1 }, 24);
  // polia de seis braços
  K.em({ p: [0, 0, 1.42] }, () => { K.g(anel([[0.56, -0.07], [0.66, -0.07], [0.66, -0.045], [0.615, -0.03], [0.615, 0.03], [0.66, 0.045], [0.66, 0.07], [0.56, 0.07]], 60, 0.006), "metalPintado", "#3f7f6c", {}, TINTA).g(anel([[0.13, -0.09], [0.22, -0.09], [0.22, 0.09], [0.13, 0.09]], 28, 0.01), "ferro", FERRO); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; K.ripa(pol(a, 0.2), pol(a, 0.58), 0.09, 0.03, "metalPintado", "#3f7f6c", TINTA); } }); });
const MOT: V3 = [0.16, -2.2, 1.42], CORREIA: P2[] = (() => { const r1 = 0.62, r2 = 0.16, dx = MOT[0], dy = MOT[1], D = Math.hypot(dx, dy), b = Math.atan2(dy, dx), g = Math.acos((r1 - r2) / D), L: P2[] = []; for (let i = 0; i <= 28; i++) { const a = mix(b + g, b - g + TAU, i / 28); L.push([r1 * Math.cos(a), r1 * Math.sin(a)]); } for (let i = 0; i <= 14; i++) { const a = mix(b - g, b + g, i / 14); L.push([dx + r2 * Math.cos(a), dy + r2 * Math.sin(a)]); } return L; })();
/** parado: a correia, o motor na bandeja entre as pernas */
const kitMotor = (longe: boolean) => kit(`motor|${longe}`, (K) => { K.g(varre("rcorreia", CORREIA, [[0, -0.03], [0.014, -0.03], [0.014, 0.03], [0, 0.03]]).clone(), "couro", "#6a4128", { p: [0, 0, 1.42] }, { gasto: 1 });
  const y = MOT[1] - 0.36, V = "#4c9a78"; K.cx([2.5, 0.09, 0.09], [0, y - 0.09, 2.06], "metalPintado", AZUL, TINTA).cx([2.3, 0.09, 0.09], [0, y - 0.09, 1.55], "metalPintado", AZUL, TINTA).cx([1.0, 0.03, 0.72], [0.1, y - 0.03, 1.8], "madeira", "#a56a3c", { gasto: 1 });
  K.em({ p: [MOT[0], MOT[1], 1.78] }, () => { K.g(anel([[0.02, -0.24], [0.2, -0.24], [0.25, -0.2], [0.25, 0.2], [0.2, 0.26], [0.02, 0.26]], 28, 0.03), "metalPintado", V, {}, TINTA); if (!longe) for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; K.ripa(pol(a, 0.265, -0.18), pol(a, 0.265, 0.18), 0.05, 0.014, "metalPintado", V, TINTA, pol(a + PI / 2, 1)); } K.cx([0.5, 0.05, 0.4], [0, -0.31, 0], "metalPintado", V, TINTA).cx([0.34, 0.1, 0.3], [0, -0.26, 0], "metalPintado", V, TINTA).cx([0.18, 0.13, 0.17], [0.16, 0.26, 0], "metalPintado", V, TINTA, [0, 0, -0.5]).barra([0, 0, -0.44], [0, 0, 0], 0.05, "aluminio", ACO); for (const [x, z] of [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]]) K.g(sext(), "ferro", FERRO, { p: [x, -0.285, z], r: [-PI / 2, 0, 0], s: 0.045 }); K.tubo([[0.2, 0.3, 0.05], [0.4, 0.34, 0.1], [0.62, 0.05, 0.25], [0.9, -0.3, 0.3]], 0.03, "borracha", "#2f2b36", {}, 24, 6); }); });
/** aro inteiro, sem gôndola. `ang` = giro (padrão: o da cidade, com um raio em cada gôndola). `motor` = desenha motor e correia */
export const RodaAro: React.FC<{ t: number; ang?: number; longe?: boolean; acende?: number; seed?: number; motor?: boolean }> = ({ t, ang = anguloRoda(0, t), longe = false, acende = 1, seed = 5, motor = true }) => { const S = Array.from({ length: NG }, (_, i) => i * SET), set: Ms = [...S.map((a) => [[0, 0, ZA], [0, 0, a]] as Ms[0]), ...S.map((a) => [[0, 0, -ZA], [0, PI, a]] as Ms[0])], lados: Ms = [[[0, 0, ZA]], [[0, 0, -ZA], [0, PI, 0]]];
  const fora = Array.from({ length: longe ? 42 : 56 }, (_, i) => { const n = longe ? 42 : 56, a = ((i + 0.5) / n) * TAU; return [R * Math.cos(a), R * Math.sin(a), 0] as [number, number, number]; }), dentro = [...S.flatMap((a) => [...(longe ? [3, 5.2] : [2.4, 3.8, 5.2, 6.5, 8.5]).map((r) => [r * Math.cos(a), r * Math.sin(a), 0]), [RI * Math.cos(a + SET / 2), RI * Math.sin(a + SET / 2), 0], [1.27 * Math.cos(a + SET / 2), 1.27 * Math.sin(a + SET / 2), 0]])] as [number, number, number][], [ex, ey] = aoLongo(CORREIA, 1, 0.014, (((ang * 0.62) / 5.9) % 1 + 1) % 1)[0];
  return (<><group rotation={[0, 0, ang]}><Kits k={kitSetor(longe)} ms={set} /><Kits k={kitLado(longe)} ms={lados} /><Kits k={kitMeio(longe)} />{[0, PI].map((r) => <group key={r} rotation={[0, r, 0]}><Lampadas pts={fora} z={ZA + 0.1} d={longe ? 0.26 : 0.15} t={t} seed={seed + r} acende={acende} /><Lampadas pts={dentro} z={ZA + 0.07} d={longe ? 0.2 : 0.11} t={t * 0.7} seed={seed + 2 + r} acende={acende} /></group>)}</group>
    {motor ? <><Kits k={kitMotor(longe)} /><group position={[MOT[0], MOT[1], MOT[2]]} rotation={[0, 0, (ang * 0.62) / 0.16]}><P geo={anel([[0.03, -0.06], [0.18, -0.06], [0.155, -0.03], [0.155, 0.03], [0.18, 0.06], [0.03, 0.06]], 28, 0.006)} m="ferro" c={FERRO} /><P geo={cx([0.05, 0.3, 0.02])} m="aluminio" c={ACO} p={[0, 0, -0.06]} /></group>{longe ? null : <P geo={cx([0.05, 0.02, 0.05], 0.004)} m="aluminio" c={ACO} p={[ex, ey, 1.42]} />}</> : null}</>); };
