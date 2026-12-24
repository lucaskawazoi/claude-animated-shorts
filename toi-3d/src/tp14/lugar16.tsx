// CENA 16 do TP14 · segunda de novo: as trinta cadeiras com gente, o bilhete da Duda aberto, o adesivo nas costas dele, o professor de xícara cheia, o ninho no teto, o bebê na janela.
import React from "react";
import * as THREE from "three";
import type { Cam, Ctx } from "../v4/palco";
import { Def, F, Pose, PoseP, World, seq, solve, viva } from "../v4/atuar";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, Seg, Traco, desenho } from "../v4/malha";
import type { G } from "../paint";
import { P0, W, both, loc, olha } from "../v4/util-l2";
import { NaMao } from "../pecas/arte";
import { Caixa, Cano, Copias, P, Torno, geo, superficie } from "../pecas/formas";
import { ColherNova } from "../pecas/comida/talher";
import { Xicara } from "../pecas/comida/servir";
import { FilhoteB, PomboB } from "../pecas/rua/bichos-mais";
import { MochilaPendurada } from "../pecas/aula/detalhes";
import { BebeSentado } from "../pecas/servico/bebe-gente";
import { MaoGigante } from "../v4/mao-gigante";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { GIL } from "../elenco/adultos";
import { GilE, NoraE, Preso, naRoupa, palma } from "../elenco/objetos-adultos";
import { CAIO, POSTURA_RIVAL } from "../elenco/rivais";
import { MAE_BEBE, PADEIRO, PREFEITO } from "../cidade/moradores";
import { BENTO, COLEGAS, quem } from "./salao";
import { BIA, DELA_C } from "./lugar06";
import { CadeiraPano, MOCA, Moca } from "./lugar02";
import { maoFecha } from "./lugar10";
import { AMARELA, Adulto, Gente, L, NaNuca, NasCostas, S } from "./util14";

const DS = THREE.DoubleSide, TAU = PI * 2;

// ---------------- caminho por tempo ----------------
/** curva macia por chaves [segundo, ponto]: passa por todas, na hora de cada uma (colher e câmera do voo 4) */
export const trilho = (t: number, K: [number, V3][]): V3 => { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++;
  const [a, A] = K[i], [b, B] = K[i + 1], h = b - a, u = (t - a) / h, tg = (k: number, j: number) => { if (k === 0 || k === n - 1) return 0; const [p, Pp] = K[k - 1], [q, Q] = K[k], [r, R] = K[k + 1], d1 = (Q[j] - Pp[j]) / (q - p), d2 = (R[j] - Q[j]) / (r - q); return d1 * d2 <= 0 ? (d1 + d2) * 0.2 : (d1 * (r - q) + d2 * (q - p)) / (r - p); };
  return [0, 1, 2].map((j) => { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * A[j] + (u3 - 2 * u2 + u) * h * tg(i, j) + (3 * u2 - 2 * u3) * B[j] + (u3 - u2) * h * tg(i + 1, j); }) as V3; };

// ---------------- bochecha cheia de ar ----------------
const sino = (x: number, s: number) => Math.exp(-((x / s) ** 2));
/** `puff` da pose passa a encher a bochecha de verdade (era só o risco): ele e o Teo, iguais */
const comBochecha = (d: Def): Def => { const f0 = d.pessoa!.forma!; return { ...d, id: d.id, pessoa: { ...d.pessoa!, forma: (x, y, z, p, o) => { f0(x, y, z, p, o); const k = cl(p.puff ?? 0); if (k < 0.01) return; const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), b = 0.17 * k * (sino(az - 0.74, 0.42) + sino(az + 0.74, 0.42)) * sino(el + 0.42, 0.34); o[0] *= 1 + 1.25 * b; o[1] *= 1 + 0.35 * b; o[2] *= 1 + 0.8 * b; } } }; };
export const HEROI16 = comBochecha(HEROI), TEO16 = comBochecha(TEO);
/** a cara de quem enche a bochecha para não contar */
export const CHEIA: PoseP = { ...F.neutro, puff: 1, mo: 0.06, mr: 1, mw: 0.2, mc: 0, blush: 0.55, b0: 0.55, b1: 0.55, o0: 1.08, o1: 1.08 };

