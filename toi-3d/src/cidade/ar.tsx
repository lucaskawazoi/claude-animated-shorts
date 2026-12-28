// O ar da cidade: céu, sol com sombra, névoa que mora no vale, borrão de verdade quando a câmera corre (medido na profundidade, não na tela inteira) e a tela que junta tudo.
import { Magro } from "../pecas/magro";
import { LUME, PELE, TETO, useTexturas } from "../pecas/materia";
import { Amb, Ambiente } from "../pecas/luz";
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, N8AO, SMAA } from "@react-three/postprocessing";
import { BlendFunction, Effect, EffectAttribute } from "postprocessing";
import { V3, dist3 } from "../v4/num";
import { PlanoId } from "../v4/palco";
import { CEU_GLSL, UC, ceuM, poeHora } from "./materia";
import { type Hora, hora } from "./horas";
import { ARTE, poeArte } from "../pecas/arte";
import { GELO, frio } from "../pecas/gelo/gelo";
import { ceu2M } from "../pecas/rua/ceu";
import { audita, cacaPreto, pesa } from "./ferramentas/peso";

export type Olho = { p: V3; l: V3; fov: number; roll?: number; near?: number; far?: number };
const monta = (c: Olho, asp: number, q = new THREE.PerspectiveCamera()) => { q.fov = c.fov; q.aspect = asp; q.near = c.near ?? 0.08; q.far = c.far ?? 2600; q.up.set(0, 1, 0); q.position.set(...c.p); q.lookAt(...c.l); if (c.roll) q.rotateZ(c.roll); q.updateProjectionMatrix(); q.updateMatrixWorld(); return q; };
const REC = "uniform mat4 invVP; uniform vec3 camP; vec3 noMundo(vec2 uv, float d) { vec4 p = invVP * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }\n";
const RUIM = "bool ruimL(vec4 c) { uvec4 b = floatBitsToUint(c) & 0x7f800000u; return b.r == 0x7f800000u || b.g == 0x7f800000u || b.b == 0x7f800000u || b.a == 0x7f800000u; }";
class ArFx extends Effect { constructor() { super("ArFx", CEU_GLSL + REC + RUIM + /* glsl */ `
uniform float base, teto, acusa;
void mainImage(const in vec4 cor, const in vec2 uv, const in float depth, out vec4 sai) {
  vec3 w = noMundo(uv, min(depth, .999999)), v = w - camP; float L = length(v); vec3 d = v / L; float s = max(dot(d, uSolD), 0.);
  bool ceuzao = depth > .999995; float LL = ceuzao ? 2600. : L;
  float a = exp(-max(camP.y - base, 0.) / uAlt), k = d.y / uAlt, I = abs(k * LL) < 1e-3 ? LL : (1. - exp(-clamp(k * LL, -40., 40.))) / k; float f = 1. - exp(-uDens * 3.2 * a * min(I, 4000.)); float longe = ceuzao ? 0. : 1. - exp(-L * uDens * .55);
  vec3 h = ceuLiso(normalize(vec3(d.x, .05, d.z))); if (!ceuzao) h += vec3(.24, .30, .52) * uNoite * (.55 * pow(s, 9.) + .55 * pow(s, 70.)); /* o luar no ar: a serra de trás clareia e as camadas se separam */ vec3 fc = mix(uNev, h, .5) + uHalo * .30 * pow(s, 5.) * (1. - uNoite);
  vec3 c = mix(cor.rgb, h, min(longe, .92)); c = mix(c, fc, min(f, teto) * (ceuzao ? .75 : 1.)); if (ceuzao) c = mix(c, vec3(1.35, 1.2, .85), .95 * (1. - uNoite) * smoothstep(.99925, .99960, dot(d, uSolD)));
  if (ceuzao && uNoite > .01) { float q = dot(d, uSolD); vec3 m = d - uSolD * q; c += vec3(.26, .32, .56) * uNoite * (.75 * pow(max(q, 0.), 130.) + .25 * pow(max(q, 0.), 24.)); c = mix(c, vec3(1.16, 1.09, .92) * (.8 + .24 * smoothstep(.3, .62, vn(m.xy * 46. + 7.))), uNoite * smoothstep(.99826, .99837, q)); } /* a lua: 6,6 graus de largura, onde a luz da noite nasce */
  sai = vec4(c, cor.a); if (ruimL(sai)) sai = acusa > .5 ? vec4(0., 9., 9., 1.) : vec4(cor.rgb, 1.); }`, { blendFunction: BlendFunction.SET, attributes: EffectAttribute.DEPTH, uniforms: new Map<string, THREE.Uniform>([["acusa", new THREE.Uniform(0)], ...Object.entries(UC).filter(([k]) => !["uJan", "uAcesa", "uMolha", "uTin"].includes(k)) as unknown as [string, THREE.Uniform][], ["invVP", new THREE.Uniform(new THREE.Matrix4())], ["camP", new THREE.Uniform(new THREE.Vector3())], ["base", new THREE.Uniform(0)], ["teto", new THREE.Uniform(0.94)]]) }); } }
