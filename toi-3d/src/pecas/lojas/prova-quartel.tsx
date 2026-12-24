// Folha do quartel no estúdio: ALVO=src/pecas/lojas/prova-quartel.tsx src/pecas/estudio/ver.sh lugar1,lugar2,lugar3 folha.jpg
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import * as Q from "./quartel";
type F = { p: V3; l: V3; fov: number; q: React.ReactNode; faixa?: number; lugar?: boolean };
const chao = <><Caixa s={[40, 0.1, 40]} p={[0, -0.05, 0]} m="concreto" c="#c9b8a6" /><Caixa s={[40, 20, 0.1]} p={[0, 9.9, -3]} m="parede" c="#ecd3a4" /></>;
const par = <><Caixa s={[40, 0.1, 40]} p={[0, -0.05, 0]} m="concreto" c="#c9b8a6" /><Caixa s={[40, 20, 0.1]} p={[0, 9.9, -0.05]} m="parede" c="#f3e0b8" /></>;
const Fs: Record<string, () => F> = {
  pe: () => ({ p: [0.75, 0.85, 1.5], l: [0, 0.14, 0], fov: 38, q: <>{chao}<Q.PosteDescer /></> }),
  furo: () => ({ p: [0.9, 1.1, 2.4], l: [0, 3.9, 0], fov: 46, q: <>{chao}<Q.PosteDescer /></> }),
  mesa: () => ({ p: [0.55, 1.12, 1.35], l: [0, 0.58, 0], fov: 40, q: <>{chao}<Q.MesaTelefone t={0.4} /></> }),
  fone: () => ({ p: [0.18, 0.95, 0.36], l: [0.0, 0.64, -0.24], fov: 40, q: <>{chao}<Q.MesaTelefone t={0.12} toca={1} /></> }),
  bolo: () => ({ p: [-0.42, 0.98, 0.62], l: [-0.3, 0.63, 0.05], fov: 40, q: <>{chao}<Q.MesaTelefone t={0.4} /></> }),
  cabide: () => ({ p: [0.7, 1.15, 3.3], l: [0, 0.98, 0.1], fov: 40, q: <>{par}<Q.CabideBombeiro /></> }),
  capacetes: () => ({ p: [-1.35, 1.85, 1.35], l: [-0.55, 1.62, 0.15], fov: 42, q: <>{par}<Q.CabideBombeiro /></> }),
  botas: () => ({ p: [0.95, 0.75, 1.55], l: [0.55, 0.32, 0.25], fov: 42, q: <>{par}<Q.CabideBombeiro /></> }),
  sino: () => ({ p: [0.55, 1.75, 1.15], l: [-0.05, 1.86, 0.12], fov: 36, q: <>{par}<Q.SinoAlarme p={[0, 2, 0]} bate={0.35} /></> }),
  lugar1: () => ({ p: [-3.45, 1.1, 2.85], l: [0.35, 1.32, -2.4], fov: 52, faixa: 9, lugar: true, q: <Q.Quartel t={0.4} portao={1} /> }),
  lugar2: () => ({ p: [1.0, 1.1, 2.75], l: [-2.5, 1.32, -1.2], fov: 54, faixa: 9, lugar: true, q: <Q.Quartel t={0.4} portao={1} /> }),
  lugar3: () => ({ p: [-1.15, 1.1, -2.9], l: [1.6, 1.5, 2.6], fov: 58, faixa: 9, lugar: true, q: <Q.Quartel t={0.4} portao={0.3} toca={1} /> }),
  teto: () => ({ p: [0.9, 1.1, 0.7], l: [-0.5, 3.4, -1.15], fov: 56, faixa: 9, lugar: true, q: <Q.Quartel t={0.4} portao={1} /> }),
  direita: () => ({ p: [-1.6, 1.1, 2.6], l: [4.0, 1.5, -1.2], fov: 54, faixa: 9, lugar: true, q: <Q.Quartel t={0.4} portao={1} /> }),
  cao: () => ({ p: [-1.6, 1.1, -0.7], l: [-2.7, 0.5, -2.7], fov: 50, faixa: 5, lugar: true, q: <Q.Quartel t={0.4} portao={1} /> }),
  bule: () => ({ p: [0.66, 0.9, 0.72], l: [0.34, 0.64, 0.05], fov: 36, q: <>{chao}<Q.MesaTelefone t={0.4} /></> }) };
/** conta os triângulos da cena (sai no recibo do estúdio) */
const Conta: React.FC<{ n: string }> = ({ n }) => { const { scene } = useThree(); React.useEffect(() => { let k = 0; const T: [number, string][] = []; scene.traverse((o) => { const m = o as THREE.InstancedMesh; if (!m.isMesh) return; const g = m.geometry, q = ((g.index?.count ?? g.attributes.position.count) / 3) * (m.isInstancedMesh ? m.count : 1); k += q; const c = g.boundingBox?.getSize(new THREE.Vector3()) ?? new THREE.Vector3(); T.push([q, `${c.x.toFixed(2)}x${c.y.toFixed(2)}x${c.z.toFixed(2)}${m.isInstancedMesh ? "*" + m.count : ""}`]); }); T.sort((a, b) => b[0] - a[0]); console.log(`>> ${n}: ${Math.round(k / 1000)} mil triângulos · ${T.slice(0, 14).map(([q, d]) => `${Math.round(q)} ${d}`).join(" | ")}`); }); return null; };
const plano = (f: F, n = ""): Saida => { const d = Math.hypot(...f.p.map((v, i) => v - f.l[i])); return { arte: 2, cam: { p: f.p, l: f.l, fov: f.fov, near: 0.01 } as Saida["cam"], foco: f.l, faixa: f.faixa ?? d * 1.6, boke: 0.7, ao: Math.min(0.5, d * 0.2), luz: f.lugar ? <Q.LuzQuartel /> : <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={f.l} c="#ffe6c4" i={2.2} r={Math.max(1, d)} far={30} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={f.l} c="#8fa2ff" i={0.6} /><Ambiente a="neutro" /></>, nos: <>{f.q}<Conta n={n} /></> }; };
export const estudio = (ids: string[]) => ids.map((k) => ({ id: k, s: () => plano(Fs[k](), k) }));
