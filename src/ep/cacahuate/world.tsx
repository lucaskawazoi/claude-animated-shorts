// Mundo do E29: o cacahuate japonés de brinquedo, num México dos anos 40. Oito ilhas de cenário (só a do plano atual é desenhada):
// R = o quartinho (tacho, fogão, mesa), F = rua da fábrica de botões, FI = dentro da fábrica, P = o cacahuate gigante, M = a banca do mercado,
// L = La Merced, D = o cais (lembrança), G = o túmulo. Tudo é função de t (sem estado); todo tempo vem de T (find/endOf).
// O quadro zero e o último plano COMPARTILHAM o quartinho: o homem mexendo o tacho de amendoins; o gesto usa `tl = last ? t - LAST_T - DT : t`.
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Puffs } from "../../toy/scenery";
import { Worker, blendPose } from "../../toy/worker";
import type { Costume, Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, NCL, T, TCL, TSERVE } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
export const ISL: Record<string, V3> = { R: [0, 0, 0], F: [300, 0, 0], FI: [300, 0, 300], M: [-300, 0, 0], L: [-300, 0, 300], D: [0, 0, 300], G: [0, 0, -300], P: [600, 0, 0] };
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.28) => (t < a ? 0 : Math.min(1.12, outBack(prog(t, a, a + d))));
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

// ---------------------------------------------------------------- qual ilha está no ar (um plano por vez: poucas chamadas de desenho)
export const lastOf = (t: number) => t >= T.harina;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export type Isl = "R" | "F" | "FI" | "P" | "M" | "L" | "D" | "G";
export const sceneAt = (t: number): Isl => {
  if (t < T.segun || t >= T.harina) return "R";
  if (t < C1) return "F";
  if (t < T.pero) return "FI";
  if (t < T.que) return "F";
  if (t < C5) return "R";
  if (t < T.clientes) return "P";
  if (t < T.se) return "M";
  if (t < T.madre) return "L";
  if (t < C7) return "D";
  return "G";
};

// ---------------------------------------------------------------- roupas (a cor de marca, o lenço vermelho, só do lado do protagonista)
const NOSC = (c: string) => c;
export const YOUNG: Costume = { skin: "#ebc297", top: "#f8f4ea", bottom: "#2d3140", hat: "none", hatC: "#000", hair: "#14100e", boot: "#2a2018", sleeves: true, apron: "#efe0b8" };
export const YOUNG_TRAVEL: Costume = { skin: "#ebc297", top: "#3f6fb0", bottom: "#2d3140", hat: "cap", hatC: "#2d3140", boot: "#2a2018", sleeves: true };
export const OLD: Costume = { skin: "#e2b58c", top: "#4a4f63", bottom: "#33364a", hat: "none", hatC: "#000", hair: "#cfcfcf", boot: "#2a2018", sleeves: true, belt: "#2a2c38" };
export const WIFE: Costume = { skin: "#ebc297", top: "#d65a7a", bottom: "#d65a7a", kilt: "#d65a7a", kiltLen: 0.7, flare: 0.5, hat: "none", hatC: "#000", hair: "#14100e", bun: true, boot: "#2a2018", sleeves: true, female: true, scarf: "#f4e3b8" };
const KIDC = ["#3ea3d9", "#f2b632", "#5fbf6a", "#e8624a", "#a56cd8"];
export const KID = (i: number): Costume => ({ skin: "#ebc297", top: KIDC[i % 5], bottom: i % 2 ? "#2d3140" : "#4a3a6b", hat: "none", hatC: "#000", hair: "#14100e", boot: "#2a2018", sleeves: true, female: i === 1 || i === 3, braid: i === 3, scarf: NOSC("#f6efe0") });
export const BOSS: Costume = { skin: "#e5b88e", top: "#3b3f55", bottom: "#3b3f55", hat: "none", hatC: "#000", hair: "#a8a8a8", boot: "#1d1d26", sleeves: true, tie: "#c43a3a", scarf: "#f2f2f2" };
export const MOTHER: Costume = { skin: "#e8bf98", top: "#a8a3c9", bottom: "#a8a3c9", kilt: "#a8a3c9", kiltLen: 0.78, flare: 0.5, hat: "none", hatC: "#000", hair: "#c4c4c4", bun: true, boot: "#6a5a6a", sleeves: true, female: true, scarf: "#ece4f4" };
const CUST: Costume[] = [
  { skin: "#c98a5b", top: "#f0e6d0", bottom: "#e6dcc3", hat: "straw", hatC: "#d9b25a", boot: "#6a4a2a", sleeves: true, scarf: "#2f9d9b" },
  { skin: "#b9784b", top: "#d6455b", bottom: "#d6455b", kilt: "#d6455b", kiltLen: 0.75, flare: 0.5, hat: "none", hatC: "#000", hair: "#1c1410", braid: true, boot: "#5a3a2a", sleeves: true, female: true, scarf: "#5fbf6a" },
  { skin: "#d39a6c", top: "#2f6fb0", bottom: "#3a3f55", hat: "cap", hatC: "#6a4a2a", boot: "#2a2018", sleeves: true, scarf: "#f2b632" },
  { skin: "#c98a5b", top: "#f2b632", bottom: "#7a4a2a", kilt: "#f2b632", kiltLen: 0.7, flare: 0.5, hat: "none", hatC: "#000", hair: "#2a1a12", bun: true, boot: "#5a3a2a", sleeves: true, female: true, scarf: "#e9577f" },
  { skin: "#b9784b", top: "#5fa03a", bottom: "#3a3f55", hat: "straw", hatC: "#e0c070", boot: "#3a2a1a", sleeves: true, scarf: "#ffffff" },
  { skin: "#d39a6c", top: "#9b5fc0", bottom: "#9b5fc0", kilt: "#9b5fc0", kiltLen: 0.72, flare: 0.5, hat: "none", hatC: "#000", hair: "#1c1410", braid: true, boot: "#5a3a2a", sleeves: true, female: true, scarf: "#f2b632" },
];

// ---------------------------------------------------------------- poses e mãos
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
const idle = (tl: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(tl * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(tl * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(tl * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(tl * 5.2)) });
const walk = (t: number): Pose => ({ l: A_(0.5 * Math.sin(t * 8), -0.1), r: A_(-0.5 * Math.sin(t * 8), 0.1), hx: 0, hy: 0, hz: 0, lean: 0.05, hop: 0.08 * Math.abs(Math.sin(t * 8)) });
const SPD = 4.6;
const stir = (tl: number, hx = 0.35): Pose => ({ l: A_(-0.55, -0.12, -1.25), r: A_(-1.0 + 0.2 * Math.sin(tl * SPD), 0.55 + 0.14 * Math.cos(tl * SPD), -0.35), hx, hy: 0.1, hz: 0, lean: 0.1, hop: 0.012 * Math.abs(Math.sin(tl * SPD)) });
const thinkDown: Pose = { l: A_(0.1, -0.12), r: A_(-2.2, 0.35, -1.9), hx: 0.5, hy: 0.15, hz: -0.05, lean: 0.12, hop: 0 };
const slump = (tl: number): Pose => ({ ...idle(tl, 0.55), lean: 0.14 });
const wave = (t: number, ph = 0): Pose => ({ l: A_(0.1, -0.12), r: A_(0.1, 2.4 + 0.5 * Math.sin(t * 7 + ph), -0.25), hx: -0.12, hy: 0, hz: 0.05 * Math.sin(t * 3.5), lean: 0, hop: 0.012 * Math.abs(Math.sin(t * 5)) });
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
const Torus: React.FC<{ r: number; tube: number; p: V3; c: string; o?: object; rx?: number; ry?: number; arc?: number }> = ({ r, tube, p, c, o, rx = 0, ry = 0, arc = PI * 2 }) => (
  <mesh position={p} rotation={[rx, ry, 0]} material={mat(c, o)}><torusGeometry args={[r, tube, 6, 28, arc]} /></mesh>
);
const Star: React.FC<{ p: V3; s: number; c?: string }> = ({ p, s, c = "#fff6c0" }) => <Sph rad={0.1} p={p} sc={Math.max(0.001, s)} c={c} o={{ emissive: c, ei: 1.6 }} cast={false} ws={5} hs={4} />;
/** estrelinhas que estouram de um ponto entre a e a+len */
const Burst: React.FC<{ t: number; a: number; p: V3; n?: number; r?: number; len?: number; c?: string; sz?: number }> = ({ t, a, p, n = 12, r = 1.4, len = 0.8, c = "#fff0a0", sz = 1.4 }) => {
  const u = (t - a) / len; if (u <= 0 || u >= 1) return null;
  return <G p={p}>{Array.from({ length: n }, (_, i) => { const an = (i / n) * PI * 2 + rnd(i) * 0.4, rr = r * (0.4 + 0.6 * rnd(i + 5)) * u; return <Star key={i} p={[Math.cos(an) * rr, Math.sin(an) * rr * 0.9, 0.2]} s={sz * (1 - u) * (0.6 + 0.6 * rnd(i + 2))} c={c} />; })}</G>;
};

// ---------------------------------------------------------------- céus
const SkyG: React.FC<{ a: string; b: string; c: string }> = ({ a, b, c }) => {
  const tex = React.useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, a); gr.addColorStop(0.45, b); gr.addColorStop(0.64, c); gr.addColorStop(1, c);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [a, b, c]);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};

