// Mundo do E31: a Basílica de Guadalupe de brinquedo. Cenários (só o do plano atual é desenhado):
// I = dentro da igreja nova redonda (quadro zero e último plano: a mulher na ponta dos pés no fundo da nave lotada; a moldura
//     dourada VAZIA atrás do altar — só luz, nenhuma figura; as linhas de visão), P = a praça com as duas igrejas lado a lado
//     (a de al lado barroca; o terreno que vira a redonda: anel, carpa, torre) e as ruas dos peregrinos, O = a igreja de al lado
//     aberta como casa de bonecas, lotada até a porta, X = o corte do chão (lodo que balança, a velha que afunda chueca, os pilotes).
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf). O gesto do quadro zero usa `tl = last ? t - LAST_T - DT : t`.
// ⚠ A imagem da Virgem NUNCA aparece no motor: a moldura é um retângulo dourado com luz por dentro, sem figura nem silhueta.
import React, { useMemo } from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Sph, V3, clamp, ease, fract, lerp, outBack, prog, rnd } from "../../toy/kit";
import { COSTUMES, Worker } from "../../toy/worker";
import type { Costume, Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, NPIL, T, TPIL, T_RING } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
export const ISL: Record<string, V3> = { I: [0, 0, 300], P: [0, 0, 0], O: [300, 0, 0], X: [-300, 0, 0] };
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.28) => (t < a ? 0 : Math.min(1.12, outBack(prog(t, a, a + d))));

// ---------------------------------------------------------------- qual cenário está no ar
export const lastOf = (t: number) => t >= T.yHasta;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export type Isl = "I" | "P" | "O" | "X";
export const sceneAt = (t: number): Isl => {
  if (t < T.porQue || t >= T.trece2) return "I";
  if (t < C1) return "P";
  if (t < T.yLo) return "O";
  if (t < T.iglesia2) return "X";
  if (t < C2) return "P";
  if (t < T.como) return "X";
  if (t < T.yEn) return "P";
  if (t < T.tercero) return "I";
  if (t < T.es) return "X";
  if (t < T.yLoQue) return "P";
  if (t < T.enDic) return "I";
  return "P";
};

// ---------------------------------------------------------------- roupas (o lenço vermelho só no obreiro do canal)
export const GUIDE: Costume = { ...COSTUMES.worker, hat: "none", hair: "#22160e" };
export const BUILDER: Costume = COSTUMES.worker;
/** a mulher do plano realista 1: uns cinquenta anos, cabelo escuro preso, casaco de lã cinza aberto, blusa clara simples */
export const WOMAN: Costume = { skin: "#b47b55", top: "#7b7d82", bottom: "#3a3e52", kilt: "#3a3e52", kiltLen: 0.78, flare: 0.42, hat: "none", hatC: "#000", hair: "#1a120e", bun: true, female: true, boot: "#2a2420", sleeves: true, scarf: "#ece6d8", tie: "#ece6d8" };
const TOPS = ["#2f4a7a", "#efeae0", "#d8c7a4", "#8a3a3a", "#2f7f7a", "#d9a640", "#8fb8e0", "#6f7378", "#d98aa0", "#5a8a4a", "#b85a3a", "#ffffff"];
const BOTS = ["#3b4f78", "#2c2c34", "#9a8a6a", "#4a3e36", "#3b4f78", "#5a5f6a"];
const SKINS = ["#c48a60", "#a8714a", "#d9a27a", "#8a5a3a", "#e0b48c", "#b9784b"];
const HAIRS = ["#14100c", "#2a1a12", "#3a2a1e", "#8d8d8d", "#5a3a22", "#14100c"];
/** gente comum de todas as idades (sem chapéu, sem traje típico) */
export const folk = (i: number): Costume => {
  const fem = i % 2 === 1, k = Math.floor(rnd(i * 3.7 + 1) * 97);
  const top = TOPS[k % TOPS.length], bot = BOTS[(k >> 2) % BOTS.length];
  return fem
    ? { skin: SKINS[(k >> 1) % SKINS.length], top, bottom: bot, kilt: k % 3 ? bot : top, kiltLen: 0.72, flare: 0.44, hat: "none", hatC: "#000", hair: HAIRS[(k >> 3) % HAIRS.length], bun: k % 2 === 0, braid: k % 5 === 1, female: true, boot: "#3a2b24", sleeves: true, scarf: top }
    : { skin: SKINS[(k >> 1) % SKINS.length], top, bottom: bot, hat: "none", hatC: "#000", hair: HAIRS[(k >> 3) % HAIRS.length], boot: "#2a2420", sleeves: true, scarf: top };
};

// ---------------------------------------------------------------- poses e mãos
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
export const idle = (tl: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(tl * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(tl * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(tl * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(tl * 5.2)) });
const walk = (t: number): Pose => ({ l: A_(0.5 * Math.sin(t * 8), -0.1), r: A_(-0.5 * Math.sin(t * 8), 0.1), hx: 0, hy: 0, hz: 0, lean: 0.05, hop: 0.08 * Math.abs(Math.sin(t * 8)) });
const point = (t: number): Pose => ({ l: A_(0.05, -0.12), r: A_(-2.3 + Math.sin(t * 5) * 0.05, 0.25, -0.1), hx: -0.2, hy: 0, hz: 0, lean: 0.0, hop: 0 });
const alarm = (t: number): Pose => ({ l: A_(0, -2.4 + Math.sin(t * 9.5) * 0.08, -0.2), r: A_(0, 2.4 - Math.sin(t * 9.5) * 0.08, -0.2), hx: -0.15, hy: 0, hz: Math.sin(t * 9.5) * 0.05, lean: -0.12, hop: 0.05 * Math.abs(Math.sin(t * 9.5)) });
const holdPlan = (t: number): Pose => ({ l: A_(-1.05, -0.32, -0.75), r: A_(-1.05, 0.32, -0.75), hx: 0.22, hy: 0.04 * Math.sin(t * 2), hz: 0, lean: 0.02, hop: 0 });
const lookUp = (t: number, ph = 0): Pose => ({ ...idle(t + ph), hx: -0.42, l: A_(-0.55, -0.12, -1.5), r: A_(-0.55, 0.12, -1.5) });
const TIP = 2.4; // período da ponta dos pés (s): atravessa a emenda do loop
/** a mulher: mãos juntas no peito, queixo erguido, sobe na ponta dos pés (gesto periódico em tl) */
export const tipPose = (tl: number): Pose => {
  const u = 0.5 - 0.5 * Math.cos((tl * 2 * PI) / TIP);
  return { l: A_(-0.78, -0.3, -1.55), r: A_(-0.78, 0.3, -1.55), hx: -0.12 - 0.12 * u, hy: 0, hz: 0, lean: -0.03 * u, hop: 0.075 * u };
};
const rot2 = (rx: number, rz: number, v: V3): V3 => {
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  return [x, y, z];
};
export const handOf = (p: V3, yaw: number, scale: number, ps: Pose, side: 1 | -1 = 1): V3 => {
  const a = side === 1 ? ps.r : ps.l;
  const up = rot2(a.rx, a.rz, [0, -0.34, 0]), fx = rot2(a.rx, a.rz, [0, -0.32 * Math.cos(a.el), 0.32 * Math.sin(a.el)]);
  let x = side * 0.37 + up[0] + fx[0], y = 1.32 + up[1] + fx[1], z = up[2] + fx[2];
  const l = ps.lean; [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= scale; y = y * scale + ps.hop * scale; z *= scale;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};
const mid = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const Person: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; c: Costume; sc?: number; must?: boolean; dizzy?: number }> = ({ p, yaw, pose, t, c, sc = 1.25, must = false, dizzy = 0 }) => <Worker p={p} yaw={yaw} pose={pose} t={t} scale={sc} c={c} mustache={must} dizzy={dizzy} />;
const yawTo = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);

