// Cobertor de pano: marca as pernas, dobra na beira da cama, tem barra virada. Substitui o elipsoide quando a câmera chega perto.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, sm } from "./num";
import { GEO, TM, toonM } from "./malha";

/** volume embaixo do pano: segmento [ax, az, bx, bz] no plano da cama, raio e altura (m). x é relativo ao eixo da cama */
export type Corpo = [number, number, number, number, number, number];
const dSeg = (x: number, z: number, c: Corpo) => { const dx = c[2] - c[0], dz = c[3] - c[1], L = dx * dx + dz * dz || 1e-9, u = cl(((x - c[0]) * dx + (z - c[1]) * dz) / L); return Math.hypot(x - c[0] - dx * u, z - c[1] - dz * u); };
/** altura do pano acima do colchão */
export const altura = (x: number, z: number, cs: Corpo[], base = 0.045) => { let s = 0, mx = 1e-6; for (const c of cs) { const h = c[5] * (0.5 + 0.5 * Math.cos(PI * Math.min(1, dSeg(x, z, c) / (c[4] * 2.3)))); s += h ** 4; mx = Math.max(mx, c[5]); } const H = s ** 0.25, q = cl(H / mx); return base + H + 0.007 * Math.sin(x * 40 + z * 27 + 2 * Math.sin(z * 11)) * 4 * q * (1 - q) + 0.004 * Math.sin(x * 23 - z * 31); };
export type Pano = { cs: Corpo[]; /** z da barra e do pé */ z0: number; z1?: number; /** meia largura do colchão e quanto cai de lado */ W?: number; Q?: number; base?: number };
const R = 0.05;
/** ponto do pano: `s` atravessa a cama (0 no eixo, cresce para +x, passa da beira e cai), `z` do mundo. x relativo ao eixo, y relativo ao colchão */
export const noPano = ({ cs, z1 = -0.03, W = 0.475, base }: Pano, s: number, z: number, off = 0): V3 => { const k = Math.sign(s) || 1, a = Math.abs(s), lim = W - R, pe = 1 - 0.85 * sm(z1 - 0.12, z1, z), h = (x: number) => altura(x, z, cs, base) * pe; if (a <= lim) return [s, h(s) + off, z]; const e = h(k * lim), arc = (a - lim) / R; if (arc < PI / 2) return [k * (lim + (R + off) * Math.sin(arc)), e - R + (R + off) * Math.cos(arc), z]; const d = a - lim - R * PI / 2; return [k * (W + off + 0.016 * Math.sin(z * 30 + k) * cl(d / 0.12) + 0.03 * d), e - R - d, z]; };
const malha = (f: (u: number, v: number) => V3, uv: (u: number, v: number) => [number, number], N: number, M: number) => { const P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { P.push(...f(i / N, j / M)); U.push(...uv(i / N, j / M)); if (i < N && j < M) { const q = j * (N + 1) + i; I.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const usaGeo = (g: THREE.BufferGeometry) => { React.useEffect(() => () => g.dispose(), [g]); return g; };
/** `p` = eixo da cama no alto do colchão ([CLX, CLY, 0]); textura de 2 × 1 m */
export const Cobertor: React.FC<Pano & { p: V3; mapa: THREE.Texture; c?: string; barra?: string; ol?: number }> = (a) => { const { p, mapa, z0, z1 = -0.03, W = 0.475, Q = 0.2, c = "#ffffff", barra = "#fffaf4", ol = 1 } = a, S = W - R + R * PI / 2 + Q, zH = (s: number) => z0 + 0.035 * (s / S) ** 2, chave = JSON.stringify([a.cs, z0, z1, W, Q, a.base]);
  const [g, gb, gt] = React.useMemo(() => { const s = (u: number) => mix(-S, S, u); return [malha((u, v) => noPano(a, s(u), mix(zH(s(u)), z1, v)), (u, v) => [s(u) / 2 + 0.5, 1 - v * (z1 - z0)], 84, 54), malha((u, v) => noPano(a, s(u), zH(s(u)) + 0.1 * v, 0.009), (u, v) => [u, v], 84, 5), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 41 }, (_, i) => new THREE.Vector3(...noPano(a, s(i / 40), zH(s(i / 40)), 0.004)))), 90, 0.019, 10)]; }, [chave]); usaGeo(g); usaGeo(gb); usaGeo(gt);
  return (<group position={p}><TM geo={g} c={c} mat={toonM("#ffffff", "body", mapa)} ol={ol} /><TM geo={gb} c={barra} mk="skin" ol={ol} /><TM geo={gt} c={barra} mk="skin" ol={ol} /></group>); };

/** cobertor enrolado em quem está sentado no chão: `p` = chão embaixo do quadril, frente em +z; `sobe` 0 no colo .. 1 no queixo; `joelho` = [y, z] do topo dos joelhos */
export const Manta: React.FC<{ p: V3; ry?: number; s?: number; mapa: THREE.Texture; sobe?: number; t?: number; barra?: string }> = ({ p, ry = 0, s = 1, mapa, sobe = 1, t = 0, barra = "#fff6ea" }) => { const q = Math.round(sobe * 60) / 60, rs = Math.round(6 * Math.sin(t * 1.6)) / 6;
  const [g, gb] = React.useMemo(() => { const yT = mix(0.3, 0.6, q), f = (u: number, v: number): V3 => { const th = (u - 0.5) * PI * 2, fr = Math.max(0, Math.cos(th)), r = mix(mix(0.25, 0.165, q), 0.36, v ** 0.72), jo = 0.2 * fr ** 2.2 * Math.exp(-(((v - 0.4) / 0.36) ** 2)) + 0.1 * fr ** 3 * v, dob = 0.02 * Math.sin(th * 9 + 1.2 * Math.sin(th * 2)) * v ** 1.2, bo = 0.008 * rs * (1 - v), R2 = r + jo + dob + bo; return [Math.sin(th) * R2, mix(yT + 0.05 * fr * (1 - q) + 0.02 * Math.cos(th * 2), 0.012, v) + 0.03 * fr ** 2 * Math.sin(PI * v), Math.cos(th) * R2]; };
    return [malha((u, v) => f(1 - u, v), (u, v) => [u * 1.15, 1 - v * 0.62], 96, 30), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new THREE.Vector3(...f(i / 40, 0))), true), 96, 0.03, 10, true)]; }, [q, rs]); usaGeo(g); usaGeo(gb);
  return (<group position={p} rotation={[0, ry, 0]} scale={s}><TM geo={g} c="#ffffff" mat={toonM("#ffffff", "body", mapa, { side: THREE.DoubleSide })} /><TM geo={gb} c={barra} mk="skin" /></group>); };
void GEO;