// ================================================================ R: o quartinho
export const RX = { stove: 1.6, man: [-0.4, 0, 0.1] as V3, manYaw: 0.45, panY: 1.0, panR: 1.18, tableX: -3.3 };
const PAN_C: V3 = [RX.stove, RX.panY, -0.7];
const panKind = (t: number): { kind: "none" | "candy" | "pea"; k: number } => {
  if (lastOf(t) || t < T.segun) return { kind: "pea", k: 1 };
  if (t < T.el + 0.1) return { kind: "none", k: 0 };
  if (t < T.asi - 0.02) return { kind: "candy", k: 0 };
  return { kind: "pea", k: ease(t, T.trigoEnd - 0.1, T.nuevo + 0.3) };
};
const lit = (t: number) => !(t >= T.que && t < T.el);
const NP = 62;
const ITEMS = Array.from({ length: NP }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / NP) * 0.98; return { x: Math.cos(a) * r, z: Math.sin(a) * r * 0.9, h: 1 - r * r, rr: rnd(i * 3 + 1) * 6.28 }; });
const CANDY = ["#ff6fa5", "#ffd23f", "#6fd36f", "#ff9a2f", "#6fc3ff"];
const PanItems: React.FC<{ t: number; tl: number }> = ({ t, tl }) => {
  const st = panKind(t); if (st.kind === "none") return null;
  const raw = "#c28a50", coat = "#f1dfae", col = qcol(raw, coat, Math.round(st.k * 6) / 6);
  return (
    <G p={PAN_C}>
      {ITEMS.map((it, i) => {
        const base = 0.12 + 0.3 * it.h, jit = st.kind === "pea" ? 0.05 * Math.abs(Math.sin(tl * SPD * 0.9 + i)) * (0.4 + it.h) : 0;
        if (st.kind === "candy") {
          const td = T.dulces - 0.25 + i * 0.012, u = prog(t, td, td + 0.45); if (t < td) return null;
          return <Box key={i} s={[0.2, 0.2, 0.2]} p={[it.x * 0.95, base + (1 - u * u) * 3.2, it.z * 0.95]} r={[it.rr, it.rr * 0.7, 0]} c={CANDY[i % 5]} o={{ rough: 0.4 }} cast={false} />;
        }
        return <Sph key={i} rad={0.13} p={[it.x, base + jit, it.z]} sc={[1.25 * (1 + 0.1 * st.k), 0.85 * (1 + 0.1 * st.k), 0.85 * (1 + 0.1 * st.k)]} r={[0, it.rr, it.rr * 0.4]} c={col} o={{ rough: 0.9 }} cast={false} ws={8} hs={6} />;
      })}
    </G>
  );
};
const Paddle: React.FC<{ hand: V3; tl: number; on: boolean }> = ({ hand, tl, on }) => {
  if (!on) return null;
  const a = tl * SPD, tip: V3 = [PAN_C[0] + 0.55 * Math.cos(a), PAN_C[1] + 0.25, PAN_C[2] + 0.5 * Math.sin(a)];
  const back: V3 = [hand[0] + (hand[0] - tip[0]) * 0.1, hand[1] + (hand[1] - tip[1]) * 0.1, hand[2] + (hand[2] - tip[2]) * 0.1];
  return <G><Pipe a={back} b={tip} rad={0.05} c="#a8743c" seg={6} /><Sph rad={0.2} p={tip} sc={[1.3, 0.35, 0.9]} c="#a8743c" ws={8} hs={6} cast={false} /></G>;
};
/** o homem no quartinho: mexendo (quadro zero e fecho), pensando diante do tacho vazio, junto da mesa */
export type Hun = { p: V3; yaw: number; pose: Pose; vis: boolean; paddle: boolean; cos: Costume };
export const FZ_MAN: V3 = [2.35, 0, -2.45], FZ_YAW = -0.3;
export const manR = (t: number): Hun => {
  const tl = tlOf(t), M: V3 = RX.man;
  if (lastOf(t) || t < T.segun) return { p: FZ_MAN, yaw: FZ_YAW, pose: stir(tl), vis: true, paddle: true, cos: YOUNG };
  if (t < T.el - 0.05) return { p: [-0.1, 0, 0.9], yaw: 0.85, pose: thinkDown, vis: true, paddle: false, cos: YOUNG };
  if (t < T.dia) { const u = ease(t, T.el, T.el + 0.6), ps = blendPose(thinkDown, stir(t, 0.3), u); return { p: [lerp(-0.1, M[0], u), 0, lerp(0.9, M[2], u)], yaw: lerp(0.85, RX.manYaw, u), pose: ps, vis: true, paddle: u > 0.5, cos: YOUNG }; }
  if (t < T.cacahuate) return { p: M, yaw: RX.manYaw, pose: { ...stir(t, -0.25) }, vis: true, paddle: true, cos: YOUNG };
  if (t < C4) return { p: M, yaw: RX.manYaw, pose: stir(t, 0.3), vis: true, paddle: true, cos: YOUNG };
  if (t < T.asi) return { p: [-2.0, 0, 0.9], yaw: 0.5, pose: { ...thinkDown, hx: 0.2 }, vis: true, paddle: false, cos: YOUNG };
  return { p: M, yaw: RX.manYaw, pose: stir(t, 0.3), vis: true, paddle: true, cos: YOUNG };
};
export const TABLE_ITEMS = { rice: [-3.95, 1.45, -1.9] as V3, bottle: [-2.65, 1.62, -1.9] as V3, bowl: [-3.3, 1.28, -1.9] as V3 };
export const RICE_SACK: V3 = [-3.95, 0.0, -1.9];
export const WHEAT_SACK: V3 = [3.55, 0.0, 0.1];
const riceState = (t: number) => ({ collapse: ease(t, T.dificil, T.dificil + 0.5) });
export const wheatPos = (t: number): V3 => { const u = prog(t, T.uso - 0.3, T.uso + 0.28), b = prog(t, T.uso + 0.28, T.uso + 0.8); return [WHEAT_SACK[0], 8 * (1 - u * u) + 0.55 * Math.abs(Math.sin(b * PI * 1.5)) * (1 - b), WHEAT_SACK[2]]; };
const Sack: React.FC<{ p: V3; c: string; band: string; k?: number; open?: boolean; hv?: number; t?: number }> = ({ p, c, band, k = 1, open = false, hv = 0.6, t = 0 }) => (
  <G p={p}>
    <Cyl rt={0.5} rb={0.58} h={1.15 * k} p={[0, 0.575 * k, 0]} c={c} seg={10} o={{ rough: 1 }} />
    <Cyl rt={0.54} h={0.12} p={[0, 0.78 * k, 0]} c={band} seg={10} cast={false} />
    <Sph rad={0.52} p={[0, 1.15 * k, 0]} sc={[1, 0.4 * k, 1]} c={c} o={{ rough: 1 }} ws={10} hs={6} />
    {open ? <Sph rad={0.46} p={[0, 1.2 * k, 0]} sc={[1, 0.4 + 0.1 * Math.sin(t * 3), 1]} c="#fffaf0" ws={10} hs={6} cast={false} /> : null}
    {hv > 0 ? <Sph rad={0.3} p={[0.05, 0.1, 0.5]} c={c} sc={[1, 0.5, 1]} cast={false} ws={6} hs={4} /> : null}
  </G>
);
const Bottle: React.FC<{ p: V3 }> = ({ p }) => (
  <G p={p}><Cyl rt={0.2} rb={0.22} h={0.62} p={[0, 0.31, 0]} c="#2a1608" seg={10} o={{ rough: 0.3 }} /><Cyl rt={0.08} h={0.2} p={[0, 0.72, 0]} c="#2a1608" seg={8} /><Cyl rt={0.1} h={0.08} p={[0, 0.85, 0]} c="#e0262b" seg={8} /><Cyl rt={0.205} h={0.26} p={[0, 0.3, 0]} c="#f4ead0" seg={10} cast={false} /></G>
);
const Bowl: React.FC<{ p: V3; col?: string; n?: number }> = ({ p, col = "#f4ead8", n = 9 }) => (
  <G p={p}>
    <Cyl rt={0.5} rb={0.3} h={0.32} p={[0, 0.16, 0]} c="#3f8fb8" seg={12} o={{ rough: 0.4 }} />
    {Array.from({ length: n }, (_, i) => <Sph key={i} rad={0.12} p={[(rnd(i) - 0.5) * 0.7, 0.36 + 0.06 * (i % 3), (rnd(i + 4) - 0.5) * 0.6]} sc={[1.25, 0.85, 0.85]} r={[0, rnd(i) * 6, 0]} c={col} cast={false} ws={8} hs={6} />)}
  </G>
);
const MemoryBubble: React.FC<{ t: number }> = ({ t }) => {
  const g = grow(t, T.dia, 0.35); if (g <= 0 || t >= T.cacahuate) return null;
  const wob = 0.06 * Math.sin(t * 3);
  return (
    <G p={[1.0, 4.35 + wob, 0.3]} sc={g * 0.92}>
      <Sph rad={0.18} p={[-1.45, -1.55, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} /><Sph rad={0.28} p={[-1.15, -1.1, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} />
      <Sph rad={1.0} sc={[1.25, 0.95, 0.5]} c="#fff8ea" o={{ emissive: "#fff2d8", ei: 0.6 }} cast={false} /><Sph rad={0.65} p={[-1.0, 0.35, 0]} sc={[1, 0.8, 0.5]} c="#fff8ea" o={{ emissive: "#fff2d8", ei: 0.6 }} cast={false} /><Sph rad={0.65} p={[1.05, 0.3, 0]} sc={[1, 0.8, 0.5]} c="#fff8ea" o={{ emissive: "#fff2d8", ei: 0.6 }} cast={false} />
      <G p={[0, -0.35, 0.4]} sc={1.2}><Bowl p={[0, 0, 0]} col="#f4ead8" n={10} /></G>
      <Star p={[-0.8, 0.5, 0.5]} s={0.8 + 0.4 * Math.sin(t * 8)} /><Star p={[0.85, 0.55, 0.5]} s={0.8 + 0.4 * Math.sin(t * 8 + 2)} />
    </G>
  );
};
const SoyDrops: React.FC<{ t: number }> = ({ t }) => {
  const a = T.soyaW - 0.05, b = T.soyaEnd; if (t < a || t > b + 0.4) return null;
  return <G>{Array.from({ length: 6 }, (_, i) => { const u = fract((t - a) * 1.8 + i / 6); if (t > b) return null; return <Sph key={i} rad={0.07} p={[TABLE_ITEMS.bottle[0] + (TABLE_ITEMS.bowl[0] - TABLE_ITEMS.bottle[0]) * u * 0.55 + 0.1, 1.95 - 0.55 * u * u - 0.2 * Math.sin(u * PI) , TABLE_ITEMS.bottle[2] + 0.3]} sc={[1, 1.4, 1]} c="#3a1c0a" cast={false} ws={6} hs={4} />; })}</G>;
};
const Room: React.FC<{ t: number; tl: number }> = ({ t, tl }) => {
  const fz = lastOf(t) || t < T.segun, L = lit(t), st = panKind(t), flick = 0.75 + 0.25 * Math.sin(tl * 17) * Math.sin(tl * 7.3), h = manR(t), hand = handOf(h.p, h.yaw, 1.3, h.pose, 1);
  const PC = ["#ff5fa0", "#f2b632", "#2fb3ae", "#ff8a2a"];
  return (
    <G>
      {/* chão, paredes e janela */}
      <Box s={[13, 1, 9]} p={[0, -0.5, 0.2]} c="#8a4a2a" />
      <Box s={[12.6, 0.1, 8.4]} p={[0, 0.02, 0.2]} c="#cf7a45" o={{ rough: 1 }} cast={false} />
      {[-4.5, -1.5, 1.5, 4.5].map((x, i) => <Box key={i} s={[1.4, 0.03, 8.4]} p={[x, 0.08, 0.2]} c="#e0905a" cast={false} />)}
      <Box s={[12.8, 6.2, 0.3]} p={[0, 3.1, -3.7]} c="#f8ecd0" />
      <Box s={[12.6, 0.9, 0.06]} p={[0, 0.45, -3.52]} c="#c0502e" cast={false} />
      <Box s={[0.3, 6.2, 8.4]} p={[-6.4, 3.1, 0.2]} c="#f4bf4a" />
      <Box s={[0.3, 6.2, 8.4]} p={[6.4, 3.1, 0.2]} c="#43b3ad" />
      <Box s={[1.9, 2.3, 0.14]} p={[0.0, 3.5, -3.5]} c="#7a4a2a" />
      <Quad w={1.55} h={1.95} p={[0.0, 3.5, -3.4]} c="#fff6d0" o={{ emissive: "#ffe9a0", ei: 1.1 }} cast={false} />
      <Box s={[0.08, 1.95, 0.05]} p={[0.0, 3.5, -3.36]} c="#7a4a2a" cast={false} /><Box s={[1.55, 0.08, 0.05]} p={[0.0, 3.5, -3.36]} c="#7a4a2a" cast={false} />
      <Quad w={1.7} h={6.4} p={[0.8, 2.4, -2.1]} r={[0.25, 0, -0.16]} c="#fff0b0" o={{ opacity: 0.16, emissive: "#fff0b0", ei: 1, depthWrite: false }} cast={false} />
      {/* papel picado */}
      {!fz ? <Cyl rt={0.02} h={12} p={[0, 5.2, -3.45]} r={[0, 0, PI / 2]} c="#5a3a20" seg={5} cast={false} /> : null}
      {!fz ? Array.from({ length: 15 }, (_, i) => <Box key={i} s={[0.62, 0.5, 0.03]} p={[-5.6 + i * 0.8, 4.92 + 0.03 * Math.sin(tl * 2 + i), -3.42]} r={[0, 0, 0.1 * Math.sin(tl * 2.2 + i * 1.3)]} c={PC[i % 4]} cast={false} />) : null}
      {/* prateleira com potes */}
      {!fz ? <Box s={[2.2, 0.1, 0.5]} p={[3.8, 3.3, -3.3]} c="#7a4a2a" /> : null}
      {!fz ? [0, 1, 2].map((i) => <Cyl key={i} rt={0.2} rb={0.22} h={0.5} p={[3.1 + i * 0.7, 3.65, -3.3]} c={["#d9534f", "#3f8fb8", "#f2b632"][i]} seg={10} />) : null}
      {/* a mesa dos ingredientes */}
      <Box s={[2.9, 0.14, 1.4]} p={[RX.tableX, 1.15, -1.9]} c="#a8693a" />
      {[[-1.3, -0.55], [1.3, -0.55], [-1.3, 0.55], [1.3, 0.55]].map(([dx, dz], i) => <Box key={i} s={[0.14, 1.12, 0.14]} p={[RX.tableX + dx, 0.57, -1.9 + dz]} c="#7a4a2a" />)}
      <Sack p={[TABLE_ITEMS.rice[0], 1.22, TABLE_ITEMS.rice[2]]} c="#f8f4ea" band="#e0262b" k={lerp(0.62, 0.3, riceState(t).collapse)} hv={0} />
      <Bottle p={[TABLE_ITEMS.bottle[0], 1.22, TABLE_ITEMS.bottle[2]]} />
      <Bowl p={[TABLE_ITEMS.bowl[0], 1.22, TABLE_ITEMS.bowl[2]]} col={qcol("#c28a50", "#f4ead8", Math.round(ease(t, T.harinaA, T.arrozAEnd) * 5) / 5)} />
      <SoyDrops t={t} />
      <MemoryBubble t={t} />
      {/* o saco de trigo entra */}
      <G vis={t >= T.uso - 0.3 && !lastOf(t)}><Sack p={wheatPos(t)} c="#e8c88a" band="#6a4a2a" open hv={0} t={t} /></G>
      {/* fogão a carvão e tacho */}
      <Box s={[2.5, 0.85, 2.0]} p={[RX.stove, 0.42, -0.7]} c="#3a3a44" />
      <Box s={[2.3, 0.14, 1.8]} p={[RX.stove, 0.88, -0.7]} c="#4a4a56" />
      <Box s={[1.1, 0.5, 0.06]} p={[RX.stove, 0.4, 0.33]} c="#16161a" cast={false} />
      <Quad w={0.9} h={0.34} p={[RX.stove, 0.4, 0.37]} c="#ff9a2a" o={{ emissive: "#ff7a10", ei: L ? 1.1 * flick + 0.3 : 0 }} cast={false} vis={L} />
      {!fz ? <Cyl rt={0.22} h={4.2} p={[RX.stove + 0.9, 3.1, -1.5]} c="#2a2a32" seg={10} /> : null}
      <Cyl rt={1.2} rb={1.0} h={0.34} p={[PAN_C[0], PAN_C[1] - 0.03, PAN_C[2]]} c="#b0622a" seg={22} o={{ metal: 0.35, rough: 0.4 }} />
      <Cyl rt={1.0} rb={0.98} h={0.04} p={[PAN_C[0], PAN_C[1] + 0.145, PAN_C[2]]} c="#2a1c14" seg={22} cast={false} />
      <PanItems t={t} tl={tl} />
      <Puffs t={tl} p={[PAN_C[0] - 0.7, PAN_C[1] + 0.5, PAN_C[2]]} n={6} period={2.6} rise={2.2} size={0.17} c="#fff7e6" on={st.kind === "pea" && st.k >= 0.99 || (st.kind === "pea" && st.k > 0) ? 1 : st.kind === "candy" ? 0.6 : 0} drift={[0.3, 0, 0]} />
      {/* o homem */}
      {h.vis ? <Worker p={h.p} yaw={h.yaw} pose={h.pose} t={tl} scale={1.3} c={h.cos} mustache={false} /> : null}
      <Paddle hand={hand} tl={tl} on={h.paddle} />
      {!h.paddle && t >= T.que && t < T.el ? <Pipe a={[RX.stove - 1.5, 0.95, 0.4]} b={[RX.stove - 0.95, 1.8, -0.4]} rad={0.05} c="#a8743c" seg={6} /> : null}
      <FlourArcs t={t} />
      <Burst t={t} a={T.nuevo} p={[PAN_C[0], 2.2, 0.6]} n={16} r={1.8} len={0.9} sz={1.6} />
    </G>
  );
};
/** farinha de trigo que voa do saco ao tacho (arcos de bolinhas brancas, vocabulário de jogo) */
const FlourArcs: React.FC<{ t: number }> = ({ t }) => {
  const a = T.harinaT + 0.05, b = T.trigoEnd + 0.15; if (t < a || t > b + 0.6) return null;
  const from: V3 = [WHEAT_SACK[0] - 0.1, 1.5, WHEAT_SACK[2]], to: V3 = [PAN_C[0] + 0.5, PAN_C[1] + 0.3, PAN_C[2] + 0.2];
  return (
    <G>{Array.from({ length: 16 }, (_, i) => {
      const u = fract((t - a) * 1.6 + i / 16); if (t > b) return null;
      return <Sph key={i} rad={0.1} p={[lerp(from[0], to[0], u), lerp(from[1], to[1], u) + 1.9 * Math.sin(u * PI), lerp(from[2], to[2], u)]} c="#fffaf0" o={{ emissive: "#fff6e0", ei: 0.6 }} cast={false} ws={6} hs={4} />;
    })}</G>
  );
};

// ================================================================ F: rua da fábrica
const doorOpen = (t: number) => (t < C2 ? 1 : 1 - ease(t, C2 + 0.05, C2 + 0.5));
export const NEWS_AT = (t: number): V3 => {
  const a = T.guerra - 0.35, b = T.guerraEnd + 0.05, u = ease(t, a, b);
  return [lerp(-5.5, -3.3, u), lerp(9.2, 3.0, u * u) + 0.3 * Math.sin(u * 9) * (1 - u), -2.32 + 0.0];
};
export const MAN_F = (t: number): { p: V3; yaw: number; pose: Pose; vis: boolean; bag: boolean; cos: Costume } => {
  if (t < T.segun || t >= C1 && t < T.pero) return { p: [0, -30, 0], yaw: 0, pose: idle(t), vis: false, bag: false, cos: YOUNG_TRAVEL };
  if (t < T.pero) { // chega de mala pela calçada e olha a fábrica
    const u = prog(t, T.segun, T.segun + 2.0), x = lerp(-5.2, -1.6, u), moving = u > 0 && u < 1;
    const look = ease(t, T.segun + 2.7, T.segun + 3.0);
    return { p: [x, 0, -1.0], yaw: lerp(1.45, 0.25, ease(t, T.segun + 2.0, T.segun + 2.7)), pose: moving ? { ...walk(t), l: A_(0.05, -0.12) } : { ...idle(t, -0.35 * look), l: A_(0.05, -0.12) }, vis: true, bag: true, cos: YOUNG_TRAVEL };
  }
  if (t < C2) return { p: [-1.4, 0, -1.0], yaw: 0.3, pose: idle(t, -0.3), vis: true, bag: true, cos: YOUNG_TRAVEL };
  if (t < T.esposa) return { p: [-1.1, 0, -1.0], yaw: 0.2, pose: slump(t), vis: true, bag: true, cos: YOUNG_TRAVEL };
  return { p: [-1.7, 0, 1.2], yaw: 0.1, pose: slump(t), vis: true, bag: true, cos: YOUNG_TRAVEL };
};
const BAGC = "#7a4a2a";
const Suitcase: React.FC<{ hand: V3 }> = ({ hand }) => (
  <G p={[hand[0], hand[1] - 0.26, hand[2]]}><Box s={[0.7, 0.5, 0.24]} c={BAGC} o={{ rough: 0.6 }} /><Box s={[0.72, 0.08, 0.26]} p={[0, 0.0, 0]} c="#c8a050" cast={false} /><Box s={[0.26, 0.06, 0.08]} p={[0, 0.3, 0]} c="#3a2418" cast={false} /></G>
);
const Facade: React.FC<{ t: number }> = ({ t }) => {
  const op = doorOpen(t), closed = t >= C2 + 0.45;
  const pk = clamp((t - (C2 + 0.45)) / 0.18), padY = lerp(3.4, 1.62, outBack(pk));
  return (
    <G>
      <Box s={[80, 0.4, 60]} p={[0, -0.2, 0]} c="#d9ad78" o={{ rough: 1 }} />
      <Box s={[44, 0.2, 3.4]} p={[0, 0.1, -0.8]} c="#ecd6ac" cast={false} />
      <Box s={[44, 0.04, 8]} p={[0, 0.02, 4.2]} c="#cc9a62" cast={false} />
      {[-6, -3, 3, 6].map((x, i) => <Box key={i} s={[0.6, 0.04, 8]} p={[x * 2.4, 0.04, 4.2]} c="#c08a55" cast={false} />)}
      <Box s={[22, 7.4, 5]} p={[0, 3.7, -5]} c="#dc6a3a" o={{ rough: 1 }} />
      <Box s={[22.2, 0.4, 5.2]} p={[0, 7.2, -5]} c="#9c3c24" />
      <Box s={[22.1, 1.0, 5.1]} p={[0, 0.5, -5]} c="#b9532e" />
      {[-8.2, -5.7, -3.6, 3.6, 5.7, 8.2].map((x, i) => (
        <G key={i}><Box s={[1.6, 1.9, 0.14]} p={[x, 4.0, -2.45]} c="#2a8c8a" /><Quad w={1.3} h={1.6} p={[x, 4.0, -2.37]} c="#ffe39a" o={{ emissive: "#ffd070", ei: 0.9 }} cast={false} /><Box s={[0.07, 1.6, 0.05]} p={[x, 4.0, -2.34]} c="#2a8c8a" cast={false} /><Box s={[1.3, 0.07, 0.05]} p={[x, 4.0, -2.34]} c="#2a8c8a" cast={false} /></G>
      ))}
      <Box s={[3.8, 4.3, 0.3]} p={[0, 2.15, -2.55]} c="#8a2f1c" />
      <Box s={[3.2, 3.8, 0.2]} p={[0, 1.9, -2.62]} c="#2b1810" />
      <Quad w={2.9} h={3.5} p={[0, 1.9, -2.48]} c="#ff9a3a" o={{ emissive: "#ff9a3a", ei: 0.7 }} cast={false} vis={op > 0.02} />
      {[-1, 1].map((sd) => (
        <G key={sd} p={[sd * 1.55, 0, -2.38]} r={[0, sd * -op * 1.55, 0]}>
          <Box s={[1.5, 3.7, 0.14]} p={[-sd * 0.75, 1.9, 0]} c="#2a9d9b" /><Box s={[1.1, 1.2, 0.05]} p={[-sd * 0.75, 2.7, 0.08]} c="#ffe39a" o={{ emissive: "#ffd070", ei: 0.5 }} cast={false} /><Box s={[1.2, 0.08, 0.05]} p={[-sd * 0.75, 1.2, 0.08]} c="#1c6e6c" cast={false} />
        </G>
      ))}
      <Box s={[6.4, 1.5, 0.3]} p={[0, 5.5, -2.5]} c="#fff3d1" />
      <Box s={[6.6, 0.18, 0.34]} p={[0, 6.3, -2.5]} c="#9c3c24" cast={false} />
      {[[-2.0, "#e0262b"], [0, "#2f80ed"], [2.0, "#f2b632"]].map(([x, c], i) => (
        <G key={i} p={[x as number, 5.5, -2.32]} r={[PI / 2, 0, 0]}><Cyl rt={0.55} h={0.14} c={c as string} seg={20} o={{ rough: 0.4 }} /><Cyl rt={0.4} h={0.16} c={qcol(c as string, "#ffffff", 0.35)} seg={20} cast={false} />{[-1, 1].map((s) => <Cyl key={s} rt={0.07} h={0.18} p={[s * 0.15, 0, 0.0]} r={[0, 0, 0]} c="#1c1208" seg={8} cast={false} />)}</G>
      ))}
      <Cyl rt={0.6} h={4.5} p={[7, 9.4, -5.6]} c="#8a3a24" seg={12} />
      <Puffs t={t} p={[7, 11.7, -5.6]} n={7} period={3.2} rise={3.5} size={0.7} c="#e8e8ee" on={t < C2 ? 1 : 0.4} drift={[1.2, 0, 0]} />
      {[8.5, 9.4].map((x, i) => <Box key={i} s={[1.0, 0.9, 0.9]} p={[x, 0.45 + i * 0.05, -1.0]} c={["#c8903c", "#b57a30"][i]} />)}
      {[-9.5, -8.6].map((x, i) => <Cyl key={i} rt={0.5} h={1.0} p={[x, 0.5, -1.2]} c={["#2f80ed", "#e0262b"][i]} seg={12} />)}
      {/* cadeia e cadeado */}
      <Box s={[3.5, 0.13, 0.12]} p={[0, 1.9, -2.2]} c="#8d949c" o={{ metal: 0.6 }} vis={closed} />
      <G p={[0, padY, -2.12]} vis={t >= C2 + 0.4}><Box s={[0.46, 0.4, 0.16]} c="#f2c230" o={{ metal: 0.5, rough: 0.35 }} /><Torus r={0.15} tube={0.04} p={[0, 0.22, 0]} c="#c0c4ca" arc={PI} /></G>
      {/* o jornal «GUERRA» (o título é rótulo na tela) */}
      <G p={NEWS_AT(t)} r={[0, 0, t < T.guerraEnd ? 0.5 * Math.sin(t * 9) * (1 - ease(t, T.guerra - 0.35, T.guerraEnd + 0.05)) : -0.07]} vis={t >= T.guerra - 0.4}>
        <Box s={[1.9, 2.4, 0.05]} c="#f4eede" /><Box s={[1.7, 0.55, 0.06]} p={[0, 0.8, 0]} c="#2a2a30" cast={false} />
        {[0.1, -0.15, -0.4, -0.65, -0.9].map((y, i) => <Box key={i} s={[1.5, 0.07, 0.06]} p={[0, y, 0]} c="#9a948a" cast={false} />)}
        <Box s={[0.6, 0.5, 0.06]} p={[0.55, -0.55, 0]} c="#b0aaa0" cast={false} />
      </G>
    </G>
  );
};
export const BOSS_AT = (t: number): { p: V3; pose: Pose; yaw: number; vis: boolean } => {
  if (t < T.jefe - 0.1 || t >= C2 + 0.0 && t < C2) return { p: [0, -30, 0], pose: idle(t), yaw: 0, vis: false };
  if (t >= C2 + 0.0) { return t < T.esposa ? { p: [1.4, 0, -1.2], pose: { ...idle(t, 0.1), l: A_(-0.7, -0.2, -0.6), r: A_(-0.7, 0.2, -0.6) }, yaw: -0.4, vis: true } : { p: [0, -30, 0], pose: idle(t), yaw: 0, vis: false }; }
  const u = ease(t, T.jefe, T.jefe + 1.3), x = lerp(0.0, 1.7, u), z = lerp(-2.0, -0.4, u);
  const alarm: Pose = { l: A_(0, -2.4 + Math.sin(t * 18) * 0.07, -0.2), r: A_(0, 2.4 - Math.sin(t * 18) * 0.07, -0.2), hx: -0.12, hy: 0, hz: Math.sin(t * 18) * 0.05, lean: -0.04, hop: 0.07 * Math.abs(Math.sin(t * 9)) };
  const ps = t < T.jefe + 1.3 ? walk(t) : t < T.espia - 0.1 ? idle(t) : t < T.espiaEnd + 0.3 ? alarm : { ...idle(t, 0.1), l: A_(-0.7, -0.2, -0.6), r: A_(-0.7, 0.2, -0.6) };
  return { p: [x, 0, z], pose: ps, yaw: lerp(0.0, -0.5, u), vis: true };
};
export const FAM = { wife: [-0.8, 0, 1.2] as V3, kids: [0.0, 0.62, 1.24, 1.86, 2.48].map((x): V3 => [x, 0, 1.5]) };
const Street: React.FC<{ t: number }> = ({ t }) => {
  const m = MAN_F(t), b = BOSS_AT(t), hl = handOf(m.p, m.yaw, 1.3, m.pose, -1);
  return (
    <G>
      <Facade t={t} />
      {m.vis ? <Worker p={m.p} yaw={m.yaw} pose={m.pose} t={t} scale={1.3} c={m.cos} mustache={false} /> : null}
      {m.vis && m.bag && t < T.esposa ? <Suitcase hand={hl} /> : null}
      {m.vis && m.bag && t >= T.esposa ? <G p={[m.p[0] + 0.5, 0.25, m.p[2] + 0.2]}><Box s={[0.7, 0.5, 0.24]} c={BAGC} /></G> : null}
      {b.vis ? <Worker p={b.p} yaw={b.yaw} pose={b.pose} t={t} scale={1.3} c={BOSS} mustache={false} /> : null}
      {t >= T.esposa + 0.15 ? <Worker p={FAM.wife} yaw={0.0} pose={idle(t)} t={t} scale={1.25} c={WIFE} mustache={false} /> : null}
      {FAM.kids.map((p, i) => { const g = grow(t, T.cinco + 0.04 + i * 0.17, 0.25); if (g <= 0) return null; return <Worker key={i} p={p} yaw={0.0} pose={idle(t + i * 0.5)} t={t + i * 0.5} scale={0.78 * g} c={KID(i)} mustache={false} />; })}
      <Burst t={t} a={T.guerraEnd + 0.05} p={[-3.3, 3.0, -2.0]} n={8} r={1.0} sz={1.0} c="#ffd0a0" />
      <Burst t={t} a={C2 + 0.62} p={[0, 1.6, -1.8]} n={10} r={1.4} sz={1.2} c="#ffd0a0" />
    </G>
  );
};

// ================================================================ FI: dentro da fábrica
const BTNC = ["#ffffff", "#e0262b", "#2f80ed", "#f2b632", "#5fbf6a", "#ff7ab0"];
const NBTN = 16;
export const beltPos = (t: number, i: number): { p: V3; vis: boolean } => {
  const u = fract(t * 0.5 + i / NBTN);
  if (u < 0.17) { const k = u / 0.17; return { p: [-3.3, 3.5 - 2.2 * k * k, 0.05 * Math.sin(i)], vis: true }; }
  if (u < 0.8) { const k = (u - 0.17) / 0.63; return { p: [-3.3 + 5.4 * k, 1.32, 0.12 * Math.sin(i * 2.1)], vis: true }; }
  const k = (u - 0.8) / 0.2; return { p: [2.1 + 0.5 * k, 1.32 - 1.0 * k * k, 0.1 * Math.sin(i * 2.1)], vis: true };
};
export const BELT_Z = 0;
export const BMAN: V3 = [-0.7, 0, -1.45];
const ThoughtHome: React.FC<{ t: number; p: V3 }> = ({ t, p }) => {
  const a = T.pensaba, g = grow(t, a, 0.35); if (g <= 0 || t > T.yEl) return null;
  const ar = prog(t, T.volver - 0.1, T.paisEnd - 0.1);
  return (
    <G p={p} sc={g}>
      <Sph rad={0.2} p={[-1.0, -1.35, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} /><Sph rad={0.3} p={[-0.7, -0.95, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.5 }} cast={false} />
      <Sph rad={1.1} sc={[1.3, 1, 0.5]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.6 }} cast={false} /><Sph rad={0.7} p={[-1.1, 0.4, 0]} sc={[1, 0.8, 0.5]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.6 }} cast={false} /><Sph rad={0.7} p={[1.2, 0.35, 0]} sc={[1, 0.8, 0.5]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.6 }} cast={false} />
      <G p={[0, -0.25, 0.4]} sc={0.8}>
        <Box s={[1.4, 0.8, 0.9]} p={[0, 0.4, 0]} c="#fff6e6" cast={false} /><Cone rad={1.1} h={0.6} seg={4} p={[0, 1.05, 0]} r={[0, PI / 4, 0]} sc={[1.25, 1, 0.8]} c="#4a5a74" cast={false} />
        <Box s={[0.32, 0.5, 0.05]} p={[0.0, 0.28, 0.47]} c="#c0502e" cast={false} /><Box s={[0.3, 0.3, 0.05]} p={[-0.45, 0.45, 0.47]} c="#f2d070" cast={false} /><Box s={[0.3, 0.3, 0.05]} p={[0.45, 0.45, 0.47]} c="#f2d070" cast={false} />
      </G>
      {ar > 0 ? <G p={[0, -0.15, 0.55]}><Torus r={1.0} tube={0.055} c="#ffb000" o={{ emissive: "#ffb000", ei: 0.8 }} arc={PI * 1.45 * ar} ry={0} rx={0} p={[0, 0, 0]} /><G p={[Math.cos(PI * 1.45 * ar) * 1.0, Math.sin(PI * 1.45 * ar) * 1.0, 0]} r={[0, 0, PI * 1.45 * ar + PI]}><Cone rad={0.16} h={0.34} seg={6} c="#ffb000" o={{ emissive: "#ffb000", ei: 0.8 }} cast={false} /></G></G> : null}
    </G>
  );
};
export const THOUGHT_AT: V3 = [1.5, 4.3, -1.0];
const Factory: React.FC<{ t: number }> = ({ t }) => {
  const p = (i: number) => beltPos(t, i);
  const ph = Math.abs(Math.sin(t * 5.2));
  const pose: Pose = { l: A_(-1.0 + 0.3 * Math.sin(t * 6), -0.2, -0.5), r: A_(-1.0 - 0.3 * Math.sin(t * 6), 0.2, -0.5), hx: 0.35, hy: 0.1 * Math.sin(t * 2), hz: 0, lean: 0.12, hop: 0.01 * ph };
  return (
    <G>
      <Box s={[34, 0.4, 24]} p={[0, -0.2, 0]} c="#cfa772" />
      <Box s={[34, 0.04, 6]} p={[0, 0.02, 1.5]} c="#e2c08a" cast={false} />
      <Box s={[34, 9, 0.4]} p={[0, 4.5, -4.2]} c="#d96b3c" />
      <Box s={[34, 1.0, 0.1]} p={[0, 0.5, -3.98]} c="#a9482a" cast={false} />
      <Box s={[0.4, 9, 24]} p={[-12, 4.5, 0]} c="#3aa6a2" /><Box s={[0.4, 9, 24]} p={[12, 4.5, 0]} c="#3aa6a2" />
      {[-3.8, 0.9, 5.6].map((x, i) => <G key={i}><Box s={[2.2, 2.8, 0.14]} p={[x, 5.7, -3.95]} c="#2a8c8a" /><Quad w={1.85} h={2.45} p={[x, 5.7, -3.86]} c="#fff0c0" o={{ emissive: "#ffe9a0", ei: 1.1 }} cast={false} /><Quad w={1.1} h={7.2} p={[x + 1.2, 2.6, -1.8]} r={[0.35, 0, -0.25]} c="#fff0b0" o={{ opacity: 0.12, emissive: "#fff0b0", ei: 1, depthWrite: false }} cast={false} /></G>)}
      <Cyl rt={0.14} h={30} p={[0, 7.0, -3.7]} r={[0, 0, PI / 2]} c="#2f80ed" seg={8} /><Cyl rt={0.12} h={30} p={[0, 6.6, -3.7]} r={[0, 0, PI / 2]} c="#f2b632" seg={8} />
      {[-4.5, 1.5, 7.5].map((x, i) => <G key={i} p={[x, 8.4, -1]}><Cyl rt={0.03} h={1.0} p={[0, 0.5, 0]} c="#333" seg={4} cast={false} /><Cone rad={0.7} h={0.5} seg={12} c="#4a8c5a" cast={false} /><Sph rad={0.2} p={[0, -0.28, 0]} c="#fff2b0" o={{ emissive: "#fff2b0", ei: 1.4 }} cast={false} /></G>)}
      {/* esteira */}
      <Box s={[6.6, 0.28, 1.25]} p={[-0.6, 1.0, BELT_Z]} c="#363b44" />
      {[-1, 1].map((s) => <Box key={s} s={[6.6, 0.16, 0.1]} p={[-0.6, 1.24, s * 0.66]} c="#f2b632" />)}
      {[-3.4, -1.4, 0.6, 2.0].map((x, i) => <Box key={i} s={[0.16, 0.9, 1.0]} p={[x, 0.45, BELT_Z]} c="#8d949c" />)}
      {Array.from({ length: 22 }, (_, i) => <Box key={i} s={[0.07, 0.03, 1.1]} p={[-3.7 + fract(i / 22 + t * 0.5 * 0.82 / 1.0 * 0.0 + t * 0.15) * 6.4, 1.155, BELT_Z]} c="#4a505c" cast={false} />)}
      <Cyl rt={1.0} rb={0.3} h={1.5} p={[-3.3, 4.4, 0]} c="#8d95a3" seg={14} /><Box s={[0.5, 0.5, 0.5]} p={[-3.3, 3.6, 0]} c="#6d7583" />
      {Array.from({ length: NBTN }, (_, i) => { const b = p(i); return <G key={i} p={b.p}><Cyl rt={0.23} h={0.09} c={BTNC[i % 6]} seg={14} o={{ rough: 0.4 }} cast={false} />{[-1, 1].map((s) => <Cyl key={s} rt={0.04} h={0.1} p={[s * 0.07, 0.01, 0]} c="#1c1208" seg={6} cast={false} />)}</G>; })}
      {/* caixa de botões */}
      <Box s={[1.6, 0.1, 1.5]} p={[2.9, 0.1, 0]} c="#a8693a" />{[-1, 1].map((s) => <Box key={s} s={[1.6, 0.9, 0.1]} p={[2.9, 0.5, s * 0.7]} c="#b87a45" />)}{[-1, 1].map((s) => <Box key={s} s={[0.1, 0.9, 1.5]} p={[2.9 + s * 0.75, 0.5, 0]} c="#b87a45" />)}
      {Array.from({ length: 12 }, (_, i) => <Cyl key={i} rt={0.2} h={0.08} p={[2.5 + 0.6 * rnd(i), 0.2 + 0.07 * (i % 4), -0.5 + 1.0 * rnd(i + 3)]} r={[0.2 * rnd(i), 0, 0.2]} c={BTNC[i % 6]} seg={12} cast={false} />)}
      <Worker p={BMAN} yaw={0} pose={pose} t={t} scale={1.3} c={YOUNG} mustache={false} />
      <ThoughtHome t={t} p={THOUGHT_AT} />
    </G>
  );
};

