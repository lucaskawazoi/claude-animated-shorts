// Mundo do E27: o iglu de brinquedo (blocos de NEVE em espiral) num campo de neve do Ártico. Tudo é função de t (sem estado).
// O quadro zero e o último plano COMPARTILHAM o estado «iglu quase pronto, construtor dentro com o bloco-chave no buraco»;
// o gesto usa `tl = last ? t - LAST_T - DT : t` (um quadro antes do quadro zero no último quadro). Todo tempo vem de T (find/endOf).
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Quad, Sph, V3, clamp, ease, fract, lerp, mat, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Worker } from "../../toy/worker";
import type { Pose, Prop } from "../../toy/worker";
import { C1, C3, C4, C5, C6, C7, IA, NB, T, TBLK } from "./cues";

const PI = Math.PI;
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const grow = (t: number, a: number, d = 0.25) => (t < a ? 0 : Math.min(1, outBack(prog(t, a, a + d))));

// ---------------------------------------------------------------- geometria do iglu
export const R = 2.9, DK = 0.5, KC = 6, THMAX = (72 * PI) / 180, DEL = THMAX / KC, RC = R + DK / 2;
export const HOLE_Y = R * Math.sin(THMAX), HOLE_R = R * Math.cos(THMAX);
export const DAIS = 0.4, HS = 1.1;
const NK = [18, 17, 16, 13, 11, 7];
export const PHI0 = -PI / 2, PHID = -0.45;                    // a emenda da espiral fica atrás; a porta (a cortar) à direita-fundo
export type Blk = { k: number; i: number; n: number; th: number; ph: number; w: number; h: number; idx: number; door: boolean };
export const BLOCKS: Blk[] = (() => {
  const out: Blk[] = []; let idx = 0;
  for (let k = 0; k < KC; k++) for (let i = 0; i < NK[k]; i++) {
    const n = NK[k], th = (k + (i + 0.5) / n) * DEL, ph = PHI0 + (2 * PI * (i + 0.5)) / n;
    out.push({ k, i, n, th, ph, w: ((2 * PI * RC * Math.cos(th)) / n) * 0.97, h: RC * DEL * 0.96, idx: idx++, door: k === 0 && Math.abs(Math.atan2(Math.sin(ph - PHID), Math.cos(ph - PHID))) < 0.36 });
  }
  return out;
})();
export const blkPos = (b: Blk, rr = RC): V3 => [rr * Math.cos(b.th) * Math.cos(b.ph), rr * Math.sin(b.th), rr * Math.cos(b.th) * Math.sin(b.ph)];

// ---------------------------------------------------------------- estado por tempo
const lastOf = (t: number) => t >= T.bloque2;
export const tlOf = (t: number) => (lastOf(t) ? t - LAST_T - DT : t);
export const nPlaced = (t: number) => (t < T.trucoNo || lastOf(t) || t >= T.agujero + 1 ? NB : TBLK.filter((x) => x <= t).length);
const doorT = T.puerta + 0.5;
export const cutAt = (t: number) => {
  if (lastOf(t)) return 1;
  if (t < T.trucoNo) return 1;
  if (t < C3) return 0;
  if (t < T.asi) return 1;
  if (t < C4) return 0;
  if (t < C6) return 1;
  return 0;
};
export const seated = (t: number) => t >= T.tapon + 0.05 && !lastOf(t);

// ---------------------------------------------------------------- cores
const SNOW = ["#eef4fa", "#e1ebf5", "#f4f8fc"], GROUND = "#d4e0ec", GROUND2 = "#c3d3e4", BLUE = "#a9bfd6";
const KEYC = "#f6fafe";
const PARKA = { skin: "#c98a5b", top: "#9b6a3c", bottom: "#5a3d22", kilt: "#9b6a3c", kiltLen: 0.5, flare: 0.46, hat: "hood" as const, hatC: "#8f5f33", boot: "#3f2a18", sleeves: true, trim: "#efe4cf" };
export const PARKA_H = PARKA;
export const PARKA_W = { skin: "#d49a6a", top: "#3f7f8f", bottom: "#2c5560", kilt: "#3f7f8f", kiltLen: 0.52, flare: 0.5, hat: "hood" as const, hatC: "#356c7a", boot: "#2a1c12", sleeves: true, trim: "#f4ecd8", female: true, hair: "#1c1410", scarf: "#efe6d0" };