/** ponto sem número (NaN) numa peça vira bloco preto no quadro inteiro quando o brilho espalha: troca pelo vizinho antes de tudo. `ACUSA.v = 1` pinta de magenta (a vista aceita como 11º número) */
export const ACUSA = { v: 0 };
class LimpaFx extends Effect { constructor() { super("LimpaFx", /* glsl */ `
uniform float acusa; ${RUIM}
void mainImage(const in vec4 cor, const in vec2 uv, out vec4 sai) { vec3 c = cor.rgb; bool mau = ruimL(cor); if (mau) { if (acusa > .5) c = acusa < 1.5 ? vec3(9., 0., 9.) : vec3(9., 9., 0.); else { c = vec3(0.); for (int i = 1; i < 7; i++) { vec2 d = vec2(i % 2 == 0 ? 1. : -1., i % 3 == 0 ? 1. : -1.) * float(i); vec4 v = texture2D(inputBuffer, uv + d * texelSize); if (!ruimL(v)) { c = v.rgb; break; } } } } sai = vec4(clamp(c, 0., 200.), mau ? 1. : cor.a); /* o alfa também: um alfa sem número apagava a tela toda */ }`, { blendFunction: BlendFunction.SET /* o NORMAL faz mix(velho, novo, 1): sem número × 0 = sem número, e a limpeza não limpava */, attributes: EffectAttribute.CONVOLUTION, uniforms: new Map<string, THREE.Uniform>([["acusa", new THREE.Uniform(0)]]) }); } }
export const Limpa: React.FC<{ n?: number }> = ({ n = 1 }) => { const e = React.useMemo(() => new LimpaFx(), []); e.uniforms.get("acusa")!.value = ACUSA.v === 1 ? n : 0; return <primitive object={e} dispose={null} />; };
class BorraFx extends Effect { constructor() { super("BorraFx", REC + /* glsl */ `
uniform mat4 VPa; uniform float forca, asp;
void mainImage(const in vec4 cor, const in vec2 uv, const in float depth, out vec4 sai) {
  vec3 w = noMundo(uv, min(depth, .99999)); vec4 q = VPa * vec4(w, 1.); vec2 u0 = q.xy / max(q.w, 1e-4) * .5 + .5; vec2 v = (uv - u0) * forca; float m = length(v * vec2(asp, 1.)); if (q.w <= 0. || !(m >= .0006)) { sai = cor; return; } v *= min(1., .05 / m);
  vec4 a = vec4(0.); float n = 0.; float j = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453) - .5; for (int i = 0; i < 14; i++) { float t = (float(i) + j) / 13. - .5; vec2 p = uv + v * t; if (p.x < 0. || p.y < 0. || p.x > 1. || p.y > 1.) continue; a += texture2D(inputBuffer, p); n += 1.; } sai = n > 0. ? a / n : cor; }`, { attributes: EffectAttribute.DEPTH | EffectAttribute.CONVOLUTION, uniforms: new Map<string, THREE.Uniform>([["invVP", new THREE.Uniform(new THREE.Matrix4())], ["camP", new THREE.Uniform(new THREE.Vector3())], ["VPa", new THREE.Uniform(new THREE.Matrix4())], ["forca", new THREE.Uniform(1)], ["asp", new THREE.Uniform(1.78)]]) }); } }