// ---------------- o adesivo que tapou o furo ----------------
const estrela = (g: G, r: number, k = 0.52) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, q = i % 2 ? r * k : r; g[i ? "lineTo" : "moveTo"](q * Math.sin(a), -q * Math.cos(a)); } g.closePath(); };
const adesivoT = () => desenho("tp14-adesivo", 1, 1, 420, (g) => { g.lineJoin = g.lineCap = "round"; estrela(g, 0.4, 0.6); g.lineWidth = 0.17; g.strokeStyle = "#2b2440"; g.stroke(); g.lineWidth = 0.12; g.strokeStyle = "#fffdf4"; g.stroke(); g.fillStyle = "#ffcf2e"; g.fill(); g.lineWidth = 0.045; g.strokeStyle = "#ffb01f"; g.stroke(); g.fillStyle = "#ffe48a"; g.beginPath(); g.ellipse(-0.1, -0.13, 0.08, 0.045, -0.6, 0, 7); g.fill();
  g.fillStyle = "#3a2a1c"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.085, 0.0, 0.024, 0.036, 0, 0, 7); g.fill(); } g.lineWidth = 0.022; g.strokeStyle = "#3a2a1c"; g.beginPath(); g.arc(0, 0.055, 0.06, 0.25, PI - 0.25); g.stroke(); g.fillStyle = "rgba(255,120,110,0.75)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.15, 0.07, 0.034, 0.022, 0, 0, 7); g.fill(); } });
/** a estrela com carinha: curva como as costas dele. Origem no meio, frente +z; `s` = lado, em unidades de quem veste */
export const AdesivoEstrela: React.FC<{ p?: V3 | THREE.Vector3; q?: THREE.Quaternion; s?: number; curva?: number; rz?: number }> = ({ p = [0, 0, 0], q, s = 0.36, curva = 1.15, rz = -0.16 }) => <group position={p as any} quaternion={q}><mesh geometry={superficie(`tp14-ades${curva}`, (u, v) => { const x = u - 0.5, y = v - 0.5; return [x, y, -curva * 0.42 * x * x]; }, 16, 8)} rotation={[0, 0, 0]} scale={s} castShadow={false} receiveShadow><meshStandardMaterial map={giraT(rz)} transparent alphaTest={0.4} roughness={0.42} polygonOffset polygonOffsetFactor={-4} side={DS} /></mesh></group>;
const giraT = (() => { const M = new Map<number, THREE.Texture>(); return (rz: number) => { let t = M.get(rz); if (!t) { t = adesivoT().clone(); t.center.set(0.5, 0.5); t.rotation = rz; t.needsUpdate = true; M.set(rz, t); } return t; }; })();
/** ele, livre: a digital da mãe na gola, o adesivo onde era o parafuso, a portinha fechada, nada grudado */
export const Eu16: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; diz?: [number, number]; vida?: number; mao0?: React.ReactNode; mao1?: React.ReactNode }> = ({ c, cam, f, q = 1500, diz, vida = 1, mao0, mao1 }) => <><Gente c={c} cam={cam} d={HEROI16} f={f} seed={1} q={q} diz={diz} vida={vida} mao0={mao0} mao1={mao1} />
  <NasCostas c={c} f={f} d={HEROI16} n={0} parafuso={false} vida={vida} filhos={(j) => { const g = naRoupa(HEROI16, j, 0.47, PI + 0.02, 0.022); return <AdesivoEstrela p={g.p} q={g.q} />; }} /><NaNuca c={c} f={f} d={HEROI16} abre={0} luz={0} vida={vida} /></>;

