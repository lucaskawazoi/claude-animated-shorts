// Fios de luz de quem acredita: N fitas finas que saem do mundo e chegam ao topete. Cada fita vira para a câmera; soma de luz, sem sombra nem névoa.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";

export const OURO = "#ffcf3a", ROSA = "#ff6f9f", VERDE = "#35e2b6";
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const M: Record<string, THREE.MeshBasicMaterial> = {};
const mat = (c: string, op: number) => (M[`${c}${op}`] ??= new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
export type Fita = { a: V3; m: V3; b: V3; w: number; /** desenha só de u0 a u1 (fio que nasce ou que arrebentou) */ u0?: number; u1?: number };
/** fitas em curva (a → m → b), largura w em metros na ponta da câmera */
export const Fitas: React.FC<{ L: Fita[]; cam: V3; c: string; op?: number; seg?: number; o?: number; /** 0..1: afina na chegada (perto do topete, mil fios viram um borrão) */ afina?: number }> = ({ L, cam, c, op = 0.5, seg = 18, o = 9, afina = 0 }) => {
  const g = React.useMemo(() => {
    const P: number[] = [], I: number[] = [], C = new THREE.Vector3(...cam), q = new THREE.Vector3(), d = new THREE.Vector3(), n = new THREE.Vector3();
    for (const { a, m, b, w, u0 = 0, u1 = 1 } of L) { if (u1 - u0 < 0.004) continue; const c0 = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)), k0 = P.length / 3;
      for (let i = 0; i <= seg; i++) { const u = u0 + (u1 - u0) * (i / seg); c0.getPoint(u, q); c0.getTangent(u, d); n.crossVectors(d, C.clone().sub(q)).normalize().multiplyScalar(w * (0.55 + 0.45 * u) * (1 - afina * u ** 1.5) * 0.5); P.push(q.x - n.x, q.y - n.y, q.z - n.z, q.x + n.x, q.y + n.y, q.z + n.z); if (i < seg) { const k = k0 + i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g; }, [L, cam.join(), seg, afina]);
  return <mesh geometry={g} material={mat(c, Math.round(op * 40) / 40)} renderOrder={o} frustumCulled={false} />;
};
/** leque de n fitas de uma caixa do mundo até `alvo` */
export const leque = (n: number, cx: [V3, V3], alvo: V3, w: [number, number] = [0.01, 0.03], sobe = 2.5, espalha = 0.05, s0 = 1): Fita[] => Array.from({ length: n }, (_, i) => {
  const r = (k: number) => rnd(i * 7.3 + k + s0 * 101), a: V3 = [0, 1, 2].map((k) => cx[0][k] + (cx[1][k] - cx[0][k]) * r(k)) as V3, b: V3 = [alvo[0] + (r(4) - 0.5) * espalha, alvo[1] + (r(5) - 0.5) * espalha, alvo[2] + (r(6) - 0.5) * espalha];
  return { a, b, m: [a[0] * 0.45 + b[0] * 0.55 + (r(7) - 0.5) * 2, Math.max(a[1], b[1]) + sobe * (0.3 + r(8)), a[2] * 0.4 + b[2] * 0.6], w: w[0] + (w[1] - w[0]) * r(9) ** 3 }; });
let HT: THREE.Texture | null = null;
const halo = () => { if (HT) return HT; const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!, r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18, "rgba(255,255,255,0.6)"); r.addColorStop(0.5, "rgba(255,255,255,0.16)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return (HT = new THREE.CanvasTexture(cv)); };
/** brilho redondo virado para a câmera */
export const Halo: React.FC<{ p: V3; s: number; cam: V3; c?: string; op?: number; o?: number }> = ({ p, s, cam, c = "#ffd86a", op = 0.8, o = 8 }) => { const q = React.useMemo(() => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...cam), new THREE.Vector3(...p), new THREE.Vector3(0, 1, 0))), [p.join(), cam.join()]);
  return <mesh position={p} quaternion={q} scale={s} renderOrder={o}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={halo()} color={c} transparent opacity={op} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} toneMapped={false} /></mesh>; };

let PT: THREE.Texture | null = null;
/** luz que corre pelos fios, da pessoa até o topete: `n` pontos espalhados na lista, tamanho `k` em metros */
export const Pulsos: React.FC<{ L: Fita[]; t: number; n?: number; k?: number; c?: string; v?: number; op?: number }> = ({ L, t, n = 260, k = 0.3, c = "#fff3b8", v = 0.5, op = 1 }) => {
  const g = React.useMemo(() => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return q; }, [n]), m = React.useMemo(() => new THREE.PointsMaterial({ map: (PT ??= halo()), color: c, size: k, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }), [c, k]); m.opacity = op;
  const P = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < n; i++) { const f = L[Math.floor(rnd(i * 3.7) * L.length)], u = f ? (((rnd(i * 5.1) + t * v * (0.7 + 0.6 * rnd(i))) % 1) + 1) % 1 : 0; if (!f || u > (f.u1 ?? 1) || u < (f.u0 ?? 0)) { P.setXYZ(i, 0, -999, 0); continue; } const w = 1 - u; P.setXYZ(i, w * w * f.a[0] + 2 * w * u * f.m[0] + u * u * f.b[0], w * w * f.a[1] + 2 * w * u * f.m[1] + u * u * f.b[1], w * w * f.a[2] + 2 * w * u * f.m[2] + u * u * f.b[2]); }
  P.needsUpdate = true; return op < 0.01 || !L.length ? null : <points geometry={g} material={m} renderOrder={10} />; };
