// O que as peças do campo dividem: matéria que aguenta chuva (`molhado` 0..1), muitas iguais paradas (`Fixas`), tábua, cano, braçadeira, tinta de mão.
import React from "react";
import * as THREE from "three";
import type { G } from "../../paint";
import { PI, V3, cl, mix, rnd } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { geo, macio, superficie } from "../formas";
import { Materia, OpM, mat } from "../materia";

export const TAU = 2 * PI, DS = THREE.DoubleSide;
export type Par = [number, number][];
const guardaL = new Map<string, any>();
/** conta uma vez só (listas de lugar, matrizes) */
export const lista = <T,>(k: string, f: () => T): T => { let v = guardaL.get(k); if (v === undefined) guardaL.set(k, (v = f())); return v; };

// ---------------- matéria que molha ----------------
const feitas = new Map<string, THREE.MeshPhysicalMaterial>(), idT = new WeakMap<object, number>(); let nT = 0;
const seco = { porosa: 0.42, lisa: 0.2 };
/** como `mat`, mas com chuva: `mo` escurece, alisa e dá brilho (mais no que olha para cima). `senta` = tinta gasta até o veio, a cada 0,55 m, onde a pessoa senta. `corta` = recorta pelo desenho */
export const matC = (nome: Materia, cor: string, o: OpM = {}, mo = 0, x: { senta?: boolean; corta?: boolean } = {}): THREE.MeshPhysicalMaterial => {
  const q = Math.round(cl(mo) * 16) / 16; let it = 0; if (o.map) { it = idT.get(o.map) ?? 0; if (!it) idT.set(o.map, (it = ++nT)); } const k = `${nome}|${cor}|${JSON.stringify({ ...o, map: it })}|${q}|${!!x.senta}|${!!x.corta}`, ja = feitas.get(k); if (ja) return ja;
  const b = mat(nome, cor, o), m = b.clone() as THREE.MeshPhysicalMaterial, porosa = /madeira|tabua|corda|algodao|papel|toalha|brim|taco|palha|compensado/.test(nome), uMo = { value: q }, uEs = { value: porosa ? seco.porosa : seco.lisa };
  if (x.corta) m.alphaTest = 0.5; if (q > 0) { m.clearcoat = mix(b.clearcoat, porosa ? 0.75 : 1, q); m.clearcoatRoughness = mix(b.clearcoatRoughness, 0.07, q); if (!/algodao|malha|toalha|corda|papel/.test(nome)) m.ior = mix(1.5, 2.3, q); /* a água reflete o céu */ if (b.sheen) m.sheen = b.sheen * (1 - q); }
  m.onBeforeCompile = (s, r) => { b.onBeforeCompile(s, r); s.uniforms.uMo = uMo; s.uniforms.uEs = uEs;
    s.vertexShader = "varying vec3 vLP;\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
      #ifdef USE_INSTANCING
      vLP = (instanceMatrix * vec4(transformed, 1.)).xyz;
      #else
      vLP = transformed;
      #endif`);
    s.fragmentShader = "uniform float uMo, uEs; varying vec3 vLP;\n" + s.fragmentShader;
    if (x.senta) s.fragmentShader = s.fragmentShader.replace("float ri = smoothstep(.45, .8, k.g)", `{ float fi = floor((vLP.y - .35) / .42 + .5), id = floor(vLP.x / .55) + 91. * fi, usa = fract(sin(id * 12.9898) * 43758.5453), d = length(vec2((fract(vLP.x / .55) - .5) * .55 + .1 * (usa - .5), vLP.z + .75 * fi - .03) / vec2(.21, .17)); float ws = smoothstep(.12, .7, 1. - d - .75 * (1. - smoothstep(.15, .85, usa)) + 1.5 * (c.g - .5) + .9 * (k.b - .5)) * smoothstep(.6, .95, nO.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, cS * pow(clamp(c * 2., .02, 3.), vec3(1.7)), .88 * ws); } float ri = smoothstep(.45, .8, k.g)`);
    s.fragmentShader = s.fragmentShader.replace("gNo_ *= 1. - .6 * ls; }", `gNo_ *= 1. - .6 * ls;
      if (uMo > 0.) { float cima = smoothstep(.15, .9, inverseTransformDirection(normalize(vNormal), viewMatrix).y), po = smoothstep(.42, .6, nu + .25 * (k.b - .5)) * cima; float esc = uMo * uEs * (.75 + .5 * nu); diffuseColor.rgb = pow(max(diffuseColor.rgb, vec3(0.)), vec3(1. + .35 * uMo * step(.3, uEs))) * (1. - esc); gR_ = mix(gR_, mix(.34, .05, po), uMo * (.55 + .45 * cima)); gNo_ *= 1. - uMo * mix(.35, .92, po); } }`); };
  m.customProgramCacheKey = () => `${b.customProgramCacheKey()}|campo${x.senta ? "s" : ""}`; feitas.set(k, m); return m; };

