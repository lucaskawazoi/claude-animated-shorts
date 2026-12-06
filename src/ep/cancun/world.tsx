// Mundo do E30: Cancún de brinquedo, Caribe dos anos 60. Cenários (só o do plano atual é desenhado):
// B = a praia do caseiro (quadro zero e último plano), K = a sala da computadora, P = as praias que o equipe revisa (3 variantes),
// V = o cofre e o avião, U = a praia feia, M = o mapa da costa na mesa, A = o vilarejo, R = o terraço (a nota que se parte),
// I = a ilha em forma de 7 com a terra firme (ilhas redondas, ponte, camino, pista, hotéis, cidade).
// Tudo é função de t (sem estado); todo tempo vem de T (find/endOf). O gesto do quadro zero usa `tl = last ? t - LAST_T - DT : t`.
import React, { useMemo } from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Palms } from "../../toy/scenery";
import { COSTUMES, Worker } from "../../toy/worker";
import type { Costume, Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, NBLK, NHOT, T, TBLK, THOT, T_OFF_CLIMA } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
export const ISL: Record<string, V3> = { B: [0, 0, 0], K: [300, 0, 0], P: [600, 0, 0], V: [-300, 0, 0], U: [-600, 0, 0], M: [0, 0, 300], A: [300, 0, 300], R: [600, 0, 300], I: [0, 0, -600] };
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.28) => (t < a ? 0 : Math.min(1.12, outBack(prog(t, a, a + d))));

// ---------------------------------------------------------------- qual cenário está no ar
export const lastOf = (t: number) => t >= T.con;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export type Isl = "B" | "K" | "P" | "V" | "U" | "M" | "A" | "R" | "I";
export const sceneAt = (t: number): Isl => {
  if (t < T.bueno || t >= T.con) return "B";
  if (t < T.datos) return "K";
  if (t < C2) return "P";
  if (t < T.pero) return "V";
  if (t < T.que) return "U";
  if (t < T.tercero) return "M";
  if (t < T.porque2) return "A";
  if (t < T.otras) return "R";
  return "I";
};
export const beachVar = (t: number) => (t < T.dos ? 0 : t < T.unaPor ? 1 : 2);

// ---------------------------------------------------------------- roupas (o lenço vermelho só no obreiro do canal)
export const CARETAKER: Costume = { skin: "#a8714a", top: "#e6e0cf", bottom: "#857865", hat: "none", hatC: "#000", hair: "#16100c", boot: "#a8714a", sleeves: true, scarf: "#e6e0cf" };
export const GUIDE: Costume = { ...COSTUMES.worker, hat: "none", hair: "#22160e" }; // o obreiro do canal (lenço vermelho padrão), sem capacete fora da obra
export const BUILDER: Costume = COSTUMES.worker; // com capacete na obra
const SUITC = ["#3b4258", "#4a4f5e", "#2f3a4f"], TIEC = ["#2f6fb0", "#c8a030", "#3a8a5a"];
export const SUIT = (i: number): Costume => ({ skin: ["#e2b58c", "#d39a6c", "#c98a5b"][i % 3], top: SUITC[i % 3], bottom: SUITC[i % 3], hat: "none", hatC: "#000", hair: ["#2a1a12", "#5a4a3a", "#14100e"][i % 3], boot: "#1d1d26", sleeves: true, tie: TIEC[i % 3], scarf: "#f4f4f4" });
export const TOURIST: Costume = { skin: "#f2c6a0", top: "#ff6fa5", bottom: "#f0d9a0", hat: "cap", hatC: "#ffffff", boot: "#ffffff", sleeves: false, scarf: "#ff6fa5" };
export const WAITER: Costume = { skin: "#b9784b", top: "#ffffff", bottom: "#23252e", hat: "none", hatC: "#000", hair: "#14100e", boot: "#1a1a1a", sleeves: true, tie: "#1a1a1a", scarf: "#ffffff" };
export const MASON: Costume = { skin: "#a8673f", top: "#5f8fc0", bottom: "#6a5a48", hat: "cap", hatC: "#e8e0c8", boot: "#4a3a2a", sleeves: true, scarf: "#5f8fc0" };
const VILC: Costume[] = [
  { skin: "#a8673f", top: "#f0e6d0", bottom: "#6a5a48", hat: "none", hatC: "#000", hair: "#14100e", boot: "#a8673f", sleeves: true, scarf: "#f0e6d0" },
  { skin: "#b9784b", top: "#5fb8a8", bottom: "#5fb8a8", kilt: "#5fb8a8", kiltLen: 0.75, flare: 0.5, hat: "none", hatC: "#000", hair: "#14100e", braid: true, boot: "#6a4a2a", sleeves: true, female: true, scarf: "#ffffff" },
  { skin: "#9a5f3a", top: "#e8c060", bottom: "#4a4f63", hat: "cap", hatC: "#7a5a3a", boot: "#9a5f3a", sleeves: true, scarf: "#e8c060" },
  { skin: "#b07a52", top: "#ef8aa0", bottom: "#ef8aa0", kilt: "#ef8aa0", kiltLen: 0.75, flare: 0.5, hat: "none", hatC: "#000", hair: "#1c1410", bun: true, boot: "#6a4a2a", sleeves: true, female: true, scarf: "#ffffff" },
  { skin: "#a8714a", top: "#9fc4e8", bottom: "#5a4a3a", hat: "none", hatC: "#000", hair: "#16100c", boot: "#a8714a", sleeves: true, scarf: "#9fc4e8" },
];

// ---------------------------------------------------------------- poses e mãos
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
export const idle = (tl: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(tl * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(tl * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(tl * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(tl * 5.2)) });
const walk = (t: number): Pose => ({ l: A_(0.5 * Math.sin(t * 8), -0.1), r: A_(-0.5 * Math.sin(t * 8), 0.1), hx: 0, hy: 0, hz: 0, lean: 0.05, hop: 0.08 * Math.abs(Math.sin(t * 8)) });
const point = (t: number): Pose => ({ l: A_(0.05, -0.12), r: A_(-1.45 + Math.sin(t * 5) * 0.05, 0.28, -0.1), hx: 0, hy: -0.2, hz: 0, lean: 0.05, hop: 0 });
const shrug = (t: number): Pose => ({ l: A_(-0.35, -0.9, -1.3), r: A_(-0.35, 0.9, -1.3), hx: -0.12, hy: 0, hz: 0.12 * Math.sin(t * 4), lean: -0.03, hop: 0.02 * Math.abs(Math.sin(t * 6)) });
const holdR = (t: number): Pose => ({ ...idle(t), r: A_(-0.95, 0.15, -0.9) });
const tapeHold = (t: number, side: 1 | -1): Pose => side === 1 ? { ...walk(t), r: A_(-0.7, 0.35, -0.2) } : { ...walk(t), l: A_(-0.7, -0.35, -0.2) };
const crossed = (t: number, ph = 0): Pose => ({ l: A_(-0.85, -0.25, -1.75), r: A_(-0.85, 0.25, -1.75), hx: 0.05 * Math.sin(t * 1.3 + ph), hy: 0.25 * Math.sin(t * 0.9 + ph), hz: 0, lean: 0, hop: 0 });
const cheer = (t: number): Pose => ({ l: A_(0, -2.7 + Math.sin(t * 5) * 0.15, 0), r: A_(0, 2.7 - Math.sin(t * 5) * 0.15, 0), hx: -0.2, hy: 0, hz: 0, lean: 0, hop: 0.15 * Math.abs(Math.sin(t * 6.5)) });
const reach = (t: number): Pose => ({ ...idle(t, -0.2), r: A_(-1.6, 0.3, -0.2), l: A_(-1.6, -0.3, -0.2) });
const TUG = 1.5; // período do puxão do coco (s)
/** o caseiro puxa o coco com as duas mãos (gesto periódico: atravessa a emenda do loop) */
export const pullPose = (tl: number): Pose => {
  const s = Math.sin((tl * 2 * PI) / TUG), d = Math.max(0, -s);
  return { l: A_(-1.42 - 0.2 * s, -0.04, -0.28), r: A_(-1.42 - 0.2 * s, 0.04, -0.28), hx: 0.12 + 0.03 * s, hy: 0.15, hz: 0.02 * s, lean: 0.16 + 0.04 * d, hop: 0 };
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
const Star: React.FC<{ p: V3; s: number; c?: string }> = ({ p, s, c = "#fff6c0" }) => <Sph rad={0.1} p={p} sc={Math.max(0.001, s)} c={c} o={{ emissive: c, ei: 1.6 }} cast={false} ws={5} hs={4} />;
const Burst: React.FC<{ t: number; a: number; p: V3; n?: number; r?: number; len?: number; c?: string; sz?: number }> = ({ t, a, p, n = 12, r = 1.4, len = 0.8, c = "#fff0a0", sz = 1.4 }) => {
  const u = (t - a) / len; if (u <= 0 || u >= 1) return null;
  return <G p={p}>{Array.from({ length: n }, (_, i) => { const an = (i / n) * PI * 2 + rnd(i) * 0.4, rr = r * (0.4 + 0.6 * rnd(i + 5)) * u; return <Star key={i} p={[Math.cos(an) * rr, Math.sin(an) * rr * 0.9, 0.2]} s={sz * (1 - u) * (0.6 + 0.6 * rnd(i + 2))} c={c} />; })}</G>;
};
const Person: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; c: Costume; sc?: number; must?: boolean }> = ({ p, yaw, pose, t, c, sc = 1.25, must = false }) => <Worker p={p} yaw={yaw} pose={pose} t={t} scale={sc} c={c} mustache={must} />;

// ---------------------------------------------------------------- céu, areia, mar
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
/** espuma espalhada no mar: sem textura no mar a régua não vê a câmera se mexer */
const Whitecaps: React.FC<{ x: [number, number]; z: [number, number]; n: number; seed?: number; y?: number; s?: number; c?: string }> = ({ x, z, n, seed = 0, y = 0.04, s = 1, c = "#effcff" }) => {
  const m = useMemo(() => {
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.04, 0.18), mat(c, { emissive: "#d8f6ff", ei: 0.25 }), n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const k = i * 3 + seed; o.position.set(lerp(x[0], x[1], rnd(k + 1)), y, lerp(z[0], z[1], rnd(k + 2))); o.rotation.y = (rnd(k + 3) - 0.5) * 0.5; o.scale.setScalar(s * lerp(0.5, 1.8, rnd(i + 7 + seed))); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    im.castShadow = false; im.receiveShadow = false; return im;
  }, [x[0], x[1], z[0], z[1], n, seed, y, s, c]);
  return <primitive object={m} />;
};
/** praia genérica: areia na frente, linha de espuma na beira (z = shore), mar até o horizonte */
const Shore: React.FC<{ t: number; shore: number; sand: string; near: string; far: string; foam?: string; w?: number }> = ({ t, shore, sand, near, far, foam = "#ffffff", w = 400 }) => {
  const sw = 0.25 * Math.sin(t * 1.6);
  return (
    <G>
      <Box s={[w, 0.4, 60]} p={[0, -0.2, shore + 30]} c={sand} o={{ rough: 1 }} />
      <Box s={[w, 0.02, 1.6]} p={[0, 0.005, shore + 0.6 + sw * 0.4]} c={near} o={{ opacity: 0.55, rough: 0.3 }} cast={false} />
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.02, shore - 10]} material={mat(near, { rough: 0.3 })}><planeGeometry args={[w, 20]} /></mesh>
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.03, shore - 420]} material={mat(far, { rough: 0.3 })}><planeGeometry args={[1600, 800]} /></mesh>
      <Box s={[w, 0.06, 0.32]} p={[0, 0.03, shore + 0.15 + sw]} c={foam} o={{ emissive: "#ffffff", ei: 0.2 }} cast={false} />
      <Box s={[w, 0.05, 0.18]} p={[0, 0.03, shore - 1.4 - sw * 0.6]} c={foam} o={{ opacity: 0.8 }} cast={false} />
      <Whitecaps x={[-60, 60]} z={[shore - 60, shore - 3]} n={260} seed={3} y={0.02} s={1.1} />
    </G>
  );
};

