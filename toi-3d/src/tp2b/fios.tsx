// Fios de luz de quem acredita: N fitas finas que saem do mundo e chegam ao topete. Cada fita vira para a câmera; soma de luz, sem sombra nem névoa.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";

export const OURO = "#ffcf3a", ROSA = "#ff6f9f", VERDE = "#35e2b6";
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const M: Record<string, THREE.MeshBasicMaterial> = {};
const mat = (c: string, op: number) => (M[`${c}${op}`] ??= new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
export type Fita = { a: V3; m: V3; b: V3; w: number };
/** fitas em curva (a → m → b), largura w em metros na ponta da câmera */
export const Fitas: React.FC<{ L: Fita[]; cam: V3; c: string; op?: number; seg?: number; o?: number }> = ({ L, cam, c, op = 0.5, seg = 18, o = 9 }) => {
  const g = React.useMemo(() => {
    const P: number[] = [], I: number[] = [], C = new THREE.Vector3(...cam), q = new THREE.Vector3(), d = new THREE.Vector3(), n = new THREE.Vector3();
    for (const { a, m, b, w } of L) { const c0 = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)), k0 = P.length / 3;
      for (let i = 0; i <= seg; i++) { const u = i / seg; c0.getPoint(u, q); c0.getTangent(u, d); n.crossVectors(d, C.clone().sub(q)).normalize().multiplyScalar(w * (0.55 + 0.45 * u) * 0.5); P.push(q.x - n.x, q.y - n.y, q.z - n.z, q.x + n.x, q.y + n.y, q.z + n.z); if (i < seg) { const k = k0 + i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g; }, [L, cam.join(), seg]);
  return <mesh geometry={g} material={mat(c, op)} renderOrder={o} frustumCulled={false} />;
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
