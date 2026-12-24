// TP5 · cenas 12 e 14: a fila (quem é quem, com chapéu, faixa e senha), a multidão de centenas em cartaz, a porta que arrebenta, e as coisas de mão.
import { Seg, TM, Cx } from "./prim5";
import React from "react";
import { Capa5, Coxinha5 } from "./miudo5";
import { arte2 } from "../pecas/arte"; import { vestePijama } from "../pecas/roupa/pijamas"; import { P, superficie } from "../pecas/formas";
import * as M5 from "../pecas/parque/multidao";
import { BASE_Y, Moldura as MolduraP } from "../pecas/parque/moldura";
import * as THREE from "three";
import { createPortal, useFrame } from "@react-three/fiber";
import { ell as ell0 } from "../paint";
import { Cam, Ctx } from "../v4/palco";
import { Vivo, NoraE } from "./vivo5";
import { Def, Pose, PoseP, W3, World, solve, viva } from "../v4/atuar";
import { F, anda } from "../v4/cena-util";
import { P0 } from "../v4/util-l2";
import { GEO, desenho, toonM } from "../v4/malha";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";

import { comum } from "../v4/gente-fila";

import { MAGICO, MOTORISTA, PADEIRO, PIPOQUEIRO, PREFEITO } from "../cidade/moradores";
import { BIGODE_A, BIGODE_B, GIL, MARIDO, MOCA, NORA, NaCabeca, SENHORA, mancha } from "./gente5";
import type { Painel } from "./lugar-espelhos";

export type AtU = (u: number) => { p: Pose; w: World };
const PA = (o: any = {}) => ({ side: THREE.DoubleSide, ...o });

