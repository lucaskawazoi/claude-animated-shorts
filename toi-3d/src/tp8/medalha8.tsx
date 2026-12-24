// A MEDALHA do prefeito: latão dourado do tamanho de um prato, estrela em relevo, corda na borda, argola e fita azul. Nada escrito.
import React from "react";
import * as THREE from "three";
import { Cano, Chapa, P, Torno, geo } from "../pecas/formas";
import { PI, V3 } from "../v4/num";

const R = 0.21, OURO = "#f2b62e";
const estrela: [number, number][] = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + (i * PI) / 5, r = i % 2 ? 0.058 : 0.132; return [Math.cos(a) * r, Math.sin(a) * r]; });
const corda = () => geo("medalha8-corda", () => { const g = new THREE.TorusGeometry(R - 0.004, 0.011, 10, 160), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), k = 1 + 0.012 * Math.sin(a * 60); p.setXY(i, x * k, y * k); } g.computeVertexNormals(); return g; });
/** a tira da fita de `a` até `b` (no espaço da cena), de frente para `n` */
export const Tira: React.FC<{ a: V3; b: V3; w?: number; n?: V3; c?: string }> = ({ a, b, w = 0.055, n = [0, 0, 1], c = "#2f6fe0" }) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), Yv = B.clone().sub(A), l = Yv.length(); Yv.normalize(); const X = Yv.clone().cross(new THREE.Vector3(...n)).normalize(), Z = X.clone().cross(Yv), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Yv, Z)), m = A.clone().add(B).multiplyScalar(0.5); return <group position={m} quaternion={q}><mesh scale={[w, l, 0.006]} castShadow><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={c} roughness={0.55} /></mesh>{[-1, 1].map((k) => <mesh key={k} position={[k * w * 0.36, 0, 0]} scale={[w * 0.12, l, 0.0075]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#fff3d2" roughness={0.6} /></mesh>)}</group>; };
/** o disco olha para +z; o centro na origem; a argola em cima, em [0, R + 0.03, 0] */
export const Medalha8: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}>
  <Torno pts={[[0, -0.014], [R - 0.004, -0.014], [R, -0.008], [R, 0.008], [R - 0.03, 0.012], [R - 0.04, 0.006], [0, 0.006]]} seg={96} r={[PI / 2, 0, 0]} m="latao" c={OURO} o={{ gasto: 0.25, r: [0.16, 0.34] }} />
  <P geo={corda()} m="ouro" c="#ffd35a" o={{ gasto: 0.2, r: [0.14, 0.3] }} /><Chapa pts={estrela} e={0.022} ch={0.006} rd={0.006} p={[0, 0, 0.012]} m="ouro" c="#ffe07a" o={{ gasto: 0.15, r: [0.12, 0.26] }} />
  <Cano pts={Array.from({ length: 13 }, (_, i): V3 => { const a = (i / 12) * 2 * PI; return [0.03 * Math.cos(a), R + 0.026 + 0.03 * Math.sin(a), 0]; })} d={0.012} m="latao" c={OURO} o={{ gasto: 0.2 }} /></group>;
export const ARGOLA = R + 0.05;
