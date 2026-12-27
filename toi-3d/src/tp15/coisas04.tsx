// A PORTA DA ESCOLA E A CHUVA (TP15, cenas 1 e 4). O muro é o de trás da escola, o dos desenhos de giz, com o pátio liso na frente.
// Zero do lugar = chão, ao pé do muro, no meio do vão da porta. +z = pátio (de onde a câmera olha), +x = direita da tela.
import React from "react";
import * as THREE from "three";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { Caixa, Cano, Copias, P, Torno, geo } from "../pecas/formas";
import type { OpM } from "../pecas/materia";
import { Seg, desenho } from "../v4/malha";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import type { Cam, Ctx } from "../v4/palco";

export const MURO15: V3 = [149, 0.05, -50.14];
/** as opções de cidade de todo plano no muro da porta */
export const MUR = { cidade: true, hora: 13.2, lugar: ancora(MURO15, PI), sem: ["passeio"], semGente: ["escola"] };

// ---------------- a porta ----------------
/** folha de ferro: largura, altura, espessura */
export const PW = 1.24, PH = 2.06, PE = 0.075;
/** a maçaneta na folha (zero no meio da folha, frente = +z) */
export const MACA: V3 = [0.47, -0.2, 0.115];
export type Tr = { p: V3; r?: V3 };
/** ponto da folha → mundo do plano */
export const naPorta = (t: Tr, q: V3): V3 => { const v = new THREE.Vector3(...q).applyEuler(new THREE.Euler(...(t.r ?? [0, 0, 0]))); return [v.x + t.p[0], v.y + t.p[1], v.z + t.p[2]]; };
/** fechada no muro */
export const FECHADA: Tr = { p: [0, 0.06 + PH / 2, 0.05], r: [0, 0, 0] };
export const entreTr = (a: Tr, b: Tr, k: number): Tr => { const m = (x: V3, y: V3): V3 => [mix(x[0], y[0], k), mix(x[1], y[1], k), mix(x[2], y[2], k)]; return { p: m(a.p, b.p), r: m(a.r ?? [0, 0, 0], b.r ?? [0, 0, 0]) }; };
const AZ = "#3d74ad", AZE = "#2f5d8f", CINZA = "#c4ccd8", TIJ = ["#d9764a", "#c9623c", "#e58c5c", "#cf6e48"], FERRO: OpM = { gasto: 1, lasca: 0.5, sob: "#b9763f", mancha: 0.6 };
const tijG = () => geo("tp15-tijolo04", () => new THREE.BoxGeometry(0.25, 0.115, 0.13, 1, 1, 1));
/** um tijolo só */
export const Tijolo: React.FC<Tr & { i?: number; s?: number }> = ({ p, r, i = 0, s = 1 }) => <group position={p} rotation={r}><Caixa s={[0.25 * s, 0.115 * s, 0.13 * s]} p={[0, 0, 0]} rd={0.012} torta={0.4} m="tijolo" c={TIJ[i % 4]} o={{ gasto: 0.8 }} /><Caixa s={[0.2 * s, 0.03 * s, 0.11 * s]} p={[0.01, -0.066 * s, 0]} rd={0.01} torta={0.6} m="concreto" c="#e6ddd0" o={{ gasto: 0.6 }} /></group>;
/** a porta inteira, com o batente. `tijolos` = quantos dos três ainda estão pendurados nela; `balanca` rad */
export const PortaFerro: React.FC<Tr & { batente?: boolean; tijolos?: number; balanca?: number; children?: React.ReactNode }> = ({ p, r, batente = true, tijolos = 3, balanca = 0, children }) => { const w = PW / 2, h = PH / 2, b = 0.085; return <group position={p} rotation={r}>
  <Caixa s={[PW, PH, PE]} p={[0, 0, 0]} rd={0.012} m="metalPintado" c={AZ} o={FERRO} traco={1} />
  {/* duas almofadas em baixo e a janelinha gradeada em cima, dos dois lados */}
  {[1, -1].map((s) => <group key={s} rotation={[0, s > 0 ? 0 : PI, 0]}>
    {[-0.62, -0.02].map((y) => <Caixa key={y} s={[PW - 0.3, 0.46, 0.03]} p={[0, y, PE / 2]} rd={0.014} m="metalPintado" c={AZE} o={FERRO} />)}
    <Caixa s={[0.66, 0.44, 0.03]} p={[0, 0.62, PE / 2]} rd={0.012} m="metalPintado" c={CINZA} o={FERRO} /><Caixa s={[0.54, 0.32, 0.034]} p={[0, 0.62, PE / 2 + 0.002]} rd={0.004} m="vidro" c="#a9d9ea" />{[-0.13, 0, 0.13].map((x) => <Caixa key={x} s={[0.024, 0.34, 0.03]} p={[x, 0.62, PE / 2 + 0.018]} rd={0.006} m="metalPintado" c={CINZA} o={FERRO} />)}
    <Copias geo={geo("tp15-rebite", () => { const g = new THREE.SphereGeometry(0.02, 10, 6, 0, PI * 2, 0, PI / 2); g.rotateX(PI / 2); return g; })} m="metalPintado" c={CINZA} ms={[-1, 1].flatMap((k) => Array.from({ length: 9 }, (_, i): [V3] => [[k * (w - 0.055), -h + 0.1 + i * (PH - 0.2) / 8, PE / 2]]))} />
    <Caixa s={[0.1, 0.3, 0.02]} p={[s * MACA[0], MACA[1] + 0.0, PE / 2 + 0.008]} rd={0.01} m="metalPintado" c={CINZA} o={FERRO} /><Torno pts={[[0, 0], [0.02, 0], [0.02, 0.05], [0.046, 0.062], [0.05, 0.085], [0.036, 0.105], [0, 0.11]]} rd={0.006} p={[s * MACA[0], MACA[1], PE / 2 + 0.01]} r={[PI / 2, 0, 0]} m="latao" c="#ffc845" traco={0.8} />
  </group>)}
  {batente ? <>{[-1, 1].map((k) => <Caixa key={k} s={[b, PH + 0.1, 0.13]} p={[k * (w + b / 2 + 0.012), 0.04, 0]} rd={0.012} m="metalPintado" c={CINZA} o={FERRO} traco={1} />)}<Caixa s={[PW + 2 * b + 0.03, b, 0.14]} p={[0, h + b / 2 + 0.012, 0]} rd={0.012} m="metalPintado" c={CINZA} o={FERRO} traco={1} />{[0.55, -0.55].map((y) => <Caixa key={y} s={[0.07, 0.2, 0.06]} p={[-w - 0.02, y, 0.05]} rd={0.012} m="latao" c="#d9a83c" />)}</> : null}
  {([[[w + 0.2, 0.34, 0], [0, 0, 0.12], 3], [[-w - 0.2, 0.72, 0.0], [0, 0.1, -0.16], 2], [[0.3, h + 0.17, 0], [0, 0, 0.07], 1]] as [V3, V3, number][]).map(([q, g, n], i) => tijolos >= n ? <group key={i} position={q} rotation={[g[0], g[1], g[2] + balanca * (i === 1 ? -1 : 1)]}><Tijolo p={[0, 0, 0]} i={i} />{i === 0 ? null : <Tijolo p={[i === 1 ? -0.05 : 0.27, i === 1 ? -0.13 : 0.01, 0]} i={i + 1} />}</group> : null)}
  {children}</group>; };

