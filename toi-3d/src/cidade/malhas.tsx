// Põe na cena o que `obra.ts` juntou: monta uma vez por página e, a cada quadro, só liga as quadras que a câmera alcança.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";
import { cidadeM, tracoM } from "./materia";
import { Obra, fecha, umaSo } from "./obra";
import type { Pe } from "./terreno";

let MAT: THREE.Material | undefined, TRA: THREE.Material | undefined;
export const matCidade = () => (MAT ??= cidadeM()), matTraco = () => (TRA ??= tracoM());
const feitas = new Map<string, ReturnType<typeof fecha>>();
/** constrói na primeira vez que alguém pede (o nome é a chave) */
export const obra = (nome: string, f: (o: Obra) => void, lado?: number, LP?: number, LT?: number) => { let q = feitas.get(nome); if (!q) { const o = new Obra(nome, lado); f(o); q = fecha(o, matCidade(), matTraco(), LP, LT); feitas.set(nome, q); } return q; };
export const Fixo: React.FC<{ nome: string; f: (o: Obra) => void; cam: V3; lado?: number; perto?: number; traco?: number }> = ({ nome, f, cam, lado, perto, traco }) => { const q = obra(nome, f, lado, perto, traco); q.ve(cam); return <primitive object={q.G} dispose={null} />; };
/** plantação: a mesma árvore em muitos pés, partida em canteiros para o recorte funcionar. `cor(semente)` = tom de cada pé */
const plant = new Map<string, THREE.Group>();
export const Plantacao: React.FC<{ nome: string; pes: () => Pe[]; g: () => THREE.BufferGeometry; cor: (r: number) => string; cam: V3; longe?: number; mat?: () => THREE.Material; canteiro?: number }> = ({ nome, pes, g, cor, cam, longe = 1e9, mat, canteiro = 130 }) => { let G = plant.get(nome);
  if (!G) { G = new THREE.Group(); const cel = new Map<string, Pe[]>(), geo = g(), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), m = mat?.() ?? folhaM(); for (const p of pes()) { const k = `${Math.floor(p[0] / canteiro)},${Math.floor(p[2] / canteiro)}`; (cel.get(k) ?? cel.set(k, []).get(k)!).push(p); }
    for (const L of cel.values()) { const I = new THREE.InstancedMesh(geo, m, L.length); L.forEach(([x, y, z, s, r], i) => { q.setFromEuler(e.set((r - 0.5) * 0.08, r * 40, (((r * 7) % 1) - 0.5) * 0.1)); I.setMatrixAt(i, M4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s * (0.9 + 0.3 * ((r * 13) % 1)), s))); I.setColorAt(i, c.set(cor(r))); }); I.castShadow = I.receiveShadow = true; I.computeBoundingSphere(); G.add(I); } plant.set(nome, G); }
  for (const o of G.children as THREE.InstancedMesh[]) { const s = o.boundingSphere!; o.visible = Math.hypot(s.center.x - cam[0], s.center.y - cam[1], s.center.z - cam[2]) - s.radius < longe; } return <primitive object={G} dispose={null} />; };
let FO: THREE.Material | undefined; const folhaM = () => (FO ??= cidadeM({ fixo: [12, 0.3, 0, 0], balanca: 0.004 }));
/** a mesma peça em muitos lugares que mudam a cada quadro. `onde(i)` = posição, giro em y (e em x, z) e escala, ou null para sumir */
export type Onde = { p: V3; ry?: number; rx?: number; rz?: number; k?: number } | null;
const pecas = new Map<string, ReturnType<typeof umaSo>>();
export const Repete: React.FC<{ nome: string; f: (o: Obra) => void; n: number; onde: (i: number) => Onde; sombra?: boolean }> = ({ nome, f, n, onde, sombra = true }) => { const G = React.useMemo(() => { let q = pecas.get(nome); if (!q) { const o = new Obra(nome, 1e6); f(o); q = umaSo(o); pecas.set(nome, q); } const g = new THREE.Group(), m = new THREE.InstancedMesh(q.g, matCidade(), n), t = q.tr ? new THREE.InstancedMesh(q.tr, matTraco(), n) : null; m.castShadow = sombra; m.receiveShadow = true; m.frustumCulled = false; g.add(m); if (t) { t.frustumCulled = false; t.renderOrder = -1; g.add(t); } return { g, m, t }; }, [nome, n]);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, "YXZ"), S = new THREE.Vector3(), P = new THREE.Vector3(); for (let i = 0; i < n; i++) { const w = onde(i); if (!w) M4.makeScale(0, 0, 0); else M4.compose(P.set(...w.p), Q.setFromEuler(E.set(w.rx ?? 0, w.ry ?? 0, w.rz ?? 0, "YXZ")), S.setScalar(w.k ?? 1)); G.m.setMatrixAt(i, M4); G.t?.setMatrixAt(i, M4); } G.m.instanceMatrix.needsUpdate = true; if (G.t) G.t.instanceMatrix.needsUpdate = true; return <primitive object={G.g} dispose={null} />; };
