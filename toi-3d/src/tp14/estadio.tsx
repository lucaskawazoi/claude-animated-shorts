// O ESTÁDIO do sábado (TP14, cenas 7, 8 e 9): o campo de `src/pecas/campo` com duas mil pessoas. Medidas em `pecas/campo/planta.ts`: zero no meio do gramado, x para o gol da direita (o do placar, que ELE ataca), z para a arquibancada «frente»; portão da mãe em [0, 18,2].
// Quem está longe é cópia (`Publico`); quem está perto da lente (até 12) é elenco de verdade, no mesmo lugar e no mesmo gesto. Nada fora do quadro é desenhado.
//   <Estadio t={c.t} mo={0} pe={0..1} ceu={0..1} placar={[3, 0]} lances={["principal", "golD"]} />   luz: luzCampo("sol" | "nuvem" | "chuva", [x, y, z] onde está a ação, raio da sombra nítida)
//   Lugar reservado para alguém seu na arquibancada: <Vagos.Provider value={[vaga("frente", 1, 40)]}> em volta do Estadio; o ponto do assento é `assento("frente", 1, 40)`.
//   Câmera que anda no meio do público: <OlhoFixo.Provider value={posição da câmera no começo do plano}> para ninguém trocar de cópia para elenco no meio.
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { AlambradoNovo, BancoReserva, CabineNova, PlacarNovo } from "../pecas/campo/cabine";
import { ArquibancadaNova, naEscada } from "../pecas/campo/arquibancada";
import { Cantos, GolNovo, Gramado, Refletores } from "../pecas/campo/gramado";
import { D, DEGRAU, LANCES, Lance, W as WC, lugar, porDegrau } from "../pecas/campo/planta";
import { em, lista } from "../pecas/campo/uteis";
import { Copias, P, geo } from "../pecas/formas";
import { Ambiente } from "../pecas/luz";
import { Massa } from "../pecas/rua/fachada";
import * as R from "../cidade/moradores";
import { Def, F, PoseP, soma, seq, solve } from "../v4/atuar";
import { Dir } from "../v4/luz";
import { INK, desenho, toonM } from "../v4/malha";
import { Casa, Ceu, Morro, NuvemFofa } from "../v4/mundo";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { Vivo } from "../v4/palco";
import { CeuCidade } from "../cidade/ar";
import { Cidade as CidadeToda } from "../cidade/Cidade";
import { hora as horaDe } from "../cidade/horas";
import { poeHora } from "../cidade/materia";
import { HEROI } from "../elenco/gente";
import { CAIO } from "../elenco/rivais";
import { uniforme } from "../pecas/roupa/time";

export type NomeLance = Lance["nome"];
export type EstadioP = { t: number; /** molhado 0..1 */ mo?: number; /** público: 0 sentado … 1 de pé, em onda pelo x */ pe?: number; /** 0 olha o campo … 1 todo mundo olha para cima */ ceu?: number; /** [bolas DELES, bolas NOSSAS] */ placar?: [number, number]; /** só os lances que aparecem no quadro */ lances?: NomeLance[]; gente?: boolean; cabine?: boolean; /** a bola na rede do gol da direita: [u 0..1 na largura, v 0..1 travessão→chão, força] */ bate?: [number, number, number] | null };
const ROXO = "#6b4bd6", CREME = "#fff1d6", VERDE_T = "#17a38f", LARANJA = "#ff8f2e";
const TAU = 2 * PI, sen = Math.sin, cos = Math.cos;

// ---------------- luz ----------------
const LZ = {
  sol: { hem: ["#cfe2ff", "#b9a27c", 1.15], dir: [-0.55, 0.85, 0.6], c: "#ffe9c4", i: 2.5, mole: 0.08, amb: "rua", alto: "#2f86e6", baixo: "#bfe6ff" },
  nuvem: { hem: ["#d3dcf0", "#9a937f", 1.35], dir: [-0.55, 0.85, 0.6], c: "#f3e9d8", i: 1.35, mole: 0.4, amb: "rua", alto: "#6b93c8", baixo: "#d5e0ec" },
  chuva: { hem: ["#c6d0e6", "#7c7f8e", 1.35], dir: [-0.3, 0.9, 0.5], c: "#dfe6f8", i: 0.7, mole: 0.6, amb: "chuva", alto: "#7f8ba6", baixo: "#b4bfd0" },
} as const;
type LuzH = { hem: readonly [string, string, number]; dir: readonly [number, number, number]; c: string; i: number; mole: number; amb: string; alto: string; baixo: string };
const corEntre = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
/** 0 = sol · 1 = nuvem · 2 = chuva, com tudo entre eles */
const luzEntre = (h: number): LuzH => { const [a, b] = (h < 1 ? [LZ.sol, LZ.nuvem] : [LZ.nuvem, LZ.chuva]) as unknown as [LuzH, LuzH], k = Math.min(1, h < 1 ? Math.max(0, h) : h - 1), m = (x: number, y: number) => mix(x, y, k); return { hem: [corEntre(a.hem[0], b.hem[0], k), corEntre(a.hem[1], b.hem[1], k), m(a.hem[2], b.hem[2])], dir: [m(a.dir[0], b.dir[0]), m(a.dir[1], b.dir[1]), m(a.dir[2], b.dir[2])], c: corEntre(a.c, b.c, k), i: m(a.i, b.i), mole: m(a.mole, b.mole), amb: k < 0.5 ? a.amb : b.amb, alto: corEntre(a.alto, b.alto, k), baixo: corEntre(a.baixo, b.baixo, k) }; };
/** a luz do sábado, com o céu. Vai em `luz` da Saida. `hora` = nome ou número (0 sol, 1 nuvem, 2 chuva, 0.4 no meio do caminho). `alvo` = onde está a ação; `r` = raio (m) da sombra nítida */
export const luzCampo = (hora: "sol" | "nuvem" | "chuva" | number, alvo: V3 = [0, 0, 0], r = 9, semCeu = false): React.ReactNode => { const l = (typeof hora === "number" ? luzEntre(hora) : LZ[hora]) as LuzH; return <><hemisphereLight args={l.hem as unknown as [string, string, number]} /><Dir dir={l.dir as unknown as V3} alvo={alvo} c={l.c} i={l.i} r={r} far={Math.max(60, r * 8)} sombra mole={l.mole} /><Ambiente a={l.amb as any} />{semCeu ? null : <Ceu alto={l.alto} baixo={l.baixo} nuvens={false} />}</>; };