// ---------------------------------------------------------------- texturas e materiais próprios (cache por nome)
const TEX = new Map<string, THREE.CanvasTexture>();
const ctex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  let tx = TEX.get(key); if (tx) return tx;
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!);
  tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; TEX.set(key, tx); return tx;
};
const MATS = new Map<string, THREE.MeshStandardMaterial>();
const tmat = (key: string, make: () => THREE.MeshStandardMaterial) => { let m = MATS.get(key); if (!m) { m = make(); MATS.set(key, m); } return m; };
/** tábuas escuras de madeira quente (o teto em tenda visto de dentro) */
const roofInMat = () => tmat("roofIn", () => {
  const map = ctex("roofIn", 1024, 8, (g) => { const C = ["#5c331c", "#6f4126", "#653a20", "#7a4a2b", "#58301a"]; for (let i = 0; i < 256; i++) { g.fillStyle = C[Math.floor(rnd(i + 3) * 5)]; g.fillRect(i * 4, 0, 4, 8); g.fillStyle = "#3a1f0f"; g.fillRect(i * 4, 0, 1, 8); } });
  return new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.32, roughness: 0.8, side: THREE.DoubleSide });
});
/** cobre verde-azulado (o teto visto de fora) */
const roofExtMat = () => tmat("roofExt", () => {
  const map = ctex("roofExt", 512, 8, (g) => { for (let i = 0; i < 64; i++) { g.fillStyle = i % 2 ? "#3f8f88" : "#3a857f"; g.fillRect(i * 8, 0, 8, 8); g.fillStyle = "#7cc2b6"; g.fillRect(i * 8, 0, 1, 8); } });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide });
});
/** lona de carpa listrada (vira o teto) */
const carpaMat = () => tmat("carpa", () => {
  const map = ctex("carpa", 512, 8, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#d8453a" : "#f6f0e4"; g.fillRect(i * 32, 0, 32, 8); } });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.9, side: THREE.DoubleSide, transparent: true });
});
/** azulejo amarelo e azul da cúpula da igreja de al lado */
const tileMat = () => tmat("tile", () => {
  const map = ctex("tile", 256, 128, (g) => { g.fillStyle = "#f2c14e"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#2f5fa8"; for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) if ((x + y) % 2 === 0) { g.beginPath(); g.moveTo(x * 16 + 8, y * 16 + 2); g.lineTo(x * 16 + 14, y * 16 + 8); g.lineTo(x * 16 + 8, y * 16 + 14); g.lineTo(x * 16 + 2, y * 16 + 8); g.fill(); } });
  return new THREE.MeshStandardMaterial({ map, roughness: 0.4 });
});
/** a praça: lajotas quentes */
const pavingMat = () => tmat("paving", () => {
  const map = ctex("paving", 256, 256, (g) => { g.fillStyle = "#e6cfa8"; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = rnd(x * 9 + y * 31) > 0.5 ? "#dcc39a" : "#ecd8b4"; g.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); } });
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(14, 10);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
});

// ---------------------------------------------------------------- o teto em tenda: borda num anel, ponta (ápice) fora do centro
const GEO = new Map<string, THREE.BufferGeometry>();
const tentGeo = (R: number, rimH: number, A: V3, sag: number, N = 72, M = 10) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let k = 0; k <= M; k++) for (let i = 0; i <= N; i++) {
    const th = (i / N) * PI * 2, u = k / M, rx = R * Math.sin(th), rz = R * Math.cos(th);
    pos.push(lerp(rx, A[0], u), lerp(rimH, A[1], u) - sag * Math.sin(PI * u), lerp(rz, A[2], u)); uv.push(i / N, u);
  }
  for (let k = 0; k < M; k++) for (let i = 0; i < N; i++) { const a = k * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const tent = (R: number, rimH: number, A: V3, sag: number) => { const k = [R, rimH, ...A, sag].map((x) => x.toFixed(2)).join(","); let g = GEO.get(k); if (!g) { g = tentGeo(R, rimH, A, sag); GEO.set(k, g); } return g; };
const Tent: React.FC<{ R: number; rimH: number; A: V3; sag: number; m: THREE.Material; s?: number }> = ({ R, rimH, A, sag, m, s = 1 }) => <mesh geometry={tent(R, rimH, A, sag)} material={m} scale={[s, s, s]} receiveShadow />;

// ---------------------------------------------------------------- multidão barata (instanciada): pernas, tronco, cabeça, cabelo
export type Pw = { p: V3; yaw: number; s?: number; ci: number; ph: number; walk?: boolean };
const PawnField: React.FC<{ list: Pw[]; t: number }> = ({ list, t }) => {
  const n = Math.max(1, list.length), key = list.map((m) => m.ci).join(",");
  const ms = useMemo(() => {
    const mk = (geo: THREE.BufferGeometry) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 }), n); m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; return m; };
    const legs = mk(new THREE.CylinderGeometry(0.25, 0.23, 0.62, 8)), body = mk(new THREE.CylinderGeometry(0.3, 0.27, 0.72, 10)), head = mk(new THREE.SphereGeometry(0.31, 12, 9)), hair = mk(new THREE.SphereGeometry(0.325, 12, 6, 0, PI * 2, 0, PI * 0.42));
    const col = new THREE.Color();
    list.forEach((m, i) => { const k = Math.floor(rnd(m.ci * 3.7 + 1) * 97); legs.setColorAt(i, col.set(BOTS[(k >> 2) % BOTS.length])); body.setColorAt(i, col.set(TOPS[k % TOPS.length])); head.setColorAt(i, col.set(SKINS[(k >> 1) % SKINS.length])); hair.setColorAt(i, col.set(HAIRS[(k >> 3) % HAIRS.length])); });
    return { legs, body, head, hair };
  }, [n, key]); // eslint-disable-line react-hooks/exhaustive-deps
  const o = new THREE.Object3D();
  list.forEach((m, i) => {
    const s = m.s ?? 1.25, hop = m.walk ? 0.07 * Math.abs(Math.sin(t * 8 + m.ph)) : 0.015 * Math.abs(Math.sin(t * 3.4 + m.ph));
    const put = (mesh: THREE.InstancedMesh, y: number) => { o.position.set(m.p[0], m.p[1] + (y + hop) * s, m.p[2]); o.rotation.set(0, m.yaw, 0); o.scale.setScalar(s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); };
    put(ms.legs, 0.37); put(ms.body, 1.02); put(ms.head, 1.75); put(ms.hair, 1.78);
  });
  for (const mm of [ms.legs, ms.body, ms.head, ms.hair]) { mm.count = list.length; mm.instanceMatrix.needsUpdate = true; }
  return list.length ? <group><primitive object={ms.legs} /><primitive object={ms.body} /><primitive object={ms.head} /><primitive object={ms.hair} /></group> : null;
};

// ---------------------------------------------------------------- céu
const SkyG: React.FC<{ a: string; b: string; c: string }> = ({ a, b, c }) => {
  const tex = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, a); gr.addColorStop(0.45, b); gr.addColorStop(0.64, c); gr.addColorStop(1, c);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [a, b, c]);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};

// ---------------------------------------------------------------- setas 3D (amarelas, crescem a partir de a0)
const Arrow3: React.FC<{ a: V3; b: V3; k: number; c?: string; rad?: number }> = ({ a, b, k, c = "#ffd400", rad = 0.14 }) => {
  if (k <= 0.01) return null;
  const e: V3 = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]);
  const n: V3 = [d[0] / L, d[1] / L, d[2] / L], hl = rad * 3.2, s: V3 = [e[0] - n[0] * hl, e[1] - n[1] * hl, e[2] - n[2] * hl];
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...n)), r = new THREE.Euler().setFromQuaternion(q);
  return <G><Pipe a={a} b={s} rad={rad} c={c} o={{ emissive: c, ei: 0.5 }} seg={8} cast={false} /><Cone rad={rad * 2.4} h={hl} seg={10} p={[s[0] + (n[0] * hl) / 2, s[1] + (n[1] * hl) / 2, s[2] + (n[2] * hl) / 2]} r={[r.x, r.y, r.z]} c={c} o={{ emissive: c, ei: 0.5 }} cast={false} /></G>;
};
/** linha tracejada entre dois pontos (nível de referência) */
const Dashed: React.FC<{ a: V3; b: V3; c: string; n?: number; rad?: number }> = ({ a, b, c, n = 14, rad = 0.05 }) => (
  <G>{Array.from({ length: n }, (_, i) => { const u0 = i / n, u1 = (i + 0.55) / n; return <Pipe key={i} a={[lerp(a[0], b[0], u0), lerp(a[1], b[1], u0), lerp(a[2], b[2], u0)]} b={[lerp(a[0], b[0], u1), lerp(a[1], b[1], u1), lerp(a[2], b[2], u1)]} rad={rad} c={c} o={{ emissive: c, ei: 0.6 }} seg={6} cast={false} />; })}</G>
);