/** a dobradiça que estica feito chiclete, do muro até a folha. `k` 0..1: 1 = arrebentou e volta para o muro */
export const Dobradicas: React.FC<{ porta: Tr; k?: number }> = ({ porta, k = 0 }) => <>{[0.55, -0.55].map((y, i) => { const a: V3 = [-PW / 2 - 0.02, FECHADA.p[1] + y, 0.03], b0 = naPorta(porta, [-PW / 2 - 0.02, y, 0.04]), b: V3 = [mix(b0[0], a[0], k), mix(b0[1], a[1] - 0.1, k), mix(b0[2], a[2] + 0.06, k)], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = 7, sag = 0.16 * Math.min(1, L) * (i ? 1 : 0.7), pt = (u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u) - sag * 4 * u * (1 - u), mix(a[2], b[2], u)], r = (u: number) => 0.036 * (1 - 0.62 * Math.min(1, L * 0.9) * Math.sin(PI * u)); return L < 0.03 ? null : <React.Fragment key={y}>{Array.from({ length: n }, (_, j) => <Seg key={j} a={pt(j / n)} b={pt((j + 1) / n)} r={r(j / n)} r2={r((j + 1) / n)} c="#ffcf5a" ol={0.5} />)}</React.Fragment>; })}</>;

// ---------------- o vão ----------------
const corr = () => desenho("tp15-corredor4", 1.44, 2.24, 640, (g) => { const W = 0.72, H = 1.12, q = (c: string, p: [number, number][]) => { g.fillStyle = c; g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); }, fx = 0.2, ft = -0.36, fb = 0.3; // y para baixo
  q("#fff2cf", [[-W, -H], [W, -H], [fx, ft], [-fx, ft]]); q("#f2b45c", [[-W, H], [W, H], [fx, fb], [-fx, fb]]); q("#ffdf9f", [[-W, -H], [-fx, ft], [-fx, fb], [-W, H]]); q("#ffe7b3", [[W, -H], [fx, ft], [fx, fb], [W, H]]); q("#fff6dc", [[-fx, ft], [fx, ft], [fx, fb], [-fx, fb]]);
  for (let i = 1; i < 5; i++) { const u = 1 - 1 / (1 + i * 0.55), y = H + (fb - H) * u, x = W + (fx - W) * u; g.strokeStyle = "rgba(190,110,40,0.35)"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(-x, y); g.lineTo(x, y); g.stroke(); }
  const CO = ["#ff7fa3", "#4fc0ae", "#ffc42e", "#4fb4f5", "#a77bff", "#ff9a3c"]; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const f = (n: number) => 1 - 1 / (1 + n * 0.5), a = f(i + 0.25), b = f(i + 1.15), X = (u: number) => s * (W + (fx - W) * u), Yb = (u: number) => H + (fb - H) * u, Yt = (u: number) => -0.42 + (-0.12 + 0.42) * u; q(CO[(i + (s > 0 ? 3 : 0)) % 6], [[X(a), Yt(a)], [X(b), Yt(b)], [X(b), Yb(b) - 0.02], [X(a), Yb(a) - 0.04 * (1 - a)]]); }
  for (let i = 0; i < 3; i++) { const u = 1 - 1 / (1 + (i + 0.3) * 0.8), v = 1 - 1 / (1 + (i + 0.62) * 0.8), y = (k: number) => -H + (ft + H) * k, x = (k: number) => 0.36 * (1 - k) + 0.08 * k; q("#ffffff", [[-x(u), y(u)], [x(u), y(u)], [x(v), y(v)], [-x(v), y(v)]]); }
  q("#ff8a5c", [[-0.1, -0.12], [0.1, -0.12], [0.1, fb], [-0.1, fb]]); q("#bfe9ff", [[-0.07, -0.08], [0.07, -0.08], [0.07, 0.06], [-0.07, 0.06]]); const d = g.createRadialGradient(0, -0.1, 0.05, 0, -0.1, 1.1); d.addColorStop(0, "rgba(255,250,225,0.55)"); d.addColorStop(1, "rgba(255,236,180,0)"); g.fillStyle = d; g.fillRect(-W, -H, 2 * W, 2 * H); });
