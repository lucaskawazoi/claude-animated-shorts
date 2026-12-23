// A FOLHA DE DIREÇÃO: um voo é uma tabela de por onde a câmera passa e outra de quem age quando ela chega. Câmera, inclinação na curva, borrão, sombra, hora e relatório saem daqui.
//   ROTA    { t, em: [x,y,z] no mundo, olha: [x,y,z] | "nome de alguém", fov?, foco?, r? (inclinação a mais, em rad), pousa? (na última: 0 para, 1 segue) }
//   DEIXAS  { quem, faz, quando: { dist } | { t }, atraso?, dura? }     dist = a câmera chegou a tantos metros dele (a hora se refaz sozinha quando a rota muda)
//   HORAS   [[segundo do voo, hora do dia], …]
// Relatório sem desenhar nada: `bun src/cidade/ferramentas/relatorio.ts voo1`. (Ideia do voo do Grace, my-hub libraries/grace-remains, trazida para o nosso motor.)
import { V3, cl, mix, sm } from "../v4/num";
import type { Olho } from "./ar";
export type Parada = { t: number; em: V3; olha: V3 | string; fov?: number; foco?: number; r?: number; pousa?: number; nota?: string };
export type Deixa = { quem: string; faz: string; quando: { dist?: number; de?: number; t?: number }; atraso?: number; dura?: number };
export type Quem = Record<string, (t: number) => V3>;
export type Folha = { nome: string; dur: number; horas: [number, number][]; rota: Parada[]; deixas: Deixa[]; /** tremor de mão 0..1 */ mao?: [number, number][]; molha?: number };
const PI = Math.PI, ruido = (t: number) => Math.sin(t * 1.3) * 0.5 + Math.sin(t * 2.9 + 1) * 0.3 + Math.sin(t * 5.3 + 2) * 0.2;
export const tabela = (T: [number, number][]) => (t: number) => { if (t <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (t < T[i][0]) return mix(T[i - 1][1], T[i][1], sm(T[i - 1][0], T[i][0], t)); return T[T.length - 1][1]; };
type K = { t: number; x: number; y: number; z: number; yaw: number; pit: number; fov: number; lf: number; r: number };
/** a câmera: passa por todas as paradas sem cortar (Hermite com freio nas viradas) */
export const drone = (f: Folha, quem: Quem) => { let ant = 0; const R = f.rota.map((k, i) => { const a = typeof k.olha === "string" ? (quem[k.olha] ?? (() => { throw new Error(`rota: não conheço «${k.olha}»`); })())(k.t) : k.olha, d = [a[0] - k.em[0], a[1] - k.em[1], a[2] - k.em[2]], L = Math.hypot(...d) || 1; let yaw = Math.atan2(d[2], d[0]); if (i) { while (yaw - ant > PI) yaw -= 2 * PI; while (yaw - ant < -PI) yaw += 2 * PI; } ant = yaw; return { t: k.t, x: k.em[0], y: k.em[1], z: k.em[2], yaw, pit: Math.asin(d[1] / L), fov: k.fov ?? 0, lf: Math.log(k.foco ?? Math.min(L, 300)), r: k.r ?? 0 } as K; }); R.forEach((k, i) => { if (!k.fov) k.fov = i ? R[i - 1].fov : 50; });
  const CA = ["x", "y", "z", "yaw", "pit", "fov", "lf", "r"] as const, n = R.length, T: Record<string, number[]> = {};
  for (const c of CA) T[c] = R.map((k, i) => { if (!i) return n > 1 ? (R[1][c] - k[c]) / (R[1].t - k.t) * (c === "yaw" || c === "pit" ? 0.4 : 0.7) : 0; const A = R[i - 1]; if (i === n - 1) return ((k[c] - A[c]) / (k.t - A.t)) * (f.rota[i].pousa ?? 0); const B = R[i + 1], d0 = k.t - A.t, d1 = B.t - k.t, a = (k[c] - A[c]) / d0, b = (B[c] - k[c]) / d1; let m = (a * d1 + b * d0) / (d0 + d1); if (c === "fov" || c === "lf" || c === "r") m = a * b <= 0 ? 0 : m; else { const lim = 2.6 * Math.min(Math.abs(a), Math.abs(b)) + 0.25 * Math.max(Math.abs(a), Math.abs(b)); m = Math.max(-lim, Math.min(lim, m)); } return m; });
  const val = (t: number): K => { t = cl(t, R[0].t, R[n - 1].t); let i = 0; while (i < n - 2 && t > R[i + 1].t) i++; const A = R[i], B = R[i + 1], h = B.t - A.t, u = (t - A.t) / h, u2 = u * u, u3 = u2 * u, o = { t } as K; for (const c of CA) o[c] = (2 * u3 - 3 * u2 + 1) * A[c] + (u3 - 2 * u2 + u) * h * T[c][i] + (3 * u2 - 2 * u3) * B[c] + (u3 - u2) * h * T[c][i + 1]; return o; };
  const M = tabela(f.mao ?? [[0, 0.5]]);
  const cam = (t: number): Olho & { foco: number; dir: V3 } => { const o = val(t), v = 0.08, a = val(t - v), b = val(t + v), giro = (b.yaw - a.yaw) / (2 * v), vel = Math.hypot(b.x - a.x, b.z - a.z) / (2 * v), vib = 0.007 * M(t), yaw = o.yaw + vib * ruido(t * 1.9 + 3), pit = o.pit + vib * ruido(t * 2.3 + 7), foco = Math.exp(o.lf), L = cl(foco, 2, 60), dir: V3 = [Math.cos(pit) * Math.cos(yaw), Math.sin(pit), Math.cos(pit) * Math.sin(yaw)]; return { p: [o.x, o.y, o.z], l: [o.x + L * dir[0], o.y + L * dir[1], o.z + L * dir[2]], dir, fov: o.fov, foco, roll: cl(-giro * Math.min(1, vel / 16) * 0.16, -0.42, 0.42) + o.r }; };
  return { cam, val, R }; };
export type Voo = ReturnType<typeof dirige>;
/** a folha pronta para desenhar: câmera, hora do dia, segundo de cada deixa e a sombra que acompanha */
export const dirige = (f: Folha, quem: Quem) => { const { cam, val, R } = drone(f, quem), H: Record<string, number> = {}, hora = tabela(f.horas);
  for (const d of f.deixas) { const q = quem[d.quem]; if (!q) throw new Error(`deixas: não conheço «${d.quem}» (tenho: ${Object.keys(quem).join(", ")})`); let s = d.quando.t ?? 99; if (d.quando.dist !== undefined) { s = 99; for (let t = d.quando.de ?? 0; t < f.dur; t += 1 / 50) { const p = val(t), w = q(t); if (Math.hypot(p.x - w[0], p.y - w[1], p.z - w[2]) < d.quando.dist) { s = t; break; } } } H[`${d.quem}.${d.faz}`] = s + (d.atraso ?? 0); }
  /** segundos desde a deixa (negativo = ainda não chegou; −99 = a folha não pede) */
  const desde = (t: number) => (q: string, faz: string) => { const h = H[`${q}.${faz}`]; return h === undefined ? -99 : t - h; };
  const sombra = (t: number, chao: (x: number, z: number) => number): { p: V3; r: number } => { let lr = 0; const c: V3 = [0, 0, 0], n = 7; for (let i = -3; i <= 3; i++) { const q = cam(t + i * 0.1), y = chao(q.p[0], q.p[2]), alt = Math.max(0, q.p[1] - y), r = cl(Math.max(q.foco * 1.1, alt * 2.2), 9, 260), d = Math.min(r * 0.7, q.foco * 1.2); lr += Math.log(r) / n; c[0] += (q.p[0] + q.dir[0] * d) / n; c[1] += Math.max(y, q.p[1] + q.dir[1] * d) / n; c[2] += (q.p[2] + q.dir[2] * d) / n; } return { p: c, r: Math.exp(lr) }; };
  return { f, cam, val, R, H, hora, desde, sombra, quem }; };