// ================================================================ B: a praia do caseiro (quadro zero e último plano)
export const FZ_MAN: V3 = [0.5, 0, 0.0], FZ_YAW = -1.12, FZ_SC = 1.3;
const restHands = () => { const ps = pullPose(TUG / 2); return mid(handOf(FZ_MAN, FZ_YAW, FZ_SC, ps, 1), handOf(FZ_MAN, FZ_YAW, FZ_SC, ps, -1)); };
export const NUT_REST: V3 = restHands();
export const ANCHOR: V3 = [NUT_REST[0] - 0.4, NUT_REST[1] + 0.12, NUT_REST[2] - 0.22]; // cacho ao lado das mãos, longe do rosto
/** palmeira inclinada: tronco que sai da areia à esquerda e se inclina para fora do quadro; folhas só para trás/fora (o terço de cima fica só céu) */
const LeanPalm: React.FC<{ t: number; base: V3; top: V3 }> = ({ t, base, top }) => {
  const n = 7;
  return (
    <G>
      {Array.from({ length: n }, (_, k) => { const a: V3 = [lerp(base[0], top[0], k / n), lerp(base[1], top[1], k / n), lerp(base[2], top[2], k / n)], b: V3 = [lerp(base[0], top[0], (k + 1) / n), lerp(base[1], top[1], (k + 1) / n), lerp(base[2], top[2], (k + 1) / n)]; return <Pipe key={k} a={a} b={b} rad={0.2 - k * 0.012} c={k % 2 ? "#9a7450" : "#86603e"} seg={8} />; })}
      {Array.from({ length: n }, (_, k) => <Cyl key={k} rt={0.215 - k * 0.012} h={0.05} p={[lerp(base[0], top[0], (k + 0.5) / n), lerp(base[1], top[1], (k + 0.5) / n), lerp(base[2], top[2], (k + 0.5) / n)]} r={[0, 0, Math.atan2(base[0] - top[0], top[1] - base[1])]} c="#6e4c30" seg={8} cast={false} />)}
      <G p={top}>
        {[2.0, 2.5, 3.0, 3.5, 4.0, 4.6].map((a, k) => { const sw = 0.08 * Math.sin(t * 2.0 + k); return <G key={k} r={[0, a, 0]}><Box s={[2.8, 0.06, 0.62]} p={[1.3, -0.15, 0]} r={[0, 0, -0.32 + sw]} c={k % 2 ? "#3c9a2c" : "#4fb236"} o={{ flat: true }} /></G>; })}
      </G>
    </G>
  );
};
const Basket: React.FC<{ p: V3; n?: number }> = ({ p, n = 2 }) => (
  <G p={p}>
    <Cyl rt={0.44} rb={0.34} h={0.52} p={[0, 0.26, 0]} c="#b8894e" seg={14} o={{ rough: 1 }} />
    {[0.1, 0.22, 0.34, 0.46].map((y, i) => <Cyl key={i} rt={0.35 + y * 0.18 + 0.012} h={0.035} p={[0, y, 0]} c={i % 2 ? "#8a6236" : "#d0a466"} seg={14} cast={false} />)}
    <Cyl rt={0.455} h={0.06} p={[0, 0.52, 0]} c="#7a5430" seg={14} cast={false} />
    {Array.from({ length: n }, (_, i) => <Sph key={i} rad={0.2} p={[i ? 0.12 : -0.12, 0.5, i ? -0.06 : 0.08]} sc={[1, 0.9, 1.1]} c="#6fae3a" ws={10} hs={8} cast={false} />)}
  </G>
);
const Coconut: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#5f9e30" }) => <Sph rad={0.16 * s} p={p} sc={[1, 0.9, 1.12]} c={c} ws={10} hs={8} />;
const BeachB: React.FC<{ t: number; tl: number }> = ({ t, tl }) => {
  const ps = pullPose(tl), hr = handOf(FZ_MAN, FZ_YAW, FZ_SC, ps, 1), hl = handOf(FZ_MAN, FZ_YAW, FZ_SC, ps, -1), nut: V3 = mid(hr, hl);
  const base: V3 = [-0.45, 0, -0.35], top: V3 = [-2.2, 5.0, -0.1]; // sai da areia à esquerda e cruza a borda esquerda abaixo do terço de cima
  void t;
  return (
    <G>
      <Shore t={tl} shore={-7.3} sand="#f4eedf" near="#4fd8cf" far="#22aed0" />
      {/* marcas na areia */}
      {Array.from({ length: 26 }, (_, i) => <Sph key={i} rad={0.12} p={[(rnd(i) - 0.5) * 8, 0.0, 2 - rnd(i + 9) * 8]} sc={[1.6, 0.12, 1]} c="#e6dcc6" cast={false} ws={6} hs={3} />)}
      <LeanPalm t={tl} base={base} top={top} />
      {/* o cacho de cocos e o coco que ele puxa (o talo estica até o cacho) */}
      {[[0.0, 0.0, 0.0], [-0.22, 0.08, 0.12], [0.1, 0.14, -0.2], [-0.2, -0.1, -0.16], [0.2, 0.04, 0.1], [-0.05, 0.2, 0.18]].map((o, i) => <Coconut key={i} p={[ANCHOR[0] + o[0], ANCHOR[1] + o[1], ANCHOR[2] + o[2]]} />)}
      <Pipe a={ANCHOR} b={nut} rad={0.035} c="#a0783a" seg={5} cast={false} />
      <Coconut p={nut} s={1.15} />
      <Person p={FZ_MAN} yaw={FZ_YAW} pose={ps} t={tl} c={CARETAKER} sc={FZ_SC} />
      <G p={[-0.5, 0, 0.95]} sc={0.8}><Basket p={[0, 0, 0]} /></G>
      <Coconut p={[-1.15, 0.14, 1.35]} /><Coconut p={[-0.85, 0.14, 1.75]} /><Coconut p={[-1.45, 0.14, 1.9]} />
    </G>
  );
};