// ---------- o que vai na cabeça (unidades da cabeça, raio 0,5) ----------
/** cartola do prefeito: fica até para dormir */
type CartolaPr = { p?: V3; r?: V3; s?: number };
export const Cartola: React.FC<CartolaPr> = (p) => (arte2() ? <M5.Cartola {...(p as any)} /> : <CartolaAntigo {...p} />);
const CartolaAntigo: React.FC<CartolaPr> = ({ p = [0.02, 0.44, -0.02], r = [-0.06, 0, -0.07], s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#2f2750" p={[0, 0.02, 0]} s={[1.02, 0.05, 1.02]} /><TM geo={GEO.cyl} c="#3b3264" p={[0, 0.3, 0]} s={[0.64, 0.56, 0.64]} /><TM geo={GEO.cyl} c="#ffd23f" p={[0, 0.1, 0]} s={[0.662, 0.11, 0.662]} noOl /><TM geo={GEO.cyl} c="#544a86" p={[0, 0.583, 0]} s={[0.56, 0.01, 0.56]} noOl /></group>);
/** a peruca dele: um topete de galã que assenta onde quer */
type PerucaPr = { p?: V3; r?: V3; s?: number };
export const Peruca: React.FC<PerucaPr> = (p) => (arte2() ? <M5.Peruca {...(p as any)} /> : <PerucaAntigo {...p} />);
const PerucaAntigo: React.FC<PerucaPr> = ({ p = [0, 0.3, -0.02], r = [0, 0, 0.05], s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.sph} c="#6a3f22" p={[0, 0, -0.06]} s={[0.98, 0.52, 0.94]} />{[[-0.28, 0.02, 0.34, 0.7], [-0.02, 0.08, 0.42, 0.95], [0.26, 0.04, 0.36, 0.75]].map(([x, y, z, k], i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#7d4c2a" : "#6a3f22"} p={[x, y, z]} r={[0.3, 0, -0.5]} s={[0.4 * k, 0.24 * k, 0.26]} />)}</group>);
const xadrezT = () => desenho("boina-xadrez", 1, 1, 300, (g) => { g.fillStyle = "#8a6a4a"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(250,226,180,0.5)"; for (let i = 0; i < 7; i++) { g.fillRect(-0.5 + i / 7, -0.5, 0.03, 1); g.fillRect(-0.5, -0.5 + i / 7, 1, 0.03); } g.fillStyle = "rgba(70,40,30,0.4)"; for (let i = 0; i < 7; i++) { g.fillRect(-0.44 + i / 7, -0.5, 0.05, 1); g.fillRect(-0.5, -0.44 + i / 7, 1, 0.05); } });
/** a boina do Osvaldo */
type BoinaPr = { p?: V3; r?: V3; s?: number };
export const Boina: React.FC<BoinaPr> = (p) => (arte2() ? <M5.Boina {...(p as any)} /> : <BoinaAntigo {...p} />);
const BoinaAntigo: React.FC<BoinaPr> = ({ p = [0.02, 0.4, 0.0], r = [0.14, 0, -0.08], s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.sph} c="#ffffff" map={xadrezT()} p={[0, 0.06, -0.04]} s={[1.08, 0.34, 1.06]} /><TM geo={GEO.sph} c="#6f5138" p={[0, -0.02, 0.44]} r={[0.25, 0, 0]} s={[0.66, 0.07, 0.42]} /><TM geo={GEO.sphL} c="#6f5138" p={[0, 0.24, -0.04]} s={0.09} ol={0.6} /></group>);
/** a senha mordida: pendura do canto da boca e balança com a corrida */
/** papel de senha sem letra nem número: borda vermelha e um desenho (o mesmo `n` dá sempre o mesmo desenho) */
const senha5T = (k: number) => desenho(`tp5-senha-${k}`, 0.7, 1, 160, (g: any) => { g.fillStyle = "#fff6dc"; g.fillRect(-0.35, -0.5, 0.7, 1); g.strokeStyle = "#e8453b"; g.lineWidth = 0.06; g.strokeRect(-0.29, -0.43, 0.58, 0.86); g.fillStyle = ["#e8453b", "#f0a21c", "#4f7df0", "#2fa04c", "#ff7fa6", "#f0a21c", "#1f9a8a"][k]; g.strokeStyle = g.fillStyle; g.lineWidth = 0.05; g.lineCap = "round"; g.beginPath();
  if (k === 0) { g.moveTo(0, 0.2); g.bezierCurveTo(-0.3, 0, -0.18, -0.24, 0, -0.08); g.bezierCurveTo(0.18, -0.24, 0.3, 0, 0, 0.2); }
  else if (k === 1) for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI - PI / 2, r = i % 2 ? 0.095 : 0.22; g[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); }
  else if (k === 2) { g.arc(0, 0, 0.2, 0.9, 5.4); g.quadraticCurveTo(-0.06, -0.02, 0.124, 0.157); }
  else if (k === 3) { for (const [x, y] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.07], [0.09, 0.07]]) { g.moveTo(x, y); g.arc(x, y, 0.1, 0, 7); } }
  else if (k === 4) for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI - PI / 2, x = 0.13 * Math.cos(a), y = 0.13 * Math.sin(a); g.moveTo(x, y); g.arc(x, y, 0.085, 0, 7); }
  else if (k === 5) { g.arc(0, 0, 0.12, 0, 7); for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI; g.moveTo(0.17 * Math.cos(a), 0.17 * Math.sin(a)); g.lineTo(0.22 * Math.cos(a), 0.22 * Math.sin(a)); } g.stroke(); }
  else { g.ellipse(-0.03, 0, 0.17, 0.1, 0, 0, 7); g.moveTo(0.1, 0); g.lineTo(0.24, -0.1); g.lineTo(0.24, 0.1); }
  g.closePath(); g.fill(); if (k === 4) { g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(0, 0, 0.07, 0, 7); g.fill(); } if (k === 6) { g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(-0.11, -0.02, 0.025, 0, 7); g.fill(); } });
export const Senha: React.FC<{ n: string; p?: V3; r?: V3; q?: THREE.Quaternion; s?: number }> = ({ n, p, r, q, s = 1 }) => (<group position={p} rotation={r} quaternion={q} scale={s}><mesh material={toonM("#ffffff", "skin", senha5T(Number(n) % 7), { side: THREE.DoubleSide })} castShadow><planeGeometry args={[0.112, 0.16]} /></mesh></group>);
export const SenhaBoca: React.FC<{ n: string; t: number; k?: number }> = ({ n, t, k = 1 }) => <Senha n={n} p={[0.13, -0.33, 0.47]} r={[-0.12 + 0.2 * k * Math.sin(t * 15), 0.25, -0.35 + 0.12 * k * Math.sin(t * 11)]} s={2.3} />;

// ---------- quem é quem ----------
/** o prefeito como saiu da cama: pijama listrado, careca embaixo da peruca */
/** saiu da cama com a cartola e a faixa: pijama listrado (o de costura, da arte 2) e a careca que a peruca tapa */
export const PREF: Def = { ...vestePijama(PREFEITO, "prefeito"), id: "prefeito5", hair: "nenhum" };
export const GUARDA: Def = { ...MOTORISTA, id: "guarda5", top: "#f2f4ff", topD: "#2f6fd6", legs: "#2f4a8f", capC: "#ffffff", capD: "#2f6fd6", girth: 0.96, face: { ...MOTORISTA.face, stache: undefined, blush: 0.4 } as any };
export type Quem = { d: Def; n: string; topo?: React.ReactNode; faixa?: boolean; capa?: boolean };
export const QUEM = {
  nora: { d: NORA, n: "1" }, ba: { d: BIGODE_A, n: "14" }, senhora: { d: SENHORA, n: "31" }, marido: { d: MARIDO, n: "32" }, moca: { d: MOCA, n: "26" }, pref: { d: PREF, n: "50", topo: <><Peruca /><Cartola /></>, faixa: true },
  gil: { d: GIL, n: "19" }, bb: { d: BIGODE_B, n: "15" }, padeiro: { d: PADEIRO, n: "37" }, pipoq: { d: PIPOQUEIRO, n: "41" }, guarda: { d: GUARDA, n: "44" }, motor: { d: MOTORISTA, n: "47" }, magico: { d: MAGICO, n: "99", capa: true },
} satisfies Record<string, Quem>;
export type Nome = keyof typeof QUEM;
export const quem = (w: Nome | number): Quem => (typeof w === "number" ? { d: comum(w), n: String(51 + ((w * 7) % 48)) } : QUEM[w]);
/** preso no peito: faixa de prefeito (atravessada) */
const NoPeito: React.FC<{ d: Def; at: (t: number) => { p: Pose; w: World }; t: number; seed: number; vida: number; children: React.ReactNode }> = ({ d, at, t, seed, vida, children }) => { const s = at(t), j = solve(d, viva(s.p, t, seed, vida), s.w), m = j.pel.clone().lerp(j.neck, 0.52); return <group matrixAutoUpdate={false} matrix={j.root.clone().multiply(new THREE.Matrix4().compose(m, j.qc, new THREE.Vector3(1, 1, 1)))}>{children}</group>; };
const faixaG = (d: Def) => { const R = d.girth * 0.459; return superficie(`tp5-faixa-pref|${R.toFixed(3)}|${d.depth}`, (u, v) => { const a = u * 2 * PI, k = v * 2 * PI, c = Math.cos(k), s = Math.sin(k), e = 0.009 * Math.sign(c) * Math.abs(c) ** 0.4, y = 0.068 * Math.sign(s) * Math.abs(s) ** 0.35, o = 0.005 * Math.sin(a * 9) + 0.004 * Math.sin(a * 5 + y * 30); return [(R + e + o) * Math.sin(a), y, (R * d.depth + e + o) * Math.cos(a)]; }, 96, 24); };
const faixaT = () => desenho("tp5-faixa-pref", 1, 1, 256, (g: any) => { g.fillStyle = "#ffcf33"; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "#2fa04c"; for (const y of [-0.5, -0.1, 0.38]) g.fillRect(-0.5, y, 1, y === -0.1 ? 0.2 : 0.12); }, 256);
const rosetaG = (k: number) => superficie(`tp5-roseta${k}`, (u, v) => { const a = u * 2 * PI, q = v * (0.1 - 0.028 * k) * (1 + 0.07 * v * Math.sin(a * 13)); return [q * Math.sin(a), q * Math.cos(a), 0.014 * v * Math.sin(a * 13 + 0.6) + 0.016 * (1 - v)]; }, 156, 6);
/** a faixa de prefeito, de pano, atravessada, com a roseta */
export const Faixa: React.FC<{ d: Def }> = ({ d }) => <group rotation={[0, 0, -0.72]}><P geo={faixaG(d)} m="algodao" o={{ map: faixaT(), lado: THREE.DoubleSide }} traco={0.7} /><group position={[0, 0, d.girth * 0.459 * d.depth + 0.018]}><P geo={rosetaG(0)} m="algodao" c="#e8453b" o={{ lado: THREE.DoubleSide }} traco={0.5} /><P geo={rosetaG(1)} p={[0, 0, 0.016]} m="algodao" c="#fff3dc" o={{ lado: THREE.DoubleSide }} /><P geo={GEO.sphM} p={[0, 0, 0.034]} s={[0.05, 0.05, 0.026]} m="latao" c="#f0b83a" /></group></group>;
type CapaPr = { t: number; v?: number };
const Capa: React.FC<CapaPr> = (p) => (arte2() ? <Capa5 {...(p as any)} /> : <CapaAntigo {...p} />);
const CapaAntigo: React.FC<CapaPr> = ({ t, v = 1 }) => (<group>{[0, 1, 2, 3, 4].map((i) => <TM key={i} geo={GEO.capo} c={i % 2 ? "#c22d45" : "#d93a52"} p={[(i - 2) * 0.15, -0.36, -0.07 - 0.03 * v * Math.sin(t * 5 + i) - 0.04 * (2 - Math.abs(i - 2))]} r={[0.13 + 0.05 * v * Math.sin(t * 5 + i), 0, (i - 2) * 0.05]} s={[0.2, 0.52, 0.08]} />)}<TM geo={GEO.torF} c="#ffd23f" p={[0, 0.16, 0.06]} r={[PI / 2, 0, 0]} s={[0.5, 0.42, 1]} /></group>);
/** uma pessoa da fila, com tudo o que é dela. `at` recebe os segundos do plano */
export const Cid: React.FC<{ w: Nome | number; at: AtU; c: Ctx; cam: Cam; q?: number; seed?: number; lod?: number; vida?: number; senha?: boolean | number; semTopo?: boolean; cabeca?: React.ReactNode; mao0?: React.ReactNode; mao1?: React.ReactNode; mola?: boolean }> = ({ w, at, c, cam, q = 700, seed = 1, lod = 0, vida = 1, senha, semTopo, cabeca, mao0, mao1, mola }) => {
  const Q = quem(w), T0 = c.t - c.tt, a = (T: number) => at(T - T0), num = typeof w === "number" ? w : Object.keys(QUEM).indexOf(w), cab = <>{mancha(Q.d.id, num)}{semTopo ? null : Q.topo}{senha ? <SenhaBoca n={Q.n} t={c.t + num} k={senha === true ? 1 : Number(senha)} /> : null}{cabeca}</>, base = { t: c.t, t0: T0 - 0.6, cam: cam.p, q, seed, vida };
  if (w === "nora") return <><NoraE {...base} at={a} a={() => ({ pano: "nada" })} /><NaCabeca d={NORA} at={a} t={c.t} seed={seed} vida={vida}>{cab}</NaCabeca></>;
  if (w === "gil") return <><Vivo {...base} d={GIL} at={a} lod={lod} semMola={!mola} mao0={mao0} mao1={mao1} /><NaCabeca d={GIL} at={a} t={c.t} seed={seed} vida={vida}>{cab}</NaCabeca></>;
  return <><Vivo {...base} d={Q.d} at={a} lod={lod} semMola={!mola} cabeca={cab} mao0={mao0} mao1={mao1} costas={Q.capa ? <Capa t={c.t} /> : undefined} />{Q.faixa ? <NoPeito d={Q.d} at={a} t={c.t} seed={seed} vida={vida}><Faixa d={Q.d} /></NoPeito> : null}</>; };

// ---------- movimentos que todo mundo divide ----------
export const FECHADO: PoseP = { o0: 0, o1: 0, fe: -1 };
/** passo de quem anda em fila: todos com a mesma passada em metros, seja qual for a perna. `s` = metros andados */
export const PASSO = 12.65;
export const marcha = (d: Def, s: number, k = 1): PoseP => anda(s * PASSO, (0.34 / (d.leg * d.k)) * k);
/** quem abraça o espelho do painel `p`, de braço aberto, com a bochecha no vidro (`lado` = para onde fica o rosto) */
export const noVidro = (p: Painel, d: Def, o: { lado?: 1 | -1; rol?: number; cara?: PoseP; longe?: number; y?: number } = {}): { p: Pose; w: World } => {
  const R = p.r - (o.longe ?? 0.36), f: V3 = [Math.sin(p.a) * R, 0, -Math.cos(p.a) * R], h = o.y ?? d.k * 1.42, B = (s: number): V3 => { const x = s * Math.min(p.W / 2 + 0.07, (d.sh + d.arm * 0.72) * d.k), q = p.r - 0.06; return [Math.sin(p.a) * q + x * Math.cos(p.a), h, -Math.cos(p.a) * q + x * Math.sin(p.a)]; }, l = o.lado ?? 1;
  return { p: P0(F.fofo, { o0: 0.3, o1: 0.3, tears: 0, mc: 0.8, mw: 0.5, blush: 0.8, ny: 0.95 * l, nr: 0.12 * l, sh: 0.3, cp: 0.04, h0: "aberta", h1: "aberta", rol: o.rol ?? 0 }, o.cara ?? {}), w: { pos: f, ry: PI - p.a, w0: [B(1), 1], w1: [B(-1), 1] } }; };
export const meio = (a: V3, b: V3, y: number): V3 => [(a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2];

// ---------- a multidão ----------
/** cada retrato é um boneco de verdade desenhado uma vez por quadro; os cartazes repetem, com a roupa em outra cor. `az` = de que lado ele é visto (0 de frente, PI de costas) */
const RW = 1.6, RH = 2.3, RB = 0.12, RC = RH / 2 - RB;
export type Ret = { k: string; no: React.ReactNode; az: number; el: number };
const Retrato: React.FC<{ r: Ret; rt: THREE.WebGLRenderTarget; quente: number }> = ({ r, rt, quente }) => {
  const cena = React.useMemo(() => new THREE.Scene(), []), cam = React.useMemo(() => new THREE.OrthographicCamera(-RW / 2, RW / 2, RH / 2, -RH / 2, 0.1, 20), []), ce = Math.cos(r.el) * 8;
  cam.position.set(Math.sin(r.az) * ce, RC + Math.sin(r.el) * 8, Math.cos(r.az) * ce); cam.lookAt(0, RC, 0); cam.updateMatrixWorld();
  useFrame(({ gl }) => { const c0 = new THREE.Color(), a0 = gl.getClearAlpha(), t0 = gl.getRenderTarget(); gl.getClearColor(c0); gl.setRenderTarget(rt); gl.setClearColor("#1a1530", 0); gl.clear(); gl.render(cena, cam); gl.setRenderTarget(t0); gl.setClearColor(c0, a0); }, -5);
  return createPortal(<><hemisphereLight args={["#cfd9ff", "#7a6ac0", 1.7]} /><directionalLight position={[Math.sin(r.az) * 5 - 2, 6, Math.cos(r.az) * 5]} intensity={1.35} /><directionalLight position={[4, 3, -2]} color="#ffb25a" intensity={1.5 * quente} />{r.no}</>, cena) as any; };
const MV = "attribute float aH; attribute float aL; varying vec2 vU; varying float vH; varying float vL; varying float vZ; void main() { vU = uv; vH = aH; vL = aL; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vZ = -m.z; gl_Position = projectionMatrix * m; }";
const MF = `uniform sampler2D A; uniform vec3 nev; uniform float n0, n1, pesc; varying vec2 vU; varying float vH; varying float vL; varying float vZ;
void main() { vec4 c = texture2D(A, vU); if (c.a < 0.5) discard; vec3 k = c.rgb; float hi = max(k.r, max(k.g, k.b)), lo = min(k.r, min(k.g, k.b)), s = (hi - lo) / max(hi, 0.02);
  // a pele branca, o traço e o cabelo ficam; só a roupa, do pescoço para baixo, gira de cor
  vec3 e = vec3(0.57735); float C = cos(vH), S = sin(vH); vec3 g = k * C + cross(e, k) * S + e * dot(e, k) * (1.0 - C); k = mix(k, max(g, vec3(0.0)), smoothstep(0.38, 0.6, s) * smoothstep(pesc + 0.012, pesc - 0.004, vU.y)); k *= vL;
  gl_FragColor = vec4(mix(k, nev, smoothstep(n0, n1, vZ) * 0.72), 1.0);
  #include <colorspace_fragment>
}`;
const MAX = 240;
type Inst = { m: THREE.Matrix4; h: number; l: number };
const Leva: React.FC<{ tex: THREE.Texture; l: Inst[]; nev: [string, number, number]; pesc: number }> = ({ tex, l, nev, pesc }) => {
  const im = React.useMemo(() => { const g = new THREE.PlaneGeometry(RW, RH), m = new THREE.ShaderMaterial({ vertexShader: MV, fragmentShader: MF, uniforms: { A: { value: null }, nev: { value: new THREE.Color() }, n0: { value: 8 }, n1: { value: 26 }, pesc: { value: 1 } }, side: THREE.DoubleSide }); g.setAttribute("aH", new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1)); g.setAttribute("aL", new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1)); const q = new THREE.InstancedMesh(g, m, MAX); q.frustumCulled = false; return q; }, []);
  React.useEffect(() => () => { im.geometry.dispose(); (im.material as THREE.Material).dispose(); im.dispose(); }, [im]);
  const u = (im.material as THREE.ShaderMaterial).uniforms, H = im.geometry.getAttribute("aH") as THREE.InstancedBufferAttribute, L = im.geometry.getAttribute("aL") as THREE.InstancedBufferAttribute; u.A.value = tex; u.nev.value.set(nev[0]); u.n0.value = nev[1]; u.n1.value = nev[2]; u.pesc.value = pesc;
  im.count = Math.min(MAX, l.length); for (let i = 0; i < im.count; i++) { im.setMatrixAt(i, l[i].m); H.setX(i, l[i].h); L.setX(i, l[i].l); } im.instanceMatrix.needsUpdate = true; H.needsUpdate = true; L.needsUpdate = true;
  return <primitive object={im} />; };
const sombraT = () => desenho("sombra-pe", 1, 1, 128, (g) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); r.addColorStop(0, "rgba(22,14,52,0.75)"); r.addColorStop(0.55, "rgba(22,14,52,0.4)"); r.addColorStop(1, "rgba(22,14,52,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); });
const Sombras: React.FC<{ l: V3[] }> = ({ l }) => { const im = React.useMemo(() => { const g = new THREE.PlaneGeometry(0.75, 0.55); g.rotateX(-PI / 2); const q = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: sombraT(), transparent: true, depthWrite: false }), 900); q.frustumCulled = false; q.renderOrder = 2; return q; }, []), m = new THREE.Matrix4(); im.count = Math.min(900, l.length); l.slice(0, 900).forEach((p, i) => im.setMatrixAt(i, m.makeTranslation(p[0], 0.016, p[2]))); im.instanceMatrix.needsUpdate = true; return <primitive object={im} />; };
/** um da multidão: onde, para onde olha; `q` = qual boneco; `s` = tamanho */
export type Um = { p: V3; ry: number; q?: number; s?: number; h?: number; l?: number };
const MODELOS: (Nome | number)[] = [3, "padeiro", 6, "motor", 10, "moca", 13, "guarda", 17, "marido", 20, "senhora"];
/** centenas de pessoas: `gente` diz onde cada uma está; `pose(i, t)` é o que o boneco i faz (todos os que repetem fazem junto). `azs` = lados desenhados (a imagem espelhada vale para o outro lado) */
export const Multidao: React.FC<{ t: number; cam: Cam; gente: Um[]; pose: (i: number, d: Def) => PoseP; n?: number; azs?: number[]; el?: number; quente?: number; senha?: boolean; nev?: [string, number, number]; res?: number; sombra?: boolean }> = ({ t, cam, gente, pose, n = 4, azs = [0], el = 0, quente = 0.4, senha, nev = ["#6a76c0", 9, 30], res = 440, sombra }) => {
  const l: Ret[] = [], pesc: number[] = []; for (let i = 0; i < n; i++) { const Q = quem(MODELOS[i % MODELOS.length]), p = P0(pose(i, Q.d)), j0 = solve(Q.d, p, { pos: [0, 0, 0] as V3, ry: 0 }), nk = 0.5 + (W3(j0, j0.neck)[1] - RC) / RH; azs.forEach(() => pesc.push(nk)); azs.forEach((az, k) => l.push({ k: `${i}-${k}`, az, el, no: <Vivo d={Q.d} at={() => ({ p, w: { pos: [0, 0, 0] as V3, ry: 0 } })} t={t} t0={t} cam={[Math.sin(az) * 8, RC + 8 * Math.sin(el), Math.cos(az) * 8]} q={260} lod={1} seed={i + 2} vida={0.5} semMola cabeca={<>{mancha(Q.d.id, i)}{Q.topo}{senha ? <SenhaBoca n={Q.n} t={t + i} /> : null}</>} /> })); }
  const ch = l.map((r) => r.k).join("|"), rts = React.useMemo(() => l.map(() => new THREE.WebGLRenderTarget(Math.round((res * RW) / RH) * 1, res, { samples: 4, type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), [ch, res]); React.useEffect(() => () => rts.forEach((r) => r.dispose()), [rts]);
  const por: Inst[][] = l.map(() => []), C = new THREE.Vector3(...cam.p), up = new THREE.Vector3(0, 1, 0);
  gente.forEach((g, i) => { const s = g.s ?? 0.9 + 0.2 * rnd(i * 3 + 1), P = new THREE.Vector3(g.p[0], g.p[1] + RC * s, g.p[2]), dx = C.x - P.x, dz = C.z - P.z, ca = Math.atan2(dx, dz); let rel = ca - g.ry; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); let bk = 0, bd = 9, bf = 1; azs.forEach((az, k) => { for (const f of [1, -1]) { const d = Math.abs(Math.atan2(Math.sin(rel - az * f), Math.cos(rel - az * f))); if (d < bd - 1e-4) { bd = d; bk = k; bf = f; } } });
    const q = new THREE.Quaternion().setFromAxisAngle(up, ca); if (el > 0.02) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.atan2(C.y - P.y, Math.hypot(dx, dz)))); const w = g.q ?? Math.floor(rnd(i * 7 + 3) * n); por[(w % n) * azs.length + bk].push({ m: new THREE.Matrix4().compose(P, q, new THREE.Vector3(s * bf * (azs.length === 1 && rnd(i * 11) > 0.5 ? -1 : 1), s, s)), h: g.h ?? rnd(i * 13 + 2) * 6.283, l: g.l ?? 0.86 + 0.2 * rnd(i * 17) }); });
  return <>{l.map((r, i) => <Retrato key={r.k} r={r} rt={rts[i]} quente={quente} />)}{l.map((r, i) => <Leva key={r.k} tex={rts[i].texture} l={por[i]} nev={nev} pesc={pesc[i]} />)}{sombra ? <Sombras l={gente.map((g) => g.p)} /> : null}</>; };

