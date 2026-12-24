// O boneco da v4: um esqueleto só para todo o elenco, no desenho 3D do V5. Coluna, braços e pernas são tubos que dobram; rosto vivo;
// cabelo, boné, cordões e brincos com atraso próprio (mola calculada desde o começo do plano, quadro a quadro, sem estado).
import { ESTILO2 } from "./estilos";
import React from "react";
import * as THREE from "three";
import { ell, rrect } from "../paint";
import { V3, add3, cl, rnd, sm } from "./num";
import { Gente, arte2 } from "../pecas/arte";
import { AzCabeca, Careta, SemNariz, careta, entra, aFrente } from "./careta";
import { Fio } from "../pecas/cabelo";
import { Def, J, Pessoa, Pose, World, solve, Hand } from "./atuar";
import { FaceTex } from "./rosto";
import { roupa } from "./elenco";
import { CorpoVestido, roupaDe } from "../pecas/roupa/Corpo";
import { TenisNovo } from "../pecas/oficio/tenis";
import { GEO, INK, Placa, TM, Traco, Tubo, desenho, dobra, fioLiso, inkM, toonM, useTubo } from "./malha";
import { Funde } from "./funde";

const v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
const shell = (() => { const g = new THREE.SphereGeometry(0.507, 72, 56, 0, Math.PI), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.3 + 0.5, p.getY(i) / 1.3 + 0.5); uv.needsUpdate = true; return g; })();
const boltG = (() => { const P: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]], s = new THREE.Shape(); P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1 }); g.translate(0, 0, -0.035); return g; })();
/** raio com contorno próprio (formas de quina viva: casca aumentada, não a do sombreador) */
const boltOl = (() => { const P: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]]; const c = [0.025, 0.15], out: [number, number][] = []; const n = P.length;
  for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], d = P[(i + 1) % n], e1 = [b[0] - a[0], b[1] - a[1]], e2 = [d[0] - b[0], d[1] - b[1]], n1 = [e1[1], -e1[0]], n2 = [e2[1], -e2[0]], l1 = Math.hypot(...(n1 as [number, number])) || 1, l2 = Math.hypot(...(n2 as [number, number])) || 1; let m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2]; const lm = Math.hypot(m[0], m[1]) || 1; m = [m[0] / lm, m[1] / lm]; const cs = Math.max(0.45, (m[0] * n1[0]) / l1 + (m[1] * n1[1]) / l1); out.push([b[0] - (m[0] / cs) * 0.02, b[1] - (m[1] / cs) * 0.02]); }
  void c; const s = new THREE.Shape(); out.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.11, bevelEnabled: false }); g.translate(0, 0, -0.055); return g; })();
const inkBack = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
/** o topete na arte 2: mesma silhueta, quina chanfrada e fio penteado da raiz à ponta */
const bolt2G = (() => { const P: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]], s = new THREE.Shape(); P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 0.036, bevelEnabled: true, bevelOffset: -0.014, bevelSize: 0.022, bevelThickness: 0.026, bevelSegments: 4 }); g.translate(0, 0, -0.018); return g; })();
const raioMs = new Map<string, THREE.Material>(), raioM = (c: string) => { let m = raioMs.get(c); if (!m) { const k = document.createElement("canvas"); k.width = 256; k.height = 512; const g = k.getContext("2d")!, w = new THREE.Color(c), cor = (f: number, a = 1) => { const q = w.clone(); f > 0 ? q.lerp(new THREE.Color("#a9a0ff"), f) : q.multiplyScalar(1 + f); return `${q.getStyle().replace("rgb", "rgba").replace(")", `,${a})`)}`; }, gr = g.createLinearGradient(0, 512, 0, 0); gr.addColorStop(0, cor(-0.35)); gr.addColorStop(0.4, cor(0)); gr.addColorStop(1, cor(0.3)); g.fillStyle = gr; g.fillRect(0, 0, 256, 512); g.lineCap = "round";
    for (let i = 0; i < 90; i++) { const x = -40 + 340 * rnd(i), y = 512 - 420 * rnd(i * 3), L = 120 + 240 * rnd(i * 5); g.strokeStyle = rnd(i * 7) > 0.55 ? cor(0.55, 0.42) : cor(-0.6, 0.4); g.lineWidth = 1.5 + 4 * rnd(i * 11); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - L * 0.5, x + 46 * (L / 360), y - L); g.stroke(); }
    const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / 0.19, 1 / 0.42); t.offset.set(0.07 / 0.19, 0.045 / 0.42); t.anisotropy = 8; raioMs.set(c, (m = toonM("#ffffff", "body", t))); } return m; };
/** o raio (topete e emblema) dobra em arco: `b` = quanto a ponta vai para o lado */
export const Raio: React.FC<{ p: V3; r?: V3; s?: number | V3; c: string; b?: number }> = ({ p, r, s = 1, c, b = 0 }) => {
  const [g1, g2] = React.useMemo(() => [(arte2() ? bolt2G : boltG).clone(), boltOl.clone()], []);
  for (const [g, src] of [[g1, arte2() ? bolt2G : boltG], [g2, boltOl]] as const) { const a = g.attributes.position as THREE.BufferAttribute, o = src.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = o.getX(i), y = o.getY(i), u = Math.max(0, y / 0.36), th = b * u * u; a.setXYZ(i, x * Math.cos(th) + b * 0.13 * u * u, y * (1 - 0.12 * b * b * u) - x * Math.sin(th), o.getZ(i)); } a.needsUpdate = true; }
  return <group position={p} rotation={r} scale={s as any}><mesh geometry={g1} material={arte2() ? raioM(c) : toonM(c)} castShadow /><mesh geometry={g2} material={inkBack} /></group>;
};

// ---------------- mão ----------------
const FG = new THREE.CapsuleGeometry(0.031, 0.075, 6, 12), FL = new THREE.CapsuleGeometry(0.031, 0.125, 6, 12);
/** local: +y = ponta dos dedos, +z = costas da mão, polegar em −x·s */
export const Mao: React.FC<{ h: Hand; s: number; c: string; k?: number; lod: number }> = ({ h, s, c, k = 1, lod }) => {
  if (lod > 1) return <TM geo={GEO.sphL} c={c} mk="skin" p={[0, 0.075, 0]} s={[0.17 * k, 0.21 * k, 0.15 * k]} />;
  const fist = h === "punho" || h === "aponta" || h === "joia" || h === "pinca", f = (i: number) => {
    const x = (i - 1) * 0.055, ext = h === "aponta" && i === (s > 0 ? 0 : 2);
    if (ext) return <TM key={i} geo={FL} c={c} mk="skin" p={[x * 0.7, 0.215, 0]} />;
    if (fist) return <TM key={i} geo={GEO.sphL} c={c} mk="skin" p={[x, 0.135, -0.032]} s={[0.068, 0.085, 0.09]} ol={0.8} />;
    const sp = h === "aberta" ? 0.3 : 0.1, bend = h === "aberta" ? 0 : -0.42;
    return <TM key={i} geo={FG} c={c} mk="skin" p={[x * 1.12 + (i - 1) * sp * 0.05, 0.175, bend * 0.06]} r={[bend, 0, -(i - 1) * sp]} ol={0.85} />; };
  const th: { p: V3; r: V3 } = h === "joia" ? { p: [-s * 0.085, 0.07, 0.06], r: [Math.PI / 2, 0, 0] } : fist ? { p: [-s * 0.045, 0.085, -0.075], r: [0, 0, s * 1.25] } : h === "aberta" ? { p: [-s * 0.125, 0.08, 0], r: [0, 0, s * 0.95] } : { p: [-s * 0.095, 0.095, -0.02], r: [-0.2, 0, s * 0.5] };
  return (<group scale={k}>
    <TM geo={GEO.sph} c={c} mk="skin" p={[0, 0.07, 0]} s={fist ? [0.18, 0.19, 0.165] : [0.175, 0.19, 0.13]} />
    {[0, 1, 2].map(f)}
    <TM geo={h === "joia" ? FL : FG} c={c} mk="skin" p={h === "joia" ? [-s * 0.07, 0.09, 0.115] : th.p} r={th.r} ol={0.85} />
  </group>);
};
// ---------------- tênis ----------------
/** casca: na arte 2 entra o tênis de lona (src/pecas/oficio/tenis.tsx); `pe` −1 esquerdo, +1 direito */
export const Tenis: React.FC<{ d: Def; lod: number; pe?: 1 | -1 }> = (x) => (arte2() ? <TenisNovo {...x} /> : <TenisVelho {...x} />);
const TenisVelho: React.FC<{ d: Def; lod: number }> = ({ d, lod }) => { const k = d.lR / 0.095; return (<group scale={k}>
  <TM geo={GEO.sph} c={d.shoe} p={[0, -0.015, 0.075]} s={[0.21, 0.17, 0.36]} />
  <TM geo={GEO.sph} c={d.shoeD} p={[0, -0.075, 0.08]} s={[0.235, 0.075, 0.4]} ol={0.8} />
  <TM geo={GEO.sph} c="#26305e" p={[0, -0.1, 0.08]} s={[0.2, 0.045, 0.36]} noOl />
  {lod < 1 ? <>{[0.0, 0.055, 0.11].map((z, i) => <mesh key={i} geometry={GEO.sphL} material={toonM(d.shoeD)} position={[0, 0.058 - i * 0.012, 0.04 + z]} rotation={[0.35, 0, 0]} scale={[0.13 - i * 0.012, 0.022, 0.026]} />)}
    <TM geo={GEO.tor} c={d.shoe} p={[0, 0.045, 0.0]} r={[Math.PI / 2, 0, 0]} s={[0.18, 0.18, 0.28]} ol={0.7} />
    {d.nos ? [0, 1].map((n) => <group key={`n${n}`} position={[0, 0.074 + 0.024 * n, 0.062 - 0.012 * n]} rotation={[0.35, n * 0.5, 0]}>{[-1, 1].map((q) => <React.Fragment key={q}><TM geo={GEO.torF} c={d.shoeD} p={[q * 0.052, 0.006, 0]} r={[1.25, 0, q * 0.35]} s={[0.088, 0.056, 0.2]} ol={0.45} /><TM geo={GEO.capo} c={d.shoeD} p={[q * 0.038, -0.008, 0.045]} r={[1.2, 0, q * -0.7]} s={[0.016, 0.04, 0.016]} ol={0.4} /></React.Fragment>)}<TM geo={GEO.sphL} c={d.shoeD} s={[0.034, 0.026, 0.034]} ol={0.45} /></group>) : null}</> : null}
</group>); };