// ================================================================ K: a sala da computadora
const Reel: React.FC<{ p: V3; t: number; sp: number }> = ({ p, t, sp }) => (
  <G p={p} r={[0, 0, t * sp]}>
    <Cyl rt={0.42} h={0.06} r={[PI / 2, 0, 0]} c="#2a2c34" seg={20} />
    <Cyl rt={0.3} h={0.07} r={[PI / 2, 0, 0]} c="#6a4a30" seg={20} cast={false} />
    {[0, 1, 2].map((k) => <Box key={k} s={[0.06, 0.62, 0.08]} r={[0, 0, (k * PI) / 3]} c="#d8d8dc" cast={false} />)}
    <Cyl rt={0.07} h={0.1} r={[PI / 2, 0, 0]} c="#d8d8dc" seg={10} cast={false} />
  </G>
);
export const CARD_AT = (t: number): V3 => { const u = ease(t, T.compu2 - 0.1, T.compu2 + 0.7), v = prog(t, C1, T.datos); return [0.2, 1.32, -0.55 + 0.9 * u + 0.25 * v]; };
const Computer: React.FC<{ t: number }> = ({ t }) => {
  const card = CARD_AT(t), run = t >= T.bueno ? 1 : 0;
  return (
    <G>
      <Box s={[30, 0.4, 20]} p={[0, -0.2, 0]} c="#e4dfd0" />
      {Array.from({ length: 8 }, (_, i) => Array.from({ length: 5 }, (_, j) => (i + j) % 2 ? null : <Box key={i * 9 + j} s={[1.5, 0.02, 1.5]} p={[-5.25 + i * 1.5, 0.01, -2.25 + j * 1.5]} c="#c9c0a8" cast={false} />))}
      <Box s={[30, 8, 0.3]} p={[0, 4, -4.2]} c="#8fcfb8" />
      <Box s={[30, 0.8, 0.1]} p={[0, 0.4, -4.0]} c="#5f9f88" cast={false} />
      <Box s={[0.3, 8, 20]} p={[-7.5, 4, 0]} c="#f2c45a" /><Box s={[0.3, 8, 20]} p={[7.5, 4, 0]} c="#f2c45a" />
      <Quad w={2.4} h={1.6} p={[-4.6, 4.8, -4.03]} c="#fff6d8" o={{ emissive: "#fff0c0", ei: 0.8 }} />
      {/* armários com fitas */}
      {[-4.4, -2.2, 0.0, 2.2, 4.4].map((x, i) => (
        <G key={i} p={[x, 0, -3.2]}>
          <Box s={[2.0, 3.8, 1.3]} p={[0, 1.9, 0]} c={i % 2 ? "#e9e2cf" : "#d9d3c2"} />
          <Box s={[2.02, 0.25, 1.32]} p={[0, 3.7, 0]} c="#4a6fa0" cast={false} />
          {i !== 2 ? <><Reel p={[-0.48, 2.65, 0.67]} t={t * run} sp={i % 2 ? 6 : -5} /><Reel p={[0.48, 2.65, 0.67]} t={t * run} sp={i % 2 ? -4 : 7} /><Box s={[0.9, 0.04, 0.03]} p={[0, 2.25, 0.69]} c="#3a2a20" cast={false} /></> : null}
          {Array.from({ length: 12 }, (_, k) => { const on = rnd(Math.floor(t * 7) * 13 + k + i * 31) > 0.45; return <Sph key={k} rad={0.06} p={[-0.6 + (k % 6) * 0.24, 1.55 + Math.floor(k / 6) * 0.22, 0.66]} c={on ? ["#ff4a3a", "#ffd400", "#5cff7a"][k % 3] : "#5a5a5a"} o={on ? { emissive: ["#ff4a3a", "#ffd400", "#5cff7a"][k % 3], ei: 1.4 } : {}} cast={false} ws={6} hs={4} />; })}
          <Box s={[1.4, 0.5, 0.04]} p={[0, 0.7, 0.66]} c="#b8b2a2" cast={false} />
        </G>
      ))}
      {/* console com a leitora de cartões */}
      <Box s={[3.4, 1.1, 1.4]} p={[0.2, 0.55, -0.9]} c="#d6cfbd" />
      <Box s={[3.5, 0.12, 1.5]} p={[0.2, 1.16, -0.9]} c="#4a6fa0" />
      <Box s={[1.2, 0.18, 0.8]} p={[0.2, 1.3, -0.9]} c="#2a2c34" />
      <Box s={[1.0, 0.04, 0.1]} p={[0.2, 1.36, -0.5]} c="#101014" cast={false} />
      <Box s={[0.5, 0.35, 0.5]} p={[1.5, 1.4, -1.0]} c="#c9c3b0" />
      {/* o cartão perfurado */}
      <G p={card} vis={t >= T.compu2 - 0.1}>
        <Box s={[0.95, 0.02, 0.48]} c="#f4e6b8" cast={false} />
        {Array.from({ length: 24 }, (_, k) => rnd(k * 7 + 3) > 0.4 ? <Box key={k} s={[0.05, 0.025, 0.08]} p={[-0.4 + (k % 12) * 0.073, 0.004, -0.12 + Math.floor(k / 12) * 0.18]} c="#5a4a30" cast={false} /> : null)}
        <Box s={[0.12, 0.022, 0.48]} p={[-0.43, 0.001, 0]} c="#e0c070" cast={false} />
      </G>
      {/* pilha de cartões já lidos */}
      {Array.from({ length: 5 }, (_, k) => <Box key={k} s={[0.95, 0.02, 0.48]} p={[-1.1, 1.24 + k * 0.025, -0.9]} r={[0, 0.05 * Math.sin(k * 3), 0]} c="#f4e6b8" cast={false} />)}
    </G>
  );
};

// ================================================================ P: as praias que o equipe revisa
const Clipboard: React.FC<{ hand: V3 }> = ({ hand }) => <G p={[hand[0], hand[1] - 0.05, hand[2] + 0.1]} r={[-0.6, 0, 0]}><Box s={[0.42, 0.55, 0.04]} c="#a8743c" /><Box s={[0.34, 0.42, 0.045]} p={[0, -0.03, 0.005]} c="#ffffff" cast={false} /><Box s={[0.16, 0.06, 0.06]} p={[0, 0.27, 0.01]} c="#c0c4ca" cast={false} /></G>;
const Tape: React.FC<{ a: V3; b: V3 }> = ({ a, b }) => (
  <G>
    <Pipe a={a} b={b} rad={0.03} c="#ffd400" seg={4} cast={false} />
    <G p={a}><Box s={[0.22, 0.22, 0.12]} c="#e0262b" /></G>
  </G>
);
export type Team = { p: V3[]; yaw: number[]; pose: Pose[] };
/** o equipe: 0 = obreiro do canal (guia), 1..3 = bonecos de terno */
export const teamAt = (t: number): Team => {
  const v = beachVar(t);
  if (v === 0) { const u = prog(t, T.datos - 0.2, T.dos), x = lerp(-2.2, 0.4, u);
    return { p: [[x + 1.3, 0, 0.5], [x, 0, 0.0], [x - 1.0, 0, 0.9], [x - 2.4, 0, 0.9]], yaw: [PI / 2 - 0.25, PI / 2 + 0.25, PI / 2, PI / 2], pose: [point(t), { ...holdR(t), l: walk(t).l, hop: walk(t).hop }, tapeHold(t + 0.3, 1), tapeHold(t + 0.6, -1)] }; }
  if (v === 1) { const u = ease(t, T.dos, T.dos + 0.6);
    return { p: [[1.4, 0, 1.6], [2.6, 0, 0.2], [-1.8, 0, -0.4], [0.9, 0, -0.9]], yaw: [1.2, 1.5, PI / 2, -PI / 2], pose: [holdR(t), point(t + 1), { ...idle(t, 0.4), r: A_(-0.6, 0.2, -0.3), lean: 0.35 }, { ...idle(t, 0.4), l: A_(-0.6, -0.2, -0.3), lean: lerp(0, 0.35, u) }] }; }
  const sh = t >= T.para && t < T.porque + 0.3;
  return { p: [[0.6, 0, 0.2], [-1.0, 0, 1.0], [-2.0, 0, 0.6], [-2.9, 0, 1.6]], yaw: [sh ? PI - 0.15 : PI / 2 + 0.6, PI - 0.5, PI - 0.4, PI - 0.6], pose: [sh ? shrug(t) : point(t), holdR(t), idle(t + 0.4), idle(t + 0.8, 0.2)] };
};
export const FLAGS: V3[] = [[1.6, 0, 1.6], [3.4, 0, 2.6], [5.2, 0, 3.4], [7.0, 0, 4.2]];
const Rocks: React.FC<{ list: [number, number, number][] }> = ({ list }) => <G>{list.map(([x, z, s], i) => <Sph key={i} rad={s} p={[x, s * 0.35, z]} sc={[1.2, 0.75, 1]} c={i % 2 ? "#8a7a68" : "#a08c74"} ws={7} hs={5} o={{ flat: true }} />)}</G>;
const Beaches: React.FC<{ t: number }> = ({ t }) => {
  const v = beachVar(t), tm = teamAt(t);
  const hd = (i: number, side: 1 | -1) => handOf(tm.p[i], tm.yaw[i], 1.25, tm.pose[i], side);
  const team = tm.p.map((p, i) => <Person key={i} p={p} yaw={tm.yaw[i]} pose={tm.pose[i]} t={t + i * 0.3} c={i === 0 ? GUIDE : SUIT(i - 1)} must={i === 0} />);
  if (v === 0) return ( // praia 1: areia branca e coqueiros; câmera de frente, o grupo anda para a direita
    <G>
      <Shore t={t} shore={-6} sand="#f6efd9" near="#46d4cc" far="#1fa6cf" />
      <Palms spots={[[-6.5, 0, -2.5], [5.5, 0, -3.0], [8.5, 0, -1.0], [-9, 0, -4]]} t={t} />
      {team}<Clipboard hand={hd(1, 1)} /><Tape a={hd(2, 1)} b={hd(3, -1)} />
    </G>
  );
  if (v === 1) return ( // praia 2: pedras e falésia; câmera do leste olhando para oeste, a trena esticada na areia
    <G>
      <Shore t={t} shore={-5} sand="#e8d3a6" near="#3fc0c8" far="#1b8fc0" />
      <Rocks list={[[-3, -3.5, 0.9], [-1.8, -4.2, 0.6], [2.5, -3.6, 1.1], [-5, -1.5, 0.8], [-4.5, 3, 0.6], [5.5, 3.5, 0.7]]} />
      <Box s={[6, 7, 14]} p={[-11, 3.5, -1]} c="#c28a5a" o={{ flat: true }} /><Box s={[6.2, 0.6, 14.2]} p={[-11, 7.1, -1]} c="#5fa03a" />
      {Array.from({ length: 5 }, (_, i) => <Box key={i} s={[6.05, 0.25, 14.05]} p={[-11, 1 + i * 1.3, -1]} c="#b07a4a" cast={false} />)}
      {team}<Clipboard hand={hd(0, 1)} /><Tape a={hd(2, 1)} b={hd(3, -1)} />
    </G>
  );
  return ( // praia 3: dunas com capim; câmera do lado do mar olhando para a terra, bandeirinhas uma por uma
    <G>
      <Shore t={t} shore={-4} sand="#f3e2b4" near="#4cd6c4" far="#24a8cc" />
      {[[-7, 7, 2.4], [-2.5, 8.5, 2.0], [3, 9, 2.4], [8, 7.5, 2.6], [-10, 5, 2.0]].map(([x, z, r], i) => <Sph key={i} rad={r} p={[x, -r * 0.3, z]} sc={[1.8, 1, 1.2]} c={i % 2 ? "#ecd49a" : "#f2dcaa"} ws={14} hs={8} />)}
      {Array.from({ length: 30 }, (_, i) => <Cone key={i} rad={0.12} h={0.6} p={[-10 + rnd(i) * 20, 0.8 + rnd(i + 3) * 0.9, 6 + rnd(i + 5) * 3]} c="#7ab040" seg={3} cast={false} />)}
      <Palms spots={[[-6, 0, 4.5], [6.5, 0, 5.5]]} t={t} />
      {FLAGS.map((f, i) => { const g = grow(t, T.unaPor + 0.05 + i * 0.22, 0.25); if (g <= 0) return null; return <G key={i} p={f} sc={g}><Box s={[0.08, 1.6, 0.08]} p={[0, 0.8, 0]} c="#ffffff" /><Box s={[0.7, 0.45, 0.04]} p={[0.36, 1.35, 0]} r={[0, 0.2 * Math.sin(t * 6 + i), 0]} c={["#ffd400", "#2fb3ae", "#ff8a2a", "#9b5fc0"][i]} /></G>; })}
      {team}<Clipboard hand={hd(1, 1)} />
    </G>
  );
};

