// ÁRVORE de rua (arte 2): tronco que afina e entorta, galhos que aparecem por baixo, copa em cachos de folha. Mesmo pé e mesma altura da antiga (4,8 m com escala 1).
// Três jeitos (`tipo` 0..2) e duas distâncias: perto, folha por folha; longe, poucos cartões grandes.
import * as THREE from "three";
import { V3 } from "../../v4/num";
import { M, Obra, rnd, umaSo } from "../../cidade/obra";
const K = new Map<string, THREE.BufferGeometry>();
export const arvore2 = (tipo: number, longe = false) => { const c = `${tipo}|${longe}`; let g = K.get(c); if (g) return g; const o = new Obra("arv", 1e6, true), r = (n: number) => rnd(tipo * 37.7 + n * 1.31), casca = { m: M.casca, k: [1, 0] as [number, number] };
  // tronco: quatro lances; raiz que abre
  const T: V3[] = [[0, -0.05, 0], [0.05 * (r(1) - 0.5) * 2, 0.7, 0.06], [0.14 * (r(2) - 0.5) * 2, 1.35, -0.05], [0.12 * (r(3) - 0.5) * 2, 1.95, 0.04]], R = [0.2, 0.165, 0.145, 0.13]; for (let i = 0; i < 3; i++) o.barra(T[i], T[i + 1], R[i], "#ffffff", casca, longe ? 6 : 12); for (const k of longe ? [] : [0, 1, 2, 3, 4]) { const a = k * 1.256 + r(9), q = 0.34 + 0.1 * r(k + 20); o.barra([Math.cos(a) * 0.08, 0.34, Math.sin(a) * 0.08], [Math.cos(a) * q, -0.06, Math.sin(a) * q], 0.075, "#ffffff", casca, 7); }
  const n = tipo === 1 ? 7 : 8, C: { p: V3; s: V3 }[] = []; for (let i = 0; i < n; i++) { const a = i * 2.39996 + r(4) * 6, u = (i + 0.5) / n, h = 2.55 + 1.75 * u, q = (tipo === 1 ? 1.15 : 1.3) * Math.sqrt(1 - (u * 0.92) ** 2) * (0.8 + 0.35 * r(i + 30)); const k = (0.98 - 0.30 * u) * (0.9 + 0.3 * r(i + 40)); C.push({ p: [Math.cos(a) * q, h, Math.sin(a) * q], s: [k * 1.75, k * 1.25, k * 1.75] }); } C.push({ p: [0.1, 3.35, 0], s: [1.9, 1.7, 1.9] });
  const top = T[3]; C.slice(0, n).forEach(({ p }, i) => { const m: V3 = [top[0] + (p[0] - top[0]) * 0.45, top[1] + (p[1] - top[1]) * 0.35, top[2] + (p[2] - top[2]) * 0.45], b: V3 = [p[0] * 0.92, p[1] + 0.1, p[2] * 0.92]; if (longe && i % 2) return; o.barra([top[0], top[1] - 0.12 + 0.05 * i, top[2]], m, 0.07, "#ffffff", casca, longe ? 4 : 7); if (!longe) o.barra(m, b, 0.042, "#ffffff", casca, 5); });
  C.forEach(({ p, s }, i) => o.folhagem(p, s, "#ffffff", { c: longe ? 0.95 : 0.58, n: longe ? 11 : i === n ? 26 : 34, semente: r(i + 60) }));
  g = umaSo(o).g; K.set(c, g); return g; };