// ---------------- os lugares ----------------
/** onde o quadril senta (metros) e para onde a pessoa olha */
export const assento = (nome: NomeLance, i: number, j: number) => lugar(LANCES.find((l) => l.nome === nome)!, i, j);
export const vaga = (nome: NomeLance, i: number, j: number) => `${nome}|${i}|${j}`;
/** lugares que o público não ocupa (são de gente sua) */
export const Vagos = React.createContext<string[]>([]);
/** de onde se mede quem está perto (padrão: a câmera do quadro) */
export const OlhoFixo = React.createContext<V3 | null>(null);
/** quantos do público, no máximo, viram gente do elenco no quadro (cada um pesa ≈ 0,27 M triângulos; as cópias não pesam) */
export const TetoElenco = React.createContext(12);
/** a partir de quantos pontos de altura a cópia do público usa o desenho cheio. Só sobe em telefoto com a arquibancada inteira no quadro */
export const DetalheCopia = React.createContext(95);
const CABELO = ["#3a2c24", "#5a3018", "#8a4a22", "#d9973c", "#f0b84a", "#1f1a2e", "#a8502a", "#6d3616", "#c9c3d6", "#4a2812"], ROUPA = ["#ff9a4a", "#ffc42a", "#2f7be0", "#43b05c", "#ff8fb8", "#ff8a2e", "#8f55f0", "#2fb0a0", "#fff3da", "#4fb4ff", "#ffd86a", "#b8e07a"], CALCA = ["#3b4a8f", "#27509a", "#5a4a7c", "#7a5a3c", "#2f6f6a", "#8a3f5a", "#d9c08c", "#33407a"], SAPATO = ["#ff8fb8", "#ffffff", "#ffc42a", "#2f7be0", "#43b05c", "#3b3560"], BONE = ["#ff8fb8", "#2f7be0", "#ffc42a", "#43b05c", "#fff3da", "#ff8a2e"];
type Pes = { k: string; b: V3; ry: number; h: number; g: number; s: number; ux: number; corte: number; cab: string; cha: string; cor: string; pano: number; cal: string; sap: string; jeito: number; susto: number };
/** quem mora em cada assento: conta feita uma vez */
const povo = (l: Lance): Pes[] => lista(`tp14-povo-${l.nome}`, () => { const L: Pes[] = [], n = porDegrau(l), s0 = { principal: 11, frente: 5011, golE: 9011, golD: 12011 }[l.nome], pg = <T,>(a: T[], q: number) => a[Math.floor(q * a.length) % a.length]; for (let i = 0; i < l.n; i++) for (let j = 0; j < n; j++) { const s = s0 + i * 131 + j * 1.618, r = (a: number) => rnd(s * 1.37 + a * 7.77); if (naEscada(l, j) || r(0) < 0.022) continue; const { p, ry } = lugar(l, i, j), x = -l.w / 2 + (j + 0.5) * DEGRAU.lugar; if (l.nome === "principal" && i === l.n - 1 && Math.abs(x) < 2.1) continue; const crianca = r(1) < 0.2;
  L.push({ k: vaga(l.nome, i, j), b: [p[0] + 0.06 * (r(2) - 0.5), p[1], p[2]], ry: ry + 0.34 * (r(3) - 0.5) + (l.w > 30 ? -0.45 * cos(ry) * (p[0] / 30) : 0), h: crianca ? 0.74 + 0.14 * r(4) : 0.95 + 0.16 * r(4), g: 0.92 + 0.26 * r(5), s, ux: cl((p[0] + 34) / 68), corte: Math.floor(r(6) * 11), cab: pg(CABELO, r(7)), cha: pg(BONE, r(8)), cor: pg(ROUPA, r(9)), pano: Math.floor(r(10) * 3), cal: pg(CALCA, r(11)), sap: pg(SAPATO, r(12)), jeito: r(13), susto: r(14) }); } return L; });