// ---------------- cabelos e bonés (espaço da cabeça, raio 0,5) ----------------
export const domo = (th: number, r = 0.518) => { const k = `${th}|${r}`; let g = DC.get(k); if (!g) { g = new THREE.SphereGeometry(r, 80, 40, 0, Math.PI * 2, 0, th); DC.set(k, g); } return g; };
const DC = new Map<string, THREE.BufferGeometry>();
/** textura de fio de cabelo: riscos que descem do redemoinho e um anel de brilho largo */
const fioT = (c: string, d: string) => desenho(`fio-${c}-${d}`, 4, 1, 256, (g) => { g.fillStyle = c; g.fillRect(-2, -0.5, 4, 1); g.lineCap = "round";
  for (let i = 0; i < 86; i++) { const x = -2 + (i / 86) * 4 + 0.02 * rnd(i), k = rnd(i * 3), y0 = -0.42 + 0.5 * rnd(i * 5), L = 0.2 + 0.55 * rnd(i * 7); g.strokeStyle = k > 0.66 ? d : `rgba(12,8,40,${0.1 + 0.16 * rnd(i * 9)})`; g.globalAlpha = k > 0.66 ? 0.5 : 1; g.lineWidth = 0.006 + 0.012 * rnd(i * 11); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 0.03 * (rnd(i * 13) - 0.5), y0 + L * 0.5, x + 0.02 * (rnd(i * 17) - 0.5), Math.min(0.5, y0 + L)); g.stroke(); } g.globalAlpha = 1; });
const fioM = (c: string, d: string) => (arte2() ? (fioLiso(c) as THREE.MeshToonMaterial) : toonM("#ffffff", "body", fioT(c, d)));
/** ponto da cabeça: az = para a direita da tela (rad), el = altura (rad), r = distância do centro */
const naBola = (az: number, el: number, r = 0.5) => new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(r);
/** mecha que abraça a cabeça de `a` até `b` ([az, el]), afina na ponta e balança com a mola. `w` largura, `th` grossura, `alto` = quanto a ponta descola, `r` = altura da raiz */
export const Mecha: React.FC<{ a: [number, number]; b: [number, number]; w: number; th?: number; c: string; d: string; alto?: number; r?: number; bal?: V3; cheia?: number; ol?: number; mat?: THREE.Material }> = ({ a, b, w, th = 0.06, c, d, alto = 0.02, r = 0.5, bal = [0, 0, 0], cheia = 0.35, ol = 0.95, mat }) => {
  const tb = useTubo(12, 14); tb.c0 = 1; const A = naBola(...a, 1), Bq = naBola(...b, 1), ang = Math.acos(cl(A.dot(Bq), -1, 1)) || 1e-3, pts: THREE.Vector3[] = [];
  for (let i = 0; i < 12; i++) { const u = i / 11, k0 = Math.sin((1 - u) * ang) / Math.sin(ang), k1 = Math.sin(u * ang) / Math.sin(ang); pts.push(A.clone().multiplyScalar(k0).addScaledVector(Bq, k1).normalize().multiplyScalar(r + alto * u * u).add(new THREE.Vector3(...bal).multiplyScalar(u * u))); }
  tb.set(pts, (u) => { const f = u < cheia ? 0.62 + 0.38 * Math.sin((u / cheia) * Math.PI / 2) : Math.cos(((u - cheia) / (1 - cheia)) * Math.PI / 2) ** 0.8; return [Math.max(0.004, w * 0.5 * f), Math.max(0.003, th * (0.35 + 0.65 * f))]; }, A.clone());
  return <TM geo={tb.g} c={c} mat={mat ?? fioM(c, d)} ol={ol} pz={1.2} />; };
export const Bola: React.FC<{ c: string; p: V3; s: number | V3; r?: V3; ol?: number }> = ({ c, p, s, r, ol = 0.9 }) => <TM geo={GEO.sphM} c={c} p={p} s={typeof s === "number" ? [s, s, s] : s} r={r} ol={ol} pz={1.7} />;
/** nuca: o cabelo desce atrás da cabeça e termina em mechas, para quem está de costas ou de perfil não parecer de touca */
export const Nuca: React.FC<{ c: string; sx: number; sz: number; n?: number; th?: number; inc?: number; L?: number; lod: number; mat?: THREE.Material; matP?: THREE.Material }> = ({ c, sx, sz, n = 5, th = 1.5, inc = 0.76, L = 0.25, lod, mat, matP }) => (<><TM geo={domo(th, 0.5135)} c={c} mat={mat ?? fioM(c, "#ffffff22")} r={[-inc, 0, 0]} />
  {lod > 1 ? null : Array.from({ length: n }, (_, i) => { const a = (n > 1 ? (i / (n - 1)) * 2 - 1 : 0) * 1.12, A = Math.cos(inc), B = Math.sin(inc) * Math.cos(a), e = Math.asin(Math.cos(th) / Math.hypot(A, B)) - Math.atan2(B, A) + 0.1, N = new THREE.Vector3(Math.cos(e) * Math.sin(a), Math.sin(e), -Math.cos(e) * Math.cos(a)), dn = new THREE.Vector3(0, -1, 0).addScaledVector(N, N.y).normalize().addScaledVector(N, 0.16 + 0.2 * sz).add(new THREE.Vector3(sx * 0.6 + Math.sin(a) * 0.1, 0, 0)).normalize(), l = L * (i % 2 ? 1.12 : 0.88), P = N.multiplyScalar(0.492).addScaledVector(dn, l * 0.22);
    return <TM key={i} geo={GEO.mecha} c={c} mat={matP} p={[P.x, P.y, P.z]} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dn)} s={[0.215, l, 0.13]} ol={0.9} />; })}</>);
const capTex = (c: string, d: string) => desenho(`cap-${c}`, 4, 1, 256, (g) => { g.fillStyle = c; g.fillRect(-2, -0.5, 4, 1); g.strokeStyle = d; g.lineWidth = 0.022; for (let i = 0; i < 6; i++) { const x = -2 + (i * 4) / 6 + 0.33; g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } g.setLineDash([0.05, 0.04]); g.lineWidth = 0.012; g.beginPath(); g.moveTo(-2, 0.38); g.lineTo(2, 0.38); g.stroke(); g.setLineDash([]); });
/** pano em raio-x: transparente no miolo, vermelho e traço escuro na beirada. `raio` 0..1 */
const vidroM = (() => { const mk = (cor: string) => { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { cor: { value: new THREE.Color(cor) }, tinta: { value: new THREE.Color(INK) }, x: { value: 1 } },
  vertexShader: "varying vec3 vN; varying vec3 vV; varying vec3 vP; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",
  fragmentShader: "uniform vec3 cor; uniform vec3 tinta; uniform float x; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main() { float r = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = mix(1.0, 0.05 + 0.62 * smoothstep(0.34, 0.76, r), x); float g = mod(atan(vP.x, vP.z) / 6.2831853 * 6.0, 1.0); float cost = 1.0 - smoothstep(0.012, 0.026, abs(g - 0.5)); vec3 c = mix(cor, vec3(1.0, 0.8, 0.7), 0.6 * cost); a = max(a, 0.26 * cost); vec3 w = vN; float br = smoothstep(0.972, 0.978, dot(normalize(w), normalize(vec3(-0.62, 0.5, 0.6)))) + smoothstep(0.994, 0.996, dot(normalize(w), normalize(vec3(-0.74, 0.12, 0.66)))); c = mix(c, vec3(1.0), 0.95 * clamp(br, 0.0, 1.0)); a = max(a, 0.62 * x * clamp(br, 0.0, 1.0)); float t = smoothstep(0.745, 0.775, r); gl_FragColor = vec4(mix(c, tinta, t), max(a, t));\n#include <colorspace_fragment>\n}" }); return m; }; const c = new Map<string, THREE.ShaderMaterial>(); return (cor: string, x: number) => { const k = `${cor}|${Math.round(x * 20)}`; let m = c.get(k); if (!m) { m = mk(cor); m.uniforms.x.value = Math.round(x * 20) / 20; c.set(k, m); } return m; }; })();
