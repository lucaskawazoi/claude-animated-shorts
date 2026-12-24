// O PELO (arte 2): fios de verdade em cima de qualquer malha, por cascas. A malha pode mudar a cada quadro (perna, rabo): o fio vai junto.
//   <Pelo geo={g} map={cores} L={0.05} />         dentro de <Escala.Provider value={tamanho do bicho}>
// Medidas em «unidades do bicho» (cabeça ≈ 1). O bicho gigante ganha fio mais fino em relação ao corpo sozinho: é o que diz que ele é enorme.
import React from "react";
import * as THREE from "three";
import { V3 } from "../../v4/num";
import { amacia } from "../materia";

/** tamanho do bicho no mundo (o mesmo `s` dele) */
export const Escala = React.createContext(1);
/** 1 = tudo; 0.5 = metade das cascas (multidão, plano aberto) */
export const Capricho = React.createContext(1);
export type OpPelo = { map?: THREE.Texture; c?: string; /** comprimento */ L?: number; /** fios por unidade */ d?: number; /** tufos por unidade e quanto juntam 0..1 */ tufo?: number; junta?: number; /** para onde deita (eixos da malha), 0..1.5 */ cai?: V3; /** foge deste ponto (redemoinho do nariz) e com que força */ foge?: [V3, number]; /** bolas onde o pelo é curto: [centro, raio, quanto sobra 0..1] */ curto?: [V3, number, number][]; /** bolas onde é mais longo: [centro, raio, vezes] */ longo?: [V3, number, number][]; /** cascas */ n?: number; /** cor da raiz (multiplica) e da ponta */ raiz?: string; ponta?: string; /** pelo de velho: fios brancos soltos 0..1 */ grisalho?: number; /** pelo molhado ou lambido */ molhado?: number };
const NB = 8, H = /* glsl */ `
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`;
const cache = new Map<string, THREE.MeshStandardMaterial>(), ids = new WeakMap<object, number>(); let nid = 0; const idDe = (o?: object) => { if (!o) return 0; let i = ids.get(o); if (!i) ids.set(o, (i = ++nid)); return i; };
const V4 = (l: [V3, number, number][] = []) => Array.from({ length: NB }, (_, i) => (l[i] ? new THREE.Vector4(...l[i][0], l[i][1]) : new THREE.Vector4(0, 0, 0, 0))), KS = (l: [V3, number, number][] = []) => Array.from({ length: NB }, (_, i) => l[i]?.[2] ?? 1);
const peloM = (o: OpPelo, S: number, N: number) => {
  const key = `${JSON.stringify({ ...o, map: 0 })}|${idDe(o.map)}|${S.toPrecision(3)}|${N}`; const ja = cache.get(key); if (ja) return ja;
  const g = Math.max(1, S), fino = Math.pow(g, 0.42), L = (o.L ?? 0.05) / Math.pow(g, 0.3), m = new THREE.MeshStandardMaterial({ color: o.c ?? "#ffffff", map: o.map ?? null, roughness: o.molhado ? 0.45 : 0.86, metalness: 0 }); m.alphaToCoverage = true; m.envMapIntensity = 0.35;
  const u = { uS: { value: S }, uN: { value: N }, uL: { value: L }, uD: { value: (o.d ?? 110) * fino }, uT: { value: (o.tufo ?? 11) * fino }, uJ: { value: o.junta ?? 0.5 }, uCai: { value: new THREE.Vector3(...(o.cai ?? [0, -0.5, -0.6])) }, uF: { value: new THREE.Vector4(...(o.foge?.[0] ?? [0, 0, 0]), o.foge?.[1] ?? 0) }, uC: { value: V4(o.curto) }, uCk: { value: KS(o.curto) }, uG: { value: V4(o.longo) }, uGk: { value: KS(o.longo) }, uR: { value: new THREE.Color(o.raiz ?? "#c99a78") }, uP: { value: new THREE.Color(o.ponta ?? "#fff0d2") }, uGr: { value: o.grisalho ?? 0 } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
    s.vertexShader = `uniform float uS, uN, uL; uniform vec3 uCai; uniform vec4 uF; uniform vec4 uC[${NB}]; uniform float uCk[${NB}]; uniform vec4 uG[${NB}]; uniform float uGk[${NB}]; varying vec3 vPd, vNd, vCa; varying float vH, vC;\n` + s.vertexShader.replace("#include <project_vertex>", /* glsl */ `
  { vec3 eS = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)) / uS; vPd = position * eS; vNd = normalize(normal / eS); vH = (float(gl_InstanceID) + .6) / uN; vC = 1.;
    for (int i = 0; i < ${NB}; i++) { if (uC[i].w > 0.) vC *= mix(uCk[i], 1., smoothstep(uC[i].w * .55, uC[i].w * 1.25, distance(vPd, uC[i].xyz))); if (uG[i].w > 0.) vC *= mix(uGk[i], 1., smoothstep(uG[i].w * .3, uG[i].w, distance(vPd, uG[i].xyz))); }
    vec3 d = uCai; if (uF.w > 0.) d += normalize(vPd - uF.xyz + 1e-4) * uF.w; d -= vNd * dot(d, vNd); vCa = d; float h = vH; transformed += (vNd * h * (1. - .28 * h * min(1., length(d))) + d * h * h * .85) * uL * vC / eS; }
  #include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nuniform float uD, uT, uJ, uGr, uL; uniform vec3 uR, uP; varying vec3 vPd, vNd, vCa; varying float vH, vC;${H}`).replace("#include <map_fragment>", /* glsl */ `#include <map_fragment>
  { if (vC < .04 && vH > .1) discard; vec3 n = normalize(vNd), dc = vCa - n * dot(vCa, n); float ld = length(dc); dc = ld > .05 ? dc / ld : vec3(0.); vec3 pt = vPd - dc * dot(vPd, dc) * .0, qt = pt * uT, b0 = floor(qt - .5), cM = vec3(0.); float bd = 9.;
    for (int i = 0; i < 8; i++) { vec3 c = b0 + vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)), k = c + .18 + .64 * h33(c); vec3 v = qt - k; v -= n * dot(v, n); v -= dc * dot(v, dc) * .58; float e = dot(v, v) + .35 * pow(dot(qt - k, n), 2.); if (e < bd) { bd = e; cM = k; } }
    vec3 hc = h33(floor(cM) + 7.), v = qt - cM; v -= n * dot(v, n); float r0 = hc.z; float J = uJ * (.55 + .8 * hc.x) * vH, k = J / max(.08, 1. - J); vec3 p = vPd + v / uT * k; float tL = .74 + .34 * hc.y; // o tufo: fios que se juntam na ponta
    { vec3 ve = v - dc * dot(v, dc) * .58; if (length(ve) * (1. + k) > .98 + .25 * r0 && vH > .3) discard; }
    vec3 q = p * uD, id = floor(q), r = h33(id + 3.1), dv = fract(q) - .5 - (r - .5) * .55; dv -= n * dot(dv, n); float len = tL * (.62 + .42 * r.x), hh = vH / len, w = fwidth(q.x) + fwidth(q.y) + fwidth(q.z), raio = mix(.74, .10, pow(clamp(hh, 0., 1.), 1.4)); float longe = smoothstep(.7, 2.2, w), a = smoothstep(raio + .5 * min(w, .5), raio - .5 * min(w, .5), length(dv)); a = mix(a, clamp(1.35 - 1.25 * hh, 0., 1.), longe);
    if (vH < .07) a = 1.; if (hh > 1.) a = 0.; if (a < .06) discard;
    vec3 cor = diffuseColor.rgb; float cl = dot(cor, vec3(.3, .59, .11)); cor *= mix(uR, vec3(1.), smoothstep(-.05, .62, vH + (1. - vC) * .5)); cor *= .84 + .30 * r.y + .14 * (hc.z - .5); cor = mix(cor, cor * mix(vec3(1.), uP, .25) * 1.16, pow(vH, 2.) * (.35 + .65 * r.z)); if (r.y < uGr * .5) cor = mix(cor, vec3(.96, .92, .86), .75);
    diffuseColor.rgb = cor; diffuseColor.a = a; }`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n { vec3 rj = h33(floor(vPd * uT * 2.3) + 1.7) - .5; normal = normalize(normal + rj * .42 * (1. - .4 * vH)); }")
      .replace("#include <opaque_fragment>", "{ float bz = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.6); outgoingLight += diffuseColor.rgb * diffuseColor.rgb * bz * vH * .32; outgoingLight *= mix(.74, 1., smoothstep(0., .5, vH + (1. - vC) * .6)); }\n#include <opaque_fragment>"); };
  m.customProgramCacheKey = () => "pelo1"; amacia(m, "pelo"); cache.set(key, m); return m; };
const I4 = new THREE.Matrix4();
export const Pelo: React.FC<OpPelo & { geo: THREE.BufferGeometry; p?: V3; r?: V3; q?: THREE.Quaternion; s?: V3 | number; sh?: boolean }> = ({ geo, p, r, q, s = 1, sh = true, n = 26, ...o }) => { const S = React.useContext(Escala), K = React.useContext(Capricho), N = Math.max(6, Math.round(n * K)), M = peloM(o, S, N);
  const I = React.useMemo(() => { const i = new THREE.InstancedMesh(geo, M, N); for (let k = 0; k < N; k++) i.setMatrixAt(k, I4); i.frustumCulled = false; i.receiveShadow = true; i.castShadow = false; return i; }, [geo, M, N]);
  return <group position={p ?? [0, 0, 0]} scale={s as any} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })}><primitive object={I} />{sh ? <mesh geometry={geo} material={SOMBRA_SO} castShadow /> : null}</group>; };
/** só projeta sombra: não aparece */
const SOMBRA_SO = (() => { const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); return m; })();
