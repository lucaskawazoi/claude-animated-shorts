// Mundo do E25: o lago e as chinampas de brinquedo. Várias «ilhas» de cenário (cada plano mora numa): o lago aberto (quadro zero e último plano),
// o lago raso com estacas e cerca, a SEÇÃO (lodo, plantas, raízes), a margem com árvores, o canal com as colheitas, a grade de chinampas,
// o livro e o canal de Xochimilco. Tudo é função de t (sem estado); todo tempo vem de T (find/endOf).
// O quadro zero e o último plano COMPARTILHAM as constantes A_* e a função shovelGesture(): o quadro zero continua o gesto do último quadro.
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Puffs } from "../../toy/scenery";
import { Costume, Worker, poseOf } from "../../toy/worker";
import type { Pose, Prop } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, T } from "./cues";

const PI = Math.PI;
export const popK = (t: number, a: number, d = 0.25) => (t < a ? 0 : outBack(prog(t, a, a + d)));
const grow = (t: number, a: number, d = 0.3) => (t < a ? 0 : Math.min(1, outBack(prog(t, a, a + d))));
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();
const desat = (hex: string, k: number) => { const c = new THREE.Color(hex), l = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b; return "#" + c.lerp(new THREE.Color(l, l, l), clamp(k)).getHexString(); };
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------------------------------------------------------------- ilhas
export const ISL: Record<string, V3> = { A: [0, 0, 0], B: [240, 0, 0], C: [-240, 0, 0], D: [480, 0, 0], F: [-480, 0, 0], G: [480, 0, -300], H: [-240, 0, -300], I: [0, 0, -300] };
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;

// ---------------------------------------------------------------- personagens
export const CH: Costume = { skin: "#c98a5b", top: "#f3ead7", bottom: "#e8dcc0", hat: "straw", hatC: "#d9b25a", boot: "#8a5a32", belt: "#2f6fb0", sleeves: false };
export const BOATMAN: Costume = { ...CH, scarf: "#6f87a3", top: "#7fb0c8", hatC: "#c9a24a", bottom: "#4a6a7a" };