// ================================================================ P: o cacahuate gigante
const Giant: React.FC<{ t: number }> = ({ t }) => {
  const u = t - C5, spin = 0.5 + 0.6 * u, bounce = 0.12 * Math.abs(Math.sin(u * 5)) * Math.exp(-u * 0.5);
  const crujiente = prog(t, T.crujiente - 0.1, T.crujiente + 0.3);
  const SH = "#f3e2b4", NUT = "#c9955a";
  return (
    <G>
      <Box s={[60, 0.4, 40]} p={[0, -0.2, 0]} c="#ffd98a" o={{ rough: 1 }} />
      <Box s={[40, 20, 0.5]} p={[0, 10, -6]} c="#f7a64a" />
      {Array.from({ length: 7 }, (_, i) => <Box key={i} s={[40, 0.5, 0.06]} p={[0, 1.2 + i * 1.8, -5.7]} c="#ffbf6a" cast={false} />)}
      <Cyl rt={2.2} rb={2.4} h={0.3} p={[0, 0.15, 0.4]} c="#d44a3a" seg={28} />
      <G p={[0, 2.35 + bounce, 0.4]} r={[0.15, 0.5 * Math.sin(u * 0.9) , 0.12 * Math.sin(u * 2)]} sc={1.05 + 0.05 * crujiente + 0 * spin}>
        <Sph rad={1.0} p={[-0.8, 0, 0]} sc={[1.12, 0.8, 0.8]} c={NUT} ws={20} hs={14} o={{ rough: 0.8 }} />
        <Sph rad={1.0} p={[0.8, 0, 0]} sc={[1.12, 0.8, 0.8]} c={NUT} ws={20} hs={14} o={{ rough: 0.8 }} />
        <Sph rad={1.1} p={[-0.8, 0, 0]} sc={[1.12, 0.8, 0.8]} c={SH} ws={20} hs={14} o={{ rough: 1 }} cast={false} />
        <Sph rad={1.1} p={[0.8, 0, 0]} sc={[1.12, 0.8, 0.8]} c={SH} ws={20} hs={14} o={{ rough: 1 }} cast={false} />
        {Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996, y = 1 - (i / 45) * 2, r = Math.sqrt(1 - y * y), side = i % 2 ? 1 : -1; return <Sph key={i} rad={0.1 + 0.05 * rnd(i)} p={[side * 0.8 + Math.cos(a) * r * 1.25, y * 0.9, Math.sin(a) * r * 0.9]} c={i % 3 ? "#fff6d8" : "#e6cc8a"} ws={6} hs={4} cast={false} />; })}
      </G>
      <Burst t={t} a={T.crujiente} p={[0, 2.6, 1.6]} n={14} r={2.3} sz={1.6} c="#fff0a0" />
      <Burst t={t} a={T.crujiente + 0.3} p={[0, 2.6, 1.6]} n={10} r={1.6} sz={1.2} c="#ffd0a0" />
    </G>
  );
};