// ---------------- o corpo da cópia ----------------
const LB = 0.25, LC = 0.24;
const G = (k: string, q: 0 | 1, f: (q: 0 | 1) => THREE.BufferGeometry) => { const g = geo(`tp14-pub-${k}${q}`, () => f(q)); g.userData.inteira = true; return g; };
const RY: [number, number][] = [[0.12, -0.075], [0.2, -0.04], [0.225, 0.04], [0.232, 0.14], [0.222, 0.26], [0.2, 0.38], [0.16, 0.47], [0.085, 0.53]];
const troncoG = (q: 0 | 1) => G("tronco", q, (q) => { const n = q ? 14 : 8, Y = q ? RY : [RY[0], RY[2], RY[4], RY[6], RY[7]]; return new Massa().malha(n, Y.length - 1, (i, j) => { const a = (i / n) * TAU, [r, y] = Y[j]; return { p: [cos(a) * r, y, -sen(a) * r * 0.82], u: i / n, v: (y + 0.075) / 0.605 }; }, true).geo(); });
const cano = (k: string, r0: number, r1: number, L: number) => (q: 0 | 1) => G(k, q, (q) => new THREE.CylinderGeometry(r0, r1, L, q ? 9 : 5, 1, true).translate(0, -L / 2, 0));
const bracoG = cano("braco", 0.084, 0.074, LB + 0.02), anteG = cano("ante", 0.076, 0.07, LB - 0.02);
const maoG = (q: 0 | 1) => G("mao", q, (q) => { const m = new Massa().add(new THREE.SphereGeometry(0.083, q ? 10 : 6, q ? 7 : 4)); if (q) m.add(new THREE.SphereGeometry(0.04, 7, 5), [0.055, -0.05, 0.03]); return m.geo(); });
const par = (k: string, f: (m: Massa, x: number, q: 0 | 1) => void) => (q: 0 | 1) => G(k, q, (q) => { const m = new Massa(); f(m, 0.1, q); f(m, -0.1, q); return m.geo(); });
const coxaG = par("coxa", (m, x, q) => m.add(new THREE.CylinderGeometry(0.09, 0.08, LC, q ? 9 : 5, 1, true), [x, -LC / 2, 0])), canelaG = par("canela", (m, x, q) => m.add(new THREE.CylinderGeometry(0.082, 0.074, LC - 0.05, q ? 9 : 5, 1, true), [x, -(LC - 0.05) / 2, 0]).add(new THREE.SphereGeometry(0.081, q ? 8 : 5, q ? 6 : 3), [x, 0, 0])), tenisG = par("tenis", (m, x, q) => m.add(new THREE.SphereGeometry(0.5, q ? 10 : 6, q ? 7 : 4), [x * 1.1, -LC + 0.06, 0.05], [0, x > 0 ? 0.14 : -0.14, 0], [0.18, 0.14, 0.29]));
const cabecaG = (q: 0 | 1) => G("cabeca", q, (q) => { const m = new Massa().add(new THREE.SphereGeometry(0.5, q ? 26 : 12, q ? 18 : 9), [0, 0, 0], [0, 0, 0], [0.6, 0.56, 0.56]), n0 = m.n; for (const k of [-1, 1]) m.add(new THREE.SphereGeometry(0.5, q ? 9 : 5, q ? 7 : 4), [k * 0.295, -0.03, 0], [0, 0, 0], [0.085, 0.13, 0.1]); for (let i = n0; i < m.n; i++) { m.U[i * 2] = 0.78; m.U[i * 2 + 1] = 0.5; } return m.geo(); });
const cachecolG = (q: 0 | 1) => G("cachecol", q, (q) => { const n = q ? 14 : 5; return new Massa().malha(n, 1, (i, j) => { const u = i / n - 0.5; return { p: [u, (j - 0.5) * 0.19 - 0.12 * cos(u * PI), 0.02 * sen(u * 9)], u: u * 5, v: j }; }).malha(n, 1, (i, j) => { const u = 0.5 - i / n; return { p: [u, (j - 0.5) * 0.19 - 0.12 * cos(u * PI), 0.02 * sen(u * 9)], u: u * 5, v: j }; }).geo(); });
// cabelos e chapéus, no espaço da cabeça
const nuca = (a: number) => 0.31 + 0.36 * (0.5 - 0.5 * cos(a)) + 0.07 * sen(a) ** 2;
const capa = (m: Massa, q: 0 | 1, K: number, borda: (a: number) => number, onda = 0.03) => { const n = q ? 24 : 11, A = q ? [1, 1, 0.86, 0.68, 0.48, 0.3, 0.14, 0] : [1, 0.98, 0.66, 0.32, 0]; return m.malha(n, A.length - 1, (i, j) => { const a = (i / n) * TAU, f = borda(a) * A[j], k = j === 0 ? 0.98 : K * (1 + onda * sen(a * 6 + j * 0.4) * Math.min(1, f * 3)); return { p: [sen(a) * sen(f * PI) * 0.3 * k, cos(f * PI) * 0.28 * k, cos(a) * sen(f * PI) * 0.28 * k] }; }, true); };
const bl = (m: Massa, q: 0 | 1, p: V3, s: V3 | number) => m.add(new THREE.SphereGeometry(0.5, q ? 14 : 7, q ? 10 : 5), p, [0, 0, 0], s), franja = (a: number) => nuca(a) + (cos(a) > 0.1 ? 0.028 * sen(a * 9 + 0.6) : 0.015 * sen(a * 8));
const cn = (m: Massa, q: 0 | 1, pts: V3[], r: (u: number) => number) => m.cano(pts, r, q ? 9 : 5);
/** 0 cuia · 1 comprido · 2 cachos · 3 coque · 4 maria-chiquinha · 5 topete · 6 cuia curta · 7 boné · 8 gorro com pompom · 9 chapéu de palha · 10 quase careca */
const CORTES: ((m: Massa, q: 0 | 1) => void)[] = [
  (m, q) => capa(m, q, 1.12, franja), (m, q) => { capa(m, q, 1.11, (a) => franja(a) + 0.05); bl(m, q, [0, -0.13, -0.17], [0.62, 0.68, 0.32]); for (const k of [-1, 1]) cn(m, q, [[k * 0.27, 0.1, 0.08], [k * 0.335, -0.12, 0.06], [k * 0.29, -0.4, 0.05]], (u) => 0.075 - 0.045 * u); },
  (m, q) => { capa(m, q, 1.07, (a) => nuca(a) - 0.03); const n = q ? 26 : 12; for (let i = 0; i < n; i++) { const h = (i + 0.4) / n, a = i * 2.39996, f = Math.acos(1 - 1.62 * h) / PI; if (f > nuca(a) + 0.03) continue; m.add(new THREE.SphereGeometry(0.5, q ? 9 : 5, q ? 7 : 4), [sen(a) * sen(f * PI) * 0.36, cos(f * PI) * 0.34, cos(a) * sen(f * PI) * 0.34], [0, 0, 0], (q ? 0.18 : 0.26) + 0.035 * rnd(i)); } },
  (m, q) => { capa(m, q, 1.11, franja); bl(m, q, [0, 0.36, -0.1], 0.27); }, (m, q) => { capa(m, q, 1.11, franja); for (const k of [-1, 1]) cn(m, q, [[k * 0.3, 0.1, -0.05], [k * 0.44, 0.1, -0.05], [k * 0.5, -0.05, -0.04], [k * 0.46, -0.24, -0.02]], (u) => 0.05 + 0.06 * sen(PI * Math.min(1, 0.15 + u * 0.95))); },
  (m, q) => { capa(m, q, 1.1, (a) => nuca(a) - 0.02); cn(m, q, [[0, 0.14, 0.05], [0, 0.34, 0.1], [0.01, 0.47, 0.19], [0, 0.49, 0.31], [-0.01, 0.43, 0.38]], (u) => 0.19 * (1 - u) ** 0.62 + 0.03); }, (m, q) => capa(m, q, 1.08, (a) => nuca(a) - 0.06, 0.015),
  (m, q) => { capa(m, q, 1.2, (a) => 0.36 + 0.2 * (0.5 - 0.5 * cos(a)), 0.012); const n = q ? 12 : 6; for (const v of [1, -1]) m.malha(n, 1, (i, j) => { const a = v * (i / n - 0.5) * 1.9, r = 0.29 + (j ? 0.19 : 0) * cos(a * 0.75); return { p: [sen(a) * r, 0.16 - 0.02 * j + (v > 0 ? 0 : 0.012), cos(a) * r] }; }); },
  (m, q) => { capa(m, q, 1.2, (a) => 0.4 + 0.2 * (0.5 - 0.5 * cos(a)), 0.012); bl(m, q, [0, 0.38, -0.02], 0.19); }, (m, q) => { const f: [number, number][] = [[0.27, 0.14], [0.5, 0.14], [0.5, 0.165], [0.3, 0.19], [0.255, 0.36], [0.19, 0.43], [0.01, 0.44]], n = q ? 22 : 10; m.malha(n, 6, (i, j) => { const a = (i / n) * TAU, [r, y] = f[j]; return { p: [sen(a) * r * (1 + 0.02 * sen(a * 3)), y + 0.02 * sen(a * 2), cos(a) * r] }; }, true); },
  (m, q) => { for (const k of [-1, 1]) bl(m, q, [k * 0.26, 0.03, -0.1], [0.13, 0.2, 0.24]); cn(m, q, [[0, 0.27, 0.02], [0.03, 0.36, 0.03], [0.08, 0.37, 0.07]], () => 0.014); }];
