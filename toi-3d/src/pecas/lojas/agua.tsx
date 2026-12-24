// A ÁGUA DO LAGO: retângulo x, z em metros, nível y. Função pura de t.
//   <AguaLago t={t} x={[-30, 30]} z={[-40, 0]} hora="noite" hora2="estrelas" mix={u} luzes={[[2, "#ffc46a", 1]]} toques={[[1, -3, 12.4, 1]]} />
// Convenção: a nossa margem fica em +z, a outra em −z (a prop `longe` diz a que distância). Gire com `ry`.
// O reflexo do céu, da outra margem e das luzes é conta do próprio shader (nenhuma cena desenhada duas vezes). `CeuLago` desenha o mesmo céu atrás, para casar com o reflexo.
// Sem chiado: cada ondinha some quando fica menor que o ponto da tela, e o que ela balançava vira borrão do reflexo (por isso a luz longe estica em risco).
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { V3, mix as mx, rnd } from "../../v4/num";
import { arte2 } from "../arte";
import { JOELHO, SOMBRA } from "../materia";
import { P, superficie } from "../formas";

export type HoraLago = "dia" | "tarde" | "noite" | "estrelas" | "manha";
/** x, cor, força · se quiser: altura (m) e z (padrão: na outra margem) */
export type LuzLago = [number, string, number, number?, number?];
/** x, z, segundo em que nasce, força */
export type Toque = [number, number, number, number];
/** vulto refletido (cisne, barco, gente no píer): x, z, raio, altura, cor */
export type Vulto = [number, number, number, number, string];
type Ceu = { hora?: HoraLago; hora2?: HoraLago; /** 0 = `hora`, 1 = `hora2` */ mix?: number; luzes?: LuzLago[]; /** z da outra margem */ longe?: number; /** altura (m) do vulto da outra margem; 0 = sem */ mata?: number; /** direção do sol ou da lua, se a do plano for outra */ sol?: V3; /** quanto das estrelas e da via láctea aparece, no céu e no reflexo (padrão 1 = o da hora). A cidade acesa lava o céu: `estrelas={0}` deixa a noite lisa, com um clarão morno no horizonte */ estrelas?: number };
export type AguaP = Ceu & { p?: V3; ry?: number; t?: number; x?: [number, number]; z?: [number, number]; toques?: Toque[]; vultos?: Vulto[];
  /** z da linha da água (a terra fica em +z), ou uma função x → z; `null` = sem beira. Padrão: a borda da frente */ beira?: number | ((x: number) => number) | null;
  /** quanto o fundo desce por metro, e o fundo máximo */ rampa?: number; fundo?: number; /** encrespado: 1 = o da hora */ onda?: number; /** o que a cidade deixou: pena de cisne, folhas, moedas, pedra de dama */ achados?: boolean; sem?: number };

// ---------------- as cinco horas ----------------
type H = { z: string; m: string; h: string; mc: string; sd: V3; sc: string; /** halo, brilho na água, disco */ si: V3; /** água rasa, funda, fundo de areia, luz no fundo, espuma */ ra: string; fu: string; ar: string; lf: string; es: string; /** força de cada tamanho de onda: grande, média, ruga */ on: V3; nv: number; nk: string; /** estrelas, via láctea, luzes da cidade, névoa, espelho mínimo, espuma, rede de sol no fundo */ k: number[]; ne: string; ne2: string };
const HORAS: Record<HoraLago, H> = {
  dia: { z: "#2a86ea", m: "#6cc0f7", h: "#d9f3fb", mc: "#3f9a74", sd: [-0.42, 0.52, -0.74], sc: "#fff4cf", si: [0.05, 1.5, 1], ra: "#1fc9c4", fu: "#0b7fae", ar: "#f0d49a", lf: "#ffffff", es: "#ffffff", on: [0.046, 0.058, 0.05], nv: 0.75, nk: "#ffffff", k: [0, 0, 0, 0, 0.03, 1, 1], ne: "#ffffff", ne2: "#ffffff" },
  tarde: { z: "#5f68d8", m: "#ff9682", h: "#ffdd8c", mc: "#7b3f63", sd: [0.13, 0.14, -0.98], sc: "#ffab3d", si: [0.55, 5, 1], ra: "#8b76a2", fu: "#433a86", ar: "#efc68a", lf: "#ffd9ac", es: "#ffe6c4", on: [0.034, 0.044, 0.034], nv: 0.6, nk: "#ff8f86", k: [0, 0, 0.35, 0.12, 0.34, 0.8, 0.5], ne: "#ffc79a", ne2: "#ffb0a0" },
  noite: { z: "#17195a", m: "#38309a", h: "#7a55c0", mc: "#16123c", sd: [-0.5, 0.42, -0.76], sc: "#c3cdff", si: [0.06, 0.1, 0.5], ra: "#24408c", fu: "#151350", ar: "#8f86c8", lf: "#4c55b8", es: "#aeb4f2", on: [0.03, 0.045, 0.03], nv: 0.35, nk: "#5a44b0", k: [0.22, 0, 1, 0.1, 0.3, 0.55, 0], ne: "#5a4aa8", ne2: "#4a4aa8" },
  estrelas: { z: "#050a26", m: "#0b1744", h: "#1c3272", mc: "#02040e", sd: [-0.5, 0.42, -0.76], sc: "#9fb4ff", si: [0, 0, 0], ra: "#0c1c44", fu: "#040820", ar: "#46558c", lf: "#141f4c", es: "#6f82c8", on: [0.0040, 0.0032, 0.0014], nv: 0, nk: "#0b1744", k: [1.25, 0.75, 0, 0, 0.95, 0.18, 0], ne: "#1c3272", ne2: "#1c3272" },
  manha: { z: "#8fc0f2", m: "#f4b9d2", h: "#ffe0cc", mc: "#a58fc6", sd: [0.3, 0.13, -0.94], sc: "#ffe3c4", si: [0.35, 0.9, 0.6], ra: "#7fc9d6", fu: "#5688c0", ar: "#f0dcb2", lf: "#fff6ec", es: "#ffffff", on: [0.013, 0.014, 0.01], nv: 0.5, nk: "#ffd3dc", k: [0, 0, 0.1, 1, 0.22, 0.5, 0.3], ne: "#ffd3e0", ne2: "#e2edff" },
};
const NL = 16, NT = 12, NV = 8, NB = 33, NA = 6;