class CorFx extends Effect { constructor() { super("CorFx", /* glsl */ `
uniform float sat, con, vin, exp0; uniform vec2 solUV; uniform float solV; uniform vec3 solC;
void mainImage(const in vec4 cor, const in vec2 uv, out vec4 sai) { vec3 c = cor.rgb * exp0; vec2 q = (uv - solUV) * vec2(1.78, 1.); c += solC * solV * (.16 * exp(-dot(q, q) * 5.) + .05 * exp(-abs(q.y) * 18.) * exp(-abs(q.x) * 1.6));
  float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, 1. + sat), 0.); c = c / (1. + max(c - .82, 0.) * .75); c = mix(c, c * c * (3. - 2. * c), con); vec2 p = uv - .5; c *= 1. - vin * smoothstep(.18, .72, dot(p, p) * 1.9); sai = vec4(c, cor.a); }`, { uniforms: new Map<string, THREE.Uniform>([["sat", new THREE.Uniform(0.1)], ["con", new THREE.Uniform(0.2)], ["vin", new THREE.Uniform(0.3)], ["exp0", new THREE.Uniform(1)], ["solUV", new THREE.Uniform(new THREE.Vector2())], ["solV", new THREE.Uniform(0)], ["solC", new THREE.Uniform(new THREE.Color())]]) }); } }
const Fx: React.FC<{ cam: Olho; antes?: Olho; asp: number; H: Hora; borra: number; sat: number; con: number; vin: number; exp0: number }> = ({ cam, antes, asp, H, borra, sat, con, vin, exp0 }) => {
  const [a, b, c] = React.useMemo(() => [new ArFx(), new BorraFx(), new CorFx()] as const, []), q = monta(cam, asp), VP = q.projectionMatrix.clone().multiply(q.matrixWorldInverse), inv = VP.clone().invert(), u = (e: Effect, k: string) => e.uniforms.get(k)!;
  for (const e of [a, b]) { u(e, "invVP").value.copy(inv); u(e, "camP").value.set(...cam.p); } const r = antes ? monta(antes, asp) : q; u(b, "VPa").value.copy(r.projectionMatrix.clone().multiply(r.matrixWorldInverse)); u(b, "forca").value = antes ? borra : 0; u(b, "asp").value = asp; u(a, "acusa").value = ACUSA.v === 1 ? 1 : 0;
  const s = new THREE.Vector3(...cam.p).addScaledVector(new THREE.Vector3(...H.dir), 900).project(q), f = new THREE.Vector3(...cam.l).sub(new THREE.Vector3(...cam.p)).normalize().dot(new THREE.Vector3(...H.dir)); u(c, "solUV").value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5); u(c, "solV").value = f > 0 ? Math.max(0, 1 - Math.max(0, Math.hypot(s.x, s.y) - 0.9) * 1.4) * Math.min(1, H.si / 2.4) * (1 - H.noite) : 0; u(c, "solC").value.set(H.halo); Object.entries({ sat, con, vin, exp0 }).forEach(([k, v]) => (u(c, k).value = v));
  return <>{ACUSA.v === 10 ? <></> : <primitive object={a} dispose={null} />}{ACUSA.v === 9 ? <></> : <primitive object={b} dispose={null} />}{ACUSA.v === 7 ? <></> : <Bloom mipmapBlur luminanceThreshold={0.86} luminanceSmoothing={0.25} intensity={0.35 + 0.75 * H.jan} radius={0.72} />}<primitive object={c} dispose={null} /></>; };