// ---------------- muitas iguais, paradas ----------------
export type Fx = { m: THREE.Matrix4; c?: string }[];
/** cópias que não se mexem: a conta é feita uma vez */
export const Fixas: React.FC<{ geo: THREE.BufferGeometry; l: Fx; m: THREE.Material; sh?: boolean; rs?: boolean }> = ({ geo: g, l, m, sh = true, rs = true }) => { const I = React.useMemo(() => { const i = new THREE.InstancedMesh(g, m, Math.max(1, l.length)), cor = l.some((x) => x.c), K = new THREE.Color(); l.forEach((x, j) => { i.setMatrixAt(j, x.m); if (cor) i.setColorAt(j, K.set(x.c ?? "#ffffff")); }); i.computeBoundingSphere(); return i; }, [g, l, m]); I.castShadow = sh; I.receiveShadow = rs; return l.length ? <primitive object={I} /> : null; };
const E = new THREE.Euler(), Q = new THREE.Quaternion();
export const em = (p: V3, r: V3 = [0, 0, 0], s: V3 | number = 1) => new THREE.Matrix4().compose(new THREE.Vector3(...p), Q.setFromEuler(E.set(...r)).clone(), typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s));
/** matriz de uma peça de altura 1 (eixo y) esticada de `a` a `b`, com largura `d` */
export const entre = (a: V3, b: V3, d: number, d2 = d) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(); return new THREE.Matrix4().compose(A.addScaledVector(D, 0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()), new THREE.Vector3(d, L, d2)); };

/** tábua: comprimento x, espessura y, largura z, toda quina quebrada (44 triângulos) */
export const tabuaG = (L: number, H: number, F: number, ch = 0.006) => geo(`cp-tabua${L}|${H}|${F}|${ch}`, () => { const h = [L / 2, H / 2, F / 2], pos: number[] = [], nor: number[] = [], ix: number[] = [], S = (c: number) => [c & 1 ? 1 : -1, c & 2 ? 1 : -1, c & 4 ? 1 : -1], v = (c: number, a: number) => c * 3 + a;
  for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) { const s = S(c); for (let e = 0; e < 3; e++) { pos.push(s[e] * (h[e] - (e === a ? 0 : ch))); nor.push(e === a ? s[e] : 0); } }
  const P3 = (i: number) => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]), tri = (a: number, b: number, c: number) => { const A = P3(a), n = P3(b).sub(A).cross(P3(c).sub(A)); n.dot(A.add(P3(b)).add(P3(c))) > 0 ? ix.push(a, b, c) : ix.push(a, c, b); }, quad = (a: number, b: number, c: number, d: number) => { tri(a, b, c); tri(a, c, d); };
  for (let a = 0; a < 3; a++) { const b = 1 << ((a + 1) % 3), c = 1 << ((a + 2) % 3), A = 1 << a; for (const s of [0, A]) quad(v(s, a), v(s | b, a), v(s | b | c, a), v(s | c, a)); const ab = (a + 1) % 3, ac = (a + 2) % 3; for (const s of [0, b, c, b | c]) quad(v(s, ab), v(s | A, ab), v(s | A, ac), v(s, ac)); }
  for (let c = 0; c < 8; c++) tri(v(c, 0), v(c, 1), v(c, 2)); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(ix); return g; });
