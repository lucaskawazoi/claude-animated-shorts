// Mundo do E28: a arcada de brinquedo do Acueducto del Padre Tembleque numa planície seca do centro do México. Tudo é função de t (sem estado).
// O quadro zero e o último plano COMPARTILHAM o estado «muro de adobe pronto, aduelas até a metade, o obreiro no topo assentando um adobe»;
// o gesto usa `tl = last ? t - LAST_T - DT : t` (um quadro antes do quadro zero no último quadro). Todo tempo vem de T (find/endOf).
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog, rnd } from "../../toy/kit";
import { Costume, Worker, poseOf } from "../../toy/worker";
import type { Pose, PoseName, Prop } from "../../toy/worker";
import { RMD, RM0, RMS, remRank, BRICKS, BH, C2, C3, C6, C7, CLEAR, DECK0, DK0, DK1, DP, JMAX, JMIN, NBR, NPAIR, NVOU, P, PH, PW, R, T, TH, TKEY0, TKEY1, TS1, tBuild, tRemove, tStone, ROWS } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
const grow = (t: number, a: number, d = 0.22) => (t < a ? 0 : Math.min(1, outBack(prog(t, a, a + d))));

// ---------------------------------------------------------------- estado por tempo
export const hookState = (t: number) => t < T.era || t >= T.barro2;
export const tlOf = (t: number) => (t >= T.barro2 ? t - LAST_T - DT : t);
const WB0 = tBuild(0), WB1 = tBuild(NBR - 1);
const bx = (j: number) => j * P;
export const TOPY = ROWS * BH;                                   // topo do muro (a fiada do alto)
export const CROWN: V3 = [0.2, TOPY, 0.0];                       // onde o obreiro fica no quadro zero
const DECKT = T.cerrEnd + 0.25;
const tBay = (j: number) => T.asi + 0.12 + ((j - JMIN) / (JMAX - JMIN)) * (T.kilEnd - T.asi - 1.0);

/** 1 = aduela assentada. j = 0 é o vão da história; os outros seguem a arcada */
const stoneVis = (j: number, side: 0 | 1, p: number, t: number): number => {
  if (j === 0) {
    if (hookState(t)) return p < (side === 0 ? 4 : 3) ? 1 : 0;
    if (t < T.pero) return 1;
    if (t < C2) return p < 4 ? 1 : 0;
    if (t < C3) return 1;
    if (t < T.encima) return 0;
    return grow(t, tStone(2 * p + side), 0.2);
  }
  if (hookState(t) || t < T.pero) return 1;
  if (t < T.asi) return 0;
  return grow(t, tBay(j) + (2 * p + side) * 0.03, 0.2);
};
/** chave: -1 oculta, 0 no alto … 1 assentada */
const keyU = (j: number, t: number): number => {
  if (j === 0) {
    if (hookState(t)) return -1;
    if (t < T.pero) return 1;
    if (t < DK0) return -1;
    if (t < C3) return ease(t, DK0, DK1);
    if (t < TKEY0) return -1;
    return ease(t, TKEY0, TKEY1);
  }
  if (hookState(t) || t < T.pero) return 1;
  if (t < T.asi) return -1;
  if (t < tBay(j) + 0.38) return -1;
  return ease(t, tBay(j) + 0.38, tBay(j) + 0.6);
};
const deckK = (j: number, t: number): number => {
  if (j === 0) {
    if (hookState(t)) return 0;
    if (t < T.pero) return 1;
    if (t < DECKT) return 0;
    return grow(t, DECKT, 0.3);
  }
  if (hookState(t) || t < T.pero) return 1;
  if (t < T.asi) return 0;
  return grow(t, tBay(j) + 0.62, 0.25);
};
const waterFront = (t: number) => (t >= T.y17 - 0.05 && t < T.barro2 ? -27 + (t - T.y17) * 17 : -1e9);

// ---------------------------------------------------------------- cores
const GROUND = "#d9a24f", GROUND2 = "#c78b3d", GROUND3 = "#e8bb6b";
const STONE = ["#a9a8b2", "#9696a2", "#b6b4bb"], KEYC = "#e2d9bc";
const ADOBE = ["#8a6a4a", "#9b7a55", "#7f6044", "#93724f"];
const WORKERC: Costume = { skin: "#b9774a", top: "#f5f0e2", bottom: "#f5f0e2", kilt: "#f5f0e2", kiltLen: 0.5, flare: 0.4, hat: "none", hatC: "#000", hair: "#1c1410", boot: "#9a6a3a", belt: "#c8a45a", sleeves: false };
const CROWDC: Costume[] = [
  { skin: "#a86a40", top: "#efe8d6", bottom: "#efe8d6", kilt: "#efe8d6", kiltLen: 0.5, flare: 0.4, hat: "none", hatC: "#000", hair: "#2a1a12", boot: "#8a5a32", sleeves: false, scarf: "#efe8d6" },
  { skin: "#b9774a", top: "#e8e0cc", bottom: "#e8e0cc", kilt: "#e8e0cc", kiltLen: 0.5, flare: 0.4, hat: "straw", hatC: "#d9b25a", hair: "#2a1a12", boot: "#8a5a32", sleeves: false, scarf: "#e8e0cc" },
  { skin: "#9e6038", top: "#f2ecda", bottom: "#f2ecda", kilt: "#f2ecda", kiltLen: 0.5, flare: 0.4, hat: "none", hatC: "#000", hair: "#1c1410", boot: "#8a5a32", sleeves: false, scarf: "#f2ecda" },
];
const FRAILEC: Costume = { skin: "#e0aa82", top: "#6b4a2a", bottom: "#6b4a2a", kilt: "#6b4a2a", kiltLen: 0.95, flare: 0.5, hat: "none", hatC: "#000", hair: "#e0aa82", boot: "#3a2b24", belt: "#efe2c4", sleeves: true, scarf: "#6b4a2a" };

