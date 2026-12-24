// CABELO na arte 2: fio que se vê de perto, faixa de brilho que anda com a luz (anel de cabelo), raiz mais escura e ponta mais clara. O fio corre no sentido `v` do UV: tubo, mecha, domo e bola já servem.
// `cabeloM(cor)` = cabelo liso de cor, para peça sem desenho. `cabelo2(material, cor)` = põe o brilho por cima de um cabelo que já tem desenho próprio (herói, mãe, Gil…). Sem a chave, devolvem o de sempre.
import React from "react";
import * as THREE from "three";
import { arte2 } from "./arte";
import { RUIDO } from "./pele";
/** luz colorida e forte (quarto de noite) pintava todo cabelo escuro de azul vivo (TP4, 24/12): `CABELO` = [exposição, quanto o cabelo guarda a própria cor 0..1]. A `Tela` volta a [1, 0]; quem ilumina a cena acerta, como a `PELE` */
export const CABELO = { value: new THREE.Vector2(1, 0) };
/** cor do cabelo em volta: peça desta cor, sem material próprio, vira cabelo sozinha (ver `TM`) */
export const Fio = React.createContext<string | null>(null);
const veste = (m: THREE.MeshToonMaterial, cor: string, fio: number, forca: number, ch: string) => { const antes = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m), b = new THREE.Color(cor), l = 0.3 * b.r + 0.5 * b.g + 0.2 * b.b, luz = b.clone().lerp(new THREE.Color("#ffffff"), l > 0.5 ? 0.7 : 0.2).multiplyScalar(l > 0.5 ? 1 : 1.5), u = { cLz: { value: luz }, fK: { value: fio }, fB: { value: forca }, uCab: CABELO };
  m.onBeforeCompile = (s, r) => { antes?.call(m, s, r); Object.assign(s.uniforms, u);
    s.vertexShader = "varying vec2 vUF; varying vec3 vTF;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vUF = uv; vec3 nF = normalize(normal), eF = abs(nF.y) > .985 ? vec3(0., 0., 1.) : vec3(0., 1., 0.); vTF = normalMatrix * normalize(eF - nF * dot(nF, eF));");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vUF; varying vec3 vTF; uniform vec3 cLz; uniform float fK, fB; uniform vec2 uCab;\n${RUIDO}`)
      .replace("#include <map_fragment>", `#include <map_fragment>\n float aF = vUF.x * 6.2831853, pxF = fwidth(vUF.x); vec3 pF = vec3(cos(aF), sin(aF), 0.); float f1 = nP(pF * 34. + vec3(0., 0., vUF.y * 1.6)), f2 = nP(pF * 11. + vec3(3., 0., vUF.y * 1.1)); f1 = mix(.5, f1, 1. - smoothstep(.004, .016, pxF)); if (fK < .001) { f1 = .5; f2 = .5; } float raF = smoothstep(.1, .95, vUF.y);
      diffuseColor.rgb *= 1. + fK * ((f1 - .5) * .62 + (f2 - .5) * .46);`)
      .replace("#include <opaque_fragment>", `{ vec3 ldF = vec3(-.45, .72, .53), vF = normalize(vViewPosition);
        #if NUM_DIR_LIGHTS > 0
        ldF = directionalLights[0].direction;
        #endif
        vec3 tF = normalize(vTF - normal * dot(vTF, normal) + normal * (f1 - .5) * .34 + normal * (f2 - .5) * .22), hF = normalize(normalize(ldF + vec3(0., .55, .35)) + vF); float th = dot(tF, hF), s1 = pow(max(0., 1. - th * th), 34.), s2 = pow(max(0., 1. - th * th), 7.), nl = smoothstep(-.35, .5, dot(normal, ldF));
        outgoingLight *= mix(.80, 1.04, smoothstep(-.7, .6, dot(normal, ldF))); outgoingLight += cLz * fB * nl * (s1 * .34 * smoothstep(.3, .75, f1) + s2 * .05); outgoingLight += cLz * pow(1. - clamp(dot(vF, normal), 0., 1.), 3.2) * .10 * fB;
        const vec3 lF = vec3(.3, .5, .2); outgoingLight = mix(outgoingLight, diffuseColor.rgb / max(dot(diffuseColor.rgb, lF), .02) * dot(outgoingLight, lF), uCab.y) * uCab.x; }
      #include <opaque_fragment>`); }; m.customProgramCacheKey = () => `${ch}|${k0 ? k0() : ""}`; return m; };
const lisos = new Map<string, THREE.Material>(), feitos = new WeakMap<THREE.Material, THREE.Material>();
export const vesteCabelo = (m: THREE.MeshToonMaterial, cor: string) => veste(m, cor, 1, 1, "cab2");
/** guardado por cor; `base` cria o toon (vem de `malha.tsx`, para não importar em círculo) */
export const cabeloM = (cor: string, base: () => THREE.MeshToonMaterial): THREE.Material => { let m = lisos.get(cor); if (!m) lisos.set(cor, (m = vesteCabelo(base(), cor))); return m; };
/** `fio` 0 = só o brilho, para desenho que já corre de lado (o caracol da franja dele) */
export const cabelo2 = <M extends THREE.Material>(m: M, cor: string, fio = 0.25): M => { if (!arte2()) return m; let n = feitos.get(m); if (!n) { const o = m as unknown as THREE.MeshToonMaterial, c = o.clone(); c.onBeforeCompile = o.onBeforeCompile; c.customProgramCacheKey = o.customProgramCacheKey.bind(o); feitos.set(m, (n = veste(c, cor, fio, 0.62, "cabd"))); } return n as unknown as M; };