// ---------------------------------------------------------------- mão e poses
const rot = (rx: number, rz: number, v: V3): V3 => {
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  return [x, y, z];
};
export const handOf = (p: V3, yaw: number, scale: number, ps: Pose, side: 1 | -1 = 1): V3 => {
  const a = side === 1 ? ps.r : ps.l;
  const up = rot(a.rx, a.rz, [0, -0.34, 0]), fx = rot(a.rx, a.rz, [0, -0.32 * Math.cos(a.el), 0.32 * Math.sin(a.el)]);
  let x = side * 0.37 + up[0] + fx[0], y = 1.32 + up[1] + fx[1], z = up[2] + fx[2];
  const l = ps.lean; [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= scale; y = y * scale + ps.hop * scale; z *= scale;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
const HP: V3 = [-0.2, DAIS, -0.15];                         // onde o construtor fica sobre a plataforma
/** pose do construtor com os braços levantados: uL = braço do bloco (0 = na barriga, 1 = esticado para cima), uR = braço da faca */
const poseUp = (uL: number, uR: number, tl: number, carve: number): Pose => ({
  l: A_(lerp(-1.0, -2.95, uL), lerp(-0.25, -0.14, uL), lerp(-0.7, 0, uL)),
  r: A_(lerp(0.12, -2.55, uR) + carve * 0.28 * Math.sin(tl * 9.4), lerp(0.12, 0.34, uR) - carve * 0.1 * Math.sin(tl * 9.4 + 1), lerp(0, -0.15, uR)),
  hx: -0.55 * uL, hy: 0, hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(tl * 5)),
});
const leftHandY = (uL: number) => handOf(HP, 0, HS, poseUp(uL, 0, 0, 0), -1)[1];
const solveU = (y: number) => { let a = 0, b = 1; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; if (leftHandY(m) < y) a = m; else b = m; } return (a + b) / 2; };
const SEAT_Y = HOLE_Y - 0.02, TOP_Y = HOLE_Y + 0.42;
/** altura do centro do bloco-chave nas fases em que o construtor o segura */
const keyY = (t: number) => {
  if (t < T.mano) return 1.95;
  if (t < T.saca) return lerp(1.95, 2.2, ease(t, T.mano, T.saca));
  if (t < T.baja) return lerp(2.2, TOP_Y, ease(t, T.saca, T.afuera));
  const u = ease(t, T.baja, T.tapon + 0.02);
  return lerp(TOP_Y, SEAT_Y, u);
};
export type Hun = { p: V3; yaw: number; pose: Pose; prop: Prop; vis: boolean };
const CS: V3 = [-8.5, 0, 5.4];                               // o banco de neve de onde ele corta o bloco
export const DOORP: V3 = [R * Math.cos(PHID), 0, R * Math.sin(PHID)];
const idle = (tl: number, hx = 0): Pose => ({ l: A_(0.12 + Math.sin(tl * 5.2) * 0.04, -0.12), r: A_(0.12 - Math.sin(tl * 5.2) * 0.04, 0.12), hx, hy: 0.05 * Math.sin(tl * 3.1), hz: 0, lean: 0, hop: 0.012 * Math.abs(Math.sin(tl * 5.2)) });
export const hunter = (t: number): Hun => {
  const last = lastOf(t), tl = tlOf(t);
  if (last || t < C1) { const p = poseUp(1, 1, tl, 1); return { p: HP, yaw: 0, pose: p, prop: "knife", vis: true }; }
  if (t < T.trucoNo) { // fora, corta o bloco do banco de neve com a faca
    const k = Math.sin(t * 8.5), pose: Pose = { l: A_(-0.9, -0.2, -0.6), r: A_(-1.55 + 0.45 * k, 0.15, -0.4), hx: 0.35, hy: 0, hz: 0, lean: 0.2, hop: 0 };
    return { p: [CS[0] + 0.1, 0, CS[2] - 1.35], yaw: 0, pose, prop: "knife", vis: true };
  }
  if (t < T.mano) { // dentro, em cima da plataforma: põe os blocos (olha o último bloco colocado), depois olha para cima
    const np = nPlaced(t), b = BLOCKS[Math.max(0, Math.min(NB - 1, np - 1))], yaw = Math.atan2(Math.cos(b.ph), Math.sin(b.ph));
    const up = ease(t, T.arriba - 0.4, T.arriba + 0.2), sw = Math.sin(t * 4);
    const wk: Pose = { l: A_(-1.1 + 0.15 * sw, -0.15, -0.6), r: A_(-1.1 - 0.15 * sw, 0.15, -0.6), hx: 0.2, hy: 0, hz: 0, lean: 0.12, hop: 0 };
    const look = idle(t, -0.6), ps: Pose = { l: lerpPose(wk.l, look.l, up), r: lerpPose(wk.r, look.r, up), hx: lerp(wk.hx, -0.6, up), hy: 0, hz: 0, lean: lerp(0.12, 0, up), hop: 0 };
    const pp: V3 = t < T.cada - 0.05 ? HP : t < T.asi ? [1.9, 0, 0.6] : t < T.lo ? [-0.6, 0, -1.0] : HP;
    const gone = (t >= T.cada - 0.05 && t < T.asi) || (t >= T.hasta && t < C4);   // fora do quadro (nunca meia pessoa na borda)
    return { p: pp, yaw: t < T.asi ? lerp(yaw, 0, up) : 0.3, pose: ps, prop: "none", vis: !gone };
  }
  if (t < C6) { // a solução: dentro, braços para cima
    const bt = Math.min(t, T.tapon + 0.02);
    const uL = t >= T.baja ? solveU(keyY(bt) - 0.12) : lerp(0, 0.34, ease(t, T.mano, T.saca)) + lerp(0, 0.66, ease(t, T.saca, T.afuera));
    const relax = ease(t, T.tapon + 0.1, T.tapon + 0.6);
    const uR = ease(t, T.otra - 0.15, T.otra + 0.35) * (1 - relax);
    const carve = prog(t, T.otra + 0.2, T.cunaEnd + 0.2) * (t < T.cunaEnd + 0.4 ? 1 : 0);
    const pose = poseUp(uL * (1 - relax * 0.9), uR, t, carve);
    return { p: HP, yaw: 0, pose, prop: uR > 0.05 ? "knife" : "none", vis: true };
  }
  if (t < T.yEl) return { p: [0, -30, 0], yaw: 0, pose: idle(t), prop: "none", vis: false };   // escondido (a mulher veda por fora)
  if (t < T.cuch) { // encerrado: olha em volta, assustado
    const look = Math.sin(t * 2.6) * 0.8, pose: Pose = { ...idle(t), l: A_(-0.5, -0.4), r: A_(-2.2, 0.35, -1.9), hx: 0.1, hy: 0.25 * Math.sin(t * 2.6), hz: 0, lean: 0, hop: 0 };
    return { p: [0.8, 0, -0.8], yaw: -0.8 + 0.4 * Math.sin(t * 2.6) * 0 + look * 0.5, pose, prop: "none", vis: true };
  }
  if (t < C7) { // corta a porta com a faca (a mão desenha o contorno na parede)
    const u = prog(t, T.cuch + 0.4, T.puerta + 0.45), yaw = Math.atan2(DOORP[0] - 2.0, DOORP[2] - 0.2);
    const sw = Math.sin(t * 11);
    const pose: Pose = { l: A_(-0.6, -0.3, -0.5), r: A_(-1.45 + 0.25 * sw * (u > 0 && u < 1 ? 1 : 0), 0.2, -0.3), hx: 0.2, hy: 0, hz: 0, lean: 0.14, hop: 0 };
    return { p: [2.0, 0, 0.2], yaw, pose, prop: "knife", vis: true };
  }
  // do lado de fora, ao lado da casa pronta: sai pela porta e apresenta a casa
  const w = ease(t, C7 + 0.1, C7 + 1.6), q: V3 = [lerp(DOORP[0] + 0.5, 5.6, w), 0, lerp(DOORP[2], -0.4, w)];
  const walking = w > 0.02 && w < 0.98, pose = walking ? { ...idle(t), l: A_(0.5 * Math.sin(t * 8), -0.1), r: A_(-0.5 * Math.sin(t * 8), 0.1), lean: 0.05, hop: 0.08 * Math.abs(Math.sin(t * 8)) } : { ...idle(t), l: A_(-0.9, -0.5, -0.5), r: A_(-0.9 + 0.04 * Math.sin(t * 5), 0.5, -0.5) };
  return { p: q, yaw: walking ? 0.9 : 0.4, pose, prop: "none", vis: true };
};
const lerpPose = (a: Pose["l"], b: Pose["l"], u: number) => ({ rx: lerp(a.rx, b.rx, u), rz: lerp(a.rz, b.rz, u), el: lerp(a.el, b.el, u) });
export const WIFEP: V3 = [4.3, 0, 1.6];
export const wife = (t: number): { p: V3; yaw: number; pose: Pose; vis: boolean } => {
  const seal = t >= T.perfecto && t < T.yEl;
  const outside = t >= C7 && !lastOf(t);
  if (seal) { const s = Math.sin(t * 7.5), pose: Pose = { l: A_(-0.9, -0.25, -0.5), r: A_(-1.2 + 0.7 * s, 0.25, -0.2), hx: 0.2, hy: 0, hz: 0, lean: 0.14 + 0.06 * s, hop: 0 }; return { p: WIFEP, yaw: -PI / 2 + 0.15, pose, vis: true }; }
  if (outside) return { p: [6.6, 0, 1.0], yaw: -0.9, pose: { ...idle(t), r: A_(-0.5 + 0.12 * Math.sin(t * 3), 0.55, -0.5) }, vis: true };
  return { p: [0, -30, 0], yaw: 0, pose: idle(t), vis: false };
};