// ---------------------------------------------------------------- personagens
export type Hun = { p: V3; yaw: number; pose: Pose; prop: Prop; vis: boolean; brick?: boolean };
const idleP = (t: number): Pose => poseOf("idle", t);
const lerpA = (a: Pose["l"], b: Pose["l"], u: number) => ({ rx: lerp(a.rx, b.rx, u), rz: lerp(a.rz, b.rz, u), el: lerp(a.el, b.el, u) });
void lerpA;
const brickPos = (k: number): V3 => { const b = BRICKS[Math.max(0, Math.min(NBR - 1, k))]; return [b.x, b.r * BH, 0.0]; };
const RIGHT_TOP: V3 = [P / 2 + 0.45, DECK0, 0.0];
const GROUP_P: V3 = [6.4, 0, 3.4];
export const FRIAR_P: V3 = [P * 1.5 + 0.3, 0, 3.7];

/** remoção de um adobe: sobe um pouco e sai pela frente (z>1), é levado de lado nas mãos do obreiro e cai no cesto do chão; depois fica empilhado no cesto */
const BINX = [-1.45, 1.45], BINZ = 1.95;
export const dropX = (rank: number) => BINX[rank % 2];
const brickRem = (k: number, u: number): V3 => {
  const b = BRICKS[k], dx = dropX(remRank(k)), st = Math.floor(remRank(k) / 2), rest = 0.62 + 0.8 * st;
  if (u < 0.3) { const a = ease(u, 0, 0.3); return [b.x, b.y + 0.3 * a, 1.15 * a]; }
  if (u < 0.62) { const a = ease(u, 0.3, 0.62); return [lerp(b.x, dx, a), b.y + 0.3, lerp(1.15, 1.45, a)]; }
  if (u < 1) { const a = ((u - 0.62) / 0.38) ** 2; return [dx, lerp(b.y + 0.3, rest, a), lerp(1.45, BINZ, Math.min(1, a * 1.4))]; }
  return [dx, rest, BINZ];
};
export const remWorker = (t: number, wi: number): Hun => {
  const tl = tlOf(t), mine = BRICKS.filter((b) => remRank(b.k) % 2 === wi).sort((a, b) => remRank(a.k) - remRank(b.k));
  const start = RM0 - 0.35, end = RM0 + (NBR - 1) * RMS + RMD + 0.2;
  if (t < start || t >= end) return { p: [0, -40, 0], yaw: 0, pose: idleP(t), prop: "none", vis: false };
  let i = 0; mine.forEach((b, n) => { if (t >= tRemove(b.k) - 0.12) i = n; });
  const b = mine[i], prev = mine[Math.max(0, i - 1)], u = clamp((t - tRemove(b.k)) / RMD), ledge = (r: number) => r * BH;
  const reach = t < tRemove(b.k) ? 0 : ease(u, 0, 0.25), carry = ease(u, 0.3, 0.62), cur = t >= tRemove(b.k) - 0.12;
  const x0 = i === 0 ? (wi ? 1.55 : -1.55) : dropX(remRank(prev.k)), xs = lerp(x0, b.x, reach), x = lerp(xs, dropX(remRank(b.k)), carry) * 0.8;
  const y = cur || i === 0 ? ledge(b.r) : ledge(prev.r);
  const pose = u < 0.62 && t >= tRemove(b.k) ? poseOf("pull", tl + wi) : poseOf("scoop", tl + wi);
  const c = Math.round(y / BH) - 1, sup = c < 0 || BRICKS.some((q) => q.r === c && Math.abs(x - q.x) <= q.w / 2 && t < tRemove(q.k) + 0.14);
  return { p: [x, y, 0.45], yaw: 0, pose, prop: "none", vis: sup };
};
const Bins: React.FC<{ t: number }> = ({ t }) => (t < RM0 - 0.4 || t >= T.yArco ? null : (
  <G>{BINX.map((x, i) => <G key={i} p={[x, 0, BINZ]}><Box s={[2.4, 0.6, 1.9]} p={[0, 0.3, 0]} c="#9a6a35" /><Box s={[2.1, 0.1, 1.6]} p={[0, 0.62, 0]} c="#6a4a25" cast={false} /></G>)}</G>
));
export const hero = (t: number): Hun => {
  const tl = tlOf(t), hide: Hun = { p: [0, -40, 0], yaw: 0, pose: idleP(t), prop: "none", vis: false };
  const pat = (n = 0): Pose => { const q = poseOf("pat", tl); return { ...q, lean: 0.22 + n }; };
  if (hookState(t)) return { p: [CROWN[0] - 0.9, CROWN[1] - 0.5, CROWN[2]], yaw: 0.9, pose: pat(0.4), prop: "none", vis: true, brick: true };
  if (t >= T.encima && t < T.cerraron) return { p: [0, CROWN[1] - 0.25, 0.1], yaw: 0, pose: pat(0.1), prop: "none", vis: true, brick: true };
  if (t >= T.barro1 && t < T.encima) {                                 // o muro sobe: ele vai e volta pela fiada e sobe com ela
    const kf = clamp((t - WB0) / (WB1 - WB0)) * (NBR - 1), k0 = Math.floor(kf), a = brickPos(k0), b = brickPos(Math.min(NBR - 1, k0 + 1)), u = kf - k0;
    const p: V3 = [lerp(a[0], b[0], u), lerp(a[1], b[1], ease(u, 0.0, 1.0)), 0.0];
    return { p, yaw: 0, pose: pat(), prop: "none", vis: true, brick: true };
  }
  if (t >= T.hasta && t < C3) return { p: RIGHT_TOP, yaw: -0.35, pose: { ...poseOf("present", tl), r: { rx: -1.25, rz: 0.35, el: -0.2 }, l: { rx: -1.25, rz: -0.35, el: -0.2 } }, prop: "none", vis: true };
  if (t >= T.cerraron && t < T.cerrEnd + 0.2) return { p: RIGHT_TOP, yaw: -0.35, pose: { ...poseOf("present", tl), r: { rx: -1.3, rz: 0.4, el: -0.2 }, l: { rx: -1.3, rz: -0.4, el: -0.2 } }, prop: "none", vis: true };
  if (t >= T.cerrEnd + 0.2 && t < T.quitaron) return { p: RIGHT_TOP, yaw: -0.2, pose: poseOf("cheer", tl), prop: "none", vis: true };
  if (t >= C7 && t < T.y17) {
    const w = Math.sin(tl * 2.4) > 0.2;
    return { p: [GROUP_P[0] + 0.0, 0, GROUP_P[2] - 0.5], yaw: -0.3, pose: w ? poseOf("walk", tl) : poseOf("idle", tl), prop: "none", vis: true };
  }
  return hide;
};
type CW = { p: V3; yaw: number; pose: PoseName; ph: number; ci: number; basket?: number };
export const crowd = (t: number): CW[] => {
  if (t >= T.barro1 && t < T.encima) {                            // trazem adobes em cestos
    const u = (n: number) => 2.95 + 1.55 * Math.sin(t * 1.5 + n * 2.1);
    return [-3.1, 3.1].map((x, i) => ({ p: [x, 0, u(i)] as V3, yaw: Math.cos(t * 1.5 + i * 2.1) < 0 ? 0 : PI, pose: "walk" as PoseName, ph: i * 1.3, ci: i, basket: 1 }));
  }
  if (t >= C7 && t < T.y17) {
    const f = FRIAR_P;
    return [
      { p: [f[0] - 1.9, 0, f[2] + 1.1] as V3, yaw: 0.9, pose: "walk", ph: 0.2, ci: 0, basket: 1 }, { p: [f[0] + 1.8, 0, f[2] + 0.5] as V3, yaw: -0.9, pose: "walk", ph: 1.0, ci: 1, basket: 1 },
      { p: [f[0] - 1.3, 0, f[2] - 1.4] as V3, yaw: 0.5, pose: "idle", ph: 0.5, ci: 2 }, { p: [f[0] + 1.5, 0, f[2] - 1.5] as V3, yaw: -0.5, pose: "pat", ph: 0.9, ci: 0, basket: 1 },
    ];
  }
  return [];
};

