// TP8 · a água que se mexe, na ARTE 2: a onda da cena 8 (com o que ela arrancou da piscina), respingo, gota, e o cano de cobre do primeiro voo por dentro.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G } from "../paint";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, TM, desenho } from "../v4/malha";
import { arte2 } from "../pecas/arte";
import { Cano, Copias, P, geo, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { PatoBanho } from "../pecas/casa/banheiro";
import { Boia } from "./clube-arte";

const gotaM = () => mat("vidro", "#a9ecff", { op: 0.72, r: [0.02, 0.07], mancha: 0, nf: 0, em: "#3fb6dc", ei: 0.22 });
/** gota solta. `v` = para onde corre (estica nesse sentido) */
export const GotaArte: React.FC<{ p: V3; s: number; v?: V3 }> = ({ p, s, v }) => { const q = new THREE.Quaternion(); let e = 1; if (v) { const d = new THREE.Vector3(...v), L = d.length(); if (L > 1e-3) { q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(L)); e = 1 + Math.min(0.9, L * 0.35); } } return s < 0.003 ? null : <mesh geometry={GEO.sphL} material={gotaM()} position={p} quaternion={q} scale={[s / Math.sqrt(e), s * e, s / Math.sqrt(e)]} />; };

/** respingo em coroa: `t` = segundos desde a batida; `s` = metros. Lâmina que sobe, dedos que soltam gota, anel de espuma */
export const CoroaArte: React.FC<{ p: V3; t: number; s?: number; n?: number }> = ({ p, t, s = 0.6, n = 16 }) => { if (t <= 0 || t > 0.95) return null; const u = t / 0.6, h = Math.max(0, 3.4 * (u - u * u)), R = 0.3 + 0.75 * Math.min(1.3, u);
  return <group position={p}>{h > 0.04 ? <mesh material={laminaM()} scale={[s * R, s * h * 0.8, s * R]} geometry={superficie("tp8-coroa", (a, v) => { const b = a * 2 * PI, d = 0.5 + 0.5 * Math.abs(Math.sin(b * 5.5 + 0.6)), y = v * (0.55 + 0.45 * d + 0.1 * Math.sin(b * 3)), r = 1 + 0.34 * v * v; return [r * Math.cos(b), y, r * Math.sin(b)]; }, 88, 8)} /> : null}
    {Array.from({ length: 2 * n }, (_, i) => { const a = (i / n) * PI + 0.7 * rnd(i), v = 0.75 + 0.75 * rnd(i * 3), d = 0.62 + 0.3 * rnd(i * 5), q = t / d; return q >= 1 ? null : <GotaArte key={i} p={[s * v * q * Math.cos(a) * 1.1, s * v * 3.8 * (q - q * q), s * v * q * Math.sin(a) * 1.1]} s={(i % 4 ? 0.075 : 0.13) * s * (1 - 0.55 * q)} v={[1.2 * Math.cos(a), 3.8 * (1 - 2 * q), 1.2 * Math.sin(a)]} />; })}
    <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={s * (0.5 + 1.5 * u)}><ringGeometry args={[0.8, 1, 48]} /><meshBasicMaterial color="#f4ffff" transparent opacity={0.6 * Math.max(0, 1 - u * 0.65)} depthWrite={false} /></mesh></group>; };