/** o pano entre boné (x = 0) e bolha (x = 1): sobe, engorda no meio e fecha rente à aba */
const bolhaG = (() => { const c = new Map<number, THREE.BufferGeometry>(); return (x: number) => { const k = Math.round(x * 40); let g = c.get(k); if (!g) { const v = k / 40; g = new THREE.LatheGeometry(Array.from({ length: 41 }, (_, i) => { const u = i / 40, a = (1 - u) * 1.32, b = (1 - u) * 2.36, m = (p: number, q: number) => p + (q - p) * v; return new THREE.Vector2(Math.max(1e-4, m(0.552 * Math.sin(a), 0.66 * Math.sin(b))), m(0.5686 * Math.cos(a), 0.6 + 0.625 * Math.cos(b))); }), 72); c.set(k, g); } return g; }; })();
const forroT = () => desenho("forro-bone", 4, 1, 256, (g) => { const r = g.createLinearGradient(0, -0.5, 0, 0.5); r.addColorStop(0, "#ffffff"); r.addColorStop(0.55, "#f2d6d0"); r.addColorStop(1, "#a86a62"); g.fillStyle = r; g.fillRect(-2, -0.5, 4, 1); g.strokeStyle = "rgba(120,20,16,0.75)"; g.lineWidth = 0.024; for (let i = 0; i < 6; i++) { const x = -2 + (i * 4) / 6 + 0.33; g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } g.setLineDash([0.06, 0.05]); g.strokeStyle = "rgba(255,225,215,0.7)"; g.lineWidth = 0.012; for (let i = 0; i < 6; i++) { const x = -2 + (i * 4) / 6 + 0.375; g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } g.setLineDash([]); });
/** o boné do Teo, com aba para a frente e o furinho no alto (é por ali que entra o sol na cabine) */
export const Bone: React.FC<{ d: Def; inc?: number; k?: number; /** raio-x 0..1: o pano fica transparente e cresce para cima */ rx?: number }> = ({ d, inc = 0, k = 1, rx = 0 }) => { const c = d.capC ?? "#e63b2e", dd = d.capD ?? "#a8231b"; const tex = capTex(c, dd); return (<group rotation={[-0.14 + inc, 0, 0]} scale={k}>
  {rx > 0.02 ? <><mesh geometry={bolhaG(rx)} material={toonM("#e2473a", "soft", forroT(), { side: THREE.BackSide, em: "#a02018", ei: 0.4 })} scale={0.985} /><mesh geometry={bolhaG(rx)} material={vidroM(c, cl(rx * 1.6))} renderOrder={12} /></> : <TM geo={domo(1.32, 0.552)} c="#ffffff" map={tex} mat={toonM("#ffffff", "body", tex)} s={[1, 1.03, 1]} />}
  <TM geo={GEO.sph} c={dd} p={[0, 0.125, 0.5]} r={[0.2, 0, 0]} s={[0.92, 0.075, 0.66]} />
  <TM geo={GEO.sph} c={c} p={[0, 0.15, 0.485]} r={[0.2, 0, 0]} s={[0.86, 0.06, 0.62]} noOl />
  {d.remendo && rx < 0.05 ? (() => { const n = naBola(0.4, 0.62, 1), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n); return <group position={v3(n.clone().multiplyScalar(0.566))} quaternion={q}>{[-0.78, 0.78].map((r, i) => <group key={i} rotation={[0, 0, r]} position={[0, 0, 0.012 * i]}><TM geo={GEO.capo} c={i ? "#f9dcb0" : "#efc48f"} s={[0.072, 0.1, 0.02]} ol={0.55} /></group>)}<TM geo={GEO.sphL} c="#fff6e4" p={[0, 0, 0.026]} s={[0.06, 0.06, 0.012]} noOl /></group>; })() : null}
  <TM geo={GEO.sphL} c={dd} p={[0, 0.572 + 0.657 * rx, 0]} s={[0.12, 0.06, 0.12]} ol={0.8} />
</group>); };
const Cabelo: React.FC<{ d: Def; sx: number; sz: number; tu: number; semBone?: boolean; inc?: number; lod: number; gira?: number; rx?: number }> = ({ d, sx, sz, tu, semBone, inc, lod, gira = 0, rx = 0 }) => {
  const E = arte2() ? ESTILO2[d.hair] : undefined; if (E) return <E d={d} sx={sx} sz={sz} tu={tu} semBone={semBone} inc={inc} lod={lod} gira={gira} rx={rx} />; // elenco/cabelo
  const c = d.hairC, N = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => f(i));
  switch (d.hair) {
    case "raio": return (<><TM geo={domo(1.16)} c={c} mat={fioM(c, d.hairD)} r={[-0.2, 0, 0]} /><Nuca c={c} sx={sx} sz={sz} lod={lod} />
      {[-0.25, -0.085, 0.085, 0.25].map((x, i) => <Bola key={i} c={c} p={[x, 0.275 - Math.abs(x) * 0.13, Math.sqrt(0.2 - x * x) + 0.012]} r={[-0.5, x * 1.2, (i % 2 ? -1 : 1) * 0.3]} s={[0.215, 0.165, 0.115]} />)}
      <group rotation={[0, gira, 0]} visible={!d.semRaio}><Raio p={[0.02, 0.485, -0.01]} r={[sz * 0.6, 0, -0.14 - sx * 0.7]} c={c} b={0.25 + sx * 1.5 + tu} /></group></>);
    case "bone": return (<>
      {!semBone ? <Bone d={d} inc={inc} rx={rx} /> : <><TM geo={domo(1.3, 0.528)} c={c} r={[-0.25, 0, 0]} />{N(13, (i) => { const a = i * 2.4, r = 0.2 + 0.3 * rnd(i + 3), y = Math.sqrt(Math.max(0, 0.29 - r * r)); return <Bola key={i} c={c} p={[Math.cos(a) * r + sx * 0.05, y + 0.03, Math.sin(a) * r - 0.05]} r={[sz * 0.5 + 0.5 * (rnd(i) - 0.5), a, 0.4 - sx]} s={[0.15, 0.28, 0.13]} />; })}
        {[-0.24, -0.08, 0.1, 0.26].map((x, i) => <Bola key={`f${i}`} c={c} p={[x, 0.27, Math.sqrt(0.22 - x * x)]} r={[-0.6, 0, (i % 2 ? -0.5 : 0.4) - sx]} s={[0.17, 0.2, 0.1]} />)}<Bola c={c} p={[0.012, 0.335, 0.44]} r={[-0.75, 0, -sx]} s={[0.17, 0.2, 0.11]} /></>}
      <TM geo={domo(1.62, 0.522)} c={c} mat={fioM(c, d.hairD)} r={[-0.66, 0, 0]} />
      {[-1, 1].map((s) => <TM key={s} geo={GEO.sph} c={c} p={[s * 0.485, 0.03, 0.134]} s={[0.11, 0.31, 0.17]} r={[0.1, -s * 0.27, s * 0.06]} pz={1.5} />)}
      {[-0.27, -0.09, 0.09, 0.27].map((x, i) => <TM key={`n${i}`} geo={GEO.mecha} c={c} p={[x + sx * 0.05, -0.19, -0.44 + x * x * 0.6]} r={[Math.PI - 0.45 + sz * 0.6, 0, x * 0.8 + sx * 0.6]} s={[0.2, 0.26, 0.13]} />)}</>);
    case "chiquinhas": return (<><TM geo={domo(1.42)} c={c} mat={fioM(c, d.hairD)} r={[-0.42, 0, 0]} /><Nuca c={c} sx={sx} sz={sz} n={4} th={1.55} L={0.2} lod={lod} />
      {([[-0.62, 0.42, 0.24], [-0.3, 0.33, 0.24], [0.02, 0.38, 0.22], [0.34, 0.3, 0.25], [0.66, 0.44, 0.22]] as const).map(([az, el, w], i) => <Mecha key={i} a={[az * 0.55 + 0.06, 1.05]} b={[az, el]} w={w} th={0.075} c={c} d={d.hairD} r={0.505} alto={0.035} bal={[sx * 0.12, 0, sz * 0.08]} />)}
      {[-1, 1].map((s) => { const up = d.torta && s > 0 ? 0.085 : 0, el = d.torta && s > 0 ? d.torta : d.band ?? "#ffd23f"; return (<group key={s} position={[s * (0.47 - up * 0.5), 0.2 + up, -0.06]} rotation={[sz * 0.9, 0, s * (0.35 + up * 3.4) - sx * 1.1]}><TM geo={GEO.tor} c={el} p={[s * 0.07, -0.005, 0]} r={[0, 0, s * 0.55 + Math.PI / 2]} s={[0.17, 0.17, 0.62]} />
        {d.torta ? <>{[-1, 1].map((q) => <TM key={q} geo={GEO.sphM} c={el} p={[s * 0.085 + q * 0.045, 0.075, 0.075]} r={[0, 0, q * 0.5]} s={[0.085, 0.06, 0.04]} ol={0.8} />)}</> : null}
        <TM geo={GEO.sph} c={c} mat={fioM(c, d.hairD)} p={[s * 0.19, -0.13, 0]} s={[0.24, 0.42, 0.24]} r={[0, 0, s * 0.32]} /><TM geo={GEO.mecha} c={c} p={[s * 0.25, -0.35, 0]} s={[0.15, 0.22, 0.15]} r={[Math.PI, 0, -s * 0.25]} /><TM geo={GEO.mecha} c={c} p={[s * 0.15, -0.31, 0.05]} s={[0.1, 0.2, 0.1]} r={[Math.PI, 0, -s * 0.7]} /></group>); })}</>);
    case "coque": return (<><TM geo={domo(1.45)} c={c} mat={fioM(c, d.hairD)} r={[-0.36, 0, 0]} /><Nuca c={c} sx={0} sz={0} n={0} th={1.58} inc={0.7} lod={lod} /><group rotation={[sz * 0.4, 0, -sx * 0.5]}><TM geo={GEO.sph} c={c} p={[0, 0.6, -0.08]} s={[0.36, 0.32, 0.36]} /><Bola c={d.hairD} p={[0, 0.49, -0.06]} s={[0.3, 0.08, 0.3]} /><TM geo={GEO.capo} c="#ff5f8f" p={[0.02, 0.62, -0.08]} r={[0, 0.4, 1.1]} s={[0.03, 0.24, 0.03]} /></group>
      {[-1, 1].map((s) => <React.Fragment key={s}><Bola c={c} p={[s * 0.27, 0.27, 0.36]} s={[0.36, 0.18, 0.12]} r={[-0.5, 0, -s * 0.55]} /><Bola c="#ffd23f" p={[s * 0.5, -0.14 + 0.01 * Math.abs(sx), 0.04 + sz * 0.05]} s={0.075} /></React.Fragment>)}</>);
    case "maluco": return (<>{N(13, (i) => { const a = -0.35 + (i / 12) * (Math.PI + 0.7), rr = 0.47, x = Math.cos(a) * rr, z = -Math.sin(a) * rr * 0.92 + 0.02, y = 0.1 + 0.16 * Math.sin((i / 12) * Math.PI) + 0.06 * (i % 2), dir = new THREE.Vector3(x * 1.4, 0.32 + 0.2 * (i % 3), z * 1.3).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); const L = 0.34 + 0.12 * rnd(i + 1);
        return <TM key={i} geo={GEO.mecha} c={c} p={[x + dir.x * L * 0.35 + sx * 0.06, y + dir.y * L * 0.35, z + dir.z * L * 0.35]} q={q} s={[0.23, L, 0.2]} />; })}
      {[-0.1, 0.03, 0.13].map((x, i) => <TM key={`t${i}`} geo={GEO.mecha} c={c} p={[x, 0.55, -0.05]} r={[-0.3 + sz, 0, -x * 3 - sx * 1.5]} s={[0.07, 0.24, 0.07]} ol={0.8} />)}</>);
    case "afro": return (<><TM geo={GEO.sph} c={c} p={[0, 0.16, -0.12]} s={[1.24, 1.14, 1.06]} />{N(lod > 1 ? 9 : 15, (i) => { const n = lod > 1 ? 9 : 15, a = -0.35 + (i / (n - 1)) * (Math.PI + 0.7); return <Bola key={i} c={c} p={[Math.cos(a) * 0.52, 0.17 + Math.sin(a) * 0.42, 0.16]} s={0.27 + 0.05 * (i % 2)} />; })}</>);
    case "cachos": return (<><TM geo={domo(1.5, 0.53)} c={c} r={[-0.35, 0, 0]} /><Nuca c={c} sx={0} sz={0} n={0} th={1.58} lod={lod} />{lod > 1 ? null : [-0.9, -0.45, 0, 0.45, 0.9].map((a, i) => <Bola key={`k${i}`} c={c} p={[Math.sin(a) * 0.46, -0.19 + 0.14 * a * a, -Math.cos(a) * 0.46]} s={0.23} />)}{N(lod > 1 ? 9 : 16, (i) => { const a = i * 2.4, r = 0.12 + 0.4 * Math.sqrt(i / 16), y = Math.sqrt(Math.max(0.01, 0.31 - r * r)); return <Bola key={i} c={c} p={[Math.cos(a) * r, y + 0.03, Math.sin(a) * r * 0.9 - 0.02]} s={0.23} />; })}{[-0.24, -0.08, 0.09, 0.25].map((x, i) => <Bola key={`f${i}`} c={c} p={[x, 0.3 - x * x * 0.4, Math.sqrt(0.2 - x * x) + 0.02]} s={0.2} />)}</>);
    case "liso": return (<><TM geo={domo(1.5)} c={c} r={[-0.45, 0, 0]} /><TM geo={GEO.sph} c={c} p={[0, -0.1, -0.26]} r={[sz * 0.3, 0, -sx * 0.4]} s={[1.0, 1.15, 0.56]} />{[-1, 1].map((s) => <TM key={s} geo={GEO.sph} c={c} p={[s * 0.44, -0.12, 0.08]} r={[sz * 0.5, 0, s * 0.06 - sx * 0.6]} s={[0.17, 0.92, 0.26]} />)}
      {[-0.27, -0.09, 0.09, 0.27].map((x, i) => <Bola key={i} c={c} p={[x, 0.255, Math.sqrt(0.225 - x * x)]} r={[-0.35, 0, 0]} s={[0.2, 0.22, 0.09]} />)}</>);
    case "bob": return (<><TM geo={domo(1.5, 0.535)} c={c} r={[-0.42, 0, 0]} /><TM geo={GEO.sph} c={c} p={[0, 0.0, -0.17]} s={[1.13, 0.86, 0.78]} />{[-1, 1].map((s) => <TM key={s} geo={GEO.sph} c={c} p={[s * 0.45, 0.0, 0.1]} r={[0, 0, s * 0.1 - sx * 0.5]} s={[0.2, 0.58, 0.32]} />)}
      {[-0.26, -0.09, 0.09, 0.26].map((x, i) => <Bola key={i} c={c} p={[x, 0.275, Math.sqrt(0.23 - x * x)]} r={[-0.4, 0, 0]} s={[0.2, 0.18, 0.09]} />)}</>);
    case "mechao": { const m = (k: string, a: [number, number], b: [number, number], w: number, o: any = {}) => <Mecha key={k} a={a} b={b} w={w} c={c} d={d.hairD} th={0.085} r={0.51} {...o} />, B1: V3 = [sx * 0.3, 0.3 * tu, sz * 0.16 + 0.16 * tu];
      return (<><TM geo={domo(1.5, 0.522)} c={c} mat={fioM(c, d.hairD)} r={[-0.46, 0, 0]} /><TM geo={GEO.sph} c={c} mat={fioM(c, d.hairD)} p={[0, 0.0, -0.13]} s={[1.08, 0.9, 0.86]} />
        {[-2.5, -2.0, 2.0, 2.5, 3.14].map((az, i) => m(`n${i}`, [az, 0.2], [az * (i < 2 ? 0.97 : i < 4 ? 0.97 : 1), -0.72 - 0.1 * (i % 2)], 0.36, { alto: 0.09, bal: [sx * 0.16, 0, sz * 0.12] }))}
        {[-1, 1].map((q) => <React.Fragment key={q}>{m(`l${q}`, [q * 1.35, 0.42], [q * 1.12, q > 0 ? -0.5 : -0.82], 0.3, { alto: q > 0 ? 0.03 : 0.07, bal: [sx * 0.26, 0, sz * 0.2] })}{m(`m${q}`, [q * 1.72, 0.4], [q * 1.6, -0.78], 0.32, { alto: 0.06, bal: [sx * 0.2, 0, sz * 0.16] })}</React.Fragment>)}
        {m("f0", [0.3, 1.12], [0.98, 0.16], 0.24, { alto: 0.03, bal: B1 })}{m("f1", [0.2, 1.14], [0.6, 0.34], 0.2, { alto: 0.03, bal: B1 })}
        {m("f5", [0.34, 1.16], [-1.0, 0.0], 0.27, { th: 0.09, alto: 0.05, bal: B1 })}{m("f4", [0.36, 1.12], [-0.74, 0.02], 0.31, { th: 0.1, r: 0.52, alto: 0.06, bal: B1 })}{m("f3", [0.38, 1.06], [-0.3, 0.27], 0.26, { th: 0.1, r: 0.53, alto: 0.05, bal: B1 })}
        <Mecha a={[0.3, 1.3]} b={[2.2, 1.05]} w={0.09} th={0.035} c={c} d={d.hairD} r={0.53} alto={0.12} bal={[sx * 0.5, 0, sz * 0.4]} /></>); }
    case "rabo": return (<><TM geo={domo(1.45)} c={c} r={[-0.42, 0, 0]} /><Nuca c={c} sx={sx} sz={sz} n={0} th={1.55} lod={lod} />{[-0.2, 0.0, 0.2].map((x, i) => <Bola key={i} c={c} p={[x, 0.29, Math.sqrt(0.2 - x * x) + 0.01]} r={[-0.5, 0, x * 1.6]} s={[0.26, 0.16, 0.1]} />)}<group position={[0, 0.33, -0.42]} rotation={[-0.5 + sz * 1.1, 0, -sx * 1.4]}><Bola c={d.band ?? "#19b5a5"} p={[0, 0, 0]} s={0.16} /><TM geo={GEO.sph} c={c} p={[0, -0.18, -0.16]} r={[0.6, 0, 0]} s={[0.27, 0.56, 0.27]} /></group></>);
    case "topo": return (<><TM geo={domo(1.25)} c={c} r={[-0.35, 0, 0]} /><Nuca c={c} sx={sx} sz={sz} n={0} th={1.52} lod={lod} />{[-0.2, -0.07, 0.07, 0.2].map((x, i) => <TM key={i} geo={GEO.sph} c={c} p={[x, 0.45, 0.2]} r={[0.7 + sz * 0.4, 0, -x * 1.4 - sx]} s={[0.17, 0.32, 0.2]} />)}</>);
    case "gorro": return (<><TM geo={domo(1.4, 0.55)} c={c} r={[-0.16, 0, 0]} /><Nuca c={d.hairD} sx={sx} sz={sz} n={4} L={0.2} lod={lod} /><TM geo={GEO.tor} c={d.band ?? "#ffc42e"} p={[0, 0.17, 0.01]} r={[Math.PI / 2 - 0.16, 0, 0]} s={[0.98, 0.98, 1.5]} /><Bola c={d.band ?? "#ffc42e"} p={[sx * 0.1, 0.6, -0.06 + sz * 0.1]} s={0.2} /></>);
  }
  return null;
};
export const Oculos: React.FC<{ d: Def; k?: string; /** só o aro: no nojo o vidro taparia o desenho da frente */ soAro?: boolean }> = ({ d, k, soAro }) => { const kind = k ?? d.glasses; if (!kind) return null; const y = -d.face.ey, x = 0.5 * Math.sin(d.face.th), z = 0.5 * Math.cos(d.face.th) + 0.035, esc = kind === "escuro"; const R = esc ? 0.25 : 0.255; return (<group>
  {[-1, 1].map((s) => <group key={s} position={[s * (x + 0.005), y, z]} rotation={[0, s * 0.2, kind === "gatinho" ? s * 0.12 : 0]}><TM geo={GEO.torF} c={esc ? "#1a1530" : kind === "gatinho" ? "#e0447f" : "#4a3a6a"} s={[R, esc ? R * 0.8 : R, 0.42]} noOl={!esc} ol={0.6} />
    <mesh visible={esc || !soAro} geometry={GEO.sphL} material={esc ? toonM("#221c3a") : toonM("#cfe4ff", "skin", undefined, { op: 0.09 })} scale={[R * 0.98, (esc ? R * 0.78 : R * 0.98), 0.03]} renderOrder={6} />
    <mesh visible={esc || !soAro} position={[-R * 0.2, R * 0.12, 0.022]} rotation={[0, 0, 0.5]} material={toonM("#ffffff", "skin", undefined, { op: esc ? 0.55 : 0.36 })} renderOrder={7}><planeGeometry args={[0.03, 0.13]} /></mesh>
    {kind === "gatinho" ? <TM geo={GEO.cone} c="#e0447f" p={[s * 0.13, 0.1, 0]} r={[0, 0, -s * 0.95]} s={[0.05, 0.11, 0.03]} noOl /> : null}</group>)}
  <mesh geometry={GEO.cyl} material={toonM(esc ? "#1a1530" : kind === "gatinho" ? "#e0447f" : "#4a3a6a")} position={[0, y + 0.015, z + 0.012]} rotation={[0, 0, Math.PI / 2]} scale={[0.02, Math.max(0.03, 2 * x - R + 0.02), 0.02]} />
</group>); };