// ---------------------------------------------------------------- peças
const Torus: React.FC<{ r: number; tube: number; p: V3; c: string; o?: object; rx?: number }> = ({ r, tube, p, c, o, rx = PI / 2 }) => (
  <mesh position={p} rotation={[rx, 0, 0]} material={mat(c, o)}><torusGeometry args={[r, tube, 6, 28]} /></mesh>
);
const Ring: React.FC<{ p: V3; k: number; r0?: number; r1?: number; c?: string; rx?: number }> = ({ p, k, r0 = 0.3, r1 = 1.6, c = "#ffffff", rx = PI / 2 }) =>
  k > 0 && k < 1 ? <Torus r={lerp(r0, r1, k)} tube={0.07} p={p} c={c} rx={rx} o={{ opacity: 0.8 * (1 - k), emissive: c, ei: 0.6, depthWrite: false }} /> : null;
const q05 = (x: number) => Math.round(x * 20) / 20;
const Basket: React.FC<{ p: V3; yaw: number; sc?: number }> = ({ p, yaw, sc = 1 }) => (
  <G p={[p[0] + Math.sin(yaw) * 0.5 * sc, p[1] + 0.95 * sc, p[2] + Math.cos(yaw) * 0.5 * sc]} sc={sc}>
    <Cyl rt={0.3} rb={0.22} h={0.32} c="#9a6a35" seg={10} />
    <Box s={[0.3, 0.16, 0.2]} p={[-0.08, 0.2, 0]} c={ADOBE[0]} /><Box s={[0.3, 0.16, 0.2]} p={[0.1, 0.2, 0.06]} c={ADOBE[1]} r={[0, 0.5, 0]} />
  </G>
);
const Pillar: React.FC<{ x: number }> = ({ x }) => (
  <G p={[x, 0, 0]}>
    <Box s={[PW + 0.35, 0.3, DP + 0.35]} p={[0, 0.15, 0]} c="#85848f" />
    {Array.from({ length: 6 }, (_, i) => <Box key={i} s={[PW, DECK0 / 6 - 0.04, DP]} p={[0, 0.3 + (DECK0 - 0.3) * (i + 0.5) / 6, 0]} c={STONE[i % 3]} />)}
    <Box s={[PW + 0.18, 0.22, DP + 0.18]} p={[0, PH - 0.11, 0]} c="#8b8a96" />
  </G>
);
/** aduela do arco (índice 0..12, a 6 é a chave) */
const vouPos = (i: number): { th: number; rm: number; w: number } => { const th = PI - ((i + 0.5) * PI) / NVOU, rm = R + TH / 2; return { th, rm, w: rm * (PI / NVOU) * 0.96 }; };
const Vou: React.FC<{ cx: number; i: number; s: number; extra?: { dx: number; dy: number; dz: number; rz: number } }> = ({ cx, i, s, extra }) => {
  if (s <= 0.01) return null;
  const { th, rm, w } = vouPos(i), out = (1 - s) * 1.1, c = i === NPAIR ? KEYC : STONE[i % 3];
  const x = cx + (rm + out) * Math.cos(th) + (extra?.dx ?? 0), y = PH + (rm + out) * Math.sin(th) + (extra?.dy ?? 0), z = extra?.dz ?? 0;
  return <Box s={[w, TH, DP - 0.12]} p={[x, y, z]} r={[0, 0, th - PI / 2 + (extra?.rz ?? 0)]} sc={Math.max(0.05, s)} c={c} o={{ rough: 0.85 }} />;
};
const GHOST = "#bfe8ff";
const Support: React.FC<{ cx: number; a: number }> = ({ cx, a }) => {
  if (a <= 0.02) return null; const o = { opacity: q05(0.38 * a), emissive: GHOST, ei: 0.45, depthWrite: false };
  return (
    <G p={[cx, 0, 0]}>
      <Box s={[CLEAR - 0.14, PH, 1.2]} p={[0, PH / 2, 0]} c={GHOST} o={o} cast={false} />
      {Array.from({ length: 10 }, (_, i) => { const y = PH + ((i + 0.5) * (R - 0.05)) / 10, hw = Math.sqrt(R * R - (y - PH) * (y - PH)); return <Box key={i} s={[2 * hw - 0.1, (R - 0.05) / 10, 1.2]} p={[0, y, 0]} c={GHOST} o={o} cast={false} />; })}
    </G>
  );
};
/** molde de madeira (só fantasma): costelas em arco e escoras */
const Mould: React.FC<{ cx: number; a: number }> = ({ cx, a }) => {
  if (a <= 0.02) return null; const o = { opacity: q05(0.6 * a), emissive: "#7a4a1a", ei: 0.35, depthWrite: false }, c = "#9a6428";
  return (
    <G p={[cx, 0, 0]}>
      {[-0.55, 0.55].map((z) => Array.from({ length: 15 }, (_, i) => { const th = PI - ((i + 0.5) * PI) / 15, rr = R - 0.12; return <Box key={`${z}${i}`} s={[0.55, 0.16, 0.14]} p={[rr * Math.cos(th), PH + rr * Math.sin(th), z]} r={[0, 0, th - PI / 2]} c={c} o={o} cast={false} />; }))}
      {[-1.6, -0.8, 0, 0.8, 1.6].map((x) => <Box key={x} s={[0.16, Math.sqrt(Math.max(0.2, (R - 0.12) * (R - 0.12) - x * x)) + PH, 0.14]} p={[x, (Math.sqrt(Math.max(0.2, (R - 0.12) * (R - 0.12) - x * x)) + PH) / 2, 0.55]} c={c} o={o} cast={false} />)}
      {[1.0, 3.0, 5.0].map((y) => <Box key={y} s={[CLEAR - 0.3, 0.14, 0.14]} p={[0, y, 0.55]} c={c} o={o} cast={false} />)}
    </G>
  );
};
const Remnant: React.FC<{ cx: number; side: -1 | 1; rows: number }> = ({ cx, side, rows }) => (
  <G p={[cx, 0, 0]}>
    {BRICKS.filter((b) => b.r < rows && b.x * side > 0.2).map((b) => <Box key={b.k} s={[b.w - 0.02, BH - 0.02, 1.2]} p={[b.x, b.y, 0]} r={[0, rnd(b.k) * 0.06 - 0.03, 0]} c={["#9b7a55", "#8a6a4a", "#a58560"][b.k % 3]} o={{ rough: 1 }} />)}
  </G>
);
/** um vão da arcada: aduelas, chave, tabuleiro + canal, água */
const Bay: React.FC<{ j: number; t: number; wf: number }> = ({ j, t, wf }) => {
  const cx = bx(j), dk = deckK(j, t), ku = keyU(j, t), fallT = j === 0 && t >= T.pero && t < C2 ? t - T.solo1 : -1, tw = tlOf(t);
  const wl = cx - P / 2, wk = clamp((wf - wl) / P);
  return (
    <G>
      {Array.from({ length: NPAIR }, (_, p) => [0, 1].map((side) => {
        const i = side === 0 ? p : NVOU - 1 - p, s = stoneVis(j, side as 0 | 1, p, t);
        let ex: { dx: number; dy: number; dz: number; rz: number } | undefined;
        if (fallT >= 0 && p >= 2 && p < 4 && s > 0) {                 // sem apoio: as pedras de cima escorregam para o vão e caem
          const f = Math.max(0, fallT - 0.03 * (3 - p) - 0.04 * side), sg = side === 0 ? -1 : 1, vp = vouPos(i);
          const y0 = PH + vp.rm * Math.sin(vp.th), yy = Math.max(0.42, y0 - 11 * f * f) - y0;
          ex = { dx: -sg * Math.min(f, 0.7) * 1.3, dy: yy, dz: Math.min(f, 0.8) * 0.7, rz: -sg * Math.min(f, 0.9) * 2.4 };
        }
        return <Vou key={`${p}${side}`} cx={cx} i={i} s={s} extra={ex} />;
      }))}
      {ku >= 0 ? <G p={[0, (1 - ku) * 2.6, 0]}><Vou cx={cx} i={NPAIR} s={1} /></G> : null}
      {dk > 0.01 ? (
        <G p={[cx, 0, 0]} sc={[1, Math.max(0.01, dk), 1]}>
          <G p={[0, 0, 0]}>
            <Box s={[P + 0.02, 0.5, DP]} p={[0, DECK0 + 0.25, 0]} c="#9c9ba5" />
            <Box s={[P + 0.02, 0.45, 0.28]} p={[0, DECK0 + 0.725, 0.68]} c="#b2b1ba" /><Box s={[P + 0.02, 0.45, 0.28]} p={[0, DECK0 + 0.725, -0.68]} c="#b2b1ba" />
            <Box s={[P, 0.06, 1.1]} p={[0, DECK0 + 0.53, 0]} c="#7a5a3a" cast={false} />
          </G>
        </G>
      ) : null}
      {wk > 0.01 ? <G>
        <Box s={[P * wk, 0.22, 1.05]} p={[wl + (P * wk) / 2, DECK0 + 0.62, 0]} c="#2ea8f2" o={{ emissive: "#1d8ad8", ei: 0.55 }} cast={false} />
        {Array.from({ length: 5 }, (_, m) => { const x = wl + fract(tw * 1.4 + m / 5) * P; return x - wl < P * wk ? <Box key={m} s={[0.45, 0.06, 0.5]} p={[x, DECK0 + 0.75, (rnd(m + j) - 0.5) * 0.4]} c="#d8f1ff" o={{ emissive: "#ffffff", ei: 0.4 }} cast={false} /> : null; })}
      </G> : null}
    </G>
  );
};
/** o muro de adobe do vão 0: sobe adobe por adobe, sai adobe por adobe (de cima para baixo) e vira pilha no chão */
const Wall: React.FC<{ t: number }> = ({ t }) => {
  const hs = hookState(t);
  return (
    <G>
      {BRICKS.map((b) => {
        const col = ADOBE[(b.r + (b.k % 2)) % 4], tb = tBuild(b.k), tr = tRemove(b.k);
        if (hs) return <Box key={b.k} s={[b.w - 0.03, BH - 0.03, 1.3]} p={[b.x, b.y, 0]} c={col} o={{ rough: 1 }} />;
        if (t < tb || t < T.era) return null;
        if (t < tr) { const g = grow(t, tb, 0.2), dr = (1 - Math.min(1, g)) * 0.8; return g <= 0.01 ? null : <Box key={b.k} s={[b.w - 0.03, BH - 0.03, 1.3]} p={[b.x, b.y + dr, 0]} sc={Math.max(0.05, g)} c={col} o={{ rough: 1 }} />; }
        if (t >= T.yArco) return null;
        const u = clamp((t - tr) / RMD), rb = brickRem(b.k, u);
        return <Box key={b.k} s={[b.w - 0.03, BH - 0.03, 1.3]} p={rb} c={col} o={{ rough: 1 }} />;
      })}
    </G>
  );
};
/** régua de 40 m ao lado do pilar e prédio de 13 andares de brinquedo */
export const RX = P * 1.5 - 1.55, RZ = 1.7;
const Ruler: React.FC<{ t: number }> = ({ t }) => {
  const g = ease(t, T.arcos, T.cuarenta + 0.2); if (g <= 0.01 || t >= T.pero) return null; const h = DECK0 + 0.95;
  return (
    <G p={[RX, 0, RZ]}>
      <Box s={[0.16, h * g, 0.16]} p={[0, (h * g) / 2, 0]} c="#ffd400" o={{ emissive: "#ffb800", ei: 0.55 }} cast={false} />
      {Array.from({ length: 10 }, (_, i) => (i + 1) * 0.5 <= h * g / 1 ? <Box key={i} s={[i % 2 ? 0.4 : 0.62, 0.06, 0.1]} p={[i % 2 ? 0.2 : 0.31, (i + 1) * 0.94, 0]} c="#1c1c1c" cast={false} /> : null)}
      <Box s={[0.9, 0.12, 0.12]} p={[0.0, h * g, 0]} c="#ff3b30" o={{ emissive: "#ff3b30", ei: 0.8 }} cast={false} />
    </G>
  );
};
export const BLD: V3 = [-6.3, 0, 3.9];
export const FL = 0.72;
const Building: React.FC<{ t: number }> = ({ t }) => (
  <G p={BLD}>
    <Box s={[3.2, FL * 13, 3.0]} p={[0, (FL * 13) / 2, 0]} c="#f2e3c4" />
    <Box s={[3.4, 0.2, 3.2]} p={[0, FL * 13 + 0.1, 0]} c="#c0553a" />
    {Array.from({ length: 13 }, (_, f) => {
      const lit = t >= T.como + 0.05 + (f * (T.piso - T.como - 0.45)) / 12, y = FL * (f + 0.5);
      return (
        <G key={f}>
          <Box s={[3.26, 0.05, 3.06]} p={[0, FL * f + 0.02, 0]} c="#b89b6a" cast={false} />
          {[-0.9, 0, 0.9].map((x) => <Box key={x} s={[0.55, 0.38, 0.06]} p={[x, y, 1.52]} c={lit ? "#ffe27a" : "#6d96b8"} o={lit ? { emissive: "#ffcf3a", ei: 1.2 } : undefined} cast={false} />)}
        </G>
      );
    })}
  </G>
);

