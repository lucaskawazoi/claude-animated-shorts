// MAGRO: menos triângulo onde a tela não mostra. Cada malha parada é trocada, no quadro, por uma versão com os mesmos vértices e menos faces,
// cujo erro nunca passa de `PX` pixel na tela. Quem está perto da câmera fica inteiro. Depende só da câmera do quadro: qualquer aba desenha igual.
// Ficam de fora: malha mexida a cada quadro (braço, tubo), material que mexe o vértice no shader (pano ao vento, água, capim) e `geometry.userData.inteira = true`.
import React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MeshoptSimplifier as S } from "./lib/meshopt_simplifier";

/** erro máximo na tela, em pixels de 1080p */
const PX = 0.7, MIN_TRI = 250, MAX_REL = 0.25;
type Feita = { base: THREE.BufferGeometry; ver: number; w: number; niveis: Map<number, THREE.BufferGeometry> };
const feitas = new WeakMap<THREE.BufferGeometry, Feita | null>(), origem = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>(), mexe = new WeakMap<THREE.Material, boolean>();
const PADRAO = { vertexShader: ["common", "begin_vertex", "project_vertex", "worldpos_vertex", "beginnormal_vertex", "defaultnormal_vertex", "uv_vertex", "color_vertex", "displacementmap_vertex", "skinning_vertex"].map((x) => `#include <${x}>`).join("\n"), fragmentShader: "" };
/** o material mexe a posição do vértice? (o contorno empurra pela normal na tela: pode) */
const mexeVertice = (m: THREE.Material) => { const ja = mexe.get(m); if (ja !== undefined) return ja; let r = (m as any).isShaderMaterial === true || !!(m as any).displacementMap;
  if (!r && m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) try { const s: any = { ...PADRAO, uniforms: {}, defines: {} }; m.onBeforeCompile(s, null as any); r = /\btransformed(\.[xyz]+)?\s*[-+*/]?=[^=]/.test(s.vertexShader) || /\bmvPosition(\.[xyz]+)?\s*[-+*/]?=[^=]/.test(s.vertexShader); } catch { r = true; }
  mexe.set(m, r); return r; };
const quantas = (g: THREE.BufferGeometry) => (g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3;
const prepara = (g: THREE.BufferGeometry): Feita | null => { const p = g.attributes.position as THREE.BufferAttribute | undefined, ja = feitas.get(g); // mudou de versão depois de vista = mexida a cada quadro: sai do regime
  if (ja && ja.ver !== p?.version) { feitas.set(g, null); return null; } if (ja !== undefined) return ja; let f: Feita | null = null;
  if (p && !(p as any).isInterleavedBufferAttribute && p.itemSize === 3 && p.array instanceof Float32Array && !g.userData.inteira && !Object.keys(g.morphAttributes).length && g.drawRange.start === 0 && g.drawRange.count === Infinity) {
    const base = g.index ? g : mergeVertices(g, 1e-5); f = { base, ver: p.version, w: S.getScale(base.attributes.position.array as Float32Array, 3), niveis: new Map() }; }
  feitas.set(g, f); return f; };
/** nível `n`: erro de 2^-n do tamanho da peça */
const nivel = (f: Feita, n: number) => { const ja = f.niveis.get(n); if (ja) return ja; const b = f.base, P = b.attributes.position.array as Float32Array, N = b.attributes.normal, U = b.attributes.uv, C = b.attributes.color, e = 2 ** -n, k = P.length / 3, ac = C ? C.itemSize : 0, larg = (N ? 3 : 0) + (U ? 2 : 0) + ac;
  const A = new Float32Array(k * larg), pesos: number[] = []; let o = 0; const poe = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, t: number, peso: number) => { for (let i = 0; i < k; i++) for (let j = 0; j < t; j++) A[i * larg + o + j] = a.getComponent(i, j); o += t; for (let j = 0; j < t; j++) pesos.push(peso); };
  if (N) poe(N, 3, e * 1.6); if (U) poe(U, 2, e * 14); if (C) poe(C, ac, e * 7);
  const t0 = performance.now(), ix = new Uint32Array(b.index!.array); if ((globalThis as any).__conta) console.log(">> magro", ix.length / 3, k, larg, n); const [r] = larg ? S.simplifyWithAttributes(ix, P, 3, A, larg, pesos, null, 0, e, ["Prune"]) : S.simplify(ix, P, 3, 0, e, ["Prune"]);
  if ((globalThis as any).__conta) console.log(">> magro feito", ix.length / 3, "→", r.length / 3, (performance.now() - t0).toFixed(0) + "ms");
  let g = b; if (r.length > 0 && r.length < ix.length * 0.85) { g = new THREE.BufferGeometry(); for (const a in b.attributes) g.setAttribute(a, b.attributes[a]); g.setIndex(new THREE.BufferAttribute(k < 65536 ? new Uint16Array(r) : r, 1)); g.boundingSphere = b.boundingSphere; g.boundingBox = b.boundingBox; }
  f.niveis.set(n, g); return g; };
