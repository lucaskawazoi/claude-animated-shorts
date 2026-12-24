// O PELO (arte 2): camadas finas da mesma forma, uma por cima da outra, com fio desenhado no sombreador. Serve para qualquer geometria: cabeça, corpo, tubo, monstro.
//   <Pelo geo={C.g} map={desenho} L={0.07} al={(az, el) => 1} />        L = comprimento do fio na escala do bicho (s = 1) · al = quanto cada lugar tem (0 = pelado, 1 = cheio)
// De longe as camadas somem sozinhas (menos de 1 pixel de fio = só a base). Uma chamada de desenho por parte. O tamanho do bicho vem do contexto `Traco`, como o contorno.
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { V3 } from "../../v4/num";
import { Traco } from "../../v4/malha";
import { amacia } from "../materia";

export type PeloP = { geo: THREE.BufferGeometry; c?: string; map?: THREE.Texture; p?: V3; r?: V3; q?: THREE.Quaternion; s?: V3 | number;
  /** comprimento do fio (bicho com s = 1) */ L?: number; /** camadas (de perto) */ n?: number; /** fios por unidade */ d?: number; /** direção em que o pelo assenta (eixos da parte) e quanto */ pente?: V3; pe?: number; /** quanto pende com o peso */ cai?: number;
  /** mechas por unidade, e quanto os fios delas se juntam na ponta 0..1 */ tufo?: number; junta?: number; /** cor da raiz (multiplica) */ raiz?: string; /** 0..1: enrola (lã) */ la?: number; /** tubo que dobra: [raio, comprimento] em repouso, para o fio não escorregar */ tubo?: [number, number];
  /** 0..1 por lugar, só em geometria de esfera (cabeça, corpo) */ al?: (az: number, el: number) => number; /** nome da máscara `al`, para guardar */ alk?: string; /** luz que vaza na borda */ halo?: number; /** ponta mais clara (+) ou mais escura (−) */ ponta?: number; sh?: boolean };

const guarda = new WeakMap<THREE.BufferGeometry, Map<string, THREE.InstancedBufferGeometry>>();
/** a mesma forma, com o comprimento do fio por vértice */
const comFio = (g: THREE.BufferGeometry, n: number, al?: PeloP["al"], alk = "") => { let m = guarda.get(g); if (!m) guarda.set(g, (m = new Map())); const k = `${n}|${al ? alk || al.toString().length : "-"}`; let i = m.get(k); if (i) return i;
  i = new THREE.InstancedBufferGeometry(); for (const a of Object.keys(g.attributes)) i.setAttribute(a, g.attributes[a]); if (g.index) i.setIndex(g.index); const N = g.attributes.position.count, L = new Float32Array(N).fill(1), u = g.attributes.uv;
  if (al && u) for (let j = 0; j < N; j++) { const f = u.getX(j) * 2 * Math.PI; L[j] = al(Math.atan2(-Math.cos(f), Math.sin(f)), Math.PI * (u.getY(j) - 0.5)); }
  i.setAttribute("aL", new THREE.BufferAttribute(L, 1)); if (!g.boundingSphere) g.computeBoundingSphere(); i.boundingSphere = g.boundingSphere; i.instanceCount = n; m.set(k, i); return i; };

const VP = /* glsl */ `attribute float aL; uniform float uL, uN, uPe, uCa; uniform vec3 uE, uPt; uniform vec2 uTb; varying vec3 vPr, vNr; varying float vH, vPx, vAl;\n`;
const VC = /* glsl */ `#include <project_vertex>
  { vec3 nW = normalize(inverseTransformDirection(transformedNormal, viewMatrix)); vec4 wP = modelMatrix * vec4(transformed, 1.); float lW = uL * aL, i = float(gl_InstanceID);
    vPx = lW * projectionMatrix[1][1] * 540. / max(.02, -mvPosition.z); float at = clamp(ceil(vPx * .8), 0., uN - 1.); vH = at > 0. ? i / at : 0.; vAl = aL;
    vec3 pW = mat3(modelMatrix) * uPt; pW /= length(pW) + 1e-6; pW -= nW * dot(pW, nW); vec3 gW = vec3(0., -1., 0.); gW -= nW * dot(gW, nW); vec3 b = pW * uPe + gW * uCa; float B = min(1., length(b));
    wP.xyz += lW * (nW * vH * (1. - .45 * B * vH) + b * vH * vH); mvPosition = viewMatrix * wP; gl_Position = projectionMatrix * mvPosition; if (i > at + .5 || (i > .5 && aL < .02)) gl_Position = vec4(2., 2., 2., 1.);
    vPr = uTb.y > 0. ? vec3(cos(uv.x * 6.2831853) * uTb.x, uv.y * uTb.y, sin(uv.x * 6.2831853) * uTb.x) : position * uE; vNr = uTb.y > 0. ? vec3(cos(uv.x * 6.2831853), 0., sin(uv.x * 6.2831853)) : normalize(normal / uE); }`;