// ---------------------------------------------------------------- planície seca
const Sky850: React.FC = () => {
  const tex = React.useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#3f95e0"); gr.addColorStop(0.42, "#7fc0ee"); gr.addColorStop(0.58, "#f8dcae"); gr.addColorStop(0.66, "#f6c98c"); gr.addColorStop(1, "#f6c98c");
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
/** agaves: fileiras de rosetas de folhas azul-esverdeadas (instanciadas) */
const Agaves: React.FC = () => {
  const m = React.useMemo(() => {
    const rows: [number, number][] = [[-7.5, 0], [-11, 1], [-15, 2], [16, 3], [21, 4]], per = 26, nl = 6, geo = new THREE.ConeGeometry(0.2, 1.5, 4);
    const inst = new THREE.InstancedMesh(geo, mat("#4e9c86", { rough: 0.8 }), rows.length * per * nl), d = new THREE.Object3D(); let n = 0;
    for (const [z, ri] of rows) for (let i = 0; i < per; i++) {
      const x = -36 + i * 4.4 + rnd(i + ri * 31) * 1.2, zz = z + rnd(i * 3 + ri) * 1.2, sc = 0.8 + 0.5 * rnd(i + ri * 11 + 5);
      for (let l = 0; l < nl; l++) { const a = (l / nl) * PI * 2 + rnd(i + l) * 0.5; d.position.set(x + Math.cos(a) * 0.18 * sc, 0.55 * sc, zz + Math.sin(a) * 0.18 * sc); d.rotation.set(0, -a, 0.75 + 0.15 * rnd(l + i)); d.rotateZ(0); d.scale.setScalar(sc); d.updateMatrix(); inst.setMatrixAt(n++, d.matrix); }
    }
    inst.castShadow = false; inst.receiveShadow = true; return inst;
  }, []);
  return <primitive object={m} />;
};
const Cactus: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <G p={p} sc={s}>
    <Cyl rt={0.28} rb={0.3} h={2.6} p={[0, 1.3, 0]} c="#4f8f3a" seg={8} /><Sph rad={0.28} p={[0, 2.6, 0]} c="#4f8f3a" ws={8} hs={6} />
    <Cyl rt={0.18} h={0.8} p={[0.45, 1.4, 0]} r={[0, 0, 1.57]} c="#4f8f3a" seg={7} /><Cyl rt={0.18} h={0.9} p={[0.8, 1.85, 0]} c="#4f8f3a" seg={7} /><Sph rad={0.18} p={[0.8, 2.3, 0]} c="#4f8f3a" ws={7} hs={5} />
    <Cyl rt={0.16} h={0.6} p={[-0.38, 1.0, 0]} r={[0, 0, 1.57]} c="#4f8f3a" seg={7} /><Cyl rt={0.16} h={0.7} p={[-0.65, 1.3, 0]} c="#4f8f3a" seg={7} />
    <Sph rad={0.1} p={[0, 2.8, 0.1]} c="#ff6fa0" ws={6} hs={4} cast={false} />
  </G>
);
const DryTree: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <G p={p} sc={s}>
    <Cyl rt={0.16} rb={0.26} h={2.0} p={[0, 1.0, 0]} c="#6e4a2a" seg={6} /><Cyl rt={0.08} rb={0.12} h={1.2} p={[0.45, 2.1, 0]} r={[0, 0, -0.8]} c="#6e4a2a" seg={5} />
    <Sph rad={0.95} p={[-0.1, 2.7, 0]} sc={[1.3, 0.7, 1]} c="#8a8a34" ws={8} hs={6} /><Sph rad={0.6} p={[0.8, 2.9, 0.2]} sc={[1.2, 0.7, 1]} c="#9a9a3c" ws={8} hs={6} />
  </G>
);
const Mountains: React.FC = () => (
  <G>
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * PI * 2 + 0.2, rd = 210 + 40 * rnd(i + 4), rr = 34 + 26 * rnd(i + 9);
      return <Sph key={i} rad={rr} p={[Math.sin(a) * rd, -rr * 0.5, Math.cos(a) * rd * (Math.cos(a) > 0 ? 0.8 : 1)]} sc={[1.9, 0.95, 1]} r={[0, a, 0]} c={["#b97a62", "#a56a6e", "#c08a68", "#9a6478"][i % 4]} cast={false} ws={14} hs={8} />;
    })}
  </G>
);
const Field: React.FC<{ tw: number }> = ({ tw }) => (
  <G>
    <Box s={[1000, 1, 800]} p={[0, -0.5, 0]} c={GROUND} o={{ rough: 1 }} />
    {Array.from({ length: 40 }, (_, i) => <Box key={i} s={[3 + 8 * rnd(i), 0.05, 1 + 2.4 * rnd(i + 2)]} p={[(rnd(i + 5) - 0.5) * 90, 0.03 + (i % 4) * 0.004, (rnd(i + 9) - 0.5) * 60 + 6]} r={[0, 0.7 * (rnd(i + 3) - 0.5), 0]} c={[GROUND2, GROUND3, "#bd8240"][i % 3]} cast={false} />)}
    <Box s={[16, 0.05, 7.5]} p={[0, 0.05, 2.2]} c="#b98040" cast={false} />
    {[[-9, 9, 0.5], [11, 8, 1.2], [-17, 6, 0.2], [24, 7, 0.8], [3, 11, 1.0]].map((q, i) => <Sph key={i} rad={0.5 + 0.2 * (i % 3)} p={[q[0], 0.2, q[1]]} sc={[1.3, 0.55, 1]} r={[0, q[2], 0]} c={["#9e7c5a", "#8a6a4a", "#a88a66"][i % 3]} ws={7} hs={5} />)}
    <Agaves />
    {[[-20, -6], [14, -9], [30, -5], [-30, -10], [44, -8], [8, 18], [-22, 15]].map((q, i) => <Cactus key={i} p={[q[0], 0, q[1]]} s={0.9 + 0.35 * (i % 3)} />)}
    <DryTree p={[-6.7, 0, -5.2]} s={1.1} /><DryTree p={[9.6, 0, -6.4]} s={0.95} /><DryTree p={[-13, 0, 8.5]} s={1.0} />
    {Array.from({ length: 36 }, (_, i) => <Sph key={i} rad={0.035 + 0.02 * rnd(i + 4)} p={[-34 + 68 * fract(tw * (0.04 + 0.03 * rnd(i)) + rnd(i + 1)), 0.4 + 7 * rnd(i + 2), -9 + 11 * rnd(i + 3)]} c="#f0cf92" o={{ emissive: "#f0cf92", ei: 0.5 }} cast={false} ws={4} hs={3} />)}
  </G>
);