// ---------------- o que os três shaders dividem ----------------
const RUIDO = /* glsl */ `
uvec3 pcg(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 h3(vec3 p) { return vec3(pcg(uvec3(ivec3(p) + 32768))) * (1. / 4294967295.); }
float vn(vec2 p, float s) { vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h3(vec3(i, s)).x, h3(vec3(i + vec2(1., 0.), s)).x, f.x), mix(h3(vec3(i + vec2(0., 1.), s)).x, h3(vec3(i + 1., s)).x, f.x), f.y); }
float fbm(vec2 p, float s) { float a = .5, r = 0.; for (int i = 0; i < 4; i++) { r += a * vn(p, s + float(i)); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return r / .9375; }`;
const CEU = /* glsl */ `
uniform float uT, uMh, uLg, uNv, uEs, uVl, uNm, uCg; uniform vec3 uNe, uNf, uZ, uM, uH, uMc, uSD, uSC, uSi, uNk;
/** estrelas em volta da direção r; cv = quanto cada uma se espalha (de lado, em pé) */
vec3 estrelas(vec3 r, vec2 cv, float px) { vec3 T = normalize(vec3(0., 1., 0.) - r * r.y + 1e-5), S = cross(T, r), c = vec3(0.);
  for (int l = 0; l < 2; l++) { float N = l == 0 ? 17. : 42.; vec3 p = r * N, b = floor(p - .5); vec2 w = min(max(cv, vec2(px)), vec2(.42 / N));
    for (int i = 0; i < 8; i++) { vec3 q = b + vec3(float(i & 1), float((i >> 1) & 1), float(i >> 2)), h = h3(q + float(l) * 97.), g = h3(q + 41. + float(l) * 97.); q += .5 + (h - .5) * .7; float L = length(q); if (abs(L - N) > .5) continue;
      vec3 d = q / L - r; float m = pow(g.x, l == 0 ? 3. : 5.) * (l == 0 ? 2.6 : 1.5), z = px * (1. + .9 * m); vec2 W = sqrt(w * w + z * z * .4), e = vec2(dot(d, S), dot(d, T)) / W;
      m *= .72 + .28 * sin(uT * (1.3 + 3. * g.y) + 40. * g.z); c += mix(vec3(.62, .76, 1.), vec3(1., .82, .6), smoothstep(.55, 1., g.z)) * m * exp(-.5 * dot(e, e)) * (z * z * .63 / (W.x * W.y) * .6 + .4 * z / W.y); } }
  return c * smoothstep(-.005, .07, r.y); }
/** o céu na direção r, visto do ponto o; sg = borrão (rad) */
vec3 ceu(vec3 o, vec3 r, float sg, vec2 cv, float px) { float e = clamp(r.y, 0., 1.); vec3 c = mix(uH, uM, smoothstep(0., .24, e)); c = mix(c, uZ, smoothstep(.12, .8, e));
  float sd = max(dot(r, uSD), 0.); c += uSC * uSi.x * (.35 * pow(sd, 5.) + .8 * pow(sd, 48.));
  if (uCg > 0.) { float az = .45 + .55 * smoothstep(.3, -.9, r.z); c = mix(c, vec3(1., .44, .15), uCg * az * (.42 * exp(-e / .05) + .13 * exp(-e / .16))); }
  if (uNv > 0.) { vec2 q = r.xz / (e + .14) + vec2(uT * .008, 0.); float n = fbm(q * vec2(.6, 1.15) + 11.3, 3.); c = mix(c, uNk, uNv * smoothstep(.46, .74 + sg, n) * smoothstep(.02, .12, e) * (1. - .55 * e)); }
  if (uVl > 0.) { float b = dot(r, normalize(vec3(.75, -.6, -.14))), n = fbm(r.xy * 5. + r.z * 2.3, 9.), k = exp(-b * b / .022) * (.25 + 1.1 * n) * (1. - .75 * smoothstep(.45, .7, fbm(r.xy * 8. + 4.1 - r.z, 21.)) * exp(-b * b / .004)); c += uVl * k * mix(vec3(.08, .14, .36), vec3(.27, .19, .40), n); }
  if (uEs > 0.) c += uEs * estrelas(r, cv, px);
  if (uMh > 0. && r.z < -1e-3) { float tt = (uLg - o.z) / r.z, y = o.y + tt * r.y, x = o.x + tt * r.x, hh = uMh * (.35 + .5 * vn(vec2(x * .13, 0.), 31.) + .3 * vn(vec2(x * .55, 0.), 32.) + .13 * vn(vec2(x * 2.3, 0.), 33.)), w = .03 * uMh + tt * (sg + px); c = mix(c, mix(uMc, uH, .12 + .18 * smoothstep(0., uMh, y)), smoothstep(hh + w, hh - w, y)); c = mix(c, mix(uNe, uNf, .35), uNm * .92 * exp(-max(y, 0.) / (.42 * uMh * (.7 + .6 * vn(vec2(x * .07 + uT * .02, 0.), 34.))))); }
  return c; }`;

