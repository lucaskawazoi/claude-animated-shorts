// O chão de «Nesta cidade, ninguém PISA no CHÃO»: oitenta anos de mato florido. Um objeto por tipo de peça, vento no sombreador, função pura do tempo.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { INK, Seg, TM, toonM } from "../v4/malha";
import { PI, mix, rnd } from "../v4/num";

const vento = { value: 0 };
/** `tinta` = casca escura do contorno; `k` = quanto o vento entorta (m por m de altura ao quadrado) */
const mat = (tinta: boolean, k: number, esp = 0.008, cor = "#ffffff") => {
  const m = tinta ? new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }) : new THREE.MeshToonMaterial({ color: cor, side: THREE.DoubleSide, gradientMap: (toonM("#ffffff", "soft") as THREE.MeshToonMaterial).gradientMap });
  m.onBeforeCompile = (s) => { s.uniforms.vt = vento; s.vertexShader = "uniform float vt;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
  ${tinta ? `transformed += normalize(normal) * ${esp.toFixed(4)} / max(0.2, length(instanceMatrix[0].xyz));` : ""}`).replace("#include <project_vertex>", `
  vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float alt = max(0.0, mvPosition.y - instanceMatrix[3].y + 0.0); float fa = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.4;
  float so = sin(vt * 1.7 + fa) * 0.6 + sin(vt * 2.9 + fa * 2.3) * 0.4; mvPosition.x += so * alt * alt * ${k.toFixed(3)}; mvPosition.z += 0.4 * so * alt * alt * ${k.toFixed(3)};
  mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`); };
  m.customProgramCacheKey = () => `prado-${tinta}-${k}-${esp}`; return m;
};
const pinta = (g: THREE.BufferGeometry, c: string) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
const esf = (s: [number, number, number], p: [number, number, number], r: [number, number, number] = [0, 0, 0], q = 1) => { const g = new THREE.SphereGeometry(0.5, 10 * q, 7 * q); g.scale(...s); g.rotateX(r[0]); g.rotateY(r[1]); g.rotateZ(r[2]); g.translate(...p); return g; };
/** flor em pé na origem, haste de 1 m de altura; a cabeça olha para a câmera e para cima. Pétala branca = pega a cor do pé */
const FLOR = () => { const L: THREE.BufferGeometry[] = [], h = 1, n = 6; const ha = new THREE.CylinderGeometry(0.018, 0.026, h, 5, 5); ha.translate(0, h / 2, 0); L.push(pinta(ha, "#4fb548"));
  for (const [y, a] of [[0.34, 0.6], [0.52, 3.6]] as const) { const f = esf([0.3, 0.035, 0.12], [0.15, 0, 0]); f.rotateZ(0.5); f.rotateY(a); f.translate(0, y, 0); L.push(pinta(f, "#5cc653")); }
  const cab: THREE.BufferGeometry[] = [], cabF: THREE.BufferGeometry[] = []; for (let i = 0; i < n; i++) { const pf = esf([0.2, 0.19, 0.06], [0, 0.135, 0], [0, 0, 0], 3); pf.rotateZ((i / n) * 2 * PI); cabF.push(pf); const p = esf([0.2, 0.19, 0.06], [0, 0.135, 0]); p.rotateZ((i / n) * 2 * PI); cab.push(pinta(p, "#ffffff")); } const c = mergeGeometries(cab)!, solta = mergeGeometries(cabF)!; c.rotateX(-0.62); c.translate(0, h, 0.02); const mi = esf([0.15, 0.15, 0.09], [0, 0, 0.03]), miS = esf([0.15, 0.15, 0.09], [0, 0, 0.03], [0, 0, 0], 3); mi.rotateX(-0.62); mi.translate(0, h, 0.03);
  return { verde: mergeGeometries(L)!, petala: c, miolo: pinta(mi, "#ffffff"), solta, miS }; };
const LAMINA = () => { const L: THREE.BufferGeometry[] = []; for (let b = 0; b < 5; b++) { const g = new THREE.ConeGeometry(0.03, 0.7 + 0.5 * rnd(b * 7), 4, 3); g.scale(1, 1, 0.5); g.translate(0, (0.7 + 0.5 * rnd(b * 7)) / 2, 0); g.rotateZ((rnd(b * 3) - 0.5) * 0.7); g.rotateX((rnd(b * 5) - 0.5) * 0.6); g.translate((rnd(b) - 0.5) * 0.16, 0, (rnd(b * 9) - 0.5) * 0.16); L.push(pinta(g, "#ffffff")); } return mergeGeometries(L)!; };
let P: { f: ReturnType<typeof FLOR>; l: THREE.BufferGeometry } | undefined; const pecas = () => (P ??= { f: FLOR(), l: LAMINA() });
/** uma flor avulsa de perto, com a cabeça virada para `alvo` */
export const FlorSolta: React.FC<{ p: [number, number, number]; pe: [number, number, number]; alvo: [number, number, number]; s: number; c: string; gira?: number }> = ({ p, pe, alvo, s, c, gira = 0 }) => { const f = pecas().f, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(alvo[0] - p[0], alvo[1] - p[1], alvo[2] - p[2]).normalize()); return (<><Seg a={pe} b={p} r={0.018 * s} c="#4fb548" ol={0.8} /><group position={p} quaternion={q}><group rotation={[0, 0, gira]} scale={s}><TM geo={f.solta} c={c} /><TM geo={f.miS} c={c === "#ffd23f" ? "#ff8a2a" : "#ffc42e"} ol={0.7} /></group></group></>); };
export type Canteiro = { x: [number, number]; z: [number, number]; flores: number; capim: number; /** altura da flor (m) */ alt?: [number, number]; cores?: string[]; /** onde NÃO nasce: x, z, raio */ clareira?: [number, number, number][]; seed?: number; /** altura do terreno */ y?: (x: number, z: number) => number; traco?: number };
export const CORES = ["#ff4f7b", "#ffd23f", "#ffffff", "#a56bff", "#ff8a2a", "#ff7fc0", "#5fb8ff"];
export const Prado: React.FC<{ c: Canteiro; t: number }> = ({ c, t }) => { vento.value = t; const G = React.useMemo(() => { const { f, l } = pecas(), g = new THREE.Group(), s = c.seed ?? 1, Y = c.y ?? (() => 0), [a0, a1] = c.alt ?? [0.28, 0.6], cores = c.cores ?? CORES, M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), k = new THREE.Color();
    const poe = (n: number, sem: number, f2: (i: number, x: number, z: number) => void) => { for (let i = 0; i < n; i++) { const x = mix(c.x[0], c.x[1], rnd(i * 3.17 + sem)), z = mix(c.z[0], c.z[1], rnd(i * 5.31 + sem + 7)); f2(i, x, z); } }, livre = (x: number, z: number) => !(c.clareira ?? []).some(([a, b, r]) => Math.hypot(x - a, z - b) < r);
    const mal = (geo: THREE.BufferGeometry, m: THREE.Material, n: number, som = false) => { const I = new THREE.InstancedMesh(geo, m, Math.max(1, n)); I.frustumCulled = false; I.receiveShadow = !som; I.castShadow = som; g.add(I); return I; }, tr = c.traco ?? 0.006;
    const V = mat(false, 0.12), VC = mat(false, 0.12); (V as THREE.MeshToonMaterial).vertexColors = true; void VC;
    const fv = mal(f.verde, V, c.flores), fp = mal(f.petala, mat(false, 0.12), c.flores, true), fm = mal(f.miolo, mat(false, 0.12), c.flores), tp = mal(f.petala, mat(true, 0.12, tr), c.flores), tv = mal(f.verde, mat(true, 0.12, tr * 0.7), c.flores), ca = mal(l, mat(false, 0.3), c.capim);
    poe(c.flores, s, (i, x, z) => { const h = livre(x, z) ? mix(a0, a1, rnd(i * 7 + s)) : 0; e.set(0, (rnd(i * 11 + s) - 0.5) * 1.6, (rnd(i * 13 + s) - 0.5) * 0.25); M4.compose(new THREE.Vector3(x, Y(x, z), z), q.setFromEuler(e), new THREE.Vector3(h, h, h)); for (const I of [fv, fp, fm, tp, tv]) I.setMatrixAt(i, M4); k.set(cores[Math.floor(rnd(i * 17 + s) * cores.length)]); fp.setColorAt(i, k); fm.setColorAt(i, k.set(k.g > 0.6 && k.b < 0.3 ? "#ff8a2a" : "#ffc42e")); fv.setColorAt(i, k.set("#ffffff")); });
    poe(c.capim, s + 50, (i, x, z) => { const h = mix(0.14, 0.34, rnd(i * 7 + s)) * (livre(x, z) ? 1 : 0.32); e.set(0, rnd(i * 11) * 6, 0); M4.compose(new THREE.Vector3(x, Y(x, z), z), q.setFromEuler(e), new THREE.Vector3(h * 1.6, h, h * 1.6)); ca.setMatrixAt(i, M4); ca.setColorAt(i, k.set(["#3f9f42", "#4fb548", "#6fd05e", "#35913c", "#86dc6a"][i % 5])); });
    return g; }, [JSON.stringify({ ...c, y: undefined })]); return <primitive object={G} dispose={null} />; };