// ================================================================ a igreja de al lado (barroca, quatro torres, cúpula de azulejo; frente em +z)
const WALL = "#df9a76", WALL2 = "#e7ab86", TRIM = "#f4dcc0", DOOR = "#5a3420";
export const OLD_H = 10.4;
export const OldChurch: React.FC = () => (
  <G>
    <Box s={[7, 5.2, 9]} p={[0, 2.6, 0]} c={WALL} />
    <Box s={[7.3, 0.35, 9.3]} p={[0, 5.3, 0]} c={TRIM} />
    {[-2.2, -0.75, 0.75, 2.2].map((x) => <Box key={x} s={[0.3, 5.2, 0.16]} p={[x, 2.6, 4.56]} c={TRIM} cast={false} />)}
    <Box s={[3.0, 2.0, 0.7]} p={[0, 6.3, 4.15]} c={WALL2} /><Box s={[3.3, 0.3, 0.8]} p={[0, 7.4, 4.15]} c={TRIM} />
    <Box s={[1.5, 2.4, 0.1]} p={[0, 1.2, 4.56]} c={DOOR} cast={false} /><Cyl rt={0.75} h={0.1} p={[0, 2.4, 4.56]} r={[PI / 2, 0, 0]} c={DOOR} seg={14} cast={false} />
    <Cyl rt={0.5} h={0.1} p={[0, 3.95, 4.56]} r={[PI / 2, 0, 0]} c="#3a5a8a" seg={12} cast={false} />
    <Cyl rt={0.45} h={0.1} p={[0, 6.3, 4.52]} r={[PI / 2, 0, 0]} c="#3a5a8a" seg={12} cast={false} />
    {[1.6, -1.6].map((z) => [-3.52, 3.52].map((x) => <Box key={x + "" + z} s={[0.1, 1.4, 0.8]} p={[x, 3.4, z]} c="#3a5a8a" cast={false} />))}
    {[[-3.3, 3.9], [3.3, 3.9], [-3.3, -3.9], [3.3, -3.9]].map(([x, z], i) => (
      <G key={i} p={[x, 0, z]}>
        <Cyl rt={0.95} h={7.4} p={[0, 3.7, 0]} seg={8} c={WALL2} />
        <Cyl rt={1.05} h={0.3} p={[0, 5.3, 0]} seg={8} c={TRIM} /><Cyl rt={1.05} h={0.3} p={[0, 7.4, 0]} seg={8} c={TRIM} />
        <Cyl rt={0.72} h={1.1} p={[0, 8.1, 0]} seg={8} c={TRIM} />
        {[0, 1, 2, 3].map((k) => <Box key={k} s={[0.34, 0.6, 0.1]} p={[Math.sin((k * PI) / 2) * 0.7, 8.1, Math.cos((k * PI) / 2) * 0.7]} r={[0, (k * PI) / 2, 0]} c={DOOR} cast={false} />)}
        <mesh position={[0, 8.62, 0]} material={tileMat()} castShadow><sphereGeometry args={[0.74, 12, 6, 0, PI * 2, 0, PI / 2]} /></mesh>
        <Sph rad={0.12} p={[0, 9.45, 0]} c="#e8c050" ws={8} hs={6} />
      </G>
    ))}
    <Cyl rt={2.3} h={1.3} p={[0, 6.1, -0.6]} seg={16} c={WALL2} />
    {Array.from({ length: 8 }, (_, k) => <Box key={k} s={[0.5, 0.7, 0.1]} p={[Math.sin((k * PI) / 4) * 2.31, 6.1, -0.6 + Math.cos((k * PI) / 4) * 2.31]} r={[0, (k * PI) / 4, 0]} c="#3a5a8a" cast={false} />)}
    <mesh position={[0, 6.75, -0.6]} material={tileMat()} castShadow><sphereGeometry args={[2.3, 24, 10, 0, PI * 2, 0, PI / 2]} /></mesh>
    <Cyl rt={0.42} h={0.9} p={[0, 9.4, -0.6]} c={TRIM} seg={10} />
    <mesh position={[0, 9.85, -0.6]} material={tileMat()}><sphereGeometry args={[0.44, 10, 5, 0, PI * 2, 0, PI / 2]} /></mesh>
  </G>
);
/** a velha afunda chueca: desce (d) e inclina (a, rad: o lado esquerdo fica mais baixo) — começa em «se fue» e trava em «chueca» */
export const oldSink = (t: number) => ({ d: 0.95 * ease(t, T.seFue, T.chueca1 + 0.18), a: 0.115 * ease(t, T.seFue + 0.15, T.chueca1 + 0.05) + 0.012 * Math.sin(prog(t, T.chueca1 + 0.05, T.chueca1 + 0.45) * PI) });

// ================================================================ a igreja nova redonda vista de fora (altar e torre em −z)
type NewSt = { ring: number; canvas: number; tower: number; lift: number; wood: number };
const DONE: NewSt = { ring: 1, canvas: 1, tower: 1, lift: 1, wood: 1 };
/** estado da obra: presente antes de «¿Cómo…» e depois de «Segundo»; terreno vazio na pergunta; obra em «Primero…» */
export const newSt = (t: number): NewSt => {
  if (t < T.como || t >= T.yEn) return DONE;
  if (t < T.primero) return { ring: 0, canvas: 0, tower: 0, lift: 0, wood: 0 };
  return { ring: ease(t, T.primero + 0.3, T_RING), canvas: ease(t, T.carpa - 0.1, T.carpa + 0.3), tower: ease(t, T.elTecho + 0.1, T.torre + 0.05), lift: ease(t, T.cuelga - 0.05, T.torreEnd + 0.35), wood: ease(t, T.alla, T.frente1End) };
};
export const NewChurch: React.FC<{ R: number; rimH: number; A: V3; mastH: number; st: NewSt }> = ({ R, rimH, A, mastH, st }) => {
  const mz = -R - 0.5, top: V3 = [0, mastH * st.tower, mz];
  const carpaA: V3 = [0, lerp(rimH + 0.3, rimH + R * 0.62, st.canvas), 0], apex: V3 = [lerp(carpaA[0], A[0], st.lift), lerp(carpaA[1], A[1], st.lift), lerp(carpaA[2], A[2], st.lift)];
  const cm = carpaMat(); cm.opacity = 1 - st.wood;
  const segs = 8;
  return (
    <G>
      {/* o anel: 8 trechos que entram e se fecham (¡CLAC!) */}
      {st.ring > 0 ? Array.from({ length: segs }, (_, i) => { const m = ((i + 0.5) / segs) * PI * 2, off = (1 - st.ring) * R * 0.55;
        return <G key={i} p={[Math.sin(m) * off, 0, Math.cos(m) * off]}><Cyl rt={R} h={rimH} p={[0, rimH / 2, 0]} c="#efe4d0" seg={48} open ts={(i / segs) * PI * 2} tl={(PI * 2) / segs} o={{ side: "double" }} /><Cyl rt={R + 0.12} h={0.18} p={[0, rimH, 0]} c="#d8cbb4" seg={48} open ts={(i / segs) * PI * 2} tl={(PI * 2) / segs} o={{ side: "double" }} cast={false} /></G>; }) : null}
      {st.ring >= 1 ? [-0.42, -0.14, 0.14, 0.42].map((a) => <Box key={a} s={[R * 0.2, rimH * 0.78, 0.12]} p={[Math.sin(a) * (R + 0.02), rimH * 0.39, Math.cos(a) * (R + 0.02)]} r={[0, a, 0]} c="#4a3a2c" cast={false} />) : null}
      {/* a carpa e o teto (cobre por fora) */}
      {st.canvas > 0 && st.wood < 1 ? <Tent R={R + 0.05} rimH={rimH} A={apex} sag={0.25 * st.lift} m={cm} /> : null}
      {st.wood > 0 ? <Tent R={R} rimH={rimH} A={apex} sag={0.25} m={roofExtMat()} /> : null}
      {/* a torre (mastro) do lado do altar */}
      {st.tower > 0 ? <G>
        <Cyl rt={0.18 * R / 7} rb={0.42 * R / 7} h={top[1]} p={[0, top[1] / 2, mz]} seg={6} c="#efe8dc" />
        {st.tower >= 1 ? <G p={top}><Box s={[0.12 * R / 7, 1.6 * R / 7, 0.12 * R / 7]} p={[0, 0.8 * R / 7, 0]} c="#efe8dc" /><Box s={[0.9 * R / 7, 0.12 * R / 7, 0.12 * R / 7]} p={[0, 1.05 * R / 7, 0]} c="#efe8dc" /></G> : null}
        {st.lift > 0.05 ? [[0, 0], [-0.55, 0.3], [0.55, 0.3]].map(([dx, dz], i) => <Pipe key={i} a={[0, top[1] - 0.4, mz]} b={[apex[0] + dx * R * 0.5, apex[1] - (i ? 0.6 : 0) * R / 7, apex[2] + dz * R * 0.4]} rad={0.035 * R / 7} c="#3a3a40" seg={4} cast={false} />) : null}
      </G> : null}
    </G>
  );
};