// ---------------- o bilhete aberto ----------------
type XY = [number, number];
const PW = 0.2, PH = 0.15;
const cera = (g: G, pts: XY[], c: string, w: number, sem = 1, n = 2) => { g.strokeStyle = c; g.lineCap = g.lineJoin = "round"; for (let k = 0; k < n; k++) { g.globalAlpha = 0.72; g.lineWidth = w * (0.85 + 0.3 * rnd(k + sem)); g.beginPath(); pts.forEach(([a, b], i) => { const x = a + (rnd(sem * 7 + i * 3 + k * 13) - 0.5) * w * 0.7, y = b + (rnd(sem * 11 + i * 5 + k * 17) - 0.5) * w * 0.7; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); } g.globalAlpha = 1; };
const roda = (x: number, y: number, rx: number, ry = rx, a0 = 0, a1 = TAU, n = 26): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = mix(a0, a1, i / n); return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
const cheio = (g: G, pts: XY[], c: string) => { g.fillStyle = c; g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); };
/** os dois lado a lado, de mão dada; ao lado, a janela com o sol, riscada. Nenhuma letra */
const bilheteT = () => desenho("tp14-bilhete-duda", PW, PH, 6400, (g) => { g.fillStyle = "#bfe4ff"; g.fillRect(-PW / 2, -PH / 2, PW, PH); const T = "#35304e";
  for (let i = 0; i < 9; i++) cera(g, [[-0.095 + i * 0.013, 0.0585], [-0.088 + i * 0.013, 0.0575]], "#4fb562", 0.0034, i, 1);
  // a janela: moldura, vidro, sol e nuvem
  const X0 = 0.03, X1 = 0.09, Y0 = -0.052, Y1 = 0.03; cheio(g, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], "#eaf8ff"); cheio(g, roda(0.046, -0.037, 0.0085), "#ffd23c"); for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.2; cera(g, [[0.046 + 0.0108 * Math.cos(a), -0.037 + 0.0108 * Math.sin(a)], [0.046 + 0.0145 * Math.cos(a), -0.037 + 0.0145 * Math.sin(a)]], "#f0a81c", 0.0017, i, 1); }
  cheio(g, [...roda(0.071, -0.027, 0.0062, 0.0062, PI, TAU), ...roda(0.079, -0.026, 0.0052, 0.0052, PI, TAU), [0.084, -0.022], [0.064, -0.022]], "#ffffff");
  cera(g, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]], "#a8683a", 0.0042, 3, 3); cera(g, [[0.06, Y0], [0.06, Y1]], "#a8683a", 0.003, 5); cera(g, [[X0, -0.011], [X1, -0.011]], "#a8683a", 0.003, 6); cera(g, [[X0 - 0.005, Y1 + 0.004], [X1 + 0.005, Y1 + 0.004]], "#a8683a", 0.0046, 7);
  // o riscado
  cera(g, [[0.0215, -0.06], [0.0985, 0.041]], "#ff7a1f", 0.0062, 11, 3); cera(g, [[0.0985, -0.0605], [0.0215, 0.0405]], "#ff7a1f", 0.0062, 12, 3);
  // os dois
  const gente = (x: number, camisa: string, cab: () => void) => { const y = 0.056; for (const k of [-1, 1]) cera(g, [[x + k * 0.006, y - 0.017], [x + k * 0.0068, y]], "#3f4f8f", 0.0052, 20 + k); cheio(g, [[x - 0.0125, y - 0.0165], [x + 0.0125, y - 0.0165], [x + 0.0092, y - 0.0445], [x - 0.0092, y - 0.0445]], camisa); cera(g, [[x - 0.0125, y - 0.0165], [x + 0.0125, y - 0.0165], [x + 0.0092, y - 0.0445], [x - 0.0092, y - 0.0445], [x - 0.0125, y - 0.0165]], T, 0.0019, 23); cheio(g, roda(x, y - 0.0625, 0.0205), "#ffffff"); cera(g, roda(x, y - 0.0625, 0.0205), T, 0.0021, 24); cab();
    for (const k of [-1, 1]) { cheio(g, roda(x + k * 0.0074, y - 0.0625, 0.0021, 0.0032), T); cheio(g, roda(x + k * 0.0128, y - 0.0555, 0.0032, 0.0021), "#ff9fb4"); } cera(g, roda(x, y - 0.0585, 0.0075, 0.0062, 0.25, PI - 0.25, 10), T, 0.0021, 25); };
  const A = -0.066, B = -0.0165;
  gente(A, "#1fa58c", () => { cheio(g, [[A - 0.0208, -0.0085], [A - 0.021, -0.0235], [A - 0.0125, -0.0215], [A - 0.007, -0.039], [A - 0.0015, -0.0285], [A + 0.014, -0.045], [A + 0.0105, -0.029], [A + 0.0245, -0.0295], [A + 0.0208, -0.0085], [A + 0.012, -0.0165], [A, -0.012], [A - 0.012, -0.0165]], "#3a3192"); });
  gente(B, "#e8443c", () => { cheio(g, [...roda(B, -0.0065, 0.0222, 0.0215, PI, TAU), [B + 0.0235, 0.0145], [B + 0.0165, 0.0135], [B + 0.0165, -0.0065], [B + 0.004, -0.0185], [B - 0.0125, -0.0065], [B - 0.017, 0.0135], [B - 0.0235, 0.0145]], "#ffc62e"); cera(g, [[B + 0.004, -0.0185], [B - 0.0125, -0.0065]], "#e09a12", 0.0016, 31); });
  cera(g, [[A + 0.0095, 0.0145], [A + 0.0235, 0.026], [B - 0.0095, 0.0145]], T, 0.0032, 33, 3); cera(g, [[A - 0.0095, 0.0145], [A - 0.0195, 0.026]], T, 0.0032, 34, 3); cera(g, [[B + 0.0095, 0.0145], [B + 0.0195, 0.026]], T, 0.0032, 35, 3);
  { const x = (A + B) / 2, y = -0.052, r = 0.0082; g.fillStyle = "#ff6fa3"; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.1, x - r * 0.9, y - r * 1.25, x, y - r * 0.45); g.bezierCurveTo(x + r * 0.9, y - r * 1.25, x + r * 1.7, y - r * 0.1, x, y + r); g.fill(); }
  // o amassado de quem dormiu com ele na mão
  for (let i = 0; i < 26; i++) { const a = rnd(i * 3.1) * TAU, x = (rnd(i) - 0.5) * PW, y = (rnd(i * 7) - 0.5) * PH, l = 0.018 + 0.04 * rnd(i * 5), q: XY[] = [[x, y], [x + l * 0.5 * Math.cos(a), y + l * 0.5 * Math.sin(a) + 0.002], [x + l * Math.cos(a + 0.2), y + l * Math.sin(a + 0.2)]]; g.lineCap = "round"; for (const [d, c, w] of [[0, "rgba(52,96,150,0.22)", 0.0011], [0.0011, "rgba(255,255,255,0.6)", 0.0008]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); q.forEach(([m, n], k) => (k ? g.lineTo(m, n + d) : g.moveTo(m, n + d))); g.stroke(); } } });