/** brilho e anéis quando a chave assenta (CLAC) e quando o arco fica de pé sozinho */
const Sparks: React.FC<{ t: number }> = ({ t }) => {
  const at = (u0: number, u1: number, y: number) => { const u = (t - u0) / (u1 - u0); return u <= 0 || u >= 1 ? null : u; };
  const a = at(TKEY1, TKEY1 + 0.8, 0), b = at(T.solo2End + 0.1, T.sinMoldeEnd + 0.4, 0), c = at(DK1, DK1 + 0.8, 0);
  const rings = (u: number | null, y: number) => u === null ? null : <G><Ring p={[0, y, 0.9]} k={clamp(u)} r0={0.5} r1={2.8} c="#ffffff" rx={0} /><Ring p={[0, y, 0.9]} k={clamp(u - 0.12)} r0={0.5} r1={3.6} c="#ffd400" rx={0} />
    {Array.from({ length: 12 }, (_, i) => { const an = (i / 12) * PI * 2, k = clamp(u); return k < 1 ? <Sph key={i} rad={0.1 * (1 - k * 0.6)} p={[Math.cos(an) * (0.8 + 2.2 * k), y + Math.sin(an) * (0.8 + 2.2 * k), 1.0]} c="#fff6c0" o={{ emissive: "#ffe27a", ei: 1.6 }} cast={false} ws={5} hs={4} /> : null; })}</G>;
  const sh = b === null ? null : <G>{Array.from({ length: 14 }, (_, i) => { const an = PI * (i / 13), k = 0.5 + 0.5 * Math.sin(t * 9 + i * 2), rr = R + 0.15 + 0.55 * rnd(i); return <Sph key={i} rad={0.11 * k} p={[Math.cos(an) * rr, PH + Math.sin(an) * rr, 1.0]} c="#fffbe0" o={{ emissive: "#fff2a8", ei: 1.8 }} cast={false} ws={5} hs={4} />; })}</G>;
  return <G>{rings(a, PH + R + TH / 2)}{rings(c, PH + R + TH / 2)}{sh}</G>;
};