// ---------------- pano: dobras no cotovelo e no joelho, costura, canelado do punho ----------------
const pano = (id: string, c: string, d: string, f: (g: any, d: string) => void) => toonM("#ffffff", "body", desenho(`pano-${id}-${c}-${d}`, 1, 1, 256, (g) => { g.fillStyle = c; g.fillRect(-0.5, -0.5, 1, 1); g.lineCap = "round"; f(g, d); }));
const dobrasEm = (g: any, d: string, y0: number, n: number) => { for (let i = 0; i < n; i++) for (const x of [-0.5, 0, 0.5]) { const y = y0 + (i - (n - 1) / 2) * 0.062, w = 0.17 - 0.03 * Math.abs(i - (n - 1) / 2); g.strokeStyle = d; g.globalAlpha = 0.75; g.lineWidth = 0.011; g.beginPath(); g.moveTo(x - w + 0.03 * (i % 2), y - 0.012); g.quadraticCurveTo(x, y + 0.03, x + w - 0.05 * (i % 2), y - 0.02); g.stroke(); } g.globalAlpha = 1; };
const mangaM = (c: string, d: string) => pano("manga", c, d, (g, d) => { dobrasEm(g, d, 0.02, 4); g.strokeStyle = d; g.lineWidth = 0.009; g.setLineDash([0.02, 0.018]); g.beginPath(); g.moveTo(0.25, -0.5); g.lineTo(0.25, 0.5); g.stroke(); g.setLineDash([]); });
const calcaM = (c: string, d: string) => pano("calca", c, d, (g, d) => { dobrasEm(g, d, 0.0, 2); dobrasEm(g, d, -0.33, 2); g.strokeStyle = d; g.lineWidth = 0.01; for (const x of [-0.25, 0.25]) { g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } });
const punhoM = (c: string) => pano("punho", c, "rgba(20,14,50,0.34)", (g, d) => { g.strokeStyle = d; g.lineWidth = 0.012; for (let x = -0.5; x < 0.5; x += 0.05) { g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); } });
/** boca de manga: tubo que abre um pouco (raio 1 → 1,2), de y −0,5 a 0,5 */
const mangona = (() => { let g: THREE.BufferGeometry | null = null; return () => (g ??= new THREE.CylinderGeometry(1.18, 0.94, 1, 28, 4, true)); })();
/** pedaço [u0, u1] de uma linha de pontos, com n pontos */
const trecho = (P: THREE.Vector3[], u0: number, u1: number, n: number) => Array.from({ length: n }, (_, i) => { const x = (u0 + ((u1 - u0) * i) / (n - 1)) * (P.length - 1), a = Math.min(P.length - 2, Math.floor(x)); return P[a].clone().lerp(P[a + 1], x - a); });

