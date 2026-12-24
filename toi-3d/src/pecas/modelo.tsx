// MODELO PRONTO (Poly Haven, CC0, public/md): coisa de verdade, com a nossa cor por cima. Medidas, peças e materiais de cada um em `public/md/acervo.json`.
//   <Modelo id="wall_clock" p={[0, 1.8, 0]} cor="#e8604f" tinge={0.8} />
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, staticFile } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { V3 } from "../v4/num";
import { Traco, inkM } from "../v4/malha";
import { Gente } from "./arte";
import { PEND, amacia } from "./materia";

const M = new Map<string, THREE.Group>(), E = new Map<string, Promise<void>>();
const pega = (id: string) => { const m = M.get(id); if (m) return m; let e = E.get(id); if (!e) { PEND.n++; e = new GLTFLoader().loadAsync(staticFile(`md/${id}/m.gltf`)).then((g) => { g.scene.updateMatrixWorld(true); M.set(id, g.scene); }).finally(() => { PEND.n--; }); E.set(id, e); } throw e; };
/** tinge a textura do modelo com a nossa cor, guardando claro e escuro: k 0..1 */
const tinta = (m: THREE.MeshStandardMaterial, cor: string, k: number, claro: number) => { const n = m.clone(), u = { tCo: { value: new THREE.Color(cor) }, tK: { value: k }, tL: { value: claro } }; n.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.fragmentShader = "uniform vec3 tCo; uniform float tK, tL;\n" + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n { float l = dot(diffuseColor.rgb, vec3(.299, .587, .114)); diffuseColor.rgb = mix(diffuseColor.rgb, tCo * pow(l / tL, .7), tK); }"); }; n.customProgramCacheKey = () => "tinta"; return n; };
/** `cor` = uma cor para tudo ou por material ({ nome: cor }); `tinge` 0..1; `claro` = luminância média da textura (0.2 escura … 0.6 clara); `sem` = nomes de partes que não aparecem; `troca` = material nosso por nome */
type ModeloP = { id: string; p?: V3; r?: V3; s?: number | V3; cor?: string | Record<string, string>; tinge?: number; claro?: number; sem?: string[]; troca?: Record<string, THREE.Material>; traco?: boolean; sh?: boolean };
const Dentro: React.FC<ModeloP> = ({ id, p, r, s = 1, cor, tinge = 0.75, claro = 0.35, sem, troca, traco, sh = true }) => { const src = pega(id), mao = React.useContext(Gente), w = React.useContext(Traco), chave = `${JSON.stringify(cor)}|${tinge}|${claro}|${sem}|${troca ? Object.keys(troca) : ""}`;
  const L = React.useMemo(() => { const out: { g: THREE.BufferGeometry; m: THREE.Material; x: THREE.Matrix4 }[] = []; src.traverse((o) => { const q = o as THREE.Mesh; if (!q.isMesh || sem?.some((n) => q.name.includes(n))) return; let a = q.material as THREE.MeshStandardMaterial; const c = typeof cor === "string" ? cor : cor?.[a.name]; const t = troca?.[a.name]; out.push({ g: q.geometry, x: q.matrixWorld.clone(), m: t ?? amacia(c ? tinta(a, c, tinge, claro) : a.clone(), c ? "md-t" : "md") }); }); return out; }, [src, chave]);
  return <group position={p} rotation={r} scale={s as any}>{L.map(({ g, m, x }, i) => <group key={i} matrixAutoUpdate={false} matrix={x}><mesh geometry={g} material={m} castShadow={sh} receiveShadow />{traco ?? mao ? <mesh geometry={g} material={inkM(w * 0.8)} /> : null}</group>)}</group>; };
// O modelo que ainda está chegando segura o quadro (senão o 1º quadro depois do corte sai sem ele) e, quando entra, manda desenhar de novo.
const Segura = () => { React.useLayoutEffect(() => { const h = delayRender("modelo pronto", { timeoutInMilliseconds: 120000 }); return () => continueRender(h); }, []); return null; };
const Chegou = () => { const { advance } = useThree(); React.useLayoutEffect(() => { advance(performance.now()); }, [advance]); return null; };
export const Modelo: React.FC<ModeloP> = (p) => <React.Suspense fallback={<Segura />}><Dentro {...p} /><Chegou /></React.Suspense>;