/** cano de altura 1 e largura 1; `aberto` = sem a ponta de baixo (o que está enterrado) */
export const canoG = (aberto = false, lados = 8) => geo(`cp-cano${aberto}|${lados}`, () => aberto ? juntaS([[new THREE.CylinderGeometry(0.5, 0.5, 1, lados, 1, true), 0, 0, 0], [new THREE.CircleGeometry(0.5, lados).rotateX(-PI / 2).rotateY(PI / 2), 0, 0.5, 0]]) : new THREE.CylinderGeometry(0.5, 0.5, 1, lados, 1));
/** braçadeira de andaime: a luva no cano em pé, a aba e o parafuso com porca. Centro no cano; a aba sai para −x */
export const bracadeiraG = () => geo("cp-bracadeira", () => juntaS([[new THREE.CylinderGeometry(0.041, 0.041, 0.062, 8, 1, true), 0, 0, 0], [new THREE.BoxGeometry(0.075, 0.05, 0.082), -0.05, 0, 0], [new THREE.CylinderGeometry(0.0085, 0.0085, 0.13, 4, 1, true).rotateX(PI / 2), -0.036, 0.0, 0.01], [new THREE.CylinderGeometry(0.0, 0.019, 0.026, 6, 1, true).rotateX(PI / 2), -0.036, 0, 0.056]]));
/** sapata: chapa e o pescoço do cano */
export const sapataG = () => geo("cp-sapata", () => juntaS([[new THREE.BoxGeometry(0.17, 0.012, 0.17), 0, 0.006, 0], [new THREE.CylinderGeometry(0.037, 0.045, 0.07, 8, 1, true), 0, 0.045, 0]]));
const juntaS = (L: [THREE.BufferGeometry, number, number, number][]) => { const pos: number[] = [], nor: number[] = [], ix: number[] = []; for (const [g, x, y, z] of L) { const o = pos.length / 3, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); nor.push(n.getX(i), n.getY(i), n.getZ(i)); } const I = g.index!; for (let i = 0; i < I.count; i++) ix.push(I.getX(i) + o); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(ix); return g; };
export { juntaS };
/** torneada leve */
export const lat = (k: string, pts: Par, rd = 0.003, seg = 20, nq = 1) => geo(`cp-lat-${k}`, () => new THREE.LatheGeometry(macio(pts, rd, nq).map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-5), b)), seg));
/** fio, corda, arame */
export const fio = (k: string, pts: V3[], d: number, seg: number, lados = 5, fecha = false) => geo(`cp-fio-${k}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), fecha, "centripetal"), seg, d / 2, lados, fecha));
/** plano em pé `w` × `h`, desenho de frente para +z, com curva opcional */
export const folhaG = (k: string, w: number, h: number, z: (x: number, y: number) => number = () => 0, nx = 1, ny = 1) => geo(`cp-folha-${k}`, () => { const g = new THREE.PlaneGeometry(w, h, nx, ny), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) p.setZ(i, z(u.getX(i), 1 - u.getY(i))); g.computeVertexNormals(); return g; });
export const pano = (k: string, f: (u: number, v: number) => V3, nu: number, nv: number, uv?: (u: number, v: number) => [number, number]) => geo(`cp-pano-${k}`, () => { const g = superficie(`cp0-${k}`, f, nu, nv).clone(), a = g.attributes.uv; if (uv) for (let i = 0; i < a.count; i++) { const [x, y] = uv(a.getX(i), a.getY(i)); a.setXY(i, x, y); } return g; });
export const rep = (t: THREE.Texture) => { if (t.wrapS !== THREE.RepeatWrapping) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; } return t; };

// ---------------- tinta de mão ----------------
export type X2 = CanvasRenderingContext2D;
export const tela = (k: string, w: number, h: number, ppu: number, f: (x: X2) => void) => desenho(`cp-${k}`, w, h, ppu, (g: G) => f(g as unknown as X2));
export const giz = (x: X2, pts: Par, c: string, w: number, sem: number, a = 0.6) => { x.strokeStyle = c; x.lineWidth = w; x.globalAlpha = a; for (let k = 0; k < 3; k++) { x.beginPath(); pts.forEach(([p, b], i) => { const j = (q: number) => (rnd(sem * 13 + i * 3.3 + k * 17 + q) - 0.5) * w * 1.1; i ? x.lineTo(p + j(0), b + j(5)) : x.moveTo(p + j(0), b + j(5)); }); x.stroke(); } x.globalAlpha = 1; };
export const roda = (cx: number, cy: number, rx: number, ry: number, n = 24, a0 = 0, a1 = 6.7): Par => Array.from({ length: n + 1 }, (_, i) => { const a = mix(a0, a1, i / n); return [cx + rx * Math.sin(a), cy - ry * Math.cos(a)]; });
export const pinta = (x: X2, cx: number, cy: number, rx: number, ry: number, c: string, w: number, sem: number, passo = 0.7) => { const L: Par = []; for (let y = -ry * 0.92, i = 0; y < ry * 0.92; y += w * passo, i++) { const m = rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)) * (0.93 + 0.14 * rnd(sem + i)); L.push([cx + (i % 2 ? m : -m) + y * 0.12, cy + y]); } giz(x, L, c, w, sem); };
/** mão de criança carimbada com tinta: branca, para tingir por cópia */
export const maoT = () => tela("mao", 1, 1, 256, (x) => { x.fillStyle = "#fff"; x.strokeStyle = "#fff"; x.lineCap = "round"; x.beginPath(); x.ellipse(0, 0.16, 0.2, 0.22, 0, 0, 7); x.fill(); for (const [a, l, w] of [[-0.42, 0.3, 0.095], [-0.13, 0.38, 0.1], [0.13, 0.36, 0.1], [0.4, 0.27, 0.085], [1.25, 0.24, 0.1]] as V3[]) { const s = Math.sin(a), c = Math.cos(a), r0 = a > 1 ? 0.12 : 0.2; x.lineWidth = w; x.beginPath(); x.moveTo(s * r0, 0.16 - c * r0); x.lineTo(s * (r0 + l), 0.16 - c * (r0 + l)); x.stroke(); }
  x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 26; i++) { x.beginPath(); x.ellipse(rnd(i) - 0.5, rnd(i + 40) - 0.4, 0.012 + 0.022 * rnd(i + 9), 0.01 + 0.016 * rnd(i + 3), i, 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; });
export const listraT = (k: string, cores: string[]) => rep(tela(`listra-${k}`, cores.length, 1, 64, (x) => cores.forEach((c, i) => { x.fillStyle = c; x.fillRect(-cores.length / 2 + i - 0.01, -0.5, 1.02, 1); })));
export const CORES = [["#ee4236", "#f4573f", "#dc3631"], ["#ffc42a", "#ffcf4d", "#f6b31a"], ["#2f7be0", "#4a90ea", "#2668cc"]];
export const FESTA = ["#ee4236", "#ffc42a", "#2f7be0", "#ffffff", "#43b05c", "#ff8fb8"];