// ================================================================ M: a banca do mercado
const AWN = ["#e0262b", "#f2b632", "#2f9d9b", "#e9577f", "#5fbf6a"];
const Awning: React.FC<{ p: V3; w?: number; ci: number; tilt?: number }> = ({ p, w = 3.4, ci, tilt = -0.25 }) => (
  <G p={p} r={[tilt, 0, 0]}>{[-1, 0, 1].map((k) => <Box key={k} s={[w / 3, 0.14, 2.0]} p={[k * w / 3, 0, 0]} c={k === 0 ? "#fff6e0" : AWN[ci % 5]} cast={false} />)}</G>
);
const Stalls: React.FC<{ zs: number; xs: number[]; pil?: number }> = ({ zs, xs }) => (
  <G>
    {xs.map((x, i) => (
      <G key={i}>
        <Box s={[3.0, 1.1, 1.4]} p={[x, 0.55, zs]} c="#9b5a2a" />
        <Awning p={[x, 3.5, zs + 0.5]} ci={i} />
        {[-1, 1].map((s) => <Cyl key={s} rt={0.07} h={3.5} p={[x + s * 1.55, 1.75, zs + 1.2]} c="#7a4a2a" seg={6} cast={false} />)}
        {Array.from({ length: 7 }, (_, k) => <Sph key={k} rad={0.22} p={[x - 0.9 + (k % 4) * 0.6, 1.3 + (k > 3 ? 0.3 : 0), zs + (k > 3 ? 0.1 : -0.15)]} c={["#f08c1a", "#6cc04a", "#d63b2f", "#f2d030"][(i + k) % 4]} cast={false} ws={8} hs={6} />)}
      </G>
    ))}
  </G>
);
const Houses: React.FC<{ z: number; x0: number; x1: number; seed?: number }> = ({ z, x0, x1, seed = 0 }) => {
  const cols = ["#e9798f", "#f6c453", "#6fb8e8", "#9fd26a", "#f08a4a", "#c58be0"];
  const n = Math.floor((x1 - x0) / 3.6);
  return (
    <G>{Array.from({ length: n }, (_, i) => {
      const x = x0 + (i + 0.5) * ((x1 - x0) / n), h = 8 + 4 * rnd(i + seed), c = cols[(i + seed) % 6];
      return <G key={i}><Box s={[3.5, h, 3]} p={[x, h / 2, z]} c={c} o={{ rough: 1 }} /><Box s={[3.6, 0.3, 3.2]} p={[x, h, z]} c={qcol(c, "#ffffff", 0.4)} cast={false} />{[0, 1].map((r) => [-0.9, 0.9].map((dx, k) => <Box key={r * 2 + k} s={[0.9, 1.2, 0.08]} p={[x + dx, 3 + r * 3, z + 1.52]} c="#2a5c80" cast={false} />))}<Box s={[3.0, 0.1, 0.5]} p={[x, 2.2, z + 1.7]} c="#2a2a30" cast={false} /></G>;
    })}</G>
  );
};
const Bunting: React.FC<{ y: number; z: number; x0: number; x1: number; tl: number }> = ({ y, z, x0, x1, tl }) => {
  const PC = ["#ff5fa0", "#f2b632", "#2fb3ae", "#ff8a2a", "#9b5fc0"], n = Math.floor((x1 - x0) / 0.8);
  return <G><Cyl rt={0.02} h={x1 - x0} p={[(x0 + x1) / 2, y, z]} r={[0, 0, PI / 2]} c="#5a3a20" seg={4} cast={false} />{Array.from({ length: n }, (_, i) => <Box key={i} s={[0.62, 0.5, 0.03]} p={[x0 + i * 0.8 + 0.4, y - 0.3 + 0.03 * Math.sin(tl * 2 + i), z]} r={[0, 0, 0.1 * Math.sin(tl * 2.2 + i * 1.3)]} c={PC[i % 5]} cast={false} />)}</G>;
};
export const COUNTER_X = 0.75, VEND: V3 = [1.9, 0, 0.4], QX = -0.5, QZ = 0.4;
export type Cust = { p: V3; yaw: number; pose: Pose; vis: boolean; bag: boolean; cos: Costume };
export const custAt = (i: number, t: number): Cust => {
  const cos = CUST[i % CUST.length];
  if (t < TCL[i]) return { p: [0, -30, 0], yaw: 0, pose: idle(t), vis: false, bag: false, cos };
  const tleave = TSERVE(i) + 0.3;
  let slot = 0; for (let j = 0; j < i; j++) slot += 1 - ease(t, TSERVE(j) + 0.1, TSERVE(j) + 0.55);
  const target = QX - 0.95 * slot;
  if (t < tleave) {
    const x = Math.min(target, -3.7 + 4.4 * (t - TCL[i])), moving = x < target - 0.03 || Math.abs(target - (QX - 0.95 * slot)) > 0.01 && slot > 0 && prog(t, TSERVE(Math.max(0, i - 1)) + 0.1, TSERVE(Math.max(0, i - 1)) + 0.55) > 0 && prog(t, TSERVE(Math.max(0, i - 1)) + 0.1, TSERVE(Math.max(0, i - 1)) + 0.55) < 1;
    const handoff = t > TSERVE(i) - 0.35;
    const ps: Pose = moving ? walk(t + i) : handoff ? { ...idle(t + i), r: A_(-1.1, 0.15, -0.3) } : idle(t + i * 0.7);
    return { p: [x, 0, QZ], yaw: PI / 2, pose: ps, vis: true, bag: t >= TSERVE(i), cos };
  }
  const u = t - tleave, k = ease(u, 0, 0.45);
  return { p: [QX - 3.0 * u, 0, lerp(QZ, -1.1, k)], yaw: lerp(PI / 2, -PI / 2, ease(u, 0, 0.4)), pose: walk(t + i), vis: u < 3.0, bag: true, cos };
};
export const clientsServed = (t: number) => TCL.filter((_, i) => t >= TSERVE(i)).length;
const PBag: React.FC<{ p: V3; s?: number; open?: boolean }> = ({ p, s = 1, open }) => (
  <G p={p} sc={s}><Box s={[0.5, 0.65, 0.3]} p={[0, 0.32, 0]} c="#c8964f" o={{ rough: 1 }} /><Box s={[0.5, 0.16, 0.12]} p={[0, 0.7, 0.08]} c="#a8793a" cast={false} />{open ? <Sph rad={0.2} p={[0, 0.7, 0]} c="#f1dfae" cast={false} ws={6} hs={4} /> : null}</G>
);
const Market: React.FC<{ t: number }> = ({ t }) => {
  const v = t, served = TCL.findIndex((_, i) => v > TSERVE(i) - 0.45 && v < TSERVE(i) + 0.3);
  const vend: Pose = served >= 0 ? { ...idle(v), l: A_(-1.15, -0.1, -0.3), r: A_(-1.15, 0.1, -0.3) } : { ...idle(v), l: A_(-0.5, -0.1, -0.9), r: A_(-0.5, 0.1, -0.9), hx: 0.1 };
  const bagShow = t >= T.japones2 - 0.3;
  return (
    <G>
      <Box s={[70, 0.4, 50]} p={[0, -0.2, 0]} c="#d8aa6c" o={{ rough: 1 }} />
      {[-10, -6, -2, 2, 6, 10].map((x, i) => <Box key={i} s={[0.1, 0.03, 20]} p={[x, 0.03, 4]} c="#c89a5c" cast={false} />)}
      <Houses z={-11} x0={-18} x1={18} seed={1} />
      <Stalls zs={-5.2} xs={[-8.2, -4.6, -1.0, 6.6, 10.2]} />
      <Bunting y={6.4} z={-4.2} x0={-12} x1={12} tl={t} />
      {/* a banca do homem */}
      <Box s={[0.9, 1.1, 2.4]} p={[COUNTER_X, 0.55, 0.1]} c="#a8693a" /><Box s={[1.0, 0.1, 2.5]} p={[COUNTER_X, 1.15, 0.1]} c="#c88a52" />
      <Cyl rt={0.07} h={3.6} p={[3.3, 1.8, 1.25]} c="#7a4a2a" seg={6} cast={false} /><Cyl rt={0.07} h={3.6} p={[3.3, 1.8, -1.05]} c="#7a4a2a" seg={6} cast={false} />
      <G p={[COUNTER_X + 0.9, 3.6, 0.1]} r={[0, 0, -0.18]}>{[-1, 0, 1].map((k) => <Box key={k} s={[3.4, 0.14, 0.9]} p={[0, 0, k * 0.85]} c={k === 0 ? "#fff6e0" : "#e0262b"} cast={false} />)}</G>
      <Sack p={[COUNTER_X + 0.1, 1.2, -0.7]} c="#d8b070" band="#6a4a2a" k={0.5} open hv={0} t={t} />
      <Bowl p={[COUNTER_X - 0.05, 1.2, 0.5]} col="#f1dfae" n={12} />
      <PBag p={[COUNTER_X + 0.0, 1.2, 0.9]} />
      {t < T.japones2 - 0.1 ? <Worker p={VEND} yaw={-PI / 2} pose={vend} t={t} scale={1.3} c={YOUNG} mustache={false} /> : null}
      {Array.from({ length: NCL }, (_, i) => { const c = custAt(i, t); return c.vis && t < T.japones2 - 0.1 ? <G key={i}><Worker p={c.p} yaw={c.yaw} pose={c.pose} t={t + i} scale={1.15 + 0.06 * (i % 3)} c={c.cos} mustache={i % 3 === 0} />{c.bag ? <PBag p={[c.p[0] + (c.yaw > 0 ? 0.55 : -0.4), 0.8, c.p[2] + 0.25]} s={0.7} open /> : null}</G> : null; })}
      {/* a bolsa grande do close: o nome vira etiqueta */}
      <G p={[COUNTER_X, 1.2, 0.1]} vis={bagShow}><PBag p={[0, 0, 0]} s={1.5 * grow(t, T.japones2 - 0.3, 0.3)} open /><G p={[0, 0.3, 0.17]} sc={1.5 * grow(t, T.japones2 - 0.3, 0.3)}><Cyl rt={0.17} h={0.03} r={[PI / 2, 0, 0]} c="#fff6e0" seg={16} cast={false} /><Sph rad={0.07} p={[-0.05, 0, 0.03]} sc={[1.3, 0.9, 0.5]} c="#c9955a" cast={false} ws={6} hs={4} /><Sph rad={0.07} p={[0.06, 0, 0.03]} sc={[1.3, 0.9, 0.5]} c="#c9955a" cast={false} ws={6} hs={4} /></G></G>
      <Burst t={t} a={T.nombre} p={[COUNTER_X, 2.2, 0.8]} n={14} r={1.5} sz={1.4} />
    </G>
  );
};

