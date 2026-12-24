// MAGRO: menos triângulo onde a tela não mostra. Cada malha parada é trocada, no quadro, por uma versão com os mesmos vértices e menos faces,
// cujo erro nunca passa de `PX` pixel na tela. Quem está perto da câmera fica inteiro. Depende só da câmera do quadro: qualquer aba desenha igual.
// RECORTE: de uma malha repetida (capim, flor, multidão) só vão à placa as cópias que a câmera vê, mais uma folga para o vento e a sombra. O mato cerca a câmera inteira: 4 em 5 pés nunca apareciam.
// Ficam de fora da troca: malha mexida a cada quadro (braço, tubo), material que mexe o vértice no shader (pano ao vento, água, capim) e `geometry.userData.inteira = true`.
import React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { leveDe } from "./materia";
import { MeshoptSimplifier as S } from "./lib/meshopt_simplifier";

/** erro máximo na tela, em pixels de 1080p */
const PX = 0.7, /** raio na tela (px) abaixo do qual a peça usa a matéria leve */ LEVE_PX = 22, MIN_TRI = 250, MAX_REL = 0.25;
type Feita = { base: THREE.BufferGeometry; ver: number; w: number; niveis: Map<number, THREE.BufferGeometry> };
const feitas = [0, 1, 2, 3].map(() => new WeakMap<THREE.BufferGeometry, Feita | null>()), origem = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>(), mexe = new WeakMap<THREE.Material, boolean>(), usaUV = new WeakMap<THREE.Material, boolean>();
const PADRAO = { vertexShader: ["common", "begin_vertex", "project_vertex", "worldpos_vertex", "beginnormal_vertex", "defaultnormal_vertex", "uv_vertex", "color_vertex", "displacementmap_vertex", "skinning_vertex"].map((x) => `#include <${x}>`).join("\n"), fragmentShader: "" };
/** o material mexe a posição do vértice? (o contorno empurra pela normal na tela: pode) */
const mexeVertice = (m: THREE.Material) => { const ja = mexe.get(m); if (ja !== undefined) return ja; const q = m as any; let r = q.isShaderMaterial === true || !!q.displacementMap, uv = !!(q.map || q.bumpMap || q.normalMap || q.alphaMap || q.roughnessMap || q.metalnessMap || q.emissiveMap || q.aoMap || q.lightMap);
  if (!r && m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) try { const s: any = { ...PADRAO, uniforms: {}, defines: {} }; m.onBeforeCompile(s, null as any); uv ||= /[^\w]uv[^\w]/.test(s.vertexShader); r = /\btransformed(\.[xyz]+)?\s*[-+*/]?=[^=]/.test(s.vertexShader) || /\bmvPosition(\.[xyz]+)?\s*[-+*/]?=[^=]/.test(s.vertexShader); } catch { r = true; }
  usaUV.set(m, uv); mexe.set(m, r); return r; };
const quantas = (g: THREE.BufferGeometry) => (g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3;
/** a versão magra leva só o que o material lê: sem costura de textura nem face solta, sobra menos vértice preso */
const prepara = (g: THREE.BufferGeometry, uv: boolean, cor: boolean): Feita | null => { const F = feitas[(uv ? 1 : 0) + (cor ? 2 : 0)], p = g.attributes.position as THREE.BufferAttribute | undefined, ja = F.get(g); // mudou de versão depois de vista = mexida a cada quadro: sai do regime
  if (ja && ja.ver !== p?.version) { F.set(g, null); return null; } if (ja !== undefined) return ja; let f: Feita | null = null;
  if (p && !(p as any).isInterleavedBufferAttribute && p.itemSize === 3 && p.array instanceof Float32Array && !g.userData.inteira && !Object.keys(g.morphAttributes).length && Object.entries(g.attributes).every(([a, x]) => ["position", "normal", "uv", "color"].includes(a) && x.count === p.count && !(x as any).isInstancedBufferAttribute) && g.drawRange.start === 0 && g.drawRange.count === Infinity) {
    const l = new THREE.BufferGeometry(); for (const a in g.attributes) if ((a !== "uv" || uv) && (a !== "color" || cor) && !(!g.index && a === "normal")) l.setAttribute(a, g.attributes[a]); l.setIndex(g.index);
    const base = g.index ? (l.attributes.uv === g.attributes.uv ? l : mergeVertices(l, 1e-5)) : mergeVertices(toCreasedNormals(l, 0.7), 1e-5); f = { base, ver: p.version, w: S.getScale(base.attributes.position.array as Float32Array, 3), niveis: new Map() }; }
  F.set(g, f); return f; };
/** nível `n`: erro de 2^-n do tamanho da peça */
const nivel = (f: Feita, n: number) => { const ja = f.niveis.get(n); if (ja) return ja; const b = f.base, P = b.attributes.position.array as Float32Array, N = b.attributes.normal, U = b.attributes.uv, C = b.attributes.color, e = 2 ** -n, k = P.length / 3, ac = C ? C.itemSize : 0, larg = (N ? 3 : 0) + (U ? 2 : 0) + ac;
  const A = new Float32Array(k * larg), pesos: number[] = []; let o = 0; const poe = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, t: number, peso: number) => { for (let i = 0; i < k; i++) for (let j = 0; j < t; j++) A[i * larg + o + j] = a.getComponent(i, j); o += t; for (let j = 0; j < t; j++) pesos.push(peso); };
  if (N) poe(N, 3, e * 1.6); if (U) poe(U, 2, e * 14); if (C) poe(C, ac, e * 7);
  const t0 = performance.now(), ix = new Uint32Array(b.index!.array); if ((globalThis as any).__conta) console.log(">> magro", ix.length / 3, k, larg, n); const [r] = larg ? S.simplifyWithAttributes(ix, P, 3, A, larg, pesos, null, 0, e, ["Prune"]) : S.simplify(ix, P, 3, 0, e, ["Prune"]);
  if ((globalThis as any).__conta) console.log(">> magro feito", ix.length / 3, "→", r.length / 3, (performance.now() - t0).toFixed(0) + "ms");
  let g = b; if (r.length > 0 && r.length < ix.length * 0.85) { g = new THREE.BufferGeometry(); for (const a in b.attributes) g.setAttribute(a, b.attributes[a]); g.setIndex(new THREE.BufferAttribute(k < 65536 ? new Uint16Array(r) : r, 1)); g.boundingSphere = b.boundingSphere; g.boundingBox = b.boundingBox; }
  f.niveis.set(n, g); return g; };