const rot = (rx: number, rz: number, v: V3): V3 => {
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  return [x, y, z];
};
/** onde a mão (direita ou esquerda) está no mundo */
export const handOf = (p: V3, yaw: number, scale: number, ps: Pose, side: 1 | -1 = 1): V3 => {
  const a = side === 1 ? ps.r : ps.l;
  const up = rot(a.rx, a.rz, [0, -0.34, 0]), fx = rot(a.rx, a.rz, [0, -0.32 * Math.cos(a.el), 0.32 * Math.sin(a.el)]);
  let x = side * 0.37 + up[0] + fx[0], y = 1.32 + up[1] + fx[1], z = up[2] + fx[2];
  const l = ps.lean; [y, z] = [y * Math.cos(l) - z * Math.sin(l), y * Math.sin(l) + z * Math.cos(l)];
  x *= scale; y = y * scale + ps.hop * scale; z *= scale;
  return [p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
};
const A_ = (rx: number, rz: number, el = 0) => ({ rx, rz, el });
/** braço da pá: L=0 pá baixa (junto à canoa), L=1 pá erguida */
const shovelPose = (L: number): Pose => ({ l: A_(-0.5, -0.2, -0.9), r: A_(lerp(-0.55, -1.5, L), 0.12, lerp(0.8, 0.35, L)), hx: 0.12, hy: 0, hz: 0, lean: 0.14, hop: 0 });

const Man: React.FC<{ p: V3; yaw: number; pose: Pose; t: number; scale?: number; prop?: Prop; c?: Costume }> = ({ p, yaw, pose, t, scale = 1.25, prop = "none", c = CH }) => (
  <Worker p={p} yaw={yaw} pose={pose} t={t} scale={scale} c={c} prop={prop} />
);

const MUD = "#241610";
/** a pá: cabo + lâmina, com lodo em cima (mud 0..1). tip>0 levanta a ponta, tip<0 baixa */
const Shovel: React.FC<{ h: V3; ang: number; tip: number; mud: number; len?: number }> = ({ h, ang, tip, mud, len = 1.25 }) => (
  <G p={h} r={[0, ang, 0]}>
    <G r={[0, 0, tip]}>
      <Cyl rt={0.045} h={len + 0.4} p={[(len - 0.1) / 2, 0, 0]} r={[0, 0, PI / 2]} c="#7a4a2a" seg={6} />
      <Box s={[0.5, 0.05, 0.5]} p={[len + 0.05, 0, 0]} c="#aeb4ba" o={{ metal: 0.3, rough: 0.5 }} />
      {mud > 0.02 ? <Sph rad={0.26} p={[len + 0.05, 0.13, 0]} sc={[1, 0.5, 1].map((v) => v * mud) as V3} c={MUD} ws={8} hs={6} /> : null}
    </G>
  </G>
);
const bladeAt = (h: V3, ang: number, tip: number, len: number): V3 => [h[0] + Math.cos(ang) * Math.cos(tip) * len, h[1] + Math.sin(tip) * len, h[2] - Math.sin(ang) * Math.cos(tip) * len];

/** o homem com a pá: a pá fica na mão e aponta para o alvo */
const ManShovel: React.FC<{ p: V3; yaw: number; target: V3; L: number; tip: number; mud: number; t: number; len?: number; scale?: number; face?: number }> = ({ p, yaw, target, L, tip, mud, t, len = 1.25, scale = 1.25 }) => {
  const pose = shovelPose(L), h = handOf(p, yaw, scale, pose, 1);
  const ang = Math.atan2(-(target[2] - h[2]), target[0] - h[0]);
  return <><Man p={p} yaw={yaw} pose={pose} t={t} scale={scale} /><Shovel h={h} ang={ang} tip={tip} mud={mud} len={len} /></>;
};

// ---------------------------------------------------------------- peças comuns
const WATER = "#2f8fd8";
const Water: React.FC<{ y?: number; c?: string; o?: number; size?: number }> = ({ y = 0, c = WATER, o, size = 230 }) => (
  <Quad w={size} h={size} p={[0, y, 0]} r={[-PI / 2, 0, 0]} c={c} o={{ emissive: c, ei: 0.35, rough: 0.35, opacity: o, depthWrite: o === undefined ? true : false }} />
);
const Ring: React.FC<{ p: V3; k: number; r0?: number; r1?: number }> = ({ p, k, r0 = 0.15, r1 = 1.1 }) =>
  k > 0 && k < 1 ? <Cyl rt={lerp(r0, r1, k)} h={0.03} p={p} c="#ffffff" o={{ opacity: 0.75 * (1 - k), emissive: "#ffffff", ei: 0.5, depthWrite: false }} cast={false} seg={20} /> : null;
const Canoe: React.FC<{ p?: V3; yaw?: number; sc?: number; children?: React.ReactNode }> = ({ p = [0, 0, 0], yaw = 0, sc = 1, children }) => (
  <G p={p} r={[0, yaw, 0]} sc={sc}>
    <Box s={[3.4, 0.36, 0.95]} p={[0, 0.14, 0]} c="#7a4a26" />
    <Box s={[0.7, 0.3, 0.7]} p={[1.78, 0.2, 0]} r={[0, PI / 4, 0]} c="#7a4a26" /><Box s={[0.7, 0.3, 0.7]} p={[-1.78, 0.2, 0]} r={[0, PI / 4, 0]} c="#7a4a26" />
    <Box s={[3.1, 0.05, 0.66]} p={[0, 0.33, 0]} c="#4a2c16" cast={false} />
    {children}
  </G>
);
const Sky850: React.FC = () => {
  const tex = React.useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256;
    const g = cv.getContext("2d")!, gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#2f8cf0"); gr.addColorStop(0.45, "#6fb9ff"); gr.addColorStop(0.62, "#e8f5ff"); gr.addColorStop(1, "#e8f5ff");
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  return <mesh><sphereGeometry args={[850, 24, 16]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
/** vulcões e morros longe (azulados) */
const Far: React.FC<{ z?: number; flip?: boolean }> = ({ z = -95 }) => (
  <G p={[0, 0, z]}>
    <Cone rad={22} h={26} seg={9} p={[-30, 11, 0]} c="#7d9cc0" o={{ flat: true }} cast={false} /><Cone rad={14} h={11} seg={7} p={[-30, 22, 0]} c="#f3f7fb" o={{ flat: true }} cast={false} sc={[0.55, 0.45, 0.55]} />
    <Cone rad={26} h={30} seg={9} p={[26, 13, 6]} c="#8aa8c8" o={{ flat: true }} cast={false} /><Cone rad={30} h={13} seg={8} p={[-72, 5, 8]} c="#9bb6d0" o={{ flat: true }} cast={false} /><Cone rad={32} h={14} seg={8} p={[70, 6, 8]} c="#a2bbd4" o={{ flat: true }} cast={false} />
  </G>
);

// ---------------------------------------------------------------- ahuejote: salgueiro alto, tronco fino e copa estreita e irregular
const Ahuejote: React.FC<{ p: V3; s?: number; k?: number; seed?: number; t: number }> = ({ p, s = 1, k = 1, seed = 0, t }) => {
  if (k <= 0.001) return null;
  const sw = 0.025 * Math.sin(t * 1.3 + seed * 3);
  return (
    <G p={p} sc={[s * (2 - k) * 0.9 * k + s * 0.1 * k, s * k, s * (2 - k) * 0.9 * k + s * 0.1 * k]} r={[0, seed, sw]}>
      <Cyl rt={0.12} rb={0.2} h={3.7} p={[0, 1.85, 0]} c="#6b4a2a" seg={6} />
      {[1.3, 2.1, 2.8].map((y, i) => <Cyl key={i} rt={0.05} h={0.6} p={[(i % 2 ? 0.3 : -0.3), y, 0]} r={[0, 0, (i % 2 ? -1 : 1) * 0.95]} c="#6b4a2a" seg={5} />)}
      {([[0.05, 3.95, 0, 0.62, 1.3], [0.3, 4.65, 0.1, 0.46, 1.1], [-0.25, 3.35, 0.05, 0.5, 0.95], [0.02, 5.35, 0, 0.38, 1.2], [-0.14, 4.45, -0.1, 0.42, 1]] as const).map((q, i) => (
        <Sph key={i} rad={q[3]} p={[q[0], q[1], q[2]]} sc={[1, q[4], 1]} c={i % 2 ? "#4f9d3a" : "#6cb84a"} ws={8} hs={6} />
      ))}
    </G>
  );
};

// ================================================================ A — o lago aberto: a pá despeja lodo no quadrado de juncos (quadro zero e último plano)
export const A_MAN: V3 = [0.15, 0.18, 0.1];
export const A_YAW = 0.95;
export const A_SQ: V3 = [2.4, 0, -0.45];            // centro do quadrado de juncos
export const A_CAM = { pos: [-0.3, 3.2, 12.8] as V3, look: [0.9, 1.8, -0.2] as V3, fov: 44 };
const A_P = 1.3, A_X0 = 0.585;
/** gesto da pá, ciclo x∈[0,1): sobe, segura, vira (o lodo cai), volta. Uma função só: quadro zero e último plano. */
const aL = (x: number) => (x < 0.2 ? sstep(x / 0.2) : x < 0.74 ? 1 : 1 - sstep((x - 0.74) / 0.26));
const aTip = (x: number) => (x < 0.48 ? 0.18 : x < 0.63 ? lerp(0.18, -1.2, sstep((x - 0.48) / 0.15)) : x < 0.8 ? -1.2 : lerp(-1.2, 0.18, sstep((x - 0.8) / 0.2)));
const aMud = (x: number) => (x < 0.56 ? 1 : 1 - sstep(prog(x, 0.56, 0.68)));
const LakeA: React.FC<{ t: number }> = ({ t }) => {
  const last = t >= T.todas;
  const tl = last ? t - LAST_T - DT : t;             // tempo local do gesto
  const x = fract(tl / A_P + A_X0), L = aL(x), tip = aTip(x), mud = aMud(x);
  const pose = shovelPose(L), h = handOf(A_MAN, A_YAW, 1.25, pose, 1);
  const ang = Math.atan2(-(A_SQ[2] - h[2]), A_SQ[0] - h[0]);
  const bl = bladeAt(h, ang, tip, 1.25);
  const s = (x - 0.5) * A_P;                           // segundos desde a virada (≥0 enquanto cai)
  const clods = [0, 1, 2, 3].map((k) => {
    const tau = s - 0.035 * k, y0 = bl[1], y = y0 - 0.5 * 15 * tau * tau;
    if (s < 0 || x > 0.95 || tau < 0 || y < 0.22) return null;
    return <Sph key={k} rad={0.13 + 0.03 * (k % 2)} p={[bl[0] + 0.05 * k - 0.1 + 0.3 * tau, y, bl[2] - 0.12 * k + 0.1]} c={MUD} ws={6} hs={5} />;
  });
  const tLand = Math.sqrt(Math.max(0.01, (2 * (bl[1] - 0.22)) / 15));
  const ripple = s > tLand ? (s - tLand) / 0.7 : 0;
  const reeds = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * PI * 2, rx = Math.cos(a) * 1.15 * (Math.abs(Math.cos(a)) > 0.7 ? 1 : 1) , rz = Math.sin(a) * 1.0;
    const q: V3 = [A_SQ[0] + Math.sign(rx) * Math.min(1, Math.abs(rx) * 1.05) , 0, A_SQ[2] + Math.sign(rz) * Math.min(1, Math.abs(rz) * 1.05)];
    return (
      <G key={i} p={q} r={[0.08 * Math.sin(t * 1.7 + i), 0, 0.1 * Math.cos(t * 1.4 + i * 2)]}>
        {[0, 1, 2].map((j) => <Cyl key={j} rt={0.028} rb={0.04} h={0.9 + 0.5 * rnd(i * 3 + j)} p={[(j - 1) * 0.07, 0.5, (j % 2 - 0.5) * 0.06]} r={[0.1 * (j - 1), 0, 0.12 * (j - 1)]} c={j % 2 ? "#7bb043" : "#5f9a34"} seg={4} />)}
      </G>
    );
  });
  return (
    <G>
      <Water />
      <Far />
      <G p={[-3.5, 0, -7]}>{[0, 1, 2].map((i) => <Cyl key={i} rt={0.03} h={0.9} p={[i * 0.3, 0.45, 0]} c="#6ba03a" seg={4} />)}</G>
      {/* o quadrado: juncos e a lama preta */}
      <Box s={[1.9, 0.16, 1.7]} p={[A_SQ[0], 0.07, A_SQ[2]]} c={MUD} o={{ rough: 1 }} />
      {reeds}
      <Ring p={[A_SQ[0], 0.18, A_SQ[2]]} k={ripple} r0={0.2} r1={1.2} />
      <Ring p={[A_SQ[0] + 0.1, 0.17, A_SQ[2]]} k={ripple - 0.25} r0={0.2} r1={1.3} />
      <Canoe p={[0.35, 0.0, 0.1]} yaw={0.2} sc={1.05} />
      <Box s={[0.8, 0.12, 0.5]} p={[-0.9, 0.42, 0.1]} c={MUD} cast={false} />
      <Man p={A_MAN} yaw={A_YAW} pose={pose} t={tl} />
      <Shovel h={h} ang={ang} tip={tip} mud={mud} />
      {clods}
      <Ring p={[0.35, 0.02, 0.1]} k={fract(t * 0.35)} r0={1.0} r1={2.4} />
    </G>
  );
};

// ================================================================ B — o lago é raso: estacas e cerca trançada
export const B_N = 8, B_DX = 0.62, B_X0 = -((B_N - 1) / 2) * B_DX;
const stakeT = (i: number) => T.clava + 0.04 + 0.25 * i;
const rodT = (lv: number, i: number) => T.entre + 0.1 + (lv * (B_N - 1) + i) * 0.085;
const WY_B = 1.0;       // a água bate na cintura
const WadeB: React.FC<{ t: number }> = ({ t }) => {
  // o homem acompanha a estaca que está batendo
  const cur = clamp(Math.floor((t - stakeT(0) + 0.1) / 0.25), 0, B_N - 1);
  const xs = B_X0 + cur * B_DX, xPrev = B_X0 + clamp(cur - 1, 0, B_N - 1) * B_DX;
  const u = sstep(prog(t, stakeT(cur) - 0.12, stakeT(cur) - 0.02));
  const mx = t < stakeT(0) - 0.15 ? lerp(0.9, B_X0, ease(t, T.profundo, T.clava)) : lerp(xPrev, xs, cur === 0 ? 1 : u) - 0.0;
  const weaving = t >= T.entre - 0.05;
  const ph = fract((t - stakeT(0)) / 0.25);
  const hit = t < stakeT(0) - 0.12 ? 0.0 : t > stakeT(B_N - 1) + 0.2 ? 0.0 : 1 - Math.pow(Math.abs(ph - 0.0 > 0.5 ? 1 - ph : ph) * 2, 1);
  const pose: Pose = weaving
    ? { l: A_(-1.0, -0.25, -0.5), r: A_(-1.1 + 0.25 * Math.sin(t * 11), 0.2, -0.3), hx: 0.2, hy: 0.1 * Math.sin(t * 4), hz: 0, lean: 0.14, hop: 0 }
    : { l: A_(-0.9, -0.2, -0.6), r: A_(lerp(-1.0, -2.45, clamp(1 - Math.abs(ph - 0.55) * 2.2)), 0.2, -0.5), hx: 0.25, hy: 0, hz: 0, lean: lerp(0.05, 0.22, hit), hop: 0 };
  const stakes = Array.from({ length: B_N }, (_, i) => {
    const a = stakeT(i), tt = t - a; if (tt < -0.15) return null;
    const drop = tt < 0 ? 1 - Math.pow(1 - prog(t, a - 0.14, a), 2) : 1, y = lerp(2.9, 0, 1 - (1 - drop) * 1.0) * 0 + (1 - drop) * 1.5;
    const sink = tt > 0 && tt < 0.12 ? -0.06 * Math.sin((tt / 0.12) * PI) : 0;
    return (
      <G key={i} p={[B_X0 + i * B_DX, 0, 0]}>
        <Cyl rt={0.075} rb={0.06} h={2.5} p={[0, 1.25 + y + sink, 0]} c={i % 2 ? "#6b4a2a" : "#7b5632"} seg={6} />
        <Cone rad={0.075} h={0.2} seg={6} p={[0, 2.6 + y + sink, 0]} c="#6b4a2a" cast={false} />
        <Ring p={[0, WY_B + 0.03, 0]} k={(tt - 0.05) / 0.55} r0={0.1} r1={0.6} />
      </G>
    );
  });
  const rods: React.ReactNode[] = [];
  for (let lv = 0; lv < 5; lv++) for (let i = 0; i < B_N - 1; i++) {
    const a = rodT(lv, i); if (t < a) continue;
    const g = grow(t, a, 0.22), y = [0.35, 0.7, 1.2, 1.42, 1.64][lv], zz = (i + lv) % 2 ? 0.075 : -0.075;
    rods.push(<Box key={`${lv}-${i}`} s={[B_DX * 1.04 * g, 0.075, 0.1]} p={[B_X0 + (i + 0.5) * B_DX, y, zz]} c={(i + lv) % 2 ? "#c9a063" : "#a57a3c"} />);
  }
  const hx = B_X0 + (B_N - 1) * B_DX;
  return (
    <G>
      <Quad w={230} h={230} p={[0, 0, 0]} r={[-PI / 2, 0, 0]} c="#7d6038" o={{ rough: 1 }} />
      <Far z={-90} />
      <Man p={[weaving ? 0.35 * (((((t - T.entre) / 0.085) % (B_N - 1)) + (B_N - 1)) % (B_N - 1) / (B_N - 1) - 0.5) : mx, 0, -1.3]} yaw={weaving ? 0.0 : 0.15} pose={pose} t={t} prop={weaving ? "none" : "hammer"} />
      {stakes}{rods}
      {[0, 1, 2, 3].map((i) => <Box key={i} s={[0.3, 0.02, 0.3]} p={[-5 + i * 3.4, 0.01, 2 - (i % 2) * 3]} c="#8d7040" cast={false} />)}
      {/* a superfície da água: translúcida na altura da cintura */}
      <Quad w={230} h={230} p={[0, WY_B, 0]} r={[-PI / 2, 0, 0]} c="#3f9ec2" o={{ opacity: 0.58, emissive: "#2d86b0", ei: 0.4, depthWrite: false, rough: 0.3 }} cast={false} />
      {t < T.clava + 0.3 ? <><Ring p={[mx, WY_B + 0.04, -1.15]} k={fract(t * 0.5)} r0={0.5} r1={1.4} /></> : null}
      {/* no fundo: junco raro */}
      {Array.from({ length: 10 }, (_, i) => <Cyl key={i} rt={0.03} h={1.1} p={[-6 + i * 1.4, 0.55 + 0.0, -4 - (i % 3)]} c="#6b9a3a" seg={4} cast={false} />)}
      {hx > 99 ? null : null}
    </G>
  );
};

// ================================================================ C — a SEÇÃO: lodo e plantas por camadas, cerca, árvores e raízes
export const SW = 2.4, WL = 3.2, LH = 0.4, NL = 9;
export const LAYER_T = [T.lodo, T.plantas, T.capa, T.capa + 0.4, T.capa + 0.75, T.capa + 1.3, T.sale - 0.45, T.sale - 0.05, T.sale + 0.3];
const PCT = [0, 20, 34, 48, 60, 70, 80, 88, 95, 100];
export const layersAt = (t: number) => LAYER_T.filter((a) => t >= a).length;
export const pctAt = (t: number) => PCT[layersAt(t)];
const LCOL = ["#33200f", "#4aa83a"];
const arrowC = "#ffd400";
const Arrow3: React.FC<{ a: V3; b: V3; c: string; k?: number; w?: number }> = ({ a, b, c, k = 1, w = 0.07 }) => {
  if (k <= 0.01) return null;
  const e: V3 = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
  const hs: V3 = [e[0] - d.x * 0.18, e[1] - d.y * 0.18, e[2] - d.z * 0.18];
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), ee = new THREE.Euler().setFromQuaternion(q);
  return (
    <G>
      <Pipe a={a} b={hs} rad={w} c={c} o={{ emissive: c, ei: 0.8 }} seg={6} cast={false} />
      <Cone rad={w * 2.6} h={0.36} seg={6} p={[e[0] - d.x * 0.0, e[1] - d.y * 0.0, e[2]]} r={[ee.x, ee.y, ee.z]} c={c} o={{ emissive: c, ei: 0.8 }} cast={false} />
    </G>
  );
};
const rootPts = (sg: number): { a: V3; b: V3; lv: number }[] => {
  const x0 = sg * 1.6, out: { a: V3; b: V3; lv: number }[] = [];
  [3.0, 2.3, 1.6, 0.9, 0.25].forEach((y, k) => {
    const xr = x0 - sg * 0.05 * (3.6 - y), w = k % 2 ? 1 : -1;
    out.push({ a: [xr, y, 1.06], b: [xr - sg * (0.9 + 0.35 * (k % 2)), y - 0.25 - 0.3 * (k % 3), 1.06], lv: k * 2 });                 // para dentro, curvando
    out.push({ a: [xr, y, 1.06], b: [xr + sg * (1.05 + 0.2 * (k % 2)), y - 0.5 + 0.15 * w, 1.06], lv: k * 2 + 1 });                  // para a cerca e além
    out.push({ a: [xr - sg * (0.9 + 0.35 * (k % 2)), y - 0.25 - 0.3 * (k % 3), 1.06], b: [xr - sg * (1.5 + 0.5 * (k % 2)), y - 0.2 - 0.7 * ((k + 1) % 3) * 0.5 - 0.5, 1.06], lv: k * 2 + 2 });   // ponta que cai de novo
  });
  [[-1.5, 2.2, -2.9, 0.3], [-1.2, 2.9, 0.2, 1.1], [-0.2, 1.4, -1.4, 0.2], [0.9, 2.6, 0.0, 0.8], [0.3, 0.8, 0.6, -0.6]].forEach(([dx, y, dx2, y2], i) => {
    const a: V3 = [sg * 1.55, y, 1.06], m: V3 = [sg * (1.55 + dx * 0.55), y - 0.55 - 0.15 * i, 1.06], b: V3 = [sg * (1.55 + dx2 * 0.55), Math.max(-0.9, y2 - 0.9 - 0.4 * i), 1.06];
    out.push({ a, b: m, lv: 1 + i * 2 }); out.push({ a: m, b, lv: 2 + i * 2 });
  });
  return out;
};
const Section: React.FC<{ t: number; state?: "all" }> = ({ t }) => {
  const nL = layersAt(t);
  const layers = LAYER_T.map((a, i) => {
    if (t < a - 0.3) return null;
    const plants = i % 2 === 1, y = 0.2 + LH * i, g = grow(t, a, 0.3), col = LCOL[i % 2];
    const hum = ease(t, T.canal + 0.2, T.abajo);
    const fall = t < a ? (() => { const u = prog(t, a - 0.3, a); return <Sph rad={0.32} p={[(rnd(i) - 0.5) * 2.4, lerp(7.2, y + 0.3, u * u), 0]} c={col} ws={8} hs={6} sc={[1.2, 0.8, 1]} /> ; })() : null;
    return (
      <G key={i}>
        {fall}
        {g > 0 ? (
          <G p={[0, y - LH / 2 * (1 - g), 0]} sc={[1, g, 1]}>
            <Box s={[SW * 2 - 0.38, LH - 0.02, 1.7]} p={[0, LH / 2, 0]} c={qcol(col, plants ? "#2d7a2a" : "#1a0f08", hum * 0.5)} o={{ rough: 1 }} />
            {plants ? Array.from({ length: 9 }, (_, k) => <Cone key={k} rad={0.07} h={0.3} seg={4} p={[-1.9 + k * 0.47 + 0.1 * rnd(i * 9 + k), LH + 0.06, 0.85]} c="#8be05a" cast={false} />) : Array.from({ length: 7 }, (_, k) => <Sph key={k} rad={0.06} p={[-1.8 + k * 0.6, LH * 0.5, 0.86]} sc={[1, 0.6, 0.4]} c="#5a3a22" ws={5} hs={4} cast={false} />)}
          </G>
        ) : null}
      </G>
    );
  });
  const topOn = t >= LAYER_T[NL - 1] + 0.1;
  const wob = (t >= T.aguanta - 0.1 && t < T.aguantaEnd + 0.5) ? 0.022 * Math.sin((t - T.aguanta) * 24) * (1 - prog(t, T.aguantaEnd, T.aguantaEnd + 0.5)) : 0;
  const fence = [-1, 1].map((sg) => (
    <G key={sg} p={[sg * SW + sg * wob * 2, 0, 0]}>
      <Box s={[0.38, 5.0, 1.9]} p={[0, 2.05, 0]} c="#b07a3c" />
      {Array.from({ length: 13 }, (_, k) => <Sph key={k} rad={0.075} p={[sg * 0.2, 0.35 + k * 0.32, 0.96]} c={k % 2 ? "#8a5a28" : "#d9a85a"} ws={6} hs={5} cast={false} />)}
      {Array.from({ length: 12 }, (_, k) => <Box key={k} s={[0.4, 0.035, 1.92]} p={[0, 0.5 + k * 0.33, 0]} c="#7a5026" cast={false} />)}
      <Cyl rt={0.1} h={5.0} p={[-sg * 0.1, 2.05, 0.95]} c="#6b4a2a" seg={6} /><Cyl rt={0.1} h={5.0} p={[sg * 0.1, 2.05, -0.95]} c="#6b4a2a" seg={6} />
    </G>
  ));
  // setas amarelas: o lodo empurra a cerca, a cerca aguenta
  const push = t >= T.aguanta - 0.05 && t < T.aguantaEnd + 0.7 ? 0.5 + 0.5 * Math.sin((t - T.aguanta) * 9) : 0;
  const arrows = push > 0 ? [-1, 1].map((sg) => [0.9, 1.7, 2.5].map((y, i) => <Arrow3 key={`${sg}${i}`} a={[sg * (1.5 + 0.1 * push), y, 1.0]} b={[sg * (2.1 + 0.35 * push), y, 1.0]} c={arrowC} k={1} w={0.08} />)) : null;
  // as árvores (aparecem em «Sus raíces») e as raízes
  const tk = grow(t, T.raices - 0.1, 0.45);
  const trees = tk > 0 ? [-1, 1].map((sg, ti) => <Ahuejote key={sg} p={[sg * 1.6, 3.62, 0]} s={1.15} k={tk} seed={ti * 2 + 0.7} t={t} />) : null;
  const mainK = ease(t, T.bajan - 0.1, T.bajan + 0.7), latK = (lv: number) => ease(t, T.enredan - 0.05 + 0.08 * lv, T.enredan + 0.35 + 0.08 * lv), gripK = popK(t, T.sujetan - 0.05, 0.3);
  const roots = t >= T.bajan - 0.12 ? [-1, 1].map((sg) => (
    <G key={sg}>
      <Pipe a={[sg * 1.6, 3.62, 1.06]} b={[sg * 1.5, lerp(3.62, -1.15, mainK), 1.06]} rad={0.14} c="#f0d9a8" seg={6} cast={false} />
      {rootPts(sg).map((r, i) => { const k = latK(r.lv); const b: V3 = [lerp(r.a[0], r.b[0], k), lerp(r.a[1], r.b[1], k), lerp(r.a[2], r.b[2], k)]; return mainK > 0.3 + 0.07 * (r.a[1] < 0.5 ? 1 : 0) && k > 0.02 ? <Pipe key={i} a={r.a} b={b} rad={0.075} c="#f0d9a8" seg={5} cast={false} /> : null; })}
      {gripK > 0 ? [[-0.55, 0.5], [0.0, -0.1], [0.5, -0.5], [-0.3, 0.9]].map((q, i) => <G key={i} p={[sg * 1.5 + q[0] * 0.5, -1.0 - 0.1 * i % 2, 1.1]} sc={gripK}><Cone rad={0.11} h={0.5} seg={5} p={[0, -0.2, 0]} r={[0, 0, q[0] * 1.6]} c="#3a2412" cast={false} /><Sph rad={0.13} p={[0, 0.0, 0]} c="#4a2e18" ws={6} hs={5} cast={false} /></G>) : null}
    </G>
  )) : null;
  const holds = t >= T.sujetan - 0.05 && t < T.tierra2End + 0.3 ? [-1, 1].map((sg) => <Arrow3 key={sg} a={[sg * 1.5, 0.4, 1.0]} b={[sg * 1.5, -0.55, 1.0]} c={arrowC} k={1} w={0.09} />) : null;
  // as setas azuis: a água do canal sobe pela terra até as raízes
  const wk = t >= T.canal - 0.05 && t < T.sacan + 0.1 ? 1 : 0;
  const blue = wk ? Array.from({ length: 12 }, (_, i) => {
    const col = i % 4, x = [-1.7, -0.6, 0.55, 1.65][col], ph = fract((t - T.canal) * 0.55 + i * 0.173 + col * 0.31), y = lerp(0.1, 3.4, ph);
    return <Arrow3 key={i} a={[x, y - 0.3, 1.0]} b={[x, y + 0.3, 1.0]} c="#3aa6ff" w={0.075} />;
  }) : null;
  const side = wk ? [-1, 1].flatMap((sg) => [0.6, 1.4, 2.2].map((y, i) => { const ph = fract((t - T.canal) * 0.7 + i * 0.3); return <Arrow3 key={`${sg}${i}`} a={[sg * (3.9 - 0.9 * ph), y, 1.0]} b={[sg * (3.45 - 0.9 * ph), y, 1.0]} c="#3aa6ff" w={0.075} />; })) : null;
  const wet = wk ? <Box s={[SW * 2 - 0.4, 3.6 * ease(t, T.canal + 0.1, T.abajo), 1.72]} p={[0, 1.8 * ease(t, T.canal + 0.1, T.abajo), 0]} c="#2f9bff" o={{ opacity: 0.22, depthWrite: false }} cast={false} /> : null;
  const sp = t - LAYER_T[8];
  const splash = sp > 0 && sp < 0.7 ? Array.from({ length: 10 }, (_, i) => { const vx = (rnd(i) - 0.5) * 3.2, vy = 2.6 + 2.2 * rnd(i + 5), x = (i % 2 ? 1 : -1) * (0.6 + 1.3 * rnd(i + 2)) + vx * sp * 0.3, y = WL + 0.1 + vy * sp - 5 * sp * sp; return y > WL ? <Sph key={i} rad={0.09} p={[x, y, 1.05]} c="#ffffff" o={{ emissive: "#ffffff", ei: 0.8 }} ws={6} hs={4} cast={false} /> : null; }) : null;
  void nL;
  return (
    <G>
      <Quad w={140} h={80} p={[0, 4, -5]} c="#eef6fb" o={{ emissive: "#eef6fb", ei: 0.8 }} recv={false} />
      <Box s={[14, 1.6, 1.9]} p={[0, -0.8, 0]} c="#7a5a3a" o={{ rough: 1 }} />
      {[-0.4, -0.95, -1.4].map((y, i) => <Box key={i} s={[14.02, 0.1, 1.92]} p={[0, y, 0]} c={i % 2 ? "#5e4228" : "#8d6b45"} cast={false} />)}
      {Array.from({ length: 9 }, (_, i) => <Sph key={i} rad={0.1 + 0.05 * rnd(i)} p={[-6.2 + i * 1.5, -0.7 + 0.4 * rnd(i + 7), 0.96]} sc={[1, 0.7, 0.3]} c="#4a3220" ws={6} hs={4} cast={false} />)}
      {layers}
      {topOn ? <Box s={[SW * 2 - 0.38, 0.12, 1.72]} p={[0, NL * LH + 0.05, 0]} c="#6bbf4a" /> : null}
      {wet}
      {fence}
      {/* a água: translúcida, mais baixa que as camadas na frente */}
      <Box s={[14, WL, 1.6]} p={[0, WL / 2, 0]} c="#1f7fd8" o={{ opacity: 0.72, emissive: "#2a86d0", ei: 0.55, depthWrite: false }} cast={false} />
      <Box s={[14, 0.1, 1.98]} p={[0, WL, 0]} c="#ffffff" o={{ opacity: 0.95, emissive: "#ffffff", ei: 0.9 }} cast={false} />{splash}
      {arrows}{trees}{roots}{holds}{blue}{side}
    </G>
  );
};