const FP = /* glsl */ `varying vec3 vPr, vNr; varying float vH, vPx, vAl; uniform float uD, uTu, uJ, uLa, uHa, uPo; uniform vec3 uR; float gS_;
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }\n`;
// o desenho do fio e da mecha é do TP13 (família cachorro); aqui a mecha também enrola (lã) e a base fica lisa onde não há fio
const FC = /* glsl */ `#include <color_fragment>
  { float C = clamp(vAl, 0., 1.), fundo = smoothstep(1., 6., vPx); if (vAl < .03 && vH > .01) discard; vec3 n = normalize(vNr), qt = vPr * uTu, b0 = floor(qt - .5), cM = vec3(0.); float bd = 9.;
    for (int i = 0; i < 8; i++) { vec3 c = b0 + vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)), k = c + .18 + .64 * h33(c); vec3 v = qt - k; v -= n * dot(v, n); float e = dot(v, v) + .35 * pow(dot(qt - k, n), 2.); if (e < bd) { bd = e; cM = k; } }
    vec3 hc = h33(floor(cM) + 7.), v = qt - cM; v -= n * dot(v, n); float J = uJ * (.55 + .8 * hc.x) * vH, k = J / max(.08, 1. - J); vec3 p = vPr + v / uTu * k; float tL = .74 + .34 * hc.y;
    if (uLa > 0.) { float g = vH * 7.5 + hc.z * 6.28, r = uLa / uTu * (.10 + .30 * vH); vec3 t1 = normalize(cross(n, vec3(.31, .9, .17))), t2 = cross(n, t1); p += (t1 * cos(g) + t2 * sin(g)) * r; }
    if (length(v) * (1. + k) > .92 && vH > .22) discard;
    vec3 q = p * uD, id = floor(q), r = h33(id + 3.1), dv = fract(q) - .5 - (r - .5) * .55; dv -= n * dot(dv, n); float len = tL * (.62 + .42 * r.x), hh = vH / len, w = fwidth(q.x) + fwidth(q.y) + fwidth(q.z), raio = mix(.62, .06, clamp(hh, 0., 1.)); float longe = smoothstep(.7, 2.2, w), a = smoothstep(raio + .5 * min(w, .5), raio - .5 * min(w, .5), length(dv)); a = mix(a, clamp(1.35 - 1.25 * hh, 0., 1.), longe);
    if (vH < .001) a = 1.; else if (hh > 1. || a < .06) discard;
    vec3 cor = diffuseColor.rgb; float so = smoothstep(-.05, .62, vH + (1. - C) * .5); vec3 rz = mix(uR, vec3(1.), .45 * smoothstep(.45, .95, dot(cor, vec3(.3, .59, .11)))); cor *= mix(vec3(1.), mix(rz, vec3(1.), so) * (.80 + .34 * mix(.5, r.y, (1. - longe) * smoothstep(.05, .4, vH)) + .10 * (hc.z - .5) * smoothstep(.0, .3, vH)), fundo * smoothstep(.02, .2, C)); cor = mix(cor, uPo > 0. ? vec3(1., .97, .92) : cor * .4, abs(uPo) * pow(vH, 2.2) * (.35 + .65 * r.z) * fundo);
    gS_ = mix(1., mix(mix(.55, .92, dot(uR, vec3(.3, .59, .11))), 1., smoothstep(0., .55, vH + (1. - C) * .6)), fundo * smoothstep(.02, .2, C)); diffuseColor.rgb = cor; diffuseColor.a = a; }`;