// ---------------- marcas de anime presas na cabeça ----------------
const gota = desenho("gota", 0.3, 0.4, 500, (g) => { const p = () => { g.beginPath(); g.moveTo(0, -0.15); g.quadraticCurveTo(0.1, 0.0, 0.085, 0.06); g.arc(0, 0.06, 0.085, 0, Math.PI); g.quadraticCurveTo(-0.1, 0, 0, -0.15); g.closePath(); }; const gr = g.createLinearGradient(0, -0.15, 0, 0.15); gr.addColorStop(0, "#d4f0ff"); gr.addColorStop(1, "#4eacf0"); p(); g.fillStyle = gr; g.fill(); g.lineWidth = 0.02; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#fff"; g.beginPath(); ell(g, -0.028, 0.055, 0.018, 0.032, -0.3); g.fill(); });
const aura = (seed: number) => desenho(`aura-${seed}`, 2.6, 2.6, 300, (g) => { for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i * 0.096), h = 0.44 + 0.14 * rnd(i + seed * 7), x = Math.cos(a) * 0.5, y = Math.sin(a) * 0.46 - 0.05; g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2 + 0.12 * (rnd(i * 3 + seed) - 0.5)); for (const [k, c] of [[1, "#ff6a1a"], [0.56, "#ffd23a"]] as [number, string][]) { const w = 0.14 * k, hh = h * k; g.fillStyle = c; g.beginPath(); g.moveTo(0, -hh); g.bezierCurveTo(w * 0.3, -hh * 0.55, w, -hh * 0.3, w * 0.6, 0); g.bezierCurveTo(w * 0.4, hh * 0.2, -w * 0.4, hh * 0.2, -w * 0.6, 0); g.bezierCurveTo(-w, -hh * 0.4, -w * 0.3, -hh * 0.6, 0, -hh); g.fill(); } g.restore(); } });
const choque = (seed: number) => desenho(`choque-${seed}`, 2.6, 2.6, 260, (g) => { g.fillStyle = INK; for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * 0.27 + seed * 0.1, r0 = 0.66 + 0.05 * rnd(i + seed), L = 0.18 + 0.14 * rnd(i * 5 + seed), w = 0.026, ca = Math.cos(a), sa = Math.sin(a); g.beginPath(); g.moveTo(ca * r0, sa * r0); g.lineTo(ca * (r0 + L) - sa * w, sa * (r0 + L) + ca * w); g.lineTo(ca * (r0 + L) + sa * w, sa * (r0 + L) - ca * w); g.closePath(); g.fill(); } });
export const bolhaT = desenho("bolha", 1, 1, 256, (g) => { g.fillStyle = "rgba(196,232,255,0.72)"; g.beginPath(); ell(g, 0, 0, 0.44, 0.44); g.fill(); g.lineWidth = 0.035; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#fff"; g.beginPath(); ell(g, -0.17, -0.17, 0.1, 0.065, -0.7); g.fill(); });

export type AtorP = { d: Def; p: Pose; w: World; t: number; cam: V3; q?: number; lod?: number; /** cor da luz sobre o rosto (noite, sombra) */ tint?: string;
  /** mola do cabelo [lado, frente] em rad */ sec?: [number, number]; semBone?: boolean; /** inclinação do boné (− levanta a aba) */ bone?: number; /** boné em raio-x, 0..1 */ raiox?: number; oculos?: string; aura?: number; choque?: number; bolha?: number; /** o que vai na cabeça, em cada mão */ cabeca?: React.ReactNode; mao0?: React.ReactNode; mao1?: React.ReactNode; /** preso nas costas (mochila): origem no meio das costas, −z para fora */ costas?: React.ReactNode; soCabeca?: boolean; ol?: number; /** o que calça em cada pé no lugar do tênis */ pes?: [React.ReactNode, React.ReactNode] };
/** a mesma cor, mais escura (o avesso do moletom) */
const escuro = (c: string, k: number) => `#${new THREE.Color(c).multiplyScalar(k).getHexString()}`;
/** o fio verde que «é da blusa»: 5 cm de linha com um cacho na ponta, que balança */
const FioSolto: React.FC<{ sx: number; t: number }> = ({ sx, t }) => { const tb = useTubo(14, 8), b = 0.1 * Math.sin(t * 2.3) + sx * 0.8; tb.set(Array.from({ length: 14 }, (_, i) => { const u = i / 13; return new THREE.Vector3(0.025 * Math.sin(u * 7) + b * 0.12 * u * u + 0.03 * u, -0.15 * u + 0.05 * Math.max(0, u - 0.72) * 6 * (u - 0.72), 0.012 + 0.02 * Math.sin(u * 5)); }), () => [0.0085, 0.0085], new THREE.Vector3(0, 0, 1)); return <TM geo={tb.g} c="#5dffd0" ol={0.42} />; };
/** a cabeça de quem tem forma própria: pele e folha do rosto deformadas juntas, a cada quadro */
class Cabeca { pele = new THREE.SphereGeometry(0.5, 88, 60); folha = new THREE.SphereGeometry(0.5, 88, 60, -0.55, Math.PI + 1.1); a: Float32Array; b: Float32Array;
  constructor(public f: NonNullable<Pessoa["forma"]>) { this.a = (this.pele.attributes.position.array as Float32Array).slice(); this.b = (this.folha.attributes.position.array as Float32Array).slice(); }
  set(p: Pose, desvio: number, C?: Careta, t = 0) { const o = [0, 0, 0], cd = Math.cos(desvio), sd = Math.sin(desvio); for (const [g, src, k] of [[this.pele, this.a, 1], [this.folha, this.b, 1.013]] as const) { const P = g.attributes.position as THREE.BufferAttribute, U = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = src[i * 3] * 2, y = src[i * 3 + 1] * 2, z = src[i * 3 + 2] * 2; this.f(x, y, z, p, o); if (C?.forma) C.forma(o, x, y, z, p.cf, t); if (C?.forma && k > 1) P.setXYZ(i, o[0] * k, o[1], o[2] + 0.016); else P.setXYZ(i, o[0] * k, o[1] * k, o[2] * k); if (k > 1) { const xx = x * cd - z * sd, zz = z * cd + x * sd; U.setXY(i, ((zz < 0 ? Math.sign(xx || 1) * (Math.hypot(xx, zz) - zz * 0.6) : xx) * 0.507) / 1.3 + 0.5, (y * 0.507) / 1.3 + 0.5); } } P.needsUpdate = true; U.needsUpdate = true; g.computeVertexNormals(); this.costura(g, 88, 60); } }
  /** a emenda da esfera (primeira e última coluna) recebe a mesma normal, senão vira um risco na nuca */
  costura(g: THREE.BufferGeometry, w: number, h: number) { if (g !== this.pele) return; const N = g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i <= h; i++) { const a = i * (w + 1), b = a + w, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } } }
