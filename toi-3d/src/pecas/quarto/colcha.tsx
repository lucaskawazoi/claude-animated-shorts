// A COLCHA (arte 2): pano grosso, acolchoado, que marca o corpo embaixo, cai de lado com peso, dobra na barra e mostra o forro. Serve às duas camas; o desenho vem em `mapa`.
// Mesmos `cs`, `z0`, `z1`, `W`, `Q` do `Cobertor` velho: quem já filmou com ele não muda nada.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix } from "../../v4/num";
import { Corpo, Pano, noPano } from "../../v4/cobertor";
import { mat } from "../materia";
export type { Corpo } from "../../v4/cobertor";

const R = 0.05;
/** costura do acolchoado: 0 na linha, 1 no meio do gomo. Quadros de `cel` metros, um pouco tortos (feita à mão) */
export const gomo = (s: number, z: number, cel = 0.17) => { const a = Math.abs(Math.sin((PI * (s + 0.004 * Math.sin(z * 17))) / cel)), b = Math.abs(Math.sin((PI * (z + 0.005 * Math.sin(s * 13))) / cel)); return Math.min(1, (a * b) ** 0.45 * 1.05); };
/** ruga de pano pesado: vincos compridos que nascem na beira do corpo */
const ruga = (s: number, z: number, sem: number) => 0.006 * Math.sin(s * 9 + z * 5 + sem) * Math.sin(z * 7 - s * 3 + sem * 2) + 0.0035 * Math.sin(s * 23 + 3 * Math.sin(z * 9 + sem)) * cl(Math.abs(s) * 3);
const pano = (f: (u: number, v: number) => V3, uv: (u: number, v: number) => [number, number], N: number, M: number, e: number) => { const P: number[] = [], U: number[] = [], I: number[] = [], L = (N + 1) * (M + 1); for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { P.push(...f(i / N, j / M)); U.push(...uv(i / N, j / M)); if (i < N && j < M) { const q = j * (N + 1) + i; I.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); } }
  // a estampa anda pelo comprimento do pano, para não esticar na subida
  for (let i = 0; i <= N; i++) { let c = 0; for (let j = 1; j <= M; j++) { const q = (j * (N + 1) + i) * 3, r = q - (N + 1) * 3; c += Math.hypot(P[q] - P[r], P[q + 1] - P[r + 1], P[q + 2] - P[r + 2]); U[(q / 3) * 2 + 1] = U[i * 2 + 1] - c; } }
  const topo = new THREE.BufferGeometry(); topo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); topo.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); topo.setIndex(I); topo.computeVertexNormals(); const n = topo.attributes.normal, P2: number[] = [], I2: number[] = []; for (let i = 0; i < L; i++) P2.push(P[i * 3] - n.getX(i) * e, P[i * 3 + 1] - n.getY(i) * e, P[i * 3 + 2] - n.getZ(i) * e); for (let i = 0; i < I.length; i += 3) I2.push(I[i], I[i + 2], I[i + 1]);
  const forro = new THREE.BufferGeometry(); forro.setAttribute("position", new THREE.Float32BufferAttribute(P2, 3)); forro.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); forro.setIndex(I2); forro.computeVertexNormals(); return [topo, forro] as const; };
export type ColchaP = Pano & { p: V3; /** desenho de 2 × 1 m (repete) */ mapa: THREE.Texture; /** relevo desenhado (pesponto, aplicação): claro = alto */ relevo?: THREE.Texture; /** cor do forro, do viés e do lençol virado */ forro?: string; vies?: string; lencol?: string; /** gomos: tamanho (m) e altura (m) */ cel?: number; fofo?: number; sem?: number; /** quanto do lençol vira por cima da barra (m); 0 = nada */ vira?: number };
export const Colcha: React.FC<ColchaP> = (a) => { const { p, mapa, relevo, z0, z1 = -0.03, W = 0.475, Q = 0.2, forro = "#fff1d8", vies = "#ffd23f", lencol = "#fffaf0", cel = 0.17, fofo = 0.011, sem = 0, vira = 0.13 } = a, S = W - R + (R * PI) / 2 + Q, zH = (s: number) => z0 + 0.035 * (s / S) ** 2 + 0.006 * Math.sin(s * 11 + sem), chave = JSON.stringify([a.cs, z0, z1, W, Q, a.base, cel, fofo, sem, vira]); mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping; if (relevo) relevo.wrapS = relevo.wrapT = THREE.RepeatWrapping;
  const G = React.useMemo(() => { const s = (u: number) => mix(-S, S, u), no = (q: number, z: number, off = 0) => noPano(a, q, z, off + fofo * gomo(q, z - z0, cel) + ruga(q, z, sem)), [t, f] = pano((u, v) => no(s(u), mix(zH(s(u)), z1, v)), (u) => [s(u) / 2 + 0.5, 1], 132, 96, 0.016), [l, lf] = pano((u, v) => noPano(a, s(u) * 0.985, zH(s(u)) - 0.012 + vira * v, 0.022 + 0.006 * Math.sin(s(u) * 19 + sem) * v + 0.004 * Math.sin(v * 5)), (u, v) => [s(u) / 2 + 0.5, v * 0.2], 110, 10, 0.006);
    const borda = (P: V3[], d: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((q) => new THREE.Vector3(...q))), P.length * 2, d / 2, 8), N = 44; return { t, f, l, lf, b0: borda(Array.from({ length: N + 1 }, (_, i) => no(s(i / N), zH(s(i / N)), -0.006)), 0.022), lado: [-1, 1].map((k) => borda(Array.from({ length: 30 }, (_, i) => no(k * S, mix(zH(S), z1, i / 29), -0.004)), 0.02)), pe: borda(Array.from({ length: N + 1 }, (_, i) => no(s(i / N), z1, -0.004)), 0.02) }; }, [chave]);
  React.useEffect(() => () => { [G.t, G.f, G.l, G.lf, G.b0, G.pe, ...G.lado].forEach((g) => g.dispose()); }, [G]);
  const V = mat("algodao", vies, { m: 0.1, gasto: 0.35, varia: 0.1 }), LE = mat("algodao", lencol, { uv: [2, 1], varia: 0.05, gasto: 0.05 }), M = (g: THREE.BufferGeometry, m: THREE.Material, k: string | number) => <mesh key={k} geometry={g} material={m} castShadow receiveShadow />;
  return (<group position={p}>{M(G.t, mat("algodao", "#ffffff", { map: mapa, bump: relevo, uv: [2, 1], varia: 0.1, gasto: 0.1 }), "t")}{M(G.f, mat("algodao", forro, { uv: [2, 1], varia: 0.08 }), "f")}{vira > 0 ? [M(G.l, LE, "l"), M(G.lf, LE, "lf")] : null}{M(G.b0, V, "b0")}{G.lado.map((g, i) => M(g, V, `s${i}`))}{M(G.pe, V, "pe")}</group>); };
/** o corpo embaixo da colcha, quando ninguém está: cama feita */
export const FEITA: Corpo[] = [];
