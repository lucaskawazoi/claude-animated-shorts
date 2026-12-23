// BOLHA: como se vê o que você não entende. Cada «blá» é uma bolha de sabão com um redemoinho nas duas cores de quem fala.
// Uma malha só para todas (`Bolhas`), desenhada no sombreador: sempre de frente para a câmera, com contorno de tinta. `falaBolhas` monta a lista a partir dos instantes da voz.
import React from "react";
import * as THREE from "three";
import { V3, cl, ease, mix, rnd, sm } from "../v4/num";

export type UmaBolha = { p: V3; r: number; c1: string; c2: string; /** 0 inteira .. 1 estourada */ pop?: number; seed?: number; /** achata e estica (nasce comprida) */ sx?: number; sy?: number; /** 0..1 apaga a transparência: bolha «cheia» (a do Gil) */ cheia?: number };
const N = 900, VS = /* glsl */ `
attribute vec3 c1, c2; attribute vec4 aD; attribute vec3 aP; varying vec2 vU; varying vec3 vA, vB; varying vec4 vD; uniform float t;
void main() { vU = position.xy * 2.; vA = c1; vB = c2; vD = aD; vec4 mv = modelViewMatrix * vec4(aP, 1.); mv.xy += position.xy * 2.5 * aD.x * vec2(aD.w, 2. - aD.w); gl_Position = projectionMatrix * mv; }`, FS = /* glsl */ `
varying vec2 vU; varying vec3 vA, vB; varying vec4 vD; uniform float t, luz;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() { vec2 u = vU * 1.25; float R = length(u), pop = vD.y, s = vD.z, cheia = floor(vD.w * 0.) ; float a = atan(u.y, u.x);
  if (pop > .001) { float n = 11. + floor(h(vec2(s, 1.)) * 5.), k = fract(a / 6.2832 * n + h(vec2(s, 2.))), i = floor(a / 6.2832 * n + h(vec2(s, 2.))), rr = .86 + pop * (.28 + .22 * h(vec2(i, s))); vec2 q = vec2((k - .5) * 6.2832 / n * rr, R - rr); float g = .075 * (1. - pop) * (.6 + .8 * h(vec2(i, s + 3.))); float d = length(q) - g; if (d > .022) discard; vec3 c = d > -.012 ? vec3(.10, .08, .19) : mix(vA, vec3(1.), .45); gl_FragColor = vec4(c, 1.); return; }
  if (R > 1.) discard; float z = sqrt(1. - R * R), f = pow(1. - z, 1.7);
  vec2 w = u * (1. - .35 * z); float g = a + 2.6 * R + t * .9 + s; float re = sin(g * 2. + 2.2 * sin(R * 5. - t * 1.3 + s)); re = smoothstep(-.15, .15, re) ; float corpo = smoothstep(.98, .25, R) * smoothstep(.02, .3, R);
  vec3 sab = .5 + .5 * cos(6.2832 * (vec3(0., .33, .67) + f * 1.3 + .12 * a + s * .1 + t * .07)); vec3 c = mix(vA, vB, re); float al = mix(.26, .86, corpo * (.45 + .55 * re)); c = mix(c, c * c * 1.15, .35 * corpo); c = mix(c, sab, .5 * f + .05); al = max(al, f * .85);
  float br = smoothstep(.2, .16, length((u - vec2(-.42, .46)) * mat2(.8, -.6, .6, .8) * vec2(1., 1.7))) + .8 * smoothstep(.09, .065, length(u - vec2(-.16, .66))) + .55 * smoothstep(.1, .06, abs(R - .8)) * smoothstep(.75, .95, cos(a + .75)); c = mix(c, vec3(1.), min(br, 1.)); al = max(al, min(br, 1.) * .95); c *= luz;
  float tin = smoothstep(.895, .93, R); c = mix(c, vec3(.10, .08, .19), tin); al = max(al, tin); al *= smoothstep(1., .985, R); gl_FragColor = vec4(c, al);
  #include <colorspace_fragment>
}`;
const cor = new Map<string, THREE.Color>(), C = (c: string) => { let q = cor.get(c); if (!q) cor.set(c, (q = new THREE.Color(c))); return q; };
/** todas as bolhas do quadro. `luz` < 1 à noite */
export const Bolhas: React.FC<{ lista: UmaBolha[]; t: number; luz?: number }> = ({ lista, t, luz = 1 }) => {
  const m = React.useMemo(() => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, n] of [["c1", 3], ["c2", 3], ["aD", 4], ["aP", 3]] as [string, number][]) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(N * n), n).setUsage(THREE.DynamicDrawUsage)); const q = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { t: { value: 0 }, luz: { value: 1 } }, transparent: true, depthWrite: false })); q.frustumCulled = false; q.renderOrder = 30; return q; }, []);
  const g = m.geometry as THREE.InstancedBufferGeometry, L = lista.filter((b) => b.r > 0.0005 && (b.pop ?? 0) < 1).slice(0, N), A = (k: string) => g.attributes[k] as THREE.InstancedBufferAttribute;
  L.forEach((b, i) => { const a = C(b.c1), c = C(b.c2); A("c1").setXYZ(i, a.r, a.g, a.b); A("c2").setXYZ(i, c.r, c.g, c.b); A("aD").setXYZW(i, b.r, b.pop ?? 0, b.seed ?? i * 1.7, b.sx ?? 1); A("aP").setXYZ(i, ...b.p); }); for (const k of ["c1", "c2", "aD", "aP"]) A(k).needsUpdate = true; g.instanceCount = L.length;
  const u = (m.material as THREE.ShaderMaterial).uniforms; u.t.value = t; u.luz.value = luz; return <primitive object={m} dispose={null} />;
};
export type Jeito = { /** raio final */ r?: number; /** m/s para cima */ sobe?: number; /** quanto vive, em segundos; 99 = não estoura */ vive?: number; /** para que lado o sopro leva, em m */ vai?: V3; /** a cada bolha, quanto varia o tamanho */ varia?: number; seed?: number };
/** a bolha que nasceu em `t0` na boca `b`, no instante `t` (null antes de nascer) */
export const nasce = (t: number, t0: number, b: V3, [c1, c2]: [string, string], i: number, j: Jeito = {}): UmaBolha | null => { const u = t - t0; if (u < 0) return null; const { r = 0.1, sobe = 0.22, vive = 1.6, vai = [0, 0, 0.35], varia = 0.35, seed = 0 } = j, s = seed + i * 3.7, R = r * (1 - varia + 2 * varia * rnd(s)), n = cl(u / 0.2), k = 1 - Math.exp(-u * 3.2), V = vive * (0.8 + 0.5 * rnd(s + 1));
  const lado = (rnd(s + 2) - 0.5) * 0.8, w = 0.035 * Math.sin(u * 3.1 + s) * sm(0, 0.6, u); const p: V3 = [b[0] + vai[0] * k + lado * r * 2.2 * k + w, b[1] + vai[1] * k + sobe * u * sm(0, 0.8, u) + 0.02 * Math.sin(u * 4.3 + s), b[2] + vai[2] * k + (rnd(s + 4) - 0.5) * r * 1.2 * k];
  return { p, r: R * ease("back", n) , c1, c2, seed: s, sx: 1 + 0.32 * Math.exp(-u * 9) * Math.cos(u * 26) + 0.04 * Math.sin(u * 7 + s), pop: u > V ? cl((u - V) / 0.16) : 0 }; };