// ---------------- careta: a cabeça que escorrega e o desenho que sai dela (`careta.ts`) ----------------
const matrizDe = (C: Careta | undefined, k: number, t: number) => { const m = new THREE.Matrix4(), g = C?.grupo?.(k, t); if (!g) return m; const cis = new THREE.Matrix4(); cis.elements[4] = -(g.cis ?? 0); // y para baixo puxa para +x
  return m.compose(new THREE.Vector3(...(g.p ?? [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(g.r ?? [0, 0, 0]))), new THREE.Vector3(...(g.s ?? [1, 1, 1]))).multiply(cis); };
const LADO = 2.6, cascaG = (() => { let g: THREE.PlaneGeometry | undefined; return () => { if (!g) { g = new THREE.PlaneGeometry(LADO, LADO, 48, 48); const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) a.setZ(i, 0.56 * Math.cos(Math.min(1.1, Math.abs(a.getX(i)) / 0.6)) * Math.cos(Math.min(0.55, Math.abs(a.getY(i)) / 0.8))); g.computeVertexNormals(); } return g; }; })();
const Casca: React.FC<{ C: Careta; d: Def["face"]; p: Pose; t: number; q: number; tint: string }> = ({ C, d, p, t, q, tint }) => { const Q = Math.min(2048, Math.round(q * 1.9)), m = React.useMemo(() => { const c = document.createElement("canvas"); c.width = c.height = Q; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return { g: c.getContext("2d")!, tex, mat: new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, alphaTest: 0.01 }) }; }, [Q]);
  React.useEffect(() => () => { m.tex.dispose(); m.mat.dispose(); }, [m]); m.g.setTransform(1, 0, 0, 1, 0, 0); m.g.clearRect(0, 0, Q, Q); const s = Q / LADO; m.g.setTransform(s, 0, 0, s, Q / 2, Q / 2); m.g.lineCap = "round"; m.g.lineJoin = "round"; C.casca!(m.g, d, p.cf, t, p); m.tex.needsUpdate = true; m.mat.color.set(tint);
  return <mesh geometry={cascaG()} material={m.mat} renderOrder={7} />; };