// ================================================================ V: o cofre e o avião
export const VAULT: V3 = [-2.2, 0, 0.0];
export const Plane: React.FC<{ p: V3; yaw: number; s?: number; pitch?: number; roll?: number; gear?: boolean }> = ({ p, yaw, s = 1, pitch = 0, roll = 0, gear = false }) => (
  <G p={p} r={[0, yaw, 0]} sc={s}>
    <G r={[pitch, 0, roll]}>
      <Cyl rt={0.42} rb={0.42} h={4.2} r={[PI / 2, 0, 0]} c="#ffffff" seg={14} />
      <Sph rad={0.42} p={[0, 0, 2.1]} sc={[1, 1, 1.5]} c="#ffffff" ws={14} hs={10} />
      <Cone rad={0.42} h={1.2} seg={14} p={[0, 0.08, -2.7]} r={[-PI / 2, 0, 0]} c="#ffffff" />
      <Box s={[0.86, 0.12, 4.0]} p={[0, -0.05, 0]} c="#2f80ed" cast={false} />
      <Box s={[5.0, 0.1, 1.0]} p={[0, -0.12, 0.2]} c="#e8edf2" />
      <Box s={[1.8, 0.08, 0.6]} p={[0, 0.15, -2.75]} c="#e8edf2" />
      <Box s={[0.08, 0.9, 0.7]} p={[0, 0.6, -2.8]} c="#e0262b" />
      {Array.from({ length: 6 }, (_, k) => <Box key={k} s={[0.86, 0.13, 0.18]} p={[0, 0.18, 1.4 - k * 0.5]} c="#3a4a5a" cast={false} />)}
      <Box s={[0.6, 0.2, 0.3]} p={[0, 0.2, 2.45]} c="#3a4a5a" cast={false} />
      {gear ? [-0.9, 0.9].map((x) => <G key={x}><Box s={[0.08, 0.5, 0.08]} p={[x, -0.4, 0.3]} c="#555" /><Cyl rt={0.16} h={0.12} p={[x, -0.66, 0.3]} r={[0, 0, PI / 2]} c="#222" seg={10} /></G>) : null}
    </G>
  </G>
);
const Bill: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <G p={p} r={r} sc={s}><Box s={[0.6, 0.025, 0.3]} c="#8ccf86" cast={false} /><Box s={[0.42, 0.03, 0.18]} c="#4f9a4f" cast={false} /><Cyl rt={0.07} h={0.035} c="#d8f0c8" seg={10} cast={false} /></G>;
const PLANE_V: V3 = [5.8, 1.15, -5.3]; // asa em x 5,3–6,3: a escada fica na porta da frente, longe da asa
export const STAIR: V3 = [4.0, 0, -3.1]; // pé da escada; degrau k: topo em y = 0.29 + 0.28k, z = −0.3k
export const TOURIST_V = (t: number): { p: V3; yaw: number; pose: Pose } => {
  const a = T.yLos, d = prog(t, a, a + 1.1), kk = Math.max(0, 3 - Math.floor(d * 4)); // degraus 3→0 (pisa em cada um)
  if (t < a + 1.1) return { p: [STAIR[0], 0.29 + 0.28 * kk + 0.02 * Math.abs(Math.sin(t * 9)), STAIR[2] - 0.3 * kk], yaw: 0.0, pose: walk(t) };
  const u = ease(t, a + 1.1, T.traen + 0.1), p: V3 = [lerp(STAIR[0], 0.8, u), 0, lerp(STAIR[2] + 0.6, -1.6, u)];
  return { p, yaw: t < T.traen ? -0.9 : -1.2, pose: t < T.traen ? walk(t) : { ...idle(t), r: A_(-1.6, 0.4, -0.3), l: A_(-1.3, -0.4, -0.3) } };
};
const NB = 7;
const billAt = (t: number, i: number, from: V3): { p: V3; vis: boolean; r: V3 } => {
  const a = T.traen + 0.05 + i * 0.16, u = prog(t, a, a + 0.7); if (t < a) return { p: from, vis: false, r: [0, 0, 0] };
  const to: V3 = [VAULT[0] + 0.3 * Math.sin(i * 1.7), 0.72 + 0.04 * i, VAULT[2] + 0.82];
  if (u >= 1) return { p: to, vis: true, r: [0, i, 0] };
  return { p: [lerp(from[0], to[0], u), lerp(from[1], to[1], u) + 2.2 * Math.sin(u * PI), lerp(from[2], to[2], u)], vis: true, r: [u * 8 + i, u * 3, u * 5] };
};
const Vault: React.FC<{ t: number }> = ({ t }) => {
  const op = ease(t, C2 + 0.05, C2 + 0.65), web = 1 - prog(t, T.traen + 0.6, T.traen + 0.9);
  const tv = TOURIST_V(t), hand = handOf(tv.p, tv.yaw, 1.25, tv.pose, 1);
  const filled = clamp((t - T.traen - 0.5) / 1.2);
  return (
    <G>
      <Box s={[60, 0.4, 40]} p={[0, -0.2, 0]} c="#9fd27a" o={{ rough: 1 }} />
      <Box s={[60, 0.03, 4]} p={[0, 0.02, -5.2]} c="#6a6e74" cast={false} />
      {Array.from({ length: 12 }, (_, i) => <Box key={i} s={[1.4, 0.04, 0.2]} p={[-12 + i * 2.4, 0.04, -5.2]} c="#ffffff" cast={false} />)}
      <Palms spots={[[-8, 0, -9], [9, 0, -9.5], [-11, 0, -2], [11, 0, -1]]} t={t} />
      <Plane p={PLANE_V} yaw={-PI / 2} s={1.1} gear />
      {/* escadinha do avião */}
      <G p={STAIR}>{Array.from({ length: 5 }, (_, k) => <Box key={k} s={[0.9, 0.08, 0.32]} p={[0, 0.25 + k * 0.28, -k * 0.3]} c="#e8e8ec" />)}{[-0.46, 0.46].map((x) => <Box key={x} s={[0.06, 0.06, 1.9]} p={[x, 0.95, -0.6]} r={[0.75, 0, 0]} c="#8d949c" />)}{[-0.46, 0.46].map((x) => <Box key={x} s={[0.08, 1.5, 0.08]} p={[x, 0.6, -1.2]} c="#8d949c" />)}</G>
      {/* o cofre */}
      <G p={VAULT}>
        <Box s={[2.4, 0.3, 2.0]} p={[0, 0.15, 0]} c="#7a7f86" />
        <Box s={[2.0, 2.0, 1.6]} p={[0, 1.3, -0.1]} c="#56636f" o={{ metal: 0.4, rough: 0.5 }} />
        <Box s={[1.5, 1.5, 0.1]} p={[0, 1.3, 0.66]} c="#1b2128" cast={false} />
        {/* teia de aranha no canto (some quando entram as notas) */}
        {web > 0 ? <G p={[-0.68, 1.98, 0.74]}>{[0, 0.5, 1.0, 1.5].map((a, k) => <Pipe key={k} a={[0, 0, 0]} b={[Math.cos(-a) * 0.75 * web, Math.sin(-a) * 0.75 * web, 0]} rad={0.028} c="#f4f4f4" seg={3} cast={false} />)}{[0.3, 0.55].map((r, k) => <mesh key={k} position={[0, 0, 0]} rotation={[0, 0, -PI / 2]} material={mat("#f4f4f4")}><torusGeometry args={[r * web, 0.022, 3, 12, PI / 2]} /></mesh>)}</G> : null}
        {/* notas empilhadas */}
        {filled > 0 ? Array.from({ length: 9 }, (_, k) => <Bill key={k} p={[-0.45 + (k % 3) * 0.45, 0.66 + Math.floor(k / 3) * 0.06 * filled, 0.8]} r={[0, k * 0.4, 0]} s={1.3 * filled} />) : null}
        {/* a porta redonda, aberta para a esquerda */}
        <G p={[-0.8, 1.3, 0.72]} r={[0, -op * 1.9, 0]}>
          <Cyl rt={0.75} h={0.18} p={[0.8, 0, 0]} r={[PI / 2, 0, 0]} c="#8d97a2" seg={20} o={{ metal: 0.5, rough: 0.4 }} />
          <Cyl rt={0.22} h={0.24} p={[0.8, 0, 0.05]} r={[PI / 2, 0, 0]} c="#c8a030" seg={12} />
          {[0, 1, 2].map((k) => <Box key={k} s={[0.6, 0.06, 0.06]} p={[0.8, 0, 0.16]} r={[0, 0, (k * PI) / 3 + t * 0.5]} c="#c8a030" cast={false} />)}
        </G>
      </G>
      <Person p={tv.p} yaw={tv.yaw} pose={tv.pose} t={t} c={TOURIST} />
      {Array.from({ length: NB }, (_, i) => { const b = billAt(t, i, hand); return b.vis ? <Bill key={i} p={b.p} r={b.r} s={1.4} /> : null; })}
      {t >= T.yLos && t < T.traen ? <Bill p={[hand[0], hand[1] + 0.1, hand[2]]} s={1.3} /> : null}
    </G>
  );
};

