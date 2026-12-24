// TP11, cena 5 · as coisas do pênalti: o campinho, as dezessete bolas (cada uma de um dono), o Breno de luva, a torcida na grade, a Bia (`BIA`), o bolo, o botijão e a ladeira.
// Zero no meio da linha do gol; +z é o campo (a marca do pênalti em z = 4), −z o fundo da rede e a escola; +x é a direita de quem chuta.
import React from "react";
import * as THREE from "three";
import { Def, F, M, Pose, PoseP, blend, corre, seq, solve } from "../v4/atuar";
import { GEO, desenho } from "../v4/malha";
import { Mao } from "../v4/ator";
import { Alambrado, Arbusto, Arvore, Casa, Ceu, Escola, Morro } from "../v4/mundo";
import { PI, V3, add3, cl, ease, kf, kick, len3, mix, mix3, rnd, sm, sub3 } from "../v4/num";
import { P0, W as Wr, mundo, olha } from "../v4/util-l2";
import { LIA, TURMA } from "../elenco/gente";
import { proprio } from "../elenco/rosto/traco";
import { ROSTO as ROSTO_BIA } from "../elenco/rosto/bia";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import { GolNovo, Gramado } from "../pecas/campo/gramado";
import { BolaNova } from "../pecas/oficio/bola";
import { BRENO_TOCA, Gente, LUGAR_SALA, S, Violao, luzPatio } from "./coisas-04";
void LUGAR_SALA;

type Q = CanvasRenderingContext2D;
type G5 = Parameters<Parameters<typeof desenho>[4]>[0];
const pinta = (k: string, w: number, h: number, ppu: number, f: (g: Q) => void) => desenho(`tp11-5-${k}`, w, h, ppu, (g: G5) => f(g as unknown as Q));
export const RP = 0.145;
/** a marca do pênalti */
export const MARCA: V3 = [0, RP, 4];
export const dq = (u: number, a: number, w = 24, d = 8) => kick(u - a, w, d);

// ================================================================ gente ================================================================
const [BIA0, DAVI, , RAVI, CORA, LEO, MEL, GUI, YUKI, BETO] = TURMA;
/** quanto o rubor já subiu no rosto dela, 0 (queixo) a 1 (testa). Posto pelo plano 5u antes de desenhar */
const FEBRE = { u: 0 };
const bocaBia = proprio({ ...ROSTO_BIA, boca: { ...ROSTO_BIA.boca, w: 0.8, dente: { h: 0.62, n: 6, vao: 0.05, falha: 0.05 } } });
/** a BIA: capitã, franja reta, suéter laranja, falta um dente da frente. Volta nas cenas 6, 8 e 12 */
export const BIA: Def = { ...BIA0, face: { ...BIA0.face, proprio: { ...bocaBia, olhos: (g, d, f, t, Sf) => { const h = (f as any).verm as number | undefined; if (h && h > 0.01) { const G = g as unknown as Q, y = mix(0.62, -0.5, h), gr = G.createLinearGradient(0, y - 0.07, 0, y + 0.1); gr.addColorStop(0, "rgba(255,92,92,0)"); gr.addColorStop(1, "rgba(255,92,92,0.62)"); G.save(); G.fillStyle = gr; G.fillRect(-0.65, y - 0.07, 1.3, 1.4); G.restore(); } bocaBia.olhos(g, d, f, t, Sf); } } } };
void FEBRE;
const muda = (d: Def, top: string, topD: string, hairC: string, hairD: string, k = 1): Def => ({ ...d, top, topD, hairC, hairD, k: d.k * k });
export const NINA = muda(MEL, "#ffd23f", "#d99a14", "#8a4a22", "#5a2c12", 1.04), ZE = muda(DAVI, "#e8487f", "#a82a58", "#2a2140", "#17122a", 0.95), IVO = muda(RAVI, "#ff7f4d", "#c9502a", "#1f1a2c", "#4a4070", 1.05), TITA = muda(YUKI, "#5fb0ea", "#2f78b8", "#b5642a", "#7a3e14", 1.06), NENO = muda(GUI, "#8a5bd8", "#5f38a5", "#f0a83a", "#b87818", 0.93), LUA = muda(CORA, "#f7f3e8", "#cfc6ae", "#3a2438", "#241524", 0.97), KIKO = muda(BETO, "#2fb39a", "#1c7d6b", "#7a4524", "#4a2812", 0.92);
/** as dezessete crianças, na ordem das bolas: a de número i é dona da bola i. A Lia é a dona do patinho (0) */
export const DONOS: Def[] = [LIA, MEL, BETO, DAVI, LEO, YUKI, NENO, RAVI, GUI, TITA, CORA, IVO, ZE, NINA, KIKO, BIA, LUA];

/** o Breno no gol: sem o violão nas costas (ele fica encostado na trave), de luva */
const MaoLuva: any = ({ h, s, k = 1, lod }: any) => (<group scale={1.22}><Mao h={h} s={s} c="#1f9fbb" k={k} lod={lod} />{lod > 1 ? null : <><P geo={GEO.capo} m="toalha" c="#ffffff" p={[0, -0.03, 0]} s={[0.17, 0.05, 0.17]} traco={0.5} /></>}</group>);
export const BRENO_GOL: Def = { ...BRENO_TOCA, pessoa: { ...BRENO_TOCA.pessoa!, Mao: MaoLuva } };
export type GP = Omit<React.ComponentProps<typeof Gente>, "d">;
export const Goleiro: React.FC<GP> = (p) => <Gente seed={17} q={900} {...p} d={BRENO_GOL} />;
/** o meio entre as duas mãos */
export const entreMaos = (d: Def, s: S, dy = 0.02): V3 => { const j = solve(d, s.p, s.w); return mix3(mundo(j, 0, dy), mundo(j, 1, dy), 0.5); };
export const maoDe = (d: Def, s: S, i: 0 | 1, dy = 0): V3 => mundo(solve(d, s.p, s.w), i, dy);