// ================================================================ D — a margem (a água come as orillas) e a fila de árvores
const D_LAND: V3 = [0, 0, 0];
const D_TOP = 0.55;
const D_TREE_T = [T.arb + 0.3, T.plantan + 0.05, T.plantan + 0.35, T.altos + 0.15, T.altos + 0.45, T.fila - 0.15, T.fila + 0.12, T.fila + 0.4];
export const D_TREES: V3[] = [[-3.6, D_TOP, 2.6], [-1.2, D_TOP, -2.7], [1.3, D_TOP, 2.6], [3.4, D_TOP, -2.7], [-3.6, D_TOP, -2.7], [-1.2, D_TOP, 2.6], [1.3, D_TOP, -2.7], [3.4, D_TOP, 2.6]];
export const D_MAN: V3 = [-0.8, D_TOP, 0.3];
const CHUNK_T = [T.orillasEnd - 0.55, T.orillasEnd - 0.25, T.orillasEnd + 0.1];
const Bank: React.FC<{ t: number }> = ({ t }) => {
  const chunks = [0, 1, 2].map((j) => {
    const fa = CHUNK_T[j], u = prog(t, fa, fa + 0.7), g = u * u;
    if (u >= 1) return null;
    const shake = t > fa - 0.3 && t < fa ? 0.03 * Math.sin(t * 60) : 0;
    return <G key={j} p={[4.6 + shake, D_TOP / 2 - 3.6 * g, -2.1 + j * 2.1 + 0.4 * u]} r={[0.7 * u, 0.3 * u, -1.0 * u]}>
      <Box s={[1.3, D_TOP, 2.0]} p={[0, 0, 0]} c="#4a2f1c" /><Box s={[1.32, 0.06, 2.02]} p={[0, D_TOP / 2, 0]} c="#6b4a2a" cast={false} />
    </G>;
  });
  const gone = (j: number) => t >= CHUNK_T[j] + 0.7;
  const waves = [0, 1, 2, 3].map((k) => {
    const ph = fract((t - T.pero) * 0.5 + k * 0.25), x = lerp(11, 5.4, ph), a = ph < 0.1 ? ph * 10 : ph > 0.9 ? (1 - ph) * 10 : 1;
    if (t < T.pero - 0.3) return null;
    return <G key={k} p={[x, 0.14, -3.5 + k * 2.4]}><Box s={[0.9, 0.12 * a, 2.2]} c="#a9d8ff" cast={false} o={{ emissive: "#8fc8f5", ei: 0.5 }} /></G>;
  });
  const dust = t > T.orillasEnd - 0.5 && t < T.orillasEnd + 1.0 ? <Puffs t={t} p={[5.4, 0.1, 0]} n={4} period={0.9} rise={0.7} size={0.4} c="#d8ecff" on={1} drift={[0.5, 0, 0]} /> : null;
  return (
    <G>
      <Water c="#2f8fd0" />
      <Far z={-85} />
      <Box s={[9.2, 0.9, 6.2]} p={[0, D_TOP / 2 - 0.45 + 0.0, 0]} c="#4a2f1c" o={{ rough: 1 }} />
      <Box s={[9.0, 0.08, 6.0]} p={[0, D_TOP, 0]} c="#3a2414" cast={false} />
      {/* fileiras de verde sobre a terra */}
      {[-1.8, 0, 1.8].map((z, r) => Array.from({ length: 7 }, (_, i) => <Cone key={`${r}${i}`} rad={0.14} h={0.4} seg={5} p={[-3.6 + i * 1.15 + (r % 2) * 0.3, D_TOP + 0.2, z]} c={i % 2 ? "#5fb33a" : "#74c647"} cast={false} />))}
      {/* a cerca baixa em volta (estacas) */}
      {Array.from({ length: 10 }, (_, i) => <Cyl key={`f${i}`} rt={0.06} h={0.9} p={[-4.5 + i, 0.2, 3.1]} c="#7b5632" seg={5} />)}
      {Array.from({ length: 10 }, (_, i) => <Cyl key={`g${i}`} rt={0.06} h={0.9} p={[-4.5 + i, 0.2, -3.1]} c="#7b5632" seg={5} />)}
      {!gone(0) || !gone(1) || !gone(2) ? null : null}
      {chunks}{waves}{dust}
      {[0, 1, 2].map((j) => <Ring key={j} p={[4.9, 0.05, -2.1 + j * 2.1]} k={(t - CHUNK_T[j] - 0.55) / 0.9} r0={0.3} r1={1.8} />)}
      {D_TREES.map((p, i) => <Ahuejote key={i} p={p} s={1} k={grow(t, D_TREE_T[i], 0.4)} seed={i * 1.7} t={t} />)}
      {[0, 1, 2].map((j) => D_TREE_T[j] > 0 && t > D_TREE_T[j] && t < D_TREE_T[j] + 0.8 ? <Puffs key={`p${j}`} t={t} p={[D_TREES[j][0], D_TOP + 0.1, D_TREES[j][2]]} n={4} period={0.7} rise={0.5} size={0.25} c="#c9a97a" on={1} drift={[0.3, 0, 0]} /> : null)}
      {[3, 4, 5, 6, 7].map((j) => t > D_TREE_T[j] && t < D_TREE_T[j] + 0.8 ? <Puffs key={`q${j}`} t={t} p={[D_TREES[j][0], D_TOP + 0.1, D_TREES[j][2]]} n={4} period={0.7} rise={0.5} size={0.25} c="#c9a97a" on={1} drift={[0.3, 0, 0]} /> : null)}
    </G>
  );
};
const Island = (id: string, v: V3, vis: boolean, children: React.ReactNode) => vis ? <G key={id} p={v}>{children}</G> : null;

