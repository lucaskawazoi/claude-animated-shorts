// Põe na cena o que `obra.ts` juntou: monta uma vez por página e, a cada quadro, só liga as quadras que a câmera alcança.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";
import { cidadeM, tracoM } from "./materia";
import { Obra, fecha, umaSo } from "./obra";
import type { Pe } from "./terreno";
import { arte2 } from "../pecas/arte";
import { cidade2M, sombraM } from "../pecas/rua/materia-rua";
import { arvore2 } from "../pecas/rua/arvore";
import { ARV, BEIRAL, CHAMINE, LAMPADAS, ROUPA, SACADAS, VITRINES } from "./quarteirao";

let MAT: THREE.Material | undefined, MAT2: THREE.Material | undefined, SOM: THREE.Material | undefined, TRA: THREE.Material | undefined;
export const matCidade = () => (arte2() ? (MAT2 ??= cidade2M()) : (MAT ??= cidadeM())), matTraco = () => (TRA ??= tracoM());
const feitas = new Map<string, ReturnType<typeof fecha>>();
/** constrói na primeira vez que alguém pede (o nome é a chave) */
/** listas que a construção preenche (lâmpada, sacada, roupa…): na segunda versão do mesmo lugar, voltam ao tamanho de antes para nada nascer dobrado */
const LISTAS: unknown[][] = [ARV, BEIRAL, CHAMINE, LAMPADAS, ROUPA, SACADAS, VITRINES];
export const obra = (nome: string, f: (o: Obra) => void, lado?: number, LP?: number, LT?: number) => { const a2 = arte2(), k = a2 ? `${nome}|2` : nome; let q = feitas.get(k); if (!q) { const ja = feitas.has(a2 ? nome : `${nome}|2`), N = LISTAS.map((l) => l.length), o = new Obra(nome, lado, a2); f(o); if (ja) LISTAS.forEach((l, i) => (l.length = N[i])); q = fecha(o, matCidade(), matTraco(), LP, LT, a2 ? (SOM ??= sombraM()) : undefined); q.G.name = nome; feitas.set(k, q); } return q; };
export const Fixo: React.FC<{ nome: string; f: (o: Obra) => void; cam: V3; lado?: number; perto?: number; traco?: number }> = ({ nome, f, cam, lado, perto, traco }) => { const q = obra(nome, f, lado, perto, traco); q.ve(cam); return <primitive object={q.G} dispose={null} />; };
/** plantação: a mesma árvore em muitos pés, partida em canteiros para o recorte funcionar. `cor(semente)` = tom de cada pé */
const plant = new Map<string, THREE.Group>();
export const Plantacao: React.FC<{ nome: string; pes: () => Pe[]; g: () => THREE.BufferGeometry; cor: (r: number) => string; cam: V3; longe?: number; mat?: () => THREE.Material; canteiro?: number }> = ({ nome, pes, g, cor, cam, longe = 1e9, mat, canteiro = 130 }) => { if (arte2() && !mat) return <Plantacao2 {...{ nome, pes, g, cor, cam, longe, canteiro }} />; let G = plant.get(nome);
  if (!G) { G = new THREE.Group(); const cel = new Map<string, Pe[]>(), geo = g(), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), m = mat?.() ?? folhaM(); for (const p of pes()) { const k = `${Math.floor(p[0] / canteiro)},${Math.floor(p[2] / canteiro)}`; (cel.get(k) ?? cel.set(k, []).get(k)!).push(p); }
    for (const L of cel.values()) { const I = new THREE.InstancedMesh(geo, m, L.length); L.forEach(([x, y, z, s, r], i) => { q.setFromEuler(e.set((r - 0.5) * 0.08, r * 40, (((r * 7) % 1) - 0.5) * 0.1)); I.setMatrixAt(i, M4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s * (0.9 + 0.3 * ((r * 13) % 1)), s))); I.setColorAt(i, c.set(cor(r))); }); I.castShadow = I.receiveShadow = true; I.computeBoundingSphere(); G.add(I); } plant.set(nome, G); }
  for (const o of G.children as THREE.InstancedMesh[]) { const s = o.boundingSphere!; o.visible = Math.hypot(s.center.x - cam[0], s.center.y - cam[1], s.center.z - cam[2]) - s.radius < longe; } return <primitive object={G} dispose={null} />; };
