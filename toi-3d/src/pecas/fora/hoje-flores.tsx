// As flores e o capim como são hoje no filme (cópia de `src/tp3/prado.tsx`, ramo tp3): serve para a folha «hoje × nova». Não melhore nada aqui.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { INK, toonM } from "../../v4/malha";
import { PI, rnd } from "../../v4/num";

type V3 = [number, number, number];
const U = { vt: { value: 0 } };
const mat = (tinta: boolean, k: number, esp = 0.008) => {
  const m = tinta ? new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }) : new THREE.MeshToonMaterial({ color: "#ffffff", side: THREE.DoubleSide, gradientMap: (toonM("#ffffff", "soft") as THREE.MeshToonMaterial).gradientMap });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = "attribute float aBase; uniform float vt;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
  ${tinta ? `transformed += normalize(normal) * ${esp.toFixed(4)} / max(0.2, length(instanceMatrix[0].xyz));` : ""}`).replace("#include <project_vertex>", `
  vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float alt = max(0.0, mvPosition.y - aBase); float fa = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.4;
  float so = sin(vt * 1.7 + fa) * 0.6 + sin(vt * 2.9 + fa * 2.3) * 0.4; mvPosition.x += so * alt * alt * ${k.toFixed(3)}; mvPosition.z += 0.4 * so * alt * alt * ${k.toFixed(3)};
  mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`); };
  m.customProgramCacheKey = () => `pradohoje-${tinta}-${k}-${esp}`; return m;
};
const pinta = (g: THREE.BufferGeometry, c: string) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
const esf = (s: V3, p: V3, r: V3 = [0, 0, 0], q = 1) => { const g = new THREE.SphereGeometry(0.5, Math.round(10 * q), Math.round(7 * q)); g.scale(...s); g.rotateX(r[0]); g.rotateY(r[1]); g.rotateZ(r[2]); g.translate(...p); return g; };
const junta = (L: THREE.BufferGeometry[]) => mergeGeometries(L.map((g) => { const h = g.index ? g.toNonIndexed() : g; h.deleteAttribute("uv"); return h; }))!;
type Especie = { haste: THREE.BufferGeometry; cor: THREE.BufferGeometry; miolo: THREE.BufferGeometry; tom: string; k: number };
const haste = (folhas: [number, number, number][], c = "#4fb548") => { const L: THREE.BufferGeometry[] = [], ha = new THREE.CylinderGeometry(0.016, 0.026, 1, 5, 5); ha.translate(0, 0.5, 0); L.push(pinta(ha, c)); for (const [y, a, s] of folhas) { const f = esf([0.36 * s, 0.03, 0.12], [0.18 * s, 0, 0]); f.rotateZ(0.55); f.rotateY(a); f.translate(0, y, 0); L.push(pinta(f, "#5cc653")); } return junta(L); };
const inclina = (g: THREE.BufferGeometry, a = -0.62) => { g.rotateX(a); return g; };
const petalas = (n: number, s: V3, r: number, q = 1) => junta(Array.from({ length: n }, (_, i) => { const p = esf(s, [0, r, 0], [0, 0, 0], q); p.rotateZ((i / n) * 2 * PI); return p; }));
let E: Record<string, Especie> | undefined, LA: THREE.BufferGeometry;
const pecas = () => { if (E) return { E, LA };
  const copo = junta([0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * 2 * PI, g = esf([0.13, 0.3, 0.13], [0, 0.1, 0.07], [0.16, 0, 0]); g.rotateY(a); return g; }));
  const espiga = junta(Array.from({ length: 22 }, (_, i) => { const u = i / 21, a = i * 2.4, r = 0.062 * (1 - u * 0.75); return esf([0.075 * (1 - 0.5 * u), 0.085 * (1 - 0.45 * u), 0.075 * (1 - 0.5 * u)], [r * Math.cos(a), -0.16 + 0.5 * u, r * Math.sin(a)], [0, 0, 0], 0.7); }));
  const pompom = junta([esf([0.3, 0.3, 0.3], [0, 0.02, 0], [0, 0, 0], 1.4), ...Array.from({ length: 14 }, (_, i) => { const y = 1 - (i / 13) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; return esf([0.07, 0.07, 0.07], [0.15 * r * Math.cos(a), 0.02 + 0.15 * y, 0.15 * r * Math.sin(a)], [0, 0, 0], 0.6); })]);
  E = {
    margarida: { haste: haste([[0.2, 1.4, 1.2], [0.42, 4.4, 1], [0.62, 2.6, 0.7]]), cor: inclina(petalas(13, [0.075, 0.2, 0.035], 0.13, 0.8)), miolo: inclina(esf([0.17, 0.17, 0.08], [0, 0, 0.02])), tom: "#ffb01f", k: 0.86 },
    tulipa: { haste: haste([[0.1, 0.4, 1.5], [0.14, 3.3, 1.5]], "#58b04c"), cor: copo, miolo: esf([0.09, 0.06, 0.09], [0, -0.03, 0]), tom: "#5cc653", k: 0.9 },
    lupino: { haste: haste([[0.16, 0.2, 1], [0.24, 2.3, 1], [0.32, 4.3, 0.9], [0.5, 1.3, 0.6]], "#5aa556"), cor: espiga, miolo: esf([0.04, 0.05, 0.04], [0, 0.37, 0]), tom: "#cbb0ff", k: 1.1 },
    dente: { haste: haste([[0.3, 5, 1]]), cor: pompom, miolo: esf([0.1, 0.06, 0.1], [0, -0.13, 0]), tom: "#5cc653", k: 0.62 },
  };
  LA = junta(Array.from({ length: 6 }, (_, b) => { const h = 0.7 + 0.5 * rnd(b * 7), g = new THREE.ConeGeometry(0.036, h, 4, 4); g.scale(1, 1, 0.45); g.translate(0, h / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + 0.28 * (rnd(b * 13) - 0.5) * y * y * 2); } g.rotateZ((rnd(b * 3) - 0.5) * 0.7); g.rotateX((rnd(b * 5) - 0.5) * 0.6); g.translate((rnd(b) - 0.5) * 0.2, 0, (rnd(b * 9) - 0.5) * 0.2); return g; }));
  return { E, LA }; };
/** x, z, altura, giro, cor, espécie */
export type PeHoje = { x: number; z: number; h: number; g: number; c: string; e: string };
let X: { v: THREE.Material; t: THREE.Material; l: THREE.Material; c: THREE.Material; g: THREE.Material } | undefined;
const planta = (F: PeHoje[], y: number) => { const g = new THREE.Group(), { E, LA } = pecas(), cab = 0.5, tr = 0.006, M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), k = new THREE.Color(), PO = new THREE.Vector3(), S = new THREE.Vector3(), topo = new THREE.Vector3();
  if (!X) { const v = mat(false, 0.12) as THREE.MeshToonMaterial; v.vertexColors = true; X = { v, t: mat(true, 0.12, tr * 0.7), l: mat(true, 0.12, tr), c: mat(false, 0.12), g: mat(false, 0.3) }; }
  const mal = (geo: THREE.BufferGeometry, m: THREE.Material, n: number, som = false) => { const c = geo.clone(); c.setAttribute("aBase", new THREE.InstancedBufferAttribute(new Float32Array(n).fill(y), 1)); const I = new THREE.InstancedMesh(c, m, n); I.frustumCulled = false; I.receiveShadow = !som; I.castShadow = som; g.add(I); return I; };
  for (const n of Object.keys(E)) { const L = F.filter((f) => f.e === n), es = E[n]; if (!L.length) continue; const hv = mal(es.haste, X.v, L.length, true), cp = mal(es.cor, X.c, L.length, true), cm = mal(es.miolo, X.c, L.length), ht = mal(es.haste, X.t, L.length), ct = mal(es.cor, X.l, L.length);
    L.forEach((f, i) => { const kk = cab * es.k * (0.9 + 0.25 * rnd(i * 29)); e.set((rnd(i * 19) - 0.5) * 0.2, f.g, (rnd(i * 13) - 0.5) * 0.28); q.setFromEuler(e); M4.compose(PO.set(f.x, y, f.z), q, S.set(cab * 1.1, f.h, cab * 1.1)); hv.setMatrixAt(i, M4); ht.setMatrixAt(i, M4); topo.set(0, f.h, 0).applyQuaternion(q).add(PO); M4.compose(topo, q, S.set(kk, kk, kk)); cp.setMatrixAt(i, M4); ct.setMatrixAt(i, M4); cm.setMatrixAt(i, M4); cp.setColorAt(i, k.set(f.c)); cm.setColorAt(i, k.set(es.tom)); hv.setColorAt(i, k.set("#ffffff").multiplyScalar(0.86 + 0.2 * rnd(i * 31))); }); }
  const C = F.filter((f) => f.e === "capim"); if (C.length) { const ca = mal(LA, X.g, C.length); C.forEach((f, i) => { e.set(0, f.g, 0); const l = 0.32 + f.h * 0.6; M4.compose(PO.set(f.x, y, f.z), q.setFromEuler(e), S.set(l, f.h, l)); ca.setMatrixAt(i, M4); ca.setColorAt(i, k.set(["#3f9f42", "#4fb548", "#6fd05e", "#35913c", "#86dc6a"][i % 5])); }); }
  return g; };
export const TufoHoje: React.FC<{ L: PeHoje[]; t: number; y?: number }> = ({ L, t, y = 0 }) => { U.vt.value = t; const g = React.useMemo(() => planta(L, y), [JSON.stringify(L), y]); return <primitive object={g} dispose={null} />; };