// ================================================================ D — o homem na margem (planos 4 a 7)
const BankMan: React.FC<{ t: number }> = ({ t }) => {
  const think = t >= T.como - 0.05 && t < T.arb;
  const plant = t >= T.arb && t < T.raices;
  const pose: Pose = think ? { l: A_(0.05, -0.1, 0), r: A_(-2.2, 0.35, -1.9), hx: 0.1, hy: 0.25 + 0.1 * Math.sin(t * 3), hz: -0.1, lean: 0, hop: 0 }
    : plant ? { l: A_(-1.0, -0.2, -0.4), r: A_(-1.5 + 0.2 * Math.sin(t * 6), 0.2, -0.2), hx: 0.2, hy: 0, hz: 0, lean: 0.1, hop: 0.02 * Math.abs(Math.sin(t * 6)) }
      : t < T.como - 0.05 ? { l: A_(-0.5, -0.2, -1.2), r: A_(-0.5, 0.2, -1.2), hx: 0.25, hy: 0, hz: 0, lean: 0.05, hop: 0 } : poseOf("point", t);
  const yaw = think ? -0.15 : -0.5;
  return (
    <G>
      <Man p={D_MAN} yaw={yaw} pose={pose} t={t} />
    </G>
  );
};

// ================================================================ F — o canal: a pá tira o lodo do fundo, a terra nova, as colheitas
const F_MAN: V3 = [-1.4, 0.55, 0.6];
const F_LAND_X = -4.5;
const cropT = [T.maiz, T.frijol, T.flores, T.varias];
export const cosechas = (t: number) => (t < T.maiz ? 0 : t < T.frijol + 0.3 ? 1 : t < T.flores + 0.3 ? 2 : t < T.varias + 0.3 ? 3 : 4);
const Corn: React.FC<{ g: number; ph: number }> = ({ g, ph }) => g <= 0.01 ? null : (
  <G sc={[g, g, g]}>
    <Cyl rt={0.05} rb={0.07} h={1.6} p={[0, 0.8, 0]} c="#5fa832" seg={5} />
    {[0, 1, 2].map((i) => <Box key={i} s={[0.7, 0.04, 0.16]} p={[0.28 * (i % 2 ? 1 : -1), 0.6 + 0.35 * i, 0]} r={[0, 0, 0.5 * (i % 2 ? 1 : -1)]} c="#74c647" cast={false} />)}
    <Cyl rt={0.11} rb={0.08} h={0.5} p={[0.14, 1.0 + 0.05 * ph, 0]} r={[0, 0, -0.3]} c="#ffd23a" seg={6} /><Cone rad={0.11} h={0.12} seg={6} p={[0.2, 1.3, 0]} c="#e6b020" cast={false} />
  </G>
);
const Bean: React.FC<{ g: number }> = ({ g }) => g <= 0.01 ? null : (
  <G sc={[g, g, g]}>
    <Cyl rt={0.03} h={1.3} p={[0, 0.65, 0]} c="#7a5632" seg={4} />
    <Sph rad={0.42} p={[0, 0.7, 0]} sc={[1, 1.1, 0.8]} c="#4fae3a" ws={8} hs={6} />
    {[0, 1, 2].map((i) => <Box key={i} s={[0.05, 0.3, 0.05]} p={[0.24 * (i - 1), 0.5 - 0.05 * i, 0.3]} r={[0, 0, 0.2 * (i - 1)]} c="#2f7a22" cast={false} />)}
  </G>
);
const FLC = ["#ff5fa8", "#ffd23a", "#b56bff", "#ff9a3a", "#ffffff"];
const Flower: React.FC<{ g: number; i: number }> = ({ g, i }) => g <= 0.01 ? null : (
  <G sc={[g, g, g]}>
    <Cyl rt={0.03} h={1.0} p={[0, 0.5, 0]} c="#4fae3a" seg={4} />
    <Sph rad={0.2} p={[0, 1.05, 0]} c={FLC[i % 5]} ws={8} hs={6} o={{ emissive: FLC[i % 5], ei: 0.25 }} /><Sph rad={0.09} p={[0, 1.05, 0.15]} c="#7a4a12" ws={6} hs={4} cast={false} />
  </G>
);
const Canal: React.FC<{ t: number }> = ({ t }) => {
  // plano 11 (sacan→C5): o homem na canoa tira lodo do fundo e joga em cima da terra; plano 12: ele espalha; plano 13: as colheitas
  const dig = prog(t, T.sacan - 0.05, C5);
  const xph = (t - T.sacan) / 1.3, xc = fract(xph);                     // ciclo da escavada, 1,3 s: mergulha, ergue, leva, despeja
  const dipping = t >= T.sacan - 0.05 && t < C5;
  const L = dipping ? (xc < 0.3 ? lerp(0.2, 0.6, sstep(xc / 0.3)) : xc < 0.6 ? 0.7 : 0.3) : 0.35;
  const tip = dipping ? (xc < 0.28 ? lerp(0.1, -1.3, sstep(xc / 0.28)) : xc < 0.5 ? lerp(-1.3, 0.25, sstep((xc - 0.28) / 0.22)) : xc < 0.78 ? 0.25 : lerp(0.25, -0.9, sstep((xc - 0.78) / 0.22))) : 0.2;
  const mud = dipping ? (xc < 0.28 ? 0.0 : xc < 0.5 ? sstep(prog(xc, 0.28, 0.38)) : xc < 0.78 ? 1 : 1 - sstep(prog(xc, 0.78, 0.9))) : 0;
  const spreadK = ease(t, T.echan + 0.1, T.tnueva + 0.6);                   // o lodo novo se espalha sobre a terra
  const mx: V3 = t < C5 ? [1.1, 0.0, 0.7] : [F_LAND_X + 2.2, 0.0, 0.0];
  const onLand = t >= C5;
  const manP: V3 = onLand ? [-2.6 + 0.2 * Math.sin(t * 2), 0.5, 0.8] : [mx[0], 0.12, mx[2]];
  const tgt: V3 = onLand ? [-5.0, 0.5, 0.2 + 1.3 * Math.sin((t - C5) * 3)] : (xc < 0.5 ? [1.0, 0.0, 3.5] : [-3.5, 0.5, 0.2]);
  const yaw = onLand ? -1.1 : (xc < 0.5 ? 0.3 : -1.0);
  const Lx = onLand ? 0.5 + 0.3 * Math.sin((t - C5) * 6) : L, tipx = onLand ? -0.35 + 0.35 * Math.sin((t - C5) * 6) : tip, mudx = onLand ? (t < T.tnuevaEnd + 0.7 ? 1 - 0.5 * sstep(prog(t, C5, T.tnuevaEnd)) : 0) : mud;
  const cyc = (k: number) => {
    const a = cropT[k], b = k < 3 ? cropT[k + 1] : T.end + 5, g = grow(t, a, 0.35), out = k < 3 ? 1 - ease(t, b, b + 0.25) : 1;
    return g * out;
  };
  const cg = [cyc(0), cyc(1), cyc(2), cyc(3)];
  const sp0 = shovelPose(Lx), hh = handOf(manP, yaw, 1.25, sp0, 1), aang = Math.atan2(-(tgt[2] - hh[2]), tgt[0] - hh[0]), bl = bladeAt(hh, aang, tipx, 1.45);
  const pile = clamp((t - (T.sacan + 0.95)) / 0.8) * (1 - ease(t, T.echan + 0.5, T.tnueva + 0.6));
  const corn = Math.max(cg[0], cg[3]), bean = Math.max(cg[1], cg[3]), flo = Math.max(cg[2], cg[3]);
  return (
    <G>
      <Water c="#2f8fd0" />
      <Far z={-85} />
      {/* a chinampa: terra velha, e por cima o lodo novo */}
      <Box s={[11, 0.9, 9]} p={[F_LAND_X - 2.0, 0.0, 0]} c="#9a7448" o={{ rough: 1 }} />
      <Box s={[11, 0.06, 9]} p={[F_LAND_X - 2.0, 0.48, 0]} c="#8a6840" cast={false} />
      <Box s={[11 * spreadK + 0.01, 0.1, 8.6]} p={[F_LAND_X - 2.0 + 5.5 - 5.5 * spreadK, 0.52, 0]} c="#2b1a10" o={{ rough: 1 }} cast={false} />
      {Array.from({ length: 8 }, (_, i) => <Cyl key={i} rt={0.07} h={1.0} p={[F_LAND_X + 3.6, 0.2, -3.8 + i * 1.1]} c="#7b5632" seg={5} />)}
      {/* três fileiras: milho, feijão, flores */}
      {[0, 1, 2, 3, 4].map((i) => <G key={`c${i}`} p={[F_LAND_X - 3.7 + i * 0.5, 0.52, -3.2 + i * 0.35]}><Corn g={corn * (0.82 + 0.18 * rnd(i))} ph={i} /></G>)}
      {[0, 1, 2, 3, 4].map((i) => <G key={`b${i}`} p={[F_LAND_X - 2.4 + i * 0.5, 0.52, -1.0 + i * 0.35]}><Bean g={bean * (0.85 + 0.15 * rnd(i + 4))} /></G>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <G key={`f${i}`} p={[F_LAND_X - 1.1 + i * 0.45, 0.52, 1.3 + i * 0.32]}><Flower g={flo * (0.8 + 0.2 * rnd(i + 9))} i={i} /></G>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <G key={`d${i}`} p={[F_LAND_X - 4.2 + i * 0.7, 0.52, 3.0 - (i % 2) * 0.5]}><Flower g={flo * 0.9} i={i + 2} /></G>)}
      {/* árvores na margem */}
      {[-3.8, -2.2].map((z, i) => <Ahuejote key={i} p={[F_LAND_X + 2.6, 0.5, z]} s={1.0} seed={i * 2.3} t={t} />)}
      <Canoe p={[mx[0] + (onLand ? 8 : 0), 0, mx[2]]} yaw={0.15} sc={1.05} />
      {onLand ? null : <Ring p={[mx[0], 0.03, mx[2]]} k={fract(t * 0.4)} r0={1.1} r1={2.5} />}
      <ManShovel p={manP} yaw={yaw} target={tgt} L={Lx} tip={tipx} mud={mudx} t={t} len={1.45} />
      {/* o lodo do fundo: nuvem escura e respingo quando a pá entra */}
      {dipping && xc < 0.45 && xc > 0.08 ? <Ring p={[bl[0], 0.04, bl[2]]} k={(xc - 0.08) / 0.2} r0={0.2} r1={1.2} /> : null}
      {dipping && xc > 0.1 && xc < 0.5 ? <Sph rad={0.5 + 0.9 * (xc - 0.1)} p={[bl[0], 0.0, bl[2]]} sc={[1, 0.15, 1]} c="#3a2414" o={{ opacity: 0.6 * (1 - prog(xc, 0.3, 0.5)), depthWrite: false }} cast={false} /> : null}
      {pile > 0 ? <Sph rad={0.8} p={[F_LAND_X + 1.6, 0.5, 0.3]} sc={[1.3, 0.4 * pile, 1.1]} c="#241610" ws={10} hs={6} /> : null}
      {dipping && xc >= 0.78 ? [0, 1, 2].map((i) => { const s = (xc - 0.78) * 1.3 - 0.05 * i, y = bl[1] - 0.5 * 12 * s * s; return s > 0 && y > 0.62 ? <Sph key={i} rad={0.15} p={[lerp(bl[0], F_LAND_X + 1.6, clamp(s * 2.2)) + 0.1 * i, y, bl[2] + 0.1 * i]} c="#241610" ws={6} hs={5} /> : null; }) : null}
      {t > T.sacan + 0.05 && t < C5 + 0.2 ? null : null}
      {dig > 2 ? null : null}
    </G>
  );
};