// ================================================================ as bolas ================================================================
/** 0 patinho (Lia) · 1 praia · 2 murcha · 3 oval · 4 basquete · 5 borracha rosa · 6 tênis · 7 melancia · 8 estrelas · 9 vôlei · 10 mundo · 11 joaninha · 12 a gigante · 13 redemoinho · 14 a de meia · 15 pintada de flor · 16 a bola oito */
export const RAIO = [0.15, 0.2, 0.15, 0.15, 0.165, 0.13, 0.08, 0.155, 0.14, 0.15, 0.14, 0.13, 0.29, 0.135, 0.12, 0.14, 0.11];
const disco = (g: Q, x: number, y: number, rx: number, ry = rx, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const DES: ((g: Q) => void)[] = [
  (g) => { for (const x of [-0.5, 0.5]) { g.fillStyle = "#ff8a1f"; disco(g, x, 0.07, 0.17, 0.062); g.fillStyle = "#e2660c"; g.fillRect(x - 0.15, 0.063, 0.3, 0.012); g.fillStyle = "#241b3a"; disco(g, x - 0.14, -0.07, 0.036, 0.05); disco(g, x + 0.14, -0.07, 0.036, 0.05); g.fillStyle = "#fff"; disco(g, x - 0.128, -0.088, 0.013); disco(g, x + 0.152, -0.088, 0.013); g.fillStyle = "rgba(255,140,90,0.55)"; disco(g, x - 0.27, 0.05, 0.05, 0.032); disco(g, x + 0.27, 0.05, 0.05, 0.032); } },
  (g) => { const C = ["#ff4d5e", "#ffffff", "#2f8df0", "#ffffff", "#ffc93a", "#ffffff"]; for (let i = 0; i < 12; i++) { g.fillStyle = C[i % 6]; g.fillRect(-1 + i / 6, -0.5, 1 / 6 + 0.01, 1); } g.fillStyle = "#fff"; g.fillRect(-1, -0.5, 2, 0.07); g.fillRect(-1, 0.43, 2, 0.07); },
  (g) => { g.strokeStyle = "#5a2e14"; g.lineWidth = 0.014; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-1 + i / 4, -0.5); g.lineTo(-1 + i / 4, 0.5); g.stroke(); } g.beginPath(); g.moveTo(-1, 0); g.lineTo(1, 0); g.stroke(); g.fillStyle = "#e8d9b0"; g.fillRect(-0.2, -0.13, 0.16, 0.2); },
  (g) => { g.fillStyle = "#fff8ea"; g.fillRect(-1, -0.36, 2, 0.07); g.fillRect(-1, 0.29, 2, 0.07); for (let i = 0; i < 6; i++) g.fillRect(-0.03, -0.17 + i * 0.062, 0.06, 0.022); g.fillRect(-0.006, -0.19, 0.012, 0.37); },
  (g) => { g.strokeStyle = "#2b1a18"; g.lineWidth = 0.018; g.beginPath(); g.moveTo(-1, 0); g.lineTo(1, 0); g.stroke(); for (const x of [-1, -0.5, 0, 0.5, 1]) { g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } for (const x of [-0.5, 0.5]) { g.beginPath(); g.ellipse(x, 0, 0.25, 0.34, 0, 0, 7); g.stroke(); } },
  (g) => { g.fillStyle = "#ffffff"; g.fillRect(-1, -0.09, 2, 0.05); g.fillRect(-1, 0.03, 2, 0.05); g.fillStyle = "#e0447f"; g.fillRect(-1, -0.04, 2, 0.07); },
  (g) => { g.strokeStyle = "#ffffff"; g.lineWidth = 0.05; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(-1 + 2 * u, 0.24 * Math.sin(u * 4 * PI)); } g.stroke(); },
  (g) => { for (let i = 0; i < 10; i++) { g.fillStyle = "#1d6b38"; g.beginPath(); const x = -1 + i / 5; g.moveTo(x, -0.5); for (let j = 0; j <= 20; j++) g.lineTo(x + 0.05 + 0.022 * Math.sin(j * 1.9 + i), -0.5 + j / 20); for (let j = 20; j >= 0; j--) g.lineTo(x - 0.03 + 0.022 * Math.sin(j * 2.3 + i * 2), -0.5 + j / 20); g.fill(); } },
  (g) => { g.fillStyle = "#ffd23f"; for (let k = 0; k < 14; k++) { const x = -0.93 + (k % 7) * 0.29 + (k > 6 ? 0.14 : 0), y = k > 6 ? 0.17 : -0.15; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * PI) / 5 - PI / 2, r = i % 2 ? 0.04 : 0.095; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } },
  (g) => { const C = ["#ffd23f", "#2f6fe0", "#ffffff"]; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.fillStyle = C[(i + j) % 3]; g.fillRect(-1 + i / 3, -0.5 + j / 3, 1 / 3, 1 / 3); } g.strokeStyle = "rgba(40,40,80,0.5)"; g.lineWidth = 0.01; for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(-1 + i / 3, -0.5); g.lineTo(-1 + i / 3, 0.5); g.stroke(); } for (let j = 1; j < 3; j++) { g.beginPath(); g.moveTo(-1, -0.5 + j / 3); g.lineTo(1, -0.5 + j / 3); g.stroke(); } },
  (g) => { g.fillStyle = "#58c05a"; for (const [x, y, a, b, r] of [[-0.62, -0.13, 0.2, 0.12, 0.3], [-0.48, 0.14, 0.09, 0.17, 0.2], [0.06, 0.05, 0.12, 0.19, -0.1], [0.05, -0.2, 0.13, 0.07, 0.2], [0.5, -0.14, 0.27, 0.13, 0], [0.72, 0.18, 0.11, 0.07, 0.1]]) disco(g, x, y, a, b, r); g.fillStyle = "#ffffff"; g.fillRect(-1, -0.5, 2, 0.07); g.fillRect(-1, 0.42, 2, 0.08); },
  (g) => { g.fillStyle = "#241b30"; for (let i = 0; i < 6; i++) for (const y of [-0.2, 0.17]) disco(g, -0.9 + i / 3 + (y > 0 ? 0.16 : 0), y, 0.075, 0.075); g.fillRect(-1, -0.5, 2, 0.11); },
  (g) => { g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 0.014; for (let i = 1; i < 14; i++) { g.beginPath(); g.moveTo(-1, -0.5 + i / 14); g.lineTo(1, -0.5 + i / 14); g.stroke(); } },
  (g) => { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#19b5a5"; g.beginPath(); const x = -1.4 + i * 0.36; g.moveTo(x, -0.5); g.quadraticCurveTo(x + 0.4, 0, x + 0.34, 0.5); g.lineTo(x + 0.52, 0.5); g.quadraticCurveTo(x + 0.62, 0, x + 0.18, -0.5); g.fill(); } },
  (g) => { const C = ["#8f97ad", "#c65b52", "#6f8fc0", "#e0c27a"]; for (let i = 0; i < 9; i++) { g.save(); g.translate(-0.9 + rnd(i) * 1.8, -0.35 + rnd(i * 3) * 0.7); g.rotate(rnd(i * 7) * 3); g.fillStyle = C[i % 4]; g.fillRect(-0.24, -0.1, 0.48, 0.2); g.strokeStyle = "#f7f0df"; g.lineWidth = 0.014; g.setLineDash([0.035, 0.03]); g.strokeRect(-0.22, -0.08, 0.44, 0.16); g.restore(); } },
  (g) => { for (let k = 0; k < 8; k++) { const x = -0.88 + k * 0.25, y = k % 2 ? 0.15 : -0.13; g.fillStyle = "#ffffff"; for (let i = 0; i < 5; i++) { const a = (i * 2 * PI) / 5; disco(g, x + Math.cos(a) * 0.06, y + Math.sin(a) * 0.06, 0.042); } g.fillStyle = "#ffc42e"; disco(g, x, y, 0.036); } },
  (g) => { for (const x of [-0.5, 0.5]) { g.fillStyle = "#ffffff"; disco(g, x, 0, 0.17, 0.17); g.strokeStyle = "#1c1830"; g.lineWidth = 0.034; g.beginPath(); g.arc(x, -0.045, 0.043, 0, 7); g.stroke(); g.beginPath(); g.arc(x, 0.05, 0.052, 0, 7); g.stroke(); } },
];
const FUNDO = ["#ffd32e", "#ffffff", "#a4602f", "#b0562a", "#f0802a", "#ff7fae", "#cfe83a", "#7fcf52", "#3a5be0", "#ffffff", "#3aa0ea", "#ee3f36", "#c79af0", "#e8fbf5", "#a9b0c2", "#a35be0", "#1c1830"];
const texB = (k: number) => pinta(`bola${k}`, 2, 1, 512, (g) => { g.fillStyle = FUNDO[k]; g.fillRect(-1, -0.5, 2, 1); DES[k](g); });
/** bola `k` da pilha, no centro dela. `r` em radianos; `sq` achata na batida */
export const Bola17: React.FC<{ k: number; p: V3; r?: V3; s?: number; sq?: number }> = ({ k, p, r = [0, 0, 0], s = 1, sq = 0 }) => { const R = RAIO[k] * 2 * s, forma: V3 = k === 2 ? [1.06, 0.62, 1.06] : k === 3 ? [0.8, 1.32, 0.8] : [1, 1, 1];
  return (<group position={p} scale={[1 + sq * 0.5, 1 - sq, 1 + sq * 0.5]}><group rotation={r} scale={[R * forma[0], R * forma[1], R * forma[2]]}><P geo={geo("tp11-5-bola", () => new THREE.SphereGeometry(0.5, 36, 24))} m={k === 14 ? "toalha" : k === 6 ? "veludo" : k === 2 || k === 3 ? "borracha" : "plasticoBrilho"} o={{ map: texB(k), m: 0.12, gasto: 0.15 }} traco={0.7} />
    {k === 0 ? <>{[0, PI].map((a) => <group key={a} rotation={[0, a, 0]}><P geo={GEO.sph} m="plasticoBrilho" c="#ff8a1f" p={[0, -0.03, 0.5]} s={[0.24, 0.085, 0.16]} traco={0.5} /></group>)}<P geo={GEO.sph} m="plasticoBrilho" c="#ffd32e" p={[0.02, 0.52, 0]} r={[0, 0, -0.5]} s={[0.07, 0.17, 0.07]} traco={0.5} /></> : null}
    {k === 2 ? <P geo={GEO.sph} m="borracha" c="#8a4c22" p={[0.12, 0.44, 0.1]} s={[0.5, 0.08, 0.46]} /> : null}</group></group>); };