// ================================================================ L: La Merced
const Merced: React.FC<{ t: number }> = ({ t }) => {
  const walkers = Array.from({ length: 6 }, (_, i) => { const u = fract(t * 0.07 + i / 6); return { x: (i % 2 ? 1 : -1) * (1.2 + 0.4 * (i % 3)), z: lerp(-1, -22, i % 2 ? u : 1 - u), yaw: i % 2 ? PI : 0, i }; });
  return (
    <G>
      <Box s={[60, 0.4, 70]} p={[0, -0.2, -10]} c="#d4a36a" o={{ rough: 1 }} />
      <Box s={[7, 0.05, 70]} p={[0, 0.04, -10]} c="#c18b53" cast={false} />
      {[-1, 1].map((sd) => <G key={sd}><Houses z={sd * 0 - 28} x0={-22} x1={22} seed={sd + 3} />
        {Array.from({ length: 6 }, (_, k) => { const z = 0 - k * 4.4; return <G key={k}><Box s={[3.2, 1.1, 2.4]} p={[sd * 4.8, 0.55, z]} c="#9b5a2a" /><Awning p={[sd * 4.4, 3.4, z + 0.2]} ci={k + (sd > 0 ? 2 : 0)} w={3.2} tilt={0} />{[0, 1, 2].map((q) => <Sph key={q} rad={0.3} p={[sd * 4.8 + (q - 1) * 0.7, 1.4, z]} c={["#f08c1a", "#d63b2f", "#6cc04a", "#f2d030"][(k + q) % 4]} cast={false} ws={8} hs={6} />)}</G>; })}
        <Houses z={-12} x0={sd * 7 - 0.5} x1={sd * 7 + 12 * sd} seed={7 + sd} /></G>)}
      <Bunting y={6.6} z={-2} x0={-6} x1={6} tl={t} /><Bunting y={6.2} z={-12} x0={-6} x1={6} tl={t + 1} />
      <G p={[0, 0, -26]}><Box s={[8, 7, 2]} p={[-6, 3.5, 0]} c="#e9798f" /><Box s={[8, 7, 2]} p={[6, 3.5, 0]} c="#f6c453" /><Box s={[8, 2, 2]} p={[0, 6.5, 0]} c="#f08a4a" /></G>
      {walkers.map((w) => <Worker key={w.i} p={[w.x, 0, w.z]} yaw={w.yaw} pose={walk(t + w.i)} t={t + w.i} scale={1.15} c={CUST[w.i % 6]} mustache={w.i % 3 === 0} />)}
    </G>
  );
};