// ================================================================ G — a grade de chinampas, as canoas e a cidade
const GCOLS = 12, GROWS = 3, GW = 4.2, GGAP = 2.4, GL = 17, GRG = 3.2;
const gx = (i: number) => (i - (GCOLS - 1) / 2) * (GW + GGAP);
const gz = (r: number) => (r - (GROWS - 1) / 2) * (GL + GRG);
const Chinampa: React.FC<{ i: number }> = ({ i }) => (
  <G>
    <Box s={[GW, 0.8, GL]} p={[0, 0.0, 0]} c="#5c3d24" o={{ rough: 1 }} />
    <Box s={[GW - 0.5, 0.06, GL - 0.8]} p={[0, 0.42, 0]} c={["#6fc03f", "#5aae35", "#9ccf4a", "#7bb83a"][i % 4]} cast={false} />
    {i % 3 === 0 ? <Box s={[GW - 1.2, 0.07, 3.4]} p={[0, 0.46, ((i % 5) - 2) * 2.5]} c={["#ffd23a", "#ff5fa8", "#b56bff"][i % 3 === 0 ? (i / 3) % 3 | 0 : 0]} cast={false} /> : null}
    {[-1, 1].map((sd) => [-GL / 2 + 1.2, 0, GL / 2 - 1.2].map((z, k) => <G key={`${sd}${k}`} p={[sd * (GW / 2 - 0.15), 0.4, z]}><Cyl rt={0.07} rb={0.1} h={2.0} p={[0, 1.0, 0]} c="#6b4a2a" seg={5} cast={false} /><Sph rad={0.4} p={[0, 2.3, 0]} sc={[0.8, 1.6, 0.8]} c="#4f9d3a" ws={6} hs={5} cast={false} /></G>))}
  </G>
);
const CITY_Z = -150;
const City: React.FC = () => (
  <G p={[0, 0, CITY_Z]}>
    <Box s={[70, 1.2, 26]} p={[0, 0.2, 0]} c="#cbbf9a" o={{ rough: 1 }} />
    {Array.from({ length: 26 }, (_, i) => <Box key={i} s={[3.4, 2.2 + 1.4 * rnd(i), 3]} p={[-30 + i * 2.35 + (i % 2) * 0.4, 1.9 + 0.7 * rnd(i), 6 + (i % 3) * 3 - 6]} c={i % 3 ? "#f2eada" : "#e8d6b0"} />)}
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} s={[20 - k * 3.6, 1.7, 17 - k * 3.2]} p={[0, 1.9 + k * 1.7, -5]} c={k % 2 ? "#e8d9ae" : "#d9c595"} />)}
    <Box s={[7, 2.4, 6]} p={[0, 10.6, -5]} c="#c9b27a" /><Box s={[8, 0.8, 7]} p={[0, 12.2, -5]} c="#b8442a" /><Box s={[2.4, 5, 0.5]} p={[0, 5.6, 4.0]} r={[-0.55, 0, 0]} c="#efe2bb" />
  </G>
);
const Cargo: React.FC<{ i: number }> = ({ i }) => (
  <G>
    {[0, 1, 2].map((k) => <Sph key={k} rad={0.32} p={[-0.8 + k * 0.8, 0.62, 0]} sc={[1, 0.9, 1]} c={["#ffd23a", "#ff5fa8", "#ff9a3a", "#f2e6a0"][(i + k) % 4]} ws={7} hs={5} cast={false} />)}
    {[0, 1].map((k) => <Cyl key={k} rt={0.14} h={0.9} p={[-0.4 + k * 0.9, 0.9, 0.1]} c="#e6b020" seg={6} cast={false} />)}
  </G>
);
const Grid: React.FC<{ t: number }> = ({ t }) => {
  const lanes = [0, 1, 2, 3, 4, 5];
  return (
    <G>
      <Water c="#2f8fd0" size={600} />
      {Array.from({ length: GROWS }, (_, r) => Array.from({ length: GCOLS }, (_, i) => <G key={`${r}-${i}`} p={[gx(i), 0.1, gz(r)]}><Chinampa i={i * 3 + r} /></G>))}
      {/* a ilha da cidade ao longe */}
      <City />
      <Far z={-300} />
      {/* canoas carregadas descem os canais rumo à cidade */}
      {lanes.map((l) => {
        const lx = (l * 2 - 5) * (GW + GGAP) / 2 + (GW + GGAP) / 2 * 0 + (GW + GGAP) / 2 * 0 + (GW + GGAP) / 2;
        const ph = fract((t - T.asi) * 0.07 + l * 0.19), z = lerp(40, -125, ph);
        return <G key={l} p={[lx - (GW + GGAP) / 2 * 0 - (GW + GGAP) / 2 * 0, 0.05, z]}><Canoe yaw={PI / 2} sc={0.9}><Cargo i={l} /></Canoe><Man p={[0, 0.2, -1.0]} yaw={PI} pose={poseOf("pull", t + l)} t={t + l} scale={0.9} c={BOATMAN} /></G>;
      })}
      {/* em primeiro plano: o homem da canoa passa perto da câmera no plano 15 */}
      <G p={[gx(5) + (GW + GGAP) / 2, 0.05, lerp(14, -22, prog(t, C6, T.durante))]}><Canoe yaw={PI / 2} sc={1.2}><Cargo i={1} /><Cargo i={3} /></Canoe><Man p={[0, 0.28, -1.3]} yaw={PI} pose={poseOf("pull", t)} t={t} scale={1.2} c={BOATMAN} /></G>
    </G>
  );
};

