// Espelhos do TP5. O reflexo é um boneco de verdade, desenhado antes numa imagem transparente (`Imagens`, um ângulo por boneco) e posto DENTRO do vidro por
// profundidade: cada camada fica um pouco mais longe, como dois espelhos frente a frente. Cem Lias custam cinco. Vidro, trinca, pano e queda são função do tempo.
import { TM } from "./prim5";
import React from "react";
import * as THREE from "three";
import { createPortal, useFrame } from "@react-three/fiber";
import { G, canvasTex } from "../paint";
import { arte2 } from "../pecas/arte";
import { mat } from "../pecas/materia";
import { EspelhoParque } from "../pecas/parque/espelho";
import type { Modelo } from "../pecas/parque/moldura";
import { GEO, toonM } from "../v4/malha";
import { PI, V3, cl, ease, mix, ns, rnd, sm } from "../v4/num";

/** largura e altura (m) do pedaço de mundo que cada imagem mostra; o chão fica em −BASE */
export const IW = 1.9, IH = 1.9, BASE = 0.08;
export type Img = { k: string; no: React.ReactNode; /** giro da câmera em volta do boneco */ az?: number; /** centro do boneco no x,z */ em?: [number, number] };
type Forn = Record<string, THREE.Texture>;
const Ctx = React.createContext<Forn>({});
const Uma: React.FC<{ i: Img; rt: THREE.WebGLRenderTarget; luz: React.ReactNode }> = ({ i, rt, luz }) => {
  const cena = React.useMemo(() => new THREE.Scene(), []), cam = React.useMemo(() => new THREE.OrthographicCamera(-IW / 2, IW / 2, IH - BASE, -BASE, 0.1, 20), []), a = i.az ?? 0, [x, z] = i.em ?? [0, 0];
  cam.position.set(x + Math.sin(a) * 6, 0, z + Math.cos(a) * 6); cam.lookAt(x, 0, z); cam.updateMatrixWorld();
  useFrame(({ gl }) => { const c0 = new THREE.Color(), a0 = gl.getClearAlpha(), t0 = gl.getRenderTarget(); gl.getClearColor(c0); gl.setRenderTarget(rt); gl.setClearColor("#1a1530", 0); gl.clear(); gl.render(cena, cam); gl.setRenderTarget(t0); gl.setClearColor(c0, a0); }, -5);
  return createPortal(<>{luz}{i.no}</>, cena) as any; };
