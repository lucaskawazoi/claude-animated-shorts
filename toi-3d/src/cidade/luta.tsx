// CÂMERA DE LUTA: o kit para corrida, salto, queda e pancada dentro da cidade. Quem corre é uma lista de apoios; a câmera é uma lista de tomadas sem corte; o tempo quase para onde a folha manda.
//   const C = percurso([{ t: 0, p: [x, y, z] }, { t: 0.9, p, salta: 1.2 }, …])     salta = altura do arco (m) acima do mais alto dos dois apoios, daqui até o próximo; sem salta, corre
//   C.at(t) → pose e lugar para `Alguem`/`Vivo` · C.batidas → cada pé que bate depois de um salto, com a força · C.pos(t), C.vel(t)
//   const R = relogio([[2.1, 2.7, 0.2]])                                           entre 2,1 e 2,7 s do FILME o mundo anda a 0,2×; R(t) = segundo do mundo
//   camera(C, TOMADAS)(mundo, filme) → Olho                                              az = de que lado (0 = atrás dele, π/2 = da direita, π = de frente), el = altura (rad), d = distância; troca de tomada em `chicote` s
import React from "react";
import * as THREE from "three";
import { F, M as MAO, Pose, World, corre, seq } from "../v4/atuar";
import { Poeira } from "../v4/efeitos";
import { P0, both } from "../v4/util-l2";
import { V3, add3, cl, ease, mix, mix3, sm, sub3 } from "../v4/num";
import type { Olho } from "./ar";
export type Apoio = { t: number; p: V3; /** altura do arco até o próximo apoio */ salta?: number; /** cambalhota no ar: voltas */ gira?: number; /** para neste apoio até o próximo */ para?: boolean };
export type Batida = { t: number; p: V3; f: number };
const PASSO = 2.5;
export const percurso = (A: Apoio[], cara = F.forca) => {
  const seg = (t: number) => { let i = 0; while (i < A.length - 2 && t >= A[i + 1].t) i++; return i; };
  const pos = (t: number): V3 => { const i = seg(t), a = A[i], b = A[i + 1], u = cl((t - a.t) / (b.t - a.t)), q = mix3(a.p, b.p, u); if (a.salta === undefined) return q; const top = Math.max(a.p[1], b.p[1]) + a.salta, h0 = Math.sqrt(top - a.p[1]), h1 = Math.sqrt(top - b.p[1]), k = h0 / (h0 + h1 || 1), v = u < k ? 1 - u / k : (u - k) / (1 - k); return [q[0], top - v * v * (u < k ? h0 * h0 : h1 * h1), q[2]]; };
  const vel = (t: number): V3 => { const a = pos(t - 0.03), b = pos(t + 0.03); return [(b[0] - a[0]) / 0.06, (b[1] - a[1]) / 0.06, (b[2] - a[2]) / 0.06]; };
  const rumo = (t: number) => { let x = 0, z = 0; for (let i = -4; i <= 4; i++) { const v = vel(t + i * 0.035); x += v[0]; z += v[2]; } return Math.atan2(x, z); };
  const chao = (t: number) => { let s = 0; for (let i = 0; i < A.length - 1; i++) { const a = A[i], b = A[i + 1], L = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]); if (t < a.t) break; if (a.salta === undefined && !a.para) s += L * cl((t - a.t) / (b.t - a.t)); } return s; };
  const batidas: Batida[] = A.slice(1).flatMap((b, i) => (A[i].salta === undefined ? [] : [{ t: b.t, p: b.p, f: cl((Math.max(A[i].p[1], b.p[1]) + A[i].salta! - b.p[1]) / 6, 0.25, 1.6) }]));
  const at = (t: number): { p: Pose; w: World } => { const i = seg(t), a = A[i], b = A[i + 1], ar = a.salta !== undefined, u = cl((t - a.t) / (b.t - a.t)), ph = (chao(t) / PASSO) * Math.PI * 2, ry = rumo(t), w: World = { pos: pos(t), ry }; let p: Pose;
    if (ar) p = seq(u, [[0, [cara, { ...both([0.5, -0.4, -0.7], "punho"), f0: [0, 0, -0.55], f1: [0, 0.35, 0.3], sq: 0.12, pit: 0.35, cp: -0.1 }]], [0.3, [cara, { ...both([0.75, 0.35, -0.35], "punho"), f0: [0, 0.42, 0.2], f1: [0, 0.55, 0.38], sq: 0, pit: 0.12, cp: -0.15 }], 0.25], [0.72, [cara, { ...both([0.7, 0.55, 0.1], "aberta"), f0: [0, 0.12, 0.42], f1: [0, 0.26, 0.3], sq: 0.04, pit: -0.12, cp: 0.05 }], 0.25]]);
    else if (a.para) p = P0(cara, { ...both(MAO.quadril, "punho"), cp: -0.15 }); else p = P0(cara, corre(ph, 1.12, { lean: 0.34 }));
    const tombo = ar && a.gira ? a.gira * Math.PI * 2 * ease("io", cl((u - 0.12) / 0.76)) : 0; if (tombo) p = { ...p, fx: tombo };
    const ant = A.find((q, j) => q.salta !== undefined && t < q.t && q.t - t < 0.14 && j > 0); if (ant) { const k = sm(0.14, 0.02, ant.t - t); p = { ...p, ag: mix(p.ag, 0.36, k), sq: mix(p.sq, -0.12, k) }; }
    const c = batidas.filter((q) => t >= q.t && t - q.t < 0.36).pop(); if (c && !ar) { const d = t - c.t, k = Math.exp(-d * 11) * Math.min(1, 0.55 + 0.45 * c.f); p = { ...p, ag: mix(p.ag, 0.62, k), sq: mix(p.sq, -0.24, k), pit: mix(p.pit, 0.3, k), y: p.y * (1 - k) }; }
    return { p, w }; };
  return { A, pos, vel, at, batidas, rumo }; };