// ---------------- a água ----------------
const VS = /* glsl */ `
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
uniform vec4 uRt; varying vec3 vL; flat varying vec3 vC;
void main() { vec3 transformed = vec3(mix(uRt.x, uRt.y, position.x), 0., mix(uRt.z, uRt.w, position.z)); vL = transformed; vC = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vec3 transformedNormal = normalMatrix * vec3(0., 1., 0.); vec4 worldPosition = modelMatrix * vec4(transformed, 1.);
#include <project_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
}`;
const FS = (sombra: string) => /* glsl */ `
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
${sombra}
#include <shadowmask_pars_fragment>
varying vec3 vL; flat varying vec3 vC; ${RUIDO}${CEU}${JOELHO}
uniform vec4 uRt, uTq[${NT}], uLp[${NL}], uVu[${NV}], uAc[${NA}]; uniform vec3 uLc[${NL}], uVc[${NV}], uOn, uRa, uFu, uAr, uLf, uEp; uniform int uTn, uLn, uVn, uAn; uniform float uB[${NB}], uBe, uRp, uFm, uFr, uEk, uCk;
/** z da linha da água em x */
float linha(float x) { float u = clamp((x - uRt.x) / (uRt.y - uRt.x), 0., 1.) * ${NB - 1}., i = min(floor(u), ${NB - 2}.), f = u - i; int k = int(i); float a = uB[max(k - 1, 0)], b = uB[k], c = uB[k + 1], d = uB[min(k + 2, ${NB - 1})]; return b + .5 * f * (c - a + f * (2. * a - 5. * b + 4. * c - d + f * (3. * (b - c) + d - a))); }
float prof(float d) { return uFm * (1. - exp(-max(d, 0.) * uRp / uFm)); }
/** quanto a água devolve de uma luz na direção L: densidade das ondinhas inclinadas na medida certa */
float brilho(vec3 L, vec3 V, vec2 s, vec3 cv) { vec3 H = normalize(L + V); vec2 d = -H.xz / max(H.y, .02) - s; float det = cv.x * cv.y - cv.z * cv.z; return exp(-.5 * (cv.y * d.x * d.x - 2. * cv.z * d.x * d.y + cv.x * d.y * d.y) / det) / (6.2832 * sqrt(det)); }
/** uma camada de seixos: cor e quanto cobre */
vec4 seixos(vec2 p, float cel, float s, float px) { vec2 q = p / cel, b = floor(q); vec4 r = vec4(0.); float m = 9.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 c = b + vec2(float(i), float(j)); vec3 h = h3(vec3(c, s)), g = h3(vec3(c, s + 7.)); if (g.z > .62) continue; vec2 d = q - c - .5 - (h.xy - .5) * .7; float a = h.z * 6.28; d = mat2(cos(a), sin(a), -sin(a), cos(a)) * d; d.x *= 1. + .7 * g.x; float R = .2 + .26 * g.y, k = length(d) / R; if (k < m) { m = k; vec3 cor = g.x < .3 ? vec3(.62, .55, .52) : g.x < .55 ? vec3(.80, .52, .36) : g.x < .8 ? vec3(.50, .45, .44) : vec3(.92, .86, .76); r.rgb = cor * (1.12 - .62 * k * k) * (.8 + .4 * h.z); r.a = smoothstep(1. + px / (cel * R), 1. - px / (cel * R) - .04, k); } } return r; }
vec3 chao(vec2 q, float h, float px) { float dz = linha(q.x) - q.y; float n = vn(q * 1.1, 51.), g = vn(q * 6., 52.); vec3 c = uAr * (.80 + .22 * n + .10 * g); c *= 1. + .09 * sin(dz * 21. + 5. * n + 1.2 * sin(q.x * 3.1)) * smoothstep(.05, .01, px) * smoothstep(.1, .5, dz);
  float det = smoothstep(.09, .02, px); vec4 a = seixos(q, .30, 61., px), b = seixos(q + 3.3, .13, 71., px); float onde = smoothstep(.40, .62, vn(q * .8 + 9., 53.) + .22 * exp(-dz * 2.2)); c *= 1. - .25 * onde * det * smoothstep(.3, .0, abs(b.a - .5)); c = mix(c, b.rgb * mix(vec3(1.), uAr, .35), b.a * onde * mix(.4, 1., det)); c = mix(c, a.rgb * mix(vec3(1.), uAr, .3), a.a * smoothstep(.45, .7, vn(q * .6 + 2., 54.)) * mix(.4, 1., det));
  for (int i = 0; i < uAn; i++) { vec2 d = q - uAc[i].xy; float R = uAc[i].z, k = length(d) / R, w = px / R + .03; if (k > 1.6) continue; bool dama = uAc[i].w > .5; vec3 cor = uAc[i].w < .5 ? vec3(1., .74, .20) : uAc[i].w < 1.5 ? vec3(.86, .10, .13) : vec3(.10, .08, .14); float anel = dama ? smoothstep(.10, .02, abs(k - .62)) : smoothstep(.12, .02, abs(k - .8)); float luz = 1. + .45 * dot(d, vec2(-.7, -.7)) / R; vec2 e = d + R * vec2(-.12, -.2); c *= 1. - .5 * smoothstep(1.5, .8, length(e) / R); c = mix(c, cor * (luz + (dama ? .55 : -.35) * anel) * (.9 + .2 * g), smoothstep(1. + w, 1. - w, k) * (1. - .8 * smoothstep(.1, .55, d.y / R + .25 * (n - .5) - (dama ? .25 : .5)))); }
  if (uCk > 0.) { vec2 w = q * 3.1 + .5 * vec2(sin(q.y * 4.1 + uT * .9), cos(q.x * 3.7 - uT * .8)); float a1 = abs(vn(w + vec2(uT * .32, uT * .11), 81.) - .5), a2 = abs(vn(w * 1.37 + vec2(-uT * .21, uT * .27) + 5., 82.) - .5), t1 = smoothstep(.13 + px, 0., a1), t2 = smoothstep(.12 + px, 0., a2); c *= 1. + uCk * smoothstep(.0, .16, h) * exp(-h * .8) * (1.5 * t1 * t1 + 1.1 * t2 * t2 - .32); }
  return c; }
void main() { vec2 P = vL.xz, gx = dFdx(P), gy = dFdy(P); vec3 vv = vC - vL; float D = length(vv); vec3 V = vv / D; float pa = max(length(dFdx(V)), length(dFdy(V))), px = max(length(gx), length(gy)), pm = min(length(gx), length(gy));
  // a linha da água lambe a areia
  float dB = uBe > .5 ? linha(P.x) - P.y : 1e3, on = clamp(uOn.x * 22., .12, 1.), lap = on * (.050 * sin(uT * .85 + 1.7 * sin(P.x * .55) + .4) + .022 * sin(P.x * 2.3 + uT * 1.2)) , d = dB - lap; if (dB < -.10) discard;
  // rajadas: manchas lisas e manchas encrespadas que passeiam
  vec2 Pr = mat2(.8, .6, -.6, .8) * P; float raj = smoothstep(.28, .74, vn(Pr * vec2(.17, .30) + vec2(uT * .05, uT * .09), 91.) * .65 + .35 * vn(Pr.yx * vec2(.5, .9) + vec2(-uT * .06, uT * .1), 92.)), raso = uBe > .5 ? smoothstep(0., 1.4, d) : 1.;
  vec2 s = vec2(0.), q = P; vec3 cv = vec3(9e-6, 9e-6, 0.); float k = 2.6;
  for (int i = 0; i < 17; i++) { float f = float(i); vec3 h = h3(vec3(f, 5., 77.)); float a = 2.5 * (h.x - .5), w = f < 5. ? uOn.x : f < 11. ? uOn.y * mix(.45, 1.4, raj) : uOn.z * mix(.15, 1.7, raj); w *= f < 5. ? .62 : .57; w *= mix(f < 5. ? .35 : .75, 1., raso); vec2 dr = vec2(sin(a), cos(a)); float fa = k * dot(dr, q) - uT * sqrt(9.8 * k) * .5 + h.y * 6.2832, e = exp(sin(fa) - 1.), c = e * cos(fa); vec2 ph = k * vec2(dot(dr, gx), dot(dr, gy)); float ff = exp(-.55 * dot(ph, ph)); s += dr * w * 3.05 * c * ff; float v = w * w * (1. - ff * ff); cv += v * vec3(dr.x * dr.x, dr.y * dr.y, dr.x * dr.y); q -= dr * e * .32 / k; k *= 1.29; }
  // anéis de quem tocou a água
  for (int i = 0; i < uTn; i++) { vec2 r = P - uTq[i].xy; float a = uT - uTq[i].z; if (a <= 0. || a > 11.) continue; float R = length(r) + 1e-4, kk = 34. / (1. + .22 * a); r /= R; for (int j = 0; j < 2; j++) { float aj = a - .55 * float(j); if (aj <= 0.) continue; float f = R - .36 * aj, w = .045 + .035 * aj, en = exp(-f * f / (2. * w * w)) * exp(-aj * .42) * uTq[i].w * (.42 - .2 * float(j)) / (1. + .9 * R); vec2 ph = kk * vec2(dot(r, gx), dot(r, gy)); float ff = exp(-.55 * dot(ph, ph)); s += r * en * cos(kk * f) * ff; cv.xy += .5 * en * en * (1. - ff * ff) * r * r; } }
  vec3 N = normalize(vec3(-s.x, 1., -s.y)); vec2 vh = normalize(V.xz + 1e-5); float sv = sqrt(cv.x * vh.x * vh.x + cv.y * vh.y * vh.y + 2. * cv.z * vh.x * vh.y), sl = sqrt(max(0., cv.x * vh.y * vh.y + cv.y * vh.x * vh.x - 2. * cv.z * vh.x * vh.y));
  vec3 R = reflect(-V, N); R.y = abs(R.y) + 1e-3; R = normalize(R); float gR = max(length(dFdx(R)), length(dFdy(R)));
  float nv = clamp(dot(N, V), .0, 1.), F = .02 + .98 * pow(1. - nv, 5. * exp(-2.69 * sv)) / (1. + 22.7 * pow(sv, 1.5)); F = clamp(max(F, uFr * (.55 + .45 * F)), 0., 1.);
  float sh = getShadowMask();
  // o que ela reflete
  vec3 re = ceu(vL, R, 1.6 * sv, vec2(2. * sl * max(V.y, .05) + .35 * gR, 2. * sv + .5 * gR), max(pa * .75, .0009));
  for (int i = 0; i < uVn; i++) { vec3 ra = vec3(uVu[i].z, uVu[i].w * .5, uVu[i].z), o = (vL - vec3(uVu[i].x, uVu[i].w * .46, uVu[i].y)) / ra, dd = R / ra; float ta = -dot(o, dd) / dot(dd, dd); if (ta <= 0.) continue; vec3 c = o + ta * dd; float m = length(c), w = .05 + ta * (2. * sv + px * .2) / uVu[i].z; re = mix(re, uVc[i] * (uLf * .92 + .02) * (.62 + .38 * clamp(c.y + .5, 0., 1.)), smoothstep(1. + w, 1. - w, m) * .92); }
  // o corpo dela: fundo de areia, seixos e o azul que cresce com a profundidade
  float h = prof(d); vec3 T = refract(-V, normalize(vec3(-s.x, 1., -s.y) * vec3(.38, 1., .38)), .75), ff; float dy = max(-T.y, .3); vec2 Q = P + T.xz * h / dy; if (uBe > .5) { h = prof(linha(Q.x) - Q.y); Q = P + T.xz * h / dy; } float Lz = h / dy; vec3 co = mix(uRa, uFu, 1. - exp(-Lz * .75)); co *= 1. - clamp(1.5 * dot(s, uSD.xz), -.45, .45); co *= .93 + .14 * raj;
  vec3 corpo = co; if (uBe > .5 && Lz < 5.) { float hb = prof(linha(Q.x) - Q.y); vec3 ab = exp(-vec3(.80, .17, .21) * (Lz * .8 + hb)); corpo = chao(Q, hb, px * 1.1) * uLf * ab + co * (1. - exp(-Lz * .85)); }
  corpo *= mix(vec3(.46, .47, .62), vec3(1.), sh);
  vec3 c = corpo * (1. - F) + re * mix(.84, 1., sh) * F;
  // sol e luzes: cada ondinha na inclinação certa acende; as que não se veem somam o risco
  vec3 cs = cv + vec3(2.2e-4, 2.2e-4, 0.); if (uSi.y > 0.) { float b = brilho(uSD, V, s, cs); c += uSC * min(uSi.y, 2.2) * (1. - exp(-b * .016 * uSi.y)) * (.35 + .65 * F) * mix(.25, 1., sh); }
  vec3 cl = cv + vec3(5e-5, 1.1e-4, 0.); for (int i = 0; i < uLn; i++) { vec3 L = uLp[i].xyz - vL; float dl = length(L), b = brilho(L / dl, V, s, cl); c += uLc[i] * uLp[i].w * (1. - exp(-b * .012)) * (.35 + .65 * F) * 1.25; }
  // espuma fina na beira, e a renda que ela deixa quando volta
  float a = 1.; if (uBe > .5) { float n1 = d < .7 ? clamp((fbm(Pr * vec2(4.2, 5.4) + vec2(uT * .07, -lap * 6.), 101.) - .5) * 1.9 + .5, 0., 1.) : .5, n2 = vn(P * 23. + vec2(uT * .13, 0.), 102.), fio = smoothstep(.034 + px, .006, abs(d - .02 - .022 * n1)) * smoothstep(.16, .50, n1 * .6 + n2 * .4), zo = smoothstep(.50, .10, d) * smoothstep(-.01, .05, d), re2 = smoothstep(.10 + px * 1.5, .01, abs(n1 - .5 + .10 * (n2 - .5))) * zo * smoothstep(.35, .7, vn(P * vec2(1.3, 2.) + vec2(0., -lap * 5.), 103.)); float es = uEk * clamp(fio * .95 + re2 * .8, 0., 1.); c = mix(c, uEp * mix(vec3(.66, .68, .82), vec3(1.), sh), es);
    a = mix(.30, 1., smoothstep(.0, .75, d)); a = max(max(a, F * smoothstep(0., .1, d)), es); if (d < 0.) { a = max(es, .22 * smoothstep(-.10, -.01, dB)); c = mix(uAr * uLf * .30, uEp, es / max(a, .01)); } }
  // névoa rente, ao longe
  if (uNm > 0.) { float n = fbm(P * vec2(.10, .16) + vec2(uT * .03, uT * .012), 111.); c = mix(c, mix(uNe, uNf, smoothstep(.35, .65, n)), uNm * (1. - exp(-D * .045)) * (.45 + .6 * n)); }
  c = joelho(c); if (a < .01) discard; gl_FragColor = vec4(c, a);
#include <colorspace_fragment>
#include <fog_fragment>
}`;