// ---------- a porta ----------
export const PZ = 7.4, VAO = 1.4, ALT = 2.95;
const tabuaT = (k: string, a: string[], w: number, h: number, n: number) => desenho(`tabua-${k}`, w, h, 90, (g) => { for (let i = 0; i < n; i++) { const x = -w / 2 + (i * w) / n; g.fillStyle = a[Math.floor(rnd(i * 7 + n) * a.length)]; g.fillRect(x, -h / 2, w / n + 0.01, h); g.fillStyle = "rgba(20,12,44,0.75)"; g.fillRect(x, -h / 2, 0.02, h); g.strokeStyle = "rgba(255,230,210,0.13)"; g.lineWidth = 0.014; for (let j = 0; j < 5; j++) { const X = x + 0.05 + (rnd(i * 5 + j) * w) / n * 0.8, Y = (rnd(i * 3 + j) - 0.5) * h; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 0.03, Y + 0.25, X, Y + 0.6); g.stroke(); } g.fillStyle = "rgba(20,12,44,0.8)"; for (const y of [-h / 2 + 0.25, 0, h / 2 - 0.25]) { g.beginPath(); g.arc(x + w / n / 2, y, 0.018, 0, 7); g.fill(); } } }, 2048);
const noiteT = () => desenho("noite-laranja", 6, 5, 170, (g) => { const r = g.createLinearGradient(0, -2.5, 0, 2.5); r.addColorStop(0, "#3a2a86"); r.addColorStop(0.42, "#a8478f"); r.addColorStop(0.68, "#ff8a3c"); r.addColorStop(1, "#ffd27a"); g.fillStyle = r; g.fillRect(-3, -2.5, 6, 5); g.strokeStyle = "#4a2a78"; g.lineWidth = 0.05; g.beginPath(); g.arc(0.7, -0.4, 1.35, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; g.beginPath(); g.moveTo(0.7, -0.4); g.lineTo(0.7 + 1.35 * Math.cos(a), -0.4 + 1.35 * Math.sin(a)); g.stroke(); } for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2; g.fillStyle = i % 2 ? "#fff0b0" : "#ff7f9f"; g.beginPath(); ell0(g, 0.7 + 1.35 * Math.cos(a), -0.4 + 1.35 * Math.sin(a), 0.07, 0.07); g.fill(); } g.fillStyle = "#5a2f78"; for (let i = 0; i < 7; i++) g.fillRect(-3 + i * 0.9, 0.7 - 0.5 * rnd(i * 3), 0.75, 2); g.fillStyle = "#ffe08a"; for (let i = 0; i < 26; i++) g.fillRect(-2.9 + 5.6 * rnd(i * 3), 0.95 + 0.9 * rnd(i * 5), 0.09, 0.13); });
const luzPortaT = () => desenho("luz-porta", 4, 8, 90, (g) => { const r = g.createLinearGradient(0, 4, 0, -4); r.addColorStop(0, "rgba(255,170,80,0.95)"); r.addColorStop(0.7, "rgba(255,150,70,0.5)"); r.addColorStop(1, "rgba(255,140,70,0)"); g.fillStyle = r; g.beginPath(); g.moveTo(-0.95, 4); g.lineTo(0.95, 4); g.lineTo(1.9, -4); g.lineTo(-1.9, -4); g.closePath(); g.fill(); });
const adM = (k: string, f: () => THREE.Texture) => { const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); return (op: number) => { m.map ??= f(); m.opacity = op; m.name = k; return m; }; };
const tapeteM = adM("tapete", luzPortaT);
/** a porta de duas folhas no fim do corredor (+z). `abre` 0..1; `incha` 0..1 empurra as folhas para dentro sem soltar; `fora` = visto da praça */
export const Porta: React.FC<{ t: number; abre: number; treme?: number; incha?: number; fora?: boolean; luz?: number }> = ({ t, abre, treme = 0, incha = 0, fora, luz = 1 }) => { const a = 1.85 * abre, sx = treme * 0.02 * Math.sin(t * 61), folha = (s: 1 | -1) => (<group position={[s * VAO, 0, 0]} rotation={[0, -s * (a * (s > 0 ? 1 : 1.12) + 0.2 * incha + 0.02 * treme * Math.sin(t * 53 + s)), s * 0.05 * abre]}><Cx s={[VAO - 0.02, ALT - 0.06, 0.09]} p={[-s * VAO * 0.5, ALT / 2, 0]} c="#ffffff" map={tabuaT("folha", ["#a85f4a", "#b56b50", "#9a5444"], 1.4, 2.9, 5)} rd={0.02} />{[0.55, 2.3].map((y) => <Cx key={y} s={[VAO - 0.16, 0.2, 0.05]} p={[-s * VAO * 0.5, y, -0.06]} c="#7a3f3a" rd={0.02} />)}<TM geo={GEO.sph} c="#ffd23f" p={[-s * (VAO - 0.14), 1.35, -0.1]} s={0.13} /></group>);
  const casa = tabuaT("parede", fora ? ["#c8506a", "#f3dcae"] : ["#4a3b80", "#54448c", "#433574"], 6.4, 7, fora ? 16 : 22);
  return (<group position={[sx, 0, PZ]}>{[-1, 1].map((s) => <Cx key={s} s={[6.3, 7, 0.16]} p={[s * (VAO + 3.15), 3.5, 0]} c="#ffffff" map={casa} rd={0.01} noOl />)}<Cx s={[2 * VAO, 7 - ALT, 0.16]} p={[0, ALT + (7 - ALT) / 2, 0]} c={fora ? "#c8506a" : "#4a3b80"} rd={0.01} noOl />
    {[-1, 1].map((s) => <Cx key={`b${s}`} s={[0.24, ALT + 0.2, 0.34]} p={[s * (VAO + 0.1), ALT / 2, 0]} c="#e8c987" rd={0.04} />)}<Cx s={[2 * VAO + 0.7, 0.3, 0.4]} p={[0, ALT + 0.12, 0]} r={[0, 0, 0.012 * treme * Math.sin(t * 47)]} c="#e8c987" rd={0.05} />
    {Array.from({ length: 9 }, (_, i) => <TM key={i} geo={GEO.sphL} c="#fff3c4" mat={toonM("#fff6d2", "skin", undefined, { em: "#ffb84a", ei: 0.7 })} p={[-1.5 + i * 0.375, ALT + 0.12, fora ? 0.23 : -0.23]} s={0.1} ol={0.5} />)}
    {fora ? null : <mesh position={[0, 2.1, 2.75]} rotation={[0, PI, 0]}><planeGeometry args={[5.6, 4.7]} /><meshBasicMaterial map={noiteT()} fog={false} /></mesh>}{fora ? null : <mesh position={[0, -0.01, 1.4]} rotation={[-PI / 2, 0, 0]} material={toonM("#e8894a", "soft")}><planeGeometry args={[6, 2.8]} /></mesh>}
    {folha(-1)}{folha(1)}
    {!fora && abre + incha * 0.12 > 0.01 ? <mesh position={[0, 0.02, -4]} rotation={[-PI / 2, 0, 0]} material={tapeteM(0.85 * luz * cl(abre + 0.12 * incha))} renderOrder={3}><planeGeometry args={[4, 8]} /></mesh> : null}</group>); };