// ================================================================ P: a praça (o atrio) com as duas igrejas, as ruas
export const OLD_P: V3 = [-7, 0, -8], NEW_P: V3 = [8, 0, -6];
export const RNP = 7, RIM_P = 2.2, APEX_P: V3 = [0, 9.6, -3.4], MAST_P = 15;
export const MAST_TOP_P: V3 = add(NEW_P, [0, MAST_P, -RNP - 0.5]);
/** o guia diante do terreno vazio, com a planta (pergunta) */
export const G_PLAN: V3 = [6.4, 0, 0.6];
export const G_PLAN_YAW = 0.25;
const HOUSEC = ["#f2c45a", "#e86a5a", "#5fb8a8", "#f4f0e6", "#9fc4e8", "#ef8aa0", "#c8e07a", "#f29a4a"];
const Houses: React.FC<{ list: [number, number, number, number, number][] }> = ({ list }) => (
  <G>{list.map(([x, z, w, d, h], i) => <G key={i} p={[x, 0, z]}><Box s={[w, h, d]} p={[0, h / 2, 0]} c={HOUSEC[i % HOUSEC.length]} /><Box s={[w + 0.2, 0.25, d + 0.2]} p={[0, h + 0.1, 0]} c="#f4ead8" cast={false} />{Array.from({ length: Math.max(1, Math.floor(w / 1.4)) }, (_, k) => <Box key={k} s={[0.5, 0.7, 0.06]} p={[-w / 2 + 0.8 + k * 1.4, h * 0.6, d / 2 + 0.03]} c="#3a4a5a" cast={false} />)}</G>)}</G>
);
const BLOCKS_P: [number, number, number, number, number][] = (() => {
  const L: [number, number, number, number, number][] = [];
  for (let z = 15; z < 78; z += 4.4) { L.push([-4.5, z, 6.5, 3.8, 2.6 + rnd(z) * 2.2]); L.push([13.5, z, 7.5, 3.8, 2.4 + rnd(z + 7) * 2.4]); }
  for (let x = 23; x < 80; x += 5.2) { L.push([x, -1.5, 4.6, 6.5, 2.6 + rnd(x) * 2.4]); L.push([x, 14.5, 4.6, 7.5, 2.4 + rnd(x + 3) * 2.2]); }
  L.push([-20, 12, 12, 6, 3.2], [-20, 3, 8, 8, 3.6], [24, -12, 6, 8, 3.0]);
  return L;
})();
/** papel picado: fieiras de bandeirinhas na entrada do atrio (só no presente) */
const Picado: React.FC<{ t: number; a: V3; b: V3; n?: number; ph?: number }> = ({ t, a, b, n = 16, ph = 0 }) => {
  const C = ["#ff4fa0", "#ffd400", "#2fb3ae", "#ff8a2a", "#9b5fc0", "#4ab8ff"];
  return <G><Pipe a={a} b={b} rad={0.025} c="#f4f4f4" seg={4} cast={false} />{Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, sag = -0.6 * Math.sin(u * PI); return <Box key={i} s={[0.55, 0.62, 0.02]} p={[lerp(a[0], b[0], u), lerp(a[1], b[1], u) + sag - 0.34, lerp(a[2], b[2], u)]} r={[0.25 * Math.sin(t * 3 + i + ph), Math.atan2(b[0] - a[0], b[2] - a[2]) + PI / 2, 0]} c={C[i % 6]} cast={false} />; })}</G>;
};
/** gente no atrio do presente: andando devagar, espalhada (sem sobrepor) */
const ATRIUM: Pw[] = (() => {
  const L: Pw[] = []; let i = 0;
  for (let x = -14; x <= 17; x += 1.55) for (let z = 2.6; z <= 13; z += 1.6) { const jx = (rnd(i * 5 + 1) - 0.5) * 0.5, jz = (rnd(i * 7 + 2) - 0.5) * 0.5; if (rnd(i * 13 + 3) < 0.62) L.push({ p: [x + jx, 0, z + jz], yaw: PI + (rnd(i) - 0.5) * 1.4, ci: i + 11, ph: rnd(i) * 6 }); i++; }
  return L;
})();
/** a corda e a multidão esperando atrás dela (pergunta e obra) */
const ROPE_X = 1.2;
const ROPE_CROWD: Pw[] = (() => { const L: Pw[] = []; let i = 0; for (let x = -3.4; x <= 0.3; x += 1.05) for (let z = -3.2; z <= 4.6; z += 1.0) { L.push({ p: [x + (rnd(i) - 0.5) * 0.25, 0, z + (rnd(i + 3) - 0.5) * 0.2], yaw: PI / 2 + (rnd(i + 5) - 0.5) * 0.5, ci: i + 40, ph: rnd(i) * 6 }); i++; } return L; })();
/** peregrinos chegando pelas duas ruas (só no fim): andam juntos, sem se sobrepor */
const STREAM = (t: number): Pw[] => {
  const L: Pw[] = [], dt = t - T.enDic, v = 2.6;
  for (let k = 0; k < 150; k++) { const lane = k % 4, z0 = 9 + Math.floor(k / 4) * 1.75 + (rnd(k) - 0.5) * 0.4; L.push({ p: [1.9 + lane * 1.35 + (rnd(k + 9) - 0.5) * 0.3, 0, z0 - v * dt], yaw: PI, ci: k + 100, ph: rnd(k) * 6, walk: true }); }
  for (let k = 0; k < 90; k++) { const lane = k % 3, x0 = 21 + Math.floor(k / 3) * 1.75 + (rnd(k + 50) - 0.5) * 0.4; L.push({ p: [x0 - v * dt, 0, 5.0 + lane * 1.35 + (rnd(k + 19) - 0.5) * 0.3], yaw: -PI / 2, ci: k + 300, ph: rnd(k + 2) * 6, walk: true }); }
  return L;
};
/** setas da torre: puxando desde a torre (ao longo do cabo) e descendo na borda */
const towerArrows = (t: number) => ease(t, T.torreEnd, T.torreEnd + 0.35);
export const PLAN_AT = (t: number) => { const ps = holdPlan(t); return mid(handOf(G_PLAN, G_PLAN_YAW, 1.25, ps, 1), handOf(G_PLAN, G_PLAN_YAW, 1.25, ps, -1)); };
const PlanSheet: React.FC<{ t: number }> = ({ t }) => {
  const c = PLAN_AT(t), u = t < C3 ? 0.35 : Math.max(0.35, ease(t, C3 + 0.05, C3 + 0.45));
  return (
    <G p={[c[0], c[1] + 0.12, c[2]]} r={[0, G_PLAN_YAW, 0]}>
      <G r={[1.1, 0, 0]} p={[0, 0, 0.3]}>
        <Box s={[1.2 * u, 0.02, 0.85]} c="#2f6fb0" cast={false} />
        {u > 0.7 ? <mesh position={[0, 0.015, 0]} rotation={[PI / 2, 0, 0]}><torusGeometry args={[0.27, 0.022, 4, 32]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} /></mesh> : null}
        {u > 0.7 ? <Box s={[0.07, 0.02, 0.07]} p={[0, 0.016, -0.33]} c="#ffffff" cast={false} /> : null}
        <Cyl rt={0.05} h={0.9} p={[-0.6 * u, 0.02, 0]} r={[PI / 2, 0, 0]} c="#e8eef6" seg={8} cast={false} /><Cyl rt={0.05} h={0.9} p={[0.6 * u, 0.02, 0]} r={[PI / 2, 0, 0]} c="#e8eef6" seg={8} cast={false} />
      </G>
    </G>
  );
};
export const BUILD_G: V3 = add(NEW_P, [-8.8, 0, -4.5]);
const Plaza: React.FC<{ t: number }> = ({ t }) => {
  const st = newSt(t), present = t < C1 || t >= T.es, empty = st.ring === 0 && st.canvas === 0 && st.tower === 0;
  const os = oldSink(t), ta = towerArrows(t);
  return (
    <G>
      <Box s={[90, 0.4, 70]} p={[4, -0.2, 6]} c="#d9c39c" />
      <mesh position={[2, 0.005, 2]} rotation={[-PI / 2, 0, 0]} material={pavingMat()} receiveShadow><planeGeometry args={[46, 34]} /></mesh>
      {/* ruas: a de baixo (sul) e a do leste */}
      <Box s={[6.2, 0.02, 70]} p={[4, 0.01, 46]} c="#9a9488" cast={false} /><Box s={[60, 0.02, 4.8]} p={[50, 0.01, 6.3]} c="#9a9488" cast={false} />
      <Houses list={BLOCKS_P} />
      {/* o cerro atrás */}
      <Sph rad={30} p={[-8, -14, -48]} sc={[1.6, 1, 0.8]} c="#7aa84a" ws={20} hs={12} o={{ flat: true }} />
      {Array.from({ length: 18 }, (_, i) => <Cone key={i} rad={1.1} h={2.6} p={[-40 + i * 4.6, 2 + 6 * Math.sin(i * 0.4), -30 - rnd(i) * 6]} c="#4f8a34" seg={6} />)}
      {/* a igreja de al lado */}
      <G p={[OLD_P[0], -os.d, OLD_P[2]]} r={[0, 0, os.a]}><OldChurch /></G>
      {/* o terreno ou a redonda */}
      {empty || st.ring < 1 ? <Cyl rt={RNP + 1.6} h={0.06} p={[NEW_P[0], 0.03, NEW_P[2]]} c="#c9a374" seg={40} cast={false} /> : null}
      <G p={NEW_P}><NewChurch R={RNP} rimH={RIM_P} A={APEX_P} mastH={MAST_P} st={st} /></G>
      {/* setas: puxando desde a torre, descendo na borda */}
      {ta > 0 && t < T.yEn ? <G>
        <Arrow3 a={add(NEW_P, [0, APEX_P[1] + 0.6, APEX_P[2] - 0.6])} b={add(MAST_TOP_P, [0, -1.4, 0.6])} k={ta} rad={0.2} />
        {[-0.9, 0, 0.9].map((a, i) => <Arrow3 key={i} a={add(NEW_P, [Math.sin(a) * (RNP + 1.2), RIM_P + 3.2, Math.cos(a) * (RNP + 1.2)])} b={add(NEW_P, [Math.sin(a) * (RNP + 1.2), RIM_P + 0.4, Math.cos(a) * (RNP + 1.2)])} k={ease(t, T.torreEnd + 0.15 + i * 0.1, T.torreEnd + 0.5 + i * 0.1)} rad={0.2} />)}
      </G> : null}
      {/* papel picado (presente) */}
      {present ? <G><Picado t={t} a={[-13, 4.4, 4]} b={[19, 4.4, 4]} n={26} ph={4} />
        {[[-13, 4], [19, 4]].map(([x, z], i) => <Cyl key={i} rt={0.1} h={4.8} p={[x, 2.4, z]} c="#8a6a4a" seg={6} />)}</G> : null}
      {/* gente */}
      {present ? <PawnField list={ATRIUM} t={t} /> : null}
      {t >= T.como && t < T.yEn ? <G>
        <PawnField list={ROPE_CROWD} t={t} />
        {[-3.8, 0, 3.8].map((z, i) => <Cyl key={i} rt={0.1} h={1.1} p={[ROPE_X, 0.55, z * 1.2]} c="#c8a030" seg={8} />)}
        <Pipe a={[ROPE_X, 0.95, -4.56]} b={[ROPE_X, 0.95, 4.56]} rad={0.05} c="#c8352a" seg={6} cast={false} />
      </G> : null}
      {t >= T.enDic ? <PawnField list={STREAM(t)} t={t} /> : null}
      {/* o guia: com a planta na pergunta; de capacete na obra */}
      {t >= T.como && t < T.primero ? <G><Person p={G_PLAN} yaw={G_PLAN_YAW} pose={holdPlan(t)} t={t} c={GUIDE} must /><PlanSheet t={t} /></G> : null}
      {t >= T.primero && t < T.yEn ? <Person p={BUILD_G} yaw={t >= T.torre ? yawTo(BUILD_G, MAST_TOP_P) : yawTo(BUILD_G, NEW_P)} pose={t >= T.torre - 0.1 ? point(t) : idle(t)} t={t} c={BUILDER} must /> : null}
    </G>
  );
};