const facho = () => desenho("tp15-facho4", 1, 1, 256, (g) => { const d = g.createLinearGradient(0, -0.5, 0, 0.5); d.addColorStop(0, "rgba(255,226,150,0.95)"); d.addColorStop(1, "rgba(255,226,150,0)"); g.fillStyle = d; g.beginPath(); g.moveTo(-0.3, -0.5); g.lineTo(0.3, -0.5); g.lineTo(0.5, 0.5); g.lineTo(-0.5, 0.5); g.fill(); });
/** o buraco por onde a porta saiu: o corredor aceso, os dentes de tijolo em volta e a luz no chão molhado. Fica escondido atrás da porta fechada */
export const Vao: React.FC<{ luz?: number }> = ({ luz = 1 }) => { const w = PW / 2 + 0.09, h = PH + 0.16, L: [V3, V3?, (V3 | number)?, string?][] = []; for (const s of [-1, 1]) for (let i = 0; i < 18; i++) L.push([[s * (w + 0.05 + 0.1 * rnd(i * 3.7 + s)), 0.07 + i * 0.125, 0.0], [0, 0.1 * (rnd(i * 5) - 0.5), 0.1 * (rnd(i * 7) - 0.5)], 1, TIJ[(i * 3 + (s > 0 ? 1 : 0)) % 4]]); for (let i = 0; i < 7; i++) L.push([[-w + 0.02 + i * 0.255, h + 0.05 + 0.06 * rnd(i * 9.1), 0.0], [0, 0, 0.14 * (rnd(i * 3.3) - 0.5)], 1, TIJ[(i * 2) % 4]]);
  return <group><mesh position={[0, 1.12, 0.012]}><planeGeometry args={[1.44, 2.24]} /><meshBasicMaterial map={corr()} toneMapped={false} /></mesh><Copias geo={tijG()} ms={L} m="tijolo" o={{ gasto: 0.8, varia: 0.3 }} />{luz > 0.02 ? <mesh position={[0, 0.022, 1.0]} rotation={[-PI / 2, 0, 0]} renderOrder={3}><planeGeometry args={[2.3, 1.9]} /><meshBasicMaterial map={facho()} transparent opacity={0.6 * luz} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh> : null}</group>; };