/** as tábuas que voam para a lente. `u` = segundos desde a pancada */
export const Tabuas: React.FC<{ u: number; n?: number; alvo?: V3 }> = ({ u, n = 18, alvo = [0, 1.0, -1.6] }) => (u < 0 || u > 1.6 ? null : <>{Array.from({ length: n }, (_, i) => { const v = 6 + 7 * rnd(i * 3 + 1), x0 = 2.4 * (rnd(i * 5) - 0.5), y0 = 0.5 + 2.2 * rnd(i * 7), k = (v * u) / PZ, x = mix(x0, alvo[0] + 3.4 * (rnd(i * 11) - 0.5), k), y = Math.max(0.05, y0 + (alvo[1] + 1.1 * (rnd(i * 13) - 0.4) - y0) * k + 2.2 * u - 4.4 * u * u), z = PZ - 0.2 - v * u, chao = y <= 0.051; if (Math.hypot(x - alvo[0], z - alvo[2]) < 0.45) return null; return <Cx key={i} s={[0.5 + 0.8 * rnd(i * 17), 0.15, 0.05]} p={[x, y, z]} r={chao ? [0, i, 0] : [i + u * 11 * (rnd(i) - 0.3), u * 9 * (rnd(i * 2) - 0.5), i * 2 + u * 13 * (rnd(i * 9) - 0.5)]} c={["#a85f4a", "#b56b50", "#c98a64"][i % 3]} rd={0.02} mk="body" />; })}</>);

