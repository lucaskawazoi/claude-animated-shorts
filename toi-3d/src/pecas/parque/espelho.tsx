// O ESPELHO da casa dos espelhos (arte 2). O vidro mostra a SALA de verdade (um cubo desenhado uma vez, com espelho dentro de espelho), por cima o boneco em camadas (as imagens do filme),
// e na frente de tudo o que doze anos fizeram: bisotê, prata que solta na beira, dedo de criança, pó. Mesmas medidas e mesma origem do espelho antigo: no chão, no meio, olhando para +z; vidro a BASE_Y do chão.
import React from "react";
import * as THREE from "three";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { PI, V3, mix, rnd } from "../../v4/num";
import { Cano, geo } from "../formas";
import { BASE_Y, Forma, Modelo, Moldura, modeloDe } from "./moldura";
import { LuzSala, SalaParque } from "./sala";
import { usoT } from "./vidro";

export type VidroM = { A?: THREE.Texture | null; B?: THREE.Texture | null; n?: number; d0?: number; passo?: number; em?: [number, number]; racha?: number; po?: number; luz?: number; vira?: boolean; curva?: number; fundo?: string; longe?: string; tinta?: string };
const VERT = /* glsl */ `varying vec3 vL, vC, vW, vN, vT, vB; void main() { vL = position; vC = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; mat3 m = mat3(modelMatrix); vN = normalize(m * vec3(0., 0., 1.)); vT = normalize(m * vec3(1., 0., 0.)); vB = normalize(m * vec3(0., 1., 0.)); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = (IW: number, IH: number, BASE: number) => /* glsl */ `
uniform samplerCube S; uniform sampler2D A, B, U; uniform float tem, W, H, racha, seed, luz, n, passo, d0, forma, vira, curva, po; uniform vec2 em; uniform vec3 fundo, longe, tinta; varying vec3 vL, vC, vW, vN, vT, vB;
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1., 0.), vec2(127.1, 311.7)), dot(i + vec2(0., 1.), vec2(127.1, 311.7)), dot(i + vec2(1.), vec2(127.1, 311.7)))) * 43758.5453); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
float h1(float x) { return fract(sin(x * 91.37 + 3.1) * 43758.5453); }
vec2 h2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float borda(vec2 p) { vec2 q = vec2(p.x, p.y - H * .5); if (forma > .5 && forma < 1.5) { vec2 r = vec2(W, H) * .5; return (length(q / r) - 1.) * min(r.x, r.y); }
  float R = forma < .5 ? W * .5 : .09; if (forma < .5 && q.y < 0.) R = .03; vec2 d = abs(q) - vec2(W, H) * .5 + R; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - R; }