/** bloco-chave: posição, forma (0 = bloco, 1 = cunha), visibilidade */
export const KEY_H = 0.6;
export const keyAt = (t: number): { p: V3; k: number; vis: boolean; rotZ: number; rotX: number } => {
  const last = lastOf(t), tl = tlOf(t);
  const hp = (y: number): V3 => { const hd = hunter(t); void hd; return [0, y, 0]; };
  const heldPos = (y: number): V3 => { const u = solveU(y - 0.12), h = handOf(HP, 0, HS, poseUp(u, 0, 0, 0), -1); return [h[0] + 0.55, y, h[2] - 0.05 + 0.05]; };
  if (last || t < C1) return { p: heldPos(TOP_Y), k: 0, vis: true, rotZ: 0.05 * Math.sin(tl * 9.4), rotX: 0 };
  if (t < T.como - 0.05) return { p: [0, -30, 0], k: 0, vis: false, rotZ: 0, rotX: 0 };
  if (t < T.lo) return { p: [0, TOP_Y + 0.55 + 0.12 * Math.sin((t - T.como) * 3), 0], k: 0, vis: true, rotZ: 0, rotX: 0 };
  if (t < C5) { // «¿Lo pones encima? Se cae adentro»: deitado sobre o buraco, cai para dentro
    const f = ease(t, T.cae + 0.1, T.cae + 0.75);
    return { p: [0.1, lerp(HOLE_Y + 0.5, 0.5, f * f), 0], k: 0, vis: true, rotZ: 0.3 * f, rotX: 0.5 * f };
  }
  if (t < T.tapon + 0.02) {
    const y = keyY(t), b = heldPos(Math.max(y, 0)), u = ease(t, T.desp2 - 0.4, T.tapon + 0.02);
    const pp: V3 = t >= T.baja ? [lerp(b[0], 0, u), y, lerp(b[2], 0, u)] : b;
    return { p: pp, k: ease(t, T.talla, T.cunaEnd), vis: true, rotZ: 0, rotX: 0 };
  }
  if (seated(t)) return { p: [0, SEAT_Y, 0], k: 1, vis: true, rotZ: 0, rotX: 0 };
  void hp;
  return { p: [0, -30, 0], k: 1, vis: false, rotZ: 0, rotX: 0 };
};

