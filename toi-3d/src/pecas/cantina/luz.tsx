// A luz da cantina na arte 2: sol de vidraça. O sol entra por uma janela alta que não aparece (fica do lado da câmera): desenha caixilho no chão e na parede, deixa o alto da sala na penumbra quente, e a ação sempre cai no meio de uma vidraça.
import React from "react";
import * as THREE from "three";
import { Dir } from "../../v4/luz";
import { V3, mix } from "../../v4/num";
type LuzP = { alvo: V3; r?: number; hora?: "manha" | "recreio"; k?: number; dir?: V3; facho?: number };
import { Amb, Ambiente } from "../luz";

/** o janelão do fundo reflete pouco: tampo e piso guardam a cor */
const SALA: Amb = { ceu: "#e2dcdf", meio: "#d2b9a4", chao: "#a0704a", i: 0.3, luzes: [[[0.1, 0.4, -1], [0.7, 0.5], "#fff3d6", 3.6], [[-1, 0.5, 0.4], [0.3, 0.8], "#ffe0b8", 2]] };
const nada = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }), caixa = new THREE.BoxGeometry(1, 1, 1);
/** caixilho invisível que só faz sombra: moldura em volta, montantes a cada `vao` e uma travessa. O alvo fica no centro de uma vidraça */
const Vidraca: React.FC<{ alvo: V3; dir: V3; meia: number; baixo: number; alto: number; vao?: number }> = ({ alvo, dir, meia, baixo, alto, vao = 1.5 }) => { const n = new THREE.Vector3(...dir).normalize(), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(n, new THREE.Vector3(), new THREE.Vector3(0, 1, 0))), p = new THREE.Vector3(...alvo).addScaledVector(n, 9), L: [number, number, number, number][] = [[0, alto + 9, 60, 18], [0, -baixo - 9, 60, 18], [-meia - 15, 0, 30, 60], [meia + 15, 0, 30, 60], [0, alto * 0.42, 2 * meia, 0.07]]; for (let k = 0; (k + 0.5) * vao < meia; k++) for (const s of [-1, 1]) L.push([s * (k + 0.5) * vao, 0, k % 2 ? 0.15 : 0.08, 30]);
  return <group position={p} quaternion={q}>{L.map(([x, y, w, h], i) => <mesh key={i} geometry={caixa} material={nada} position={[x, y, 0]} scale={[w, h, 0.05]} castShadow frustumCulled={false} />)}</group>; };
export const LuzNova: React.FC<LuzP> = ({ alvo, r = 3.4, hora = "manha", k = 1, dir = [-0.55, 1, 0.75] }) => { const tarde = hora === "recreio", R = Math.max(r, 2.2); return (<>
  <hemisphereLight args={[tarde ? "#ffe6cc" : "#e2e6ff", "#d99a78", 0.92 * mix(1, k, 0.6)]} />
  <Dir dir={dir} alvo={alvo} c={tarde ? "#ffcf8c" : "#ffe9c4"} i={3.3 * k} r={r < 2 ? r : Math.max(6.8, r * 1.5)} far={60} sombra mole={0.075} />
  {/* céu do janelão do fundo: frio, sem sombra, recorta quem está de costas para ele */}<Dir dir={[0.55, 0.5, -0.9]} alvo={alvo} c="#a9c4ff" i={0.42 * mix(1, k, 0.5)} />
  <Vidraca alvo={alvo} dir={dir} meia={R * 1.3 + 0.9} baixo={R * 0.9 + 0.6} alto={R * 0.7 + 1.3} /><Ambiente a={SALA} /></>); };
