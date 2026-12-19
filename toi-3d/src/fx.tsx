// Borrão de movimento barato num passe só: cada pixel é a média de 16 amostras ao longo de um vetor
// v(uv) = dir + (uv − centro) · zoom. dir ≠ 0 = chicote lateral (câmera girando); zoom ≠ 0 = mergulho/avanço (raios a partir
// do centro). Determinístico (não depende de quadros anteriores), então qualquer quadro renderiza sozinho, em qualquer ordem.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Effect, EffectAttribute } from "postprocessing";

const frag = /* glsl */ `
uniform vec2 dir;
uniform float zoom;
uniform vec2 center;
uniform float ca;
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 v = dir + (uv - center) * zoom;
  if (dot(v, v) < 1e-9 && ca < 1e-5) { outputColor = inputColor; return; }
  vec2 c = (uv - center) * ca;
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 16; i++) {
    float t = float(i) / 15.0 - 0.5;
    vec2 p = uv + v * t;
    vec4 g = texture2D(inputBuffer, clamp(p, 0.001, 0.999));
    if (ca > 1e-5) { g.r = texture2D(inputBuffer, clamp(p + c, 0.001, 0.999)).r; g.b = texture2D(inputBuffer, clamp(p - c, 0.001, 0.999)).b; }
    acc += g;
  }
  outputColor = acc / 16.0;
}`;

class MotionBlurEffect extends Effect {
  constructor() {
    super("MotionBlurEffect", frag, {
      attributes: EffectAttribute.CONVOLUTION,
      uniforms: new Map<string, THREE.Uniform>([
        ["dir", new THREE.Uniform(new THREE.Vector2(0, 0))],
        ["zoom", new THREE.Uniform(0)],
        ["center", new THREE.Uniform(new THREE.Vector2(0.5, 0.5))],
        ["ca", new THREE.Uniform(0)],
      ]),
    });
  }
}

/** ca = aberração cromática radial (vermelho para fora, azul para dentro), como nos cortes do TOI */
export const MotionBlur: React.FC<{ dir?: [number, number]; zoom?: number; center?: [number, number]; ca?: number }> = ({ dir = [0, 0], zoom = 0, center = [0.5, 0.5], ca = 0 }) => {
  const fx = useMemo(() => new MotionBlurEffect(), []);
  (fx.uniforms.get("dir")!.value as THREE.Vector2).set(dir[0], dir[1]);
  fx.uniforms.get("zoom")!.value = zoom;
  fx.uniforms.get("ca")!.value = ca;
  (fx.uniforms.get("center")!.value as THREE.Vector2).set(center[0], center[1]);
  return <primitive object={fx} dispose={null} />;
};