// ---------- coisas de mão e de chão ----------
type CoxinhaPr = { p: V3; r?: V3; s?: number };
export const Coxinha: React.FC<CoxinhaPr> = (p) => (arte2() ? <Coxinha5 {...(p as any)} /> : <CoxinhaAntigo {...p} />);
const CoxinhaAntigo: React.FC<CoxinhaPr> = ({ p, r, s = 1 }) => <group position={p} rotation={r ?? [0, 0, 0]} scale={s}><TM geo={GEO.mecha} c="#e09a3e" p={[0, 0.045, 0]} s={[0.085, 0.13, 0.085]} /></group>;
/** a bandeja escorrega e cai: `u` = segundos desde que a mão abriu */
export const BandejaCai: React.FC<{ u: number; de: V3; vx?: number }> = ({ u, de, vx = 0.4 }) => { const q = Math.max(0, u), T = Math.sqrt((2 * (de[1] - 0.03)) / 9.8), y = q < T ? de[1] - 4.9 * q * q : 0.03 + 0.1 * Math.abs(Math.sin((q - T) * 14)) * Math.exp(-(q - T) * 5), g = q < T ? q * 3.2 : 0.25 * Math.exp(-(q - T) * 5) * Math.sin((q - T) * 30); return (<><group position={[de[0] + vx * Math.min(q, T), y, de[2]]} rotation={[g, 0, 0.3 * g]}><TM geo={GEO.cyl} c="#c9d2ea" s={[0.46, 0.025, 0.34]} /><TM geo={GEO.torF} c="#8f9cc4" r={[PI / 2, 0, 0]} s={[0.46, 0.34, 0.5]} /></group>
  {Array.from({ length: 7 }, (_, i) => { const a = i * 0.9, vy = 0.6 + 1.4 * rnd(i * 3), v = 0.4 + 0.9 * rnd(i * 5), H = de[1] + 0.03, tc = (vy + Math.sqrt(vy * vy + 19.6 * H)) / 9.8, w = Math.min(q, tc), rola = Math.max(0, q - tc); return <Coxinha key={i} p={[de[0] + 0.13 * Math.cos(a) + (v * w + 0.5 * v * (1 - Math.exp(-rola * 3))) * Math.cos(a) + vx * w, u <= 0 ? H : Math.max(0.04, H + vy * w - 4.9 * w * w), de[2] + 0.09 * Math.sin(a) + v * 0.7 * w * Math.sin(a)]} r={u <= 0 ? [0, 0, 0] : [q * 9 * (rnd(i) - 0.5), 0, Math.min(1.4, q * 6)]} />; })}</>); };
