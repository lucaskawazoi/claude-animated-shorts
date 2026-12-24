// A noite na rua: halo em volta de cada lâmpada e poça de luz no chão embaixo dela. Só existe quando escurece.
import React from "react";
import * as THREE from "three";
import { V3 } from "../v4/num";
import { LAMPADAS, VITRINES } from "./quarteirao";
import { UC } from "./materia";
import { arte2 } from "../pecas/arte";
import { acendePerto } from "../pecas/rua/materia-rua";
let G: { halo: THREE.InstancedMesh; poca: THREE.InstancedMesh } | undefined; const N0 = 900;
const mat = (deitado: boolean) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uNoite: UC.uNoite, uAcesa: UC.uAcesa } as unknown as Record<string, THREE.IUniform>, vertexShader: `uniform float uNoite; varying vec2 v; varying float s, lj; void main() { lj = 1.; v = position.xy * 2.; vec3 c = instanceMatrix[3].xyz; s = fract(sin(dot(c.xz, vec2(12.98, 78.2))) * 43758.5); c = (modelMatrix * vec4(c, 1.)).xyz; ${deitado ? "vec4 p = viewMatrix * vec4(c + vec3(position.x, 0., position.y) * 11., 1.);" : "vec4 p = viewMatrix * vec4(c, 1.); float D = -p.z; lj = 1. + 2.6 * smoothstep(120., 520., D) * (1. - uNoite); p.xy += position.xy * max(5.2, D * .016 * (1. - .5 * uNoite)); p.z += .35;"} gl_Position = projectionMatrix * p; }`, fragmentShader: `varying vec2 v; varying float s, lj; uniform float uNoite, uAcesa; void main() { float d = length(v), a = ${deitado ? "pow(max(0., 1. - d), 1.6) * .42" : "exp(-d * d * 9.) * .55 + exp(-d * d * 60.) * .5"} * smoothstep(1., .9, d); gl_FragColor = vec4(vec3(1., .72, .36) * a * lj * uNoite * smoothstep(uAcesa * 1.6 + .05, uAcesa * 1.6 - .05, .05 + .3 * s), 1.); }` });
export const LuzDeRua: React.FC<{ cam: V3; noite: number }> = ({ cam, noite }) => { if (noite < 0.02 || !LAMPADAS.length) return null; const a2 = arte2(); if (a2) acendePerto(LAMPADAS, VITRINES, cam);
  if (!G) { const n = Math.min(N0, LAMPADAS.length), halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat(false), n), poca = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat(true), n), M4 = new THREE.Matrix4(); LAMPADAS.slice(0, n).forEach(([x, y, z, chao = y - 5.28], i) => { halo.setMatrixAt(i, M4.makeTranslation(x, y, z)); poca.setMatrixAt(i, M4.makeTranslation(x, chao, z)); }); halo.frustumCulled = poca.frustumCulled = false; halo.renderOrder = 6; poca.renderOrder = 5; G = { halo, poca }; }
  return <>{a2 ? null : <primitive object={G.poca} dispose={null} />}<primitive object={G.halo} dispose={null} /></>; };
