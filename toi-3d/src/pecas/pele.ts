// A PELE na arte 2: papel com sangue por baixo. A luz atravessa a borda da sombra (pêssego), a sombra é lilás quente, o papel tem fibra de perto, a beira pega um fio de luz do céu.
// Continua branca, continua brinquedo. Quem chama é o `toonM` quando a matéria é "skin" (malha.tsx). Também serve ao cabelo: `vesteCabelo`.
import * as THREE from "three";
export const RUIDO = /* glsl */ `
float hP(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float nP(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hP(i), hP(i + vec3(1,0,0)), f.x), mix(hP(i + vec3(0,1,0)), hP(i + vec3(1,1,0)), f.x), f.y), mix(mix(hP(i + vec3(0,0,1)), hP(i + vec3(1,0,1)), f.x), mix(hP(i + vec3(0,1,1)), hP(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const liga = (m: THREE.Material, chave: string, meio: string, fim: string) => { const antes = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m); m.onBeforeCompile = (s, r) => { antes?.call(m, s, r);
  s.vertexShader = "varying vec3 vPP;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vPP = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vPP;\n${RUIDO}`).replace("#include <map_fragment>", `#include <map_fragment>\n${meio}`).replace("#include <opaque_fragment>", `${fim}\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => `${chave}|${k0 ? k0() : ""}`; };
/** `vPP` está em metros: a fibra do papel tem o mesmo tamanho na mão, no nariz e na cabeça. Some de longe sozinha */
export const vestePele = <M extends THREE.Material>(m: M): M => { liga(m, "pele2", /* glsl */ `
  float pxP = length(fwidth(vPP)), pertoP = 1. - smoothstep(.0012, .0042, pxP), fiP = 0.;
  if (pertoP > .01) fiP = (nP(vPP * vec3(900., 260., 700.)) * .55 + nP(vPP.zxy * vec3(420., 1200., 380.)) * .45 - .5) * pertoP;
  float nuP = nP(vPP * 26.) - .5; diffuseColor.rgb *= 1. + .055 * fiP; diffuseColor.rgb *= mix(vec3(1.), vec3(1.0, .972, .968), clamp(.5 + nuP, 0., 1.));`, /* glsl */ `
  { vec3 ldP = vec3(-.45, .72, .53);
    #if NUM_DIR_LIGHTS > 0
    ldP = directionalLights[0].direction;
    #endif
    float nlP = dot(normal, ldP), foP = smoothstep(-.62, .52, nlP), coP = smoothstep(-.02, -.9, normal.y); // forma: a luz dá a volta, a beira da sombra é pêssego, o fundo é lilás
    vec3 soP = mix(vec3(.775, .715, .85), vec3(1.), foP); outgoingLight *= soP; outgoingLight *= mix(vec3(1.), vec3(1.045, .945, .915), exp(-pow((foP - .60) / .20, 2.)) * .9); outgoingLight *= 1.07 - .07 * coP;
    float ndP = clamp(dot(normalize(vViewPosition), normal), 0., 1.); outgoingLight += vec3(.80, .86, 1.) * diffuseColor.rgb * pow(1. - ndP, 3.) * .13 * (.35 + .65 * (1. - foP));
    outgoingLight += diffuseColor.rgb * vec3(1., .97, .9) * pow(clamp(dot(normal, normalize(ldP + normalize(vViewPosition))), 0., 1.), 22.) * .06;
  }`); return m; };