/** papel: de bolinha amassada (0) a folha aberta (1), sempre com as dobras */
const folhaG = (k: number, seg = 26) => superficie(`tp14-bd${k.toFixed(3)}`, (u, v) => { const x = (u - 0.5) * PW, y = (v - 0.5) * PH, a = (u * 1.7 + 0.13 * Math.sin(v * 9)) * TAU, b = (v * 0.94 + 0.03) * PI, r = 0.031 * (0.78 + 0.24 * Math.sin(u * 23 + v * 9) * Math.sin(v * 17 - u * 6) + 0.2 * Math.sin(u * 41 + v * 31)), rg = (q: number) => Math.abs(((q % 1) + 1) % 1 - 0.5) * 2, h = 0.0052 * (rg(u * 2.7 + v * 1.3) + rg(v * 3.1 - u * 1.9 + 0.3) + rg(u * 1.1 - v * 4.3)) - 0.008, am = 1 + 2.2 * (1 - k), f = k * k * (3 - 2 * k);
  return [mix(r * 1.25 * Math.sin(b) * Math.cos(a), x * (0.8 + 0.2 * f), f), mix(r * Math.cos(b), y * (0.8 + 0.2 * f), f), mix(r * Math.sin(b) * Math.sin(a), h * am + 0.55 * (1 - f) * x * x * 9 - 0.35 * x * x, f)]; }, seg, 20);