// ================================================================ U: a praia feia
export const TOURIST_U = (t: number): { p: V3; yaw: number; pose: Pose } => {
  const a = T.pero, b = T.cualquier + 0.15, back = T.playa1;
  if (t < b) return { p: [lerp(-3.4, -0.4, prog(t, a - 0.1, b)), 0, 0.6], yaw: PI / 2 - 0.3, pose: walk(t) };
  if (t < back) return { p: [-0.4, 0, 0.6], yaw: lerp(PI / 2 - 0.3, -PI / 2 - 0.4, ease(t, b, b + 0.25)), pose: { ...idle(t, -0.1), r: A_(-0.3, 1.2, -0.6), l: A_(-0.3, -1.2, -0.6) } };
  return { p: [lerp(-0.4, -3.0, prog(t, back, back + 1.6)), 0, 0.6], yaw: -PI / 2 - 0.4, pose: walk(t) };
};
const Ugly: React.FC<{ t: number }> = ({ t }) => {
  const tv = TOURIST_U(t);
  return (
    <G>
      <Shore t={t} shore={-5} sand="#b9b2a2" near="#5f8288" far="#4b6a74" foam="#c8ccc8" />
      <Rocks list={[[-4, -3.0, 1.2], [-2, -4.0, 0.8], [1.5, -3.3, 1.4], [3.8, -2.2, 1.0], [5.5, -4, 1.6], [-6, -1, 1.0], [2.8, 2.4, 0.7], [-5.5, 2.8, 0.5]]} />
      {Array.from({ length: 14 }, (_, i) => <Sph key={i} rad={0.3} p={[-6 + rnd(i) * 12, 0.05, -3.5 + rnd(i + 2) * 5]} sc={[1.6, 0.2, 0.7]} c="#3f5a2a" cast={false} ws={6} hs={4} />)}
      {/* nuvem cinza e chuva */}
      <G p={[0.5, 6.4, -2.0]}><Sph rad={1.6} c="#8a9098" /><Sph rad={1.3} p={[1.6, -0.2, 0.2]} c="#7a8088" /><Sph rad={1.2} p={[-1.6, -0.3, 0]} c="#9aa0a8" /><Sph rad={1.0} p={[3.0, -0.4, -0.2]} c="#8a9098" /></G>
      {Array.from({ length: 26 }, (_, i) => { const u = fract(t * 1.4 + rnd(i)); return <Box key={i} s={[0.04, 0.35, 0.04]} p={[-1.8 + rnd(i + 4) * 5.4, 5.6 - u * 5.6, -2.6 + rnd(i + 8) * 1.4]} c="#cfd8e0" cast={false} />; })}
      <Person p={tv.p} yaw={tv.yaw} pose={tv.pose} t={t} c={TOURIST} />
    </G>
  );
};

// ================================================================ M: o mapa da costa na mesa
export const BOARD_Y = 1.25;
const MK: { p: [number, number]; off: number }[] = [
  { p: [-4.4, -3.0], off: T_OFF_CLIMA[2] }, { p: [-3.7, -1.0], off: T_OFF_CLIMA[0] }, { p: [-2.4, 1.3], off: T_OFF_CLIMA[3] }, { p: [-1.0, 3.0], off: T_OFF_CLIMA[1] },
  { p: [-0.25, -2.0], off: 1e9 }, { p: [1.0, -0.2], off: T.canada + 0.15 }, { p: [3.25, 0.65], off: 1e9 }, { p: [1.5, 2.1], off: T.estados + 0.1 },
  { p: [1.6, 3.5], off: T.viajan + 0.05 }, { p: [4.0, 3.3], off: T.viajan + 0.35 },
];
export const MK_POS = (i: number): V3 => [MK[i].p[0], BOARD_Y + 0.6, MK[i].p[1]];
export const WINNER = 6;
export const markerOff = (t: number, i: number) => t >= MK[i].off;
export const HURR_AT = (t: number): V3 => { const u = ease(t, T.huracanes - 0.1, T.costaEnd + 0.3); return [lerp(-4.4, -2.9, u), BOARD_Y + 0.5, lerp(-0.2, 0.6, u)]; };
export const THERMO: V3 = [-2.9, BOARD_Y, -1.4], DROP: V3 = [-0.2, BOARD_Y, 0.0];
const planeM = (t: number, i: number): { p: V3; vis: boolean; yaw: number; pitch: number } => {
  const a = T.segundo + 0.25 + i * 0.55, d = 2.6, u = fract((t - a) / d), k = Math.floor((t - a) / d); if (t < a) return { p: [0, -9, 0], vis: false, yaw: 0, pitch: 0 };
  const from: V3 = [-3 + i * 2.6 + k * 0.3, BOARD_Y + 2.6, -6.6], to: V3 = [[-0.25, 1.0, 3.25][i], BOARD_Y + 0.7, [-2.0, -0.2, 0.65][i]];
  return { p: [lerp(from[0], to[0], u), lerp(from[1], to[1], u), lerp(from[2], to[2], u)], vis: u < 0.97, yaw: Math.atan2(to[0] - from[0], to[2] - from[2]), pitch: 0.25 };
};
export const PLANE_M = planeM;
export const TEAM_M: V3[] = [[-2.2, 0, 7.7], [-0.7, 0, 7.95], [0.8, 0, 7.7], [2.3, 0, 7.85]];
export const TEAM_M_YAW = (i: number) => PI + (i - 1.5) * 0.15;
const MapScene: React.FC<{ t: number }> = ({ t }) => {
  const Y = BOARD_Y, th = ease(t, T.calor, T.calor + 0.6), dr = prog(t, T.lluvia - 0.2, T.lluvia + 0.25), hu = grow(t, T.huracanes - 0.1, 0.3);
  return (
    <G>
      <Box s={[60, 0.4, 50]} p={[0, -0.2, 0]} c="#d8a46a" />
      {Array.from({ length: 10 }, (_, i) => <Box key={i} s={[0.1, 0.03, 50]} p={[-13.5 + i * 3, 0.01, 0]} c="#c08a55" cast={false} />)}
      <Box s={[60, 9, 0.4]} p={[0, 4.5, -11]} c="#f4dfae" /><Box s={[0.4, 9, 30]} p={[-11, 4.5, 0]} c="#7cc8c0" />
      {/* a mesa */}
      <Box s={[11.2, 0.2, 14.2]} p={[0, Y - 0.15, 0]} c="#8a5a32" />
      {[[-5.2, -6.7], [5.2, -6.7], [-5.2, 6.7], [5.2, 6.7]].map(([x, z], i) => <Box key={i} s={[0.3, Y - 0.2, 0.3]} p={[x, (Y - 0.2) / 2, z]} c="#6a4224" />)}
      {/* o mapa: mar, Canadá e Estados Unidos no norte (−z), a costa embaixo */}
      <Box s={[10.4, 0.1, 13.4]} p={[0, Y, 0]} c="#4fbbe0" o={{ rough: 0.5 }} />
      {Array.from({ length: 6 }, (_, i) => <Box key={i} s={[10.4, 0.012, 0.03]} p={[0, Y + 0.056, -5 + i * 2]} c="#8fd8f0" cast={false} />)}
      {Array.from({ length: 5 }, (_, i) => <Box key={i} s={[0.03, 0.012, 13.4]} p={[-4 + i * 2, Y + 0.056, 0]} c="#8fd8f0" cast={false} />)}
      <Box s={[10.4, 0.3, 1.1]} p={[0, Y + 0.1, -6.15]} c="#eef4f2" />
      <Box s={[10.4, 0.26, 1.7]} p={[0, Y + 0.08, -4.75]} c="#b8dc86" />
      <Box s={[4.6, 0.26, 3.0]} p={[-2.4, Y + 0.08, -2.4]} c="#f2c66a" />
      <Box s={[2.3, 0.26, 4.6]} p={[-1.3, Y + 0.08, 0.9]} r={[0, 0.55, 0]} c="#f2c66a" />
      <Box s={[2.1, 0.26, 2.2]} p={[2.2, Y + 0.08, 1.4]} c="#f2c66a" />
      <Box s={[1.5, 0.26, 1.6]} p={[0.7, Y + 0.08, 2.1]} c="#f2c66a" />
      <Box s={[3.4, 0.26, 0.9]} p={[2.7, Y + 0.08, 3.5]} r={[0, 0.3, 0]} c="#f2c66a" />
      {[[-2.8, -2.0], [-1.6, 0.6], [2.0, 1.5], [-3.6, -3.2]].map(([x, z], i) => <Cone key={i} rad={0.35} h={0.4} p={[x, Y + 0.4, z]} c="#7aa84a" seg={5} cast={false} />)}
      {/* praias marcadas */}
      {MK.map((m, i) => { const off = markerOff(t, i), k = off ? 1 - ease(t, m.off, m.off + 0.3) * 0.65 : 1, win = i === WINNER && t >= T.canada + 0.3;
        const c = off ? "#8a8f94" : win ? "#ff4a3a" : "#ffd400";
        return <G key={i} p={[m.p[0], Y + 0.2, m.p[1]]} sc={[1, k, 1]}><Cyl rt={0.04} h={0.7} p={[0, 0.35, 0]} c="#ffffff" seg={6} cast={false} /><Sph rad={0.17 * (win ? 1 + 0.15 * Math.sin(t * 9) : 1)} p={[0, 0.75, 0]} c={c} o={off ? {} : { emissive: c, ei: 0.7 }} ws={10} hs={8} /></G>; })}
      {/* medidores do clima */}
      {th > 0 && t < T.segundo ? <G p={THERMO}><Cyl rt={0.18} h={1.9} p={[0, 1.0, 0]} c="#ffffff" seg={12} o={{ opacity: 0.85 }} /><Cyl rt={0.1} h={1.7 * th} p={[0, 0.15 + 0.85 * th, 0]} c="#ff3a2a" seg={10} cast={false} /><Sph rad={0.28} p={[0, 0.15, 0]} c="#ff3a2a" ws={10} hs={8} /></G> : null}
      {dr > 0 && t < T.segundo ? <G p={[DROP[0], DROP[1] + 0.5 + 3.2 * (1 - dr) * (1 - dr), DROP[2]]} sc={1 + 0.3 * Math.max(0, Math.sin(prog(t, T.lluvia + 0.25, T.lluvia + 0.6) * PI))}><Sph rad={0.42} c="#3f9dff" o={{ rough: 0.2 }} ws={14} hs={10} /><Cone rad={0.3} h={0.5} p={[0, 0.48, 0]} c="#3f9dff" seg={14} /></G> : null}
      {hu > 0 && t < T.segundo ? <G p={HURR_AT(t)} sc={hu * 0.8}>{[0, 1, 2].map((k) => <G key={k} r={[0, -t * 6 + (k * 2 * PI) / 3, 0]}><mesh position={[0, 0.06 * k, 0]} rotation={[PI / 2, 0, 0]} material={mat("#ffffff", { emissive: "#dff0ff", ei: 0.3 })}><torusGeometry args={[0.55 + 0.12 * k, 0.07, 4, 18, PI * 0.9]} /></mesh></G>)}<Cyl rt={0.16} h={0.4} c="#9fc4e8" seg={10} cast={false} /></G> : null}
      {/* aviões do norte */}
      {[0, 1, 2].map((i) => { const q = planeM(t, i); return q.vis && t >= T.segundo ? <Plane key={i} p={q.p} yaw={q.yaw} s={0.22} pitch={q.pitch} /> : null; })}
      {/* o equipe olhando o mapa */}
      {TEAM_M.map((p, i) => <Person key={i} p={p} yaw={TEAM_M_YAW(i)} pose={i === 0 ? point(t) : i === 2 ? holdR(t) : idle(t + i, 0.3)} t={t + i * 0.4} c={i === 0 ? GUIDE : SUIT(i - 1)} must={i === 0} />)}
      <Clipboard hand={handOf(TEAM_M[2], TEAM_M_YAW(2), 1.25, holdR(t), 1)} />
    </G>
  );
};

