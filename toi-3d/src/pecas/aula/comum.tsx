// O QUE AS PEÇAS DA SALA DE AULA dividem: perfil de madeira, decalque (sujeira, dedo, giz), ruído, giz de cera, pelo.
// Nada daqui lê `v4/lugar-sala` ao carregar (só durante o render): a casca de lá chama as peças novas daqui, e o ciclo de importação não pode travar.
import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { P, PP, geo, junta, macio } from "../formas";

export type X2 = CanvasRenderingContext2D;
export type P2 = [number, number];
export const g2 = (g: G) => g as unknown as X2;
/** cores da sala: as de hoje */
export const COR = { lambri: "#6fc3b4", sulco: "#57a899", friso: "#fff8e6", rodape: "#4c9a8b", papel: "#ffe9bd", bolinha: "#ffdc9e", madeira: "#c98a4c", madeiraEsc: "#a86c36", madeiraClara: "#e3a052", caixilho: "#fff3da", teto: "#fff4dc", porta: "#4aa3df", batente: "#ff9f6e" };

const h2 = (i: number, j: number) => rnd(i * 1.37 + j * 57.13 + 11.7);
/** ruído suave 0..1 em duas dimensões, com três oitavas */
export const rui = (x: number, y: number, s = 0) => { let v = 0, a = 0.5, X = x + s * 13.1, Y = y + s * 7.7; for (let o = 0; o < 3; o++) { const i = Math.floor(X), j = Math.floor(Y), u = X - i, w = Y - j, p = u * u * (3 - 2 * u), q = w * w * (3 - 2 * w); v += a * mix(mix(h2(i, j), h2(i + 1, j), p), mix(h2(i, j + 1), h2(i + 1, j + 1), p), q); a *= 0.5; X *= 2.03; Y *= 2.03; } return v / 0.875; };

/** ladrilho de grão (alfa em ruído) para giz e giz de cera: come o traço onde o papel ou a ardósia são fundos */
const lad = new Map<string, HTMLCanvasElement>();
const ladrilho = (k: string, f: (x: number, y: number) => number) => { let c = lad.get(k); if (!c) { c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!, d = x.createImageData(256, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { d.data[(j * 256 + i) * 4 + 3] = 255 * cl(f(i, j)); } x.putImageData(d, 0, 0); lad.set(k, c); } return c; };
/** fura o que já foi pintado no canvas com grão fino. `f` = força 0..1, `esc` = pixels por grão */
export const granula = (x: X2, f = 0.6, esc = 1, sem = 0) => { const c = ladrilho("grao", (i, j) => sm(0.34, 0.72, 0.55 * h2(i, j) + 0.45 * h2(Math.floor(i / 2) + 300, Math.floor(j / 2)))); x.save(); x.setTransform(esc, 0, 0, esc, sem * 17, sem * 31); x.globalCompositeOperation = "destination-out"; x.globalAlpha = f; x.fillStyle = x.createPattern(c, "repeat")!; x.fillRect(-600, -600, 9000 / esc, 9000 / esc); x.restore(); };

/** perfil comprido ao longo de x: `pts` = contorno fechado [y, z]; `mitra` = quanto a ponta anda por metro de y (1 = 45°) */
export const perfilado = (k: string, L: number, pts: P2[], o: { mitra?: number; rd?: number; ch?: number } = {}) => geo(`pf${k}|${L}|${JSON.stringify(o)}`, () => { const { mitra = 0, rd = 0.004, ch = 0.003 } = o; let q = macio(pts, rd, 4, true); let A = 0; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; A += a[0] * b[1] - b[0] * a[1]; }); if (A < 0) q = q.slice().reverse(); const N = q.length, cy = q.reduce((s, a) => s + a[0], 0) / N, cz = q.reduce((s, a) => s + a[1], 0) / N;
  const S: { x: (y: number) => number; k: number }[] = mitra ? [{ x: (y) => -(L / 2 + mitra * y), k: 1 }, { x: (y) => L / 2 + mitra * y, k: 1 }] : [{ x: () => -L / 2, k: 0 }, { x: () => -L / 2 + ch, k: 1 }, { x: () => L / 2 - ch, k: 1 }, { x: () => L / 2, k: 0 }];
  const enc = (a: P2, kk: number): P2 => { if (kk) return a; const l = Math.hypot(a[0] - cy, a[1] - cz) || 1, f = 1 - ch / Math.max(l, ch * 2); return [cy + (a[0] - cy) * f, cz + (a[1] - cz) * f]; };
  const pos: number[] = [], ix: number[] = []; for (const s of S) for (const a of q) { const b = enc(a, s.k); pos.push(s.x(a[0]), b[0], b[1]); } for (let s = 0; s < S.length - 1; s++) for (let i = 0; i < N; i++) { const a = s * N + i, b = s * N + ((i + 1) % N), c = a + N, d = b + N; ix.push(a, b, c, b, d, c); }
  const tri = THREE.ShapeUtils.triangulateShape(q.map(([a, b]) => new THREE.Vector2(a, b)), []); for (const [s, dir] of [[0, -1], [S.length - 1, 1]] as const) { const b0 = pos.length / 3; for (const a of q) { const b = enc(a, S[s].k); pos.push(S[s].x(a[0]), b[0], b[1]); } for (const [a, b, c] of tri) dir > 0 ? ix.push(b0 + a, b0 + b, b0 + c) : ix.push(b0 + c, b0 + b, b0 + a); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); return g; });