// ---------------------------------------------------------------- peças
const Torus: React.FC<{ r: number; tube: number; p: V3; c: string; o?: object; rx?: number }> = ({ r, tube, p, c, o, rx = PI / 2 }) => (
  <mesh position={p} rotation={[rx, 0, 0]} material={mat(c, o)}><torusGeometry args={[r, tube, 6, 28]} /></mesh>
);
const Ring: React.FC<{ p: V3; k: number; r0?: number; r1?: number; c?: string }> = ({ p, k, r0 = 0.3, r1 = 1.6, c = "#ffffff" }) =>
  k > 0 && k < 1 ? <Torus r={lerp(r0, r1, k)} tube={0.05} p={p} c={c} o={{ opacity: 0.8 * (1 - k), emissive: c, ei: 0.6, depthWrite: false }} /> : null;
const Arrow3: React.FC<{ a: V3; b: V3; c: string; w?: number }> = ({ a, b, c, w = 0.07 }) => {
  const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), len = d.length(), dn = d.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dn), e = new THREE.Euler().setFromQuaternion(q);
  const m: V3 = [(a[0] + b[0]) / 2 - dn.x * 0.18, (a[1] + b[1]) / 2 - dn.y * 0.18, (a[2] + b[2]) / 2 - dn.z * 0.18];
  return <G><Cyl rt={w} h={len - 0.36} p={m} r={[e.x, e.y, e.z]} c={c} seg={6} cast={false} o={{ emissive: c, ei: 0.8 }} /><Cone rad={w * 2.6} h={0.36} seg={6} p={[b[0] - dn.x * 0.18, b[1] - dn.y * 0.18, b[2] - dn.z * 0.18]} r={[e.x, e.y, e.z]} c={c} cast={false} o={{ emissive: c, ei: 0.8 }} /></G>;
};
/** linha tracejada entre dois pontos */
const Dashed: React.FC<{ a: V3; b: V3; c?: string; n?: number; s?: number }> = ({ a, b, c = "#ffd400", n = 10, s = 0.06 }) => (
  <G>{Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return <Sph key={i} rad={s} p={[lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]} c={c} o={{ emissive: c, ei: 0.8 }} cast={false} ws={5} hs={4} />; })}</G>
);
const DashRing: React.FC<{ p: V3; r: number; c?: string; n?: number; s?: number }> = ({ p, r, c = "#ffd400", n = 20, s = 0.07 }) => (
  <G p={p}>{Array.from({ length: n }, (_, i) => i % 2 ? null : <Sph key={i} rad={s} p={[Math.cos((i / n) * PI * 2) * r, 0, Math.sin((i / n) * PI * 2) * r]} c={c} o={{ emissive: c, ei: 0.8 }} cast={false} ws={5} hs={4} />)}</G>
);

