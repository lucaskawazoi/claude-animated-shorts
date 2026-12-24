// DE QUEM É A CARETA · Lucas, 24/12 (TP3 1:49): na careta o menino do boné virava outra pessoa. A careta herdava só a cor e punha o olho do herói em cima do rosto de cada um.
// Aqui a careta diz O QUE o olho, a sobrancelha e a boca fazem; COMO eles são vem da ficha da pessoa (`Rosto`): forma, tamanho, lugar, traço, cílio, ruga, falha, dente, batom.
// Medida de partida = a do herói, para quem as caretas foram desenhadas. Ele não tem ficha aqui e fica como estava.
import type { G } from "../../../paint";
import type { FaceDef } from "../../../v4/rosto";
import { LILAS, Olho, Rosto, fita, morro } from "../traco";
import { fios2, iris2, mist } from "../../../pecas/olho";
import { P2, curva, dentro, mix, passa, risco, sm } from "./pena";

const S = Math.sin, PI = Math.PI, HEROI = { th: 0.345, ey: 0.045, w: 0.1, hh: 0.112, my: 0.25 };
type Quem = { R: Rosto; dy: number; dm: number; /** a sobrancelha dele já está em volume na cabeça e fica: não se desenha outra */ sobrFica: boolean };
/** quem está fazendo a careta agora; `cores(d)` troca a cada desenho */
let ELE: Quem | undefined;
export const quem = (d: FaceDef) => { const R = d.proprio?.rosto; ELE = R ? { R, dy: d.ey - HEROI.ey, dm: d.my - HEROI.my, sobrFica: !R.fio && !!d.brow?.startsWith("rgba(0,0,0,0") } : undefined; };
export const ele = () => ELE;

const teto = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const lado = <T extends { e?: Partial<T>; d?: Partial<T> }>(o: T, s: number): T => ({ ...o, ...((s < 0 ? o.e : o.d) ?? {}) });
const U = Array.from({ length: 25 }, (_, i) => i / 12 - 1);
/** a forma do olho parado, em medida própria: altura de −1 a 1 */
const molde = (o: Olho) => { const L = (u: number) => mix(o.ci, o.co, (u + 1) / 2), a = (u: number) => L(u) - o.h * morro(u, o.pico, Math.min(1, o.cheio)), b = (u: number) => L(u) + o.h * o.fundo * Math.pow(Math.max(0, 1 - u * u), mix(1, 0.5, o.fcheio ?? 0.5)), y0 = Math.min(...U.map(a)), y1 = Math.max(...U.map(b)), cy = (y0 + y1) / 2, hh = (y1 - y0) / 2; return { cy, hh, a: (u: number) => (a(u) - cy) / hh, b: (u: number) => (b(u) - cy) / hh }; };
/** o centro do olho parado: onde fica a lente de quem usa óculos */
export const lente = (s: number) => { const q = ELE; if (!q) return { x: s * 0.19, y: -0.02 }; const o = lado(q.R.olho, s); return { x: s * 0.47 * S(o.th), y: HEROI.ey + q.dy + (o.y ?? 0) + molde(o).cy }; };
/** onde e de que tamanho fica o olho dele, a partir do lugar e do tamanho pedidos pela careta */
const lugar = (q: Quem, x: number, y: number, rx: number, ry: number, s: number) => { const o = lado(q.R.olho, s), m = molde(o), kx = teto(o.w / HEROI.w, 0.76, 1.12), ky = teto(m.hh / HEROI.hh, 0.74, 1.12), oc = q.R.cabe ?? 9, L = lente(s), dentro = oc < 1.2; /* óculos: o olho não sai da lente */ return { o, m, X: dentro ? L.x + (x - s * 0.19) * 0.5 : (x * S(o.th)) / S(HEROI.th), Y: dentro ? L.y : y + q.dy + (o.y ?? 0) + m.cy, W: Math.min(rx * kx, o.w * oc * 1.16), H: Math.min(ry * ky, m.hh * oc * 1.22) }; };