/** a pilha atrás do gol: nove embaixo, cinco no meio, duas em cima e o patinho no alto (o lugar dele). Ordem = número da bola */
export const PILHA0: V3 = [0.1, 0, -2.25];
const PIL: V3[] = [[0.03, 0.83, 0.02], [0.62, 0.2, 0.12], [-0.3, 0.092, 0.55], [0.3, 0.12, 0.55], [0.0, 0.165, 0.3], [-0.58, 0.13, 0.32], [0.62, 0.08, 0.5], [-0.24, 0.42, 0.2], [0.16, 0.41, 0.28], [0.3, 0.4, -0.04], [-0.02, 0.66, 0.18], [0.36, 0.13, 0.2], [-0.32, 0.29, -0.2], [0.46, 0.53, 0.12], [-0.64, 0.12, 0.05], [0.12, 0.64, -0.08], [-0.02, 0.11, 0.62]];
export const naPilha = (i: number): V3 => add3(PILHA0, PIL[i]);
const GIRO = (i: number): V3 => (i === 0 ? [0.05, 0.0, 0.06] : i === 3 ? [1.2, 0.4, 0.3] : i === 2 ? [0.1, 0.8, 0.08] : [rnd(i * 3) * 0.7 - 0.35, rnd(i * 5) * 6, rnd(i * 7) * 0.7 - 0.35]);
/** `treme` = segundos desde que a pilha estremeceu; `sem` = quais faltam; `virada` = giro do conjunto (rosto do patinho para quem vê) */
export const Pilha: React.FC<{ sem?: number[]; treme?: number; pato?: number }> = ({ sem = [], treme = -1, pato = 0 }) => (<>{PIL.map((_, i) => (sem.includes(i) ? null : <Bola17 key={i} k={i} p={add3(naPilha(i), [0.02 * dq(treme, 0.01 * i, 40, 7), 0, 0])} r={i === 0 ? [0.05, pato, 0.06] : GIRO(i)} />))}</>);

// ---------------- o leque: as dezessete saem quicando ----------------
/** onde cada uma vai parar no campo [x, z] e por onde sai: 0 por cima do gol, 1 pela direita, −1 pela esquerda */
const FIM_L: [number, number, number][] = [[0.75, 6.1, 0], [4.3, 2.6, 1], [-3.4, 1.0, -1], [3.1, 0.9, 1], [2.5, 4.9, 0], [-5.3, 1.9, -1], [1.35, 2.5, 0], [-2.3, 5.1, 0], [-1.35, 2.9, 0], [5.6, 4.4, 1], [-4.1, 3.3, -1], [2.9, 3.0, 1], [-0.85, 6.5, 0], [4.2, 5.9, 1], [-6.0, 4.0, -1], [2.2, 6.9, 0], [-3.9, 6.0, -1]];
type Salto = { p: V3[]; T: number[]; H: number[] };
const SALTO: Salto[] = FIM_L.map(([x, z, lado], i) => { const a = naPilha(i), r = RAIO[i], at = 0.05 * rnd(i * 4.7) + (i === 0 ? 0 : 0.05), f: V3 = [x, r, z];
  if (lado === 0) { const b: V3 = [mix(a[0], x, 0.55), r, mix(1.4, z, 0.35)], c = mix3(b, f, 0.6); c[1] = r; return { p: [a, b, c, f], T: [at + 0.95 + 0.1 * rnd(i), 0.5, 0.55], H: [2.75 + 0.5 * rnd(i * 9), 0.75, 0.22] }; }
  const v: V3 = [lado * (2.85 + 0.5 * rnd(i * 3)), r, -0.95 + 0.5 * rnd(i * 6)], b = mix3(v, f, 0.55), c = mix3(v, f, 0.85); b[1] = c[1] = r; return { p: [a, v, b, c, f], T: [at + 0.5 + 0.1 * rnd(i * 2), 0.6, 0.42, 0.5], H: [0.85 + 0.3 * rnd(i * 8), 1.15 + 0.4 * rnd(i * 5), 0.45, 0.1] }; });