/** o bloco-chave: caixa que vira cunha (largo em cima, estreito embaixo) */
const KeyBlock: React.FC<{ t: number }> = ({ t }) => {
  const kb = keyAt(t); if (!kb.vis) return null;
  const top = 0.85, bot = lerp(0.85, 0.5, kb.k);
  return <G p={kb.p} r={[kb.rotX, 0, kb.rotZ]}><Cyl rt={top} rb={bot} h={KEY_H} seg={4} r={[0, PI / 4, 0]} sc={[1, 1, 0.8]} c={KEYC} o={{ rough: 0.6 }} /></G>;
};
/** lascas de neve que voam enquanto a faca talha */
const Chips: React.FC<{ t: number; tl: number; at: V3; on: number }> = ({ tl, at, on }) => on <= 0.01 ? null : (
  <G>{Array.from({ length: 10 }, (_, i) => {
    const u = fract(tl * 2.2 + i / 10), a = (i / 10) * PI * 2 + rnd(i), sp = 0.7 + rnd(i + 3) * 0.8;
    return <Box key={i} s={[0.08, 0.05, 0.08]} p={[at[0] + Math.cos(a) * sp * u, at[1] + 0.5 * u * (1 - u) * 3 - 0.9 * u * u + 0.1, at[2] + Math.sin(a) * sp * u * 0.6 + 0.25]} r={[u * 6, u * 4, 0]} c="#f8fbff" o={{ emissive: "#ffffff", ei: 0.4 }} cast={false} sc={on * (1 - u * 0.5)} />;
  })}</G>
);