// ================================================================ H — o livro antigo
const Book: React.FC<{ t: number }> = ({ t }) => {
  const tf = Math.min(t, T.freeze), g = ease(t, T.freeze, T.freeze + 0.12);        // congela e perde a cor em «Pero no flotan»
  const gc = (hex: string) => desat(hex, g);
  const open = ease(tf, T.durante + 0.1, T.durante + 1.3);
  const ang = open * PI;
  return (
    <G>
      <Box s={[80, 1, 60]} p={[0, -0.5, 0]} c={gc("#5a3a22")} o={{ rough: 0.9 }} />
      {Array.from({ length: 8 }, (_, i) => <Box key={i} s={[80, 0.02, 0.1]} p={[0, 0.01, -26 + i * 7.4]} c={gc("#4a2e1a")} cast={false} />)}
      {/* parte de baixo: capa de trás e páginas da direita */}
      <Box s={[4.7, 0.18, 6.8]} p={[2.45, 0.09, 0]} c={gc("#6b3a1c")} />
      <Box s={[4.4, 0.42, 6.4]} p={[2.4, 0.39, 0]} c={gc("#efe3c0")} o={{ rough: 1 }} />
      {/* a página da direita: título (DOM) e o desenho de uma ilha boiando, em sépia */}
      {open > 0.95 ? (
        <G p={[2.4, 0.62, 0]}>
          <Box s={[3.6, 0.02, 0.1]} p={[0, 0, -2.5]} c={gc("#7a5a30")} cast={false} /><Box s={[3.6, 0.02, 0.1]} p={[0, 0, -1.6]} c={gc("#7a5a30")} cast={false} />
          <Cyl rt={1.05} rb={1.25} h={0.18} p={[0, 0.1, 0.55 + 0.04 * Math.sin(tf * 2)]} c={gc("#9a7a40")} seg={14} sc={[1, 1, 0.7]} />
          <Cyl rt={0.95} rb={1.0} h={0.05} p={[0, 0.22, 0.55]} c={gc("#7fa060")} seg={14} sc={[1, 1, 0.7]} cast={false} />
          {[[-0.5, 0.3], [0.1, 0.6], [0.55, 0.35]].map((q, i) => <G key={i} p={[q[0], 0.25, 0.4 + q[1] * 0.2]}><Cone rad={0.2} h={0.5} seg={5} p={[0, 0.3, 0]} c={gc("#4f8a3a")} cast={false} /></G>)}
          {[0, 1, 2].map((k) => <Box key={k} s={[3.0 - 0.4 * k, 0.02, 0.07]} p={[0, 0.02, 1.35 + 0.28 * k]} c={gc("#5a8ab0")} cast={false} />)}
          {[-1.2, 1.2].map((x, i) => <Arrow3 key={i} a={[x, 0.3, 0.9]} b={[x, 0.3, 0.55]} c={gc("#8a5a30")} w={0.04} />)}
        </G>
      ) : null}
      {/* a página da esquerda e a capa que gira */}
      {open > 0.5 ? <Box s={[4.4, 0.42 * clamp(open * 1.1), 6.4]} p={[-2.4, 0.2 + 0.19 * clamp(open * 1.1), 0]} c={gc("#e8dcb6")} o={{ rough: 1 }} /> : null}
      <Box s={[4.7, 0.18, 6.8]} p={[-2.45, 0.09, 0]} c={gc("#6b3a1c")} vis={open > 0.5} />
      <G p={[0, 0.6, 0]} r={[0, 0, -ang]}>
        <Box s={[4.7, 0.18, 6.8]} p={[2.45, 0.09, 0]} c={gc("#7a4422")} />
        <Box s={[4.0, 0.03, 6.0]} p={[2.45, 0.2, 0]} c={gc("#c9a24a")} cast={false} />
      </G>
      {/* a lombada */}
      <Box s={[0.5, 0.7, 6.8]} p={[0, 0.34, 0]} c={gc("#5a2e14")} />
    </G>
  );
};