/** o bilhete dela, aberto: desenho para +z, de pé (+y). `abre` 0..1 */
export const PapelDuda: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; abre?: number }> = ({ p, r, q, s = 1, abre = 1 }) => { const g = folhaG(Math.round(cl(abre) * 14) / 14); return <group position={p} {...(q ? { quaternion: q } : { rotation: r })} scale={s}><Traco.Provider value={0.0032}><P geo={g} m="papel" o={{ map: bilheteT(), lado: THREE.FrontSide, gasto: 0 }} traco={0.5} /><P geo={g} m="papel" c={DELA_C} o={{ lado: THREE.BackSide, gasto: 0.1 }} traco={false} /></Traco.Provider></group>; };
/** mão dele de close, segurando a beira do papel: `lado` −1 = a da esquerda da tela */
export const MaoPapel: React.FC<{ lado: 1 | -1; p: V3; q: THREE.Quaternion; s?: number; cot: V3; k?: [number, number, number, number] }> = ({ lado, p, q, s = 0.112, cot, k = [0.7, 0.72, 0.75, 0.55] }) => { const at = (u: number): V3 => [mix(p[0], cot[0], u), mix(p[1], cot[1], u), mix(p[2], cot[2], u)]; return <><MaoGigante pose={maoFecha(k)} p={p} q={q} s={s} lado={lado} semManga semUnha h={0.036} /><Traco.Provider value={0.02 * s}><Seg a={p} b={at(0.3)} r={0.31 * s} r2={0.36 * s} c="#ffffff" /><Seg a={at(0.18)} b={cot} r={0.42 * s} r2={0.5 * s} c="#17a38f" /><Seg a={at(0.17)} b={at(0.25)} r={0.44 * s} c="#0e7a6b" /></Traco.Provider></>; };

// ---------------- a mochila que guardava o lugar ----------------
export const MochilaDuda: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1.15 }) => <group position={p} rotation={r} scale={s}><NaMao><MochilaPendurada c="#ff9fc4" i={1} /></NaMao></group>;

// ---------------- as trinta cadeiras, cada uma com quem segura ----------------
/** x, z, giro (a frente aponta para a mesa), quem, onda (0 = as 2 de terça, 1 = as 9 de quarta, 2 = o resto) */
export type Cad = { x: number; z: number; ry: number; d: Def; onda: 0 | 1 | 2; ad?: "gil" | "nora" | "moca"; dist?: number };
const veste = (d: Def, top: string, topD: string, k = d.k): Def => ({ ...d, top, topD, k }), E = PI / 2;
const PEQ: Def[] = [veste(COLEGAS[4], "#6cc06a", "#3a8a3f", 0.42), veste(COLEGAS[7], "#e07fd0", "#a84a98", 0.44)];
export const TRINTA: Cad[] = [
  { x: -1.74, z: 0.35, ry: E, d: TEO16, onda: 0 }, { x: 1.74, z: 0.35, ry: -E, d: CAIO, onda: 0, dist: 0.56 },
  { x: -0.78, z: 1.52, ry: PI - 0.12, d: LIA, onda: 1 }, { x: 0.78, z: 1.52, ry: PI + 0.12, d: BENTO, onda: 1 }, { x: -1.5, z: 1.66, ry: 2.55, d: PEQ[0], onda: 1 }, { x: 1.5, z: 1.66, ry: -2.55, d: PEQ[1], onda: 1 }, { x: -1.8, z: 1.0, ry: E + 0.12, d: BIA, onda: 1 }, { x: 1.8, z: 1.0, ry: -E - 0.12, d: TURMA[1], onda: 1 }, { x: -1.76, z: -0.3, ry: E - 0.1, d: COLEGAS[8], onda: 1 },
  { x: 1.76, z: -0.3, ry: -E + 0.1, d: GIL, onda: 2, ad: "gil", dist: 0.56 },
  ...([[-2.9, -0.3], [-2.95, 0.35], [-2.9, 1.0], [-2.75, 1.62], [2.9, -0.3], [2.95, 0.35], [2.9, 1.0], [2.75, 1.62]] as [number, number][]).map(([x, z], i): Cad => ({ x, z, ry: x < 0 ? E + 0.05 * i : -E - 0.05 * (i - 4), d: quem(9 + i), onda: 2 })),
  ...([[-1.24, 1], [-0.62, 3], [0, 4], [0.62, 5], [1.24, 6]] as [number, number][]).map(([x, k]): Cad => ({ x, z: -0.98, ry: 0.06 * x, d: COLEGAS[k], onda: 2 })),
  { x: -1.62, z: -2.05, ry: 0.1, d: quem(17), onda: 2 }, { x: -1.08, z: -2.08, ry: 0.05, d: PREFEITO, onda: 2 }, { x: -0.54, z: -2.05, ry: 0, d: MOCA, onda: 2, ad: "moca" }, { x: 0, z: -2.1, ry: 0, d: PADEIRO, onda: 2 }, { x: 0.54, z: -2.05, ry: 0, d: quem(18), onda: 2 }, { x: 1.08, z: -2.08, ry: -0.05, d: BIA, onda: 2, ad: "nora" }, { x: 1.62, z: -2.05, ry: -0.1, d: COLEGAS[2], onda: 2 }];