const mats = new Map<string, THREE.MeshStandardMaterial>();
const sig = (x: number) => Number(x.toPrecision(2));
const pelM = (x: { c: string; map?: THREE.Texture; L: number; n: number; d: number; E: V3; pt: V3; pe: number; cai: number; tufo: number; la: number; tb: [number, number]; halo: number; ponta: number; junta: number; raiz: string }) => { const k = JSON.stringify({ ...x, map: x.map?.uuid }); let m = mats.get(k); if (m) return m;
  m = new THREE.MeshStandardMaterial({ color: x.c, map: x.map ?? null, roughness: 1, metalness: 0, alphaToCoverage: true }); const u = { uL: { value: x.L }, uN: { value: x.n }, uPe: { value: x.pe }, uCa: { value: x.cai }, uE: { value: new THREE.Vector3(...x.E) }, uPt: { value: new THREE.Vector3(...x.pt) }, uTb: { value: new THREE.Vector2(...x.tb) }, uD: { value: x.d }, uTu: { value: x.tufo }, uJ: { value: x.junta }, uR: { value: new THREE.Color(x.raiz) }, uLa: { value: x.la }, uHa: { value: x.halo }, uPo: { value: x.ponta } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = VP + s.vertexShader.replace("#include <project_vertex>", VC); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${FP}`).replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(.42, 1., smoothstep(.03, .3, vAl));").replace("#include <color_fragment>", FC)
    .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n normal = normalize(normal + .42 * (1. - .4 * vH) * smoothstep(.02, .3, vAl) * (.5 * sin(vPr.yzx * uTu * 4.3 + 1.9 * sin(vPr.zxy * uTu * 3.1 + vPr.yzx * uTu * 1.7))));")
    .replace("#include <opaque_fragment>", "{ float bo = pow(1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), 2.2); outgoingLight += diffuseColor.rgb * bo * uHa * (.35 + .65 * vH); outgoingLight *= gS_; }\n#include <opaque_fragment>"); };
  m.customProgramCacheKey = () => "pelo2"; amacia(m, "pelo"); mats.set(k, m); return m; };
/** só a base faz sombra */
const SOM = (() => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n if (gl_InstanceID > 0) gl_Position = vec4(2., 2., 2., 1.);"); }; m.customProgramCacheKey = () => "pelo-sombra"; return m; })();
/** o fio usa a transparência só para suavizar a borda; no fim do quadro esta tela põe a opacidade de volta em 1 (senão o fundo da página aparece no pelo) */
const sela = () => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.ZeroFactor, vertexShader: "void main() { gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: "void main() { gl_FragColor = vec4(1.); }" })); m.frustumCulled = false; m.renderOrder = 1e6; m.name = "sela-alfa"; return m; };
const O3: V3 = [0, 0, 0];
export const Pelo: React.FC<PeloP> = ({ geo, c = "#ffffff", map, p = O3, r, q, s = 1, L = 0.06, n = 22, d = 110, pente = [0, -1, 0], pe = 0.35, cai = 0.15, tufo = 11, junta = 0.5, raiz = "#77687c", la = 0, tubo, al, alk, halo = 0.35, ponta = 0, sh = true }) => {
  const sA = React.useContext(Traco) / 0.017, scene = useThree((k) => k.scene), S: V3 = typeof s === "number" ? [s, s, s] : s; if (!scene.getObjectByName("sela-alfa")) scene.add(sela());
  const G = comFio(geo, n, al, alk), M = pelM({ c, map, L: sig(L * sA), n, d, E: S.map(sig) as V3, pt: pente, pe, cai, tufo, junta, raiz, la, tb: tubo ?? [0, 0], halo, ponta });
  return <group position={p} scale={S} {...(q ? { quaternion: q } : { rotation: r ?? O3 })}><mesh geometry={G} material={M} castShadow={sh} receiveShadow customDepthMaterial={SOM} /></group>; };