// ---------------- uniformes ----------------
const COR = ["z", "m", "h", "mc", "sc", "nk", "ra", "fu", "ar", "lf", "es", "ne", "ne2"] as const, UC = ["uZ", "uM", "uH", "uMc", "uSC", "uNk", "uRa", "uFu", "uAr", "uLf", "uEp", "uNe", "uNf"];
const vazio = () => ({ uT: { value: 0 }, uMh: { value: 0 }, uLg: { value: -40 }, uNv: { value: 0 }, uEs: { value: 0 }, uVl: { value: 0 }, uCg: { value: 0 }, uSD: { value: new THREE.Vector3() }, uSi: { value: new THREE.Vector3() }, ...Object.fromEntries(UC.map((k) => [k, { value: new THREE.Color() }])),
  uOn: { value: new THREE.Vector3() }, uRt: { value: new THREE.Vector4() }, uTn: { value: 0 }, uLn: { value: 0 }, uVn: { value: 0 }, uAn: { value: 0 }, uBe: { value: 0 }, uRp: { value: 0.4 }, uFm: { value: 2 }, uNm: { value: 0 }, uFr: { value: 0 }, uEk: { value: 0 }, uCk: { value: 0 }, uB: { value: new Array(NB).fill(0) },
  uTq: { value: Array.from({ length: NT }, () => new THREE.Vector4()) }, uLp: { value: Array.from({ length: NL }, () => new THREE.Vector4()) }, uLc: { value: Array.from({ length: NL }, () => new THREE.Color()) }, uVu: { value: Array.from({ length: NV }, () => new THREE.Vector4()) }, uVc: { value: Array.from({ length: NV }, () => new THREE.Color()) }, uAc: { value: Array.from({ length: NA }, () => new THREE.Vector4()) } }) as Record<string, { value: any }>;