export type Pedido = { cor: string; px?: number; py?: number; ir?: number; ci?: number; co?: number; t: number; treme?: number; pupila?: "redonda" | "gato" | "estrela"; agua?: number };
/** o olho dele, com o corte de pálpebra, o olhar e a água que a careta pede. `especial` desenha íris que não é a dele (gato, estrela) */
export const olhoDele = (g: G, x: number, y: number, rx: number, ry: number, s: number, I: string, p: Pedido, especial: (ix: number, iy: number, a: number, b: number) => void) => { const q = ELE!, { o, m, X, Y, W, H } = lugar(q, x, y, rx, ry, s), k = p.ir ?? 0.74, susto = k < 0.5;
  const bot = (u: number) => Y + H * m.b(u), corte = (u: number) => Y + H * mix(mix(-1, 1, p.ci ?? 0), mix(-1, 1, p.co ?? 0), (u + 1) / 2), top = (u: number) => Math.min(bot(u), Math.max(Y + H * (m.a(u) + (susto ? 0 : 0.55 * (o.capuz ?? 0) * sm(-0.35, 1, u))), corte(u))), px = (u: number) => X + s * u * W;
  const T = U.map((u) => [px(u), top(u)] as P2), B = U.map((u) => [px(u), bot(u)] as P2), Q = [...T, ...B.slice().reverse()], raso = Math.min(1, (o.lc * 1.3) / 0.03);
  passa(g, Q); g.fillStyle = "#ffffff"; g.fill();
  dentro(g, Q, () => { const olha = Math.hypot(p.px ?? 0, p.py ?? 0), pe = susto ? 1 : 1 - 0.14 * sm(0.12, 0.4, olha), a = susto ? W * k * mix(1, o.irx / o.w / 0.78, 0.6) : W * (o.irx / o.w) * (k / 0.8) * pe, b = susto ? Math.min(H * k * 1.04, a * 1.42) : Math.min(H * (o.iry / m.hh) * (k / 0.8) * pe, a * 1.9), ix = X + (p.px ?? 0) * W, iy = Y + (p.py ?? 0) * H;
    if (p.pupila && p.pupila !== "redonda") especial(ix, iy, a, b); else { const v = (p.treme ?? 0) * S(p.t * 43 + s) * 0.05; iris2(g, ix, iy, a, b, p.cor, 1, v, 0); }
    if (p.agua) { const h = Y + H - 2 * H * p.agua, L: P2[] = []; for (let i = 0; i <= 16; i++) L.push([X - W * 1.1 + (2.2 * W * i) / 16, h + 0.009 * S(i * 1.1 + p.t * 7)]); passa(g, [...L, [X + W * 1.1, Y + H * 1.2], [X - W * 1.1, Y + H * 1.2]]); g.fillStyle = "rgba(120,206,255,0.5)"; g.fill(); risco(g, L, 0.012, "#ffffff", 0.6, 0.6, false); }
    g.strokeStyle = "rgba(52,30,96,0.12)"; g.lineWidth = 0.05; passa(g, T, false); g.stroke(); });
  if (o.saco) { const [d, l, f] = o.saco; g.globalAlpha = f * 0.8; fita(g, U.filter((u) => Math.abs(u) < 0.9).map((u) => [px(u), bot(u) + d * (1 - 0.35 * u * u)] as P2), (u) => l * (1 - 0.7 * u * u), LILAS); g.globalAlpha = 1; }
  if (o.sombra) { const [cor, d] = o.sombra; g.globalAlpha = 0.75; passa(g, [...U.map((u) => [px(u * 1.04), top(u) - d * Math.pow(Math.max(0, 1 - 0.9 * u * u), 0.6) - o.lc * 0.5] as P2), ...T.slice().reverse()]); g.fillStyle = cor; g.fill(); g.globalAlpha = 1; }
  if (o.vinco) { const [d, l] = o.vinco; fita(g, U.filter((u) => u > -0.65).map((u) => [px(u * 0.94), top(u) - o.lc - d * (1 - 0.3 * u * u)] as P2), (u) => l * (1 - 0.75 * u * u), LILAS); }
  // o traço de cima é o dele: grossura da ficha, rabo só em quem tem
  const [rl, rd] = o.rabo ?? [0, 0], P = T.map(([a, b]) => [a, b - o.lc * 0.3] as P2), z = P[P.length - 1], n0 = P.length; for (let i = 1; rl > 0 && i <= 5; i++) P.push([z[0] + (s * rl * 1.3 * i) / 5, z[1] + rd * 1.3 * S((i / 5) * 1.3)]); const fim = (n0 - 1) / (P.length - 1);
  fita(g, P, (u) => { const v = (u + 1) / 2; return o.lc * 1.25 * (0.42 + 0.58 * sm(0, 0.6, v)) * (v > fim ? 1 - ((v - fim) / (1 - fim)) * 0.85 : 1); }, I);
  const lb = Math.max(o.lb * 1.2, susto ? 0.018 : 0.012) * raso; fita(g, susto ? B : B.filter((_, i) => U[i] > -0.45), (u) => lb * (susto ? 1 - 0.4 * Math.abs(u) : 0.55 + 0.45 * u), I);
  for (const [u, l, an] of o.cil ?? []) { const a = px(u), b = top(u) - o.lc * 0.5, c = Math.cos(an) * l * 1.2 * s, e = S(an) * l * 1.2; g.strokeStyle = I; g.lineWidth = 0.016; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + c * 0.6, b - e * 0.35, a + c, b - e); g.stroke(); } };