const v = new THREE.Vector3(), e3 = new THREE.Vector3(), M = new THREE.Matrix4(), esc = (m: THREE.Matrix4) => { e3.setFromMatrixScale(m); return Math.max(Math.abs(e3.x), Math.abs(e3.y), Math.abs(e3.z)); };
/** as cópias vistas, numa lista à parte: a lista do dono volta ao lugar logo depois do desenho */
type Lote = { de: THREE.InstancedBufferAttribute; ver: number; n: number; geo: THREE.BufferGeometry; c: Float32Array; m: THREE.InstancedBufferAttribute; cor?: THREE.InstancedBufferAttribute; at: Record<string, THREE.InstancedBufferAttribute> };
const lotes = new WeakMap<THREE.InstancedMesh, Lote>(), fora: (() => void)[] = [], FR = new THREE.Frustum(), PV = new THREE.Matrix4(), MI = new THREE.Matrix4(), MIN_LOTE = 3000;
const devolve = () => { for (const f of fora) f(); fora.length = 0; };
const doVert = (g: THREE.BufferGeometry) => Object.keys(g.attributes).filter((a) => (g.attributes[a] as any).isInstancedBufferAttribute), copia = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, n: number) => new THREE.InstancedBufferAttribute(new (a.array as any).constructor(n * a.itemSize), a.itemSize, a.normalized).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
const recorta = (L: THREE.InstancedMesh[], cam: THREE.PerspectiveCamera) => { FR.setFromProjectionMatrix(PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const usos = new Map<THREE.BufferGeometry, number>(); for (const im of L) usos.set(im.geometry, (usos.get(im.geometry) ?? 0) + 1);
  for (const im of L) { const g = im.geometry, n = im.count, nomes = doVert(g), de = im.instanceMatrix, cor = im.instanceColor; if (n < 8 || n > de.count || quantas(g) * n < MIN_LOTE || (nomes.length && usos.get(g)! > 1) || (cor && cor.count < n) || (im as any).morphTexture || nomes.some((a) => (g.attributes[a] as any).isInterleavedBufferAttribute || (g.attributes[a] as any).meshPerAttribute !== 1 || g.attributes[a].count < n)) continue;
    if (!g.boundingSphere) g.computeBoundingSphere(); const bs = g.boundingSphere!; let l = lotes.get(im);
    if (!l || l.de !== de || l.ver !== de.version || l.n !== n || l.geo.boundingSphere?.radius !== bs.radius) { const c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { MI.fromArray(de.array, i * 16); v.copy(bs.center).applyMatrix4(MI).toArray(c, i * 4); c[i * 4 + 3] = esc(MI) * bs.radius; } const k = l && l.m.count >= n ? l : undefined; l = { de, ver: de.version, n, geo: g, c, m: k?.m ?? copia(de, n), cor: k?.cor, at: k?.at ?? {} }; lotes.set(im, l); }
    const E = esc(im.matrixWorld), vis: number[] = []; for (let i = 0; i < n; i++) { const r = l.c[i * 4 + 3] * E; if (r < 1e-7) continue; v.fromArray(l.c, i * 4).applyMatrix4(im.matrixWorld); const f = r < 1 ? 5 * r + 1.5 : 9 * r; /* folga: vento, pulo e sombra de quem está logo ao lado do quadro */ let ok = true; for (let k = 0; k < 6; k++) if (FR.planes[k].distanceToPoint(v) < -f) { ok = false; break; } if (ok) vis.push(i); }
    if (vis.length > n * 0.85) continue; if (im.frustumCulled && !im.boundingSphere) im.computeBoundingSphere();
    const passa = (a: THREE.BufferAttribute, b: THREE.InstancedBufferAttribute) => { const t = a.itemSize, A = a.array, B = b.array; for (let k = 0; k < vis.length; k++) for (let j = 0, x = vis[k] * t, y = k * t; j < t; j++) B[y + j] = A[x + j]; b.needsUpdate = true; return b; };
    im.instanceMatrix = passa(de, l.m); if (cor) im.instanceColor = passa(cor, (l.cor = l.cor && l.cor.count >= n && l.cor.itemSize === cor.itemSize ? l.cor : copia(cor, n))); const ant = nomes.map((a) => [a, g.attributes[a]] as const); for (const [a, x] of ant) g.setAttribute(a, passa(x as THREE.BufferAttribute, (l.at[a] = l.at[a] && l.at[a].count >= n && l.at[a].itemSize === x.itemSize ? l.at[a] : copia(x, n))));
    im.count = vis.length; fora.push(() => { im.instanceMatrix = de; im.instanceColor = cor; im.count = n; for (const [a, x] of ant) g.setAttribute(a, x); }); } };
const cheio = new WeakMap<THREE.Material, THREE.Material>();
export const emagrece = (cena: THREE.Object3D, cam: THREE.PerspectiveCamera) => { devolve(); cena.updateMatrixWorld(); cam.updateMatrixWorld(); const rep: THREE.InstancedMesh[] = []; const olho = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld), px = (2 * Math.tan((cam.fov * Math.PI) / 360)) / 1080 / cam.zoom;
  cena.traverseVisible((o) => { const m = o as THREE.Mesh; if (!m.isMesh || (m as any).isSkinnedMesh || (m as any).isBatchedMesh || Array.isArray(m.material)) return; if ((m as any).isInstancedMesh) rep.push(m as any); const g0 = origem.get(m.geometry) ?? m.geometry, m0 = cheio.get(m.material) ?? m.material, q = quantas(g0); // conta as cópias: grão de arroz de 260 faces × 2.500 pesa mais que a mesa
    if (q < 20 || q * ((m as any).count ?? 1) < MIN_TRI) return; if ([m0, m.customDepthMaterial].some((x) => x && mexeVertice(x))) { if (m.geometry !== g0) m.geometry = g0; return; }
    const f = prepara(g0, usaUV.get(m0)!, (m0 as any).vertexColors === true); if (!f) { if (m.geometry !== g0) m.geometry = g0; return; }
    if (!f.base.boundingSphere) f.base.computeBoundingSphere(); const bs = f.base.boundingSphere!; let k: number, d: number;
    if ((m as any).isInstancedMesh) { const im = m as THREE.InstancedMesh, u = im.userData; // a cópia mais perto manda: o chão inteiro cerca a câmera, mas nenhuma lajota encosta nela
      if (!u.__c || im.instanceMatrix.version !== u.__v || u.__c.length !== im.count * 4) { const c = new Float32Array(im.count * 4); for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, M); v.copy(bs.center).applyMatrix4(M).toArray(c, i * 4); c[i * 4 + 3] = esc(M); } u.__c = c; u.__v = im.instanceMatrix.version; }
      const E = esc(m.matrixWorld), L = v.copy(olho).applyMatrix4(M.copy(m.matrixWorld).invert()), c = u.__c as Float32Array; let mi = Infinity; k = 1e-9; for (let i = 0; i < c.length; i += 4) { const z = c[i + 3]; if (z < 1e-9) continue; const r = Math.max(cam.near / E, Math.hypot(c[i] - L.x, c[i + 1] - L.y, c[i + 2] - L.z) - bs.radius * z) / z; if (r < mi) mi = r; } if (mi === Infinity) return; k = 1; d = mi; }
    else { k = esc(m.matrixWorld); d = v.copy(bs.center).applyMatrix4(m.matrixWorld).distanceTo(olho) - bs.radius * k; }
    const rel = (PX * px * ((m as any).isInstancedMesh ? d : Math.max(d, cam.near))) / (k * f.w), n = Math.max(2, Math.ceil(-Math.log2(Math.min(rel, MAX_REL)))), g = n > 13 ? g0 : nivel(f, n); origem.set(g, g0); if (m.geometry !== g) m.geometry = g;
    const raio = (m as any).isInstancedMesh ? bs.radius / (d + bs.radius) / px : (bs.radius * k) / Math.max(d + bs.radius * k, cam.near) / px, l = raio < LEVE_PX ? leveDe(m0) : null, mm = l ?? m0; if (l) cheio.set(l, m0); if (m.material !== mm) m.material = mm; });
  if (!(globalThis as any).__inteiro && rep.length) { recorta(rep, cam); cena.onAfterRender = devolve; } };
/** ponha dentro da tela 3D; roda antes do desenho de cada quadro */
export const Magro: React.FC = () => { useFrame(({ scene, camera }) => emagrece(scene, camera as THREE.PerspectiveCamera)); return null; };