const Lente: React.FC<{ c: Olho; asp: number }> = ({ c, asp }) => { const { camera, scene, gl } = useThree(); React.useMemo(() => { if (ACUSA.v === 2) return; const g = gl.getContext(), e = g.getExtension("WEBGL_debug_renderer_info"); console.log(">> placa: " + (e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : "?")); }, [gl]); monta(c, asp, camera as THREE.PerspectiveCamera); scene.fog = null; return null; };
/** a 1ª foto de cada aba saía vazia (o Remotion fotografava antes de a tela pintar): segura até a cena montada ter sido desenhada duas vezes */
const Pintou: React.FC<{ h: number }> = ({ h }) => { const advance = useThree((s) => s.advance), gl = useThree((s) => s.gl), cena = useThree((s) => s.scene), cam = useThree((s) => s.camera); React.useEffect(() => { advance(performance.now()); const r = requestAnimationFrame(() => { if (ACUSA.v >= 2) audita(cena, ACUSA.v); gl.info.autoReset = false; gl.info.reset(); advance(performance.now()); if (ACUSA.v === 2) pesa(cena, cam); if (ACUSA.v === 6) cacaPreto(gl, cena, cam); console.log(`>> peso: ${(gl.info.render.triangles / 1e6).toFixed(1)} mi de triângulos em ${gl.info.render.calls} chamadas (sombra e tela juntas)`); gl.info.autoReset = true; (window as any).pintando = false; continueRender(h); }); return () => { cancelAnimationFrame(r); continueRender(h); }; }, [h, advance, gl, cena, cam]); return null; };
/** céu inteiro, sempre atrás de tudo */
export const CeuCidade: React.FC = () => { const a2 = ARTE.v === 2, m = React.useMemo(() => { const q = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), a2 ? ceu2M() : ceuM()); q.frustumCulled = false; q.renderOrder = -30; return q; }, [a2]); return <primitive object={m} />; };
/** sol (ou lua) da hora, com a sombra presa em volta de `alvo` */
export const LuzCidade: React.FC<{ H: Hora; alvo: V3; r: number; k?: number; map?: number; /** clareia o rosto virado para a câmera */ frente?: V3; /** à noite, um calor de lâmpada vindo do lado da câmera, só na gente (o cenário da arte 2 não lê a segunda luz) */ rosto?: V3 }> = ({ H, alvo, r, k = 1, map = 4096, frente, rosto }) => {
  const L = React.useMemo(() => { const l = new THREE.DirectionalLight(); l.castShadow = true; l.shadow.mapSize.set(map, map); l.shadow.radius = 2.2; return l; }, [map]), far = Math.max(160, r * 5), D = far * 0.5, [x, y, z] = H.dir, tx = (2 * r) / map; L.color.set(H.sol); L.intensity = H.si * k; L.shadow.bias = -0.00012; L.shadow.normalBias = Math.max(0.02, tx * 1.7); L.shadow.radius = ARTE.v === 2 ? (0.045 * far) / (2 * r) : 2.2;
  L.position.set(alvo[0] + x * D, alvo[1] + y * D, alvo[2] + z * D); L.target.position.set(...alvo); L.target.updateMatrixWorld(); const s = L.shadow.camera; s.left = s.bottom = -r; s.right = s.top = r; s.near = 1; s.far = far; s.updateProjectionMatrix();
  return <><hemisphereLight args={[H.hs, H.hc, H.hi * k]} /><primitive object={L} /><primitive object={L.target} />{frente ? <directionalLight position={frente} intensity={0.35} /> : null}{rosto && H.noite > 0.02 ? <directionalLight position={rosto} color="#ffd9ae" intensity={1.5 * H.noite} /> : null}</>; };
