// CIDADE CONGELADA (TP16). `GELO.value` 0..1 = quanto gelou; 0 (o padrão) deixa tudo como sempre foi. Neve no que olha para cima, geada no resto; rio vira gelo e vidro fica fosco.
// `GELO_DE` = [x, y, z, raio]: raio > 0, só gelou DENTRO dele (a onda que congela, crescendo); raio < 0, só gelou FORA (a gota que derrete, crescendo). Gente e roupa nunca gelam. `GELO_NAO` = [x, y, z, raio]: peça de mão que fica de fora (a colher).
// O filme acerta os três no render, a cada quadro: valem para a tela inteira.
import * as THREE from "three";
export const GELO = { value: 0 }, GELO_DE = { value: new THREE.Vector4(0, 0, 0, 1e6) }, GELO_NAO = { value: new THREE.Vector4(0, -999, 0, 0.01) };
export const UG = { uGelo: GELO, uGeloDe: GELO_DE, uGeloNao: GELO_NAO };
/** a luz do frio: céu, sol e ar perdem o rosa e o verde conforme `GELO`. O dia fica branco-azulado; a noite, azul fundo com a lâmpada quente por contraste */
const DIA = { zen: "#7fb2e2", hor: "#dcebf8", opo: "#c2d8ee", halo: "#ffffff", sol: "#eaf3ff", hs: "#cfe2fb", hc: "#a9bbd8", nev: "#dbe8f5" }, NOITE = { zen: "#0b1c4e", hor: "#2f5596", opo: "#21427f", halo: "#86b4f0", sol: "#b4d2ff", hs: "#5f8ad4", hc: "#2a3f78", nev: "#2c4f90" };
export const frio = <H extends { noite: number; si: number } & Record<keyof typeof DIA, string>>(h: H): H => { const g = Math.min(1, Math.max(0, GELO.value)) * 0.85; if (g < 0.01) return h; const q = { ...h }; for (const k of Object.keys(DIA) as (keyof typeof DIA)[]) (q as any)[k] = `#${new THREE.Color(h[k]).lerp(new THREE.Color(DIA[k]).lerp(new THREE.Color(NOITE[k]), h.noite), g).getHexString()}`; return q; };
/** gelo quebra em placa de canto vivo (células), não em minhoca; some de longe.
 * `geada(cor, normal do mundo, ponto do mundo)` pinta e devolve [quanto gelou, quanto é neve] */
export const GELO_GLSL = /* glsl */ `uniform float uGelo; uniform vec4 uGeloDe, uGeloNao;
float hGe(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float nGe(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hGe(i), hGe(i + vec2(1, 0)), f.x), mix(hGe(i + vec2(0, 1)), hGe(i + vec2(1, 1)), f.x), f.y); }
vec2 geada(inout vec3 c, vec3 n, vec3 p) { vec2 w = abs(n.y) > .6 ? p.xz : abs(n.x) > abs(n.z) ? p.zy : p.xy; float fw_ = fwidth(w.x) + fwidth(w.y); float a = .6 * nGe(w * 1.7) + .4 * nGe(w * 6.3 + 4.), D = distance(p, uGeloDe.xyz) + 5. * (a - .5) * min(1., abs(uGeloDe.w) * .2), R = uGeloDe.w; float g = uGelo * (R >= 0. ? 1. - smoothstep(R - 2.5, R, D) : smoothstep(-R, -R + 2.5, D));
  if (g < .002) return vec2(0.); float ne = g * smoothstep(.42, .62, n.y + .5 * (a - .5)); vec2 q = w * 5. + .5 * nGe(w * 4.), iq = floor(q), fq = fract(q); float cr = 0., pt = 1. - smoothstep(.01, .05, fw_); if (pt > .01) { float d1 = 9., d2 = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + vec2(hGe(iq + o), hGe(iq + o + 17.)) - fq; float dd = dot(r, r); if (dd < d1) { d2 = d1; d1 = dd; } else d2 = min(d2, dd); } cr = (1. - smoothstep(.0, .10, sqrt(d2) - sqrt(d1))) * pt; } float v = g * clamp(.34 + .5 * (a - .4) + .20 * cr, 0., .86); float l = dot(c, vec3(.3, .5, .2));
  c = mix(c, vec3(.40, .56, .74) + .55 * l, v); c = mix(c, vec3(.80, .87, .97) * (.84 + .20 * a), ne); return vec2(g, ne); }
`;