// ---------------- a chuva ----------------
/** lugar seco: retângulo em planta (meio, meia largura, meia profundidade) e a altura do que cobre */
export type Seco = { x: number; z: number; w: number; d: number; y: number };
const V = 9.5, chM = new THREE.MeshBasicMaterial({ color: "#eaf4ff", transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), reM = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
const malha = (n: number) => { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < n; i++) ix.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 2, 4 * i + 1, 4 * i + 3); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setIndex(ix); return g; };
/** riscos finos caindo e a coroa de gotinhas onde cada um bate (no chão, ou em cima do que estiver em `seco`). Tudo função de `t` */
export const Chuva: React.FC<{ t: number; cam: Cam; n?: number; x?: [number, number]; z?: [number, number]; alto?: number; seco?: Seco[]; fina?: number }> = ({ t, cam, n = 520, x = [-4.6, 4.6], z = [0.12, 6], alto = 4.6, seco = [], fina = 1 }) => { const A = React.useMemo(() => malha(n), [n]), B = React.useMemo(() => malha(n * 3), [n]), a = A.attributes.position as THREE.BufferAttribute, b = B.attributes.position as THREE.BufferAttribute; const quad = (at: THREE.BufferAttribute, i: number, p: V3, q: V3, w: number, lx: number, lz: number) => { at.setXYZ(4 * i, p[0] - lx * w, p[1], p[2] - lz * w); at.setXYZ(4 * i + 1, p[0] + lx * w, p[1], p[2] + lz * w); at.setXYZ(4 * i + 2, q[0] - lx * w, q[1], q[2] - lz * w); at.setXYZ(4 * i + 3, q[0] + lx * w, q[1], q[2] + lz * w); };
  for (let i = 0; i < n; i++) { const T = alto / V, f = t / T + rnd(i * 7.31), c = Math.floor(f), u = f - c, onde = (k: number): V3 => { const X = mix(x[0], x[1], rnd(i * 1.7 + k * 13.13)), Z = mix(z[0], z[1], rnd(i * 3.3 + k * 5.77)); return [X, seco.reduce((y, s) => (Math.abs(X - s.x) < s.w && Math.abs(Z - s.z) < s.d ? s.y : y), 0.02), Z]; }, P1 = onde(c), y = alto * (1 - u), dx = cam.p[0] - P1[0], dz = cam.p[2] - P1[2], d = Math.hypot(dx, dz) || 1, D = Math.hypot(d, cam.p[1] - y), lx = -dz / d, lz = dx / d;
    if (D < 0.55 || y < P1[1]) quad(a, i, [0, -9, 0], [0, -9, 0], 0, 0, 0); else quad(a, i, [P1[0], Math.max(P1[1], y), P1[2]], [P1[0] + 0.03, y + 0.34, P1[2]], (0.0019 * D + 0.0012) * fina, lx, lz);
    const P2 = onde(c - 1), age = u * T + (P2[1] - 0.02) / V, k = age / 0.26; for (let j = 0; j < 3; j++) { if (k >= 1) { quad(b, 3 * i + j, [0, -9, 0], [0, -9, 0], 0, 0, 0); continue; } const g = 2 * PI * (j / 3 + rnd(i * 2.9)), r = 0.09 * k, h = P2[1] + 0.01 + 0.3 * k * (1 - k), s = 0.012 * (1 - k) * (1 + 0.1 * D); quad(b, 3 * i + j, [P2[0] + r * Math.cos(g), h, P2[2] + r * Math.sin(g)], [P2[0] + 1.2 * r * Math.cos(g), h + 2.4 * s, P2[2] + 1.2 * r * Math.sin(g)], s, lx, lz); } }
  a.needsUpdate = true; b.needsUpdate = true; return <><mesh geometry={A} material={chM} frustumCulled={false} renderOrder={20} /><mesh geometry={B} material={reM} frustumCulled={false} renderOrder={21} /></>; };