/** a bola `i`, `s` segundos depois de a pilha arrebentar */
export const leque = (i: number, s: number): V3 => { const L = SALTO[i]; if (s <= 0) return L.p[0]; let t = s; for (let k = 0; k < L.T.length; k++) { if (t < L.T[k]) { const u = t / L.T[k], q = mix3(L.p[k], L.p[k + 1], k === L.T.length - 1 ? 1 - (1 - u) ** 1.7 : u); return [q[0], q[1] + 4 * L.H[k] * u * (1 - u), q[2]]; } t -= L.T[k]; } return L.p[L.p.length - 1]; };
export const FIM_BOLA = SALTO.map((L) => L.T.reduce((a, b) => a + b, 0));
const batidaL = (i: number, s: number) => { let t = 0, q = 0; for (const T of SALTO[i].T) { t += T; q += 0.28 * win0(s - t); } return q; };
const win0 = (d: number) => Math.exp(-((d / 0.035) ** 2));
/** a bola do leque desenhada: gira pelo caminho e achata quando bate */
export const BolaLeque: React.FC<{ i: number; s: number; p?: V3 }> = ({ i, s, p }) => { const q = p ?? leque(i, s), d = sub3(q, leque(i, 0)), L = Math.hypot(d[0], d[2]), g = GIRO(i); return <Bola17 k={i} p={q} r={p ? [0.1, 0.4, 0] : [g[0] + (d[2] / RAIO[i]) * 0.55, g[1], g[2] - (d[0] / RAIO[i]) * 0.55]} sq={p ? 0 : cl(batidaL(i, s), 0, 0.3) * (L > 0.1 ? 1 : 0)} />; };
/** quando a criança `i` alcança a bola dela, e de onde vem [x, z] */
export const ALCANCE = FIM_L.map((_, i) => 2.35 + 0.95 * rnd(i * 12.3 + 1));
const VEM = (i: number): [number, number] => { const f = FIM_L[i], b = leque(i, ALCANCE[i]), atras = i % 4 === 1; const a = atras ? Math.atan2(f[0], 2.2) : Math.atan2(b[0], b[2] - 2.6), k = 5.4 + 1.4 * rnd(i * 2.1); return atras ? [b[0] - Math.sin(a) * 3.4 * 0.4 + Math.sign(f[0]) * 3.2, b[2] - 4.2] : [b[0] + Math.sin(a) * k, b[2] + Math.cos(a) * k]; };
/** a criança `i` no leque: corre, abaixa, agarra e ergue. `s` = o relógio das bolas */
export const correAtras = (i: number, s: number): S & { tem: boolean } => { const d = DONOS[i], T = ALCANCE[i], A = VEM(i), B = leque(i, T), dx = B[0] - A[0], dz = B[2] - A[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, par = L - 0.34, v = 3.5, x0 = Math.max(0, par - v * Math.max(0, T - s)) + Math.min(0, -(T - par / v - s) * v) * 0, ry = Math.atan2(ux, uz), u = s - T, vira = sm(0.25, 0.6, u) * Math.atan2(Math.sin(0.25 * (rnd(i) - 0.5) - ry), Math.cos(0.25 * (rnd(i) - 0.5) - ry));
  const cor = P0(i % 3 ? F.alegre : F.gargalha, corre(x0 * 7 + i, 1, { lean: 0.28 }), sm(0.7, 0.1, T - s) > 0 ? { m0: mix3([0.2, -0.3, 0.4], [-0.05, -0.55, 0.85], sm(0.7, 0.1, T - s)), m1: mix3([0.2, -0.3, 0.4], [-0.05, -0.55, 0.85], sm(0.7, 0.1, T - s)), h0: "aberta", h1: "aberta" } : {});
  const pega = seq(u, [[-0.1, [F.alegre, { ag: 0.55, cp: 0.5, m0: [-0.1, -0.75, 0.6], m1: [-0.1, -0.75, 0.6], h0: "aberta", h1: "aberta" }]], [0.16, [F.gargalha, { ag: 0.05, cp: -0.12, np: -0.2, m0: [-0.08, 0.98, 0.2], m1: [-0.08, 0.98, 0.2] }], 0.22, "back"]]), pulo = u > 0.45 ? 0.16 * Math.abs(Math.sin((u - 0.45) * 8 + i)) : 0;
  const p = blend(cor, pega, sm(-0.14, 0.02, u)); return { p: { ...p, y: p.y + pulo }, w: Wr(A[0] + ux * x0, A[1] + uz * x0, ry + vira), tem: u > 0.02 }; };

// ================================================================ o campinho ================================================================
const chaoGol = () => pinta("chao-gol", 5, 2.6, 380, (g) => { const N = (k: number) => rnd(k) + rnd(k * 1.7 + 3) - 1; for (let i = 0; i < 9000; i++) { const x = N(i) * 2.4, y = N(i + 0.37) * 1.25; g.fillStyle = ["rgba(128,82,48,0.55)", "rgba(196,144,92,0.6)", "rgba(104,66,42,0.45)", "rgba(92,150,62,0.6)", "rgba(222,178,122,0.5)"][i % 5]; g.beginPath(); g.ellipse(x, y, 0.004 + 0.022 * rnd(i * 5) ** 2, 0.003 + 0.012 * rnd(i * 7), rnd(i * 11) * 3, 0, 7); g.fill(); }
  // a cal da linha do gol, falhada onde o goleiro pisa: y = -0.35 no desenho é z = 0
  for (let i = 0; i < 7000; i++) { const x = -2.35 + 4.7 * rnd(i * 2.7), y = -0.35 + 0.055 * N(i * 5.1), pis = 0.35 * Math.exp(-((x / 0.8) ** 2)); if (rnd(i * 9.1) < pis) continue; g.fillStyle = `rgba(255,255,250,${0.5 + 0.45 * rnd(i * 3.3)})`; disco(g, x, y, 0.006 + 0.02 * rnd(i * 6.3), 0.005 + 0.012 * rnd(i * 8.3), rnd(i) * 3); } });
let mCG: THREE.MeshStandardMaterial | null = null;
const chaoGolM = () => (mCG ??= new THREE.MeshStandardMaterial({ map: chaoGol(), transparent: true, depthWrite: false, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
/** grade baixa e colorida dos dois lados, onde a escola se debruça (topo em 0,62 m) */
export const XG = 5.05, HG = 0.62;
const GradeBaixa: React.FC<{ s: 1 | -1 }> = ({ s }) => { const C = ["#ee4236", "#ffc42a", "#2f7be0", "#43b05c"]; return (<group position={[s * XG, 0, 0]}>{[-2.4, -0.8, 0.8, 2.4].map((z, i) => <group key={z} position={[0, 0, z]}><Cano pts={[[0, 0, -0.72], [0, HG - 0.06, -0.72], [0, HG, -0.62], [0, HG, 0.62], [0, HG - 0.06, 0.72], [0, 0, 0.72]]} d={0.05} m="metalPintado" c={C[(i + (s > 0 ? 2 : 0)) % 4]} o={{ gasto: 0.8, sob: "#c98a5a" }} seg={48} /><Cano reto pts={[[0, 0.3, -0.72], [0, 0.3, 0.72]]} d={0.034} m="metalPintado" c={C[(i + (s > 0 ? 2 : 0)) % 4]} />{[-0.36, 0, 0.36].map((q) => <Cano key={q} reto pts={[[0, 0.3, q], [0, HG, q]]} d={0.026} m="metalPintado" c="#fbfaf4" />)}<Caixa s={[0.3, 0.03, 0.07]} p={[0, 0.015, -0.72]} m="metalPintado" c="#8f97ad" /><Caixa s={[0.3, 0.03, 0.07]} p={[0, 0.015, 0.72]} m="metalPintado" c="#8f97ad" /></group>)}</group>); };
export const luzCampo = (alvo: V3, r: number) => luzPatio(alvo, r);
export type CampP = { t: number; cam: V3; olhar: V3; bate?: [number, number, number] | null; semGrade?: boolean; semViolao?: boolean; capim?: number; semMato?: boolean };
/** o campinho da escola: gramado gasto, gol de rede, grade colorida, escola atrás, casas e morro em volta */
export const Campinho: React.FC<CampP> = ({ t, cam, olhar, bate = null, semGrade, semViolao, capim = 2.2, semMato }) => { const dx = olhar[0] - cam[0], dz = olhar[2] - cam[2], l = Math.hypot(dx, dz) || 1, fx = cam[0] + (dx / l) * 1.7, fz = cam[2] + (dz / l) * 1.7, perto = cam[1] < 1.7 && !semMato; return (<>
  <Ceu t={t} />
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow><planeGeometry args={[700, 700, 140, 140]} /><meshStandardMaterial color="#58b545" roughness={1} /></mesh>
  <group position={[0, 0, 27]} rotation={[0, PI / 2, 0]}><Gramado t={t} foco={perto ? [27 - fz, fx] : undefined} raio={capim} vento={0.5} /></group>
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.006, 0.35]} material={chaoGolM()} receiveShadow><planeGeometry args={[5, 2.6]} /></mesh>
  <group rotation={[0, PI / 2, 0]}><GolNovo t={t} bate={bate} /></group>
  {semViolao ? null : <Violao p={[-2.52, 0.4, 0.13]} r={[-0.26, 0.12, PI / 2 - 0.12]} s={0.62} />}
  {semGrade ? null : <><GradeBaixa s={1} /><GradeBaixa s={-1} /></>}
  <Alambrado a={[-17, 0, -5.4]} b={[17, 0, -5.4]} h={2.4} />
  <Escola p={[-5, 0, -21]} t={t} />
  {[[-9.5, -8, 1.3], [9.5, -8.5, 1.5], [15, -10, 1.7], [-17, -9, 1.5], [18.5, 0, 1.6], [-19, 2, 1.7], [19.5, 9, 1.4], [-18.5, 11, 1.5], [18.6, 19, 1.7], [-19.4, 21, 1.5], [19, 31, 1.6], [-19, 33, 1.7], [-12, 58, 1.8], [-3, 60, 1.6], [6, 58.5, 1.9], [14, 60, 1.7]].map(([x, z, s], i) => <Arvore key={i} p={[x, 0, z]} s={s} n={i} t={t} c={i % 3 === 1 ? "#58b33f" : undefined} />)}
  {[[-7, -6.3], [4.2, -6.4], [11.8, -6.2], [-13, -6.5]].map(([x, z], i) => <Arbusto key={i} p={[x, 0, z]} s={1.3} flor={["#ff8fc0", "#ffd23f", "#ffffff", "#ff9d5c"][i]} />)}
  {[[-27, 6, "#ffe2ad", "#e8694a"], [-28, 17, "#cfe6ff", "#c9563c"], [-27, 28, "#ffd0c4", "#a4604a"], [27, 5, "#fff1c9", "#c9563c"], [28, 16, "#d8f0c8", "#e8694a"], [27, 27, "#ffe2ad", "#a4604a"]].map(([x, z, c, q], i) => <Casa key={i} p={[x as number, 0, z as number]} s={1.15} c={c as string} tel={q as string} ry={(x as number) > 0 ? -PI / 2 : PI / 2} />)}
  <Morro p={[-60, -6, -120]} s={1.1} seed={2} casas={18} /><Morro p={[62, -8, -110]} s={1.2} seed={5} casas={20} c="#55b566" /><Morro p={[150, -8, 10]} s={1.2} seed={7} casas={12} /><Morro p={[-150, -8, 20]} s={1.2} seed={9} casas={12} /><Morro p={[-40, -8, 150]} s={1.2} seed={11} casas={16} /><Morro p={[70, -8, 160]} s={1.1} seed={13} casas={14} c="#55b566" />
</>); };

// ================================================================ a torcida na grade ================================================================
const FILA_E: Def[] = [DAVI, MEL, LEO, CORA, GUI, TITA, RAVI, NINA], FILA_D: Def[] = [YUKI, BETO, LUA, ZE, KIKO, IVO, NENO, BIA], FUNDO_E: Def[] = [IVO, BETO, LUA, KIKO];
export type Mood = (i: number, u: number) => PoseP[];
/** a escola na grade. `alvo(u)` = para onde olham; `festa` = segundo em que explodem; `lados` −1 oeste, 1 leste */
export const Torcida: React.FC<{ c: React.ComponentProps<typeof Gente>["c"]; cam: V3; lados?: (1 | -1)[]; alvo: (u: number) => V3; festa?: number; cara?: Mood; lod?: number; q?: number; fundo?: boolean; atraso?: number }> = ({ c, cam, lados = [-1, 1], alvo, festa = 99, cara, lod = 1, q = 420, fundo = true, atraso = 0.12 }) => (<>{lados.flatMap((l) => [...(l < 0 ? FILA_E : FILA_D).map((d, i) => [d, i, 0] as const), ...(fundo && l < 0 ? FUNDO_E.map((d, i) => [d, i, 1] as const) : [])].map(([d, i, tras]) => { const z = tras ? -1.95 + i * 1.5 : -2.7 + i * 0.77 + 0.1 * (rnd(i * 5 + l) - 0.5), x = l * (XG + (tras ? 0.98 : 0.3)), ry = (-l * PI) / 2, n = i + (l > 0 ? 10 : 0) + tras * 20;
  return <Gente key={`${l}${tras}${i}`} c={c} cam={cam} d={d} seed={n + 40} lod={lod} q={q} f={(u) => { const T = u - festa - 0.09 * rnd(n * 3.1), A = alvo(u - atraso * (0.5 + rnd(n))), H = (tras ? 1.15 : 1.0), ol = olha(x, z, ry, H, A), sobe = tras ? 0.2 : 0; if (T < 0) { const debr = 0.16 + 0.08 * Math.sin(u * 1.3 + n); return { p: P0(...(cara?.(n, u) ?? [n % 3 ? F.esperanca : F.espanto]), { cp: debr, ...ol, sh: 0.25, h0: "punho", h1: "punho" }), w: { pos: [x, sobe, z], ry, ...(tras ? {} : { w0: [[l * XG, HG + 0.035, z - l * 0.16], 1] as [V3, number], w1: [[l * XG, HG + 0.035, z + l * 0.16], 1] as [V3, number] }) } }; }
    const k = ease("back", cl(T / 0.16)), pul = 0.3 * Math.abs(Math.sin(T * 7.5 + n * 0.7)) * cl(T / 0.1), ab = 0.16 * Math.sin(T * 15 + n); return { p: P0(n % 4 === 1 ? F.grito : n % 2 ? F.gargalha : F.alegre, { m0: mix3([-0.2, -0.4, 0.5], [0.42 + ab, 0.86, 0.12], k), m1: mix3([-0.2, -0.4, 0.5], [0.42 - ab, 0.86, 0.12], k), h0: n % 2 ? "aberta" : "punho", h1: n % 2 ? "aberta" : "punho", cp: -0.12, np: -0.15, y: pul, ny: 0.4 * ol.ny! }), w: { pos: [x, sobe, z], ry } }; }} />; }))}</>);

// ================================================================ a tentativa: um relógio só para o chute, a defesa e a bola ================================================================
/** o pé encosta na bola · a bola chega na luva · ele já está de pé, penteado */
export const KI = 0.6, CA = 0.98, PEZ = 1.42;
/** quem chuta: corre de z = 6,1, chuta com a direita, murcha. `u` = o relógio da tentativa */
export const chutador = (u: number, murcha = true): S => { const k = cl(u / KI), z = mix(6.15, 4.3, k), corr = P0(F.determinado, corre((6.15 - z) * 7.4 + 1.1, 1));
  const ch = seq(u, [[KI - 0.2, [F.determinado, { f0: [0.05, 0.42, -0.8], m0: [0.7, 0.1, -0.5], m1: [0.6, 0.25, 0.6], h0: "punho", h1: "punho", cp: 0.12, pit: 0.1 }]], [KI, [F.fogo, { f0: [0, 0.42, 0.95], cp: -0.14, pit: -0.1, m0: [0.7, 0.25, 0.55], m1: [0.7, 0.05, -0.5], y: 0.06 }], 0.08, "out"], [KI + 0.3, [F.esperanca, { f0: [0, 0, 0.12], cp: 0.06, pit: 0, y: 0, m0: [0.3, -0.5, 0.35], m1: [0.3, -0.5, 0.35] }], 0.18], ...(murcha ? [[CA + 0.16, [F.tedio, { f0: [0, 0, 0], cp: 0.22, np: 0.2, sh: -0.3, m0: [0.12, -0.96, 0.1], m1: [0.12, -0.96, 0.1], h0: "solta", h1: "solta" }], 0.24] as any] : [])]);
  return { p: blend(corr, ch, sm(KI - 0.24, KI - 0.1, u)), w: Wr(mix(0.62, 0.16, k), z, PI + 0.16 * (1 - k)) }; };
/** a guarda do Breno: pronto, balançando */
export const guarda = (u: number): Pose => P0(F.sagaz, { ag: 0.3 + 0.06 * Math.sin(u * 7), m0: [0.72, -0.28, 0.42], m1: [0.72, -0.28, 0.42], h0: "aberta", h1: "aberta", cp: 0.16, rol: 0.05 * Math.sin(u * 3.5), f0: [0.18, 0, 0], f1: [0.18, 0, 0] });
/** o voo para o lado `l` (1 = direita de quem chuta). `k` 0..1 = no ar; `alvo` = onde a luva tem de chegar; `cai` 0..1 = já no chão */
export const voo = (l: 1 | -1, k: number, alvo: V3, cai = 0, cara: PoseP = F.determinado): S => { const e = sm(0, 1, k), fora = l > 0 ? 1 : 0; void fora; return { p: P0(cara, { ag: 0.3 * (1 - e), fz: l * 1.28 * e + l * 0.24 * cai, cp: -0.1 * e, m0: [0.25, 0.95, 0.15], m1: [0.25, 0.95, 0.15], h0: "aberta", h1: "aberta", f0: [0.1 + 0.2 * e, 0, l > 0 ? -0.35 * e : 0.3 * e], f1: [0.1 + 0.2 * e, 0, l > 0 ? 0.3 * e : -0.35 * e], nr: -l * 0.45 * e, np: -0.1 * e }), w: { ...Wr(l * 0.5 * e, 0.12, 0, undefined, 0.36 * Math.sin(PI * cl(k * 0.72)) - 0.42 * cai), w0: [add3(alvo, [-0.12, 0, 0]), cl(e * 1.4 - 0.4)], w1: [add3(alvo, [0.12, 0, 0]), cl(e * 1.4 - 0.4)] } }; };
export const alvoDe = (l: 1 | -1, alto = 1.0): V3 => [l * 1.74, alto, 0.26];
/** já de pé, penteado: a bola debaixo do braço, a outra mão no cabelo */
export const posando = (l: 1 | -1, u: number): S => ({ p: seq(u, [[PEZ, [F.sagaz, { m0: [0.5, -0.45, 0.35], m1: [0.36, -0.5, 0.32], h1: "solta", h0: "solta", cr: 0.12, sq: 0.08 }]], [PEZ + 0.1, [F.sorriso, { sq: 0, m0: [0.22, 0.78, 0.2], h0: "aberta", nr: 0.2, cr: 0.16, hx: 0.05, o0: 0.45, o1: 0.45 }], 0.14, "back"], [PEZ + 0.34, [F.sorriso, { m0: [0.34, 0.7, -0.05], np: -0.12, nr: 0.26, o0: 0.05, o1: 0.05 }], 0.2], [PEZ + 0.62, [F.sagaz, { m0: [0.3, -0.62, 0.14], h0: "punho", np: 0, nr: 0.1 }], 0.18]]), w: Wr(l * 0.9, 0.2, 0.1 * l) });
export const goleiro = (l: 1 | -1, u: number, alto = 1.0): S => (u < PEZ ? voando(l, u, alto) : posando(l, u));
const voando = (l: 1 | -1, u: number, alto: number): S => { const k = cl((u - KI + 0.04) / (CA - KI)); if (k <= 0) return { p: guarda(u), w: Wr(0, 0.12) }; const s = voo(l, k, alvoDe(l, alto), sm(CA + 0.08, CA + 0.3, u), u > CA ? F.sagaz : F.determinado), g = guarda(u), m = sm(0, 0.22, k); return { p: blend(g, s.p, m), w: s.w }; };
/** a bola da tentativa */
export const bolaT = (l: 1 | -1, u: number, alto = 1.0): V3 => { if (u < KI) return MARCA; if (u < CA) { const k = (u - KI) / (CA - KI), a = alvoDe(l, alto); return [mix(0, a[0], k), mix(RP, a[1], k) + 0.32 * 4 * k * (1 - k), mix(4, a[2], k)]; } const s = goleiro(l, u, alto); if (u < PEZ) return entreMaos(BRENO_GOL, s, 0.06); const h = maoDe(BRENO_GOL, s, 1, 0.02); return [h[0] - 0.02, h[1] + 0.03, h[2] + 0.1]; };
export const BolaDele: React.FC<{ p: V3; giro?: number; sq?: number }> = ({ p, giro = 0, sq = 0 }) => <BolaNova p={p} r={RP} giro={[giro, 0.4, 0]} sq={sq} dir={[0, 0, -1]} />;

// ================================================================ passarinho, bolo, botijão ================================================================
/** um pardalzinho redondo. `ry` corpo, `cab` giro da cabeça, `pio` 0..1 bico aberto */
export const Pardal: React.FC<{ p: V3; ry?: number; cab?: number; baixo?: number; pio?: number; s?: number; asa?: number }> = ({ p, ry = 0, cab = 0, baixo = 0, pio = 0, s = 1, asa = 0 }) => (<group position={p} rotation={[0, ry, 0]} scale={s}>
  <P geo={GEO.sph} m="veludo" c="#8a5f3e" p={[0, 0.062, 0]} r={[0.35, 0, 0]} s={[0.085, 0.08, 0.115]} traco={0.35} /><P geo={GEO.sph} m="veludo" c="#f3e4cc" p={[0, 0.052, 0.018]} s={[0.074, 0.07, 0.09]} />
  <P geo={GEO.sph} m="veludo" c="#6d472c" p={[0, 0.056, -0.075]} r={[-0.5, 0, 0]} s={[0.036, 0.014, 0.075]} traco={0.35} />
  {[-1, 1].map((k) => <P key={k} geo={GEO.sph} m="veludo" c="#6d472c" p={[k * (0.04 + 0.03 * asa), 0.068 + 0.02 * asa, -0.012]} r={[0.2, 0, k * (0.2 + 1.1 * asa)]} s={[0.018 + 0.05 * asa, 0.052, 0.08]} />)}
  <group position={[0, 0.112, 0.036]} rotation={[baixo, cab, 0]}><P geo={GEO.sph} m="veludo" c="#a06a3c" s={0.074} traco={0.35} /><P geo={GEO.sph} m="veludo" c="#fff6e4" p={[0, -0.012, 0.012]} s={[0.066, 0.05, 0.058]} />{[-1, 1].map((k) => <P key={k} geo={GEO.sph} m="plasticoBrilho" c="#17122a" p={[k * 0.026, 0.008, 0.024]} s={0.015} />)}{[1, -1].map((k) => <P key={k} geo={geo("tp11-bico", () => new THREE.ConeGeometry(0.5, 1, 8))} m="plastico" c="#ffb52e" p={[0, -0.004 + k * 0.003, 0.044]} r={[PI / 2 - k * 0.3 * pio, 0, 0]} s={[0.018, 0.024, 0.009]} />)}</group>
  {[-1, 1].map((k) => <Cano key={k} reto pts={[[k * 0.018, 0.03, 0.01], [k * 0.02, 0, 0.018]]} d={0.006} m="plastico" c="#e8902e" />)}</group>);

/** metade do bolo quadrado de chocolate. Zero no meio da base; a face partida olha para `lado`·x. Migalha, recheio, confeito e uma marca de garfo de quem não aguentou esperar */
export const MeioBolo: React.FC<{ p?: V3; r?: V3; s?: number; lado?: 1 | -1; morde?: number; prato?: boolean }> = ({ p, r, s = 1, lado = 1, morde = 0, prato }) => { const L = 0.13 * (1 - 0.32 * morde), X = lado * 0.5 * (0.13 - L); return (<group position={p} rotation={r} scale={s}>
  {prato ? <Torno pts={[[0, 0], [0.13, 0], [0.165, 0.014], [0.168, 0.019], [0.128, 0.007], [0, 0.007]]} rd={0.002} p={[0, -0.007, 0]} m="louca" c="#eaf6ff" seg={40} /> : null}
  <group position={[-X, 0, 0]}>
    {[0.028, 0.098].map((y, i) => <Caixa key={y} s={[L - 0.006, 0.054, 0.2]} p={[0, y, 0]} rd={0.006} torta={0.4} m="terra" c={i ? "#8a4a26" : "#7d4020"} o={{ m: 0.05 }} />)}
    <Caixa s={[L - 0.002, 0.02, 0.204]} p={[0, 0.063, 0]} rd={0.009} m="louca" c="#fff1dc" /><Caixa s={[L + 0.004, 0.03, 0.216]} p={[-lado * 0.004, 0.136, 0]} rd={0.013} torta={0.3} m="plasticoBrilho" c="#5a2c18" traco={0.4} />
    <Caixa s={[0.012, 0.13, 0.214]} p={[-lado * (L / 2 + 0.002), 0.068, 0]} rd={0.005} m="plasticoBrilho" c="#5a2c18" />{[-1, 1].map((k) => <Caixa key={k} s={[L, 0.13, 0.01]} p={[0, 0.068, k * 0.104]} rd={0.004} m="plasticoBrilho" c="#5a2c18" />)}
    <Copias geo={geo("tp11-migalha", () => new THREE.IcosahedronGeometry(0.5, 0))} m="terra" c="#9a5a30" ms={Array.from({ length: 34 }, (_, i): [V3, V3, number] => [[lado * (L / 2 - 0.001), 0.006 + 0.112 * rnd(i * 3.1), (rnd(i * 5.7) - 0.5) * 0.19], [i, i * 2, 0], 0.007 + 0.013 * rnd(i * 7)])} />
    <Copias geo={geo("tp11-confeito", () => new THREE.CapsuleGeometry(0.5, 1.4, 3, 7))} m="plasticoBrilho" ms={Array.from({ length: 22 }, (_, i): [V3, V3, number, string] => [[(rnd(i * 3) - 0.5) * L * 0.86, 0.153, (rnd(i * 7) - 0.5) * 0.19], [PI / 2, 0, rnd(i) * 6], 0.0062, ["#ff5f8d", "#ffd23f", "#4fc3ff", "#ffffff", "#7be07b"][i % 5]])} />
  </group></group>); };

/** botijão de gás azul: 0,36 de largura, 0,5 de altura; zero no centro, alça para +y */
export const Botijao: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number }> = ({ p, q, r, s = 1 }) => (<group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })} scale={s}>
  <Torno pts={[[0, -0.2], [0.09, -0.2], [0.15, -0.17], [0.18, -0.11], [0.182, 0.06], [0.16, 0.135], [0.1, 0.18], [0.03, 0.192], [0, 0.192]]} rd={0.02} m="metalPintado" c="#2f7fe0" o={{ gasto: 0.8, sob: "#7d8fa8", lasca: 0.3, mancha: 0.5 }} traco={0.9} />
  <Torno pts={[[0.183, -0.028], [0.19, -0.028], [0.19, -0.008], [0.183, -0.008]]} rd={0.002} m="metalPintado" c="#235fb0" /><Torno pts={[[0.125, -0.25], [0.135, -0.25], [0.135, -0.18], [0.125, -0.18]]} rd={0.003} m="metalPintado" c="#235fb0" traco={0.6} />
  <P geo={geo("tp11-alca", () => new THREE.CylinderGeometry(0.105, 0.11, 0.1, 30, 1, true, 0.5, 2 * PI - 1))} p={[0, 0.235, 0]} m="metalPintado" c="#2f7fe0" o={{ lado: THREE.DoubleSide }} /><P geo={geo("tp11-alcaB", () => new THREE.TorusGeometry(0.105, 0.012, 8, 30, 2 * PI - 1).rotateX(PI / 2).rotateY(-0.5 - PI / 2 + 0.5 + PI))} p={[0, 0.286, 0]} m="metalPintado" c="#5b9cf0" traco={0.6} />
  <Torno pts={[[0, 0.18], [0.028, 0.18], [0.028, 0.215], [0.014, 0.222], [0.014, 0.25], [0, 0.25]]} rd={0.003} m="latao" c="#e8b84a" /></group>);

