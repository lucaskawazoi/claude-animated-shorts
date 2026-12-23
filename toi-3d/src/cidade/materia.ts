// A matéria da cidade: um material só para tudo o que é parado, com o desenho de cada superfície (tijolo, telha, asfalto molhado, janela que acende) feito no sombreador, em metros do mundo.
// `poeHora(h, t)` acerta de uma vez céu, janela, água e ar. `acesa(0..1)` apaga a cidade janela por janela, sempre na mesma ordem.
import * as THREE from "three";
import { V3 } from "../v4/num";
import { Hora, hora } from "./horas";

const c3 = (c = "#ffffff") => ({ value: new THREE.Color(c) }), n1 = (v = 0) => ({ value: v }), v3 = () => ({ value: new THREE.Vector3(0, 1, 0) });
/** o que o céu, o ar e as paredes dividem */
export const UC = { uT: n1(), uZen: c3(), uHor: c3(), uOpo: c3(), uHalo: c3(), uSolC: c3(), uSolD: v3(), uSolI: n1(1), uNev: c3(), uDens: n1(), uAlt: n1(40), uJan: n1(), uAcesa: n1(1), uNoite: n1(), uMolha: n1(0.5), uNuv: n1(1), uTin: c3() };
export const CEU_GLSL = /* glsl */ `
uniform vec3 uZen, uHor, uOpo, uHalo, uSolC, uSolD, uNev; uniform float uT, uNoite, uDens, uAlt, uSolI, uNuv;
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return .53 * vn(p) + .27 * vn(p * 2.13 + 3.1) + .13 * vn(p * 4.31 + 7.7) + .07 * vn(p * 8.7 + 1.3); }
/** céu sem nuvem na direção d */
vec3 ceuLiso(vec3 d) { float y = max(d.y, 0.), s = max(dot(d, uSolD), 0.), lado = .5 + .5 * dot(normalize(vec2(d.x, d.z) + 1e-5), normalize(uSolD.xz + 1e-5)); vec3 h = mix(uOpo, uHor, smoothstep(.1, 1., lado)); vec3 c = mix(h, uZen, 1. - exp(-y * 4.2)); c += uHalo * (.30 * pow(s, 7.) + .32 * pow(s, 60.)) * (1. - .75 * uNoite); return c; }
vec3 ceu(vec3 d) { vec3 c = ceuLiso(d); float s = max(dot(d, uSolD), 0.);
  c = mix(c, uNoite > .5 ? vec3(.97, .97, 1.) : vec3(1.25, 1.18, 1.), smoothstep(.99925, .99955, s) * (uNoite > .5 ? 1. : .9));
  if (uNoite > .02 && d.y > .02) { vec2 g = vec2(atan(d.z, d.x) * 60., d.y * 90.), i = floor(g); float r = h21(i); vec2 f = fract(g) - .5 - .3 * (vec2(h21(i + 3.), h21(i + 9.)) - .5); c += uNoite * step(.93, r) * smoothstep(.16 * (.4 + r), .02, length(f)) * (.55 + .45 * sin(uT * (1. + 3. * r) + r * 40.)) * vec3(.9, .93, 1.); }
  if (uNuv > .01 && d.y > .015) { vec2 p = d.xz / (d.y + .12) * 1.15 + vec2(uT * .006, 0.); float n = fbm(p * 1.6 + 1.7 * vn(p * .7)), a = smoothstep(.50, .66, n) * smoothstep(.015, .10, d.y) * uNuv; float n2 = fbm((p + uSolD.xz * .10) * 1.6 + 1.7 * vn((p + uSolD.xz * .10) * .7)); float luz = clamp(.62 + (n - n2) * 3.4, 0., 1.);
    vec3 nc = mix(mix(uOpo, uZen, .30) * .96, mix(vec3(1.0), uSolC, .62) * mix(1., .42, uNoite) + uHalo * .18 * pow(s, 3.), luz); c = mix(c, nc, a * .86); }
  return c; }
`;
const FRAG = /* glsl */ `
varying vec2 vU; varying vec4 vK; varying vec3 vW; varying vec3 vNW; uniform float uJan, uAcesa, uMolha; uniform vec3 uTin;
vec3 gEmi; float gAlt, gVid, gBri; vec3 gRef;
float lin(float x, float w, float f) { return 1. - smoothstep(w, w + f, abs(x)); }
/** pinta a superfície: muda cor, relevo (gAlt), brilho próprio (gEmi), quanto espelha (gVid) */
vec3 materia(vec3 cor, float dist) {
  int id = int(vK.x + .5); float s = floor(vK.y * 4096. + .5) / 4096.; vec2 u = vU, w = abs(vNW.y) > .6 ? vW.xz : (abs(vNW.x) > abs(vNW.z) ? vW.zy : vW.xy); vec2 fu = fwidth(u) + 1e-5, fw = fwidth(w) + 1e-5; float perto = 1. - smoothstep(.02, .10, max(fw.x, fw.y)), medio = 1. - smoothstep(.10, .5, max(fw.x, fw.y)); gEmi = vec3(0.); gAlt = 0.; gVid = 0.; gBri = 0.;
  if (id == 0) { cor *= .97 + .06 * vn(w * 1.7 + s * 9.); }
  else if (id == 1) { float n = fbm(w * 1.4 + s * 30.); cor *= .90 + .19 * n; cor *= 1. - .16 * smoothstep(1.2, 0., vW.y) * n; gAlt = .004 * vn(w * 14.) * perto; }
  else if (id == 2) { vec2 q = vec2(u.x / .46, u.y / .19); q.x += .5 * mod(floor(q.y), 2.); vec2 i = floor(q), f = fract(q); vec2 e = min(f, 1. - f) * vec2(.46, .19); float j = smoothstep(.008, .02 + fw.x, min(e.x, e.y)); float r = h21(i + s * 50.); cor *= mix(1., mix(1.22, .80 + .36 * r, j), .25 + .75 * medio); gAlt = .012 * j * perto; }
  else if (id == 3) { vec2 q = vec2(u.x / .30, u.y / .36); q.x += .5 * mod(floor(q.y), 2.); vec2 i = floor(q), f = fract(q); float r = h21(i + s * 70.); float esc = smoothstep(.0, .5, f.y), arc = 1. - pow(abs(f.x * 2. - 1.), 2.); cor *= mix(1., (.70 + .34 * esc) * (.84 + .30 * r) * (.86 + .2 * arc), medio * .9); gAlt = (.03 * arc + .03 * (1. - f.y)) * perto; cor = mix(cor, cor * vec3(.78, .92, .70), .5 * smoothstep(.55, .8, fbm(u * .5 + s * 20.))); }
  else if (id == 4) { float k = u.y / .22, i = floor(k), f = fract(k); cor *= (.88 + .22 * h21(vec2(i, s * 90.))) * mix(1., .93 + .14 * vn(vec2(u.x * 1.4 + i * 7., u.y * 40.)), medio); float g = smoothstep(.0, .07 + fu.y * 4., f) * smoothstep(1., .95, f); cor *= mix(1., .62 + .38 * g, medio); gAlt = .012 * g * perto; }
  else if (id == 5) { float n = fbm(vW.xz * .35), g = vn(vW.xz * 22.); cor *= .84 + .22 * n + .12 * (g - .5) * perto; float po = smoothstep(.50, .62, fbm(vW.xz * .16 + 4.)) * uMolha; cor *= mix(1., .62, uMolha * .6 + po * .4); gVid = mix(.10, .85, po) * uMolha; gAlt = .004 * g * perto * (1. - po); }
  else if (id == 6) { vec2 q = vW.xz / .9, f = fract(q), i = floor(q); vec2 e = min(f, 1. - f) * .9; float j = smoothstep(.01, .022 + fw.x, min(e.x, e.y)); cor *= mix(1., (.90 + .16 * h21(i)) * mix(.74, 1., j), medio); cor *= .94 + .1 * fbm(vW.xz * .9); gAlt = .01 * j * perto; gVid = .10 * uMolha; }
  else if (id == 7) { float n = fbm(vW.xz * .09), n2 = fbm(vW.xz * 1.1), g = vn(vec2(vW.x * 16., vW.z * 16.)); cor = mix(cor, cor * vec3(1.22, 1.10, .62), smoothstep(.35, .75, n)); cor *= .80 + .32 * n2 + .18 * (g - .5) * perto; gAlt = .02 * g * perto; float fl = step(.985, h21(floor(vW.xz * 5.))) * step(.52, n2) * perto * smoothstep(.45, .2, length(fract(vW.xz * 5.) - .5)); cor = mix(cor, h21(floor(vW.xz * 5.) + 2.) > .5 ? vec3(1., .85, .25) : vec3(1.), fl); }
  else if (id == 8) { vec2 i = floor(u), q = fract(u); float r = h21(i + s * 131.), r2 = h21(i + s * 57. + 11.), est = vK.z, gf = max(fu.x, fu.y); vec2 hs = est < .5 ? vec2(.19, .26) : est < 1.5 ? vec2(.29, .24) : est < 2.5 ? vec2(.15, .31) : est < 3.5 ? vec2(.40, .20) : vec2(.24, .33); vec2 p = q - vec2(.5, .53), a = abs(p) - hs; float d = max(a.x, a.y); if (est > 1.5 && est < 2.5 && p.y > hs.y - hs.x) d = length(p - vec2(0., hs.y - hs.x)) - hs.x;
    float n = fbm(vW.xy * .9 + vW.z * .9 + s * 30.); cor *= .92 + .16 * n; cor *= mix(1., .90 + .1 * smoothstep(.0, .35, q.y), medio); cor *= 1. - .22 * smoothstep(.5, .0, u.y) * n;
    float md = 1. - smoothstep(gf * .8, gf * 1.8, d - .045), vi = 1. - smoothstep(-gf, gf, d), som = smoothstep(.13, .0, d) * step(0., -(p.y + hs.y)) * .30; cor *= 1. - som;
    vec3 mol = est > 2.5 && est < 3.5 ? cor * .7 : mix(vec3(.98, .95, .90), cor * 1.25, .25 * step(.5, s)); cor = mix(cor, mol * (p.y < -hs.y + .0 ? .86 : 1.), md);
    // peitoril: uma laje clara embaixo da janela
    float pe = (1. - smoothstep(gf, 2. * gf, abs(p.x) - hs.x - .08)) * (1. - smoothstep(gf, 2. * gf, abs(p.y + hs.y + .07) - .028)); cor = mix(cor, vec3(.93, .90, .88), pe);
    float cruz = est < .5 || est > 3.5 ? max(lin(p.x, .012, gf), lin(p.y - .02, .012, gf)) : est < 1.5 ? max(lin(p.x, .010, gf), max(lin(abs(p.x) - .145, .008, gf), 0.)) : est < 2.5 ? lin(p.y - hs.y * .35, .012, gf) : lin(abs(p.x) - .2, .008, gf);
    vec3 dentro = mix(vec3(.10, .13, .26), vec3(.20, .22, .38), smoothstep(-.3, .3, p.y)); float ct = r2 > .45 ? smoothstep(.0, .02 + gf, abs(p.x) - hs.x * (.35 + .5 * r)) : 0.; vec3 pano = .55 + .45 * cos(6.283 * (r * 3. + vec3(.0, .33, .67))); pano = mix(vec3(.95, .88, .80), pano, .45); dentro = mix(dentro, pano * .55, ct * .8);
    // sombra da verga por dentro
    float ve = smoothstep(hs.y - .10, hs.y - .02, p.y + p.x * .12); dentro *= 1. - .5 * ve;
    float on = smoothstep(uAcesa + .015, uAcesa - .015, r) * uJan; vec3 q1 = mix(vec3(1., .70, .30), vec3(1., .86, .55), r2), lz = q1 * (1.05 - .55 * length(p - vec2(.0, .10)) / .5); lz = mix(lz, lz * pano * 1.15, ct * .75);
    // alguém em casa: uma cabeça redonda atrás do vidro
    float g = h21(i + s * 23. + 5.); if (g > .72) { vec2 b = p - vec2((r2 - .5) * .16 + .012 * sin(uT * (.6 + r) + r * 20.), -hs.y + .115); float ca = min(length(b) - .062, max(abs(b.x) - .055, abs(b.y + .10) - .05)); lz = mix(lz, vec3(.32, .16, .22), (1. - smoothstep(-gf, gf, ca)) * .85 * medio); }
    vec3 vidro = mix(dentro, vec3(0.), on); cor = mix(cor, vidro, vi * (1. - cruz)); gEmi += lz * on * vi * (1. - cruz) * 1.15; gVid = vi * (1. - cruz) * mix(.72, .22, on); gAlt = .05 * md * perto - .10 * vi * perto; }
  else if (id == 9 && vK.w < .5) { gVid = .62; cor *= .55 + .3 * vn(w * .8 + s * 7.); float on = uJan * step(.5, vK.z); gEmi += on * vec3(1., .78, .42) * (.55 + .4 * vn(w * 1.3 + s * 3.)); }
  else if (id == 9) { // vitrine (k[1] = 1): duas prateleiras de mercadoria colorida, fundo que acende
    vec3 fun = mix(vec3(.16, .17, .30), cor * .8, .35) * (.8 + .4 * u.y / 2.); float on = uJan * step(.5, vK.z), dia = 1. - .55 * uNoite; vec3 cz = fun;
    for (int k = 0; k < 2; k++) { float y0 = .12 + .86 * float(k), L = .34 + .1 * float(k); float i = floor(u.x / L), fx = fract(u.x / L) - .5, r = h21(vec2(i + 7. * float(k), s * 71.)), r2 = h21(vec2(i, s * 33. + float(k))), alt = .24 + .42 * r, lar = .22 + .2 * r2; vec2 q = vec2(fx * L, u.y - y0 - alt * .5); float d = r2 > .55 ? length(vec2(q.x, (q.y + alt * .5 - lar * .45) * 1.)) - lar * .45 : max(abs(q.x) - lar * .42, abs(q.y) - alt * .5); vec3 pr = .55 + .45 * cos(6.283 * (r * 5. + vec3(.0, .33, .67))); cz = mix(cz, pr * (.75 + .35 * step(q.x, 0.)), (1. - smoothstep(-fu.x, fu.x, d)) * step(.12, r)); cz = mix(cz, fun * 1.9, lin(u.y - y0 + .02, .02, fu.y)); }
    cor = mix(cor * .5, cz, medio) * dia; gVid = .34; gEmi += on * vec3(1., .78, .42) * mix(vec3(.62), cz * 1.7, .6); }
  else if (id == 10) { float on = vK.z > .5 ? uNoite * smoothstep(uAcesa * 1.6 + .05, uAcesa * 1.6 - .05, s * .9) : 1.; gEmi += cor * (vK.w > 0. ? vK.w : 1.) * max(on, vK.z > .5 ? .0 : 1.); cor *= mix(.9, .1, on); }
  else if (id == 11) { float n = fbm(vW.xz * .035 + vW.y * .02), l = fbm(vec2(vW.y * .16 + n * 3., (vW.x + vW.z) * .012)), d = fbm(w * .5); cor *= .66 + .42 * l + .28 * (d - .5) + .2 * n; float mu = smoothstep(.42, .78, vNW.y + .35 * (fbm(vW.xz * .06) - .5)); vec3 mato = mix(vec3(.10, .34, .20), vec3(.36, .56, .20), fbm(vW.xz * .11)); cor = mix(cor, mato * (.8 + .4 * d), mu * vK.w); gAlt = .55 * d * medio + .05 * vn(w * 5.) * perto; }
  else if (id == 12) { float n = vn(vW.xz * 1.6 + vW.y * 1.9), n2 = vn(vW.xy * 5. + vW.z * 5.); cor *= .72 + .36 * n + .22 * (n2 - .5) * medio; cor *= .80 + .28 * smoothstep(-.6, .8, vNW.y); gAlt = .10 * n2 * perto; }
  else if (id == 13) { cor *= .82 + .32 * fbm(vW.xz * .6); gAlt = .03 * fbm(vW.xz * 3.) * perto; }
  else if (id == 14) { gVid = .20; gBri = .5; cor *= .92 + .12 * vn(w * 3. + s * 9.); }
  else if (id == 15) { float k = step(.5, fract(u.x / .8)); k = mix(k, .5, smoothstep(.2, .8, fu.x)); cor = mix(cor, vec3(1., .97, .92), k); cor *= .93 + .1 * vn(w * 2.); }
  else if (id == 16) { vec2 p = vW.xz; float corre = vK.z; float a = vn(vec2(p.x * .55, p.y * .32 - uT * corre)), b = vn(vec2(p.x * 1.7 + 5., p.y * .9 - uT * corre * 1.8)), c = vn(vec2(p.x * 4.3 + uT * .4, p.y * 2.6 - uT * corre * 2.4)); gAlt = (.22 * a + .12 * b + .05 * c * perto) * (.35 + .65 * medio); gVid = 1.; gBri = 1.; }
  else if (id == 17) { vec2 q = u / vec2(.9, .45); q.x += .5 * mod(floor(q.y), 2.); vec2 i = floor(q), f = fract(q), e = min(f, 1. - f) * vec2(.9, .45); float j = smoothstep(.012, .03 + fw.x, min(e.x, e.y)); cor *= mix(1., (.84 + .3 * h21(i + s * 31.)) * mix(.66, 1., j), medio); cor *= .9 + .2 * fbm(w * .8); gAlt = .02 * j * perto; }
  return cor * uTin; }
/** o rio devolve as margens: o raio refletido bate no plano das fachadas (|x| = 46) e no dos postes (|x| = 32,7) */
vec3 margem(vec3 ceu0, vec3 w, vec3 R) { if (abs(R.x) < .004) return ceu0; float X = R.x > 0. ? 46. : -46., t = (X - w.x) / R.x; vec3 h = w + R * t; float b = floor(h.z / 11.), r = h21(vec2(b, X)), alt = (8. + 13. * r) * step(-118., h.z) * step(h.z, 124.) * step(9., abs(h.z + 2.8)) * step(.16, r); vec3 c = ceu0;
  if (h.y < alt) { vec3 par = .60 + .30 * cos(6.283 * (r * 3. + vec3(.02, .15, .32))); c = par * mix(vec3(.72), vec3(.10, .11, .26), uNoite); vec2 g = vec2(h.z / 2.7, h.y / 3.1), i = floor(g), f = abs(fract(g) - .5); float on = smoothstep(uAcesa + .02, uAcesa - .02, h21(i + X)) * uJan, v = step(f.x, .26) * step(f.y, .30); c = mix(c, mix(vec3(.2, .24, .4), vec3(1.5, 1.05, .5), on), v); }
  float X2 = R.x > 0. ? 32.7 : -32.7, t2 = (X2 - w.x) / R.x; vec3 q = w + R * t2; float z = mod(q.z + 2., 24.) - 12.; c += uNoite * smoothstep(uAcesa * 1.6 + .05, uAcesa * 1.6 - .05, .05) * vec3(1.6, 1.15, .55) * exp(-(z * z * 1.3 + (q.y - 5.6) * (q.y - 5.6) * .55)) * step(-290., q.z) * step(q.z, 134.); return c; }
vec3 relevo(vec3 n, vec3 pv, float h) { vec3 dx = dFdx(pv), dy = dFdy(pv), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1), hx = dFdx(h), hy = dFdy(h); vec3 g = sign(det) * (hx * r1 + hy * r2); return normalize(abs(det) * n - g + 1e-9); }
`;
/** material da cidade parada. Aceita malha comum e malha repetida (InstancedMesh). `fixo` = matéria e semente iguais para o objeto todo (sem os atributos aU/aK) */
export const cidadeM = (o: { fixo?: [number, number, number, number]; lado?: THREE.Side; balanca?: number } = {}) => {
  const m = new THREE.MeshLambertMaterial({ vertexColors: !o.fixo, side: o.lado ?? THREE.FrontSide, fog: true });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, UC);
    s.vertexShader = `${o.fixo ? "" : "attribute vec2 aU; attribute vec4 aK;"} varying vec2 vU; varying vec4 vK; varying vec3 vW; varying vec3 vNW; uniform float uT;\n` + s.vertexShader.replace("#include <project_vertex>", `
  ${o.fixo ? `vU = uv; vK = vec4(${o.fixo.map((x) => x.toFixed(4)).join(",")});` : "vU = aU; vK = aK;"} vec4 wP = vec4(transformed, 1.0); vec3 wN = normal;
  #ifdef USE_INSTANCING
  wP = instanceMatrix * wP; wN = mat3(instanceMatrix) * wN; ${o.fixo ? "vK.y = fract(vK.y + dot(instanceMatrix[3].xz, vec2(.137, .311)));" : ""}
  #endif
  vNW = normalize(mat3(modelMatrix) * wN); vW = (modelMatrix * wP).xyz; ${o.balanca ? `{ vec4 b0 = vec4(vW, 1.); float k = ${o.balanca.toFixed(3)} * transformed.y; vec2 v = vec2(sin(uT * 1.7 + vW.x * .35 + vW.z * .2), cos(uT * 1.3 + vW.z * .4)) * k; vW.xz += v; }` : ""}
  vec4 mvPosition = viewMatrix * vec4(vW, 1.0); gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = CEU_GLSL + FRAG + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n float dC = length(vViewPosition); diffuseColor.rgb = materia(diffuseColor.rgb, dC); diffuseColor.rgb *= 1. - .30 * uNuv * (1. - uNoite) * smoothstep(.50, .66, fbm(vW.xz * .0065 + vec2(uT * .011, uT * .004)));")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n if (abs(gAlt) > 0. || gVid > .9) normal = relevo(normal, -vViewPosition, gAlt);")
      .replace("#include <opaque_fragment>", `
  vec3 V_ = normalize(vW - cameraPosition), nW = normalize((vec4(normal, 0.) * viewMatrix).xyz); vec3 R_ = reflect(V_, nW); float fr = pow(1. - clamp(dot(-V_, nW), 0., 1.), 4.);
  if (vK.x > 15.5 && vK.x < 16.5) { R_.y = abs(R_.y) + .02; R_ = normalize(R_); vec3 fundo = diffuseColor.rgb * (.42 + .5 * reflectedLight.directDiffuse / max(diffuseColor.rgb, .02) * .5 + reflectedLight.indirectDiffuse); vec3 ref = ceuLiso(R_); if (vK.z > 1.2 && abs(vW.x) < 34. && vW.z > -190.) ref = margem(ref, vW, R_); float k = .10 + .80 * fr; k = mix(k, .35 + .6 * fr, uNoite); outgoingLight = mix(fundo * mix(1., .55, uNoite), ref, k); float gl = pow(max(dot(R_, uSolD), 0.), 180.); outgoingLight += uSolC * gl * 1.6 * min(uSolI, 1.5); outgoingLight += .10 * (1. - .85 * uNoite) * smoothstep(.62, .78, vn(vW.xz * vec2(1.7, .9) + vec2(5., -uT * vK.z * 1.8))) * vec3(.8, .9, 1.); }
  else if (gVid > .001) { vec3 ref = mix(ceuLiso(normalize(vec3(R_.x, abs(R_.y) * .9 + .06, R_.z))), uZen, .12); outgoingLight = mix(outgoingLight, ref, gVid * (.16 + .84 * fr)); outgoingLight += uSolC * pow(max(dot(R_, uSolD), 0.), 90.) * gVid * 1.2 * step(uNoite, .5); }
  outgoingLight += gEmi;
#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => `cid6|${o.fixo?.join() ?? ""}|${o.balanca ?? 0}`; return m; };
/** contorno: forte de perto, some no ar de longe */
export const tracoM = () => { const m = new THREE.MeshBasicMaterial({ color: "#1a1530", side: THREE.BackSide });
  m.onBeforeCompile = (s) => { s.vertexShader = "attribute float aW;\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
  #ifdef USE_INSTANCING
  vec3 oN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  #else
  vec3 oN = normalize(normalMatrix * normal);
  #endif
  vec2 oD = (projectionMatrix * vec4(oN, 0.0)).xy; float oL = length(oD), oZ = gl_Position.w, some = 1. - smoothstep(55., 125., oZ); float oF = max(1.5 / 540.0 * oZ, aW * projectionMatrix[1][1]) * some; if (oL > 1e-5) { oD /= oL; float asp = projectionMatrix[1][1] / projectionMatrix[0][0]; gl_Position.xy += vec2(oD.x / asp, oD.y) * oF; }`); };
  m.customProgramCacheKey = () => "cid-traco2"; return m; };
export const ceuM = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: UC as unknown as Record<string, THREE.IUniform>, vertexShader: "varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }", fragmentShader: CEU_GLSL + "varying vec3 vD; void main() { vec3 d = normalize(vD); vec3 c = ceu(vec3(d.x, max(d.y, .0), d.z)); gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}" });
export let AGORA: Hora = hora(7);
export const poeHora = (h: number, t: number, o: { acesa?: number; molha?: number; nuvens?: number; /** escurece as paredes quando a luz é da cena, não da hora */ tinta?: string } = {}) => { const H = (AGORA = hora(h)); UC.uT.value = t; for (const [k, v] of [["uZen", H.zen], ["uHor", H.hor], ["uOpo", H.opo], ["uHalo", H.halo], ["uSolC", H.sol], ["uNev", H.nev]] as const) UC[k].value.set(v); UC.uSolD.value.set(...(H.dir as V3)); UC.uSolI.value = H.si; UC.uDens.value = H.dens; UC.uAlt.value = H.alt; UC.uJan.value = H.jan; UC.uNoite.value = H.noite; UC.uAcesa.value = o.acesa ?? H.acesa; UC.uMolha.value = o.molha ?? 0.45; UC.uNuv.value = o.nuvens ?? 1; UC.uTin.value.set(o.tinta ?? "#ffffff"); return H; };