export const TembleWorld: React.FC<{ t: number }> = ({ t }) => {
  const tl = tlOf(t), wf = waterFront(t), h = hero(t), cw = crowd(t), hs = hookState(t);
  const bays: number[] = []; for (let j = JMIN; j <= JMAX; j++) bays.push(j);
  const piers: number[] = []; for (let i = JMIN; i <= JMAX + 1; i++) piers.push((i - 0.5) * P);
  const fr = t >= C7 && t < T.y17, fp = FRIAR_P, fy = t >= T.dirigio ? 0.45 : -0.62;
  const sup = t >= T.algo - 0.15 && t < C3 ? Math.min(1, (t - (T.algo - 0.15)) / 0.3) * (0.85 + 0.15 * Math.sin(t * 6)) : 0;
  const mould = t >= C3 && t < T.pero2 + 1.4 ? (t < T.madera2 + 0.3 ? Math.min(1, (t - C3) / 0.3) : 1 - clamp((t - (T.madera2 + 0.3)) / 0.8)) : 0;
  const wall = !hs ? t >= T.barro1 && t < T.asi : true;
  const remn = t >= C6 && t < T.barro2;
  const handY = h.p[1] + (h.brick ? 0.42 : 0);
  return (
    <G>
      <Sky850 /><Mountains /><Field tw={tl} />
      {piers.map((x) => <Pillar key={x} x={x} />)}
      {bays.map((j) => <Bay key={j} j={j} t={t} wf={wf} />)}
      <Support cx={0} a={sup} /><Mould cx={0} a={mould} />
      {wall ? <Wall t={t} /> : null}
      {remn ? <><Remnant cx={bx(2)} side={-1} rows={4} /><Remnant cx={bx(4)} side={1} rows={3} /><Remnant cx={bx(1)} side={1} rows={2} /><Remnant cx={bx(6)} side={-1} rows={4} /></> : null}
      <Ruler t={t} />
      {t >= T.como - 0.1 && t < T.pero ? <Building t={t} /> : null}
      <Sparks t={t} />
      {h.vis ? <Worker p={h.p} yaw={h.yaw} pose={h.pose} t={tl} scale={1.1} c={WORKERC} prop={h.prop} /> : null}
      {h.vis && h.brick ? <Box s={[0.62, 0.3, 0.38]} p={[h.p[0] + Math.sin(h.yaw) * 0.62, handY + 0.55 + 0.05 * Math.abs(Math.sin(tl * 9.5)), h.p[2] + Math.cos(h.yaw) * 0.62]} r={[0, h.yaw, 0]} c={ADOBE[1]} o={{ rough: 1 }} /> : null}
      {[0, 1].map((wi) => { const r = remWorker(t, wi); return r.vis ? <Worker key={wi} p={r.p} yaw={r.yaw} pose={r.pose} t={tl + wi} c={CROWDC[wi]} scale={1.05} mustache={wi === 0} /> : null; })}
      <Bins t={t} />
      {cw.map((m, i) => <G key={i}><Worker p={m.p} yaw={m.yaw} pose={poseOf(m.pose, tl + m.ph)} t={tl + m.ph} c={CROWDC[m.ci]} scale={1.05} mustache={i % 2 === 0} />{m.basket ? <Basket p={m.p} yaw={m.yaw} sc={1.05} /> : null}</G>)}
      {fr ? <>
        <Worker p={fp} yaw={fy} pose={t >= T.dirigio ? { ...poseOf("point", tl), r: { rx: -0.1, rz: 1.5, el: -0.1 } } : poseOf("idle", tl)} t={tl} scale={1.12} c={FRAILEC} mustache={false} />
        <G p={[fp[0], fp[1] + 1.87 * 1.12, fp[2]]} r={[0, fy, 0]}><mesh rotation={[PI / 2, 0, 0.75 * PI]} material={mat("#3a2418")}><torusGeometry args={[0.3 * 1.12, 0.05 * 1.12, 6, 20, 1.5 * PI]} /></mesh></G>
      </> : null}
    </G>
  );
};
export const World = TembleWorld;
export { Cone };