const anel = () => desenho("tp15-anel4", 1, 1, 256, (g) => { g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.45, 0, 2 * PI); g.stroke(); });
/** poça com anéis de chuva. `s` = raios em x e z */
export const Poca: React.FC<{ p: V3; s: [number, number]; t: number; seed?: number }> = ({ p, s, t, seed = 0 }) => <group position={p}><P geo={geo("tp15-poca" + seed, () => { const f = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * 2 * PI, r = 1 + 0.12 * Math.sin(a * 3 + seed) + 0.07 * Math.sin(a * 5 + seed * 2); (i ? f.lineTo : f.moveTo).call(f, r * Math.cos(a), r * Math.sin(a)); } const g = new THREE.ShapeGeometry(f, 1); g.rotateX(-PI / 2); return g; })} p={[0, 0.012, 0]} s={[s[0], 1, s[1]]} m="esmalte" c="#9db9d8" sh={false} />{Array.from({ length: 7 }, (_, i) => { const f = t * 1.5 + rnd(i * 3.1 + seed), c = Math.floor(f), u = f - c, a = 6.28 * rnd(i + c * 7.7 + seed), r = 0.75 * Math.sqrt(rnd(i * 5 + c * 3.1)); return <mesh key={i} position={[s[0] * r * Math.cos(a), 0.02, s[1] * r * Math.sin(a)]} rotation={[-PI / 2, 0, 0]} scale={0.05 + 0.3 * u} renderOrder={4}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={anel()} transparent opacity={0.8 * (1 - u)} depthWrite={false} /></mesh>; })}</group>;
const ceuT = () => desenho("tp15-ceu4", 1, 1, 256, (g) => { const d = g.createLinearGradient(0, -0.5, 0, 0.5); d.addColorStop(0, "#7f90b4"); d.addColorStop(0.42, "#a9b8d3"); d.addColorStop(0.5, "#ccd7e6"); d.addColorStop(1, "#ccd7e6"); g.fillStyle = d; g.fillRect(-0.5, -0.5, 1, 1); });
/** o céu fechado: uma cúpula de nuvem baixa em volta da escola */
export const Nublado: React.FC = () => <mesh position={[0, 0, 0]} renderOrder={-5}><sphereGeometry args={[46, 32, 20]} /><meshBasicMaterial map={ceuT()} side={THREE.BackSide} toneMapped={false} fog={false} /></mesh>;

