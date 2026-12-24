// O QUE AS PEÇAS DA CALHA dividem: bloco denso (dá para morder, furar, amassar), cor por vértice e o "gasto" pintado no próprio desenho.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { V3, mix } from "../../v4/num";
import { geo, superficie } from "../formas";

export type C3 = [number, number, number];
/** cor com alfa por vértice (para o pó que se desfaz na beira) */
export type C4 = [number, number, number, number];
export const gs = (d: number, w: number) => Math.exp(-((d / w) ** 2));
const tn = new Map<string, C3>();
/** cor em luz linear, para a cor por vértice */
export const tinta = (h: string): C3 => { let c = tn.get(h); if (!c) { const k = new THREE.Color(h); tn.set(h, (c = [k.r, k.g, k.b])); } return c; };
export const mist = (a: C3, b: C3, k: number): C3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
export const vez = (a: C3, k: number): C3 => [a[0] * k, a[1] * k, a[2] * k];

/** caixa de quina redonda com a malha densa: `n` = divisões por lado; `f` mexe no ponto (p) sabendo para onde a face olha (nn); `cor` = cor por vértice. UV visto de cima (x, z) */
export const bloco = (k: string, s: V3, rd: number, n: V3, f?: (p: THREE.Vector3, nn: THREE.Vector3) => void, cor?: (p0: THREE.Vector3, nn: THREE.Vector3) => C3) => geo(`gzb-${k}`, () => {
  const g = mergeVertices(new THREE.BoxGeometry(1, 1, 1, ...n).deleteAttribute("uv").deleteAttribute("normal"), 1e-5), a = g.attributes.position, K = 3, uv: number[] = [], cs: number[] = [], p = new THREE.Vector3(), p0 = new THREE.Vector3(), d = new THREE.Vector3();
  const at = (t: number, N: number, L: number) => { const i = Math.round((t + 0.5) * N), h = L / 2; return i <= K ? -h + (rd * i) / K : i >= N - K ? h - (rd * (N - i)) / K : mix(-h + rd, h - rd, (i - K) / (N - 2 * K)); }, pr = (v: number, L: number) => Math.max(-L / 2 + rd, Math.min(L / 2 - rd, v));
  for (let i = 0; i < a.count; i++) { p.set(at(a.getX(i), n[0], s[0]), at(a.getY(i), n[1], s[1]), at(a.getZ(i), n[2], s[2])); p0.set(pr(p.x, s[0]), pr(p.y, s[1]), pr(p.z, s[2])); d.copy(p).sub(p0).normalize(); p.copy(p0).addScaledVector(d, rd); p0.copy(p); if (cor) cs.push(...cor(p0, d)); f?.(p, d); a.setXYZ(i, p.x, p.y, p.z); uv.push(p0.x / s[0] + 0.5, 0.5 - p0.z / s[2]); }
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); if (cor) g.setAttribute("color", new THREE.Float32BufferAttribute(cs, 3)); g.computeVertexNormals(); return g; });

/** superfície por fórmula com cor por vértice e, se quiser, UV próprio: `f` devolve [ponto, cor, uv?] */
export const pele = (k: string, f: (u: number, v: number) => [V3, C3 | C4, [number, number]?], nu: number, nv: number) => geo(`gzs-${k}|${nu}|${nv}`, () => { const cs: number[] = [], uv: number[] = [], g = superficie(`gz-${k}`, (u, v) => { const [p, c, q] = f(u, v); cs.push(...c); uv.push(...(q ?? [u, v])); return p; }, nu, nv); g.setAttribute("color", new THREE.Float32BufferAttribute(cs, Math.round(cs.length / (uv.length / 2)))); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g; });

/** liga cor por vértice (`cor`) e/ou o gasto pintado no desenho (`alfa`): onde o canvas tem alfa 0,5 o verniz e o metal somem e fica fosco. O material precisa ter `sem` próprio (é guardado por chave) */
export const veste = (m: THREE.MeshPhysicalMaterial, o: { cor?: boolean; alfa?: number; bump?: number; /** beira de pó, pelo alfa do vértice: "grao" = some em grão, sem escrever profundidade (senão o N8AO pinta cada grão de preto); "miolo" = só a parte cheia, opaca */ po?: "grao" | "miolo" }) => { if (m.userData.gz) return m; m.userData.gz = 1; if (o.cor) m.vertexColors = true; if (o.bump) m.bumpScale = o.bump; if (o.po === "miolo") m.alphaTest = 0.93;
  if (o.po === "grao") { m.alphaHash = true; m.transparent = true; m.depthWrite = false; const antes = m.onBeforeCompile, k = m.customProgramCacheKey(); m.onBeforeCompile = (s, R) => { antes.call(m, s, R); s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "diffuseColor.a = 1.;\n#include <opaque_fragment>"); }; m.customProgramCacheKey = () => `${k}|gzpo`; }
  if (o.alfa) { const antes = m.onBeforeCompile, k = m.customProgramCacheKey(), r = o.alfa.toFixed(2); m.onBeforeCompile = (s, R) => { antes.call(m, s, R); s.fragmentShader = s.fragmentShader.replace("float roughnessFactor = gR_;", `float wG = clamp((1. - diffuseColor.a) * 2., 0., 1.); float roughnessFactor = mix(gR_, ${r}, wG);`).replace("float metalnessFactor = gMe_;", "float metalnessFactor = gMe_ * (1. - wG);").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\n material.clearcoat *= 1. - wG;\n#endif"); }; m.customProgramCacheKey = () => `${k}|gz${r}`; }
  return m; };
