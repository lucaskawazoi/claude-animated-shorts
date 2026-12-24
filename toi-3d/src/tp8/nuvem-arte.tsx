// A NUVEM DE PERTO (arte 2): base chata, topo em gomos, algodão que desfia na borda e sombra lilás entre um gomo e outro. Uma malha só por nuvem; mesmo lugar e tamanho de `NuvemFofa`.
import React from "react";
import * as THREE from "three";
import { V3, rnd, sm } from "../v4/num";
import { NuvemFofa } from "../v4/mundo";
import { arte2 } from "../pecas/arte";
import { geo } from "../pecas/formas";

/** gomos da nuvem `n`: [x, y, z, raio] em unidades da nuvem (≈ 5 de largura) */
const gomosDe = (n: number): [number, number, number, number][] => { const o: [number, number, number, number][] = [[0, 0.05, 0, 0.92], [1.15, -0.06, 0.1, 0.7], [-1.2, -0.04, -0.1, 0.74], [2.0, -0.18, -0.05, 0.46], [-2.05, -0.17, 0.1, 0.45], [0.5, 0.42, -0.35, 0.68], [-0.55, 0.36, 0.3, 0.64], [0.35, -0.08, 0.68, 0.52], [-0.4, -0.12, -0.7, 0.5]]; for (let i = 0; i < 9; i++) { const a = i * 2.399 + n, r = 0.5 + 1.25 * rnd(n * 13 + i * 3), x = r * Math.cos(a) * 1.15; o.push([x, 0.3 + 0.55 * rnd(n * 7 + i * 5) - 0.24 * Math.abs(x), 0.55 * r * Math.sin(a), 0.24 + 0.26 * rnd(n * 5 + i * 11)]); } return o; };
const nuvemG = (n: number, fino: boolean) => geo(`tp8-nuvem${n}${fino}`, () => { const B = gomosDe(n), P: number[] = [], N: number[] = [], A: number[] = [], I: number[] = [], [W, H] = fino ? [36, 26] : [14, 10]; for (const [k, [bx, by, bz, R]] of B.entries()) { const s = new THREE.SphereGeometry(1, W, H), a = s.attributes.position, base = P.length / 3, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const f = 1 + 0.075 * Math.sin(v.x * 5 + k * 2) * Math.sin(v.y * 6 + n) + 0.05 * Math.sin(v.z * 9 + k) * Math.sin(v.x * 8 - n); let y = by + v.y * R * f * 0.92; const x = bx + v.x * R * f, z = bz + v.z * R * f; if (y < -0.42) y = -0.42 + 0.22 * (y + 0.42); let o = 1; for (const [m, [cx, cy, cz, r]] of B.entries()) if (m !== k) o = Math.min(o, sm(-0.12, 0.42, Math.hypot(x - cx, y - cy, z - cz) - r)); P.push(x, y, z); N.push(v.x, v.y, v.z); A.push(o); } for (const i of Array.from(s.index!.array)) I.push(base + i); s.dispose(); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("ao", new THREE.Float32BufferAttribute(A, 1)); g.setIndex(I); return g; });

const VERT = /* glsl */ `attribute float ao; varying vec3 vP, vN, vW; varying float vA; void main() { vP = position; vA = ao; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = /* glsl */ `varying vec3 vP, vN, vW; varying float vA; uniform vec3 uSol, uLuz, uSom, uBase, uHaze; uniform vec2 uLonge; uniform float uSem;
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fb(vec3 p) { return .54 * vn3(p) + .28 * vn3(p * 2.13 + 3.7) + .18 * vn3(p * 4.4 + 9.1); }
void main() { vec3 V = normalize(cameraPosition - vW), N = normalize(vN), q = vP * 2.7 + uSem; float f = dot(N, V), e = fb(vP * 5.2 + uSem); if (f < .02 + .36 * e) discard;
  float d = fb(q); vec3 g = vec3(fb(q + vec3(.12, 0, 0)), fb(q + vec3(0, .12, 0)), fb(q + vec3(0, 0, .12))) - d; vec3 n = normalize(N - 3.4 * g);
  float l = smoothstep(.08, .92, dot(n, uSol) * .5 + .5); l *= mix(.42, 1., vA) * mix(.72, 1.06, d + .35 * e); vec3 c = mix(uSom, uLuz, clamp(l, 0., 1.)); c = mix(uBase, c, smoothstep(-.52, .18, vP.y + .18 * (d - .5)));
  c += uLuz * .32 * pow(1. - clamp(f, 0., 1.), 2.4) * smoothstep(-.2, .8, dot(N, uSol)) * vA; float z = distance(cameraPosition, vW); c = mix(c, uHaze, .86 * smoothstep(uLonge.x, uLonge.y, z)); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;
export type TomNuvem = { luz?: string; som?: string; base?: string; haze?: string; longe?: [number, number]; sol?: V3 };
const DIA: Required<TomNuvem> = { luz: "#ffffff", som: "#a9bdf0", base: "#c3d3f7", haze: "#c9ebff", longe: [40, 260], sol: [0.9, 0.75, 0.35] };
const guarda = new Map<string, THREE.ShaderMaterial>();
const nuvemM = (n: number, o: TomNuvem) => { const T = { ...DIA, ...o }, k = `${n}|${JSON.stringify(T)}`; let m = guarda.get(k); if (!m) { const c = (h: string) => ({ value: new THREE.Color(h) }); m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, fog: false, uniforms: { uSol: { value: new THREE.Vector3(...T.sol).normalize() }, uLuz: c(T.luz), uSom: c(T.som), uBase: c(T.base), uHaze: c(T.haze), uLonge: { value: new THREE.Vector2(...T.longe) }, uSem: { value: n * 7.3 } } }); guarda.set(k, m); } return m; };
/** `longe` = usa a malha leve */
export const Nuvem8: React.FC<{ p: V3; s: number; n?: number; longe?: boolean; tom?: TomNuvem }> = ({ p, s, n = 0, longe, tom = {} }) => (arte2() ? <mesh position={p} scale={s} rotation={[0, n * 1.9, 0]} geometry={nuvemG(n, !longe)} material={nuvemM(n, tom)} /> : <NuvemFofa p={p} s={s} n={n} />);