type CarteiraPr = { p?: V3; r?: V3; s?: number };
export const Carteira: React.FC<CarteiraPr> = (p) => (arte2() ? <M5.Carteira {...(p as any)} /> : <CarteiraAntigo {...p} />);
const CarteiraAntigo: React.FC<CarteiraPr> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><Cx s={[0.24, 0.16, 0.012]} c="#bfe8c8" rd={0.01} mk="body" /><Cx s={[0.07, 0.09, 0.006]} p={[-0.065, -0.005, 0.008]} c="#ffffff" rd={0.004} noOl /><TM geo={GEO.sphL} c="#3a2a5a" p={[-0.065, 0.005, 0.012]} s={[0.05, 0.055, 0.012]} noOl />{[0.035, 0.005, -0.025].map((y, i) => <Cx key={i} s={[[0.09, 0.07, 0.1][i], 0.012, 0.004]} p={[0.05, y, 0.008]} c="#5f9f78" rd={0.002} noOl />)}</group>);
type BolinhaPr = { p?: V3; s?: number };
export const Bolinha: React.FC<BolinhaPr> = (p) => (arte2() ? <M5.Bolinha {...(p as any)} /> : <BolinhaAntigo {...p} />);
const BolinhaAntigo: React.FC<BolinhaPr> = ({ p, s = 1 }) => (<group position={p} scale={s}><TM geo={GEO.sph} c="#cdf04a" s={0.15} /><TM geo={GEO.torF} c="#ffffff" r={[0.6, 0.5, 0]} s={[0.146, 0.146, 0.2]} noOl /></group>);
/** a bolsa vermelha da senhora, com o fecho dourado; origem na alça */
export const Bolsa: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.torF} c="#a8232f" p={[0, -0.08, 0]} s={[0.2, 0.24, 0.6]} /><Cx s={[0.36, 0.25, 0.13]} p={[0, -0.29, 0]} c="#e23b4a" rd={0.05} mk="body" /><Cx s={[0.37, 0.1, 0.14]} p={[0, -0.21, 0]} c="#c22d3b" rd={0.04} mk="body" /><TM geo={GEO.sph} c="#ffd23f" p={[0, -0.26, 0.075]} s={0.055} /></group>);
export const Caixote: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}>{[0.07, 0.21, 0.35].map((y, i) => <Cx key={i} s={[0.78 - 0.01 * i, 0.12, 0.62]} p={[0.01 * (i % 2), y, 0]} c={["#c98a4e", "#b97a42", "#d29a5e"][i]} rd={0.02} mk="body" />)}{[-1, 1].map((s) => <Cx key={s} s={[0.08, 0.42, 0.66]} p={[s * 0.33, 0.21, 0]} c="#8f5a30" rd={0.02} mk="body" />)}</group>);
/** mesa com toalha curta: dá para ver quem está embaixo */
export const Mesa: React.FC<{ p: V3; ry?: number; treme?: number }> = ({ p, ry = 0, treme = 0 }) => (<group position={[p[0], p[1] + 0.01 * Math.abs(treme), p[2]]} rotation={[0, ry, 0.012 * treme]}><Cx s={[1.7, 0.07, 1.0]} p={[0, 1.0, 0]} c="#c98a4e" rd={0.02} mk="body" />{[[-0.75, -0.4], [0.75, -0.4], [-0.75, 0.4], [0.75, 0.4]].map(([x, z], i) => <Seg key={i} a={[x, 0, z]} b={[x, 0.98, z]} r={0.045} c="#a06a38" />)}<Cx s={[1.76, 0.04, 1.06]} p={[0, 1.045, 0]} c="#fff1d6" rd={0.02} m="algodao" />{Array.from({ length: 12 }, (_, i) => <TM key={i} geo={GEO.sph} c={i % 2 ? "#ff7f8f" : "#fff1d6"} p={[-0.8 + i * 0.146, 0.98, 0.53]} s={[0.15, 0.16, 0.03]} ol={0.6} />)}<TM geo={GEO.cyl} c="#7fd0f0" p={[0.5, 1.15, 0.1]} s={[0.12, 0.18, 0.12]} /></group>);
/** moldura vazia: a gente está do lado de dentro do vidro */
type MolP = { p: V3; W?: number; H?: number; c?: string; t: number; seed?: number };
export const Moldura: React.FC<MolP> = (o) => (arte2() ? <group position={[o.p[0], o.p[1] - (o.H ?? 1.5) / 2 - BASE_Y, o.p[2]]} rotation={[0, PI, 0]}><MolduraP W={o.W ?? 1} H={o.H ?? 1.5} forma={((o.seed ?? 1) % 3) as 0 | 1 | 2} seed={(o.seed ?? 1) + 1} t={o.t} pendurado semCostas /></group> : <MolduraV {...o} />);
const MolduraV: React.FC<MolP> = ({ p, W = 1.0, H = 1.5, c = "#6f5fae", t, seed = 1 }) => (<group position={p}><TM geo={GEO.tor} c={c} s={[W + 0.12, H + 0.12, 1.1]} /><TM geo={GEO.torF} c="#f0dcae" p={[0, 0, -0.05]} s={[W - 0.02, H - 0.02, 1]} noOl />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * PI * 2, k = Math.sin(t * 5 + i * 1.7 + seed) > -0.4; return <TM key={i} geo={GEO.sphL} c="#fff3c4" mat={toonM(k ? "#fff6d2" : "#e8cf96", "skin", undefined, { em: "#ffcf6a", ei: k ? 0.5 : 0.1 })} p={[Math.sin(a) * (W + 0.12) * 0.5, Math.cos(a) * (H + 0.12) * 0.5, -0.08]} s={0.06} ol={0.45} />; })}</group>);
/** clarão macio (hálito no vidro, luz que passa): textura redonda, virada para +z */
const fofoT = () => desenho("fofo-branco", 1, 1, 256, (g) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 0.5); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,255,255,0.55)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); });
export const Bafo: React.FC<{ p: V3; s: [number, number]; op: number; ry?: number; soma?: boolean; c?: string }> = ({ p, s, op, ry = 0, soma, c = "#eef2ff" }) => (op < 0.01 ? null : <mesh position={p} rotation={[0, ry, 0]} scale={[s[0], s[1], 1]} renderOrder={12}><planeGeometry /><meshBasicMaterial map={fofoT()} color={c} transparent opacity={op} depthWrite={false} blending={soma ? THREE.AdditiveBlending : THREE.NormalBlending} side={THREE.DoubleSide} /></mesh>);
const beijoT = () => desenho("beijo", 1, 0.7, 500, (g) => { g.fillStyle = "#ff3f6f"; const L = (y: number, k: number) => { g.beginPath(); g.moveTo(-0.42, 0); g.bezierCurveTo(-0.26, y * 0.7, -0.12, y * 1.15, 0, y * k); g.bezierCurveTo(0.12, y * 1.15, 0.26, y * 0.7, 0.42, 0); g.bezierCurveTo(0.2, y * 0.18, -0.2, y * 0.18, -0.42, 0); g.fill(); }; L(-0.25, 0.8); L(0.27, 1.1); g.strokeStyle = "rgba(255,220,232,0.85)"; g.lineWidth = 0.012; for (let i = 0; i < 9; i++) { const x = -0.3 + i * 0.075; g.beginPath(); g.moveTo(x, -0.17); g.lineTo(x * 0.9, -0.05); g.moveTo(x, 0.19); g.lineTo(x * 0.9, 0.06); g.stroke(); } });
/** o beijo de batom que fica no vidro */
export const Beijo: React.FC<{ p: V3; s?: number; ry?: number }> = ({ p, s = 0.2, ry = 0 }) => <mesh position={p} rotation={[0, ry, 0.12]} scale={s} renderOrder={13}><planeGeometry args={[1, 0.7]} /><meshBasicMaterial map={beijoT()} transparent opacity={0.92} depthWrite={false} side={THREE.DoubleSide} /></mesh>;
/** lenços amarrados que não acabam: do punho `a` até o punho `b`, com barriga */
export const Lencos: React.FC<{ a: V3; b: V3; u: number; t: number }> = ({ a, b, u, t }) => (<>{Array.from({ length: 7 }, (_, i) => { const k = ((i + 0.5) / 7) * cl(u), y = -0.16 * Math.sin(k * PI); return <TM key={i} geo={GEO.sph} c={["#ff5f6d", "#ffd23f", "#4fc27a", "#4f8df0", "#b06fe0"][i % 5]} p={[mix(a[0], b[0], k), mix(a[1], b[1], k) + y, mix(a[2], b[2], k) + 0.03]} r={[0, 0, 0.6 * Math.sin(i * 2 + t * 5)]} s={[0.12, 0.075, 0.05]} />; })}</>);
void sm; void ease; void PA; void anda;
