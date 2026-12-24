// A MATÉRIA DO GIGANTE (arte 2): o mesmo moletom do menino, 60 vezes maior. O ponto do tricô tem um palmo, o fio é corda, o musgo mora nos vãos.
// Tudo em metros da ROUPA (por UV): quando ele encolhe, a trama encolhe junto. A trama só aparece perto (some sozinha quando um ponto cabe num pixel); de longe o pano é calmo.
import * as THREE from "three";
import { Materia, OpM, mat, tx } from "../pecas/materia";
import { toonM } from "../v4/malha";

/** 1 = 78 m. Quem encolhe o gigante acerta isto antes de desenhar: peça sem UV mede a matéria no mundo e precisa saber */
export const ESCG = { value: 1 };
/** metros do gigante → unidades do boneco */
export const U = 1 / 33.6;

const GL = /* glsl */ `
uniform float uEscG; uniform vec4 uG; uniform sampler2D tMg; float gHG, gWG, gPxG, gMuG; vec2 gDG;
float hG(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vG(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hG(i), hG(i + vec2(1, 0)), f.x), mix(hG(i + vec2(0, 1)), hG(i + vec2(1, 1)), f.x), f.y); }
vec3 relevoG(vec3 n, vec3 pos, vec2 dH, float fd) { vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * fd; vec3 g = sign(det) * (dH.x * r1 + dH.y * r2); return normalize(abs(det) * n - g + 1e-9); }`;
/** cada trama: altura 0..1 no ponto `p` (metros); `id` = qual ponto é, para cada um ter o seu tom */
const TRAMA = {
  // tricô: colunas de V, duas pernas gordas que se encontram embaixo; o fio é torcido
  trico: /* glsl */ `float tramaG(vec2 p, out vec2 id) { float x = p.x / uG.x, co = floor(x), u = fract(x) - .5, s = u < 0. ? -1. : 1., a = abs(u) * 2.; float y = p.y / uG.y - a * 1.05 + .10 * vG(vec2(co * 3.7, p.y * .7)), fi = floor(y), v = fract(y); id = vec2(co * 2. + step(0., u), fi); float l = 1. - pow(abs(a - .52) / .5, 2.4); float h = sqrt(max(l, 0.)) * (.42 + .58 * pow(sin(3.14159 * v), .55)); return h + .07 * sin((v * 2.6 + a * 2.2) * 6.2832) * h; }`,
  // lona: um por cima, um por baixo
  lona: /* glsl */ `float tramaG(vec2 p, out vec2 id) { vec2 q = p / uG.xy, i = floor(q), f = fract(q) - .5; float k = mod(i.x + i.y, 2.); float a = k < .5 ? f.x : f.y, b = k < .5 ? f.y : f.x; id = i + k * 31.; float l = sqrt(max(0., 1. - pow(abs(a) * 2.05, 2.))); return l * (.55 + .45 * cos(b * 3.14159)) * (.94 + .06 * sin((a * 1.4 + b * 3.) * 6.2832)); }`,
  // sarja: cordas em diagonal que passam por cima de três
  sarja: /* glsl */ `float tramaG(vec2 p, out vec2 id) { float q = p.x / uG.x + p.y / uG.x * .62, c = floor(q), a = fract(q) - .5, y = p.y / uG.y + c * .37, fi = floor(y), b = fract(y) - .5; id = vec2(c, fi); return sqrt(max(0., 1. - pow(abs(a) * 2.02, 2.))) * (.66 + .34 * sqrt(max(0., 1. - pow(abs(b) * 1.98, 4.)))) * (.95 + .05 * sin((b * 4. + a * 2.) * 6.2832)); }`,
  // cabelo: x atravessa os fios, y corre com eles; mechas grandes por baixo
  cabelo: /* glsl */ `float tramaG(vec2 p, out vec2 id) { float w = .55 * vG(vec2(p.x * .35, p.y * .16)) + .12 * vG(vec2(p.x * 1.7, p.y * .5)), x = p.x + w; float q = x / uG.x, c = floor(q), a = fract(q) - .5; id = vec2(c, floor(p.y / uG.y + hG(vec2(c, 3.)) * 9.)); float m = x / (uG.x * 7.3), am = fract(m) - .5; return sqrt(max(0., 1. - pow(abs(a) * 2., 2.))) * .5 * (.6 + .4 * hG(vec2(c, 1.))) + .5 * sqrt(max(0., 1. - pow(abs(am) * 2., 2.))); }`,
  // borracha velha: pele rachada em placas
  racha: /* glsl */ `float tramaG(vec2 p, out vec2 id) { vec2 q = p / uG.xy, i = floor(q), f = fract(q); float d1 = 9., d2 = 9.; id = i; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = vec2(hG(i + g), hG(i + g + 57.)); float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d; } float gr = smoothstep(.56, .80, vG(p * .21 + 4.)); return mix(1., smoothstep(.0, .030, d2 - d1), gr); }`,
};
export type Trama = keyof typeof TRAMA;
export type PanoG = { t: Trama; cor?: string; map?: THREE.Texture; /** metros do gigante que o UV cobre */ uv: [number, number]; /** tamanho do ponto, em metros */ pto: [number, number]; /** altura do ponto, em metros */ alto?: number; /** 0..1 */ musgo?: number; sem?: number; nome?: Materia; o?: OpM; lado?: THREE.Side; /** troca u por v (os fios correm em volta) */ vira?: boolean; /** cor do vão */ vao?: string; /** cor clara dos fios que pegaram sol */ claro?: string; /** contraste da trama, 0..1 */ forca?: number; /** luz própria: o resto do elenco é toon, que não apaga na sombra */ luz?: number };
const feitos = new Map<string, THREE.MeshPhysicalMaterial>(), ids = new WeakMap<object, number>(); let nid = 0;
const idDe = (o?: object) => { if (!o) return 0; let i = ids.get(o); if (!i) ids.set(o, (i = ++nid)); return i; };
export const panoG = (q: PanoG): THREE.MeshPhysicalMaterial => { const key = JSON.stringify({ ...q, map: idDe(q.map) }); const ja = feitos.get(key); if (ja) return ja;
  const cabelo = q.t === "cabelo", cor = q.cor ?? "#ffffff", m = mat(q.nome ?? "moletom", q.map ? "#ffffff" : cor, { gasto: 0, mancha: 0, m: 1.3, cf: 0.35, nf: 0.5, ...(q.map ? { map: q.map } : {}), uv: q.uv, sem: 700 + feitos.size, lado: q.lado, ...q.o }).clone() as THREE.MeshPhysicalMaterial, molde = mat(q.nome ?? "moletom", q.map ? "#ffffff" : cor, { gasto: 0, mancha: 0, m: 1.3, cf: 0.35, nf: 0.5, ...(q.map ? { map: q.map } : {}), uv: q.uv, sem: 700 + feitos.size, lado: q.lado, ...q.o });
  m.sheen = Math.min(m.sheen, 0.3); m.sheenRoughness = 0.75; if (q.map) m.sheenColor.set("#8f8aa8"); if (cabelo) m.sheen = 0;
  const u = { uEscG: ESCG, uG: { value: new THREE.Vector4(q.pto[0], q.pto[1], q.alto ?? 0.035, q.musgo ?? 0) }, uVao: { value: new THREE.Color(q.vao ?? "#07322e") }, uCla: { value: new THREE.Color(q.claro ?? "#9ff0de") }, uFo: { value: new THREE.Vector2(q.forca ?? 0.85, q.luz ?? 0.12) }, tMg: { value: tx("marcas") } };
  m.onBeforeCompile = (s, r) => { molde.onBeforeCompile(s, r); Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace("void main() {", `${GL}\nuniform vec3 uVao, uCla; uniform vec2 uFo;\n${TRAMA[q.t]}\nvoid main() {`).replace("#include <alphamap_fragment>", /* glsl */ `{
  vec2 p = (vUvP * uVm)${q.vira ? ".yx" : ""}, dx = dFdx(p), dy = dFdy(p), id, i2; if (dot(dx, dx) > 1e3) dx = vec2(0.); if (dot(dy, dy) > 1e3) dy = vec2(0.); // emenda do UV
  float px = max(length(dx), length(dy)), k = min(uG.x, uG.y); gPxG = px; gWG = 1. - smoothstep(k * .17, k * .42, px); gHG = tramaG(p, id); float t = hG(id * 1.37 + 5.), mar = texture2D(tMg, p / 17.).b, nu = texture2D(tMg, p / 5.3 + .37).b;
  vec3 c0 = diffuseColor.rgb; float fib = px < .012 ? (vG(p * vec2(95., 41.)) - .5) * (1. - smoothstep(.004, .012, px)) : 0.;
  ${cabelo ? /* glsl */ `vec3 cf = mix(uVao, c0, smoothstep(.05, .75, gHG)); cf = mix(cf, uCla, (smoothstep(.72, 1., t) * .55 + .16 * t) * smoothstep(.35, .95, gHG)); diffuseColor.rgb = mix(mix(c0, uCla, .10 * nu), cf, max(gWG, .25));`
    : q.t === "racha" ? /* glsl */ `diffuseColor.rgb = mix(c0 * mix(1., .9, nu), uVao, (1. - gHG) * .55 * gWG) * (1. - .10 * smoothstep(.45, .8, mar));`
    : /* glsl */ `float ca = (hG(vec2(floor(p.y / (uG.y * 7.)), 3.)) - .5) * .075 + (vG(vec2(p.x * .11, p.y * .33) + 9.) - .5) * .20; c0 *= 1. + ca; vec3 cp = mix(mix(c0 * .42, uVao, .45), c0 * (.98 + .24 * (t - .5)), smoothstep(.06, .82, gHG)); cp = mix(cp, mix(c0, uCla, .42), smoothstep(.86, 1., t) * .55 * gHG); cp *= 1. + .30 * fib;
  diffuseColor.rgb = mix(c0 * (.86 + .20 * (nu - .4) + .10 * (vG(p * vec2(1.7, .8)) - .5)), cp * (.98 + .16 * (nu - .4)), gWG * uFo.x);`}
  gMuG = 0.; if (uG.w > 0.) { float la = .5 + .5 * cos(6.2832 * (vUvP.x - .30)), base = mar * .62 + .30 * vG(p * .42) + .16 * vG(p * 1.9); float lim = .80 - uG.w * (.06 + .15 * la); float mu = smoothstep(lim, lim + .11, base), vao = smoothstep(lim - .14, lim + .02, base) * (1. - smoothstep(.15, .7, gHG)) * gWG; gMuG = max(mu * (.72 + .28 * vG(p * 7.)), vao * .85);
    vec3 cm = mix(vec3(.018, .085, .030), vec3(.085, .255, .060), vG(p * 3.1) * .6 + .4 * vG(p * 13.)); diffuseColor.rgb = mix(diffuseColor.rgb, cm, gMuG); }
  vec2 dd = px < k * .42 ? vec2(tramaG(p + dx, i2), tramaG(p + dy, i2)) - gHG : vec2(0.); if (gMuG > .02) { float g0 = vG(p * 9.); dd = mix(dd, (vec2(vG((p + dx) * 9.), vG((p + dy) * 9.)) - g0) * 1.6 * (1. - smoothstep(.03, .1, px)), gMuG); }
  gDG = clamp(dd, -1., 1.) * uG.z * max(gWG, gMuG) * length(dFdx(vViewPosition)) / max(length(dx), 1e-5); }
  #include <alphamap_fragment>`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>\n reflectedLight.indirectDiffuse *= mix(1., .55 + .45 * smoothstep(0., .8, gHG), gWG * (1. - gMuG));`)
      .replace("#include <clearcoat_normal_fragment_begin>", `normal = relevoG(normal, -vViewPosition, gDG, gl_FrontFacing ? 1. : -1.);\n#include <clearcoat_normal_fragment_begin>`).replace("#include <opaque_fragment>", "outgoingLight = joelho(outgoingLight + diffuseColor.rgb * uFo.y);\n#include <opaque_fragment>"); };
  m.customProgramCacheKey = () => `gig-${q.t}|${q.vira ? 1 : 0}|${molde.customProgramCacheKey()}`; feitos.set(key, m); return m; };

/** linha de costura: cordinha torcida */
export const cordaG = (cor: string) => panoG({ t: "sarja", cor, uv: [0.42, 0.6], pto: [0.1, 0.9], alto: 0.02, vao: `#${new THREE.Color(cor).multiplyScalar(0.35).getHexString()}`, claro: "#ffffff", nome: "algodao", luz: 0.16 });
/** peça dura do gigante (borracha, latão, madeira): a matéria da casa, medida em metros dele */
const duros = new Map<string, THREE.MeshPhysicalMaterial>();
export const duroG = (nome: Materia, cor: string, o: OpM = {}): THREE.MeshPhysicalMaterial => { const key = `${nome}|${cor}|${JSON.stringify({ ...o, map: idDe(o.map), bump: idDe(o.bump) })}`; const ja = duros.get(key); if (ja) return ja; const q = { ...o, sem: 300 + duros.size }, molde = mat(nome, cor, q), m = molde.clone() as THREE.MeshPhysicalMaterial;
  m.onBeforeCompile = (s, r) => { molde.onBeforeCompile(s, r); s.uniforms.uEscG = ESCG; s.vertexShader = "uniform float uEscG;\n" + s.vertexShader.replace("vOP = transformed * eS;", "vOP = transformed * eS * uEscG;"); s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight = joelho(outgoingLight + diffuseColor.rgb * .12);\n#include <opaque_fragment>"); }; m.customProgramCacheKey = () => `gigduro|${molde.customProgramCacheKey()}`; duros.set(key, m); return m; };

/** a pele dele de perto: poro miúdo, sarda na bochecha, um corado. Papel branco de longe, como a do menino */
export const PELE_G = "#fffefe"; let peleOk: THREE.Material | null = null;
export const peleG = () => { const m = toonM(PELE_G, "skin"); if (peleOk === m) return m; peleOk = m; const antes = m.onBeforeCompile, k0 = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (s, r) => { antes.call(m, s, r); s.uniforms.uEscG = ESCG; s.uniforms.uG = { value: new THREE.Vector4() }; s.uniforms.tMg = { value: null };
    s.fragmentShader = s.fragmentShader.replace("void main() {", `${GL}\nvoid main() {`).replace("#include <map_fragment>", /* glsl */ `#include <map_fragment>
  { vec3 q = vPP * uEscG, a = abs(normalize(q + 1e-5)); vec2 p = a.x > max(a.y, a.z) ? q.zy : a.y > a.z ? q.xz : q.xy; float px = max(length(dFdx(q)), length(dFdy(q))), w = 1. - smoothstep(.02, .075, px); vec3 n = normalize(q + 1e-5);
    if (w > .0) { vec2 g = p / .55 + .8 * vec2(vG(p * .9), vG(p * .9 + 31.)), i = floor(g); float po = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = i + vec2(x, y); float r = length(c + .5 + (vec2(hG(c), hG(c + 9.)) - .5) * 1.1 - g); po = max(po, (1. - smoothstep(.03, .09, r)) * step(.45, hG(c + 3.))); } diffuseColor.rgb *= 1. - .07 * po * w; diffuseColor.rgb *= 1. + .035 * w * (vG(p * 1.6) - .5); }
    float bo = max(dot(n, normalize(vec3(.62, -.24, .74))), dot(n, normalize(vec3(-.62, -.24, .74)))), ma = smoothstep(.80, .97, bo);
    if (ma > 0.) { vec2 g = p / 1.15 + .9 * vec2(vG(p * .4), vG(p * .4 + 17.)), i = floor(g); float sa = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = i + vec2(x, y); float e = hG(c + 77.), r = length((c + .5 + (vec2(hG(c + 21.), hG(c + 33.)) - .5) * 1.1 - g) * vec2(1., 1.2)); sa = max(sa, step(.62, e) * (1. - smoothstep(.05 + .22 * (e - .62), .10 + .30 * (e - .62), r + .04 * vG(p * 7.)))); } diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .69, .56), ma * .34 * sa); } }`); };
  m.customProgramCacheKey = () => `gigpele|${k0()}`; return m; };