// ================================================================ a ladeira ================================================================
/** quanto a rua sobe por metro andado para a esquerda (−x) */
export const SOBE_L = 0.27, TOPO_L = -4.4;
export const yLad = (x: number) => (x > TOPO_L ? -x : -TOPO_L) * SOBE_L + SOBE_L * 0.35 * Math.exp(-((x - TOPO_L) ** 2) / 0.5) * 0;
const pedraT = () => { const t = pinta("paralelo", 4, 2, 160, (g) => { g.fillStyle = "#8d86a0"; g.fillRect(-2, -1, 4, 2); for (let j = 0; j < 10; j++) for (let i = 0; i < 13; i++) { const x = -2 + (i + (j % 2) * 0.5) * 0.32, y = -1 + j * 0.2, h = rnd(i * 7 + j * 31); g.fillStyle = ["#b9b2c8", "#aaa3bc", "#c6bfd2", "#b0a5ae"][Math.floor(h * 4)]; g.beginPath(); (g as any).roundRect(x + 0.012, y + 0.012, 0.296, 0.176, 0.05); g.fill(); g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x + 0.04, y + 0.03, 0.2, 0.03); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const ladG = (z0: number, z1: number, dy: number, uv: number) => geo(`tp11-lad${z0}|${z1}|${dy}`, () => { const n = 60, g = new THREE.PlaneGeometry(1, 1, n, 4), a = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < a.count; i++) { const U = a.getX(i) + 0.5, V = a.getY(i) + 0.5, x = -18 + 34 * U, z = mix(z1, z0, V); a.setXYZ(i, x, yLad(x) + dy, z); u.setXY(i, x / uv, z / (uv / 2)); } g.computeVertexNormals(); return g; });
/** a rua do outro lado: sobe para a esquerda, casas em degraus, calçada com corrimão. A ação anda em z = 0 */
export const Ladeira: React.FC<{ t: number }> = ({ t }) => { const C = [["#ffd9a0", "#e8694a"], ["#bfe3ff", "#c9563c"], ["#ffc4c9", "#a4604a"], ["#fff1c9", "#e8694a"], ["#cdeec0", "#c9563c"], ["#e6d2ff", "#a4604a"]]; return (<>
  <Ceu t={t} /><Morro p={[-70, -10, -130]} s={1.3} seed={3} casas={20} /><Morro p={[50, -14, -120]} s={1.2} seed={8} casas={20} c="#55b566" />
  <P geo={ladG(1.6, -1.5, 0, 4)} m="pedra" c="#ffffff" o={{ map: pedraT(), m: 0.2, lado: THREE.DoubleSide }} sh={false} />
  <P geo={ladG(-1.5, -3.0, 0.1, 4)} m="concreto" c="#e4dac8" o={{ lado: THREE.DoubleSide }} sh={false} /><P geo={ladG(1.6, 9, -0.02, 4)} m="grama" c="#6cc04f" o={{ lado: THREE.DoubleSide }} sh={false} /><P geo={ladG(-3, -60, -0.05, 4)} m="grama" c="#69bd4d" o={{ lado: THREE.DoubleSide }} sh={false} />
  <Cano reto pts={[[16, yLad(16) + 0.06, -1.5], [TOPO_L, yLad(TOPO_L) + 0.06, -1.5]]} d={0.13} m="concreto" c="#cfc5b4" />
  {/* corrimão polido no meio, de tanta mão */}<Cano pts={[[10, yLad(10) + 0.85, -1.75], [2, yLad(2) + 0.85, -1.75], [TOPO_L, yLad(TOPO_L) + 0.85, -1.75], [TOPO_L - 0.3, yLad(TOPO_L) + 0.75, -1.75]]} reto d={0.055} m="metalPintado" c="#ffb52e" o={{ gasto: 1, sob: "#d9dfe8" }} />{Array.from({ length: 8 }, (_, i) => { const x = 9 - i * 1.9; return <Cano key={i} reto pts={[[x, yLad(x), -1.75], [x, yLad(x) + 0.85, -1.75]]} d={0.045} m="metalPintado" c="#ffb52e" />; })}
  {C.concat(C).slice(0, 9).map(([c, q], i) => { const x = 14 - i * 4.3; return <Casa key={i} p={[x, yLad(x - 1.6) - 0.55, -6.2 - 0.6 * rnd(i)]} s={0.98 + 0.12 * rnd(i * 3)} c={c} tel={q} />; })}
  {[[11.8, 1.5], [3.4, 1.2], [-5.4, 1.4], [-9.8, 1.6]].map(([x, s], i) => <Arbusto key={i} p={[x, yLad(x) + 0.02, -3.5]} s={s} flor={["#ff8fc0", "#ffd23f", "#ff9d5c", "#ffffff"][i]} />)}
  {[7.8, -6.6].map((x, i) => <Arvore key={x} p={[x, yLad(x), -4.2]} s={1.05} n={i + 2} t={t} />)}
</>); };
export { Copias, len3, kf };