const corteG = (k: number, q: 0 | 1) => G(`corte${k}`, q, (q) => { const m = new Massa(); CORTES[k](m, q); return m.geo(); });
const ehChapeu = (k: number) => k === 7 || k === 8 || k === 9;
// roupa: branca com desenho mais escuro; a cor vem da cópia
const panoT = (k: number) => desenho(`tp14-pub-pano${k}`, 1, 1, 128, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#b9b2cc"; g.fillRect(-0.5, 0.39, 1, 0.08); g.fillRect(-0.5, -0.5, 1, 0.09); if (k === 1) for (let i = 0; i < 4; i++) g.fillRect(-0.5, -0.32 + i * 0.17, 1, 0.075); if (k === 2) { g.fillRect(-0.262, -0.5, 0.024, 1); g.fillStyle = "#ffffff"; for (const y of [-0.25, 0, 0.25]) { g.beginPath(); g.arc(-0.25, y, 0.016, 0, 7); g.fill(); } } });
const listraT = () => desenho("tp14-pub-cachecol", 1, 1, 64, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#8f86a8"; g.fillRect(-0.5, -0.5, 0.5, 1); });
/** as caras: 0 sorriso · 1 grita de alegria · 2 surpresa · 3 ri de olho fechado · 4 assobia olhando para cima · 5 atento */
const caraT = (k: number) => desenho(`tp14-pub-cara${k}`, 2, 1, 640, (g) => { g.fillStyle = "#fffaf4"; g.fillRect(-1, -0.5, 2, 1); g.save(); g.translate(-0.5, 0); g.scale(1.06, 1.137); g.lineCap = g.lineJoin = "round"; const T = INK, oval = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, risco = (w: number, f: () => void, c = T) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); f(); g.stroke(); };
  for (const s of [-1, 1]) { oval(s * 0.175, 0.07, 0.05, 0.034, "#ffb0b6"); if (k === 1 || k === 3) risco(0.022, () => { g.moveTo(s * 0.108 - 0.05, 0.012); g.quadraticCurveTo(s * 0.108, -0.075, s * 0.108 + 0.05, 0.012); }); else if (k === 2) { oval(s * 0.105, -0.025, 0.078, 0.092, T); oval(s * 0.105, -0.025, 0.063, 0.077, "#ffffff"); oval(s * 0.1, -0.045, 0.032, 0.042, T); } else if (k === 4) { oval(s * 0.105, -0.02, 0.058, 0.07, T); oval(s * 0.105, -0.02, 0.045, 0.057, "#ffffff"); oval(s * 0.105, -0.05, 0.028, 0.032, T); } else { oval(s * 0.105, -0.012, 0.038, 0.06, T); oval(s * 0.105 - 0.012, -0.034, 0.013, 0.015, "#ffffff"); }
    const y = k === 2 || k === 4 ? -0.155 : k === 1 ? -0.125 : -0.115; risco(0.02, () => { g.moveTo(s * 0.05, y); g.quadraticCurveTo(s * 0.105, y - (k === 5 ? 0.012 : 0.032), s * 0.162, y + 0.008); }, "#3b2a26"); }
  risco(0.013, () => { g.moveTo(0.008, 0.005); g.quadraticCurveTo(0.036, 0.045, 0.006, 0.055); });
  if (k === 2) oval(0, 0.145, 0.045, 0.055, "#7c1f33"); else if (k === 4) { oval(0.01, 0.14, 0.027, 0.03, T); oval(0.01, 0.14, 0.013, 0.015, "#7c1f33"); } else if (k === 5) risco(0.016, () => { g.moveTo(-0.055, 0.128); g.quadraticCurveTo(0, 0.142, 0.055, 0.126); }); else { const w = k === 1 ? 0.12 : 0.1, h = k === 1 ? 0.15 : k === 3 ? 0.085 : 0.062, y0 = k === 1 ? 0.088 : 0.102, boca = () => { g.beginPath(); g.moveTo(-w, y0); g.quadraticCurveTo(0, y0 + 0.02, w, y0); g.bezierCurveTo(w * 0.95, y0 + h * 1.25, -w * 0.95, y0 + h * 1.25, -w, y0); }; g.save(); boca(); g.fillStyle = "#7c1f33"; g.fill(); g.clip(); oval(0, y0 + h * 1.02, w * 0.6, h * 0.42, "#ff8a96"); g.fillStyle = "#fffdf8"; g.fillRect(-w, y0 - 0.01, 2 * w, h * 0.36); g.restore(); boca(); g.strokeStyle = T; g.lineWidth = 0.013; g.stroke(); } g.restore(); });