/** onde fica em pé quem segura a cadeira `k` e as duas mãos no encosto */
export const atras = (k: Cad, y = 0): World => { const D = k.dist ?? 0.5, s = Math.sin(k.ry), c = Math.cos(k.ry), m = (l: number): V3 => { const q = loc(k.x, k.z, k.ry, [l, 0.845 + y, -0.21]); return q; }; return { pos: [k.x - s * D, y, k.z - c * D], ry: k.ry, w0: [m(-0.13), 1], w1: [m(0.13), 1], pl0: [-0.95, -0.5, 0.1], pl1: [0.95, -0.5, 0.1] }; };
/** quem segura, com a cadeira. `v` 0..1 = chegou (vem de trás correndo, num pulo); `pose` por cima da de quem olha para `alvo` */
export const ComCadeira: React.FC<{ c: Ctx; cam: V3; i: number; v?: (u: number) => number; alvo: V3; q?: number; pose?: (i: number, u: number, base: PoseP) => PoseP; semCadeira?: boolean; lod?: 0 | 1 }> = ({ c, cam, i, v = () => 1, alvo, q = 384, pose, semCadeira, lod = 1 }) => { const k = TRINTA[i], v0 = v(c.tt); if (v0 <= 0.001) return null; const fora = (u: number): [number, number] => { const e = cl(v(u)), d = 0.95 * (1 - e) ** 1.6; return [d, 0.24 * Math.sin(PI * cl(e)) * (e < 1 ? 1 : 0)]; }, em = (u: number): Cad => { const [d] = fora(u); return { ...k, x: k.x - Math.sin(k.ry) * d, z: k.z - Math.cos(k.ry) * d }; };
  const f = (u: number): S => { const w = atras(em(u), fora(u)[1]), [x, , z] = w.pos, b = olha(x, z, k.ry, 1, alvo), base: PoseP = { ...[F.sorriso, F.alegre, F.sorriso, F.esperanca, F.sorriso][i % 5], ...b, h0: "punho", h1: "punho", mo: i % 5 === 1 ? 0.4 : 0, ...(k.d === CAIO ? { ...POSTURA_RIVAL.caio, ...b, h0: "punho", h1: "punho" } : {}) }, e = v(u); return { p: { ...P0(pose ? { ...base, ...pose(i, u, base) } : base), sq: 0.16 * Math.sin(cl((e - 1) * 2.2) * PI) * -1, nr: 0.05 * Math.sin(u * 3 + i) } as Pose, w }; };
  const a = em(c.tt), y = fora(c.tt)[1], g = cl(v0 * 3.2), ex = Math.max(0.02, g);
  const quemE = k.ad === "gil" ? <Adulto de={GilE as any} c={c} cam={cam} f={f} seed={5} q={q} a={SEM} /> : k.ad === "nora" ? <Adulto de={NoraE as any} c={c} cam={cam} f={f} seed={8} q={q} /> : k.ad === "moca" ? <Moca c={c} cam={cam} f={f} q={q} /> : <Gente c={c} cam={cam} d={k.d} f={f} seed={i * 1.7 + 3} q={q} lod={lod} />;
  return <>{semCadeira ? null : <group position={[a.x, y, a.z]} scale={ex}><CadeiraPano ry={k.ry} i={i} /></group>}{g < 1 ? null : quemE}</>; };
const SEM = () => ({ caderno: undefined, semCaderno: true, caneta: false, vida: 0.2 });