const C2 = new THREE.Color();
/** as luzes da cidade do outro lado, quando ninguém manda as suas */
const cidade = (k: number, cx: number): LuzLago[] => (k <= 0 ? [] : Array.from({ length: 13 }, (_, i) => [cx + (i - 6) * 3.1 + 2.2 * (rnd(i * 3.7) - 0.5), i === 4 ? "#7fd4ff" : i === 9 ? "#ff7f9a" : ["#ffc05e", "#ff9d50", "#ffe0a0"][i % 3], k * (0.55 + 0.6 * rnd(i * 7.9)), 0.9 + 2.3 * rnd(i * 2.3)] as LuzLago));
const poeCeu = (u: Record<string, { value: any }>, { hora = "dia", hora2, mix = 0, luzes, longe, mata = 3.4, sol, estrelas = 1 }: Ceu, t: number, lg: number, cx: number) => { const A = HORAS[hora], B = HORAS[hora2 ?? hora], m = hora2 ? mix : 0, k = A.k.map((v, i) => mx(v, B.k[i], m)), v3 = (a: V3, b: V3) => a.map((v, i) => mx(v, b[i], m)) as V3;
  u.uT.value = t; u.uMh.value = mata; u.uLg.value = longe ?? lg; const lava = (1 - estrelas) * Math.min(1, k[2]); u.uCg.value = lava; u.uNv.value = mx(A.nv, B.nv, m) * (1 - 0.85 * lava); u.uEs.value = k[0] * estrelas; u.uVl.value = k[1] * estrelas; COR.forEach((c, i) => u[UC[i]].value.set(A[c]).lerp(C2.set(B[c]), m)); u.uSD.value.set(...(sol ?? v3(A.sd, B.sd))).normalize(); u.uSi.value.set(...v3(A.si, B.si)); u.uOn.value.set(...v3(A.on, B.on));
  const L = (luzes ?? cidade(k[2], cx)).filter((l) => l[2] > 0).slice(0, NL); u.uLn.value = L.length; L.forEach(([x, c, f, y = 1.8, z], i) => { u.uLp.value[i].set(x, y, z ?? u.uLg.value, f); u.uLc.value[i].set(c); }); return k; };