// ================================================================ D: o cais (lembrança, cores suaves)
export const SHIP_X = (t: number) => 3.0 + 0.2 * (t - T.madre);
const Dock: React.FC<{ t: number }> = ({ t }) => {
  const sx = SHIP_X(t), bob = 0.07 * Math.sin(t * 1.6), u = t - T.madre;
  return (
    <G>
      <Box s={[120, 0.6, 90]} p={[0, -0.5, -10]} c="#8fcad9" o={{ rough: 0.4 }} />
      {Array.from({ length: 9 }, (_, i) => <Box key={i} s={[3.5, 0.04, 0.22]} p={[-8 + i * 3.1 + 1.2 * Math.sin(t * 0.8 + i), -0.18 + 0.03 * Math.sin(t * 1.4 + i), 4 - (i % 4) * 2.6]} c="#c8ecf4" cast={false} />)}
      <Box s={[11, 0.35, 3.4]} p={[-6.4, 0.2, 0.0]} c="#dcb68c" />
      {[-1.5, 1.5].map((z, i) => [-10.4, -8, -5.6, -3.2].map((x, k) => <Cyl key={i * 4 + k} rt={0.16} h={1.3} p={[x, -0.45, z]} c="#8a5a32" seg={6} />))}
      <Cyl rt={0.14} h={1.5} p={[-2.3, 0.95, 1.4]} c="#8a5a32" seg={6} /><Cyl rt={0.14} h={1.5} p={[-2.3, 0.95, -1.4]} c="#8a5a32" seg={6} />
      {/* o navio */}
      <G p={[sx, bob, -0.2]}>
        <Box s={[7.6, 2.1, 3.0]} p={[0, 0.7, 0]} c="#f3e8d4" /><Box s={[7.7, 0.5, 3.1]} p={[0, 0.2, 0]} c="#e58a7a" /><Box s={[7.7, 0.18, 3.1]} p={[0, 1.8, 0]} c="#c8553f" cast={false} />
        <Box s={[4.4, 1.5, 2.2]} p={[0.4, 2.55, 0]} c="#fbf4e6" />{[-1.4, -0.4, 0.6, 1.6].map((x, i) => <Sph key={i} rad={0.22} p={[x + 0.4, 2.6, 1.12]} c="#6a9ab8" sc={[1, 1, 0.3]} cast={false} />)}
        <Cyl rt={0.45} h={1.6} p={[0.8, 4.2, 0]} c="#e58a7a" seg={12} /><Cyl rt={0.47} h={0.25} p={[0.8, 4.9, 0]} c="#3a3a48" seg={12} cast={false} />
        <Puffs t={t} p={[0.8, 5.0, 0]} n={6} period={3} rise={3} size={0.5} c="#f4f4f8" drift={[-1.2, 0, 0]} />
        <Box s={[7.0, 0.1, 0.1]} p={[0, 2.35, 1.4]} c="#c8553f" cast={false} /><Box s={[0.1, 0.5, 0.1]} p={[-3.4, 2.1, 1.4]} c="#c8553f" cast={false} /><Box s={[0.1, 0.5, 0.1]} p={[-1.8, 2.1, 1.4]} c="#c8553f" cast={false} />
      </G>
      <G vis={sx - 3.5 < 4}><Worker p={[sx - 2.2, 1.78 + bob, 1.0]} yaw={0.4} pose={wave(t, 1.0)} t={t} scale={1.0} c={YOUNG_TRAVEL} mustache={false} /></G>
      <Worker p={[-1.9, 0.375, 0.0]} yaw={0.55} pose={wave(t, 0)} t={t} scale={1.25} c={MOTHER} mustache={false} />
      {u > 0 ? <Sph rad={1.6} p={[-2.0, 7.2, -14]} c="#fff0c8" o={{ emissive: "#ffe0a0", ei: 1.2 }} cast={false} /> : null}
      <Sph rad={0.1} p={[-2.2, 2.9, 0.3]} sc={Math.max(0.001, 1 * (0.5 + 0.5 * Math.sin(t * 6)))} c="#ffffff" cast={false} />
    </G>
  );
};
export const MOTHER_AT: V3 = [-1.9, 0.375, 0.0];
export const YM_AT = (t: number): V3 => [SHIP_X(t) - 2.2, 1.78, 1.0];