const v = new THREE.Vector3(), e3 = new THREE.Vector3(), M = new THREE.Matrix4(), esc = (m: THREE.Matrix4) => { e3.setFromMatrixScale(m); return Math.max(Math.abs(e3.x), Math.abs(e3.y), Math.abs(e3.z)); };
export const emagrece = (cena: THREE.Object3D, cam: THREE.PerspectiveCamera) => { cena.updateMatrixWorld(); cam.updateMatrixWorld(); const olho = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld), px = (2 * Math.tan((cam.fov * Math.PI) / 360)) / 1080 / cam.zoom;
  cena.traverseVisible((o) => { const m = o as THREE.Mesh; if (!m.isMesh || (m as any).isSkinnedMesh || (m as any).isBatchedMesh || Array.isArray(m.material)) return; const g0 = origem.get(m.geometry) ?? m.geometry, q = quantas(g0); // conta as cópias: grão de arroz de 260 faces × 2.500 pesa mais que a mesa
    if (q < 20 || q * ((m as any).count ?? 1) < MIN_TRI) return; const f = prepara(g0); if (!f) { if (m.geometry !== g0) m.geometry = g0; return; }
    if ([m.material, m.customDepthMaterial].some((x) => x && mexeVertice(x))) { if (m.geometry !== g0) m.geometry = g0; return; }
    if (!f.base.boundingSphere) f.base.computeBoundingSphere(); const bs = f.base.boundingSphere!; let k: number, d: number;
    if ((m as any).isInstancedMesh) { const im = m as THREE.InstancedMesh; if (im.userData.__k === undefined || im.instanceMatrix.version !== im.userData.__v) { let mx = 0; for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, M); mx = Math.max(mx, esc(M)); } im.userData.__k = mx; im.userData.__v = im.instanceMatrix.version; im.computeBoundingSphere(); }
      const E = esc(m.matrixWorld), ib = im.boundingSphere!; k = im.userData.__k * E; d = v.copy(ib.center).applyMatrix4(m.matrixWorld).distanceTo(olho) - ib.radius * E; }
    else { k = esc(m.matrixWorld); d = v.copy(bs.center).applyMatrix4(m.matrixWorld).distanceTo(olho) - bs.radius * k; }
    const rel = (PX * px * Math.max(d, cam.near)) / (k * f.w), n = Math.max(2, Math.ceil(-Math.log2(Math.min(rel, MAX_REL)))), g = n > 13 ? g0 : nivel(f, n); origem.set(g, g0); if (m.geometry !== g) m.geometry = g; }); };
/** ponha dentro da tela 3D; roda antes do desenho de cada quadro */
export const Magro: React.FC = () => { useFrame(({ scene, camera }) => emagrece(scene, camera as THREE.PerspectiveCamera)); return null; };
