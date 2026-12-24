// A LUZ das peças (arte 2): o que as superfícies refletem (`Ambiente`) e o par sombra macia + rebatida. As luzes do filme continuam as de `v4/luz.tsx`: na arte 2 a sombra delas amolece sozinha.
import React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { V3 } from "../v4/num";

/** um retângulo de luz no reflexo: direção, tamanho (rad), cor, força */
export type Janelinha = [V3, [number, number], string, number];
export type Amb = { ceu: string; meio: string; chao: string; luzes: Janelinha[]; /** força geral */ i?: number };
export const AMB: Record<string, Amb> = {
  neutro: { ceu: "#c9cfe4", meio: "#b9b0bd", chao: "#7d6a70", luzes: [[[-0.6, 0.7, 0.5], [0.7, 0.9], "#fff4e2", 5], [[0.9, 0.3, 0.2], [0.4, 0.9], "#cfdcff", 2]] },
  /** cozinha ou sala com o lustre aceso: calor de cima, janela fria atrás */
  noite: { ceu: "#54432f", meio: "#3a4560", chao: "#8a5230", luzes: [[[0.05, 1, 0.1], [0.16, 0.16], "#ffdca8", 16], [[0, 0.25, -1], [0.8, 0.5], "#6f86ff", 1.8], [[-0.9, 0.1, 0.4], [0.3, 0.9], "#ff9a5a", 0.8]] },
  /** só o abajur */
  abajur: { ceu: "#2a2a52", meio: "#3a315c", chao: "#33263c", luzes: [[[0.8, 0.1, 0.3], [0.35, 0.35], "#ffc27a", 9], [[-0.2, 0.4, -1], [0.7, 0.6], "#6c7be0", 1.3]] },
  /** sol pela janela */
  manha: { ceu: "#e9e4e6", meio: "#d9c3b0", chao: "#a87850", luzes: [[[0.1, 0.4, -1], [0.8, 0.6], "#fff3d6", 10], [[-1, 0.2, 0.2], [0.3, 0.8], "#ffe0b8", 1.5]] },
  /** rua de dia */
  rua: { ceu: "#8fc0ff", meio: "#e6e9f2", chao: "#a89a90", luzes: [[[-0.5, 0.8, 0.5], [0.22, 0.22], "#fff2cf", 30]] },
  chuva: { ceu: "#93a0bd", meio: "#a5afc6", chao: "#6c6f86", luzes: [[[0, 1, 0.1], [1.4, 1.4], "#dfe8ff", 1.6]] },
};
const feitos = new WeakMap<THREE.WebGLRenderer, Map<string, THREE.Texture>>();
const cor = (c: string, k = 1) => { const q = new THREE.Color(c); return new THREE.MeshBasicMaterial({ color: new THREE.Color(q.r * k, q.g * k, q.b * k), side: THREE.DoubleSide }); };
const faz = (gl: THREE.WebGLRenderer, a: Amb) => { const s = new THREE.Scene(), g = new THREE.SphereGeometry(20, 32, 24), n = g.attributes.position.count, C = new Float32Array(n * 3), A = new THREE.Color(a.ceu), M = new THREE.Color(a.meio), B = new THREE.Color(a.chao), k = new THREE.Color(); for (let i = 0; i < n; i++) { const y = g.attributes.position.getY(i) / 20; k.copy(M).lerp(y > 0 ? A : B, Math.min(1, Math.abs(y) * 1.6)); C.set([k.r, k.g, k.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(C, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [d, [w, h], c, f] of a.luzes) { const v = new THREE.Vector3(...d).normalize().multiplyScalar(10), m = new THREE.Mesh(new THREE.PlaneGeometry(w * 10, h * 10), cor(c, f)); m.position.copy(v); m.lookAt(0, 0, 0); s.add(m); }
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.02).texture; p.dispose(); return t; };
/** o que o esmalte, o vidro e o metal refletem. Um nome de `AMB` ou o seu próprio; `i` = força. O último da cena vence */
/** põe o reflexo na hora de desenhar, não na de montar: com a luz guardada numa constante (`const luz = <LuzX />`) o React não a refaz, e o neutro do palco passava por cima dela do 2º quadro em diante */
export const Ambiente: React.FC<{ a?: string | Amb; i?: number }> = ({ a = "neutro", i }) => { const { gl, scene } = useThree(), A = typeof a === "string" ? AMB[a] ?? AMB.neutro : a, k = typeof a === "string" ? a : JSON.stringify(a); let m = feitos.get(gl); if (!m) feitos.set(gl, (m = new Map())); let t = m.get(k); if (!t) m.set(k, (t = faz(gl, A))); const v = i ?? A.i ?? 0.42; useFrame(() => { scene.environment = t!; scene.environmentIntensity = v; }); return null; };