// ================================================================ G: o túmulo
export const GRAVE: V3 = [1.1, 0, -0.6];
const Flowers: React.FC<{ n: number; p: V3; r: number; t: number; a: number }> = ({ n, p, r, t, a }) => (
  <G p={p}>{Array.from({ length: n }, (_, i) => { const g = grow(t, a + i * 0.03, 0.3); if (g <= 0) return null; const an = i * 2.39996, rr = Math.sqrt((i + 0.5) / n) * r; return <Sph key={i} rad={0.17 * g} p={[Math.cos(an) * rr, 0.14 + 0.16 * (1 - rr / r), Math.sin(an) * rr * 0.7]} c={["#ff9f1c", "#ffb23f", "#ff8a1a", "#e0262b"][i % 4]} o={{ rough: 0.7 }} cast={false} ws={7} hs={5} />; })}</G>
);
export const OLDMAN = (t: number): { p: V3; yaw: number; pose: Pose; flower: boolean } => {
  const lay = ease(t, T.solo, T.solo + 0.9), yaw = Math.atan2(GRAVE[0] - (-1.1), GRAVE[2] - 1.3);
  const base: Pose = { l: A_(0.1, -0.12), r: A_(-0.35 + 0.1 * Math.sin(t * 1.5), 0.1, -0.9), hx: 0.3, hy: 0, hz: 0, lean: 0.06, hop: 0 };
  const bend: Pose = { l: A_(0.1, -0.12), r: A_(-0.8, 0.1, -0.5), hx: 0.4, hy: 0, hz: 0, lean: 0.3, hop: 0 };
  const rest: Pose = { ...idle(t, 0.5), lean: 0.12 };
  const ps = t < T.solo ? blendPose(rest, base, 0.0 + 0) : t < T.tumba ? blendPose(base, bend, lay) : blendPose(bend, rest, ease(t, T.tumba + 0.6, T.tumba + 1.6));
  return { p: [-0.4, 0, 1.3], yaw, pose: t < T.solo ? { ...idle(t, 0.35), lean: 0.1, r: A_(-0.35 + 0.05 * Math.sin(t * 1.5), 0.1, -0.9) } : ps, flower: t < T.tumba };
};
const Grave: React.FC<{ t: number }> = ({ t }) => {
  const o = OLDMAN(t), hand = handOf(o.p, o.yaw, 1.25, o.pose, 1);
  return (
    <G>
      <Box s={[70, 0.4, 50]} p={[0, -0.2, 0]} c="#86c46c" o={{ rough: 1 }} />
      <Box s={[24, 1.4, 0.4]} p={[0, 0.7, -6]} c="#d9c9a8" /><Box s={[24, 0.3, 0.6]} p={[0, 1.5, -6]} c="#c8b690" cast={false} />
      <G p={[-6, 0, -8]}><Cyl rt={0.35} h={4} p={[0, 2, 0]} c="#7a4a2a" seg={8} /><Sph rad={2.2} p={[0, 4.6, 0]} c="#4ea04a" /><Sph rad={1.6} p={[1.5, 3.9, 0.3]} c="#5fb55a" /><Sph rad={1.5} p={[-1.5, 4.0, 0]} c="#5fb55a" /></G>
      <Box s={[2.6, 0.3, 1.2]} p={[GRAVE[0], 0.15, GRAVE[2]]} c="#bdb8ae" />
      <Box s={[1.7, 1.9, 0.38]} p={[GRAVE[0], 1.2, GRAVE[2] - 0.2]} c="#cfcac0" />
      <Cyl rt={0.85} h={0.38} p={[GRAVE[0], 2.15, GRAVE[2] - 0.2]} r={[PI / 2, 0, 0]} c="#cfcac0" seg={18} />
      <Flowers n={26} p={[GRAVE[0] - 0.3, 0.3, GRAVE[2] + 0.55]} r={0.95} t={t} a={T.tumba + 0.1} />
      <Flowers n={8} p={[GRAVE[0] + 1.35, 0.1, GRAVE[2] + 0.1]} r={0.4} t={-9} a={-9} />
      <G p={[GRAVE[0] + 1.4, 0, GRAVE[2] + 0.35]}><Cyl rt={0.14} h={0.4} p={[0, 0.2, 0]} c="#fff2d0" seg={8} cast={false} /><Sph rad={0.1} p={[0, 0.5 + 0.03 * Math.sin(t * 9), 0]} sc={[0.7, 1.2, 0.7]} c="#ffd24a" o={{ emissive: "#ffb000", ei: 1.4 }} cast={false} ws={6} hs={5} /></G>
      <Worker p={o.p} yaw={o.yaw} pose={o.pose} t={t} scale={1.25} c={OLD} mustache={false} />
      {o.flower ? <G p={[hand[0], hand[1] - 0.1, hand[2] + 0.05]}>{[0, 1, 2].map((i) => <Sph key={i} rad={0.12} p={[0.1 * (i - 1), 0.12 + 0.03 * i, 0.0]} c={["#ff9f1c", "#e0262b", "#ffb23f"][i]} cast={false} ws={6} hs={5} />)}<Cyl rt={0.02} h={0.3} p={[0, -0.02, 0]} c="#3a8a3a" seg={4} cast={false} /></G> : null}
    </G>
  );
};

