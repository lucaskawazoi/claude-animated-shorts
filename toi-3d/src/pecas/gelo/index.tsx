// O que cai e o que pende na cidade congelada. O gelo na superfície é `gelo.ts`.
//   GELO.value = g; nos: <><Cidade …/><Pingentes cam={cam.p} /><Neve cam={cam.p} t={t} /></>
import React from "react";
import * as THREE from "three";
import { V3, cl } from "../../v4/num";
import { BEIRAL, LOTES } from "../../cidade/quarteirao";
import { GELO, GELO_DE } from "./gelo";
export { GELO, GELO_DE, GELO_NAO } from "./gelo";
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, mod = (a: number, b: number) => ((a % b) + b) % b, M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
/** neve caindo em volta da câmera, presa ao mundo (a câmera anda e a neve não vai junto). `cai` m/s, `vento` m/s; `cai` 0.05 = parada no ar */
export const Neve: React.FC<{ cam: V3; t: number; n?: number; /** lado da caixa, m */ L?: number; cai?: number; vento?: [number, number]; tam?: number }> = ({ cam, t, n = 2600, L = 26, cai = 1.1, vento = [0.7, 0.25], tam = 1 }) => {
  const m = React.useMemo(() => { const q = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#eef4ff" }), n); q.frustumCulled = false; q.name = "neve"; return q; }, [n]);
  for (let i = 0; i < n; i++) { const a = rnd(i + 0.1), b = rnd(i + 0.4), c = rnd(i + 0.7), v = 0.7 + 0.6 * rnd(i + 0.9), e = (x: number, o: number) => o + mod(x - o + L / 2, L) - L / 2, x = e(a * L + vento[0] * v * t + 0.22 * Math.sin(t * (0.8 + b) + i), cam[0]), y = e(b * L - cai * v * t, cam[1]), z = e(c * L + vento[1] * v * t + 0.22 * Math.cos(t * (0.7 + a) + i * 2.1), cam[2]), d = Math.hypot(x - cam[0], y - cam[1], z - cam[2]);
    m.setMatrixAt(i, M4.compose(P.set(x, y, z), Q0, S.setScalar(d < 0.7 || y < 0.03 ? 0 : (0.008 + 0.012 * rnd(i + 0.2)) * tam * GELO.value))); }
  m.instanceMatrix.needsUpdate = true; return <primitive object={m} dispose={null} />; };
/** pingentes de gelo na cornija e na faixa em cima das lojas de cada prédio a até `longe` metros. Crescem com `GELO` e só onde a onda (`GELO_DE`) já chegou */
type Pg = { p: V3; l: number; r: number }; let LISTA: { c: V3; q: Pg[] }[] | null = null, de = -1;
const lista = () => { if (LISTA && de === BEIRAL.length) return LISTA; de = BEIRAL.length; LISTA = []; const feitos = new Set<number>(); for (const [bx, by, bz, ry] of BEIRAL) { let k = -1, m = 1e9; LOTES.forEach((l, i) => { const d = Math.hypot(l.x - bx, l.z - bz); if (d < m) { m = d; k = i; } }); if (k < 0 || m > 14 || feitos.has(k)) continue; feitos.add(k); const l = LOTES[k], T = [Math.cos(ry), -Math.sin(ry)], N = [Math.sin(ry), Math.cos(ry)], h = by - 1.08, q: Pg[] = [], u0 = (l.x - bx) * T[0] + (l.z - bz) * T[1], n0 = -0.2;
    for (const [y, f] of [[h + 0.16, 0.335], [3.6, 0.14]]) for (let u = -l.w / 2 + 0.1, i = 0; u < l.w / 2 - 0.1; u += 0.09 + 0.13 * rnd(k * 3.1 + i), i++) { const g = rnd(k * 7.7 + Math.floor(u * 1.3) + y), r = rnd(k * 1.9 + i * 0.37 + y); if (r > 0.35 + 0.6 * g) continue; q.push({ p: [bx + T[0] * (u0 + u) + N[0] * (n0 + f), y, bz + T[1] * (u0 + u) + N[1] * (n0 + f)], l: (0.16 + 1.15 * g * g) * (0.4 + 0.8 * r), r: 0.026 + 0.05 * g * (0.3 + r) }); }
    LISTA.push({ c: [l.x, h / 2, l.z], q }); } return LISTA; };
export const Pingentes: React.FC<{ cam: V3; longe?: number; n?: number }> = ({ cam, longe = 48, n = 9000 }) => {
  const m = React.useMemo(() => { const g = new THREE.ConeGeometry(1, 1, 6, 1, true).rotateX(Math.PI).translate(0, -0.5, 0), q = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#cfe4fa", roughness: 0.14, metalness: 0, emissive: "#6f9fd0", emissiveIntensity: 0.16 }), n); q.frustumCulled = false; q.name = "pingentes"; return q; }, [n]);
  const o = GELO_DE.value, g = GELO.value; let i = 0; if (g > 0.01) for (const b of lista().filter((x) => Math.hypot(x.c[0] - cam[0], x.c[2] - cam[2]) < longe).sort((a, z) => Math.hypot(a.c[0] - cam[0], a.c[2] - cam[2]) - Math.hypot(z.c[0] - cam[0], z.c[2] - cam[2]))) for (const { p, l, r } of b.q) { if (i >= n) break; const d = Math.hypot(p[0] - o.x, p[1] - o.y, p[2] - o.z), k = g * cl(o.w >= 0 ? (o.w - d) / 4 : (d + o.w) / 2); if (k < 0.02) continue; m.setMatrixAt(i++, M4.compose(P.set(...p), Q0, S.set(r * (0.5 + 0.5 * k), l * k, r * (0.5 + 0.5 * k)))); }
  m.count = i; m.instanceMatrix.needsUpdate = true; return <primitive object={m} dispose={null} />; };
/** montes de neve encostados nas fachadas e no meio-fio, para o chão não ser chapa */
export const Montes: React.FC<{ cam: V3; longe?: number; n?: number }> = ({ cam, longe = 60, n = 1400 }) => {
  const m = React.useMemo(() => { const g = new THREE.SphereGeometry(1, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), q = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#dfeaf8", roughness: 0.85 }), n); q.frustumCulled = false; q.castShadow = q.receiveShadow = true; q.name = "montes"; return q; }, [n]);
  const g = GELO.value, o = GELO_DE.value; let i = 0; if (g > 0.01) for (const b of lista()) { if (Math.hypot(b.c[0] - cam[0], b.c[2] - cam[2]) > longe) continue; for (let j = 0; j < b.q.length && i < n; j += 7) { const { p } = b.q[j]; if (p[1] !== 3.6) continue; const r = rnd(j * 1.7 + b.c[0]), d = Math.hypot(p[0] - o.x, p[1] - o.y, p[2] - o.z), k = g * cl(o.w >= 0 ? (o.w - d) / 4 : (d + o.w) / 2); if (k < 0.02 || r < 0.25) continue; const s = 0.35 + 0.6 * r; m.setMatrixAt(i++, M4.compose(P.set(p[0], 0.1, p[2]), Q0, S.set(s, (0.1 + 0.26 * r * r) * k, s))); } }
  m.count = i; m.instanceMatrix.needsUpdate = true; return <primitive object={m} dispose={null} />; };