/** olho fechado de alegria: o arco dele. Cílio só em quem tem */
export const arcoDele = (g: G, x: number, y: number, r: number, h: number, s: number, I: string, w: number) => { const q = ELE!, { o, X, Y, W } = lugar(q, x, y, r, h, s), [alt, cai] = o.feliz ?? [0.9, 0], H = h * teto((o.h * alt) / 0.1, 0.72, 1.3), y0 = mix(Y, y + q.dy + (o.y ?? 0), 0.6), f = (u: number) => y0 + H * (0.5 - Math.pow(1 - u * u, 0.8)) + H * 0.5 * cai * Math.max(0, u);
  fita(g, U.map((u) => [X + s * u * W, f(u)] as P2), (u) => w * teto(o.lc / 0.03, 0.72, 1.15) * (1 - 0.5 * Math.abs(u) ** 3), I); for (const [u, l, an] of o.cil ?? []) if (u > 0.4) risco(g, [[X + s * u * W, f(u)], [X + s * (u * W + Math.cos(an) * l * 1.2), f(u) - S(an) * l * 0.5]], 0.018, I, 0.9, 0.2); };
/** traço solto de olho (dormindo, apertado): os pontos do herói levados para o olho dele. `cilio` = o risquinho do canto */
export const traco = (g: G, s: number, P: P2[], w: number, I: string, a: number, b: number, cilio = false) => { const q = ELE; if (!q) return risco(g, P, w, I, a, b); const { o, X, W } = lugar(q, s * 0.19, 0, 0.1, 0.1, s); if (cilio && !o.cil) return; risco(g, P.map(([x, y]) => [X + ((x - s * 0.19) * W) / 0.1, y + q.dy + (o.y ?? 0)] as P2), w * teto(o.lc / 0.03, 0.72, 1.15), I, a, b); };

/** a sobrancelha dele: comprimento, grossura, curva, queda e fio da ficha; a careta manda no gesto */
export const sobrDele = (g: G, P0: P2[], w: number, cor0: string, I: string): boolean => { const q = ELE!; if (q.sobrFica) return true; const mx = P0.reduce((k, p) => k + p[0], 0) / P0.length, s = mx < 0 ? -1 : 1, B = lado(q.R.fio ?? q.R.sobr, s), cor = q.R.fio?.cor ?? cor0; if (!B.l) return false; const o = lado(q.R.olho, s), P = Math.abs(P0[0][0]) < Math.abs(P0[P0.length - 1][0]) ? P0 : P0.slice().reverse(), my = P.reduce((k, p) => k + p[1], 0) / P.length;
  const X = (mx * S(o.th + (B.x ?? 0))) / S(HEROI.th + 0.012), Y = my + q.dy + teto((B.y + 0.175) * 0.6, -0.025, 0.035), sob = q.R.aba === undefined ? 0 : Math.max(0, q.R.aba - Y), L = teto(B.l / 0.17, 0.5, 1.22), an = teto(((B.cai ?? 0) - 0.04) * 0.55, -0.12, 0.16), c = Math.cos(an), n = S(an), K = curva(P, false, 6), N = K.length - 1, arco = teto(B.arco - 0.022, -0.02, 0.035);
  const F = K.map(([x, y], i) => { const dx = s * (x - mx) * L, dy = (y - my) * mix(1, L, 0.5) - arco * S((PI * i) / N); return [X + s * (dx * c - dy * n), Y + sob + (dx * n + dy * c) * (sob ? 0.75 : 1)] as P2; }), gm = teto(B.g[1] / 0.044, 0.5, 1.3), ga = teto(B.g[0] / B.g[1], 0.35, 1), gc = teto(B.g[2] / B.g[1], 0.15, 0.9), E = (u: number) => { const v = (u + 1) / 2; return w * 0.92 * gm * (v < 0.45 ? mix(ga, 1, sm(0, 0.45, v)) : mix(1, gc, sm(0.45, 1, v))); };
  const pena = (lw: number, c: string) => { g.strokeStyle = c; g.lineWidth = lw; for (let i = 0; i < 7; i++) { const u = 0.08 + 0.13 * i, [x, y] = F[Math.round(u * N)], e = E(u * 2 - 1), an2 = mix(1.3, 0.3, u); g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * Math.cos(an2) * e * 0.8, y - S(an2) * e * 0.8); g.stroke(); } }, tufo = B.tipo === "tufo"; /* pontas de pelo: primeiro a tinta, depois a cor, para o contorno não picotar */ if (tufo) pena(0.036, I); if (q.R.fio) fita(g, F, (u) => E(u) + 0.024, I); else fita(g, F, (u) => E(u) + 0.011, mist(cor, "#0a0616", 0.55)); fita(g, F, E, cor); if (tufo) pena(0.017, cor); const bo = (d: number) => F.map(([x, y], i) => [x, y + (d * E((i / N) * 2 - 1)) / 2] as P2); fios2(g, bo(-1), bo(1), cor, s > 0 ? 9 : 0);
  const fa = q.R.falhas; if (fa && fa.s === s) { g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = "butt"; g.lineWidth = fa.w * 1.2; for (const u of fa.u) { const i = Math.round(u * N), [x, y] = F[i], e = E(u * 2 - 1); g.beginPath(); g.moveTo(x + s * 0.007, y - e); g.lineTo(x - s * 0.007, y + e); g.stroke(); } g.restore(); }
  return true; };