// ---------------------------------------------------------------- o iglu
const Igloo: React.FC<{ t: number }> = ({ t }) => {
  const last = lastOf(t), np = nPlaced(t), cut = cutAt(t), full = t < T.trucoNo || last;
  return (
    <G>
      {BLOCKS.map((b) => {
        const placed = full ? 1 : b.idx < np ? grow(t, TBLK[b.idx], 0.22) : 0; if (placed <= 0.001) return null;
        const c = blkPos(b, RC), hide = cut > 0 && c[2] > 0.4; if (hide) return null;
        const s = placed; if (s <= 0.01) return null;
        const drop = (1 - placed) * 0.9;
        return (
          <G key={b.idx} r={[0, PI / 2 - b.ph, 0]}>
            <G p={[0, RC * Math.sin(b.th) + drop, RC * Math.cos(b.th)]} r={[-b.th, 0, 0]} sc={[s, s, s]}>
              <Box s={[b.w, b.h, DK]} c={SNOW[(b.k + b.i) % 3]} o={{ rough: 0.95 }} />
            </G>
          </G>
        );
      })}
      {/* chão do interior, plataforma de dormir com peles, lamparina de pedra */}
      <Cyl rt={R} h={0.04} p={[0, 0.02, 0]} c={GROUND2} seg={28} cast={false} />
      <Cyl rt={1.0} rb={1.08} h={DAIS} p={[0, DAIS / 2, 0]} c="#e9f1f8" seg={18} />
      <Cyl rt={0.9} h={0.03} p={[0, DAIS + 0.015, 0]} c="#6b4a2e" seg={16} cast={false} />
      <G p={[-1.9, 0, -0.9]}><Box s={[0.7, 0.22, 0.38]} p={[0, 0.11, 0]} c="#7d868e" /><Cone rad={0.09} h={0.26} seg={5} p={[0, 0.34, 0]} c="#ffcf5a" o={{ emissive: "#ffb830", ei: 1.4 }} cast={false} /></G>
      <pointLight position={[-1.9, 1.0, -0.9]} intensity={lampI(t)} distance={6} decay={2} color="#ffc878" />
      {/* a porta cortada: luz entrando */}
      <Door t={t} />
    </G>
  );
};
const lampI = (t: number) => (t >= T.yEl && t < T.bloque2 ? 3.2 : 1.4);
const archXY = (u: number): [number, number] => {
  const W = 0.55, H0 = 0.6;
  if (u < 0.3) return [-W, H0 * (u / 0.3)];
  if (u < 0.7) { const a = PI * (1 - (u - 0.3) / 0.4); return [Math.cos(a) * W, H0 + Math.sin(a) * W]; }
  return [W, H0 * (1 - (u - 0.7) / 0.3)];
};
const Arch: React.FC<{ z: number; c: string; o?: object; th?: number; cast?: boolean }> = ({ z, c, o, th = 0.1, cast = false }) => (
  <G p={[0, 0, z]}><Box s={[1.1, 0.6, th]} p={[0, 0.3, 0]} c={c} o={o} cast={cast} /><Cyl rt={0.55} h={th} p={[0, 0.6, 0]} r={[PI / 2, 0, 0]} c={c} o={o} seg={18} cast={cast} /></G>
);
/** a porta em arco: a faca desenha o contorno, o pedaço cortado cai PARA DENTRO, a luz do dia entra pela abertura (e de fora a abertura aparece acesa) */
const Door: React.FC<{ t: number }> = ({ t }) => {
  if (lastOf(t) || t < T.cuch) return null;
  const cutU = prog(t, T.cuch + 0.3, T.puerta + 0.45), fall = ease(t, doorT, doorT + 0.5), open = t >= doorT, kk = clamp((t - doorT) / 0.45), Z = R - 0.07;
  return (
    <G r={[0, PI / 2 - PHID, 0]}>
      {open ? <Quad w={lerp(1.0, 2.8, kk)} h={3.4 * kk} p={[0, 0.07, Z - 1.7 * kk]} r={[-PI / 2, 0, 0]} c="#fff4c4" o={{ emissive: "#ffeaa0", ei: 1.4, opacity: 0.7 * kk, depthWrite: false }} cast={false} /> : null}
      {open && t < doorT + 0.7 ? Array.from({ length: 9 }, (_, i) => { const u = clamp((t - doorT) / 0.7); return <Sph key={i} rad={0.12 * (1 - u * 0.6)} p={[(rnd(i) - 0.5) * 1.2, 0.2 + u * 0.9 * rnd(i + 2), Z - 0.3 - u * (0.8 + rnd(i + 4))]} c="#f4f9ff" cast={false} ws={6} hs={5} />; }) : null}
      {/* o arco acompanha a parede, que se inclina para dentro */}
      <G p={[0, 0, R]} r={[-0.24, 0, 0]}>
        {open ? <>
          <Arch z={-0.1} c="#ffffff" o={{ emissive: "#fff6d0", ei: 3.5 }} th={0.06} />
          <Arch z={DK + 0.05} c="#ffe2a8" o={{ emissive: "#ffc878", ei: 1.0 }} th={0.05} />
        </> : null}
        <G p={[0, 0, -0.14]} r={[-fall * 1.3, 0, 0]}><Arch z={0} c="#e4edf6" th={0.14} cast /></G>
        {!open || fall < 0.1 ? Array.from({ length: 34 }, (_, i) => { const u = (i + 0.5) / 34; if (u > cutU) return null; const [x, y] = archXY(u); return <Sph key={i} rad={0.045} p={[x, y, -0.24]} c="#2d4560" cast={false} ws={5} hs={4} />; }) : null}
      </G>
    </G>
  );
};
/** o buraco no alto: anel que pulsa só no quadro zero e no último plano, cesta de céu */
const HoleMarks: React.FC<{ t: number }> = ({ t }) => {
  const last = lastOf(t), tl = tlOf(t);
  const on = last || t < T.ultimo + 1.5;
  const showQ = t >= T.como && t < T.mira;
  return (
    <G>
      {on ? <><Torus r={HOLE_R + 0.16} tube={0.045} p={[0, HOLE_Y + 0.04, 0]} c="#ffd400" o={{ emissive: "#ffd400", ei: 0.9 }} /><Ring p={[0, HOLE_Y + 0.05, 0]} k={fract(tl * 0.9)} r0={HOLE_R} r1={HOLE_R + 0.9} c="#ffd400" /></> : null}
      {showQ ? <><DashRing p={[0, HOLE_Y + 0.08, 0]} r={HOLE_R + 0.05} />{t >= T.lo ? <Dashed a={[0, HOLE_Y + 2.0, 0]} b={[0, 0.9, 0]} n={12} /> : null}</> : null}
    </G>
  );
};
/** apoios (abajo, al lado) do bloco IA e o ângulo de inclinação */
const Contacts: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.abajo - 0.1 || t > T.asi + 0.3) return null;
  const b = BLOCKS[IA], c = blkPos(b, RC + DK / 2 + 0.03);
  const pulse = t >= T.dos ? 1 + 0.35 * Math.sin((t - T.dos) * 12) : 1;
  // contato de baixo: no meio da borda de baixo do bloco; contato do lado: no meio da borda de trás (o bloco anterior)
  const down = blkPos({ ...b, th: b.th - DEL * 0.5 }, RC + DK / 2 + 0.03);
  const side = blkPos({ ...b, ph: b.ph - (2 * PI) / b.n * 0.5 }, RC + DK / 2 + 0.03);
  const lean = t >= T.inclinado - 0.1 && t < T.asi;
  const th = b.th, cx = c[0], cy = c[1], cz = c[2];
  const dot = (p: V3, a: number, col: string, k: string) => t >= a ? <G key={k}><Sph rad={0.19 * pulse * grow(t, a, 0.25)} p={p} c={col} o={{ emissive: col, ei: 1.4 }} cast={false} ws={10} hs={8} /><Ring p={p} k={fract((t - a) * 1.2)} r0={0.2} r1={0.8} c={col} /></G> : null;
  return (
    <G>
      {dot(down, T.abajo, "#ffd400", "d")}{dot(side, T.alLado, "#ffd400", "s")}
      {lean ? <G>
        <Dashed a={[cx + 0.0, cy - 0.7, cz]} b={[cx, cy + 1.2, cz]} c="#ffffff" n={9} s={0.045} />
        <Dashed a={[cx - Math.sin(th) * 0.0, cy, cz]} b={[cx - Math.sin(th) * 1.6, cy + Math.cos(th) * 1.6, cz]} c="#ffd400" n={8} s={0.05} />
        {Array.from({ length: 6 }, (_, i) => { const a = lerp(0, th, i / 5) , rr = 1.3; return <Sph key={i} rad={0.09} p={[cx - Math.sin(a) * rr, cy + Math.cos(a) * rr, cz]} c="#ffd400" o={{ emissive: "#ffd400", ei: 1.2 }} cast={false} ws={5} hs={4} />; })}
        {t >= T.adentro - 0.1 ? <Arrow3 a={[cx + 0.1, cy + 1.5, cz]} b={[cx - 1.2, cy + 1.5, cz]} c="#ffd400" w={0.07} /> : null}
      </G> : null}
    </G>
  );
};