// ---------------- o plano ----------------
const TOMBA = [{ p: [0.86, 1.62, 0.1] as V3, em: 0 }, { p: [-0.82, 2.0, 0.1] as V3, em: 0.35 }, { p: [0.12, 2.3, 0.1] as V3, em: 0.8 }];
/** tijolos que se soltam do muro e caem no chão; `u` = segundos desde o arranco, `n` quantos */
export const Caem: React.FC<{ u: number; n?: number; dx?: number }> = ({ u, n = 3, dx = 0 }) => <>{TOMBA.slice(0, n).map(({ p, em }, i) => { const q = u - em; if (q < 0) return null; const y = p[1] - 4.9 * q * q, T = Math.sqrt((p[1] - 0.08) / 4.9), pul = q > T ? 0.12 * Math.sin(PI * cl((q - T) / 0.22)) : 0, k = Math.min(q, T + 0.22); return <Tijolo key={i} i={i} p={[p[0] + dx + (i - 1) * 0.12 * k, Math.max(0.08, y) + pul, p[2] + 0.75 * k]} r={[2.2 * k * (q > T ? 1 : 1), 0.7 * k, q > T + 0.22 ? 0.0 : 1.6 * k]} />; })}</>;
type OM = Partial<SaidaC> & { /** a porta: onde está. `null` = fora de quadro */ porta?: (Tr & Partial<React.ComponentProps<typeof PortaFerro>>) | null; estica?: number | null; vao?: boolean; seco?: Seco[]; chuva?: number; zc?: [number, number]; xc?: [number, number]; pocas?: boolean; claro?: number };
/** um plano no muro da porta: chuva, céu fechado, poças, porta e vão prontos. Junte `MUR` às opções do plano */
export const noMuro = (c: Ctx, cam: Cam, nos: React.ReactNode, o: OM = {}): SaidaC => { const { porta = FECHADA, estica = null, vao, seco, chuva = 520, zc, xc, pocas = true, claro = 1, ...s } = o, aberto = vao ?? (porta === null || Math.hypot(porta.p[0], porta.p[1] - FECHADA.p[1], porta.p[2] - FECHADA.p[2]) > 0.02); return { arte: 2, molha: 0.9, cam, foco: [0, 1, 0.8], faixa: 4, boke: 0.6, exp: 1.12, sat: 0.95, sombra: { p: [0, 0.8, 1], r: 5 }, luz: aberto ? <><pointLight position={[0, 1.3, 0.75]} color="#ffcf80" intensity={5 * claro} distance={5} /></> : undefined, nos: <><Nublado />{aberto ? <Vao luz={claro} /> : null}{porta ? <PortaFerro {...porta} /> : null}{porta && estica !== null ? <Dobradicas porta={porta} k={estica} /> : null}{pocas ? <><Poca p={[-0.5, 0, 2.0]} s={[1.15, 0.5]} t={c.t} /><Poca p={[1.9, 0, 1.3]} s={[0.55, 0.3]} t={c.t} seed={2} /><Poca p={[-2.6, 0, 1.0]} s={[0.6, 0.28]} t={c.t} seed={5} /></> : null}{chuva ? <Chuva t={c.t} cam={cam} n={chuva} seco={seco} x={xc} z={zc} /> : null}{nos}</>, ...s }; };
void Cano; void ease; void sm;