// ---------------- o professor: xícara sempre cheia, e agora uma colher ----------------
const VG = 0.2;
/** palma do professor no mundo, com a vida dele (a xícara não pode escorregar da mão) */
const palmaGil = (c: Ctx, s: S, i: 0 | 1): V3 => { const p = viva(s.p, c.t, 5, VG), j = solve(GIL, p, s.w), v = palma(j, i).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** o ponto das costas onde a colher gruda, no mundo */
export const costasGil = (s: S, u = 0.58): V3 => { const j = solve(GIL, s.p, s.w), v = naRoupa(GIL, j, u, PI, 0.05).p.applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** `colher` = grudada nas costas (número = quanto tilinta). A xícara vai na mão 0, sempre na mesma altura */
export const Gil16: React.FC<{ c: Ctx; cam: V3; f: (u: number) => S; q?: number; diz?: [number, number]; colher?: number | null; xicara?: boolean }> = ({ c, cam, f, q = 1400, diz, colher = null, xicara = true }) => { const s = f(c.tt), m = palmaGil(c, s, 0), fr = s.w.ry ?? 0; return <>
  <Adulto de={GilE as any} c={c} cam={cam} f={f} seed={5} q={q} a={SEM} {...({ diz } as any)} />
  {xicara ? <Traco.Provider value={0.006}><NaMao><Xicara p={[m[0] + 0.05 * Math.sin(fr), m[1] - 0.02, m[2] + 0.05 * Math.cos(fr)]} ry={fr + 2.4} s={1.5} pires={false} c="#2f7fd0" t={c.t} fumaca /></NaMao></Traco.Provider> : null}
  {colher === null ? null : <Preso d={GIL} at={L(c, f)} t={c.t} seed={5} vida={VG}>{(j) => { const g = naRoupa(GIL, j, 0.58, PI, 0.05), tr = colher * 0.16 * Math.sin(c.t * 47); return <group position={g.p} quaternion={g.q}><group rotation={[0, 0, 0.95 + PI + tr]}><group rotation={[0, 0.34, 0]}><ColherNova r={[PI / 2, 0, 0]} s={3.0} cor={AMARELA} /></group></group></group>; }}</Preso>}</>; };

// ---------------- o ninho na viga ----------------
const gravetos = (() => { let m: [V3, V3, V3, string][] | null = null; return () => (m ??= Array.from({ length: 74 }, (_, i) => { const a = rnd(i) * TAU, r = 0.1 + 0.045 * rnd(i * 3), y = 0.075 * rnd(i * 5); return [[r * Math.cos(a), y, r * Math.sin(a)], [0.35 * (rnd(i * 11) - 0.5), -a + 0.5 * (rnd(i * 7) - 0.5), PI / 2 + 0.3 * (rnd(i * 9) - 0.5)], [0.011, 0.1 + 0.08 * rnd(i * 13), 0.011], ["#b07a48", "#8f5c34", "#caa06a", "#a06b3c"][i % 4]] as [V3, V3, V3, string]; })); })();
/** o ninho do pombo no alto da cantina, com o filhote de topetinho. `sai` 0..1 = ele levanta a cabeça da borda; `inc` = quanto o ninho se inclina para a câmera; `enche` = bochecha */
export const Ninho16: React.FC<{ p: V3; ry?: number; inc?: number; s?: number; t: number; sai?: number; cab?: V3; bico?: number; enche?: number; mae?: V3 | null; maeCab?: V3 }> = ({ p, ry = 0, inc = 0, s = 1, t, sai = 1, cab = [0, 0, 0], bico = 0, enche = 0, mae = [-0.27, 0.0, 0.02], maeCab = [0, 0, 0] }) => <group position={p} rotation={[inc, ry, 0, "YXZ"]} scale={s}><Copias geo={GEO.cyl} m="madeiraCrua" c="#ffffff" ms={gravetos()} />
  <P geo={geo("tp14-ninho", () => new THREE.LatheGeometry([[0.0, 0.012], [0.08, 0.016], [0.118, 0.045], [0.132, 0.07], [0.142, 0.05], [0.12, 0.0]].map(([a, b]) => new THREE.Vector2(a, b)), 36))} m="corda" c="#9a6a3e" o={{ lado: DS, m: 0.06 }} />
  <group position={[0.085, 0.075, 0.06]} rotation={[0.5, 0.4, 0.3]}><P geo={geo("tp14-casca", () => { const g = new THREE.SphereGeometry(0.044, 26, 14, 0, TAU, PI * 0.45, PI * 0.55), a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) a.setY(i, a.getY(i) + 0.012 * (i % 2)); g.computeVertexNormals(); return g; })} m="louca" c="#fff6e2" o={{ lado: DS }} /></group>
  <FilhoteB p={[0, mix(-0.13, 0.02, sai), 0]} s={0.2 * (1 + 0.12 * enche)} fase={0} a={0} cab={cab} bico={bico} tufo={1} asa={0.25 * enche} sq={0.03 * Math.sin(t * 9) * (sai < 1 ? 1 : 0.3)} c="#ffd84a" />{mae ? <PomboB p={mae} ry={0.5} s={0.72} t={t} cab={maeCab} palp={0.2} /> : null}</group>;

// ---------------- a janela: o bebê diz a palavra, e ninguém corre ----------------
/** a mãe dele e o bebê, sentado no peitoril de dentro. `diz` 0..1 = boca aberta, os dois braços para cima */
export const BebeNaJanela: React.FC<{ c: Ctx; cam: V3; x?: number; diz?: number; q?: number }> = ({ c, cam, x = 3.0, diz = 0, q = 900 }) => { const B: V3 = [x, 1.0, -4.44], b = Math.abs(Math.sin(c.t * 9)) * diz; return <><Gente c={c} cam={cam} d={MAE_BEBE} q={q} seed={44} lod={1} f={(u) => ({ p: P0(diz > 0.3 ? F.alegre : F.sorriso, { ny: 0.55, gx: 0.6, np: -0.06, mo: 0.25 * diz, nr: 0.05 * Math.sin(u * 3), cp: 0.05 }), w: { ...W(x - 0.46, -4.06, 0.25), w1: [[B[0] - 0.1, B[1] + 0.2, B[2] + 0.2], 1] } })} />
  <BebeSentado p={B} ry={-0.12} cara={{ olho: 1.15, ri: 0.5 + 0.5 * b, gx: -0.2 }} pose={{ mo: 0.2 + 0.6 * b, h0: "aberta", h1: "aberta" }} maos={[[B[0] - 0.24, B[1] + mix(0.16, 0.5, diz) + 0.05 * b, B[2] + 0.16], [B[0] + 0.24, B[1] + mix(0.16, 0.5, diz) + 0.05 * b, B[2] + 0.16]]} t={c.t} cam={cam} q={q} seed={9} /></>; };

// ---------------- a sopa da Lia ----------------
/** tigela de sopa. Origem no fundo */
export const Sopa: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => <group position={p} scale={s}><Traco.Provider value={0.006}><NaMao><Torno pts={[[0, 0], [0.045, 0], [0.05, 0.012], [0.095, 0.05], [0.112, 0.09], [0.106, 0.092], [0.088, 0.055], [0.044, 0.02], [0, 0.018]]} rd={0.004} m="louca" c="#4fc3ad" o={{ lado: DS }} /></NaMao><P geo={GEO.cyl} p={[0, 0.074, 0]} s={[0.196, 0.008, 0.196]} m="comida" c="#ff9a3c" />{[[0.03, 0.02], [-0.04, 0.01], [0.0, -0.045], [-0.02, 0.05]].map(([x, z], i) => <P key={i} geo={GEO.sphL} p={[x, 0.08, z]} s={[0.022, 0.01, 0.022]} m="comida" c={i % 2 ? "#7ccf5a" : "#ffd23f"} />)}</Traco.Provider></group>;
/** a viga do teto que passa no canto do último quadro */
export const Viga16: React.FC<{ p: V3; r?: V3; l?: number }> = ({ p, r, l = 1.6 }) => <Caixa s={[l, 0.12, 0.16]} p={p} r={r} rd={0.012} m="madeira" c="#c8824a" o={{ sem: 0.4, gasto: 0.7 }} />;
/** o que a `ve` da cena 3 faz: olhar de [x, z] para um ponto */
export const ve = (x: number, z: number, ry: number, alvo: V3, y = 0.95): PoseP => olha(x, z, ry, y, alvo);
void both; void sm; void Cano; void ((_: Cam) => 0); void DUDA;