// ================================================================ O: a igreja de al lado aberta como casa de bonecas, lotada até a porta
export const DOOR_O: V3 = [0, 0, 4.45];
/** o guia na porta: em «cabía» sai empurrado para fora (de costas), tonto por um instante */
export const GUIDE_O = (t: number): { p: V3; pose: Pose; dizzy: number } => {
  const u = ease(t, T.cabia, T.cabia + 0.38), z = lerp(4.55, 6.9, u) + 0.12 * Math.sin(t * 9) * (1 - u);
  return { p: [0.15 * Math.sin(t * 7) * (1 - u), 0, z], pose: t < T.cabia ? { ...idle(t), lean: 0.12 * Math.sin(t * 10), hop: 0.04 * Math.abs(Math.sin(t * 11)) } : alarm(t), dizzy: t >= T.gente ? 1 : 0 };
};
const CROWD_O: Pw[] = (() => {
  const L: Pw[] = []; let i = 0;
  for (let z = -2.9; z <= 3.8; z += 0.9) for (let x = -2.65; x <= 2.7; x += 0.88) { L.push({ p: [x + (rnd(i) - 0.5) * 0.12, 0, z], yaw: PI + (rnd(i + 2) - 0.5) * 0.4, s: 1.12, ci: i + 500, ph: rnd(i) * 6 }); i++; }
  [[-0.45, 4.35], [0.5, 4.4]].forEach(([x, z]) => { L.push({ p: [x, 0, z], yaw: PI, s: 1.12, ci: i + 500, ph: rnd(i) * 6 }); i++; });
  return L;
})();
const OldInside: React.FC<{ t: number }> = ({ t }) => {
  const g = GUIDE_O(t), sq = 0.06 * Math.sin(t * 7);
  const list = CROWD_O.map((m, i) => ({ ...m, p: [m.p[0] + sq * Math.sin(i * 1.7), 0, m.p[2] + Math.max(0, (m.p[2] - 2.5)) * 0.08 * Math.sin(t * 6 + i)] as V3 }));
  return (
    <G>
      <Box s={[60, 0.4, 60]} p={[0, -0.21, 0]} c="#e6cfa8" />
      <Box s={[7, 0.12, 9]} p={[0, 0.0, 0]} c="#c9a07a" />
      {Array.from({ length: 7 }, (_, i) => <Box key={i} s={[0.04, 0.13, 9]} p={[-3 + i, 0.005, 0]} c="#b08a64" cast={false} />)}
      {/* paredes: fundo e esquerda inteiras; direita e frente cortadas (corte de maquete), porta na frente */}
      <Box s={[7.4, 5.2, 0.4]} p={[0, 2.6, -4.7]} c={WALL} /><Box s={[0.4, 5.2, 9.4]} p={[-3.7, 2.6, 0]} c={WALL} />
      <Box s={[0.4, 1.3, 9.4]} p={[3.7, 0.65, 0]} c={WALL2} />
      <Box s={[2.8, 1.3, 0.4]} p={[-2.2, 0.65, 4.7]} c={WALL2} /><Box s={[2.8, 1.3, 0.4]} p={[2.2, 0.65, 4.7]} c={WALL2} />
      {[-2.2, 2.2].map((x) => <Box key={x} s={[2.9, 0.18, 0.5]} p={[x, 1.36, 4.7]} c={TRIM} cast={false} />)/* E31 v3: o friso da frente não passa por cima da porta (o guia atravessava a trave em 8,2 s) */}<Box s={[0.5, 0.18, 9.6]} p={[3.7, 1.36, 0]} c={TRIM} cast={false} />
      {/* retábulo dourado liso no fundo (sem figura) */}
      <Box s={[3.2, 3.6, 0.3]} p={[0, 2.4, -4.4]} c="#d9a640" o={{ metal: 0.3, rough: 0.4 }} />
      {[-1, 0, 1].map((k) => <Box key={k} s={[0.8, 2.4, 0.1]} p={[k * 1.0, 2.3, -4.22]} c="#b8862e" cast={false} />)}
      {[-2.4, 2.4].map((x) => <Box key={x} s={[0.3, 4.6, 0.3]} p={[x, 2.3, -4.3]} c={TRIM} />)}
      <PawnField list={list} t={t} />
      <Person p={g.p} yaw={PI} pose={g.pose} t={t} c={GUIDE} must dizzy={g.dizzy} />
      {/* gente já do lado de fora (não cabe) */}
      <PawnField list={[[-1.9, 6.0], [1.9, 5.9], [-2.9, 7.0], [2.8, 7.1], [-3.4, 5.6]].map(([x, z], i) => ({ p: [x, 0, z] as V3, yaw: PI + (i - 2) * 0.2, s: 1.12, ci: 900 + i, ph: i }))} t={t} />
    </G>
  );
};