// ================================================================ I — o canal de Xochimilco: a trajinera
const Trajinera: React.FC<{ t: number }> = ({ t }) => {
  const stripes = ["#ffd23a", "#ff4fa0", "#2ec4c4", "#ff7a2a", "#7a5cff"];
  return (
    <G>
      <Box s={[2.5, 0.55, 6.2]} p={[0, 0.2, 0]} c="#2ec4c4" />
      {Array.from({ length: 6 }, (_, i) => <Box key={i} s={[2.55, 0.5, 0.9]} p={[0, 0.22, -2.6 + i * 1.04]} c={stripes[i % 5]} cast={false} />)}
      <Box s={[2.5, 0.12, 6.2]} p={[0, 0.5, 0]} c="#fff4d0" cast={false} />
      {/* assoalho, bancos, mesa */}
      <Box s={[2.2, 0.06, 5.6]} p={[0, 0.54, 0]} c="#c9a063" cast={false} />
      {[-1.3, 0.7].map((z, i) => <Box key={i} s={[2.0, 0.35, 0.4]} p={[0, 0.78, z]} c="#8a5a28" cast={false} />)}
      {/* o toldo com franja */}
      {[[-1.1, -2.4], [1.1, -2.4], [-1.1, 2.4], [1.1, 2.4]].map((q, i) => <Cyl key={i} rt={0.06} h={2.2} p={[q[0], 1.65, q[1]]} c="#fff4d0" seg={5} cast={false} />)}
      <Box s={[2.7, 0.12, 5.6]} p={[0, 2.8, 0]} c="#ff4fa0" />
      {Array.from({ length: 14 }, (_, i) => <Box key={i} s={[0.3, 0.3, 0.06]} p={[-1.3 + (i % 2) * 0, 2.6, -2.6 + i * 0.4]} c={stripes[i % 5]} cast={false} />)}
      {Array.from({ length: 7 }, (_, i) => <Box key={`g${i}`} s={[0.32, 0.3, 0.08]} p={[-1.3 + i * 0.43, 2.62, 2.85]} c={stripes[(i + 1) % 5]} cast={false} />)}
      {/* o arco pintado na proa, com flores */}
      <G p={[0, 0.5, 3.2]}>
        <mesh position={[0, 0.4, 0]} castShadow><torusGeometry args={[1.15, 0.13, 8, 20, PI]} /><meshStandardMaterial color="#ffd23a" /></mesh>
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 11) * PI; return <Sph key={i} rad={0.16} p={[Math.cos(a) * 1.15, 0.4 + Math.sin(a) * 1.15, 0.1]} c={stripes[i % 5]} ws={6} hs={5} cast={false} o={{ emissive: stripes[i % 5], ei: 0.2 }} />; })}
        {[-1.15, 1.15].map((x, i) => <Cyl key={i} rt={0.13} h={0.5} p={[x, 0.15, 0]} c="#ffd23a" seg={6} />)}
      </G>
      <Man p={[0, 0.5, -2.9]} yaw={0} pose={poseOf("pull", t * 0.5)} t={t} scale={1.1} c={BOATMAN} />
      <Cyl rt={0.04} h={5} p={[0.6, 1.4, -2.2]} r={[0.9, 0, 0.1]} c="#7a5632" seg={5} cast={false} />
    </G>
  );
};
export const boatZ = (t: number) => lerp(-16, 6, prog(t, T.siguen, T.end));
const Xoch: React.FC<{ t: number }> = ({ t }) => {
  const bz = boatZ(t);
  const trees = Array.from({ length: 10 }, (_, i) => i);
  return (
    <G>
      <Water c="#3a9aa0" size={120} />
      <Box s={[22, 1.0, 140]} p={[-16, 0.0, -20]} c="#5c3d24" o={{ rough: 1 }} /><Box s={[22, 1.0, 140]} p={[16, 0.0, -20]} c="#5c3d24" o={{ rough: 1 }} />
      <Box s={[21.5, 0.08, 140]} p={[-16, 0.52, -20]} c="#6fc03f" cast={false} /><Box s={[21.5, 0.08, 140]} p={[16, 0.52, -20]} c="#6fc03f" cast={false} />
      {Array.from({ length: 30 }, (_, i) => <Box key={i} s={[3, 0.1, 1.5]} p={[(i % 2 ? 7 : -7) * (1 + 0.1 * rnd(i)) + (i % 2 ? 4 : -4), 0.6, 20 - i * 4.5]} c={["#ff5fa8", "#ffd23a", "#b56bff", "#ff9a3a"][i % 4]} cast={false} />)}
      {trees.map((i) => [-1, 1].map((sd) => <Ahuejote key={`${i}${sd}`} p={[sd * 5.8 - sd * 0.1 * rnd(i), 0.5, 18 - i * 8]} s={1.15 + 0.3 * rnd(i + 3)} seed={i + sd} t={t} />))}
      <Far z={-120} />
      <G p={[0, 0.0, bz]}><Trajinera t={t} /></G>
    </G>
  );
};