// ================================================================ o mundo
export const SKY: Record<Isl, [string, string, string]> = {
  R: ["#ffd9a8", "#ffe7c4", "#fff1da"], F: ["#4aa3e8", "#9bd0f5", "#fbe9c9"], FI: ["#8a6a50", "#a8845f", "#c9a577"], P: ["#ffcf70", "#ffd98a", "#ffe7b0"],
  M: ["#4aa3e8", "#9bd0f5", "#fbe9c9"], L: ["#55aaea", "#a5d5f5", "#fdebd0"], D: ["#f4b3a0", "#f9d0b4", "#fdecd2"], G: ["#a98ac4", "#ebaa9c", "#f7d5b3"],
};
export const CacahuateWorld: React.FC<{ t: number }> = ({ t }) => {
  const s = sceneAt(t), tl = tlOf(t), sk = SKY[s];
  return (
    <G>
      <SkyG a={sk[0]} b={sk[1]} c={sk[2]} />
      <G p={ISL[s]}>
        {s === "R" ? <Room t={t} tl={tl} /> : null}
        {s === "F" ? <Street t={t} /> : null}
        {s === "FI" ? <Factory t={t} /> : null}
        {s === "P" ? <Giant t={t} /> : null}
        {s === "M" ? <Market t={t} /> : null}
        {s === "L" ? <Merced t={t} /> : null}
        {s === "D" ? <Dock t={t} /> : null}
        {s === "G" ? <Grave t={t} /> : null}
      </G>
    </G>
  );
};
export const World = CacahuateWorld;
export { C1, C2, C3, C4, C5, C6, C7, sstep, ease };
