// Malha toon da v4: cor em 3 tons + contorno por casca invertida com espessura CONSTANTE NA TELA (nunca menos de ≈ 2 px), igual em
// boneco, objeto e cenário de perto. Tubos e troncos gerados por quadro, para braço, perna e coluna dobrarem inteiros.
import React from "react";
import * as THREE from "three";
import { canvasTex, G } from "../paint";
import { V3 } from "./num";
import { ARTE, Gente } from "../pecas/arte";
import { amacia, mat as matP } from "../pecas/materia";
import { vestePele } from "../pecas/pele";
import { Fio, cabeloM } from "../pecas/cabelo";

export const INK = "#1a1530";
const ramp = (a: number[]) => { const t = new THREE.DataTexture(new Uint8Array(a), a.length, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
/** arte 2: a mesma cor em passagem macia (o boneco continua desenho, sem degrau duro) */
const rampM = (a: number[]) => { const t = ramp(a); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
const M_BODY = rampM([78, 92, 120, 168, 214, 244, 255]), M_SKIN = rampM([150, 158, 178, 208, 236, 252, 255]);
const R_BODY = ramp([96, 96, 176, 255]), R_SKIN = ramp([150, 150, 205, 255]), R_SOFT = ramp([120, 170, 215, 255]);
const tc = new Map<string, THREE.MeshToonMaterial>();
/** cor toon: corpo (3 tons marcados), pele (sombra lilás clara), mole (cenário) */
export const toonM = (c: string, k: "body" | "skin" | "soft" = "body", map?: THREE.Texture, extra?: { side?: THREE.Side; op?: number; em?: string; ei?: number }) => {
  const v2 = ARTE.v === 2, key = `${v2 ? 2 : 1}|${c}|${k}|${map?.uuid ?? ""}|${extra?.side ?? ""}|${extra?.op ?? ""}|${extra?.em ?? ""}|${extra?.ei ?? ""}`; let m = tc.get(key);
  if (!m) { m = new THREE.MeshToonMaterial({ color: c, gradientMap: v2 ? (k === "skin" ? M_SKIN : M_BODY) : k === "skin" ? R_SKIN : k === "soft" ? R_SOFT : R_BODY, map: map ?? null, side: extra?.side ?? THREE.FrontSide }); if (extra?.op !== undefined) { m.transparent = true; m.opacity = extra.op; } if (extra?.em) { m.emissive.set(extra.em); m.emissiveIntensity = extra.ei ?? 1; } if (v2) { if (k === "skin") vestePele(m); amacia(m, "toon2"); } tc.set(key, m); }
  return m;
};
/** cabelo de cor lisa: na arte 2 ganha fio e brilho; antes dela, o toon de sempre */
export const fioLiso = (c: string): THREE.Material => (ARTE.v === 2 ? cabeloM(c, () => { const m = new THREE.MeshToonMaterial({ color: c, gradientMap: M_BODY }); return amacia(m, "toon2"); }) : toonM(c));
const oc = new Map<string, THREE.MeshBasicMaterial>();
/** contorno: `w` = espessura no mundo (m); mínimo `px` pixels numa tela de 1080 de altura */
export const inkM = (w: number, px = 2.3, c = INK, pz = 0) => {
  const ww = Math.max(1e-6, Number(w.toPrecision(2))), zz = Number((ww * pz).toPrecision(2)), key = `${ww}|${px}|${c}|${zz}`; let m = oc.get(key);
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide }); const u = { olw: { value: ww }, olp: { value: px }, olz: { value: zz } };
    m.onBeforeCompile = (s) => { s.uniforms.olw = u.olw; s.uniforms.olp = u.olp; s.uniforms.olz = u.olz; s.vertexShader = "uniform float olw;\nuniform float olp;\nuniform float olz;\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
  vec3 oN = normalize(normalMatrix * normal); vec2 oD = (projectionMatrix * vec4(oN, 0.0)).xy; float oL = length(oD);
  float oF = max(olp / 540.0 * gl_Position.w, olw * projectionMatrix[1][1]); // finito também para vértice atrás da câmera (senão a casca cobre a tela)
  if (oL > 1e-5) { oD /= oL; float asp = projectionMatrix[1][1] / projectionMatrix[0][0]; gl_Position.xy += vec2(oD.x / asp, oD.y) * oF; }
  if (olz != 0.0 && -mvPosition.z > abs(olz) * 3.0) { vec4 oQ = projectionMatrix * vec4(mvPosition.xyz + vec3(0.0, 0.0, olz), 1.0); gl_Position.z = oQ.z / oQ.w * gl_Position.w; } // traço puxado para a câmera: mecha encostada na cabeça não perde a linha; negativo = empurrado para trás: dobra de pano não ganha risco no meio`); };
    m.customProgramCacheKey = () => "ink-v4d"; oc.set(key, m);
  }
  return m;
};
/** espessura de contorno (mundo) que os objetos herdam do boneco/cena; TX = cor de luz sobre os rostos */
export const Traco = React.createContext(0.011);
const O3: V3 = [0, 0, 0];
export const TM: React.FC<{ geo: THREE.BufferGeometry; c: string; p?: V3; r?: V3; s?: V3 | number; q?: THREE.Quaternion; mk?: "body" | "skin" | "soft"; map?: THREE.Texture; ol?: number; noOl?: boolean; sh?: boolean; rs?: boolean; mat?: THREE.Material; o?: number; /** puxa o traço para a câmera, em espessuras */ pz?: number }> = ({ geo, c, p, r, s, q, mk, map, ol = 1, noOl, sh = true, rs, mat, o, pz }) => {
  const w = React.useContext(Traco), gente = React.useContext(Gente), nova = ARTE.v === 2 && !gente, fio = React.useContext(Fio); // arte 2: cenário sem contorno, com matéria (o que não tem peça nova ainda ganha pintura fosca com quina gasta)
  return (<group position={p ?? O3} scale={(s ?? 1) as any} {...(q ? { quaternion: q } : { rotation: r ?? O3 })}>
    <mesh geometry={geo} material={mat ?? (nova ? matP(mk === "skin" ? "pele" : mk === "body" ? "plastico" : "liso", c, map ? { map } : undefined) : fio === c && !map && ARTE.v === 2 ? fioLiso(c) : toonM(c, mk, map))} castShadow={sh} receiveShadow={rs || nova} renderOrder={o} />
    {noOl || nova ? null : <mesh geometry={geo} material={inkM(w * ol, undefined, undefined, pz)} renderOrder={o} />}
  </group>);
};
const sphereCap = (r: number, th: number) => new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, 0, th);
export const GEO = {
  sph: new THREE.SphereGeometry(0.5, 48, 32), /** cabeça e close: silhueta sem quina */ esf: new THREE.SphereGeometry(0.5, 96, 64), sphL: new THREE.SphereGeometry(0.5, 20, 14), sphM: new THREE.SphereGeometry(0.5, 36, 24), hemi: sphereCap(0.5, Math.PI / 2), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 56), cone: new THREE.ConeGeometry(0.5, 1, 24), capo: new THREE.CapsuleGeometry(0.5, 1, 8, 20),
  /** mecha: ponta fina e macia */ mecha: new THREE.LatheGeometry([[0.001, -0.5], [0.3, -0.48], [0.46, -0.36], [0.5, -0.2], [0.42, 0.05], [0.27, 0.28], [0.12, 0.44], [0.04, 0.495], [0.001, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 18),
  tor: new THREE.TorusGeometry(0.5, 0.09, 16, 80), torF: new THREE.TorusGeometry(0.5, 0.045, 12, 64),
};
/** tubo por uma lista de pontos com raio por ponto; pontas fechadas com meia esfera. Reaproveita a mesma geometria a cada quadro. */
export class Tubo {
  g = new THREE.BufferGeometry(); n: number; m: number; pos: Float32Array; nor: Float32Array;
  /** quanto cada ponta arredonda (0 = corte reto) */ c0 = 1; c1 = 1;
  constructor(n: number, m = 12) {
    this.n = n; this.m = m; const v = (n + 4) * (m + 1); this.pos = new Float32Array(v * 3); this.nor = new Float32Array(v * 3); const uv = new Float32Array(v * 2), idx: number[] = [];
    for (let i = 0; i < n + 4; i++) for (let j = 0; j <= m; j++) { uv[(i * (m + 1) + j) * 2] = j / m; uv[(i * (m + 1) + j) * 2 + 1] = i / (n + 3); if (i < n + 3 && j < m) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); } }
    this.g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); this.g.setAttribute("normal", new THREE.BufferAttribute(this.nor, 3)); this.g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.g.setIndex(idx); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  }
  /** pts = eixo (n pontos), rad(u) = [raio, achatamento em z]; up0 = direção «para a frente» no começo */
  set(pts: THREE.Vector3[], rad: (u: number) => [number, number], up0: THREE.Vector3) {
    const { n, m } = this, T = new THREE.Vector3(), N = up0.clone(), Bn = new THREE.Vector3(); let k = 0;
    const row = (c: THREE.Vector3, r: number, rz: number, cap: number) => { for (let j = 0; j <= m; j++) { const a = (j / m) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        const x = Bn.x * sa * r + N.x * ca * rz, y = Bn.y * sa * r + N.y * ca * rz, z = Bn.z * sa * r + N.z * ca * rz;
        this.pos[k] = c.x + x; this.pos[k + 1] = c.y + y; this.pos[k + 2] = c.z + z; const nx = Bn.x * sa * rz + N.x * ca * r + T.x * cap * (r + 1e-3), ny = Bn.y * sa * rz + N.y * ca * r + T.y * cap * (r + 1e-3), nz = Bn.z * sa * rz + N.z * ca * r + T.z * cap * (r + 1e-3), l = Math.hypot(nx, ny, nz) || 1;
        this.nor[k] = nx / l; this.nor[k + 1] = ny / l; this.nor[k + 2] = nz / l; k += 3; } };
    for (let i = 0; i < n; i++) {
      T.copy(pts[Math.min(n - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]); if (T.lengthSq() < 1e-12) T.set(0, 1, 0); T.normalize();
      N.sub(T.clone().multiplyScalar(N.dot(T))); if (N.lengthSq() < 1e-8) N.set(T.y, -T.x, 0.01).sub(T.clone().multiplyScalar(T.y * T.x - T.x * T.y)); N.normalize(); Bn.crossVectors(N, T).negate();
      const [r, rz] = rad(i / (n - 1));
      if (i === 0) { const c = pts[0], q = this.c0, f = 0.7 + 0.24 * (1 - q); row(c.clone().addScaledVector(T, -r * 0.42 * q), r * 0.02, rz * 0.02, -40); row(c.clone().addScaledVector(T, -r * 0.3 * q), r * f, rz * f, -1 - 2 * (1 - q)); }
      row(pts[i], r, rz, 0);
      if (i === n - 1) { const c = pts[n - 1]; row(c.clone().addScaledVector(T, r * 0.3), r * 0.7, rz * 0.7, 1); row(c.clone().addScaledVector(T, r * 0.42), r * 0.02, rz * 0.02, 40); }
    }
    this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true; return this.g;
  }
}
/** curva macia por 3 pontos (ombro, cotovelo, punho), com a dobra arredondada */
export const dobra = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, n: number, soft = 0.42): THREE.Vector3[] => {
  const p = b.clone().lerp(a, soft), q = b.clone().lerp(c, soft), L1 = a.distanceTo(p), L3 = q.distanceTo(c), L2 = p.distanceTo(b) + b.distanceTo(q), tot = L1 + L2 * 0.85 + L3, out: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) { let s = (i / (n - 1)) * tot; if (s <= L1) out.push(a.clone().lerp(p, L1 ? s / L1 : 0)); else if ((s -= L1) <= L2 * 0.85) { const u = s / (L2 * 0.85), v = 1 - u; out.push(new THREE.Vector3().addScaledVector(p, v * v).addScaledVector(b, 2 * u * v).addScaledVector(q, u * u)); } else out.push(q.clone().lerp(c, L3 ? Math.min(1, (s - L2 * 0.85) / L3) : 1)); }
  return out;
};
export const useTubo = (n: number, m = 12) => React.useMemo(() => new Tubo(n, m), [n, m]);
/** segmento reto entre dois pontos (cabo, poste, perna de tripé) */
export const Seg: React.FC<{ a: V3; b: V3; r: number; r2?: number; c: string; ol?: number; noOl?: boolean; mk?: "body" | "soft" | "skin"; mat?: THREE.Material; sh?: boolean }> = ({ a, b, r, r2, c, ol, noOl, mk, mat, sh }) => {
  const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length() || 1e-4, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize()), m = A.add(D.multiplyScalar(0.5));
  const geo = React.useMemo(() => new THREE.CylinderGeometry(r2 ?? r, r, 1, 16), [r, r2]);
  return <TM geo={geo} c={c} p={[m.x, m.y, m.z]} q={q} s={[1, L, 1]} ol={ol} noOl={noOl} mk={mk} mat={mat} sh={sh} />;
};
/** plano com desenho, sempre virado para a câmera (marcas de anime, faíscas) */
export const Placa: React.FC<{ t: THREE.Texture; p: V3; s: number | [number, number]; cam: V3; rot?: number; op?: number; o?: number; dt?: boolean }> = ({ t, p, s, cam, rot = 0, op = 1, o = 20, dt = true }) => {
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...cam), new THREE.Vector3(...p), new THREE.Vector3(0, 1, 0))).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rot));
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }), [t]); m.opacity = op; m.depthTest = dt;
  const [w, h] = typeof s === "number" ? [s, s] : s;
  return op <= 0.01 ? null : <mesh position={p} quaternion={q} material={m} renderOrder={o}><planeGeometry args={[w, h]} /></mesh>;
};
export const desenho = (key: string, w: number, h: number, ppu: number, f: (g: G) => void, max?: number) => canvasTex(`v4-${key}`, w, h, ppu, f, max);