// ================================================================ A: o vilarejo
const HOUSEC = ["#f28fb0", "#f6cf52", "#43b3ad", "#ff9a4a", "#b49ae0"];
export const VIL_DOOR = (i: number): V3 => [-6 + i * 3, 0, -1.4];
const Village: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <Box s={[60, 0.4, 40]} p={[0, -0.2, 0]} c="#e7c992" o={{ rough: 1 }} />
    <Box s={[60, 0.03, 3]} p={[0, 0.02, 1.6]} c="#d9b47a" cast={false} />
    {Array.from({ length: 18 }, (_, i) => <Sph key={i} rad={0.18} p={[-12 + rnd(i) * 24, 0.03, -0.5 + rnd(i + 4) * 5]} sc={[1.4, 0.2, 1]} c="#cfa874" cast={false} ws={6} hs={3} />)}
    <Palms spots={[[-9.5, 0, -5.5], [-4.5, 0, -6.5], [1.5, 0, -6.2], [7.0, 0, -5.8], [10, 0, -4]]} t={t} />
    {HOUSEC.map((c, i) => { const d = VIL_DOOR(i); return (
      <G key={i} p={[d[0], 0, -3.0]}>
        <Box s={[2.5, 2.2, 2.6]} p={[0, 1.1, 0]} c={c} />
        <Cone rad={2.05} h={1.2} seg={4} p={[0, 2.8, 0]} r={[0, PI / 4, 0]} sc={[1, 1, 1.1]} c={i % 2 ? "#c9a25a" : "#b98e48"} />
        <Box s={[0.8, 1.4, 0.06]} p={[0, 0.7, 1.31]} c="#4a2e1c" cast={false} />
        <Box s={[0.6, 0.5, 0.06]} p={[0.8, 1.4, 1.31]} c="#fff4c8" cast={false} />
      </G>); })}
    {VILC.map((c, i) => { const d = VIL_DOOR(i); return <Person key={i} p={[d[0] + (i % 2 ? 0.25 : -0.25), 0, d[2] + 0.4]} yaw={(rnd(i) - 0.5) * 0.5} pose={i % 2 ? crossed(t, i) : idle(t + i, 0.15 * Math.sin(t + i))} t={t + i * 0.7} c={c} sc={1.2} />; })}
    <Box s={[0.9, 0.5, 0.6]} p={[4.6, 0.25, -0.6]} c="#a8693a" /><Cyl rt={0.3} h={0.6} p={[-4.5, 0.3, -0.7]} c="#c0703a" seg={10} />
  </G>
);

// ================================================================ R: o terraço (a nota do turista se parte ao meio)
export const TER = { tourist: [0, 0.25, 0] as V3, waiter: [-2.0, 0.25, 0.8] as V3, mason: [2.0, 0.25, 0.8] as V3 };
/** a nota se rasga em duas partes DESIGUAIS: a menor (≈45%, «casi la mitad») vira salário e se divide entre o garçom e o pedreiro; a maior fica */
export const BILL_W = 1.6, WAGE_W = 0.72;
export const wagePiece = (t: number, hT: V3): V3 => { const sp = ease(t, T.mitad, T.mitad + 0.3); return [hT[0] - BILL_W / 2 + WAGE_W / 2 - 0.35 * sp, hT[1] + 0.1 + 0.25 * sp, hT[2] + 0.15]; };
const quarterAt = (t: number, from: V3, hDest: V3, side: -1 | 1): { p: V3; r: V3 } => {
  const fly = ease(t, T.sueldos - 0.55, T.sueldos), st: V3 = [from[0] + side * WAGE_W / 4, from[1], from[2]], end: V3 = [hDest[0], hDest[1] + 0.25, hDest[2] + 0.1];
  return { p: [lerp(st[0], end[0], fly), lerp(st[1], end[1], fly) + 1.2 * Math.sin(fly * PI), lerp(st[2], end[2], fly)], r: [0, 0, side * 0.4 * fly] };
};
/** pedaço de nota de largura w; `torn` = lados rasgados (−1 esquerda, 1 direita) */
const Piece: React.FC<{ p: V3; r?: V3; w: number; torn: (-1 | 1)[] }> = ({ p, r, w, torn }) => (
  <G p={p} r={r}>
    <Box s={[w, 0.8, 0.03]} c="#8ccf86" cast={false} />
    <Box s={[Math.max(0.05, w - 0.22), 0.56, 0.035]} c="#4f9a4f" cast={false} />
    {w > 0.5 ? <Cyl rt={0.18} h={0.04} p={[0, 0, 0.005]} r={[PI / 2, 0, 0]} c="#d8f0c8" seg={14} cast={false} /> : null}
    {torn.map((sd) => [0, 1, 2, 3].map((k) => <Box key={sd * 10 + k} s={[0.1, 0.2, 0.034]} p={[sd * w / 2, -0.3 + k * 0.2, 0]} r={[0, 0, 0.6 * (k % 2 ? 1 : -1)]} c="#8ccf86" cast={false} />))}
  </G>
);
export const TER_POSES = (t: number) => {
  const got = t >= T.sueldos;
  return {
    tourist: { ...idle(t), r: A_(-1.45, 0.25, -0.3), l: A_(-1.45, -0.25, -0.3) } as Pose,
    waiter: got ? cheer(t) : t >= T.sueldos - 0.6 ? reach(t) : { ...idle(t), l: A_(-0.6, -0.6, -1.5) } as Pose,
    mason: got ? cheer(t + 0.4) : t >= T.sueldos - 0.6 ? reach(t + 0.2) : { ...idle(t), r: A_(-0.7, 0.2, -0.8) } as Pose,
  };
};
const Terrace: React.FC<{ t: number }> = ({ t }) => {
  const ps = TER_POSES(t), split = t >= T.mitad;
  const hT = mid(handOf(TER.tourist, 0, 1.25, ps.tourist, 1), handOf(TER.tourist, 0, 1.25, ps.tourist, -1));
  const hW = handOf(TER.waiter, 0.45, 1.25, ps.waiter, 1), hM = handOf(TER.mason, -0.45, 1.25, ps.mason, -1);
  const wp = wagePiece(t, hT), qa = quarterAt(t, wp, hW, -1), qb = quarterAt(t, wp, hM, 1), keep: V3 = [hT[0] + BILL_W / 2 - (BILL_W - WAGE_W) / 2 + 0.1 * ease(t, T.mitad, T.mitad + 0.3), hT[1] + 0.1, hT[2] + 0.15];
  return (
    <G>
      <Shore t={t} shore={-6} sand="#f6efd9" near="#46d4cc" far="#1fa6cf" />
      <Box s={[12, 0.25, 6]} p={[0, 0.12, 0.4]} c="#c8905a" />
      {Array.from({ length: 12 }, (_, i) => <Box key={i} s={[0.05, 0.26, 6]} p={[-5.5 + i, 0.13, 0.4]} c="#a8703e" cast={false} />)}
      <Palms spots={[[-6.5, 0, -2.6], [6.0, 0, -3.0]]} t={t} />
      {/* guarda-sol e mesinha atrás */}
      <G p={[-0.6, 0.25, -1.8]}><Cyl rt={0.05} h={2.6} p={[0, 1.3, 0]} c="#ffffff" seg={6} /><Cone rad={1.6} h={0.6} seg={10} p={[0, 2.7, 0]} c="#ff6fa5" /><Cyl rt={0.55} h={0.08} p={[0, 0.8, 0]} c="#ffffff" seg={12} /><Cyl rt={0.06} h={0.8} p={[0, 0.4, 0]} c="#ffffff" seg={6} /><Cyl rt={0.08} h={0.35} p={[0.15, 1.0, 0.1]} c="#ffd400" seg={8} cast={false} /></G>
      {/* o pedreiro e a parede que ele levanta */}
      <G p={[3.4, 0.25, -0.6]}>{Array.from({ length: 10 }, (_, k) => <Box key={k} s={[0.6, 0.28, 0.4]} p={[(k % 4) * 0.62 - 0.9 + (Math.floor(k / 4) % 2) * 0.3, 0.14 + Math.floor(k / 4) * 0.3, 0]} c={k % 3 ? "#d8643a" : "#c85a32"} />)}</G>
      <Person p={TER.tourist} yaw={0} pose={ps.tourist} t={t} c={TOURIST} />
      <Person p={TER.waiter} yaw={0.45} pose={ps.waiter} t={t + 0.3} c={WAITER} />
      <Person p={TER.mason} yaw={-0.45} pose={ps.mason} t={t + 0.6} c={MASON} />
      {t < T.sueldos - 0.6 ? <G p={[hW[0], hW[1] + 0.25, hW[2]]}><Cyl rt={0.42} h={0.04} c="#d8d8dc" seg={14} /><Cyl rt={0.07} h={0.3} p={[0.1, 0.17, 0]} c="#ffb000" seg={8} cast={false} /></G> : null}
      {!split ? <Piece p={[hT[0], hT[1] + 0.1, hT[2] + 0.15]} w={BILL_W} torn={[]} /> : <>
        <Piece p={keep} w={BILL_W - WAGE_W} torn={[-1]} />
        {t < T.sueldos - 0.55 ? <Piece p={wp} r={[0, 0, 0.12 * ease(t, T.mitad, T.mitad + 0.3)]} w={WAGE_W} torn={[1]} /> : <><Piece p={qa.p} r={qa.r} w={WAGE_W / 2} torn={[1]} /><Piece p={qb.p} r={qb.r} w={WAGE_W / 2} torn={[-1, 1]} /></>}
      </>}
      <Burst t={t} a={T.mitad} p={[hT[0] - BILL_W / 2 + WAGE_W, hT[1] - 0.1, hT[2] + 0.4]} n={10} r={0.7} sz={0.9} />
      <Burst t={t} a={T.sueldos} p={[hW[0], hW[1] + 0.4, hW[2] + 0.2]} n={8} r={0.9} sz={1.0} />
      <Burst t={t} a={T.sueldos + 0.05} p={[hM[0], hM[1] + 0.4, hM[2] + 0.2]} n={8} r={0.9} sz={1.0} />
    </G>
  );
};