/** as quatro réguas de uma moldura em volta de um vão w × h (a régua cresce para fora), com meia-esquadria e um fio de junta */
export const Moldura: React.FC<{ k: string; w: number; h: number; pts: P2[]; rd?: number; junta?: number } & Omit<PP, "s" | "q">> = ({ k, w, h, pts, rd = 0.004, junta: j = 0.0008, o, ...x }) => <>{[[0, h / 2, 0, w], [0, -h / 2, PI, w], [w / 2, 0, -PI / 2, h], [-w / 2, 0, PI / 2, h]].map(([a, b, r, L], i) => <P key={i} geo={perfilado(k, L - 2 * j, pts, { mitra: 1, rd })} p={[a, b, 0]} r={[0, 0, r]} o={{ eixo: 0, sem: 0.13 + i * 0.27, ...o }} {...x} />)}</>;

export const PLANO = new THREE.PlaneGeometry(1, 1);
/** desenho com transparência colado numa superfície (sujeira, dedo, mancha, giz). Fica a 1 mm */
export const Decal: React.FC<{ t: THREE.Texture; s: P2; p?: V3; r?: V3; ordem?: number } & Pick<PP, "m" | "o">> = ({ t, s, p, r, m = "gesso", o, ordem = 2 }) => <P geo={PLANO} s={[s[0], s[1], 1]} p={p} r={r} m={m} o={{ map: t, op: 1, gasto: 0, lasca: 0, varia: 0, mancha: 0, cf: 0.1, nf: 0.15, ...o }} sh={false} ordem={ordem} />;

/** a marca de cinco dedos e a palma (giz, poeira, tinta): mão aberta, sempre inteira */
export const maoT = (k: string, cor: string, forca = 0.5) => desenho(`pc-mao-${k}`, 0.13, 0.14, 1800, (g) => { const x = g2(g); x.fillStyle = cor; x.globalAlpha = forca; x.filter = "blur(2px)"; x.beginPath(); x.ellipse(0, 0.03, 0.031, 0.028, 0, 0, 7); x.fill(); for (const [a, b, r, l] of [[-0.03, -0.012, -0.32, 0.017], [-0.011, -0.026, -0.1, 0.02], [0.01, -0.027, 0.08, 0.02], [0.029, -0.016, 0.28, 0.017], [-0.046, 0.026, -0.95, 0.015]]) { x.beginPath(); x.ellipse(a, b, 0.0075, l, r, 0, 7); x.fill(); } x.filter = "none"; granula(x, 0.55, 2); }, 512);

/** tufo de pelo: `n` fios finos, curvos, de raiz junta. Cresce para +y */
export const tufo = (k: string, n: number, L: number, d = 0.0012, abre = 0.5) => geo(`tufo${k}|${n}|${L}|${d}|${abre}`, () => junta(Array.from({ length: n }, (_, i) => { const a = rnd(i * 3 + 1) * 2 * PI, ab = abre * (0.25 + rnd(i * 5 + 2)), l = L * (0.45 + 0.55 * rnd(i * 7 + 3)), cu = (rnd(i * 11) - 0.3) * 2.2, b0 = L * 0.1; const pt = (u: number) => { const s = ab * u + cu * u * u * 0.6; return new THREE.Vector3(b0 * Math.cos(a) * (rnd(i) - 0.5) + l * u * Math.sin(s) * Math.cos(a), l * u * Math.cos(s * 0.9), b0 * Math.sin(a) * (rnd(i + 9) - 0.5) + l * u * Math.sin(s) * Math.sin(a)); }; const cv = new THREE.CatmullRomCurve3([0, 0.3, 0.62, 1].map(pt)), g = new THREE.TubeGeometry(cv, 9, d / 2, 5), q = g.attributes.position; for (let j = 0; j <= 9; j++) { const c = cv.getPointAt(j / 9), f = mix(1, 0.15, (j / 9) ** 2); for (let m = 0; m <= 5; m++) { const e = j * 6 + m; q.setXYZ(e, c.x + (q.getX(e) - c.x) * f, c.y + (q.getY(e) - c.y) * f, c.z + (q.getZ(e) - c.z) * f); } } return g; })));