// ================================================================ X: o corte do chão
export const OLDX = -4.6, OLDZ = -2.8, OSC = 0.6, NEWX = 4.0, NEWZ = -2.9, NRX = 2.8;
export const PILE_TOP = -0.6;
export const settle = (t: number) => (t < T.cuando ? 0 : 0.5 * ease(t, T.baja1, T.pareja + 0.1));
const wobAmp = (t: number) => 0.05 + 0.2 * Math.sin(PI * prog(t, T.blando - 0.1, T.lodoEnd + 0.5)) + 0.1 * Math.sin(PI * prog(t, T.seFue, T.chueca1 + 0.4)) + 0.08 * Math.sin(PI * prog(t, T.baja1 - 0.1, T.pareja + 0.3));
/** topo do chão em x (o lodo afunda debaixo da velha, chueco; tudo baixa junto na solução 3) */
export const topX = (x: number, t: number) => {
  const os = oldSink(t), half = (7 * OSC) / 2 + 0.25, dx = x - OLDX, ax = Math.abs(dx);
  const base = -os.d + dx * Math.tan(os.a), w = ax <= half ? 1 : Math.max(0, 1 - (ax - half) / 1.6);
  return -settle(t) + w * base;
};
export const PILE_X = (k: number) => NEWX - NRX + 0.3 + (k * (2 * NRX - 0.6)) / (NPIL - 1);
export const pileK = (t: number, k: number) => (t < TPIL(k) ? 0 : ease(t, TPIL(k), TPIL(k) + 0.25));
const MUDA = ["#66391b", "#764522", "#83512a", "#8f5c32"], MUDB = ["#6a3c1d", "#7a4824", "#87552c", "#946035"];
const Section: React.FC<{ t: number }> = ({ t }) => {
  const os = oldSink(t), amp = wobAmp(t), sl = settle(t), showNew = t >= T.tercero;
  const sl3 = [] as React.ReactNode[];
  for (let i = 0; i < 26; i++) {
    const x = -13 + i + 0.5, top = topX(x, t);
    const crust = 0.35, mudTop = top - crust, mh = mudTop + 6.2;
    for (let j = 0; j < 4; j++) {
      const h = mh / 4, y0 = -6.2 + j * h, ox = amp * ((j + 1) / 4) * Math.sin(t * 8.5 + i * 0.8 + j * 0.3);
      sl3.push(<Box key={i * 10 + j} s={[1.02, h + 0.02, 12]} p={[x + ox * 0.6, y0 + h / 2, -6]} c={(i % 2 ? MUDA : MUDB)[j]} />);
    }
    const oy = amp * Math.sin(t * 8.5 + i * 0.8 + 0.9) * 0.5;
    sl3.push(<Box key={i * 10 + 7} s={[1.02, crust, 12]} p={[x + oy * 0.4, top - crust / 2, -6]} c="#a0805a" />);
    sl3.push(<Box key={i * 10 + 8} s={[1.02, 0.06, 12]} p={[x + oy * 0.4, top + 0.03, -6]} c={Math.abs(x - OLDX) < 3.5 || Math.abs(x - NEWX) < 3.4 ? "#cdbb98" : "#7fb04a"} cast={false} />);
  }
  const sinkT = t >= T.seFue && t < T.como;
  return (
    <G>
      <Box s={[90, 0.4, 60]} p={[0, -9.9, -10]} c="#6a8a4a" />
      <Box s={[26, 3.4, 12]} p={[0, -7.9, -6]} c="#4e3a2e" />
      {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[26, 0.05, 0.02]} p={[0, -6.6 - i * 0.32, 0.01]} c="#5e4838" cast={false} />)}
      {sl3}
      {/* bolhas no lodo */}
      {Array.from({ length: 16 }, (_, i) => { const x = -12 + rnd(i) * 24, y = -5.5 + fract(rnd(i + 4) + t * 0.12) * 4.5; return y < topX(x, t) - 0.6 ? <Sph key={i} rad={0.12 + rnd(i + 7) * 0.1} p={[x, y, 0.06]} sc={[1, 0.7, 0.3]} c="#a4744a" cast={false} ws={6} hs={4} /> : null; })}
      {/* a velha */}
      <G p={[OLDX, -sl - os.d, OLDZ]} r={[0, 0, os.a]}><G sc={OSC}><OldChurch /></G></G>
      {/* nível: linha de referência tracejada e a base chueca em vermelho */}
      {t >= T.chueca1 && t < T.como ? <G>
        <Dashed a={[OLDX - 3.2, 0.02, 0.35]} b={[OLDX + 3.2, 0.02, 0.35]} c="#ffffff" />
        <Pipe a={[OLDX - 2.6, -os.d - 2.6 * Math.tan(os.a), 0.4]} b={[OLDX + 2.6, -os.d + 2.6 * Math.tan(os.a), 0.4]} rad={0.07} c="#ff3a2a" o={{ emissive: "#ff3a2a", ei: 0.6 }} seg={6} cast={false} />
      </G> : null}
      {t >= T.mas && t < T.como ? <G>
        <Arrow3 a={[OLDX - 2.9, -0.05, 0.45]} b={[OLDX - 2.9, -os.d - 2.6 * Math.tan(os.a) + 0.05, 0.45]} k={ease(t, T.mas, T.mas + 0.3)} c="#ff3a2a" rad={0.09} />
      </G> : null}
      {/* poeira enquanto afunda */}
      {sinkT ? Array.from({ length: 10 }, (_, i) => { const u = fract((t - T.seFue) * 0.9 + rnd(i)); return t < T.chueca1 + 0.6 ? <Sph key={i} rad={0.25 + u * 0.4} p={[OLDX - 2.4 + rnd(i + 3) * 4.8, 0.2 + u * 1.2, OLDZ + 2.2]} c="#d8c8a8" o={{ opacity: 0.6 * (1 - u) }} cast={false} ws={6} hs={4} /> : null; }) : null}
      {/* a nova, sobre os pilotes */}
      {showNew ? <G>
        <G p={[NEWX, -sl, NEWZ]}><NewChurch R={NRX} rimH={0.9} A={[0, 3.7, -1.35]} mastH={5.8} st={DONE} /></G>
        {Array.from({ length: NPIL }, (_, k) => { const g = pileK(t, k); if (g <= 0) return null; const dy = (1 - g) * 6.5, x = PILE_X(k), devH = 0.6 - sl;
          return <G key={k} p={[x, dy, 0.18]}>
            <Box s={[0.26, PILE_TOP + 8.6, 0.26]} p={[0, (PILE_TOP - 8.6) / 2, 0]} c="#c9c6bf" />
            <Cone rad={0.18} h={0.35} p={[0, -8.6 - 0.17, 0]} r={[PI, 0, 0]} c="#a9a69f" seg={4} />
            {g >= 1 ? <Box s={[0.4, devH, 0.34]} p={[0, PILE_TOP + devH / 2, 0]} c="#ffd400" o={{ emissive: "#c89a00", ei: 0.25 }} cast={false} /> : null}
          </G>; })}
        {/* nível pareja: a base da nova, reta, em verde */}
        {t >= T.pareja ? <Pipe a={[NEWX - NRX - 0.4, -sl + 0.02, 0.45]} b={[NEWX + NRX + 0.4, -sl + 0.02, 0.45]} rad={0.07} c="#3cff6a" o={{ emissive: "#3cff6a", ei: 0.6 }} seg={6} cast={false} /> : null}
      </G> : null}
    </G>
  );
};