export type Quadro = { /** 2 = arte nova (matéria, janela funda, folha, sem contorno no cenário) */ arte?: 1 | 2; /** outro lugar para o sol, em graus: [do leste para o sul, altura] */ sol?: [number, number]; /** multiplica a névoa da hora */ nevoa?: number; cam: Olho; /** a câmera meio obturador antes: dá o borrão */ antes?: Olho; hora: number; t: number; nos: React.ReactNode; sombra?: { p: V3; r: number }; foco?: number; faixa?: number; boke?: number; borra?: number; ao?: number; sat?: number; con?: number; vin?: number; exp0?: number; acesa?: number; molha?: number; nuvens?: number; dom?: React.ReactNode };
/** o que vidro, metal e roupa das peças refletem na rua: o céu da hora */
const reflexo = (h: number): Amb => { const H = frio(hora(h)); return { ceu: H.zen, meio: H.hor, chao: H.hc, luzes: [[H.dir, [0.22, 0.22], H.sol, 9 * H.si]], i: 0.42 - 0.2 * H.noite }; };
/** a tela da cidade: `leve` = sem oclusão, desfoque nem brilho (conferência rápida) */
export const TelaCidade: React.FC<{ q: Quadro; leve?: boolean; w: number; h: number; chave?: string }> = ({ q, leve, w, h, chave = "cidade" }) => { const temTx = useTexturas(q.arte === 2), seg = React.useMemo(() => ((window as any).pintando = true, delayRender)("primeiro desenho da cidade", { timeoutInMilliseconds: 270000 }), [q.arte === 2]); poeArte(q.arte ?? 1); const a2 = q.arte === 2; LUME.value.w = 0; TETO.value = a2 ? 1 : 0; const H = poeHora(q.hora, q.t, { acesa: q.acesa, molha: q.molha, nuvens: q.nuvens, sol: q.sol, nevoa: (q.nevoa ?? 1) * (a2 ? 0.6 : 1) }), s = q.sombra ?? { p: q.cam.l, r: Math.max(14, dist3(q.cam.p, q.cam.l) * 1.3) }; PELE.value.set(a2 ? (1 + 0.28 * H.noite) * (1 - 0.16 * GELO.value) : 1, 0, a2 ? Math.max(H.noite, 0.9 * GELO.value) : 0);
  if (!temTx) return <AbsoluteFill />;
  return (<AbsoluteFill style={{ background: H.hor, overflow: "hidden" }}><ThreeCanvas key={ARTE.v} frameloop={(globalThis as any).__umaVez ? "demand" : undefined} width={w} height={h} shadows flat linear={false} gl={{ antialias: !!leve, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }} camera={{ fov: q.cam.fov, position: q.cam.p, near: 0.08, far: 2600 }}>
    <Lente c={q.cam} asp={w / h} /><CeuCidade /><LuzCidade H={H} alvo={s.p} r={s.r} map={leve ? 2048 : 4096} rosto={a2 ? [q.cam.p[0] - q.cam.l[0], Math.max(2, q.cam.p[1] - q.cam.l[1]) + 0.5 * dist3(q.cam.p, q.cam.l), q.cam.p[2] - q.cam.l[2]] : undefined} /><PlanoId.Provider value={chave}>{q.nos}</PlanoId.Provider>
    {a2 ? <><Ambiente a={reflexo(Math.round(q.hora * 2) / 2)} />{(globalThis as any).__gordo ? null : <Magro />}</> : null}<Pintou h={seg} />
    {leve ? <EffectComposer multisampling={0}>{a2 ? <Limpa /> : <></>}<Fx cam={q.cam} antes={q.antes} asp={w / h} H={H} borra={q.borra ?? 1} sat={q.sat ?? (a2 ? 0.3 : 0.24)} con={q.con ?? (a2 ? 0.3 : 0.2)} vin={q.vin ?? 0.24} exp0={q.exp0 ?? 1} /></EffectComposer> : <EffectComposer multisampling={(globalThis as any).__ms ?? 4}>
      {a2 ? <Limpa /> : <></>}
      {ACUSA.v === 8 ? <></> : <N8AO aoRadius={q.ao ?? 1.6} distanceFalloff={0.6} intensity={a2 ? 1.9 : 1.5} color={a2 ? "#241a30" : "#2c2466"} halfRes />}
      {a2 ? <Limpa n={2} /> : <></>}
      {q.foco ? <DepthOfField worldFocusDistance={q.foco} worldFocusRange={q.faixa ?? q.foco * 0.9} bokehScale={(q.boke ?? 1.4) * (h / 1080)} /> : <></>}
      <Fx cam={q.cam} antes={q.antes} asp={w / h} H={H} borra={q.borra ?? 1} sat={q.sat ?? (a2 ? 0.3 : 0.24)} con={q.con ?? (a2 ? 0.3 : 0.2)} vin={q.vin ?? 0.24} exp0={q.exp0 ?? 1} />{(globalThis as any).__aa === 2 ? <SMAA /> : <></>}
    </EffectComposer>}
  </ThreeCanvas>{q.dom ? <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>{q.dom}</div> : null}</AbsoluteFill>); };