// ================================================================ o mundo
const inW = (t: number, ...w: [number, number][]) => w.some(([a, b]) => t >= a && t <= b);
export const VIS = {
  A: (t: number) => inW(t, [-1, T.aqui + 0.25], [T.todas - 0.3, T.end + 2]),
  B: (t: number) => inW(t, [T.aqui - 0.25, T.adentro + 0.15]),
  C: (t: number) => inW(t, [T.adentro - 0.25, T.pero + 0.15], [T.raices - 0.25, C4 + 0.15], [T.mant - 0.25, T.sacan + 0.15], [T.sujetas - 0.25, T.siguen + 0.15]),
  D: (t: number) => inW(t, [T.pero - 0.25, T.raices + 0.15], [C4 - 0.25, T.mant + 0.15]),
  F: (t: number) => inW(t, [T.sacan - 0.25, T.asi + 0.15]),
  G: (t: number) => inW(t, [T.asi - 0.25, T.durante + 0.15]),
  H: (t: number) => inW(t, [T.durante - 0.25, T.sujetas + 0.15]),
  I: (t: number) => inW(t, [T.siguen - 0.25, T.end + 2]),
};
export const World: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <Sky850 />
    {Island("A", ISL.A, VIS.A(t), <LakeA t={t} />)}
    {Island("B", ISL.B, VIS.B(t), <WadeB t={t} />)}
    {Island("C", ISL.C, VIS.C(t), <Section t={t} />)}
    {Island("D", ISL.D, VIS.D(t), <><Bank t={t} /><BankMan t={t} /></>)}
    {Island("F", ISL.F, VIS.F(t), <Canal t={t} />)}
    {Island("G", ISL.G, VIS.G(t), <Grid t={t} />)}
    {Island("H", ISL.H, VIS.H(t), <Book t={t} />)}
    {Island("I", ISL.I, VIS.I(t), <Xoch t={t} />)}
  </G>
);
export { C1, C2, C3, C4, C5, C6, C7 };
export { add, D_TOP };
