// O que as peças de comida e louça têm em comum: desenho visto de cima, lâmina (talher), marca de esmalte de unha.
import React from "react";
import * as THREE from "three";
import { desenho } from "../../v4/malha";
import { cl, mix, rnd, V3 } from "../../v4/num";
import { geo, macio, superficie } from "../formas";

/** torno com o desenho projetado de cima (x, z → 0..1 num quadrado de lado 2R). `mexe` muda (raio, altura) por ângulo: lasca, empeno, borda ondulada */
export const tornoAlto = (k: string, pts: [number, number][], R: number, mexe?: (r: number, y: number, a: number) => [number, number], rd = 0.002, seg = 120) => geo(`ta${k}`, () => {
  const g = new THREE.LatheGeometry(macio(pts, rd).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), r0 = Math.hypot(x, z), [r, y] = mexe ? mexe(r0, p.getY(i), a) : [r0, p.getY(i)]; p.setXYZ(i, r * Math.cos(a), y, r * Math.sin(a)); uv.setXY(i, x / (2 * R) + 0.5, 0.5 - z / (2 * R)); }
  if (mexe) g.computeVertexNormals(); return g; });
/** distância entre dois ângulos */
export const dA = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

/** uma estação da lâmina: x, y (meio), z (meio), largura, espessura, concha (o meio desce) */
export type Est = [number, number, number, number, number, number?];
/** lâmina de talher ao longo de x: seção de lente macia que muda de largura e espessura; as pontas fecham sozinhas */
export const lamina = (k: string, es: Est[], n = 40, quad = 0.75) => superficie(`lam${k}`, (u, v) => {
  const L = es.length - 1, f = v * L, i = Math.min(L - 1, Math.floor(f)), t = f - i, w = t * t * (3 - 2 * t), q = (j: number) => mix(es[i][j] ?? 0, es[i + 1][j] ?? 0, j === 0 ? t : w), a = -u * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), pt = Math.sqrt(cl(Math.min(v, 1 - v) * 26)), cx = Math.sign(c) * Math.abs(c) ** quad, sx = Math.sign(s) * Math.abs(s) ** quad;
  return [q(0), q(1) + (q(4) / 2) * sx * pt - q(5) * (1 - cx * cx), q(2) + (q(3) / 2) * cx * (0.35 + 0.65 * pt)] as V3; }, 28, n);

/** disco de comida ou líquido: raio r, sobe `men` na beira (menisco), com onda própria */
export const disco = (k: string, r: number, men = 0, onda = 0, sem = 0, nu = 72) => superficie(`dis${k}`, (u, v) => { const a = -u * Math.PI * 2, q = r * v, o = onda * (Math.sin(q * 160 + sem) * 0.5 + Math.sin(a * 3 + sem * 2 + q * 90) * 0.5) * (1 - v * v); return [q * Math.cos(a), men * v ** 14 + o, q * Math.sin(a)]; }, nu, 18);
/** ruído macio 2D (−1..1) sem textura: soma de senos com fase da semente */
export const nuvem = (x: number, y: number, s = 0) => (Math.sin(x * 1.7 + s * 5.1 + 1.3 * Math.sin(y * 1.1 + s)) + Math.sin(y * 2.3 + s * 2.7 + 1.1 * Math.sin(x * 1.9 + s * 3)) + 0.5 * Math.sin((x + y) * 4.1 + s * 7) + 0.5 * Math.sin((x - y) * 5.3 + s * 11)) / 3;
export { rnd, cl, mix };
/** cor do esmalte de unha que a avó pinga na louça de cada um */
export const DONO = { ele: "#2f7fe0", lia: "#e8386a", vo: "#8a4fd0", mae: "#f0a020" } as const;
export type Dono = keyof typeof DONO;
/** sombra de contato: peça pequena some do mapa de sombra do quarto, esta a prende na mesa. `r` = raio (x, z) do que encosta */
export const Assento: React.FC<{ r: number | [number, number]; p?: V3; ry?: number; op?: number; y?: number }> = ({ r, p = [0, 0, 0], ry = 0, op = 0.5, y = 0.0006 }) => { const t = desenho("pc-assento", 1, 1, 128, (g) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); q.addColorStop(0, "rgba(40,16,30,1)"); q.addColorStop(0.55, "rgba(40,16,30,.92)"); q.addColorStop(0.74, "rgba(40,16,30,.42)"); q.addColorStop(1, "rgba(40,16,30,0)"); g.fillStyle = q; g.fillRect(-0.5, -0.5, 1, 1); }, 128), [a, b] = typeof r === "number" ? [r, r] : r;
  return <mesh position={[p[0], y, p[2]]} rotation={[-Math.PI / 2, 0, ry]} scale={[a * 2.7, b * 2.7, 1]} renderOrder={-1}><planeGeometry /><meshBasicMaterial map={t} transparent opacity={op} depthWrite={false} toneMapped={false} /></mesh>; };