/** as bolhas de uma fala: `quando` = instantes dos «blá» (`blas("4.5")`), `boca(t)` = onde está a boca naquele instante */
export const falaBolhas = (t: number, quando: number[], boca: (t: number) => V3, cores: [string, string], j: Jeito = {}): UmaBolha[] => quando.flatMap((q, i) => { const b = t >= q ? nasce(t, q, boca(q), cores, i, j) : null; return b ? [b] : []; });
/** enxame parado no ar (a casa cheia, a rua cheia): `n` bolhas dentro da caixa, cada uma com a sua cor; `estoura` = instante em que todas somem, em onda */
export const enxame = (t: number, n: number, [a, b]: [V3, V3], pares: [string, string][], o: { r?: [number, number]; seed?: number; sobe?: number; estoura?: number; onda?: number } = {}): UmaBolha[] => Array.from({ length: n }, (_, i) => { const s = (o.seed ?? 0) + i * 5.13, h = b[1] - a[1], sb = (o.sobe ?? 0.1) * (0.6 + 0.8 * rnd(s + 3)), y = (rnd(s + 1) * h + sb * t) % h, x = mix(a[0], b[0], rnd(s)), z = mix(a[2], b[2], rnd(s + 2)), c = pares[Math.floor(rnd(s + 5) * pares.length)], r = mix(...(o.r ?? [0.05, 0.13]), rnd(s + 6)) * sm(0, 0.12, y / h) , u = o.estoura === undefined ? -1 : t - o.estoura - (o.onda ?? 0.5) * rnd(s + 7); return { p: [x + 0.08 * Math.sin(t * 0.9 + s), a[1] + y, z + 0.06 * Math.cos(t * 0.7 + s)] as V3, r, c1: c[0], c2: c[1], seed: s, sx: 1 + 0.05 * Math.sin(t * 5 + s), pop: u > 0 ? cl(u / 0.16) : y / h > 0.985 ? cl((y / h - 0.985) / 0.015) : 0 }; });
/** as duas cores de cada um (as mesmas da ficha) */
export const COR: Record<string, [string, string]> = { gil: ["#2fae6a", "#ff9a3d"], teoA: ["#ffc42e", "#ffe88a"], teoV: ["#e63b2e", "#ff9a7a"], teo: ["#ffc42e", "#e63b2e"], lia: ["#ff7fae", "#ffd23f"], avo: ["#8a6fe0", "#ffd6e8"], mae: ["#2f7fd6", "#ffb347"], nora: ["#8a55dd", "#5fd0b0"], duda: ["#e63b2e", "#ffc42e"], dona: ["#ff8fc0", "#c79aff"], motorista: ["#3d7be0", "#dfe8ff"], rua: ["#5fd0b0", "#ffb52e"], tio: ["#ff7a4d", "#ffe08a"] };
export const TODAS = Object.values(COR);