let LM: THREE.MeshBasicMaterial | null = null; const laminaM = () => (LM ??= new THREE.MeshBasicMaterial({ color: "#c4f3ff", transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));

// ---------------- a onda
/** a espuma em malha é a mesma rede da água da piscina (`clube-arte`), esticada no sentido em que a onda sobe */
const ONDA_V = /* glsl */ `varying vec2 vU; varying vec3 vP, vN; void main() { vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const ONDA_F = /* glsl */ `varying vec2 vU; varying vec3 vP, vN; uniform float t; uniform vec3 fundo, meio, raso, ceu, alto;
vec2 h2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float rede(vec2 x, float s) { vec2 n = floor(x), f = fract(x); float a = 8., b = 8.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)), o = .5 + .36 * sin(s + 6.2831853 * h2(n + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; }
void main() { float v = 1. - vU.y, x = vU.x * 5.; vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vP); if (dot(N, V) < 0.) N = -N;
  // fios de água puxados do chão até a crista
  float w = x + .16 * sin(v * 9. + x * 2.1) + .05 * sin(v * 23. - t * 2.), f1 = sin(w * 13. + 2.2 * sin(w * 3.1)), f2 = sin(w * 31. + 3. * sin(w * 7.7 + v * 3.)); N = normalize(N + .16 * vec3(f1 * .7 + f2 * .3, 0., f2 * .25));
  float luz = exp(-pow((v - .5) / .13, 2.)), dentro = smoothstep(.6, .78, v) * (1. - smoothstep(.93, 1., v)), pe = smoothstep(.86, 1., v) + smoothstep(.16, .0, v);
  vec3 c = mix(meio, raso, luz * .85 + .1 * f1); c = mix(c, fundo, dentro * .62 + .1 * f2 * dentro); c += luz * vec3(.05, .16, .12);
  float fr = .03 + .5 * pow(1. - clamp(dot(N, V), 0., 1.), 3.5); vec3 R = reflect(-V, N); c = mix(c, mix(ceu, alto, clamp(R.y * 1.2, 0., 1.)), fr);
  float br = pow(max(dot(N, normalize(V + normalize(vec3(.5, .9, .5)))), 0.), 90.) * .7;
  // riscos claros e escuros do fio
  float px = fwidth(w), r1 = 1. - smoothstep(.05, .12 + px * 6., abs(f1 - .82)), r2 = 1. - smoothstep(.04, .14 + px * 12., abs(f2 - .9)); c = mix(c, vec3(.86, 1., 1.), r1 * .4 * (.4 + .6 * luz + .3 * dentro)); c = mix(c, fundo * .8, r2 * .28 * (1. - luz));
  // renda de espuma: larga na crista e no pé, some no meio
  vec2 q = vec2(w * 2.3, v * 11. - t * 1.7); float g = max(smoothstep(.2, .0, abs(v - .565)), smoothstep(.88, 1., v)); g = max(g, .55 * smoothstep(.5, .1, v)); float ds = rede(q, t * 1.4), dz = rede(q * 2.3 + 4., t * 2.), pq = fwidth(q.x) + fwidth(q.y);
  float esp = (1. - smoothstep(.03 + .26 * g, .09 + .32 * g + pq, ds)) * smoothstep(.02, .3, g) + (1. - smoothstep(.02, .1 + pq * 2., dz)) * .4 * g; esp = max(esp, smoothstep(.8, 1.02, g + .3 * f2 * .3)); c = mix(c, vec3(.95, 1., 1.), clamp(esp, 0., 1.) * .93);
  c = mix(c, c * .72, .5 * dentro * (1. - esp)); c += br * (1. - esp);
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`;
/** torrão de espuma: bolha grande com bolhinha em volta, de tamanhos bem diferentes */
export const espumaG = (k: number) => geo(`tp8-espuma${k}`, () => mergeGeometries(Array.from({ length: 17 }, (_, i) => { const r = i < 2 ? 0.36 : 0.13 + 0.14 * rnd(i * 7 + k) ** 1.6, g = new THREE.IcosahedronGeometry(r, i < 2 ? 4 : 3), a = i * 2.4 + k, y = 1 - (2 * (i + 0.5)) / 17, q = Math.sqrt(1 - y * y), R = i < 2 ? 0.16 : 0.4; g.translate(R * q * Math.cos(a), R * y * 0.8, R * q * Math.sin(a)); return g; })));
/** a matéria da espuma: a borda desfia, o relevo é um só (corre por cima das bolas e apaga a emenda entre elas) e a bolha miúda aparece de perto */
const ESPUMA_V = /* glsl */ `varying vec3 vP, vN, vW; void main() { vec4 q = vec4(position, 1.); vec3 n = normal;
#ifdef USE_INSTANCING
  q = instanceMatrix * q; n = mat3(instanceMatrix) * n;
#endif
  vP = q.xyz; vec4 w = modelMatrix * q; vW = w.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`;
const ESPUMA_F = /* glsl */ `varying vec3 vP, vN, vW; uniform float t, e;
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
vec3 h33(vec3 p) { return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
float vn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fb(vec3 p) { return .5 * vn3(p) + .3 * vn3(p * 2.17 + 3.7) + .2 * vn3(p * 4.6 + 9.1); }
float bolha(vec3 x) { vec3 n = floor(x), f = fract(x); float a = 8.; for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec3 g = vec3(float(i), float(j), float(k)); a = min(a, length(g + h33(n + g) - f) / (.45 + .5 * h3(n + g + 7.))); } return a; }
void main() { vec3 V = normalize(cameraPosition - vW), N = normalize(vN), q = vP * 5.4 / e + vec3(0., -t * .9, t * .5); float f = dot(N, V), d = fb(q); if (f < .03 + .5 * smoothstep(.3, .75, d)) discard;
  vec3 g = vec3(fb(q + vec3(.14, 0, 0)), fb(q + vec3(0, .14, 0)), fb(q + vec3(0, 0, .14))) - d; float b = bolha(vP * 26. / e + vec3(0., -t * 2., 0.)), w = fwidth(vP.x) + fwidth(vP.y); float perto = 1. - smoothstep(.2, .7, w * 26. / e);
  vec3 n = normalize(N * .62 - 3.6 * g); float l = smoothstep(-.35, .8, dot(n, normalize(vec3(.45, .9, .6)))); l *= mix(.7, 1.08, d + .2); l = mix(l, l * mix(1.06, .72, smoothstep(.55, 1., b)), perto);
  vec3 c = mix(vec3(.30, .66, .82), vec3(.80, .95, .99), smoothstep(.0, .5, l)); c = mix(c, vec3(1.), smoothstep(.38, .8, l)); c += .12 * perto * smoothstep(.24, .1, b); c = mix(c, vec3(.62, .90, .97), .35 * pow(1. - clamp(f, 0., 1.), 2.));
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`;
const EM = new Map<number, THREE.ShaderMaterial>(); export const espumaM = (t: number, h: number) => { const k = Math.max(0.2, Math.round(h * 4) / 4); let m = EM.get(k); if (!m) EM.set(k, (m = new THREE.ShaderMaterial({ vertexShader: ESPUMA_V, fragmentShader: ESPUMA_F, uniforms: { t: { value: 0 }, e: { value: k } } }))); m.uniforms.t.value = t; return m; };
const perfil = (c: number, n: number) => new THREE.CatmullRomCurve3([[-1.7, 0], [-1.05, 0.2], [-0.55, 0.66], [-0.1, 0.98], [0.1 + 0.28 * c, 1.04 - 0.03 * c], [0.12 + 0.62 * c, 0.9 - 0.12 * c], [0.13 + 0.56 * c, 0.78 - 0.16 * c], [0.12 + 0.1 * c, 0.6], [0.06, 0.34], [0.2, 0.1], [0.6, 0]].map(([z, y]) => new THREE.Vector3(0, y, z))).getPoints(n);
const N1 = 96, M1 = 60;
/** mesmas propriedades e mesma forma da `Onda8` velha. `carona` = a boia e os patinhos que ela arrancou */
export const OndaArte: React.FC<{ p: V3; ry?: number; w?: number; h: number; curl?: number; t: number; espuma?: number; corta?: boolean; carona?: boolean }> = ({ p, ry = 0, w = 9, h, curl = 1, t, espuma = 1, corta, carona = true }) => {
  const m = React.useMemo(() => { const C = (c: string) => ({ value: new THREE.Color(c) }); return new THREE.ShaderMaterial({ vertexShader: ONDA_V, fragmentShader: ONDA_F, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, fundo: C("#0b6fae"), meio: C("#19a9d6"), raso: C("#7deff0"), ceu: C("#d6f0fb"), alto: C("#58a8ee") } }); }, []); m.uniforms.t.value = t; React.useEffect(() => () => m.dispose(), [m]);
  const g = React.useMemo(() => { const k = new THREE.BufferGeometry(), I: number[] = [], n = (N1 + 1) * (M1 + 1); k.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); k.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2)); for (let j = 0; j < M1; j++) for (let i = 0; i < N1; i++) { const a = j * (N1 + 1) + i; I.push(a, a + 1, a + N1 + 1, a + 1, a + N1 + 2, a + N1 + 1); } k.setIndex(I); return k; }, []);
  const L = perfil(curl, M1), vm = corta ? 0.66 : 1, env = (u: number) => 1 - 0.5 * Math.abs(2 * u - 1) ** 3 + 0.05 * Math.sin(u * 17 + t * 3) + 0.03 * Math.sin(u * 31 - t * 5);
  const q = (u: number, v: number): V3 => { const x = Math.min(1, v) * M1, i = Math.min(M1 - 1, Math.floor(x)), f = x - i, y = mix(L[i].y, L[i + 1].y, f), z = mix(L[i].z, L[i + 1].z, f), e = env(u); return [(u - 0.5) * w * (1 + 0.04 * y), y * h * e, z * h * e + 0.05 * h * Math.sin(u * 11 + t * 2) * y]; };
  const P0 = g.attributes.position as THREE.BufferAttribute, U0 = g.attributes.uv as THREE.BufferAttribute; for (let j = 0, k = 0; j <= M1; j++) for (let i = 0; i <= N1; i++, k++) { const v = (j / M1) * vm, a = q(i / N1, v); P0.setXYZ(k, a[0], a[1], a[2]); U0.setXY(k, (i / N1) * (w / 5), 1 - v); } P0.needsUpdate = U0.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  const n1 = Math.round(w * 7), n2 = Math.round(w * 4.5), n3 = Math.round(w * 5);
  const crista: [V3, V3, number][] = Array.from({ length: n1 }, (_, i) => { const u = (i + 0.5) / n1, k = rnd(i * 3), a = q(u, 0.5 + 0.13 * k), s = h * (0.06 + 0.13 * rnd(i * 7) ** 1.8) * espuma * (1 + 0.14 * Math.sin(t * 7 + i * 2)); return [[a[0] + 0.05 * h * (rnd(i * 11) - 0.5), a[1] + 0.03 * h * Math.sin(t * 9 + i), a[2] + 0.04 * h], [rnd(i) * 6 + t * 1.5, i, rnd(i * 5) * 6], s * 1.5]; });
  const pe: [V3, V3, V3][] = corta ? [] : Array.from({ length: n2 }, (_, i) => { const a = q((i + 0.5) / n2, 0.965), s = h * (0.07 + 0.12 * rnd(i * 7)) * (0.9 + 0.2 * Math.sin(t * 8 + i * 3)); return [[a[0], 0.02 * h, a[2] + 0.09 * h * (rnd(i * 3) - 0.3)], [0, i * 1.7, 0], [s * 1.7, s, s * 1.5]]; });
  const onde = (u: number, v: number): { p: V3; r: V3 } => { const a = q(u, v), b = q(u, v + 0.03); return { p: [a[0], a[1] + 0.05 * h, a[2]], r: [-Math.atan2(b[1] - a[1], b[2] - a[2]), 0, 0.14 * Math.sin(t * 5 + u * 20)] }; };
  return <group position={p} rotation={[0, ry, 0]}><mesh geometry={g} material={m} castShadow receiveShadow frustumCulled={false} />
    {[0, 1, 2].map((k) => <Copias key={k} geo={espumaG(k)} ms={crista.filter((_, i) => i % 3 === k)} m={espumaM(t, h)} rs={false} />)}{pe.length ? <Copias geo={espumaG(1)} ms={pe} m={espumaM(t, h)} rs={false} /> : null}
    {Array.from({ length: n3 }, (_, i) => { const u = rnd(i * 5 + 2), x = (t * 1.9 + rnd(i)) % 1, a = q(u, 0.5); return <GotaArte key={i} p={[a[0] + 0.4 * (rnd(i * 9) - 0.5), a[1] + h * (0.55 * x - 0.85 * x * x), a[2] + h * 0.7 * x]} s={(i % 5 ? 0.022 : 0.045) * h * (1 - 0.7 * x) * espuma} v={[0, 0.55 - 1.7 * x, 0.7]} />; })}
    {carona && h > 1.2 ? (() => { const b = onde(0.27 + 0.02 * Math.sin(t * 2), 0.36), S = Math.min(1, (h - 1.2) / 1.2); return <><group position={b.p} rotation={b.r}><Boia p={[0, 0, 0]} t={t} k={0} s={1.05 * S} /></group>{[0.62, 0.7, 0.785].map((u, i) => { const d = onde(u + 0.012 * Math.sin(t * 2.4 + i), 0.375 - 0.02 * i); return <group key={i} position={d.p} rotation={d.r}><PatoBanho p={[0, -0.04, 0]} r={[0, -PI / 2 + 0.3 * Math.sin(t * 3 + i * 2), 0]} s={(2.6 - 0.3 * i) * S} /></group>; })}</>; })() : null}</group>; };

// ---------------- o cano de cobre, por dentro
/** o que o cano precisa saber do desenho velho: a curva, o raio e o ponto na parede (`a` = 0 no teto, π no chão) */
export type NoCano = (u: number, a: number, r: number) => V3;
/** 1,7 m de cobre: chapa batida, verdete que escorre da emenda, a risca branca de até onde a água sobe, risco de coisa que passou */
const cobre2T = (volta: number) => { const t = desenho("tp8-cobre2", 1.7, 3.9, 520, (g: G) => { const W = 0.85, H = 1.95; const gr = g.createLinearGradient(-W, 0, W, 0); gr.addColorStop(0, "#b35a30"); gr.addColorStop(0.5, "#dd8248"); gr.addColorStop(1, "#c46a38"); g.fillStyle = gr; g.fillRect(-W, -H, 2 * W, 2 * H);
  for (let i = 0; i < 520; i++) { const x = -W + 2 * W * rnd(i), y = -H + 2 * H * rnd(i * 3), r = 0.02 + 0.035 * rnd(i * 5); g.fillStyle = i % 2 ? "rgba(255,196,130,0.17)" : "rgba(112,42,22,0.15)"; g.beginPath(); g.ellipse(x, y, r, r * 0.8, rnd(i * 7) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 70; i++) { const y = -H + 2 * H * rnd(i * 13), L = 0.12 + 0.75 * rnd(i * 17) ** 2, h = 0.012 + 0.04 * rnd(i * 19), k = g.createLinearGradient(-W, 0, -W + L, 0); k.addColorStop(0, "rgba(70,190,160,0.85)"); k.addColorStop(0.5, "rgba(96,205,176,0.5)"); k.addColorStop(1, "rgba(96,205,176,0)"); g.fillStyle = k; g.beginPath(); g.moveTo(-W, y - h); g.quadraticCurveTo(-W + L * 0.6, y - h * 0.4, -W + L, y); g.quadraticCurveTo(-W + L * 0.6, y + h * 0.4, -W, y + h); g.fill(); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = i % 3 ? "rgba(255,216,160,0.5)" : "rgba(90,30,16,0.4)"; g.lineWidth = 0.003 + 0.004 * rnd(i); const x = -W + 2 * W * rnd(i * 23), y = -H + 2 * H * rnd(i * 29); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.1 + 0.3 * rnd(i * 31), y + 0.03 * (rnd(i * 37) - 0.5)); g.stroke(); }
  g.fillStyle = "rgba(60,18,14,0.5)"; g.fillRect(-W, -H, 0.03, 2 * H); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(volta, 1); return t; };
/** `CANO` = curva; `RC` = raio; `G0` = o tubo que já existe. Devolve parede, emendas com parafuso, calcário na linha da água, raízes e o que ficou preso */
export const CanoArte: React.FC<{ no: NoCano; CANO: THREE.Curve<THREE.Vector3>; tubo: THREE.BufferGeometry; RC: number; comp: number; t: number }> = ({ no, CANO, tubo, RC, comp, t }) => { const E = React.useMemo(() => { const n = Math.floor(comp / 1.7), r = Array.from({ length: n }, (_, i) => { const u = ((i + 0.02) * 1.7) / comp, p = CANO.getPointAt(cl(u, 0.0001, 0.9999)), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), CANO.getTangentAt(cl(u, 0.0001, 0.9999))), e = new THREE.Euler().setFromQuaternion(q); return { p: p.toArray() as V3, q, e: [e.x, e.y, e.z] as V3 }; }); const par: [V3, V3][] = r.flatMap((x) => Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * 2 * PI, v = new THREE.Vector3((RC - 0.055) * Math.cos(a), (RC - 0.055) * Math.sin(a), 0.052).applyQuaternion(x.q); return [[x.p[0] + v.x, x.p[1] + v.y, x.p[2] + v.z], x.e] as [V3, V3]; })); return { aro: r.map((x) => [x.p, x.e] as [V3, V3]), par }; }, [CANO, RC, comp]);
  const lodo = (k: 1 | -1) => superficie(`tp8-calc${k}`, (x, v) => no(0.16 + 0.78 * v, PI + k * (0.62 + 0.2 * x + 0.05 * Math.sin(v * 210) + 0.04 * Math.sin(v * 83 + 1)), RC * 0.988), 4, 260);
  return <><mesh geometry={tubo} material={mat("cobre", "#ffffff", { map: cobre2T(comp / 1.7), uv: [1, 1], lado: THREE.BackSide, gasto: 0, mancha: 0.6, r: [0.3, 0.62] })} receiveShadow />
    <Copias geo={geo("tp8-aro", () => { const a = new THREE.TorusGeometry(RC - 0.004, 0.05, 10, 60), b = new THREE.CylinderGeometry(RC, RC, 0.075, 60, 1, true); b.rotateX(PI / 2); const c = new THREE.RingGeometry(RC - 0.1, RC, 60); c.translate(0, 0, 0.038); const d = new THREE.RingGeometry(RC - 0.1, RC, 60); d.rotateY(PI); d.translate(0, 0, -0.038); return mergeGeometries([a, b, c, d].map((x) => x.toNonIndexed()))!; })} ms={E.aro} m={mat("latao", "#f0a64e", { gasto: 0.8, mancha: 1, lado: THREE.DoubleSide })} sh={false} />
    <Copias geo={geo("tp8-paraf", () => { const a = new THREE.CylinderGeometry(0.021, 0.024, 0.02, 6); a.rotateX(PI / 2); const b = new THREE.SphereGeometry(0.012, 10, 6); b.translate(0, 0, 0.01); return mergeGeometries([a.toNonIndexed(), b.toNonIndexed()])!; })} ms={E.par} m="ferro" c="#8d6a5c" sh={false} />
    {([1, -1] as const).map((k) => <P key={k} geo={lodo(k)} m={mat("gesso", "#d8efe0", { gasto: 1, mancha: 1, lado: THREE.DoubleSide })} traco={false} sh={false} />)}
    {/* raiz de árvore da avenida que achou a emenda: grossa, se divide, com barbicha */}{Array.from({ length: 11 }, (_, i) => { const w = 0.555 + 0.021 * i, a = (rnd(i * 3) - 0.5) * 1.8, A = no(w, a, RC + 0.02), M = no(w + 0.004, a * 0.75, RC - 0.12 - 0.08 * rnd(i * 7)), B = no(w + 0.01, a * 0.6 + 0.1, RC - 0.2 - 0.12 * rnd(i * 11)); return <group key={i}><Cano pts={[A, M, B]} d={0.034} m="casca" c="#8a5a34" traco={false} />{[0, 1, 2, 3, 4].map((j) => { const q = mix3a(M, B, j / 4); return <Cano key={j} pts={[q, [q[0] + 0.05 * (rnd(i * 5 + j) - 0.5), q[1] - 0.05 - 0.05 * rnd(i + j * 3), q[2] + 0.03], [q[0] + 0.09 * (rnd(i * 9 + j) - 0.5), q[1] - 0.12 - 0.09 * rnd(i * 3 + j), q[2] + 0.05 * rnd(j)]]} d={0.007} seg={10} m="palha" c="#c99a62" traco={false} />; })}</group>; })}
    {/* o que o ralo engoliu e ninguém achou: bolinhas de gude, botão, anel, pente, um pé de meia pendurado na raiz */}<Copias geo={GEO.sphM} ms={[0.27, 0.283, 0.36, 0.415, 0.44, 0.52, 0.64, 0.72, 0.8].map((w, i) => [no(w, PI + (i % 2 ? 0.86 : -0.9), RC - 0.04), [0, 0, 0], 0.075, ["#ff5f7d", "#ffd23f", "#8f5fe0", "#3fcf8a", "#ff9f43"][i % 5]] as [V3, V3, number, string])} m={mat("plasticoBrilho", "#ffffff", { gasto: 0, r: [0.03, 0.12] })} />
    {[[0.33, 0.92, "#ff8fc0"], [0.485, -0.94, "#ffd23f"], [0.67, 0.95, "#5f9bff"]].map(([w, a, c], i) => <P key={i} geo={geo("tp8-botao", () => { const s = new THREE.Shape(); s.absarc(0, 0, 0.06, 0, 2 * PI, false); for (const [x, y] of [[-0.016, -0.016], [0.016, -0.016], [-0.016, 0.016], [0.016, 0.016]]) { const h = new THREE.Path(); h.absarc(x, y, 0.008, 0, 2 * PI, true); s.holes.push(h); } return new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 24 }); })} p={no(w as number, PI + (a as number), RC - 0.04)} r={[0.9, i * 1.3, 0.3]} m="plasticoBrilho" c={c as string} traco={false} />)}
    {(() => { const q = no(0.655, 0.35, RC - 0.12); return <group position={q} rotation={[0.1, 0.6, 0.12 * Math.sin(t * 3)]}><P geo={superficie("tp8-meia-cano", (u, v) => { const a = u * 2 * PI, r = 0.052 * (1 + 0.12 * Math.sin(v * 9)), y = -0.3 * Math.min(1, v * 1.45), d = Math.max(0, v - 0.62) / 0.38; return [r * Math.cos(a) * (1 - 0.6 * d ** 3), y + r * 0.7 * Math.sin(a) * d - 0.02 * d, r * Math.sin(a) * (1 - d) + 0.17 * d]; }, 24, 34)} m={mat("malha", "#ff6f91", { lado: THREE.DoubleSide })} traco={false} />{[0.05, 0.1].map((y) => <P key={y} geo={GEO.torF} p={[0, -y, 0]} r={[PI / 2, 0, 0]} s={[0.12, 0.12, 0.14]} m="malha" c="#fff1d0" traco={false} />)}</group>; })()}</>; };
const mix3a = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
/** a água que corre no fundo do cano: fio claro, bolha, brilho */
const CORRE_F = /* glsl */ `varying vec2 vU; uniform float t; void main() { float x = vU.x, y = vU.y * 60.; float f = sin(x * 26. + 1.6 * sin(y * .9 + t * 2.) + 2. * sin(x * 9.)), g = sin(x * 61. + 2.4 * sin(y * 1.7 - t * 3.)); vec3 c = mix(vec3(.04, .5, .72), vec3(.16, .8, .92), .5 + .5 * sin(x * 7. + 1.2 * sin(y * .5))); c = mix(c, vec3(.82, 1., 1.), smoothstep(.86, 1., f * (.8 + .2 * sin(y * 2. - t * 16.))) * .75 + smoothstep(.93, 1., g) * .4); float b = smoothstep(.055, .015, min(x, 1. - x) + .02 * sin(y * 5. - t * 12.) + .012 * sin(y * 13.)); c = mix(c, vec3(.95, 1., 1.), b * .9); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`;
let CM: THREE.ShaderMaterial | null = null;
export const correM = (t: number) => { CM ??= new THREE.ShaderMaterial({ vertexShader: `varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: CORRE_F, side: THREE.DoubleSide, uniforms: { t: { value: 0 } } }); CM.uniforms.t.value = t; return CM; };
/** gota solta das cenas: bolinha contornada na arte velha, água de verdade na nova */
export const Gota8: React.FC<{ p: V3; s: number; c?: string; ol?: number }> = ({ p, s, c = "#c9f6ff", ol = 0.7 }) => (arte2() ? <GotaArte p={p} s={0.6 * s} /> : <TM geo={GEO.sphL} c={c} p={p} s={s} ol={ol} />);
void sm;