const FT = new Map<string, FaceTex>();
let uid = 0;
/** de 8 m para lá, o boneco vira poucas malhas (funde.tsx); só na arte 2, para o que já saiu não mudar */
const Junto: React.FC<React.PropsWithChildren<{ lod: number }>> = ({ lod, children }) => (lod > 0 && arte2() ? <Funde key={Math.min(2, lod)} lod={lod}>{children}</Funde> : <>{children}</>);
export const Ator: React.FC<AtorP> = ({ d, p, w, t, cam, q = 640, lod = 0, tint = "#ffffff", sec = [0, 0], semBone, bone, oculos, aura: au = 0, choque: ch = 0, bolha = 0, cabeca, mao0, mao1, costas, soCabeca, ol = 1, pes, raiox = 0 }) => { p = entra(p);
  const key = React.useMemo(() => `${d.id}#${uid++}`, [d.id]);
  const face = React.useMemo(() => { const f = new FaceTex(q); FT.set(key, f); return f; }, [key, q]);
  React.useEffect(() => () => { face.tex.dispose(); face.mat.dispose(); FT.delete(key); }, [face, key]);
  const CT = careta(p), j = solve(d, p, w), k = w.k ?? d.k, X = d.pessoa, fino = !!X && lod < 2; face.draw(d.face, p, t, tint);
  // careta de lado racha (olho partido, símbolo cortado): passou de 0,22 rad da câmera, a cabeça vira para o público na mesma rampa da careta
  if (CT) { const v = new THREE.Vector3(...cam).applyMatrix4(j.root.clone().invert()).sub(j.head).applyQuaternion(j.qh.clone().invert()), az = Math.atan2(v.x, v.z), falta = Math.min(1.2, Math.max(0, Math.abs(az) - 0.22)); if (falta) j.qh.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.sign(az) * falta * cl(p.cf ?? 1))); }
  const cab = React.useMemo(() => (X?.forma ? new Cabeca(X.forma) : null), [X]), na = fino ? 34 : 11;
  const tor = useTubo(13, lod > 1 ? 14 : 26); tor.c0 = 0.12; const ar = [useTubo(na, fino ? 18 : 12), useTubo(na, fino ? 18 : 12)], an = [useTubo(5, 12), useTubo(5, 12)], mg = d.pessoa?.mangaDe?.() ?? d.manga ?? 1, le = [useTubo(9, 12), useTubo(9, 12)];
  const Z = new THREE.Vector3(0, 0, 1), up = new THREE.Vector3(0, 1, 0), bk = new THREE.Vector3(0, 0, -1).applyQuaternion(j.qp);
  // tronco: curva do quadril ao pescoço, com o perfil do moletom
  const upP = up.clone().applyQuaternion(j.qp), upC = up.clone().applyQuaternion(j.qc), a = j.pel.clone().addScaledVector(upP, -0.06 * d.torso), b = j.neck.clone(), L = a.distanceTo(b), pts: THREE.Vector3[] = [];
  for (let i = 0; i < 13; i++) { const u = i / 12, h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u; pts.push(new THREE.Vector3().addScaledVector(a, h00).addScaledVector(upP, h10 * L).addScaledVector(b, h01).addScaledVector(upC, h11 * L)); }
  const prof = X?.prof ?? d.prof ?? [0.375, 0.43, 0.432, 0.425, 0.415, 0.402, 0.388, 0.37, 0.345, 0.315, 0.27, 0.2, 0.115], g0 = d.girth * (1 - p.br * 0.35);
  if (!soCabeca) tor.set(pts, (u) => { const x = u * 12, i = Math.min(11, Math.floor(x)), r = (prof[i] + (prof[i + 1] - prof[i]) * (x - i)) * g0; return [r, r * d.depth]; }, bk);
  const tex = roupa(d, lod > 1 ? 256 : 640), limbs = [0, 1].map((i) => { const s = i ? 1 : -1;
    const A = dobra(j.sho[i], j.elb[i], j.wri[i], na, 0.45), fecha = X?.ruga ? cl(1 - j.sho[i].distanceTo(j.wri[i]) / d.arm) * 2 : 0; if (!soCabeca) { ar[i].set(mg < 0.99 ? trecho(A, 0, mg, na) : A, (u) => { const r = d.aR * (1.12 - 0.2 * u * Math.min(1, mg)) * (fino && X?.ruga ? X.ruga(u, cl(fecha)) : 1); return [r, r]; }, Z.clone().applyQuaternion(j.qc)); if (mg < 0.99) an[i].set(trecho(A, mg - 0.06, 1, 5), () => [d.aR * 0.72, d.aR * 0.72], Z.clone().applyQuaternion(j.qc)); } const pu = mg < 0.99 ? trecho(A, mg - 0.05, mg, 2) : null;
    const Lp = dobra(j.hipJ[i], j.kne[i], j.ank[i].clone().add(new THREE.Vector3(0, 0.02, 0)), 9, 0.45); if (!soCabeca) le[i].set(Lp, (u) => { const r = d.lR * (1.1 - 0.16 * u) * (X?.perfilPerna?.(u) ?? 1); return [r, r]; }, Z);
    const T = j.wri[i].clone().sub(j.elb[i]).normalize(), out = new THREE.Vector3(s, 0, 0.15).applyQuaternion(j.qc); let Zh = out.sub(T.clone().multiplyScalar(out.dot(T))); if (Zh.lengthSq() < 0.02) Zh = Z.clone().applyQuaternion(j.qc).sub(T.clone().multiplyScalar(T.z)); Zh.normalize(); const hn = i ? p.h1 : p.h0; if ((hn === "aberta" || hn === "solta") && lod < 2) { const cw = new THREE.Vector3(...cam).applyMatrix4(j.root.clone().invert()).sub(j.wri[i]), N = cw.sub(T.clone().multiplyScalar(cw.dot(T))); const nl = N.length(); if (nl > 1e-4) { N.divideScalar(nl); const X = new THREE.Vector3().crossVectors(T, N); if (X.x - 0.4 * s * X.y < 0) N.negate(); const f = (hn === "aberta" ? 0.9 : 0.6); Zh = Zh.dot(N) < -0.95 ? N : Zh.multiplyScalar(1 - f).addScaledVector(N, f).normalize(); } } const Xh = new THREE.Vector3().crossVectors(T, Zh).normalize();
    const qm = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xh, T, Zh)).multiply(new THREE.Quaternion().setFromAxisAngle(up, (i ? p.w1 : -p.w0))), pa = ((i ? w.pa1 : w.pa0) ?? 0) * ((i ? w.w1 : w.w0)?.[1] ?? 0); if (pa > 0) { const Y = new THREE.Vector3(0.94 * s, 0, -0.34), N = new THREE.Vector3(0, -1, 0); qm.slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(Y, N).normalize(), Y.normalize(), N)), pa); }
    const pt = i ? p.p1 : p.p0, to = i ? p.t1 : p.t0, qf = new THREE.Quaternion().setFromEuler(new THREE.Euler(pt, s * to + p.py * 0.5, 0, "YXZ"));
    return { s, T, qm, qf, pu }; });
  // câmera no espaço do boneco: o topete e a palma da mão se viram para ela, como no desenho à mão
  const camR = new THREE.Vector3(...cam).applyMatrix4(j.root.clone().invert()), camH = camR.clone().sub(j.head).applyQuaternion(j.qh.clone().invert()); let gira = Math.atan2(camH.x, camH.z); if (Math.abs(gira) > Math.PI / 2) gira -= Math.sign(gira) * Math.PI; gira *= 0.82;
  const hj = p.hs; // achata/estica a cabeça a partir do pescoço
  const cordQ = (s: number) => new THREE.Quaternion().copy(j.qc).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.32 + sec[1] * 0.8, 0, -sec[0] * 0.9 + s * 0.03)));
  const chestAt = (x: number, y: number, z: number) => v3(new THREE.Vector3(x, y, z).applyQuaternion(j.qc).add(j.neck));
  if (cab) { const az = Math.atan2(camH.x, camH.z); cab.set(p, X!.perfil ? Math.sign(az) * X!.perfil * sm(0.55, 1.35, Math.abs(az)) : 0, CT, t); }
  const legM = (i: number) => (fino && X?.perna ? X.perna(i, d) : lod > 1 || d.shorts ? undefined : calcaM(d.legs, escuro(d.legs, 0.62))), tornozelo = (i: number) => { const a = j.kne[i], b = j.ank[i], u = b.clone().sub(a).normalize(); return { p: v3(b.clone().addScaledVector(u, -0.115)), q: new THREE.Quaternion().setFromUnitVectors(up, u.negate()) }; };
  const novo = arte2() && lod < 2 && !soCabeca, R2 = novo ? roupaDe(X, d) : undefined, Gola = R2?.Gola ?? X?.Gola; // arte 2: o pano dobra (pecas/roupa/Corpo.tsx)
  const headW = v3(j.head.clone().applyMatrix4(j.root)), f2 = Math.floor(t * 12.5) % 2;
  return (
    <Gente.Provider value={true}><Traco.Provider value={0.0195 * k * ol}><Junto lod={lod}>
      <group matrixAutoUpdate={false} matrix={j.root}>
        {soCabeca ? null : <>
          {[0, 1].map((i) => <React.Fragment key={`l${i}`}>{novo && !d.shorts ? null : <TM geo={le[i].g} c={d.legs} mat={legM(i)} />}{fino && X?.Barra && !R2?.perna ? <group position={tornozelo(i).p} quaternion={tornozelo(i).q}><X.Barra r={d.lR} i={i} /></group> : null}<group position={v3(j.ank[i])} quaternion={limbs[i].qf}>{pes?.[i] ?? (X?.Pe ? <X.Pe d={d} lod={lod} i={i} /> : <Tenis d={d} lod={lod} pe={i ? 1 : -1} />)}</group></React.Fragment>)}
          {novo ? <CorpoVestido d={d} p={p} j={j} X={X} lod={lod} t={t} sx={sec[0]} sz={sec[1]} base={a} topo={b} upP={upP} upC={upC} prof={prof} g0={g0} costas={bk} mapa={tex} calca={legM} /> : <TM geo={tor.g} c="#ffffff" mat={fino && X?.blusa ? X.blusa(d) : toonM("#ffffff", "body", tex)} />}
          {lod > 1 || novo ? null : <mesh geometry={GEO.cyl} material={toonM(escuro(d.topD, 0.42))} position={v3(pts[0].clone().addScaledVector(upP, -0.06 * prof[0] * g0))} quaternion={j.qp} scale={[1.83 * prof[0] * g0, 0.006, 1.83 * prof[0] * g0 * d.depth]} />}
          {Gola ? <group position={chestAt(0, -0.02, 0)} quaternion={j.qc}><Gola p={p} lod={lod} sx={sec[0]} sz={sec[1]} /></group> : d.hood ? <group position={chestAt(0, -0.045, -0.045)} quaternion={j.qc}><TM geo={GEO.tor} c={d.top} r={[Math.PI / 2 - 0.3, 0, 0]} s={[0.47 * (0.45 + 0.55 * d.girth / 0.84), 0.44 * (0.45 + 0.55 * d.girth / 0.84), 1.35]} />{lod < 2 ? <TM geo={GEO.sph} c={d.topD} p={[0, -0.06, -0.24]} s={[0.4, 0.26, 0.2]} ol={0.9} /> : null}</group> : d.kind === "jacket" ? null : <group position={chestAt(0, -0.02, 0)} quaternion={j.qc}><TM geo={GEO.tor} c={d.topD} r={[Math.PI / 2 - 0.12, 0, 0]} s={[0.29 * d.girth / 0.84, 0.27, 0.62]} /><TM geo={GEO.tor} c={d.top} p={[0, -0.034, 0.004]} r={[Math.PI / 2 - 0.12, 0, 0]} s={[0.292 * d.girth / 0.84, 0.274, 0.62]} noOl /></group>}
          {p.nk > 0.06 || d.neck > 0.02 ? <TM geo={GEO.cyl} c={d.skin} mk="skin" p={v3(j.neck.clone().lerp(j.head, 0.3))} q={new THREE.Quaternion().setFromUnitVectors(up, j.head.clone().sub(j.neck).normalize())} s={[0.2, j.neck.distanceTo(j.head) * 0.9, 0.2]} /> : null}
          {d.cord && lod < 2 && !R2?.semCordao ? [-1, 1].map((s) => <group key={`c${s}`} position={chestAt(s * 0.075, -0.1, 0.235 * d.girth / 0.84)} quaternion={cordQ(s)}><mesh geometry={GEO.capo} material={toonM(d.cord!)} position={[0, -0.09, 0]} scale={[0.026, 0.09, 0.026]} /><mesh geometry={GEO.sphL} material={toonM(d.cord!)} position={[0, -0.185, 0]} scale={[0.036, 0.05, 0.036]} /></group>) : null}
          {d.id.startsWith("heroi") && lod < 2 && !R2?.semCordao ? <group position={v3(pts[8].clone().add(new THREE.Vector3(0.185, 0.03, 0.262).applyQuaternion(j.qc)))} quaternion={j.qc}><Raio p={[0, -0.05, 0]} r={[-0.18, 0.42, -0.1]} s={0.42} c={d.cord!} b={0} /></group> : null}
          {X?.Peito && lod < 2 ? (() => { const r = (prof[6] * 0.35 + prof[7] * 0.65) * g0 * d.depth; return <group position={v3(pts[6].clone().lerp(pts[7], 0.65))} quaternion={j.qc}><X.Peito sx={sec[0]} sz={sec[1]} t={t} r={r} p={p} /></group>; })() : null}
          {d.segredos && lod < 2 && !R2?.semCordao ? <><group position={v3(pts[9].clone().add(new THREE.Vector3(-0.155, 0.02, 0.262).applyQuaternion(j.qc)))} quaternion={cordQ(-1)}><FioSolto sx={sec[0]} t={t} /></group>
            <group position={v3(pts[3].clone().add(new THREE.Vector3(-0.2, 0.075, 0.262).applyQuaternion(j.qp)))} quaternion={j.qp}><group rotation={[0.62, -0.35, 0.36]}><TM geo={GEO.capo} c="#ffffff" p={[0, -0.03, 0]} s={[0.085, 0.09, 0.05]} ol={0.7} /><mesh geometry={GEO.cyl} material={toonM("#4fb4ff")} position={[0, -0.01, 0]} scale={[0.088, 0.035, 0.054]} /><TM geo={GEO.cyl} c="#ff5f5f" p={[0, 0.085, 0]} s={[0.056, 0.06, 0.056]} ol={0.7} /></group></group></> : null}
          {costas ? <group position={chestAt(0, -0.42 * d.torso, -0.36 * d.girth * d.depth)} quaternion={j.qc}>{costas}</group> : null}
          {limbs.map(({ s, qm, T, pu }, i) => <React.Fragment key={`a${i}`}>{novo ? null : <TM geo={ar[i].g} c={d.kind === "shirt" ? d.skin : d.top} mk={d.kind === "shirt" ? "skin" : "body"} mat={fino && X?.manga ? X.manga(false, d) : d.kind === "shirt" || lod > 1 ? undefined : mangaM(d.top, d.topD)} />}{pu ? <><TM geo={an[i].g} c={d.skin} mk="skin" /><TM geo={GEO.cyl} c={d.topD} mat={fino && X?.punho ? X.punho(d) : punhoM(d.topD)} p={v3(pu[1])} q={new THREE.Quaternion().setFromUnitVectors(up, pu[1].clone().sub(pu[0]).normalize())} s={[d.aR * 2.2, 0.07, d.aR * 2.2]} /></> : null}
            <group position={v3(j.wri[i])} quaternion={qm}>{pu || novo ? null : mg > 1.01 ? <><TM geo={mangona()} c={d.top} mat={fino && X?.manga ? X.manga(true, d) : mangaM(d.top, d.topD)} p={[0, X ? 0.23 * (mg - 1) - 0.0075 : 0.02, 0]} s={[d.aR * 1.12, X ? 0.46 * (mg - 1) + 0.105 : 0.46 * (mg - 1) + 0.05, d.aR * 1.12]} /><TM geo={GEO.cyl} c={d.topD} mat={fino && X?.punho ? X.punho(d) : punhoM(d.topD)} p={[0, 0.045 + 0.46 * (mg - 1), 0]} s={X ? [d.aR * 2.28, 0.075, d.aR * 2.28] : [d.aR * 2.5, 0.05, d.aR * 2.5]} /></> : <TM geo={GEO.cyl} c={d.kind === "jacket" ? "#f7f5ff" : d.topD} mat={fino && X?.punho ? X.punho(d) : d.kind === "jacket" || lod > 1 ? undefined : punhoM(d.topD)} p={[0, -0.02, 0]} s={[d.aR * 2.12, 0.075, d.aR * 2.12]} />}<group position={[0, mg > 1.01 ? 0.07 : 0, 0]}>{X?.Mao ? <X.Mao h={i ? p.h1 : p.h0} s={s} k={d.hand ?? 1} lod={lod} /> : <Mao h={i ? p.h1 : p.h0} s={s} c={d.skin} k={d.hand ?? 1} lod={lod} />}</group>{i ? mao1 : mao0}</group></React.Fragment>)}
        </>}
        <group position={v3(j.head)} quaternion={j.qh}><group scale={d.headK}>
          <group position={[0, -0.47, 0]} scale={[1 - 0.45 * hj, 1 + hj, 1 - 0.3 * hj]}><group position={[0, 0.47, 0]}><group matrixAutoUpdate={false} matrix={matrizDe(CT, p.cf, t)}>{CT?.casca ? <Casca C={CT} d={d.face} p={p} t={t} q={q} tint={tint} /> : null}
            <TM geo={cab ? cab.pele : GEO.esf} c={d.skin} mk="skin" />
            <mesh geometry={cab ? cab.folha : shell} material={face.mat} renderOrder={5} />
            {/* forro: entre um triângulo e outro da pele escapa um pixel; por trás dele tem pele, não a tinta do contorno */}{arte2() ? <mesh geometry={cab && lod < 1 ? cab.pele : GEO.sphL} material={toonM(d.skin, "skin")} scale={cab && lod < 1 ? 0.985 : 0.84} /> : null}
            {X?.Extras && !CT?.semExtras ? <SemNariz.Provider value={!!CT?.semNariz}><AzCabeca.Provider value={Math.atan2(camH.x, camH.z)}><X.Extras d={d} p={p} lod={lod} sx={sec[0]} sz={sec[1]} t={t} az={Math.atan2(camH.x, camH.z)} /></AzCabeca.Provider></SemNariz.Provider> : null}
            <Fio.Provider value={d.hairC}>{X?.Cabelo ? <X.Cabelo sx={sec[0]} sz={sec[1]} tu={p.tu} lod={lod} p={p} gira={gira} semBone={semBone} inc={bone} rx={raiox} /> : <Cabelo d={d} sx={sec[0]} sz={sec[1]} tu={p.tu} semBone={semBone} inc={bone} lod={lod} gira={gira} rx={raiox} />}</Fio.Provider>
            <group position={[0, 0, aFrente(p)]}><Oculos d={d} k={oculos} soAro={aFrente(p) > 0} /></group>
            {cabeca}
          </group></group></group>
        </group></group>
      </group></Junto>
      <Marcas p={p} d={d} at={headW} k={k * d.headK} cam={cam} t={t} au={au} ch={ch} bolha={bolha} f2={f2} />
    </Traco.Provider></Gente.Provider>
  );
};
const Marcas: React.FC<{ p: Pose; d: Def; at: V3; k: number; cam: V3; t: number; au: number; ch: number; bolha: number; f2: number }> = ({ p, at, k, cam, t, au, ch, bolha, f2 }) => {
  const C = new THREE.Vector3(...cam), A = new THREE.Vector3(...at), dir = C.clone().sub(A).normalize(), R = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir).normalize(), U = new THREE.Vector3().crossVectors(dir, R);
  const pt = (x: number, y: number, z: number): V3 => v3(A.clone().addScaledVector(R, x * k).addScaledVector(U, y * k).addScaledVector(dir, z * k));
  return (<>
    {au > 0.02 ? <Placa t={aura(f2)} p={pt(0, 0.05, -0.62)} s={2.6 * k * (0.9 + 0.1 * au)} cam={cam} op={cl(au)} o={-1} /> : null}
    {ch > 0.02 ? <Placa t={choque(f2)} p={pt(0, 0, -0.62)} s={2.6 * k * (0.75 + 0.3 * ch)} cam={cam} op={cl(ch * 2)} o={-1} /> : null}
    {p.sweat > 0.05 ? [[0.44, 0.3, 0.9, 0], [-0.46, 0.18, 0.7, 0.4]].map(([x, y, s, o], i) => { const u = ((t * 0.55 + o) % 1); return i && p.sweat < 0.7 ? null : <Placa key={i} t={gota} p={pt(x + (x > 0 ? 0.05 : -0.05), y - 0.32 * u * u, 0.42)} s={[0.3 * s * k * p.sweat, 0.4 * s * k * p.sweat]} cam={cam} op={1 - sm(0.8, 1, u)} o={13} />; }) : null}
    {bolha > 0.03 ? <Placa t={bolhaT} p={pt(0.03 + 0.1 * bolha, -0.19 - 0.02 * bolha, 0.56)} s={0.42 * bolha * k} cam={cam} o={13} /> : null}
  </>);
};