export type Percurso = ReturnType<typeof percurso>;
/** segundo do filme → segundo do mundo. Trechos [de, até, velocidade], com 0,08 s de rampa */
export const relogio = (L: [number, number, number][]) => { const v = (t: number) => L.reduce((s, [a, b, k]) => s * mix(1, k, sm(a - 0.04, a + 0.04, t) * sm(b + 0.04, b - 0.04, t)), 1), T = [0]; for (let i = 1; i <= 6000; i++) T.push(T[i - 1] + 0.005 * v((i - 0.5) * 0.005)); return (t: number) => { const x = cl(t / 0.005, 0, 5999), i = Math.floor(x); return T[i] + (T[i + 1] - T[i]) * (x - i); }; };
export type Tomada = { t: number; az: number; el: number; d: number; fov?: number; /** quanto acima do pé a câmera mira */ mira?: number; roll?: number; chicote?: number; /** 0 = colada nele, 1 = bem atrasada */ folga?: number };
/** `t` = segundo do mundo (onde ele está); `x` = segundo do filme (qual tomada), quando o tempo quase para */
export const camera = (C: Percurso, T: Tomada[]) => (t: number, x = t): Olho => { let i = 0; while (i < T.length - 1 && x >= T[i + 1].t) i++; const b = T[i], a = T[Math.max(0, i - 1)], k = i ? ease("io", cl((x - b.t) / (b.chicote ?? 0.18))) : 1, g = (f: keyof Tomada, d: number) => mix((a[f] as number) ?? d, (b[f] as number) ?? d, k), fo = g("folga", 0.4), media = (at: number, n: number): V3 => { let s: V3 = [0, 0, 0], w = 0; for (let j = 0; j < 8; j++) { const q = Math.exp(-j * 0.45); s = add3(s, C.pos(at - (j * n) / 7), q); w += q; } return [s[0] / w, s[1] / w, s[2] / w]; };
  const alvo = add3(media(t, 0.12 + 0.1 * fo), [0, g("mira", 0.6), 0]), base = media(t, 0.15 + 0.45 * fo), ry = C.rumo(t - 0.06) + Math.PI, az = ry + g("az", 0), el = g("el", 0.2), d = g("d", 4), p: V3 = [base[0] + Math.sin(az) * Math.cos(el) * d, base[1] + 0.6 + Math.sin(el) * d, base[2] + Math.cos(az) * Math.cos(el) * d]; return { p, l: alvo, fov: g("fov", 50), roll: g("roll", 0) }; };
/** riscos de velocidade no ar, em 3D: nascem à frente e passam pela câmera */
export const Riscos3: React.FC<{ C: Percurso; t: number; k: number; n?: number }> = ({ C, t, k, n = 34 }) => { const G = React.useMemo(() => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55, depthWrite: false }), n); m.frustumCulled = false; return m; }, [n]); if (k <= 0.02) return null;
  const v = new THREE.Vector3(...C.vel(t)), L = v.length() || 1; v.divideScalar(L); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), v), c = C.pos(t), M4 = new THREE.Matrix4(), r = (i: number) => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < n; i++) { const u = (((r(i) - t * (2.2 + r(i * 3))) % 1) + 1) % 1, a = r(i * 5) * 6.283, R = 1.1 + 2.6 * r(i * 7), p = new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, mix(-6, 8, u)).applyQuaternion(q).add(new THREE.Vector3(...c)); p.y += 0.6; G.setMatrixAt(i, M4.compose(p, q, new THREE.Vector3(0.018, 0.018, (0.8 + 2.2 * r(i * 9)) * k))); } G.instanceMatrix.needsUpdate = true; (G.material as THREE.MeshBasicMaterial).opacity = 0.55 * k; return <primitive object={G} dispose={null} />; };
export const Pancadas: React.FC<{ C: Percurso; t: number; c?: string }> = ({ C, t, c = "#f3e4d0" }) => (<>{C.batidas.map((b, i) => (t >= b.t && t - b.t < 0.7 ? <Poeira key={i} p={b.p} t={t - b.t} s={0.26 + 0.3 * b.f} n={Math.round(8 + 6 * b.f)} c={c} abre={1 + b.f} /> : null))}</>);
void sub3;