// a sala vista a partir do vidro: o raio refletido encontra a volta de espelhos da frente, o chão ou o teto
vec3 sala(vec3 o, vec3 d) { float a = dot(d.xz, d.xz) + 1e-4, b = dot(o.xz, d.xz), c = dot(o.xz, o.xz) - 18.5, t = (-b + sqrt(max(b * b - a * c, 0.))) / a; if (d.y < 0.) t = min(t, -max(o.y, .01) / d.y); else t = min(t, (6. - o.y) / max(d.y, 1e-3)); return textureLod(S, o + d * max(t, .4) - vec3(0., 1.25, 0.), .6).rgb; }
void main() {
  vec2 p = vL.xy; float bd = borda(p); if (bd > 0.) discard; vec3 dir = normalize(vL - vC); float iz = 1. / max(.08, -dir.z);
  vec2 gb = normalize(vec2(borda(p + vec2(.004, 0.)) - bd, borda(p + vec2(0., .004)) - bd) + 1e-6); float bis = smoothstep(-.031, -.029, bd);
  vec2 g = p * vec2(3.1, 2.7) + seed, ig = floor(g), id = vec2(0.); float m1 = 9., m2 = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = ig + vec2(float(x), float(y)); float d = length(c + h2(c) - g); if (d < m1) { m2 = m1; m1 = d; id = c; } else if (d < m2) m2 = d; }
  float vem = smoothstep(0., .25, racha * 1.5 - length(p - vec2(.1 * W, .55 * H)) / H); vec2 torce = (h2(id + 7.) - .5) * .24 * vem;
  // vidro soprado: ondula de leve; na beira, o bisotê entorta de verdade
  vec2 onda = (vec2(vn(p * 3.1 + seed), vn(p * 2.7 + seed + 9.)) - .5) * .011, desvio = onda - gb * bis * .17;
  vec3 nn = normalize(vN + vT * (desvio.x + torce.x * .5) + vB * (desvio.y + torce.y * .5)), rr = reflect(normalize(vW - cameraPosition), nn);
  vec3 cor = tem > .5 ? mix(sala(vW, rr) * vec3(.74, .82, .95), longe * .55, .10) : mix(fundo, longe, smoothstep(0., 1., p.y / H)); float ac = 0.; vec3 soma = vec3(0.);
  for (int k = 0; k < 7; k++) { float fk = float(k); if (fk >= n) break; float z = d0 + passo * fk; vec2 q = p + (dir.xy * iz + torce + desvio * 1.6) * z; q.x -= em.x + curva * fk; float ar = 1. - exp(-fk * .42);
    vec2 uv = vec2((vira > .5 ? -q.x : q.x) / ${IW.toFixed(2)} + .5, (q.y - em.y + ${BASE.toFixed(2)}) / ${IH.toFixed(2)}); vec4 c = vec4(0.);
    if (uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1.) c = mod(fk, 2.) < .5 ? texture2D(A, uv) : texture2D(B, vec2(1. - uv.x, uv.y));
    vec3 cc = mix(c.rgb, longe * c.a, ar * .7); cc = mix(cc, cc * tinta, .75); soma += (1. - ac) * cc; ac += (1. - ac) * c.a; }
  cor = soma + (1. - ac) * cor;
  // o uso
  vec3 us = texture2D(U, vec2(p.x / W + .5, p.y / H)).rgb; float falta = smoothstep(.22, .5, us.r + .10 * (vn(p * 60.) - .5)), halo = smoothstep(.05, .22, us.r) * (1. - falta);
  cor = mix(cor, cor * vec3(.86, .70, .50), halo * .8); cor = mix(cor, vec3(.050, .036, .046) + .05 * vn(p * 90.), falta * .92);
  float claro = dot(cor, vec3(.3, .5, .2)); cor = mix(cor, vec3(.52, .54, .62) * (.35 + .9 * claro), clamp(us.g * .42 + us.b * .30, 0., .6));
  float canto = smoothstep(.42, 0., length((p - vec2(-W * .4 * sign(h1(seed) - .5), .03)) / vec2(.55, .3))); cor = mix(cor, vec3(.40, .37, .44), canto * .34 * (.5 + .8 * vn(p * vec2(9., 14.))));
  // pó de anos embaixo do pano
  float nv = vn(p * vec2(2.2, 1.6) + seed * 9.) * .6 + vn(p * vec2(6., 3.2) + seed * 5.) * .4, esc = vn(vec2(p.x * 16. + seed, p.y * .9)) * .12, pz = po > 0. ? clamp(po * (.74 + .34 * nv + esc) - (1. - po) * .25 * (p.y / H), 0., .97) : 0.; cor = mix(cor, mix(vec3(.34, .33, .42), vec3(.56, .55, .64), nv) * (.9 + .2 * vn(p * 120.)), pz);
  // fio de luz do bisotê e sombra da moldura
  cor *= mix(1., 1.16, bis); cor += vec3(.95, .97, 1.) * smoothstep(.0022, 0., abs(bd + .030)) * .32 * (.4 + .8 * vn(p * 5. + seed + dir.xy * 9.)); cor *= mix(1., .45, smoothstep(-.016, 0., bd));
  float risco = (1. - smoothstep(0., .035, m2 - m1)) * vem; cor = mix(cor, vec3(.97, .99, 1.), risco); cor *= mix(1., .86 + .3 * h1(id.x * 3. + id.y), vem);
  gl_FragColor = vec4(cor * luz, 1.);
  #include <colorspace_fragment>
}`;
const NEUTRO = (() => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); t.needsUpdate = true; return t; })();
const NCUBO = (() => { const t = new THREE.CubeTexture(); return t; })();
const usos = new Map<number, THREE.Texture>(), usoDe = (seed: number) => { const k = Math.abs(Math.round(seed)) % 7; let t = usos.get(k); if (!t) usos.set(k, (t = usoT(k * 3 + 2, 1, 1.5))); return t; };
/** medidas da imagem do boneco: as mesmas de `Imagens` */
const IW = 1.9, IH = 1.9, BASE = 0.08, FR = FRAG(IW, IH, BASE);

type Cubo = { um: THREE.WebGLCubeRenderTarget; dois: THREE.WebGLCubeRenderTarget; feito: boolean; dentro: { value: THREE.Texture }; temD: { value: number } };
const Sala = React.createContext<{ S: { value: THREE.Texture }; tem: { value: number } } | null>(null);
const cubos = new WeakMap<THREE.WebGLRenderer, Cubo>();
export type PainelM = { a: number; r: number; W: number; H: number; forma: Forma; s: number; y: number; inc: number };
const Guarda: React.FC<{ c: Cubo; paineis: PainelM[] }> = React.memo(({ c, paineis }) => { const [cena] = React.useState(() => { const s = new THREE.Scene(); s.background = new THREE.Color("#1a1024"); return s; }), { scene } = useThree();
  useFrame(({ gl }) => { if (c.feito) return; const t0 = gl.getRenderTarget(), faz = (rt: THREE.WebGLCubeRenderTarget) => { const k = new THREE.CubeCamera(0.05, 40, rt); k.position.set(0, 1.25, 0); k.updateMatrixWorld(true); k.update(gl, cena); }; cena.environment = scene.environment; cena.environmentIntensity = scene.environmentIntensity; cena.updateMatrixWorld(true); c.temD.value = 0; faz(c.um); c.dentro.value = c.um.texture; c.temD.value = 1; faz(c.dois); gl.setRenderTarget(t0); c.feito = true; }, -6);
  return createPortal(<Sala.Provider value={{ S: c.dentro, tem: c.temD }}><LuzSala sombra={false} /><SalaParque t={0} />{paineis.map((q, i) => <EspelhoParque key={i} p={[Math.sin(q.a) * q.r, q.y, -Math.cos(q.a) * q.r]} ry={-q.a} W={q.W} H={q.H} forma={q.forma} seed={q.s} t={0} inc={q.inc} longe={q.r > 5.4} v={{ n: 0 }} />)}</Sala.Provider>, cena) as any; }, () => true);
/** desenha a sala (com os espelhos) num cubo, uma vez por janela, e entrega aos vidros de dentro */
export const ComSala: React.FC<{ paineis: PainelM[]; children: React.ReactNode }> = ({ paineis, children }) => { const { gl } = useThree(); let c = cubos.get(gl); if (!c) { const f = (n: number) => new THREE.WebGLCubeRenderTarget(n, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); cubos.set(gl, (c = { um: f(384), dois: f(768), feito: false, dentro: { value: NCUBO }, temD: { value: 0 } })); } const q = c, [precisa] = React.useState(!q.feito), fora = React.useMemo(() => ({ S: { value: q.dois.texture as THREE.Texture }, tem: { value: 1 } }), [q]);
  return <Sala.Provider value={fora}>{precisa ? <Guarda c={q} paineis={paineis} /> : null}{children}</Sala.Provider>; };

export type PropsEspelho = { p?: V3; ry?: number; W?: number; H?: number; forma?: Forma; seed?: number; t: number; v?: VidroM; cai?: number; rz?: number; inc?: number; cor?: number; modelo?: Modelo; acende?: number; longe?: boolean; semVidro?: boolean };
/** moldura e vidro. Origem no chão, no meio; o vidro olha para +z. `cai` 0..1 tomba para a frente; `inc` = pendurado, inclinado para baixo */
export const EspelhoParque: React.FC<PropsEspelho> = ({ p = [0, 0, 0], ry = 0, W = 1, H = 1.7, forma = 0, seed = 1, t, v = {}, cai = 0, rz = 0, inc = 0, cor, modelo, acende = 1, longe, semVidro }) => { const sl = React.useContext(Sala);
  const m = React.useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FR, uniforms: { ...Object.fromEntries([["A", NEUTRO], ["B", NEUTRO], ["U", usoDe(seed)], ["W", W], ["H", H], ["racha", 0], ["seed", seed], ["luz", 1], ["n", 5], ["passo", 1.5], ["d0", 0.9], ["forma", forma], ["vira", 0], ["curva", 0.4], ["po", 0], ["em", new THREE.Vector2()], ["fundo", new THREE.Color()], ["longe", new THREE.Color()], ["tinta", new THREE.Color()]].map(([k, x]) => [k as string, { value: x as any }])), S: sl?.S ?? { value: NCUBO }, tem: sl?.tem ?? { value: 0 } } as any }), [sl]), u = m.uniforms;
  u.A.value = v.A ?? NEUTRO; u.B.value = v.B ?? u.A.value; u.W.value = W; u.H.value = H; u.racha.value = v.racha ?? 0; u.po.value = v.po ?? 0; u.luz.value = v.luz ?? 1; u.n.value = v.A ? v.n ?? 5 : 0; u.passo.value = v.passo ?? 1.5; u.d0.value = v.d0 ?? 0.9; u.vira.value = v.vira ? 1 : 0; u.curva.value = v.curva ?? 0.44 * (rnd(seed * 11) > 0.5 ? 1 : -1); u.em.value.set(...(v.em ?? [0, 0])); u.fundo.value.set(v.fundo ?? "#33407e"); u.longe.value.set(v.longe ?? "#a9bdf0"); u.tinta.value.set(v.tinta ?? "#dfe9ff");
  return (<group position={p} rotation={[0, ry, 0]}><group rotation={[cai * 1.5 + inc, 0, rz]}><Moldura W={W} H={H} forma={forma} seed={seed} modelo={modelo ?? modeloDe(forma, seed)} cor={cor} t={t} acende={acende} pendurado={!!inc} longe={longe} semCostas={semVidro} />
    {semVidro ? null : <mesh geometry={geo(`vd${W}|${H}`, () => { const g = new THREE.PlaneGeometry(W, H); g.translate(0, H / 2, 0); return g; })} material={m} position={[0, BASE_Y, 0.012]} />}</group></group>); };
/** as duas cordas de um espelho pendurado, até a viga */
export const Cordas: React.FC<{ q: PainelM }> = ({ q }) => { const s = Math.sin(q.a), c = -Math.cos(q.a), y = q.y + q.H * Math.cos(q.inc) + 0.12, r = q.r - q.H * Math.sin(q.inc); return <>{[-1, 1].map((k) => { const l = k * q.W * 0.28, tx = Math.cos(q.a) * l, tz = Math.sin(q.a) * l; return <Cano key={k} pts={[[s * r + tx, y, c * r + tz], [mix(s * r, s * 4.6, 0.5) + tx * 0.8, mix(y, 6.0, 0.5), mix(c * r, c * 4.6, 0.5) + tz * 0.8], [s * 4.6 + tx * 0.6, 6.0, c * 4.6 + tz * 0.6]]} seg={16} d={0.02} m="corda" c="#cfae7e" />; })}</>; };
void PI;
/** conferência: a sala do jeito que os vidros a enxergam */
export const CuboProva: React.FC = () => { const sl = React.useContext(Sala)!, m = React.useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { S: sl.S }, vertexShader: "varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "uniform samplerCube S; varying vec3 v; void main() { gl_FragColor = vec4(textureLod(S, v, 0.).rgb, 1.);\n#include <colorspace_fragment>\n}" }), [sl]); return <mesh position={[0, 1.25, 0]} material={m}><sphereGeometry args={[2, 32, 24]} /></mesh>; };