// ---------------------------------------------------------------- campo de neve
const Sky850: React.FC = () => {
  const tex = React.useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#6f8aa8"); gr.addColorStop(0.45, "#9db3c9"); gr.addColorStop(0.64, "#d3deea"); gr.addColorStop(1, "#d3deea");
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
const Field: React.FC<{ tw: number }> = ({ tw }) => (
  <G>
    <Box s={[900, 1, 700]} p={[0, -0.5, 0]} c={GROUND} o={{ rough: 1 }} />
    {Array.from({ length: 34 }, (_, i) => <Box key={i} s={[3 + 7 * rnd(i), 0.05, 0.5 + 0.8 * rnd(i + 2)]} p={[(rnd(i + 5) - 0.5) * 60, 0.03, (rnd(i + 9) - 0.5) * 50 + 4]} r={[0, 0.5 * (rnd(i + 3) - 0.5), 0]} c={i % 2 ? GROUND2 : "#e4edf6"} cast={false} />)}
    {/* morros de neve ao longe */}
    {[[-60, -45, 22], [-10, -70, 30], [48, -55, 26], [90, -30, 24], [-95, -20, 20], [22, -40, 14]].map((q, i) => <Sph key={i} rad={q[2]} p={[q[0], -q[2] * 0.62, q[1]]} sc={[1.8, 0.6, 1]} c={i % 2 ? "#cfdcea" : "#bccfe2"} cast={false} ws={14} hs={8} />)}
    {/* blocos soltos já cortados, perto do iglu */}
    {[[5.6, 3.6, 0.4], [6.4, 2.6, -0.3], [-5.2, 4.4, 0.7]].map((q, i) => <Box key={i} s={[1.1, 0.62, 0.8]} p={[q[0], 0.31, q[1]]} r={[0, q[2], 0]} c={SNOW[i % 3]} />)}
    {/* neve soprada */}
    {Array.from({ length: 46 }, (_, i) => <Sph key={i} rad={0.045 + 0.03 * rnd(i + 4)} p={[-34 + 68 * fract(tw * (0.05 + 0.04 * rnd(i)) + rnd(i + 1)), 0.3 + 4.5 * rnd(i + 2), -12 + 36 * rnd(i + 3)]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.6 }} cast={false} ws={4} hs={3} />)}
  </G>
);