const FOLHAS = ["#e8742c", "#f2b134", "#c9452e", "#8fae3a", "#d98f2f"];
const folha = (i: number) => superficie(`lago-folha${i}`, (u, v) => { const a = (u - 0.5) * 2, y = v - 0.5, w = 0.34 * Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.94 + 0.03)), 0.75) * (1 + 0.16 * Math.abs(Math.sin(v * 13 + i))); return [a * w, 0.10 * a * a * (0.6 + rnd(i * 3)) + (0.12 + 0.12 * rnd(i * 9)) * y * y - 0.02 * Math.cos(a * 9 + v * 14), y]; }, 14, 18, 0.008);
const pena = () => superficie("lago-pena", (u, v) => { const a = (u - 0.5) * 2, y = v - 0.5, w = v < 0.16 ? 0.012 : 0.14 * Math.pow(Math.sin(Math.PI * Math.min(1, (v - 0.13) / 0.87 * 0.93 + 0.05)), 0.6) * (1 - 0.18 * Math.max(0, Math.sin(v * 41)) ** 8); return [a * w + 0.12 * y * y, 0.13 * y * y + 0.03 * (1 - a * a) + (Math.abs(a) < 0.12 ? 0.012 : 0), y]; }, 14, 44, 0.006);

export const AguaLago: React.FC<AguaP> = ({ p = [0, 0, 0], ry = 0, t = 0, x = [-4, 4], z = [-8, 0], toques = [], vultos = [], beira = z[1], rampa = 0.42, fundo = 2.1, onda = 1, achados = true, sem = 0, ...ceu }) => {
  const a2 = arte2(), m = React.useMemo(() => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS(a2 ? SOMBRA : "#include <shadowmap_pars_fragment>"), uniforms: { ...THREE.UniformsUtils.merge([THREE.UniformsLib.lights, THREE.UniformsLib.fog]), ...vazio() }, lights: true, fog: true, transparent: true, depthWrite: true }), [a2]), u = m.uniforms;
  const cx = (x[0] + x[1]) / 2, k = poeCeu(u, ceu, t, Math.min(z[0] - 14, -34), cx), zb = (X: number) => (typeof beira === "function" ? beira(X) : beira ?? 0), tem = beira !== null; u.uOn.value.multiplyScalar(onda); u.uRt.value.set(x[0], x[1], z[0], z[1]); u.uBe.value = tem ? 1 : 0; u.uRp.value = rampa; u.uFm.value = fundo; u.uNm.value = k[3]; u.uFr.value = k[4]; u.uEk.value = k[5]; u.uCk.value = k[6];
  if (tem) for (let i = 0; i < NB; i++) u.uB.value[i] = zb(mx(x[0], x[1], i / (NB - 1)));
  const T = toques.filter((q) => t > q[2] && t - q[2] < 11).slice(-NT); u.uTn.value = T.length; T.forEach((q, i) => u.uTq.value[i].set(...q)); u.uVn.value = Math.min(NV, vultos.length); vultos.slice(0, NV).forEach(([X, Z, r, h, c], i) => { u.uVu.value[i].set(X, Z, r, h); u.uVc.value[i].set(c); });
  // o que a cidade deixou: no fundo, moedas e duas pedras de dama; em cima, folhas e uma pena de cisne
  const larg = Math.min(6, x[1] - x[0]), ach = achados && tem; u.uAn.value = ach ? NA : 0; if (ach) ([[-0.17, 0.55, 0.075, 1], [0.05, 0.86, 0.075, 2], [0.19, 0.50, 0.040, 0], [0.225, 0.66, 0.036, 0], [-0.05, 0.42, 0.038, 0], [0.33, 0.83, 0.040, 0]] as number[][]).forEach(([a, d, r, q], i) => { const X = cx + a * larg + 0.1 * (rnd(i + sem * 7) - 0.5); u.uAc.value[i].set(X, zb(X) - d, r, q); });
  const boia = (i: number, a: number, d: number): [V3, V3] => { const X = cx + a * larg + 0.05 * Math.sin(t * 0.31 + i * 2.1), Z = zb(X) - d + 0.05 * Math.sin(t * 0.43 + i * 1.7); return [[X, 0.008 + 0.004 * Math.sin(t * 1.3 + i * 2), Z], [0.05 * Math.sin(t * 1.1 + i), rnd(i * 3.3 + sem) * 6.3 + 0.18 * Math.sin(t * 0.27 + i), 0.05 * Math.sin(t * 0.9 + i * 3)]]; };
  return <group position={p} rotation={[0, ry, 0]}><mesh geometry={plano()} material={m} receiveShadow renderOrder={-1} frustumCulled={false} userData={OPACO} />
    {ach ? <>{([[-0.31, 0.13, 0.10], [-0.275, 0.21, 0.078], [0.14, 1.75, 0.095], [0.40, 0.16, 0.088], [-0.12, 2.9, 0.085]] as V3[]).map(([a, d, s], i) => { const [q, r] = boia(i, a, d); return <P key={i} geo={folha(i)} p={q} r={r} s={s} m="folha" c={FOLHAS[(i + sem) % 5]} />; })}{(() => { const [q, r] = boia(9, 0.27, 1.15); return <P geo={pena()} p={[q[0], q[1] + 0.004, q[2]]} r={r} s={0.24} m="papel" c="#fffaf2" />; })()}</> : null}
    {k[3] > 0.3 ? <Nevoa u={u} k={(k[3] - 0.3) / 0.7} /> : null}</group>; };
