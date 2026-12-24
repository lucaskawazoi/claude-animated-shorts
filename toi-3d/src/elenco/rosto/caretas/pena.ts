// A PENA das caretas: linha de grossura viva, forma fechada com contorno, dente, língua, gota, olho. Unidades da cabeça (raio 0,5), y para BAIXO.
import type { G } from "../../../paint";
import { cl, mix, sm } from "../../../v4/num";
import { fita } from "../traco";

export type P2 = [number, number];
/** curva macia pelos pontos; `fecha` = volta ao começo */
export const curva = (P: P2[], fecha = false, n = 10): P2[] => { const m = P.length, at = (i: number) => (fecha ? P[((i % m) + m) % m] : P[Math.max(0, Math.min(m - 1, i))]), o: P2[] = [], S = fecha ? m : m - 1;
  for (let i = 0; i < S; i++) for (let j = 0; j < n; j++) { const t = j / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), q = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); o.push([q(0), q(1)]); } if (!fecha) o.push(P[m - 1]); return o; };
export const passa = (g: G, P: P2[], fecha = true) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); if (fecha) g.closePath(); };
/** traço que nasce fino, engorda e afina (`a`, `b` = grossura nas pontas, 0..1) */
export const risco = (g: G, P: P2[], w: number, cor: string, a = 0.35, b = 0.35, macio = true) => fita(g, macio ? curva(P, false, 8) : P, (u) => { const v = (u + 1) / 2; return w * (v < 0.5 ? mix(a, 1, Math.sin(v * Math.PI)) : mix(b, 1, Math.sin(v * Math.PI))); }, cor);
/** sobrancelha solta na frente do cabelo: um halo claro para não sumir no azul */
export const sobr = (g: G, P: P2[], w: number, a = 0.35, b = 0.35, halo = "#e9e4f6") => { risco(g, P, w + 0.022, halo, a + 0.25, b + 0.25); risco(g, P, w, AZUL, a, b); };
/** forma cheia com contorno; devolve o caminho para recortar depois */
export const forma = (g: G, P: P2[], cor: string | CanvasGradient, tinta?: string, w = 0.026, macio = true): P2[] => { const Q = macio ? curva(P, true, 8) : P; passa(g, Q); g.fillStyle = cor; g.fill(); if (tinta) { g.strokeStyle = tinta; g.lineWidth = w; g.lineJoin = "round"; g.stroke(); } return Q; };
export const dentro = (g: G, Q: P2[], f: () => void) => { g.save(); passa(g, Q); g.clip(); f(); g.restore(); };
export const bola = (g: G, x: number, y: number, rx: number, ry: number, cor: string | CanvasGradient, tinta?: string, w = 0.024, gira = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, gira, 0, Math.PI * 2); g.fillStyle = cor; g.fill(); if (tinta) { g.strokeStyle = tinta; g.lineWidth = w; g.stroke(); } };
/** o rosto até a linha do cabelo: a tinta não sobe no cabelo */
const TESTA: P2[] = [[-0.66, 0.66], [-0.66, 0.1], [-0.6, -0.12], [-0.42, -0.26], [-0.2, -0.36], [0.05, -0.36], [0.24, -0.3], [0.35, -0.19], [0.42, -0.06], [0.5, -0.02], [0.66, 0.0], [0.66, 0.66]];
/** tinta transparente por cima da cabeça, de `y0` a `y1` */
export const banho = (g: G, rgb: string, y0: number, a0: number, y1: number, a1: number) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(${rgb},${a0})`); q.addColorStop(1, `rgba(${rgb},${a1})`); g.save(); passa(g, curva(TESTA, true, 6)); g.clip(); g.fillStyle = q; g.fillRect(-0.65, -0.65, 1.3, 1.3); g.restore(); };
/** o traço que treme: dois desenhos que alternam */
export const treme = (g: G, t: number, k = 1) => { const i = Math.floor(t * 12.5) % 3; g.rotate([0.006, -0.007, 0.002][i] * k); g.translate([0.004, -0.003, 0][i] * k, [-0.003, 0.004, 0.002][i] * k); };
/** gota de suor ou lágrima, ponta para cima */
export const gota = (g: G, x: number, y: number, r: number, tinta: string, gira = 0, cor = "#bfe6ff") => { g.save(); g.translate(x, y); g.rotate(gira); const Q = curva([[0, -r * 1.9], [r * 0.55, -r * 0.7], [r, r * 0.25], [0, r], [-r, r * 0.25], [-r * 0.55, -r * 0.7]], true, 6); passa(g, Q); const q = g.createLinearGradient(-r, 0, r, r); q.addColorStop(0, "#f2fbff"); q.addColorStop(1, cor); g.fillStyle = q; g.fill(); g.strokeStyle = tinta; g.lineWidth = Math.min(0.018, r * 0.32); g.stroke(); bola(g, -r * 0.32, r * 0.1, r * 0.2, r * 0.32, "#ffffff"); g.restore(); };
/** estrela de quatro pontas (brilho) */
export const brilho = (g: G, x: number, y: number, r: number, cor = "#ffffff") => { g.fillStyle = cor; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, q = i % 2 ? r * 0.28 : r; g[i ? "lineTo" : "moveTo"](x + Math.sin(a) * q, y - Math.cos(a) * q); } g.closePath(); g.fill(); };
export const IRIS = "#1f9c8c", AZUL = "#262058", BOCA = "#3a0d2c", LINGUA = "#ff7d98", LINGUA_E = "#d94a72", DENTE = "#fffdf4";
/** língua que pende: do ponto `a` até `b`, larga `w` */
export const lingua = (g: G, a: P2, b: P2, w: number, tinta: string, o: { curva?: number; ponta?: number } = {}) => { const N = 16, cx = o.curva ?? 0, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, eixo = (u: number): P2 => [a[0] + dx * u + nx * cx * Math.sin(u * Math.PI), a[1] + dy * u + ny * cx * Math.sin(u * Math.PI)], lar = (u: number) => (w / 2) * (1 + (o.ponta ?? 0.16) * sm(0.2, 0.6, u)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.62) / 0.38) ** 2.2)), E: P2[] = [], D: P2[] = [];
  for (let i = 0; i <= N; i++) { const u = i / N, p = eixo(u), l = lar(u); E.push([p[0] + nx * l, p[1] + ny * l]); D.push([p[0] - nx * l, p[1] - ny * l]); } const Q = [...E, ...D.reverse()]; passa(g, Q); const q = g.createLinearGradient(a[0] + nx * w * 0.6, a[1], a[0] - nx * w * 0.6, a[1]); q.addColorStop(0, LINGUA_E); q.addColorStop(0.4, LINGUA); q.addColorStop(0.75, "#ff93a9"); q.addColorStop(1, LINGUA_E); g.fillStyle = q; g.fill(); g.strokeStyle = tinta; g.lineWidth = 0.024; g.stroke();
  const M: P2[] = []; for (let i = 0; i <= 8; i++) M.push(eixo(0.02 + (i / 8) * 0.68)); risco(g, M, 0.02, "#b93561", 0.9, 0.1, false); const h = eixo(0.78); bola(g, h[0] + nx * w * 0.2, h[1] + ny * w * 0.2, w * 0.11, w * 0.055, "rgba(255,255,255,0.85)", undefined, 0, Math.atan2(dy, dx) - Math.PI / 2 + 0.4); };
/** fila de dentes dentro de uma boca já recortada: `y` de cima, `h`, de `x0` a `x1`, `n` dentes; `e` = quanto a gengiva ondula */
export const dentes = (g: G, x0: number, x1: number, y: (x: number) => number, h: (x: number) => number, n: number, tinta: string, pico = 0) => { const w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const a = x0 + w * i, b = a + w, m = (a + b) / 2, r = Math.min(w, 0.05) * 0.35; g.beginPath(); g.moveTo(a, y(a)); if (pico) { g.lineTo(m, y(m) + h(m)); g.lineTo(b, y(b)); } else { g.lineTo(a, y(a) + h(a) - r); g.quadraticCurveTo(a, y(a) + h(a), a + r, y(a) + h(a)); g.lineTo(b - r, y(b) + h(b)); g.quadraticCurveTo(b, y(b) + h(b), b, y(b) + h(b) - r); g.lineTo(b, y(b)); } g.closePath(); const q = g.createLinearGradient(0, y(m), 0, y(m) + h(m)); q.addColorStop(0, "#e9e2ef"); q.addColorStop(0.35, DENTE); g.fillStyle = q; g.fill(); g.strokeStyle = tinta; g.lineWidth = 0.011; g.stroke(); } };
/** olho de bola: branco com contorno e um ponto */
export const olhoBola = (g: G, x: number, y: number, rx: number, ry: number, px: number, py: number, pr: number, tinta: string, w = 0.028) => { const q = g.createRadialGradient(x, y - ry * 0.1, rx * 0.3, x, y, rx * 1.15); q.addColorStop(0, "#ffffff"); q.addColorStop(0.75, "#fbf9ff"); q.addColorStop(1, "#d9d3ee"); bola(g, x, y, rx, ry, q, tinta, w); bola(g, x + px, y + py, pr, pr * 1.1, tinta); };
export { cl, mix, sm };