// ---------------------------------------------------------------- o banco de neve: a faca corta um bloco do próprio chão
const Bank: React.FC<{ t: number }> = ({ t }) => {
  if (t < C1 - 0.1 || t >= T.trucoNo) return null;
  const [x, , z] = CS, gk = prog(t, C1 + 0.1, T.hielo + 0.2), lift = ease(t, T.esNieve, T.duraEnd + 0.5), top = 0.7;
  const bw = 1.2, bd = 0.82, by = top - 0.31 + 1.1 * lift + 0.03;
  const lines: [V3, V3][] = [[[x - bw / 2, top + 0.012, z - bd / 2], [x + bw / 2, top + 0.012, z - bd / 2]], [[x + bw / 2, top + 0.012, z - bd / 2], [x + bw / 2, top + 0.012, z + bd / 2]], [[x + bw / 2, top + 0.012, z + bd / 2], [x - bw / 2, top + 0.012, z + bd / 2]], [[x - bw / 2, top + 0.012, z + bd / 2], [x - bw / 2, top + 0.012, z - bd / 2]]];
  return (
    <G>
      <Box s={[3.4, top, 2.2]} p={[x, top / 2, z]} c="#e6eef7" />
      {lift > 0 ? <Box s={[bw * 0.98, 0.04, bd * 0.98]} p={[x, top + 0.02, z]} c="#7e97b3" cast={false} /> : null}
      {lines.map((l, i) => { const g = clamp(gk * 4 - i); if (g <= 0 || lift > 0.02) return null; const a = l[0], b = l[1]; return <Box key={i} s={[Math.abs(b[0] - a[0]) * g + 0.05, 0.03, Math.abs(b[2] - a[2]) * g + 0.05]} p={[(a[0] + (b[0] - a[0]) * g / 2), a[1], (a[2] + (b[2] - a[2]) * g / 2)]} c="#587592" cast={false} />; })}
      <Box s={[bw, 0.62, bd]} p={[x, by, z]} c="#f6fafe" />
      {/* régua do bloco */}
      {t >= T.nieveDura ? <G><Box s={[bw + 0.05, 0.05, 0.05]} p={[x, by + 0.52, z + bd / 2 + 0.1]} c="#ffd400" o={{ emissive: "#ffd400", ei: 0.9 }} cast={false} />{[-1, 1].map((s) => <Box key={s} s={[0.05, 0.3, 0.05]} p={[x + s * (bw / 2 + 0.03), by + 0.52, z + bd / 2 + 0.1]} c="#ffd400" cast={false} />)}</G> : null}
      {Array.from({ length: 8 }, (_, i) => { const u = fract(t * 2.4 + i / 8), on = t > C1 && t < T.esNieve; return on ? <Box key={i} s={[0.07, 0.05, 0.07]} p={[x - 0.7 + 1.4 * rnd(i), top + 0.1 + 0.5 * u * (1 - u) * 3, z + 0.3 + 0.8 * u]} c="#f8fbff" cast={false} /> : null; })}
    </G>
  );
};
/** pó de neve fina da mulher: bolinhas até as juntas, e brilho que corre pelas juntas */
const Powder: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.perfecto || t >= T.yEl) return null;
  const w = wife(t), hand = handOf(w.p, w.yaw, 1.1, w.pose, 1), u0 = t - T.perfecto;
  const seams = BLOCKS.filter((b) => b.k < 4 && Math.sin(b.ph) > -0.1 && Math.cos(b.ph) > -0.2 && !b.door);
  return (
    <G>
      {Array.from({ length: 14 }, (_, i) => {
        const u = fract(u0 * 1.6 + i / 14), b = seams[(i * 7) % seams.length], tp = blkPos(b, RC + DK / 2 + 0.05);
        return <Sph key={i} rad={0.07} p={[lerp(hand[0], tp[0], u), lerp(hand[1], tp[1], u) + 0.6 * Math.sin(u * PI), lerp(hand[2], tp[2], u)]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.8 }} cast={false} ws={5} hs={4} />;
      })}
      {seams.map((b, i) => {
        const a = T.perfectoEnd + 0.05 + (i / seams.length) * (T.yEl - T.perfectoEnd - 0.2), k = clamp((t - a) / 0.15) * (0.6 + 0.4 * Math.sin(t * 10 + i));
        if (k <= 0) return null; const p = blkPos(b, RC + DK / 2 + 0.04);
        return <Sph key={i} rad={0.1 * k} p={p} c="#fffbe0" o={{ emissive: "#fff6c0", ei: 1.5 }} cast={false} ws={5} hs={4} />;
      })}
    </G>
  );
};
/** CLAC: anéis e lascas no buraco quando o bloco assenta; brilho em «Perfecto» */
const Clac: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.tapon || t > T.perfectoEnd + 0.4) return null;
  const u = t - (T.tapon + 0.06);
  return (
    <G>
      {u > 0 ? <><Ring p={[0, HOLE_Y + 0.1, 0]} k={clamp(u / 0.6)} r0={0.6} r1={2.4} c="#ffffff" /><Ring p={[0, HOLE_Y + 0.1, 0]} k={clamp((u - 0.1) / 0.6)} r0={0.6} r1={3.2} c="#ffd400" />
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * PI * 2, k = clamp(u / 0.7); return k < 1 ? <Box key={i} s={[0.1, 0.07, 0.1]} p={[Math.cos(a) * (0.9 + 1.7 * k), HOLE_Y + 0.2 + (1.2 + rnd(i)) * k * (1 - k) * 2.2, Math.sin(a) * (0.9 + 1.7 * k)]} r={[k * 7, k * 5, 0]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.6 }} cast={false} /> : null; })}</> : null}
      {t >= T.perfecto ? Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * PI * 2 + t * 2, k = 0.5 + 0.5 * Math.sin(t * 9 + i * 2); return <Sph key={i} rad={0.07 * k} p={[Math.cos(a) * 0.95, HOLE_Y + 0.3 + 0.1 * Math.sin(t * 6 + i), Math.sin(a) * 0.95]} c="#fffbe0" o={{ emissive: "#fff6c0", ei: 1.6 }} cast={false} ws={5} hs={4} />; }) : null}
    </G>
  );
};

export const IglooWorld: React.FC<{ t: number }> = ({ t }) => {
  const tl = tlOf(t), tw = tl;
  const h = hunter(t), w = wife(t), kb = keyAt(t);
  const handR = handOf(h.p, h.yaw, HS, h.pose, 1);
  const chipsOn = (lastOf(t) || t < C1 || (t >= T.otra + 0.2 && t < T.cunaEnd + 0.5)) ? 1 : 0;
  const chipAt: V3 = [kb.p[0] + 0.55, kb.p[1] + 0.2, kb.p[2] + 0.25];
  void handR;
  return (
    <G>
      <Sky850 />
      <Field tw={tw} />
      <Igloo t={t} />
      <HoleMarks t={t} />
      <Contacts t={t} />
      <Bank t={t} />
      <KeyBlock t={t} />
      <Chips t={t} tl={tl} at={chipAt} on={chipsOn} />
      <Clac t={t} />
      <Powder t={t} />
      {h.vis ? <Worker p={h.p} yaw={h.yaw} pose={h.pose} t={tl} scale={HS} c={PARKA} prop={h.prop} /> : null}
      {w.vis ? <Worker p={w.p} yaw={w.yaw} pose={w.pose} t={tl} scale={1.02} c={PARKA_W} /> : null}
    </G>
  );
};
export const World = IglooWorld;
export { C1, C3, C4, C5, C6, C7, add, sstep };