// ================================================================ I: a ilha em forma de 7 e a terra firme
// norte = −z. Terra firme a oeste (x < 0). Braço de cima do 7: de x = GAP a x = 13 em z = −10; perna: de (13, −10) a (8.5, 14).
export const GAP = 1.3, BAR_Z = -10, CORNER: V3 = [13, 0, -10], FOOT: V3 = [6.0, 0, 15];
const LEG_LEN = Math.hypot(FOOT[0] - CORNER[0], FOOT[2] - CORNER[2]), LEG_YAW = Math.atan2(FOOT[0] - CORNER[0], FOOT[2] - CORNER[2]);
export const legAt = (u: number): V3 => [lerp(CORNER[0], FOOT[0], u), 0, lerp(CORNER[2], FOOT[2], u)];
export const empty = (t: number) => t < T.puente1 - 0.6 || t >= T.una;
export const bridgeY = (t: number) => { const u = prog(t, T.puente1 - 0.05, T.puente1End - 0.1); return t < T.puente1End - 0.1 ? 0.42 + 7 * (1 - u * u) : 0.42 + 0.25 * Math.abs(Math.sin(prog(t, T.puente1End - 0.1, T.puente1End + 0.4) * PI * 2)) * (1 - prog(t, T.puente1End - 0.1, T.puente1End + 0.4)); };
export const roadK = (t: number) => ease(t, T.camino - 0.05, T.caminoEnd + 0.5);
export const STRIP = { x: -6.0, z0: 1.0, z1: 13.0 };
export const planeI = (t: number): { p: V3; pitch: number; vis: boolean } => {
  const a = C6 - 0.2, td = C6 + 0.65, u = prog(t, a, td), r = prog(t, td, td + 2.5);
  if (t < a) return { p: [STRIP.x, 9, -14], pitch: 0.12, vis: false };
  if (t < td) return { p: [STRIP.x, lerp(4.5, 0.55, sstep(u)), lerp(-8, STRIP.z0 + 2, u)], pitch: lerp(0.18, 0.05, u), vis: true };
  return { p: [STRIP.x, 0.55, lerp(STRIP.z0 + 2, STRIP.z1 - 2, 1 - (1 - r) * (1 - r))], pitch: 0, vis: true };
};
export const HOTELS: { p: V3; h: number; c: string }[] = Array.from({ length: NHOT }, (_, i) => { const q = legAt(0.06 + i * 0.105); return { p: [q[0] + 0.1, 0, q[2]], h: 2.0 + 2.0 * rnd(i + 4), c: ["#ffffff", "#ffe9c4", "#bfe8f0", "#ffd6dc", "#fff3b0"][i % 5] }; });
export const BLOCKS: V3[] = Array.from({ length: 28 }, (_, i) => [-3.0 - (i % 4) * 3.0, 0, -19.6 + (i < 12 ? 3 + Math.floor(i / 4) : [0, 1, 2, 6][Math.floor((i - 12) / 4)]) * 2.8]);
export const blockT = (t: number, i: number) => (i < NBLK ? TBLK(i) : T.ciudad2 - 0.1 + (i - NBLK) * ((T.habEnd - T.ciudad2) / (BLOCKS.length - NBLK)));
export const ROUND: { p: V3; r: number }[] = [{ p: [14, 0, -21], r: 2.6 }, { p: [5.5, 0, -26], r: 2.0 }];
export const PORT: V3 = [-0.8, 0, -22];
const boatAt = (t: number, i: number): { p: V3; yaw: number } => {
  const isl = ROUND[i % 2], d = 5 + (i % 3), u = fract(t / d + i * 0.23), go = u < 0.5, k = go ? u * 2 : (1 - u) * 2;
  const to: V3 = [isl.p[0] - Math.sign(isl.p[0] - PORT[0]) * (isl.r + 0.6), 0, isl.p[2] + (i % 2 ? 0.8 : -0.6)], from: V3 = [PORT[0] + 1.5, 0, PORT[2] + (i % 3 - 1) * 0.9];
  const p: V3 = [lerp(from[0], to[0], k), 0.1 + 0.05 * Math.sin(t * 3 + i), lerp(from[2], to[2], k)];
  return { p, yaw: Math.atan2(to[0] - from[0], to[2] - from[2]) + (go ? 0 : PI) };
};
export const BOAT_AT = boatAt;
const Boat: React.FC<{ p: V3; yaw: number; cargo: boolean; i: number }> = ({ p, yaw, cargo, i }) => (
  <G p={p} r={[0, yaw, 0]} sc={1.4}>
    <Box s={[0.7, 0.3, 1.5]} c={["#e0262b", "#2f80ed", "#f2b632"][i % 3]} /><Box s={[0.5, 0.05, 1.3]} p={[0, 0.16, 0]} c="#c8905a" cast={false} />
    {cargo ? <><Box s={[0.35, 0.3, 0.35]} p={[0, 0.33, -0.25]} c="#b07a3a" /><Box s={[0.3, 0.25, 0.3]} p={[0.05, 0.31, 0.25]} c="#d8c8a0" /></> : null}
  </G>
);
const Jungle: React.FC = () => {
  const m = useMemo(() => {
    const n = 900, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.7, 7, 5), mat("#3f9a3a", { flat: true }), n), o = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < n; i++) { const x = -1.6 - rnd(i * 3 + 1) * 46, z = -44 + rnd(i * 3 + 2) * 80, city = x > -14.5 && z > -21.5 && z < -1.2, strip = x > -8.5 && x < -3.5 && z > -0.5 && z < 14.5; o.position.set(x, city || strip ? -5 : 0.3, z); o.scale.set(1, lerp(0.6, 1.1, rnd(i + 5)), 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, col.set(["#3f9a3a", "#4fae3e", "#2f8a36", "#5cb84a"][i % 4])); }
    im.castShadow = false; im.receiveShadow = true; return im;
  }, []);
  return <primitive object={m} />;
};
const Mangroves: React.FC = () => {
  const m = useMemo(() => {
    const pts: V3[] = [];
    for (let i = 0; i < 40; i++) pts.push([0.4 + rnd(i) * 0.5, 0.2, -9 + i * 0.58]);
    for (let i = 0; i < 26; i++) { const q = legAt(0.03 + i * 0.037); pts.push([q[0] - 0.95 - rnd(i + 50) * 0.3, 0.2, q[2]]); }
    for (let i = 0; i < 18; i++) pts.push([GAP + 0.7 + i * 0.62, 0.2, BAR_Z + 0.95 + rnd(i + 90) * 0.3]);
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 6, 4), mat("#1f6a34", { flat: true }), pts.length), o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.set(...p); o.scale.set(1, 0.6, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.castShadow = false; return im;
  }, []);
  return <primitive object={m} />;
};
// lagoa aberta ao sul (só a curva do 7 a fecha), cor perto do mar para não desenhar um retângulo
const lagoonGeo = () => { const s = new THREE.Shape(); const P: [number, number][] = [[0.2, -(BAR_Z + 0.55)], [CORNER[0] - 1.0, -(BAR_Z + 0.55)], [FOOT[0] - 0.75, -(FOOT[2] - 2.5)], [0.2, -(FOOT[2] - 8.0)]]; s.moveTo(...P[0]); P.slice(1).forEach((q) => s.lineTo(...q)); s.closePath(); return new THREE.ShapeGeometry(s); };
/** espuma pequena só no mar aberto (nunca na lagoa nem em terra) */
const SeaCaps: React.FC = () => {
  const m = useMemo(() => {
    const pts: V3[] = [];
    for (let i = 0; pts.length < 700 && i < 4000; i++) { const x = -1 + rnd(i * 3 + 1) * 70, z = -60 + rnd(i * 3 + 2) * 110, legX = lerp(CORNER[0], FOOT[0], clamp((z - CORNER[2]) / (FOOT[2] - CORNER[2]))); if (x < 0.5) continue; if (z > BAR_Z - 1.0 && z < FOOT[2] + 1 && x < legX + 1.0) continue; pts.push([x, -0.035, z]); }
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.01, 0.12), mat("#effcff", { emissive: "#d8f6ff", ei: 0.25 }), pts.length), o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.set(...p); o.rotation.y = (rnd(i + 9) - 0.5) * 0.5; o.scale.set(lerp(0.4, 1.1, rnd(i + 13)), 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.castShadow = false; im.receiveShadow = false; return im;
  }, []);
  return <primitive object={m} />;
};
const Islands: React.FC<{ t: number }> = ({ t }) => {
  const lag = useMemo(lagoonGeo, []), e = empty(t), rk = e ? 0 : roadK(t), pl = planeI(t);
  const bars = 0.35;
  return (
    <G>
      {/* mar e lagoa */}
      <mesh rotation={[-PI / 2, 0, 0]} position={[40, -0.05, 0]} material={mat("#27bfd6", { rough: 0.35 })}><planeGeometry args={[1600, 1600]} /></mesh>
      <Box s={[2.6, 0.01, LEG_LEN + 2]} p={[(CORNER[0] + FOOT[0]) / 2 + 1.8, -0.035, (CORNER[2] + FOOT[2]) / 2]} r={[0, LEG_YAW, 0]} c="#5fe0d4" cast={false} />
      <Box s={[CORNER[0] - GAP + 2, 0.01, 2.4]} p={[(GAP + CORNER[0]) / 2, -0.035, BAR_Z - 1.8]} c="#5fe0d4" cast={false} />
      <SeaCaps />
      <mesh geometry={lag} rotation={[-PI / 2, 0, 0]} position={[0, 0.02, 0]} material={mat("#46cbbd", { rough: 0.4 })} />
      {/* terra firme com selva e praia */}
      <Box s={[60, 0.5, 120]} p={[-30, 0.0, 0]} c="#5aaa48" />
      <Box s={[0.9, 0.52, 120]} p={[-0.45, 0.01, 0]} c="#efe2b8" cast={false} />
      <Jungle />
      <Mangroves />
      {/* a ilha em forma de 7 */}
      <Box s={[CORNER[0] - GAP + 0.6, bars, 1.25]} p={[(GAP + CORNER[0]) / 2 + 0.1, bars / 2, BAR_Z]} c="#f6ecd2" />
      <Box s={[1.25, bars, LEG_LEN]} p={[(CORNER[0] + FOOT[0]) / 2, bars / 2, (CORNER[2] + FOOT[2]) / 2]} r={[0, LEG_YAW, 0]} c="#f6ecd2" />
      <Cyl rt={0.9} h={bars} p={[CORNER[0], bars / 2, CORNER[2]]} c="#f6ecd2" seg={16} />
      <Cyl rt={0.62} h={bars} p={[FOOT[0], bars / 2, FOOT[2]]} c="#f6ecd2" seg={14} />
      <Cyl rt={0.62} h={bars} p={[GAP + 0.1, bars / 2, BAR_Z]} c="#f6ecd2" seg={14} />
      {/* espuma do lado do mar */}
      <Box s={[0.12, 0.06, LEG_LEN]} p={[(CORNER[0] + FOOT[0]) / 2 + 0.78 + 0.05 * Math.sin(t * 2), 0.04, (CORNER[2] + FOOT[2]) / 2]} r={[0, LEG_YAW, 0]} c="#ffffff" cast={false} />
      <Box s={[CORNER[0] - GAP, 0.06, 0.12]} p={[(GAP + CORNER[0]) / 2, 0.04, BAR_Z - 0.78 - 0.05 * Math.sin(t * 2)]} c="#ffffff" cast={false} />
      {/* coqueiros soltos na ilha (cenário: longe das chaves de câmera) */}
      {Array.from({ length: 10 }, (_, i) => { const q = legAt(0.08 + i * 0.09); return <G key={i} p={[q[0] - 0.3, 0.3, q[2]]} sc={0.35}><Cyl rt={0.15} h={2.2} p={[0, 1.1, 0]} c="#87582e" seg={5} /><Sph rad={0.9} p={[0, 2.3, 0]} sc={[1.2, 0.4, 1.2]} c="#3c9a2c" ws={6} hs={4} /></G>; })}
      {/* as outras ilhas redondas e os barquinhos que trazem tudo da terra firme */}
      {ROUND.map((r, i) => <G key={i} p={r.p}><Cyl rt={r.r + 0.5} h={0.3} p={[0, 0.15, 0]} c="#f2e4c0" seg={24} /><Cyl rt={r.r} h={0.6} p={[0, 0.3, 0]} c="#5aaa48" seg={24} />{Array.from({ length: 4 }, (_, k) => <Box key={k} s={[0.6, 0.5, 0.6]} p={[Math.cos(k * 1.6) * r.r * 0.5, 0.8, Math.sin(k * 1.6) * r.r * 0.5]} c={["#ffffff", "#ffd6a0", "#f6cf52", "#bfe8f0"][k]} />)}</G>)}
      <Box s={[3.0, 0.3, 0.8]} p={[PORT[0] + 1.2, 0.2, PORT[2]]} c="#8a5a32" />
      {Array.from({ length: 6 }, (_, i) => { const b = boatAt(t, i); return <Boat key={i} p={b.p} yaw={b.yaw} cargo={fract(t / (5 + (i % 3)) + i * 0.23) < 0.5} i={i} />; })}
      {/* a obra */}
      {!e ? <G>
        <G p={[GAP / 2 - 0.05, bridgeY(t), BAR_Z]}><Box s={[GAP + 1.3, 0.2, 0.75]} c="#d8d2c4" /><Box s={[GAP + 1.3, 0.12, 0.08]} p={[0, 0.16, 0.36]} c="#ff8a2a" /><Box s={[GAP + 1.3, 0.12, 0.08]} p={[0, 0.16, -0.36]} c="#ff8a2a" />{[-0.5, 0.5].map((x) => <Box key={x} s={[0.2, 0.6, 0.2]} p={[x, -0.4, 0]} c="#b8b2a2" />)}</G>
        {rk > 0 ? <G>
          <Box s={[(CORNER[0] - GAP) * Math.min(1, rk * 2), 0.06, 0.38]} p={[GAP + ((CORNER[0] - GAP) * Math.min(1, rk * 2)) / 2, bars + 0.03, BAR_Z]} c="#555a62" cast={false} />
          {rk > 0.5 ? <Box s={[0.38, 0.06, LEG_LEN * (rk - 0.5) * 2]} p={[lerp(CORNER[0], FOOT[0], (rk - 0.5)), bars + 0.03, lerp(CORNER[2], FOOT[2], (rk - 0.5))]} r={[0, LEG_YAW, 0]} c="#555a62" cast={false} /> : null}
          <Box s={[8 * Math.min(1, rk * 2), 0.06, 0.38]} p={[-4 * Math.min(1, rk * 2), 0.28, BAR_Z]} c="#555a62" cast={false} />
        </G> : null}
        {/* a pista na terra firme */}
        {t >= T.pista - 0.1 ? <G p={[STRIP.x, 0.27, (STRIP.z0 + STRIP.z1) / 2]} sc={[1, 1, Math.max(0.001, grow(t, T.pista - 0.1, 0.5))]}><Box s={[1.8, 0.05, STRIP.z1 - STRIP.z0]} c="#4a4e56" cast={false} />{Array.from({ length: 8 }, (_, k) => <Box key={k} s={[0.12, 0.06, 0.7]} p={[0, 0.01, -5 + k * 1.45]} c="#ffffff" cast={false} />)}<Box s={[3.6, 0.04, STRIP.z1 - STRIP.z0 + 1]} p={[0, -0.02, 0]} c="#8fc070" cast={false} /></G> : null}
        {pl.vis ? <Plane p={pl.p} yaw={0} s={0.42} pitch={pl.pitch} gear /> : null}
        {/* hotéis na ilha */}
        {HOTELS.map((h, i) => { const g = grow(t, THOT(i), 0.3); if (g <= 0) return null; return <G key={i} p={[h.p[0], bars, h.p[2]]} sc={[1, g, 1]} r={[0, LEG_YAW, 0]}><Box s={[1.05, h.h, 1.5]} p={[0, h.h / 2, 0]} c={h.c} />{Array.from({ length: Math.floor(h.h / 0.4) }, (_, k) => <Box key={k} s={[1.07, 0.07, 1.1]} p={[0, 0.3 + k * 0.4, 0]} c="#7ad0e0" cast={false} />)}<Box s={[1.15, 0.12, 1.6]} p={[0, h.h, 0]} c="#ff8a6a" /></G>; })}
        {/* a cidade dos trabalhadores, do outro lado */}
        {BLOCKS.map((b, i) => { const g = grow(t, blockT(t, i), 0.3); if (g <= 0) return null; return <G key={i} p={[b[0], 0.25, b[2]]}>{[[-0.7, -0.55], [0.7, -0.55], [-0.7, 0.55], [0.7, 0.55]].map(([dx, dz], k) => <G key={k} p={[dx, 0, dz]} sc={[1, g, 1]}><Box s={[1.0, 0.8, 0.85]} p={[0, 0.4, 0]} c={HOUSEC[(i + k) % 5]} /><Box s={[1.08, 0.18, 0.93]} p={[0, 0.88, 0]} c={k % 2 ? "#d8643a" : "#f4f0e6"} /></G>)}<Box s={[2.9, 0.03, 2.4]} p={[0, 0.0, 0]} c="#c9b48a" cast={false} /></G>; })}
      </G> : null}
      <BuildWorker t={t} />
    </G>
  );
};
/** o obreiro do canal (capacete) entra na obra do outro lado, em escala de brinquedo pequeno */
export const BUILDW = (t: number): { p: V3; vis: boolean; pose: Pose; yaw: number } => {
  const a = T.delOtro + 0.2, u = ease(t, a, a + 1.2);
  if (t < a || t >= C7) return { p: [0, -9, 0], vis: false, pose: idle(t), yaw: 0 };
  return { p: [lerp(-0.6, -1.6, u), 0.25, lerp(-5.6, -6.6, u)], vis: true, pose: u < 1 ? walk(t) : point(t), yaw: -PI / 2 - 0.6 };
};
const BuildWorker: React.FC<{ t: number }> = ({ t }) => { const w = BUILDW(t); return w.vis ? <Worker p={w.p} yaw={w.yaw} pose={w.pose} t={t} scale={0.62} c={BUILDER} /> : null; };