const OPACO = { treatAsOpaque: true };
let pl: THREE.BufferGeometry | null = null; const plano = () => { if (!pl) { pl = new THREE.BufferGeometry(); pl.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1], 3)); pl.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); pl.setIndex([0, 1, 2, 2, 1, 3]); } return pl; };

// ---------------- a névoa que fica em cima da água de manhã: folhas finas empilhadas ----------------
const NF = 12;
const NV_VS = /* glsl */ `uniform vec4 uRt; varying vec3 vL; varying float vA; void main() { vA = (float(gl_InstanceID) + .5) / ${NF}.; vL = vec3(mix(uRt.x, uRt.y, position.x), .03 + 1.15 * vA * vA, mix(uRt.z, uRt.w, position.z)); vec4 w = modelMatrix * vec4(vL, 1.); vL.y = distance(cameraPosition, w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const NV_FS = /* glsl */ `uniform vec4 uRt; uniform float uT, uK; uniform vec3 uNe, uNf; varying vec3 vL; varying float vA; ${RUIDO}
void main() { vec2 P = vL.xz; float n = fbm(P * vec2(.13, .30) + vec2(uT * (.05 + .03 * vA), uT * .02) + vA * .7, 121.), a = smoothstep(.40 + .20 * vA, .70, n) * (1. - .6 * vA) * .30; a *= smoothstep(3., 11., vL.y) * smoothstep(0., 1.5, P.x - uRt.x) * smoothstep(0., 1.5, uRt.y - P.x) * smoothstep(0., 1.2, P.y - uRt.z) * smoothstep(.6, 4.5, uRt.w - P.y); vec3 c = mix(uNf, uNe, smoothstep(.3, .7, vn(P * .13 + uT * .01, 122.) * .7 + .3 * vA)); gl_FragColor = vec4(c, a * uK);
#include <colorspace_fragment>
}`;
const Nevoa: React.FC<{ u: Record<string, { value: any }>; k: number }> = ({ u, k }) => { const i = React.useMemo(() => { const m = new THREE.ShaderMaterial({ vertexShader: NV_VS, fragmentShader: NV_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uRt: u.uRt, uT: u.uT, uNe: u.uNe, uNf: u.uNf, uK: { value: 1 } } }), q = new THREE.InstancedMesh(plano(), m, NF); for (let j = 0; j < NF; j++) q.setMatrixAt(j, new THREE.Matrix4()); q.frustumCulled = false; q.renderOrder = 1; return q; }, [u]); (i.material as THREE.ShaderMaterial).uniforms.uK.value = k; return <primitive object={i} />; };

// ---------------- o mesmo céu, atrás de tudo (opcional): casa com o reflexo estrela por estrela ----------------
const CE_VS = /* glsl */ `varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * position, 1.); gl_Position = p.xyww; gl_Position.z *= .99999; }`;
const CE_FS = /* glsl */ `varying vec3 vD; uniform vec3 uO; uniform vec4 uLp[${NL}]; uniform vec3 uLc[${NL}]; uniform int uLn; ${RUIDO}${CEU}${JOELHO}
void main() { vec3 r = normalize(vD); float px = max(length(dFdx(r)), length(dFdy(r))) * .75; vec3 c = ceu(uO, r.y < 0. ? normalize(vec3(r.x, .0005, r.z)) : r, 0., vec2(0.), max(px, .0009)); float a = acos(clamp(dot(r, uSD), -1., 1.)); c = mix(c, uSC * 1.3, uSi.z * smoothstep(.036 + px, .036 - px, a) * smoothstep(-.01, .03, r.y));
  for (int i = 0; i < uLn; i++) { float b = acos(clamp(dot(r, normalize(uLp[i].xyz - uO)), -1., 1.)); c += uLc[i] * uLp[i].w * (1.3 * smoothstep(.0045 + px, .0035 - px * .5, b) + .30 * exp(-b * b / .0004)); } gl_FragColor = vec4(joelho(c), 1.);
#include <colorspace_fragment>
}`;
/** o céu de `AguaLago` como pano de fundo. As mesmas `hora`, `hora2`, `mix`, `luzes`, `longe`, `mata`, `sol`; `p` e `ry` da água; `cx` = meio dela em x */
export const CeuLago: React.FC<Ceu & { t?: number; p?: V3; ry?: number; cx?: number }> = ({ t = 0, p = [0, 0, 0], ry = 0, cx = 0, ...c }) => { const { camera } = useThree(), m = React.useMemo(() => new THREE.ShaderMaterial({ vertexShader: CE_VS, fragmentShader: CE_FS, side: THREE.BackSide, depthWrite: false, uniforms: { ...vazio(), uO: { value: new THREE.Vector3() } } }), []); poeCeu(m.uniforms, c, t, -34, cx); const o = m.uniforms.uO.value as THREE.Vector3; o.copy(camera.position).sub(new THREE.Vector3(...p)).applyAxisAngle(new THREE.Vector3(0, 1, 0), -ry);
  return <mesh material={m} rotation={[0, ry, 0]} frustumCulled={false} renderOrder={-10}><sphereGeometry args={[1, 48, 32]} /></mesh>; };