/** tudo o que é boca vai aqui dentro: largura e lugar dela */
export const naBoca = (g: G, f: () => void) => { const q = ELE; if (!q) return f(); const b = q.R.boca, k = teto(Math.pow(b.w, 0.6), 0.76, 1.14); g.save(); g.translate(0.3 * (b.x ?? 0), q.dm + (b.y ?? 0)); g.scale(k, 1); f(); g.restore(); };
/** os dentes dele em cima da faixa de dentes: `E` = a linha do lábio, `h` = altura. Devolve a altura dele */
export const denteDele = (g: G, E: P2[], h: number, I: string, fundo: string) => { const q = ELE; if (!q) return; const D = q.R.boca.dente ?? {}, m = E[Math.floor(E.length / 2)], x0 = E[0][0], x1 = E[E.length - 1][0], v = (D.vao ?? 0) * 1.15, n = D.n ?? 6;
  if (D.coelho) { const l = 0.056, H = h + D.coelho * 0.24; for (const s of [-1, 1]) { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(m[0] + (s * v) / 2, m[1] - 0.03); g.lineTo(m[0] + s * (v / 2 + l), m[1] - 0.03); g.lineTo(m[0] + s * (v / 2 + l * 0.94), m[1] + H * 0.88); g.quadraticCurveTo(m[0] + s * (v / 2 + l * 0.5), m[1] + H * 1.1, m[0] + s * (v / 2 + 0.002), m[1] + H * 0.92); g.closePath(); g.fill(); g.strokeStyle = I; g.lineWidth = 0.01; g.stroke(); } }
  else { g.strokeStyle = "rgba(66,50,120,0.4)"; g.lineWidth = 0.007; g.beginPath(); for (let i = 1; i < n; i++) { const x = mix(x0, x1, i / n); g.moveTo(x, m[1] - 0.06); g.lineTo(x, m[1] + h * 0.92); } g.stroke(); }
  if (v > 0.012) { g.fillStyle = fundo; g.fillRect(m[0] + (D.coelho ? 0 : D.falha ?? 0) - v / 2, m[1] - 0.012, v, (D.coelho ? h + D.coelho * 0.24 : h) * 1.12); }
  if (q.R.boca.aparelho) { g.strokeStyle = g.fillStyle = q.R.boca.aparelho; g.lineWidth = 0.011; const F = E.map(([a, b]) => [a, b + h * 0.5] as P2); passa(g, F, false); g.stroke(); for (let i = -2; i <= 2; i++) { const p = F[Math.round(((i + 3) / 6) * (F.length - 1))]; g.fillRect(p[0] - 0.012, p[1] - 0.012, 0.024, 0.024); } } };