// ================================================================ I: dentro da igreja nova redonda
export const RI = 15, RIM_I = 4.0, APEX_I: V3 = [0, 15.5, -11.0];
export const WALL_Z = -13.2, FRAME_C: V3 = [0, 7.2, WALL_Z + 0.35];
export const ALTAR_P: V3 = [0, 1.15, -10.3];
/** a moldura dourada VAZIA sobe atrás do altar em «arriba» e acende (luz, sem figura) */
export const frameUp = (t: number) => (t < T.porQue ? 1 : t < T.segundo ? 0 : ease(t, T.arriba1 - 0.45, T.arriba1 + 0.1));
export const frameGlow = (t: number) => (t < T.porQue ? 1 : t < T.segundo ? 0 : ease(t, T.arriba1 + 0.05, T.altarEnd));
/** os três que veem: do frente, de um lado, do fundo */
export const SEE: V3[] = [[1.2, 0, -6.4], [-7.4, 0, 1.0], [2.2, 0, 9.2]];
export const SEE_T = [T.frente2, T.lado4, T.fondo];
export const seeK = (t: number, i: number) => (t < C5 ? 0 : ease(t, SEE_T[i] - 0.05, SEE_T[i] + 0.3));
// ---- quadro zero: a mulher no fundo da nave lotada, de 3/4 olhando para a esquerda; câmera FZC (constante)
export const FZ_W: V3 = [-7.5, 0, 4.0], FZ_SC = 1.25;
export const FZ_YAW = Math.atan2(0 - FZ_W[0], -11 - FZ_W[2]);
const FZ_FA = Math.atan2(Math.cos(FZ_YAW), Math.sin(FZ_YAW)) + 1.86;
export const FZ_F: V3 = [Math.cos(FZ_FA), 0, Math.sin(FZ_FA)];
export const FZ_R: V3 = [-FZ_F[2], 0, FZ_F[0]];
const FZ_D = 6.5, FZ_OFF = 0.5, FZ_CY = 1.9;
export const FZ_CAM: V3 = [FZ_W[0] - FZ_F[0] * FZ_D - FZ_R[0] * FZ_OFF, FZ_CY, FZ_W[2] - FZ_F[2] * FZ_D - FZ_R[2] * FZ_OFF];
export const FZ_LOOK: V3 = [FZ_CAM[0] + FZ_F[0] * 10, FZ_CY + 0.1, FZ_CAM[2] + FZ_F[2] * 10];
/** posição no espaço da câmera do quadro zero: d à frente, r à direita */
const fzAt = (d: number, r: number): V3 => [FZ_CAM[0] + FZ_F[0] * d + FZ_R[0] * r, 0, FZ_CAM[2] + FZ_F[2] * d + FZ_R[2] * r];
const FZ_NEAR: { d: number; r: number; sc: number; ci: number; away: number }[] = [
  { d: 4.6, r: -0.75, sc: 0.95, ci: 3, away: 0.75 }, { d: 4.9, r: 1.05, sc: 0.98, ci: 5, away: 0.6 }, { d: 5.7, r: -1.15, sc: 1.05, ci: 8, away: 0.5 },
  { d: 6.1, r: 1.35, sc: 1.08, ci: 12, away: 0.4 }, { d: 7.7, r: -0.45, sc: 1.1, ci: 7, away: 0.2 }, { d: 8.2, r: 1.0, sc: 1.1, ci: 14, away: 0.15 },
  { d: 4.8, r: -0.28, sc: 0.9, ci: 18, away: 0.7 },
];
const inFzCorridor = (p: V3) => { const v = [p[0] - FZ_CAM[0], p[2] - FZ_CAM[2]], d = v[0] * FZ_F[0] + v[1] * FZ_F[2], r = v[0] * FZ_R[0] + v[1] * FZ_R[2]; return (d > -2 && d < 6.2 && Math.abs(r) < 3.2) || (d < 8.8 && d > 0 && Math.abs(r - FZ_OFF) < 0.75) || FZ_NEAR.some((n) => Math.hypot(d - n.d, r - n.r) < 0.95); };
const ALTAR_T: V3 = [0, 0, -11];
/** onde ficam as câmeras de dentro (ninguém nasce dentro da câmera) */
const CAM_I: [number, number][] = [[-10.5, 4.5], [-8.4, 3.4], [1.5, -2.0], [-2.6, -6.0], [2.0, 1.5], [-1.4, -6.6], [1.0, 11.2]];
/** a nave lotada: gente em pé virada para o altar, do centro até perto do anel (fora do presbitério e do quadro zero) */
const NAVE: Pw[] = (() => {
  const L: Pw[] = []; let i = 0;
  for (let r = 0.9; r <= RI - 1.4; r += 1.0) {
    const n = Math.max(4, Math.floor((2 * PI * r) / 1.02));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * PI * 2 + r * 0.37, p: V3 = [Math.sin(a) * r + (rnd(i) - 0.5) * 0.14, 0, Math.cos(a) * r + (rnd(i + 1) - 0.5) * 0.14]; i++;
      if (p[2] < -8.3) continue;
      if (Math.hypot(p[0] - FZ_W[0], p[2] - FZ_W[2]) < 1.0 || inFzCorridor(p)) continue;
      if (SEE.some((s) => Math.hypot(p[0] - s[0], p[2] - s[2]) < 1.0)) continue;
      if (CAM_I.some(([x, z], j) => Math.hypot(p[0] - x, p[2] - z) < (j === 2 ? 3.2 : 1.8))) continue;
      L.push({ p, yaw: yawTo(p, ALTAR_T) + (rnd(i + 7) - 0.5) * 0.3, ci: i + 1000, ph: rnd(i + 3) * 6, s: 1.12 + rnd(i + 9) * 0.16 });
    }
  }
  return L;
})();
export const NAVE_N = NAVE.length;
const Nave: React.FC<{ t: number; tl: number }> = ({ t, tl }) => {
  const roofOff = (t >= C4 && t < T.segundo) || (t >= C5 && t < T.tercero), fu = frameUp(t), fg = frameGlow(t);
  const ghost = t >= T.nada1 - 0.1 && t < C4 ? grow(t, T.nada1 - 0.1, 0.25) * (1 - prog(t, T.nada2 - 0.35, T.nada2 - 0.05)) : 0;
  const fy = lerp(2.2, FRAME_C[1], fu), last = lastOf(t) || t < T.porQue;
  return (
    <G>
      <Box s={[80, 0.4, 80]} p={[0, -0.21, 0]} c="#c9b48a" />
      <Cyl rt={RI} h={0.1} p={[0, 0.0, 0]} c="#e8dcc6" seg={64} />
      {Array.from({ length: 24 }, (_, i) => <Box key={i} s={[0.05, 0.11, RI * 2 - 0.4]} p={[0, 0.005, 0]} r={[0, (i * PI) / 24, 0]} c="#d8c9ae" cast={false} />)}
      {/* o anel (parede baixa) com portas e as colunas da borda (há colunas na borda; nenhuma no meio) */}
      <Cyl rt={RI} h={RIM_I} p={[0, RIM_I / 2, 0]} c="#d6c7ad" seg={72} open o={{ side: "double" }} />
      {Array.from({ length: 7 }, (_, k) => { const a = (k - 3) * 0.42; return <Box key={k} s={[1.8, 2.6, 0.1]} p={[Math.sin(a) * (RI - 0.06), 1.3, Math.cos(a) * (RI - 0.06)]} r={[0, a, 0]} c="#6a4a32" cast={false} /> })}
      {Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * PI * 2 + 0.2; return <Cyl key={k} rt={0.2} h={RIM_I} p={[Math.sin(a) * (RI - 0.4), RIM_I / 2, Math.cos(a) * (RI - 0.4)]} c="#cbbda4" seg={8} />; })}
      {/* o teto em tenda: tábuas escuras convergindo para a ponta, do lado do altar */}
      {!roofOff ? <Tent R={RI + 0.05} rimH={RIM_I} A={APEX_I} sag={1.4} m={roofInMat()} /> : null}
      {/* o presbitério, o altar e a parede alta atrás dele */}
      <Cyl rt={6.2} h={0.55} p={[0, 0.27, -12.0]} c="#efe9e0" seg={40} ts={PI * 0.62} tl={PI * 0.76} />
      <Box s={[9.4, 0.55, 3.2]} p={[0, 0.27, -11.6]} c="#efe9e0" />
      <Box s={[2.6, 0.95, 1.1]} p={[ALTAR_P[0], 0.55 + 0.48, ALTAR_P[2]]} c="#f7f3ea" />
      <Box s={[2.7, 0.06, 1.2]} p={[ALTAR_P[0], 1.53, ALTAR_P[2]]} c="#e9dcc0" cast={false} />
      <Box s={[7.2, 11.5, 0.5]} p={[0, 5.75, WALL_Z]} c="#a8713a" />
      {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[0.06, 11.5, 0.05]} p={[-3.2 + i * 0.8, 5.75, WALL_Z + 0.27]} c="#c08a44" cast={false} />)}
      {/* a moldura: retângulo dourado com luz por dentro — NENHUMA figura */}
      {t < T.porQue || t >= T.segundo ? <G p={[FRAME_C[0], fy, FRAME_C[2]]}>
        <Box s={[2.5, 3.3, 0.1]} p={[0, 0, 0]} c={fg > 0.02 ? "#fff6d8" : "#d9c08a"} o={{ emissive: "#fff0c0", ei: 0.15 + 1.25 * fg }} cast={false} />
        {[[0, 1.75, 2.9, 0.3], [0, -1.75, 2.9, 0.3], [-1.35, 0, 0.3, 3.8], [1.35, 0, 0.3, 3.8]].map(([x, y, w, h], i) => <Box key={i} s={[w, h, 0.3]} p={[x, y, 0.1]} c="#e2b23a" o={{ metal: 0.5, rough: 0.3, emissive: "#c88a10", ei: 0.25 + 0.5 * fg }} cast={false} />)}
        {fg > 0 ? <mesh position={[0, 0, 0.2]}><planeGeometry args={[5.2, 6.0]} /><meshBasicMaterial color="#fff2b0" transparent opacity={0.22 * fg} depthWrite={false} /></mesh> : null}
        {fg > 0 ? Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * PI * 2 + t * 0.15; return <Box key={i} s={[0.07, 1.4 + 0.3 * Math.sin(t * 2 + i), 0.02]} p={[Math.cos(a) * 2.6, Math.sin(a) * 2.9, 0.18]} r={[0, 0, a - PI / 2]} c="#fff2b0" o={{ emissive: "#fff2b0", ei: 1.2, opacity: 0.55 * fg }} cast={false} />; }) : null}
      </G> : null}
      {/* fantasma de coluna no meio (leva ✖ e some): «nada que te tape» */}
      {ghost > 0 ? <Cyl rt={0.5 * ghost} h={11} p={[0, 5.5, 0]} c="#ffffff" o={{ opacity: 0.6, emissive: "#ffffff", ei: 0.6, depthWrite: false }} seg={16} cast={false} /> : null}
      {/* a gente */}
      <PawnField list={NAVE} t={last ? tl : t} />
      {/* os três que veem, com o chão aceso e a linha da vista */}
      {t >= C5 && t < T.tercero ? SEE.map((p, i) => { const k = seeK(t, i), head: V3 = [p[0], 2.3, p[2]];
        return <G key={i}>
          <Person p={p} yaw={yawTo(p, FRAME_C)} pose={k > 0.5 ? lookUp(t, i) : idle(t + i)} t={t + i} c={folk(20 + i * 3)} sc={1.2} />
          {k > 0 ? <Cyl rt={0.75} h={0.05} p={[p[0], 0.06, p[2]]} c="#3cff6a" o={{ emissive: "#3cff6a", ei: 0.8 }} seg={24} cast={false} /> : null}
          {k > 0 ? <Pipe a={[FRAME_C[0], FRAME_C[1], FRAME_C[2] + 0.3]} b={[lerp(FRAME_C[0], head[0], k), lerp(FRAME_C[1], head[1], k), lerp(FRAME_C[2] + 0.3, head[2], k)]} rad={0.09} c="#fff27a" o={{ emissive: "#fff27a", ei: 1.0 }} seg={6} cast={false} /> : null}
        </G>; }) : null}
      {/* quadro zero / último plano: a mulher e quem está em volta dela */}
      <Person p={FZ_W} yaw={FZ_YAW} pose={tipPose(last ? tl : t)} t={last ? tl : t} c={WOMAN} sc={FZ_SC} />
      {FZ_NEAR.map((n, i) => { const p = fzAt(n.d, n.r), tt = last ? tl : t, dir = [FZ_F[0] * n.away - FZ_R[0], FZ_F[2] * n.away - FZ_R[2]]; return <Person key={i} p={p} yaw={Math.atan2(dir[0], dir[1])} pose={idle(tt + i * 0.7)} t={tt + i} c={folk(n.ci)} sc={n.sc} />; })}
    </G>
  );
};

// ================================================================ o mundo
export const SKY: Record<Isl, [string, string, string]> = {
  I: ["#f2e2c8", "#f6e8d2", "#f8eedc"], P: ["#4aa3e8", "#9bd0f5", "#e6f6fb"], O: ["#5aaeea", "#a8d8f5", "#f2f6f0"], X: ["#6ab4ec", "#b2dcf6", "#e8f4f8"],
};
export const GuadalupeWorld: React.FC<{ t: number }> = ({ t }) => {
  const s = sceneAt(t), tl = tlOf(t), sk = SKY[s];
  return (
    <G>
      <SkyG a={sk[0]} b={sk[1]} c={sk[2]} />
      <G p={ISL[s]}>
        {s === "I" ? <Nave t={t} tl={tl} /> : null}
        {s === "P" ? <Plaza t={t} /> : null}
        {s === "O" ? <OldInside t={t} /> : null}
        {s === "X" ? <Section t={t} /> : null}
      </G>
    </G>
  );
};
export const World = GuadalupeWorld;
void C6; void clamp;
