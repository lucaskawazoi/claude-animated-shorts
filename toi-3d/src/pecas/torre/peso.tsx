// PESO: quantos triângulos cada peça gasta e em que malhas. ALVO=src/pecas/torre/peso.tsx src/pecas/estudio/ver.sh palco,andaime x.jpg → as linhas «>>» trazem o total e as malhas mais caras.
import React from "react";
import * as THREE from "three";
import { PECAS } from "../todas";
import { estudio as foto } from "../Bancada";
const tri = (g: THREE.BufferGeometry) => (g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3;
const Conta: React.FC<{ nome: string; children: React.ReactNode }> = ({ nome, children }) => { const r = React.useRef<THREE.Group>(null); React.useEffect(() => { const M = new Map<string, [number, number, string]>(); let tot = 0, des = 0; r.current!.traverse((o) => { const m = o as THREE.InstancedMesh; if (!m.isMesh) return; const n = m.isInstancedMesh ? m.count : 1, t = tri(m.geometry); tot += t * n; des++; m.geometry.computeBoundingBox(); const d = m.geometry.boundingBox!.getSize(new THREE.Vector3()), k = m.geometry.uuid, a = M.get(k); M.set(k, [(a?.[0] ?? 0) + n, t, `${m.geometry.type.replace("Geometry", "")} ${[d.x, d.y, d.z].map((v) => v.toFixed(3)).join("×")} ${((m.material as any).userData?.nome ?? "")}${"#" + ((m.material as any).color?.getHexString?.() ?? "")}`]); });
  const L = [...M.values()].sort((a, b) => b[0] * b[1] - a[0] * a[1]).map(([n, t, d]) => `${Math.round(n * t)}=${n}x${Math.round(t)} ${d.replace(/0\./g, ".").replace(/(Buffer|Extrude|Lathe|Sphere|Cylinder|Tube) /, (m) => m[0] + " ")}`); for (let k = 0, i = 0; k < 4 && i < L.length; k++) { let s = `>>${k} ${nome}: ${Math.round(tot)} tri, ${des} desenhos`; while (i < L.length && s.length < 850) s += " | " + L[i++]; console.log(s); } }, []); return <group ref={r}>{children}</group>; };
for (const p of PECAS) { const N = p.nova; if (!(p as any).pesada) { (p as any).pesada = 1; p.nova = (q) => <Conta nome={p.nome}><N {...q} /></Conta>; } }
export const estudio = foto;