/** desenha cada imagem uma vez por quadro e entrega as texturas aos espelhos de dentro */
export const Imagens: React.FC<{ l: Img[]; res?: number; luz?: React.ReactNode; children: React.ReactNode }> = ({ l, res = 900, luz, children }) => {
  const ch = l.map((i) => i.k).join("|"), rts = React.useMemo(() => l.map(() => new THREE.WebGLRenderTarget(res, res, { samples: 4, type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), [ch, res]);
  React.useEffect(() => () => rts.forEach((r) => r.dispose()), [rts]); const f: Forn = {}; l.forEach((i, n) => { f[i.k] = rts[n].texture; });
  return (<Ctx.Provider value={f}>{l.map((i, n) => <Uma key={i.k} i={i} rt={rts[n]} luz={luz ?? <><hemisphereLight args={["#dfe6ff", "#9aa6dc", 2.3]} /><directionalLight position={[-2, 4, 5]} intensity={1.5} /></>} />)}{children}</Ctx.Provider>); };

const VERT = "varying vec3 vL; varying vec3 vC; void main() { vL = position; vC = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const FRAG = `
uniform sampler2D A; uniform sampler2D B; uniform float W, H, t, racha, seed, luz, n, passo, d0, forma, vira, curva, po; uniform vec2 em; uniform vec3 fundo, longe, tinta; varying vec3 vL; varying vec3 vC;
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float h1(float x) { return fract(sin(x * 91.37 + 3.1) * 43758.5453); }
vec2 h2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
// contorno do vidro: 0 arco, 1 oval, 2 reto de canto redondo
float borda(vec2 p) { vec2 q = vec2(p.x, p.y - H * 0.5); if (forma > 0.5 && forma < 1.5) { vec2 r = vec2(W, H) * 0.5; return (length(q / r) - 1.0) * min(r.x, r.y); }
  float R = forma < 0.5 ? W * 0.5 : 0.09; if (forma < 0.5 && q.y < 0.0) R = 0.03; vec2 d = abs(q) - vec2(W, H) * 0.5 + R; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - R; }
void main() {
  vec2 p = vL.xy; float bd = borda(p); if (bd > 0.0) discard; vec3 dir = normalize(vL - vC); float iz = 1.0 / max(0.08, -dir.z);
  // trinca: células de Voronoi; cada caco olha um pouco torto
  vec2 g = p * vec2(3.1, 2.7) + seed, ig = floor(g), id = vec2(0.0); float m1 = 9.0, m2 = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = ig + vec2(float(x), float(y)); float d = length(c + h2(c) - g); if (d < m1) { m2 = m1; m1 = d; id = c; } else if (d < m2) m2 = d; }
  float vem = smoothstep(0.0, 0.25, racha * 1.5 - length(p - vec2(0.1 * W, 0.55 * H)) / H); vec2 torce = (h2(id + 7.0) - 0.5) * 0.24 * vem; 
  vec3 cor = mix(fundo, longe, smoothstep(0.0, 1.0, p.y / H)); vec2 pc = p; float ac = 0.0; vec3 soma = vec3(0.0);
  for (int k = 0; k < 7; k++) { float fk = float(k); if (fk >= n) break; float z = d0 + passo * fk; vec2 q = pc + (dir.xy * iz + torce) * z; q.x -= em.x + curva * fk; float ar = 1.0 - exp(-fk * 0.42);
    vec2 uv = vec2((vira > 0.5 ? -q.x : q.x) / ${IW.toFixed(2)} + 0.5, (q.y - em.y + ${BASE.toFixed(2)}) / ${IH.toFixed(2)}); vec4 c = vec4(0.0);
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) c = mod(fk, 2.0) < 0.5 ? texture2D(A, uv) : texture2D(B, vec2(1.0 - uv.x, uv.y));
    // moldura dentro da moldura: a boca do túnel do espelho da frente
    vec2 m = pc + (dir.xy * iz) * (z + passo * 0.5); float b = borda(vec2(m.x, m.y)); float mol = smoothstep(0.042, 0.034, abs(b - 0.03)); vec3 cm = mix(vec3(0.86, 0.72, 0.52), longe, 0.35 + 0.65 * ar);
    vec3 cc = mix(c.rgb, longe * c.a, ar * 0.82); cc = mix(cc, cc * tinta, 0.75); soma += (1.0 - ac) * cc; ac += (1.0 - ac) * c.a; soma += (1.0 - ac) * cm * mol * 0.6; ac += (1.0 - ac) * mol * 0.6; }
  cor = soma + (1.0 - ac) * cor; 
  // brilho do vidro: duas faixas largas que escorregam com a câmera, e a poeira no canto
  float f = p.x * 0.8 + p.y * 0.45 + dir.x * 1.3 + seed; float br = smoothstep(0.42, 0.44, fract(f * 0.55)) * smoothstep(0.6, 0.58, fract(f * 0.55)) + 0.6 * smoothstep(0.66, 0.67, fract(f * 0.55)) * smoothstep(0.71, 0.70, fract(f * 0.55)); cor += vec3(0.75, 0.85, 1.0) * br * 0.12;
  float mancha = smoothstep(0.35, 0.0, length((p - vec2(-W * 0.4, 0.05)) / vec2(0.5, 0.3))); cor = mix(cor, vec3(0.78, 0.8, 0.92), mancha * 0.35);
  // o pó de anos embaixo do pano: leitoso, em nuvens, com rastro de escorrido; some de cima para baixo
  float nv = vn(p * vec2(2.2, 1.6) + seed * 9.0) * 0.6 + vn(p * vec2(6.0, 3.2) + seed * 5.0) * 0.4, esc = vn(vec2(p.x * 16.0 + seed, p.y * 0.9)) * 0.12, pz = po > 0.0 ? clamp(po * (0.74 + 0.34 * nv + esc) - (1.0 - po) * 0.25 * (p.y / H), 0.0, 0.97) : 0.0; cor = mix(cor, mix(vec3(0.42, 0.45, 0.68), vec3(0.6, 0.64, 0.84), nv), pz);
  cor = mix(cor, cor * 0.62, smoothstep(-0.09, 0.0, bd)); cor += vec3(0.9, 0.95, 1.0) * smoothstep(0.012, 0.0, abs(bd + 0.03)) * 0.35;
  float risco = (1.0 - smoothstep(0.0, 0.035, m2 - m1)) * vem; cor = mix(cor, vec3(0.97, 0.99, 1.0), risco); cor *= mix(1.0, 0.86 + 0.3 * h1(id.x * 3.0 + id.y), vem);
  gl_FragColor = vec4(cor * luz, 1.0);
  #include <colorspace_fragment>
}`;
const NEUTRO = (() => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); t.needsUpdate = true; return t; })();
export type Vidro = { /** nome da imagem na frente e nas camadas pares; `kb` nas ímpares */ k?: string; kb?: string; /** quantas camadas (cada uma é um reflexo do reflexo) */ n?: number; d0?: number; passo?: number; /** de lado e para cima (m) */ em?: [number, number]; racha?: number; /** pó no vidro: 1 = só vulto */ po?: number; luz?: number; vira?: boolean; /** quanto cada reflexo anda para o lado (m): a fila de Lias que faz a curva */ curva?: number; fundo?: string; longe?: string; tinta?: string };
const formaG = (W: number, H: number, forma: number) => { const P: THREE.Vector3[] = [], v = (x: number, y: number) => P.push(new THREE.Vector3(x, y, 0)); if (forma === 1) for (let i = 0; i < 72; i++) { const a = (i / 72) * 2 * PI; v(Math.sin(a) * W * 0.5, H * 0.5 + Math.cos(a) * H * 0.5); }
  else { const R = forma === 0 ? W * 0.5 : 0.09, r = 0.03, yc = H - R; for (let i = 0; i <= 24; i++) { const a = PI - (i / 24) * PI; if (forma === 0) v(Math.cos(a) * R, yc + Math.sin(a) * R); else v(Math.cos(a) > 0 ? W / 2 - R + R * Math.cos(a) : -W / 2 + R + R * Math.cos(a), yc + Math.sin(a) * R); } v(W / 2, H * 0.5); v(W / 2, r); v(W / 2 - r, 0); v(0, 0); v(-W / 2 + r, 0); v(-W / 2, r); v(-W / 2, H * 0.5); }
  return new THREE.CatmullRomCurve3(P, true, "centripetal", 0.5); };
const cacheG = new Map<string, any>(), memo = <T,>(k: string, f: () => T): T => { if (!cacheG.has(k)) cacheG.set(k, f()); return cacheG.get(k); };
const PINTURA: [string, string, string][] = [["#a8505a", "#e8c987", "#7a3644"], ["#4f8f94", "#eedba8", "#35686f"], ["#6f5fae", "#e8c987", "#4c4080"], ["#b9895a", "#f4e6c2", "#8a6240"], ["#c08aa8", "#f0dcae", "#92637e"]];
/** o espelho de parque: vidro, moldura pintada com friso, lâmpadas e pé. Origem no chão, no meio; o vidro olha para +z. `cai` = 0..1 tomba para a frente (sinal troca o lado) */
type PE = { modelo?: Modelo; p: V3; ry?: number; W?: number; H?: number; forma?: 0 | 1 | 2; seed?: number; t: number; v?: Vidro; cai?: number; rz?: number; /** pendurado: inclina para baixo (rad), sem pé */ inc?: number; cor?: number; lampadas?: boolean; lod?: number; /** só a moldura: quem está atrás aparece pelo vão (cena 17) */ semVidro?: boolean };
export const Espelho: React.FC<PE> = (o) => arte2() ? <Novo {...o} /> : <Velho {...o} />;
/** arte 2: a moldura e o vidro da oficina, com os bonecos do filme em camadas por cima da sala de verdade */
const Novo: React.FC<PE> = ({ v = {}, lampadas = true, lod = 0, ...o }) => { const f = React.useContext(Ctx); return <EspelhoParque W={1} H={2.1} {...o} acende={lampadas ? 1 : 0} longe={lod > 1} v={{ ...v, A: v.k ? f[v.k] : null, B: v.kb ? f[v.kb] : null }} />; };
const Velho: React.FC<PE> = ({ p, ry = 0, W = 1.0, H = 2.1, forma = 0, seed = 1, t, v = {}, cai = 0, rz = 0, inc = 0, cor, lampadas = true, lod = 0, semVidro }) => {
  const f = React.useContext(Ctx), c = PINTURA[(cor ?? Math.floor(seed * 7.3)) % PINTURA.length], ch = `${W}|${H}|${forma}`, curva = memo(`c${ch}`, () => formaG(W + 0.13, H + 0.13, forma)), tuboG = memo(`t${ch}`, () => new THREE.TubeGeometry(curva, 120, 0.075, 12, true)), friso = memo(`f${ch}`, () => new THREE.TubeGeometry(formaG(W + 0.015, H + 0.015, forma), 120, 0.022, 8, true)), costas = memo(`k${ch}`, () => new THREE.ShapeGeometry(new THREE.Shape(curva.getPoints(90).map((q) => new THREE.Vector2(q.x, q.y))))), vidro = memo(`v${ch}`, () => { const g = new THREE.PlaneGeometry(W, H); g.translate(0, H / 2, 0); return g; });
  const m = React.useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: Object.fromEntries([["A", NEUTRO], ["B", NEUTRO], ["W", W], ["H", H], ["t", 0], ["racha", 0], ["seed", seed], ["luz", 1], ["n", 5], ["passo", 1.5], ["d0", 0.9], ["forma", forma], ["vira", 0], ["curva", 0.4], ["po", 0], ["em", new THREE.Vector2()], ["fundo", new THREE.Color()], ["longe", new THREE.Color()], ["tinta", new THREE.Color()]].map(([k, x]) => [k as string, { value: x as any }])) }), []), u = m.uniforms;
  u.A.value = (v.k && f[v.k]) || NEUTRO; u.B.value = (v.kb && f[v.kb]) || u.A.value; u.W.value = W; u.H.value = H; u.t.value = t; u.racha.value = v.racha ?? 0; u.po.value = v.po ?? 0; u.luz.value = v.luz ?? 1; u.n.value = v.n ?? 5; u.passo.value = v.passo ?? 1.5; u.d0.value = v.d0 ?? 0.9; u.vira.value = v.vira ? 1 : 0; u.curva.value = v.curva ?? 0.44 * (rnd(seed * 11) > 0.5 ? 1 : -1); u.em.value.set(...(v.em ?? [0, 0.0])); u.fundo.value.set(v.fundo ?? "#33407e"); u.longe.value.set(v.longe ?? "#a9bdf0"); u.tinta.value.set(v.tinta ?? "#dfe9ff");
  const N = Math.round((W + H) * 5), q = cai * 1.5;
  return (<group position={p} rotation={[0, ry, 0]}><group rotation={[q + inc, 0, rz]}>
    {semVidro ? null : <mesh geometry={vidro} material={m} position={[0, 0.12, 0.012]} />}<TM geo={tuboG} c={c[0]} p={[0, 0.055, 0]} ol={0.9} /><TM geo={friso} c={c[1]} p={[0, 0.112, 0.05]} noOl />
    {semVidro ? null : <mesh geometry={costas} position={[0, 0.055, -0.03]} material={toonM(c[2], "body", undefined, { side: THREE.DoubleSide })} castShadow />}
    {lampadas && lod < 2 ? Array.from({ length: N }, (_, i) => { const P = curva.getPointAt(i / N), a = 0.72 + 0.28 * Math.sin(t * 5 + i * 1.7 + seed * 9) * (rnd(i + seed) > 0.25 ? 1 : 0); return <TM key={i} geo={GEO.sphL} c="#fff3c4" mat={toonM(a > 0.6 ? "#fff6d2" : "#e8cf96", "skin", undefined, { em: "#ffcf6a", ei: a > 0.6 ? 0.5 : 0.1 })} p={[P.x, P.y + 0.055, 0.075]} s={0.058} ol={0.45} />; }) : null}
    {forma === 0 ? <TM geo={GEO.sphM} c={c[1]} p={[0, H + 0.2, 0.02]} s={[0.2, 0.2, 0.12]} /> : null}
  </group>{inc ? null : [-1, 1].map((s) => <TM key={s} geo={GEO.capo} c={c[2]} p={[s * W * 0.42, 0.045, 0.02]} r={[PI / 2, 0, 0]} s={[0.11, 0.3, 0.11]} />)}</group>); };

// ---------- o pano ----------
const ESTAMPAS: ((g: G) => void)[] = [
  (g) => { g.fillStyle = "#e9604f"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(255,240,220,0.55)"; for (let i = 0; i < 8; i++) { g.fillRect(-0.5 + i / 8, -0.5, 1 / 16, 1); g.fillRect(-0.5, -0.5 + i / 8, 1, 1 / 16); } },
  (g) => { g.fillStyle = "#4f86d9"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#f7efd8"; for (let i = 0; i < 70; i++) { const y = Math.floor(i / 7) / 10 - 0.45, x = (i % 7) / 7 - 0.43 + (Math.floor(i / 7) % 2) * 0.07; g.beginPath(); g.arc(x, y, 0.022, 0, 7); g.fill(); } },
  (g) => { g.fillStyle = "#f4e6c8"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#d9826a" : "#7fb59a"; g.fillRect(-0.5, -0.5 + i / 9, 1, 0.035); } },
  (g) => { g.fillStyle = "#c9b7ea"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 26; i++) { const x = rnd(i * 3) - 0.5, y = rnd(i * 7) - 0.5; g.fillStyle = i % 2 ? "#ffffff" : "#ffd66a"; for (let k = 0; k < 5; k++) { const a = (k / 5) * 7; g.beginPath(); g.arc(x + Math.cos(a) * 0.022, y + Math.sin(a) * 0.022, 0.015, 0, 7); g.fill(); } g.fillStyle = "#e0793f"; g.beginPath(); g.arc(x, y, 0.012, 0, 7); g.fill(); } },
  (g) => { g.fillStyle = "#efeadd"; g.fillRect(-0.5, -0.5, 1, 1); g.strokeStyle = "rgba(120,110,140,0.35)"; g.lineWidth = 0.01; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-0.5 + i / 12, -0.5); g.lineTo(-0.48 + i / 12, 0.5); g.stroke(); } g.fillStyle = "#9fc27a"; g.fillRect(-0.18, 0.1, 0.16, 0.16); }];
const estampaT = (i: number) => memo(`e${i}`, () => { const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d")!; g.setTransform(512, 0, 0, 512, 256, 256); ESTAMPAS[i % ESTAMPAS.length](g as any); g.globalAlpha = 0.12; for (let k = 0; k < 500; k++) { g.fillStyle = k % 2 ? "#ffffff" : "#6a4a50"; g.fillRect(rnd(k) - 0.5, rnd(k * 3) - 0.5, 0.004, 0.05); } g.globalAlpha = 1; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
/** pano que cobre algo de W × H (origem no chão, no meio). `u` 0 cobrindo → 1 no chão; `puxa` = para onde é puxado (m); respira sozinho */
export const Pano: React.FC<{ p: V3; ry?: number; W?: number; H?: number; u?: number; t: number; est?: number; puxa?: V3; seed?: number; vento?: number; /** pano de espelho pendurado: a mesma inclinação dele */ inc?: number }> = ({ p, ry = 0, W = 1.2, H = 2.3, u = 0, t, est = 0, puxa = [0.5, 0, 0.7], seed = 1, vento = 0, inc = 0 }) => {
  const A = 26, B = 40, g = React.useMemo(() => { const g = new THREE.PlaneGeometry(1, 1, A, B); return g; }, []), P = g.attributes.position as THREE.BufferAttribute, L = H * 1.12;
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const x = i / A - 0.5, v = j / B, s = v * L, e = cl(u * 1.7 - v * 0.35 - 0.25 * Math.abs(x)), q = ease("cai", e), dob = 0.05 * Math.sin(x * 17 + seed * 5 + 2.2 * v) * (0.25 + v) + 0.025 * Math.sin(x * 31 + seed * 3); 
    let y = H - s * 1.0 + 0.0, z = 0.1 + 0.06 * Math.sin(v * PI) + dob, X = x * W * (1.08 + 0.08 * v); if (v < 0.06) { z *= v / 0.06; } y = Math.max(0.02 + 0.03 * rnd(i * 3 + j), y);
    z += vento * (0.12 * v * Math.sin(t * 3.1 + x * 4 + v * 5 + seed) + 0.1 * v * v) + 0.012 * v * Math.sin(t * 1.7 + x * 6 + seed);
    const mole = ns(x * 4 + seed, v * 3 + seed), yc = 0.03 + 0.16 * (0.5 + 0.5 * Math.sin(x * 9 + v * 13 + seed)) * (1 - 1.4 * Math.abs(x)), Xc = X * 0.72 + puxa[0] * (0.5 + 0.7 * (1 - v)) + 0.1 * mole, zc = 0.2 + puxa[2] * (0.3 + 0.9 * (1 - v)) + 0.1 * Math.sin(x * 8 + v * 9);
    P.setXYZ(j * (A + 1) + i, mix(X, Xc, sm(0.1, 1, e)), Math.max(0.015, mix(y, yc, q)), mix(z, zc, sm(0, 0.9, e)) + 0.35 * Math.sin(e * PI) * (1 - v)); }
  P.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  const m = arte2() ? mat(est % 5 === 4 ? "brim" : "algodao", "#ffffff", { map: estampaT(est), lado: THREE.DoubleSide, mancha: 1, poeira: 0.6, sem: est }) : memo(`pm${est}`, () => { const a = toonM("#ffffff", "soft", estampaT(est)).clone(); a.side = THREE.DoubleSide; return a; });
  return <group position={p} rotation={[inc, ry, 0, "YXZ"]}><mesh geometry={g} material={m} castShadow receiveShadow /></group>; };
void canvasTex;