// contorno para cópias: como `inkM`, mas a normal gira com a cópia
let INKC: THREE.MeshBasicMaterial | undefined;
const inkC = () => (INKC ??= (() => { const m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
  #ifdef USE_INSTANCING
  mat3 iN = mat3(instanceMatrix); vec3 oI = normal / vec3(dot(iN[0], iN[0]), dot(iN[1], iN[1]), dot(iN[2], iN[2])); vec3 oN = normalize(normalMatrix * (iN * oI));
  #else
  vec3 oN = normalize(normalMatrix * normal);
  #endif
  vec2 oD = (projectionMatrix * vec4(oN, 0.0)).xy; float oL = length(oD), oF = max(1.25 / 540.0 * gl_Position.w, 0.013 * projectionMatrix[1][1]);
  if (oL > 1e-5) { oD /= oL; float asp = projectionMatrix[1][1] / projectionMatrix[0][0]; gl_Position.xy += vec2(oD.x / asp, oD.y) * oF; }`); }; m.customProgramCacheKey = () => "tp14-ink-copia"; return m; })());

/** um monte de cópias que muda a cada quadro, com o contorno na mesma conta */
class Monte { L: { m: THREE.Matrix4; c: THREE.Color }[] = []; n = 0; poe(m: THREE.Matrix4, c: string) { const e = this.L[this.n] ?? (this.L[this.n] = { m: new THREE.Matrix4(), c: new THREE.Color() }); e.m.copy(m); e.c.set(c); this.n++; } }
const Lote: React.FC<{ g: THREE.BufferGeometry; m: THREE.Material; l: Monte; teto: number; ink?: boolean; sh?: boolean }> = ({ g, m, l, teto, ink = true, sh = true }) => { const I = React.useMemo(() => { const i = new THREE.InstancedMesh(g, m, teto); i.setColorAt(0, new THREE.Color()); i.frustumCulled = false; let k: THREE.InstancedMesh | null = null; if (ink) { k = new THREE.InstancedMesh(g, inkC(), 1); k.instanceMatrix = i.instanceMatrix; k.frustumCulled = false; } i.name = "publico"; if (k) k.name = "publico-traco"; return { i, k }; }, [g, m, teto, ink]);
  const n = Math.min(teto, l.n); for (let e = 0; e < n; e++) { I.i.setMatrixAt(e, l.L[e].m); I.i.setColorAt(e, l.L[e].c); } I.i.count = n; if (I.k) I.k.count = n; I.i.visible = n > 0; if (I.k) I.k.visible = n > 0; I.i.instanceMatrix.needsUpdate = true; I.i.instanceColor!.needsUpdate = true; I.i.castShadow = sh; I.i.receiveShadow = true; return <><primitive object={I.i} />{I.k ? <primitive object={I.k} /> : null}</>; };

// ---------------- o que cada um faz ----------------
type Est = { st: number; c: number; y: number; ag: number; np: number; ny: number; nr: number; m: [V3, V3]; cara: number; cachecol: boolean };
/** gesto de uma pessoa no segundo `t`: sentada (0) a de pé (1), olhando o campo (0) ou o céu (1) */
const faz = (p: Pes, t: number, pe: number, ceu: number): Est => { const th = 0.02 + 0.7 * p.ux + 0.09 * p.susto, st = sm(th, th + 0.19, pe), ga = sm(0.45 * p.susto, 0.45 * p.susto + 0.5, ceu), f = t * (5.2 + 1.6 * p.jeito) + p.s, bate = 0.5 + 0.5 * sen(f * 2), J = p.jeito, vivo = 1 - ga;
  const joelho = (k: number): V3 => [k * 0.12, 0.13, 0.27], sentado = (k: number): V3 => (J < 0.3 ? [k * (0.035 + 0.1 * bate), 0.36, 0.3] : J < 0.42 && k > 0 ? [0.08, 0.62 - 0.22 * sm(0.2, 0.9, sen(t * 1.3 + p.s)), 0.32] : J < 0.55 ? [k * 0.16, 0.5, 0.26] : joelho(k)), alto = (k: number): V3 => (J < 0.5 ? [k * (0.34 + 0.07 * sen(f)), 0.9 + 0.04 * sen(f * 2), 0.08] : J < 0.66 ? [k * (0.04 + 0.12 * bate), 0.62, 0.32] : J < 0.8 ? (k > 0 ? [0.27, 0.93 + 0.05 * sen(f * 2), 0.12] : [-0.3, 0.16, 0.12]) : J < 0.88 ? [k * 0.42, 0.88 + 0.03 * sen(f), 0.05] : [k * 0.28, 0.72 + 0.03 * sen(f * 2), 0.2]);
  // olhando para cima: cada um com o seu pretexto, sempre o mesmo
  const cima = (k: number): V3 => (J < 0.22 ? (k > 0 ? [0.2, 0.86, 0.3] : [-0.27, -0.02, 0.06]) : J < 0.4 ? [k * 0.1, 0.06, -0.2] : J < 0.55 ? (k > 0 ? [0.42, 0.86 + 0.03 * sen(t * 5 + p.s), 0.2] : [-0.27, 0, 0.06]) : J < 0.7 ? (k > 0 ? [0.05, 0.5, 0.3] : [0.05, 0.2, 0.26]) : [k * 0.28, -0.02 + 0.2 * (1 - st), 0.06 + 0.14 * (1 - st)]);
  const m = [-1, 1].map((k) => { const a = sentado(k), b = alto(k), c = cima(k), o = sm(0.15, 0.95, st); return a.map((v, i) => mix(mix(v, b[i], o), c[i], ga)) as V3; }) as [V3, V3];
  const cara = ga > 0.5 ? [4, 2, 0, 4, 2][Math.floor(J * 37) % 5] : st > 0.45 ? [1, 1, 3, 1, 0][Math.floor(J * 41) % 5] : st > 0.02 ? 2 : [0, 5, 5, 0, 3][Math.floor(J * 43 + Math.floor(t * 0.35 + p.susto)) % 5];
  return { st, ga: 0, c: st, y: (0.13 * sen(PI * st) + 0.055 * st * Math.abs(sen(f))) * mix(1, 0, ga), ag: mix(0.1 + 0.05 * sen(t * 1.1 + p.s), 0.02 + 0.05 * sen(f) * vivo, st), np: mix(-0.02 + 0.05 * sen(t * 0.9 + p.s * 2) + 0.1 * (1 - st), -0.72 - 0.14 * p.susto, ga), ny: mix(0.22 * sen(t * 0.7 + p.s), 0.3 * (p.susto - 0.5), ga), nr: 0.06 * sen(t * 1.4 + p.s) * (1 + st), m, cara, cachecol: J >= 0.8 && J < 0.88 && st > 0.45 && ga < 0.4 } as Est; };

const REAIS: Def[] = lista("tp14-reais", () => { const muda = (d: Def, id: string, top: string, topD: string): Def => ({ ...d, id: d.id, top, topD }); void muda; return [...R.PASSANTES, R.PADEIRO, R.VARAL_ELA, R.CORREDORA, R.MAE_TEO, R.VELHINHO, R.DONA_PEDALINHO, R.PINTOR, R.DORRY, R.DONA_GATO]; });
/** gente do elenco num assento, no mesmo gesto da cópia que estaria ali */
export const NoAssento: React.FC<{ d: Def; nome: NomeLance; i: number; j: number; t: number; cam: V3; pe?: number; ceu?: number; q?: number; seed?: number; cara?: PoseP; cabeca?: React.ReactNode }> = ({ nome, i, j, ...r }) => { const a = assento(nome, i, j); return <Real {...r} b={a.p} ry={a.ry} p={povo(LANCES.find((l) => l.nome === nome)!).find((x) => x.k === vaga(nome, i, j)) ?? povo(LANCES[0])[j]} />; };
const CARAS: PoseP[] = [F.sorriso, F.alegre, { ...F.espanto, mo: 0.3 }, F.gargalha, { ...F.neutro, mo: 0.14, mr: 1, mw: 0.3, gy: 0.9 }, F.neutro];
const Real: React.FC<{ d: Def; b: V3; ry: number; p: Pes; t: number; cam: V3; pe?: number; ceu?: number; q?: number; seed?: number; cara?: PoseP; cabeca?: React.ReactNode }> = ({ d, b, ry, p, t, cam, pe = 0, ceu = 0, q = 384, seed, cara, cabeca }) => { const at = (T: number) => { const e = faz(p, T, pe, ceu), L = 0.62, mao = (v: V3, k: number): V3 => [(v[0] * k - 0.17) / L, (v[1] - 0.44) / L, v[2] / L], po: PoseP = { m0: mao(e.m[0], -1), m1: mao(e.m[1], 1), h0: e.st > 0.4 ? "aberta" : "solta", h1: e.st > 0.4 ? "aberta" : "solta", np: e.np, ny: e.ny, nr: e.nr, pit: e.ag * 0.6, gy: ceu > 0.4 ? 0.9 : 0 }, ps = soma(seq(T, [[0, [F.neutro, CARAS[e.cara], po, cara ?? {}]]]), {}), pel = solve(d, ps, { pos: [0, 0, 0], ry: 0 }).pel.y * d.k, s = sen(ry), c = cos(ry), y = mix(b[1] + 0.11 - pel, b[1] + 0.005, e.st) + e.y, pf = (k: number): V3 => [b[0] + k * 0.1 * c + 0.33 * s, b[1] - 0.19, b[2] - k * 0.1 * s + 0.33 * c], w = 1 - sm(0, 0.5, e.st);
  return { p: ps, w: { pos: [b[0], y, b[2]] as V3, ry, ...(w > 0.01 ? { wf0: [pf(-1), w] as [V3, number], wf1: [pf(1), w] as [V3, number] } : {}) } }; }; return <Vivo d={d} at={at} t={t} t0={t} cam={cam} q={q} lod={1} seed={seed ?? p.s % 97} semMola cabeca={cabeca} />; };

/** as cópias dos lances pedidos, só as do quadro; as 12 maiores viram elenco */
const TETO = 2300, X = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), E = new THREE.Euler(), UM = new THREE.Vector3(1, 1, 1);
const Publico: React.FC<{ t: number; pe: number; ceu: number; lances: NomeLance[]; mo: number }> = ({ t, pe, ceu, lances, mo }) => { const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera, vagos = React.useContext(Vagos), fixo = React.useContext(OlhoFixo), teto12 = React.useContext(TetoElenco), cheio = React.useContext(DetalheCopia), M = new Map<string, Monte>(), monte = (k: string) => { let m = M.get(k); if (!m) M.set(k, (m = new Monte())); return m; };
  cam.updateMatrixWorld(); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)), foco = 540 / Math.tan((cam.fov * PI) / 360), olho = new THREE.Vector3(...(fixo ?? [cam.position.x, cam.position.y, cam.position.z] as V3)), esf = new THREE.Sphere(new THREE.Vector3(), 1.15), fora = new Set(vagos), vis: { p: Pes; px: number }[] = [];
  for (const l of LANCES) if (lances.includes(l.nome)) for (const p of povo(l)) { if (fora.has(p.k)) continue; esf.center.set(p.b[0], p.b[1] + 0.8, p.b[2]); if (!fr.intersectsSphere(esf)) continue; vis.push({ p, px: (1.55 * p.h * foco) / Math.max(0.3, esf.center.distanceTo(olho)) }); }
  const perto = vis.filter((v) => v.px > 210).sort((a, b) => b.px - a.px || (a.p.k < b.p.k ? -1 : 1)).slice(0, teto12), sao = new Set(perto.map((v) => v.p.k)), usados = new Set<number>(), reais = [...perto].sort((a, b) => (a.p.k < b.p.k ? -1 : 1)).map(({ p }) => { let i = Math.floor(rnd(p.s * 3.1) * REAIS.length); while (usados.has(i)) i = (i + 1) % REAIS.length; usados.add(i); return { p, d: REAIS[i] }; });
  const B = new THREE.Matrix4(), T = new THREE.Matrix4(), K = new THREE.Matrix4(), N = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), O = new THREE.Vector3(), H = new THREE.Vector3(), C = new THREE.Vector3(), Z = new THREE.Vector3(), BX = new THREE.Vector3();
  const osso = (a: THREE.Vector3, b: THREE.Vector3) => { X.copy(a).sub(b).normalize(); return K.compose(a, Q.setFromUnitVectors(Y, X), UM); };
  for (const { p, px } of vis) { if (sao.has(p.k)) continue; const q: 0 | 1 = px > cheio ? 1 : 0, e = faz(p, t, pe, ceu), a = mix(1.42, 0, e.st), hip = mix(0.09, 2 * LC - 0.02, e.st) + e.y / p.h, za = mix(0, 0.02, e.st);
    B.compose(V.set(p.b[0], p.b[1], p.b[2]), Q.setFromAxisAngle(Y, p.ry), S.set(p.h, p.h, p.h));
    // pernas
    N.makeRotationX(-a).setPosition(0, hip, za); monte(`coxa|${q}`).poe(T.multiplyMatrices(B, N), p.cal); const kz = za + LC * sen(a), ky = hip - LC * cos(a); N.makeRotationX(0.12 * (1 - e.st)).setPosition(0, ky, kz); T.multiplyMatrices(B, N); monte(`canela|${q}`).poe(T, p.cal); monte(`tenis|${q}`).poe(T, p.sap);
    // tronco, com o quadril no zero
    N.compose(V.set(0, hip, za), Q.setFromEuler(E.set(e.ag, 0, 0.5 * e.nr)), S.set(1, 1, 1)); T.multiplyMatrices(B, N); N.makeScale(p.g, 1, p.g); K.multiplyMatrices(T, N); monte(`tronco${p.pano}|${q}`).poe(K, p.cor);
    for (const k of [0, 1] as const) { const s = k ? 1 : -1; O.set(s * 0.17 * p.g, 0.43, 0); H.set(...e.m[k]); V.copy(H).sub(O); const d = Math.min(2 * LB - 0.005, V.length()); V.normalize(); H.copy(O).addScaledVector(V, d); BX.set(s * 0.8, -0.6, -0.25).addScaledVector(V, -(s * 0.8 * V.x - 0.6 * V.y - 0.25 * V.z)).normalize(); C.copy(O).addScaledVector(V, d / 2).addScaledVector(BX, Math.sqrt(Math.max(0, LB * LB - (d * d) / 4))); monte(`braco|${q}`).poe(N.multiplyMatrices(T, osso(O, C)), p.cor); monte(`ante|${q}`).poe(N.multiplyMatrices(T, osso(C, H)), p.pano === 1 && p.jeito > 0.5 ? "#fffaf4" : p.cor); N.multiplyMatrices(T, osso(H, C)); if (s < 0) N.multiply(K.makeScale(1, 1, 1)); monte(`mao|${q}`).poe(N, "#fffaf4"); if (k) Z.copy(H); else S.copy(H); }
    if (e.cachecol) { V.copy(Z).sub(S); const L = Math.max(0.2, V.length()); K.compose(X.copy(S).add(Z).multiplyScalar(0.5), Q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.atan2(V.y, V.x)), new THREE.Vector3(L, 1, 1)); monte(`cachecol|${q}`).poe(N.multiplyMatrices(T, K), p.cha); }
    // cabeça
    N.compose(V.set(0, 0.78, 0.02 - 0.05 * Math.min(0, e.np) * -1), Q.setFromEuler(E.set(e.np - e.ag, e.ny, e.nr, "YXZ")), S.set(1, 1, 1)); E.order = "XYZ"; T.multiply(N); monte(`cara${e.cara}|${q}`).poe(T, "#ffffff"); monte(`corte${p.corte}|${q}`).poe(T, p.corte === 9 ? "#f2c866" : ehChapeu(p.corte) ? p.cha : p.cab); if (p.corte === 7 || p.corte === 9) { N.makeScale(0.97, 0.9, 0.97); monte(`corte6|${q}`).poe(T.multiply(N), p.cab); } }
  const de = (k: string, g: (q: 0 | 1) => THREE.BufferGeometry, m: THREE.Material, o: { ink?: boolean; sh?: boolean; teto?: number } = {}) => ([0, 1] as const).map((q) => <Lote key={`${k}${q}`} g={g(q)} m={m} l={M.get(`${k}|${q}`) ?? new Monte()} teto={(o.teto ?? TETO) } ink={o.ink} sh={o.sh} />), liso = toonM("#ffffff", "body"); void mo;
  return <>{de("coxa", coxaG, liso, { ink: false })}{de("canela", canelaG, liso, { ink: false })}{de("tenis", tenisG, liso, { ink: false, sh: false })}{[0, 1, 2].map((k) => de(`tronco${k}`, troncoG, toonM("#ffffff", "body", panoT(k))))}{de("braco", bracoG, liso, { teto: 2 * TETO })}{de("ante", anteG, liso, { teto: 2 * TETO })}{de("mao", maoG, liso, { teto: 2 * TETO, sh: false })}{de("cachecol", cachecolG, toonM("#ffffff", "body", rep(listraT())), { ink: false })}
    {CARAS.map((_, k) => de(`cara${k}`, cabecaG, toonM("#ffffff", "skin", caraT(k))))}{CORTES.map((_, k) => de(`corte${k}`, (q) => corteG(k, q), liso))}
    {reais.map(({ p, d }) => <Real key={p.k} d={d} b={p.b} ry={p.ry} p={p} t={t} pe={pe} ceu={ceu} cam={[cam.position.x, cam.position.y, cam.position.z]} />)}</>; };
const rep = (t: THREE.Texture) => { if (t.wrapS !== THREE.RepeatWrapping) { t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; } return t; };

// ---------------- em volta do campo: a cidade que se vê por cima da arquibancada ----------------
const copaG = () => geo("tp14-copa", () => { const g = new THREE.SphereGeometry(0.5, 20, 14), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 1 + 0.09 * sen(x * 17 + z * 9) * cos(y * 15 + z * 7) + 0.05 * sen(x * 31 - y * 27); a.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; });
type Mm = [V3, V3?, (V3 | number)?, string?];
const VERDE = ["#4dbb58", "#3da84a", "#62c25a", "#7dcb5c", "#58b36a"];
const arvores = () => lista("tp14-arvores", () => { const copa: Mm[] = [], pau: Mm[] = []; for (let i = 0; i < 84; i++) { const a = (i / 84) * TAU + 0.05 * (rnd(i) - 0.5), R1 = 12 + 13 * rnd(i * 3), dx = cos(a), dz = sen(a), k = 1 / Math.max(Math.abs(dx) / (WC + 15), Math.abs(dz) / (D + 14)), x = dx * (k + R1 * 0.7), z = dz * (k + R1 * 0.7), s = 1.6 + 1.1 * rnd(i * 7); pau.push([[x, 1.6 * s, z], [0, 0, 0], [0.42 * s, 3.2 * s, 0.42 * s]]); for (let e = 0; e < 4; e++) copa.push([[x + (e ? 0.95 * s * cos(e * 2.1 + i) : 0), (e ? 2.9 : 3.7) * s + 0.3 * rnd(i + e), z + (e ? 0.95 * s * sen(e * 2.1 + i) : 0)], [0, e + i, 0], [2.3 * s, 2.0 * s, 2.3 * s], VERDE[(i + (e % 2)) % 5]]); } return { copa, pau }; });
const CASAS: [string, string][] = [["#ffd9a0", "#e8694a"], ["#ffb3a1", "#c9553c"], ["#bfe3ff", "#e8694a"], ["#ffe98f", "#d8563a"], ["#c9f0c4", "#e8694a"], ["#e4ccff", "#c9553c"], ["#ffc7dc", "#e8694a"]];
const Volta: React.FC<{ t: number; mo: number }> = ({ t, mo }) => { const { copa, pau } = arvores(), chuva = mo > 0.5; return <>
  <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow><planeGeometry args={[560, 560]} /><meshStandardMaterial color={chuva ? "#5d8a50" : "#79b45c"} roughness={1} /></mesh>
  <Copias geo={copaG()} m="folha" ms={copa as any} sh={false} /><Copias geo={geo("tp14-tronco", () => new THREE.CylinderGeometry(0.5, 0.6, 1, 8))} m="casca" c="#8a6a50" ms={pau as any} sh={false} />
  {Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * TAU + 0.12, dx = cos(a), dz = sen(a), k = 1 / Math.max(Math.abs(dx) / (WC + 32), Math.abs(dz) / (D + 32)) + 7 * rnd(i * 5), c = CASAS[i % 7]; return <Casa key={i} p={[dx * k, 0, dz * k]} s={2.1 + 0.7 * rnd(i * 3)} c={c[0]} tel={c[1]} ry={Math.atan2(-dx, -dz) + 0.3 * (rnd(i) - 0.5)} />; })}
  <Morro p={[-70, -6, -215]} s={1.35} seed={2} /><Morro p={[95, -7, -225]} s={1.2} seed={5} c="#7cc866" /><Morro p={[225, -8, 20]} s={1.25} seed={7} c="#6cc05e" casas={10} /><Morro p={[-230, -7, 30]} s={1.2} seed={9} casas={10} />{[[-60, 225], [80, 230]].map(([x, z], i) => <group key={i} rotation={[0, PI, 0]}><Morro p={[-x, -7, -z]} s={1.3} seed={11 + i} c={i ? "#62bf57" : "#7cc866"} casas={10} /></group>)}
  {chuva ? null : [[-52, 46, -120, 7, 1], [38, 58, -140, 8.5, 2], [120, 50, -60, 7.5, 3], [140, 62, 40, 8, 5], [-130, 54, -20, 8, 4], [-40, 52, 140, 8, 6], [60, 60, 130, 7, 7]].map(([x, y, z, s, n]) => <NuvemFofa key={n} p={[x + 0.4 * (t % 400), y, z]} s={s} n={n} />)}</>; };

/** a cidade de verdade em volta do campo (o campo dela é este, nas mesmas medidas): a câmera do quadro, a hora do céu, as nuvens e a cor que segura a cidade atrás da gente */
export type EmVoltaP = { cam: V3; hora: number; nuvens?: number; tinta?: string; luz?: number; /** a cena traz o céu dela (chuva, noite de lua) */ semCeu?: boolean };
export const EmVolta = React.createContext<EmVoltaP | null>(null);
/** o estádio fica 12 m a oeste do meio do campo dela e virado: +z do campo olha para os prédios e a serra, +x (o gol da direita) para o rio, a ponte e a outra margem; ao sul não há nada, e quem tapa é a arquibancada principal */
const ZX = 84, ZZ = 108, ZY = 0.06, SEM_C = ["soltos", "passeio", "passeio-leste", "passeio-oeste", "transito", "vida"];
const VoltaCidade: React.FC<EmVoltaP & { t: number }> = ({ t, cam, hora, nuvens = 0.5, tinta = "#ffffff", luz = 1, semCeu }) => { poeHora(hora, t, { acesa: 0.62 * luz, nuvens, tinta }); return <>{semCeu ? null : <CeuCidade />}<group position={[ZX, -ZY, ZZ]} rotation={[0, PI, 0]}><CidadeToda cam={[ZX - cam[0], cam[1] + ZY, ZZ - cam[2]]} t={t} hora={hora} noite={horaDe(hora).noite} sem={SEM_C} /></group></>; };

/** o estádio inteiro: campo, gols, público, cabine, placar e a cidade em volta */
export const Estadio: React.FC<EstadioP> = ({ t, mo = 0, pe = 0, ceu = 0, placar = [0, 0], lances = ["principal", "frente", "golE", "golD"], gente = true, cabine = lances.includes("principal"), bate = null }) => { const f = React.useContext(Grama), sem = React.useContext(SemPeca), volta = React.useContext(EmVolta); return <>
  <Gramado t={t} molhado={mo} {...(f ? { foco: f, raio: 2.6 } : {})} />{sem.includes("golD") ? null : <GolNovo p={[WC, 0, 0]} t={t} molhado={mo} bate={bate} />}<GolNovo p={[-WC, 0, 0]} lado={-1} t={t} molhado={mo} />
  {LANCES.filter((l) => lances.includes(l.nome)).map((l) => <ArquibancadaNova key={l.nome} l={l} t={t} molhado={mo} />)}{gente ? <Publico t={t} pe={pe} ceu={ceu} lances={lances} mo={mo} /> : null}
  {cabine ? <CabineNova t={t} aberta={1} molhado={mo} /> : null}{sem.includes("alambrado") ? null : <AlambradoNovo t={t} molhado={mo} />}<PlacarNovo a={placar[0]} b={placar[1]} t={t} molhado={mo} ca={[ROXO, CREME]} cb={[VERDE_T, LARANJA]} />{sem.includes("banco") ? null : <BancoReserva molhado={mo} />}<Refletores liga={mo > 0.3 ? 1 : 0} t={t} /><Cantos t={t} />{volta ? <VoltaCidade t={t} {...volta} /> : <Volta t={t} mo={mo} />}</>; };
/** grama de verdade em volta deste ponto [x, z] (para câmera a menos de 2 m do chão): <Grama.Provider value={[x, z]}> em volta do Estadio */
export const Grama = React.createContext<[number, number] | null>(null);
/** o que o plano desenha por conta própria (gol furado, banco que balança): `<SemPeca.Provider value={["golD"]}>` em volta do Estadio */
export const SemPeca = React.createContext<("golD" | "banco" | "alambrado")[]>([]);

// ---------------- os times (sem número na camisa: nada escrito neste filme) ----------------
/** nós: verde-azulado e laranja · eles: roxo e creme */
export const NOS = { c1: VERDE_T, c2: LARANJA }, ELES = { c1: ROXO, c2: CREME };
/** ele no sábado: seco (7) e na chuva (8 e 9) */
export const HEROI_JOGO: Def = uniforme(HEROI, { ...NOS }, "jogo"), HEROI_CHUVA: Def = uniforme(HEROI, { ...NOS, molhado: true }, "jogo-chuva");
export const CAIO_JOGO: Def = uniforme(CAIO, { ...NOS }, "jogo"), JUIZ_JOGO: Def = uniforme({ ...R.VARAL_ELE, id: "juiz-jogo" }, { c1: "#ffd42e", c2: "#2b2748", juiz: true }, "jogo");
void em;