/** mola do cabelo: segue a cabeça desde o começo do plano. `at(t)` devolve pose + lugar daquele instante */
export const segue = (d: Def, at: (t: number) => { p: Pose; w: World }, t: number, t0: number, o: { k?: number; c?: number; g?: number } = {}): [number, number] => {
  const dt = 1 / 50, a = Math.max(t0, t - 1.1), n = Math.max(1, Math.round((t - a) / dt)), K = o.k ?? 210, Cc = o.c ?? 9, G = o.g ?? 0.34;
  let sx = 0, sz = 0, vx = 0, vz = 0, h0: THREE.Vector3 | null = null, h1: THREE.Vector3 | null = null; const kk = at(t).w.k ?? d.k;
  for (let i = 0; i <= n; i++) {
    const s = at(a + (i / n) * (t - a)), j = solve(d, s.p, s.w), H = new THREE.Vector3(0, 0.42, 0).applyQuaternion(j.qh).add(j.head).applyMatrix4(j.root);
    if (h0 && h1) { const ac = H.clone().add(h0).addScaledVector(h1, -2).multiplyScalar(1 / (dt * dt * kk)); const inv = j.qh.clone().premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (s.w.ry ?? 0) + s.p.yaw)).invert(); ac.applyQuaternion(inv); const fx = cl(ac.x, -260, 260), fz = cl(ac.z - ac.y * 0.25, -260, 260);
      vx += (-K * sx - Cc * vx - fx * G) * dt; vz += (-K * sz - Cc * vz - fz * G) * dt; sx += vx * dt; sz += vz * dt; }
    h0 = h1; h1 = H;
  }
  return [cl(sx, -0.95, 0.95), cl(sz, -0.9, 0.9)];
};
void add3; void rrect; void inkM; void Tubo;