// ================================================================ o mundo
export const SKY: Record<Isl, [string, string, string]> = {
  B: ["#6faee6", "#a6d3f2", "#d6eef8"], K: ["#9fd3c0", "#bfe0d0", "#e0f0e8"], P: ["#4aa3e8", "#9bd0f5", "#e6f6fb"], V: ["#4aa3e8", "#9bd0f5", "#e6f6fb"],
  U: ["#7a8590", "#a2abb3", "#c8ced2"], M: ["#ffd9a8", "#ffe7c4", "#fff1da"], A: ["#55aaea", "#a5d5f5", "#fdebd0"], R: ["#4aa3e8", "#9bd0f5", "#e6f6fb"], I: ["#5aaeea", "#a8d8f5", "#e6f6fb"],
};
export const CancunWorld: React.FC<{ t: number }> = ({ t }) => {
  const s = sceneAt(t), tl = tlOf(t), sk = SKY[s];
  return (
    <G>
      <SkyG a={sk[0]} b={sk[1]} c={sk[2]} />
      <G p={ISL[s]}>
        {s === "B" ? <BeachB t={t} tl={tl} /> : null}
        {s === "K" ? <Computer t={t} /> : null}
        {s === "P" ? <Beaches t={t} /> : null}
        {s === "V" ? <Vault t={t} /> : null}
        {s === "U" ? <Ugly t={t} /> : null}
        {s === "M" ? <MapScene t={t} /> : null}
        {s === "A" ? <Village t={t} /> : null}
        {s === "R" ? <Terrace t={t} /> : null}
        {s === "I" ? <Islands t={t} /> : null}
      </G>
    </G>
  );
};
export const World = CancunWorld;
export { C1, C2, C3, C4, C5, C6, C7, sstep, ease, Quad, outBack };