/** arte 2: três jeitos de árvore por canteiro, folha por folha até 55 m */
const plant2 = new Map<string, { m: THREE.InstancedMesh; perto: boolean }[]>(); let FO2: THREE.Material | undefined, SO2: THREE.Material | undefined;
const Plantacao2: React.FC<{ nome: string; pes: () => Pe[]; g: () => THREE.BufferGeometry; cor: (r: number) => string; cam: V3; longe: number; canteiro: number }> = ({ nome, pes, g, cor, cam, longe, canteiro }) => { let L = plant2.get(nome); const pinho = /pinh/.test(nome);
  if (!L) { L = []; const cel = new Map<string, Pe[]>(), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), lado = pinho ? canteiro : 26; FO2 ??= cidade2M({ balanca: 0.004 }); SO2 ??= sombraM(); for (const p of pes()) { const k = `${Math.floor(p[0] / lado)},${Math.floor(p[2] / lado)},${pinho ? 0 : Math.floor(p[4] * 2.999)}`; (cel.get(k) ?? cel.set(k, []).get(k)!).push(p); }
    for (const [k, P] of cel) for (const perto of pinho ? [false] : [true, false]) { const I = new THREE.InstancedMesh(pinho ? comK(g()) : arvore2(+k.split(",")[2], !perto), FO2, P.length); P.forEach(([x, y, z, s, r], i) => { q.setFromEuler(e.set((r - 0.5) * 0.08, r * 40, (((r * 7) % 1) - 0.5) * 0.1)); I.setMatrixAt(i, M4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s * (0.9 + 0.3 * ((r * 13) % 1)), s))); I.setColorAt(i, c.set(cor(r)).multiplyScalar(pinho ? 1 : 0.8)); }); I.castShadow = I.receiveShadow = true; I.customDepthMaterial = SO2; I.computeBoundingSphere(); L.push({ m: I, perto }); } plant2.set(nome, L); }
  const G = React.useMemo(() => { const q = new THREE.Group(); q.name = `plantas ${nome}`; q.add(...L!.map((l) => l.m)); return q; }, [L]); for (const { m, perto } of L) { const s = m.boundingSphere!, d = Math.hypot(s.center.x - cam[0], s.center.y - cam[1], s.center.z - cam[2]) - s.radius; m.visible = pinho ? d < longe : d < longe && d < 55 === perto; } return <primitive object={G} dispose={null} />; };
/** geometria antiga (uv.x = 1 folha, 0 tronco) com os atributos da cidade */
const comK = (g: THREE.BufferGeometry) => { if (g.attributes.aK) return g; const n = g.attributes.position.count, U = g.attributes.uv, K = new Float32Array(n * 4), C = new Float32Array(n * 3).fill(1); for (let i = 0; i < n; i++) K.set([U.getX(i) > 0.5 ? 12 : 20, 0.3, 1, 0], i * 4); g.setAttribute("aK", new THREE.BufferAttribute(K, 4)); g.setAttribute("aU", U.clone()); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); return g; };
let FO: THREE.Material | undefined; const folhaM = () => (FO ??= cidadeM({ fixo: [12, 0.3, 0, 0], balanca: 0.004 }));
/** a mesma peça em muitos lugares que mudam a cada quadro. `onde(i)` = posição, giro em y (e em x, z) e escala, ou null para sumir */
export type Onde = { p: V3; ry?: number; rx?: number; rz?: number; k?: number } | null;
const pecas = new Map<string, ReturnType<typeof umaSo>>();
export const Repete: React.FC<{ nome: string; f: (o: Obra) => void; n: number; onde: (i: number) => Onde; sombra?: boolean }> = ({ nome, f, n, onde, sombra = true }) => { const a2 = arte2(), G = React.useMemo(() => { const k = a2 ? `${nome}|2` : nome; let q = pecas.get(k); if (!q) { const o = new Obra(nome, 1e6, a2); f(o); q = umaSo(o); pecas.set(k, q); } const g = new THREE.Group(), m = new THREE.InstancedMesh(q.g, matCidade(), n), t = q.tr ? new THREE.InstancedMesh(q.tr, matTraco(), n) : null; m.castShadow = sombra; if (a2) m.customDepthMaterial = SOM ??= sombraM(); m.receiveShadow = true; m.frustumCulled = false; g.add(m); if (t) { t.frustumCulled = false; t.renderOrder = -1; g.add(t); } return { g, m, t }; }, [nome, n, a2]);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, "YXZ"), S = new THREE.Vector3(), P = new THREE.Vector3(); for (let i = 0; i < n; i++) { const w = onde(i); if (!w) M4.makeScale(0, 0, 0); else M4.compose(P.set(...w.p), Q.setFromEuler(E.set(w.rx ?? 0, w.ry ?? 0, w.rz ?? 0, "YXZ")), S.setScalar(w.k ?? 1)); G.m.setMatrixAt(i, M4); G.t?.setMatrixAt(i, M4); } G.m.instanceMatrix.needsUpdate = true; if (G.t) G.t.instanceMatrix.needsUpdate = true; return <primitive object={G.g} dispose={null} />; };
