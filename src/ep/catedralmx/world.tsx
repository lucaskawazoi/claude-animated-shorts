// Mundo do E26: a Catedral Metropolitana de brinquedo (low-poly) sobre o barro do lago. Ilhas de cenário (cada plano mora numa):
// S = a maquete em CORTE (catedral + chão aberto na frente + poços + operário), W = água→barro, esponja e a montanha de pedra,
// K = a cidade de blocos em volta e o Zócalo. Tudo é função de t (sem estado); todo tempo vem de T (find/endOf).
// O quadro zero e o último plano COMPARTILHAM o poço, o gesto do tubo e o balde: o gesto usa `tl = last ? t - LAST_T - DT : t`.
import React from "react";
import * as THREE from "three";
import { FPS, TOTAL_FRAMES } from "../../toy/cues";
import { Box, Cone, Cyl, G, Pipe, Quad, Sph, V3, clamp, ease, fract, lerp, outBack, prog, rnd, sstep } from "../../toy/kit";
import { Clouds, Puffs } from "../../toy/scenery";
import { COSTUMES, Worker, poseOf } from "../../toy/worker";
import type { Pose } from "../../toy/worker";
import { C1, C2, C3, C4, C5, C6, C7, T } from "./cues";

const PI = Math.PI;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const qcol = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();
const grow = (t: number, a: number, d = 0.3) => (t < a ? 0 : Math.min(1, outBack(prog(t, a, a + d))));
export const popK = (t: number, a: number, d = 0.25) => (t < a ? 0 : outBack(prog(t, a, a + d)));

export const ISL: Record<string, V3> = { S: [0, 0, 0], W: [300, 0, 0], K: [-300, 0, 0] };
export const DT = 1 / FPS;
export const LAST_T = (TOTAL_FRAMES - 1) / FPS;

// ---------------------------------------------------------------- geometria da maquete (S)
export const ZF = 3.0;                       // plano do corte (a face do chão)
const SLAB_HW = 4.3;                         // meia-largura da fundação
export const S1 = { x: 5.6, w: 2.4, d: 4.2 };  // o poço do quadro zero (e do último plano)
const S2 = { x: 8.4, w: 1.4, d: 3.6 }, S3 = { x: 10.2, w: 1.4, d: 6.4 };
export const BLD_X = 12.2;
const FLOOR_H = 0.8;
export const DIFF_MAX = 1.6, DIFF_0 = 1.3, R_FINAL = 0.6, DIFF_AFTER = DIFF_MAX - R_FINAL;
export const M_PER_U = 2.4 / DIFF_MAX;      // metros por unidade de desnível

/** afundamento das duas pontas da fundação: L = lado baixo (esquerda), R = lado alto (direita). Positivo = para baixo. */
export const sinks = (t: number, last = false): { L: number; R: number } => {
  if (last || t < T.hecha) {
    const jolt = last ? 0 : 0.12 * (t < T.hundieron ? 0 : Math.min(1.25, outBack(prog(t, T.hundieron, T.hundieron + 0.22))));
    return { L: DIFF_0, R: jolt };
  }
  return { L: DIFF_MAX * ease(t, T.hundiendo, T.dos + 0.5), R: R_FINAL * ease(t, T.bajaba - 0.1, T.casi + 0.6) };
};
const lift = (t: number) => 0.3 * ease(t, T.levantas + 0.05, T.levantas + 0.7) * (1 - ease(t, T.levantas + 0.95, T.levantas + 1.2));
export const shakeAmp = (t: number) => ease(t, T.terremoto - 0.1, T.terremoto + 0.3) * (1 - ease(t, T.verdadEnd - 0.1, T.verdadEnd + 0.35));

// ---------------------------------------------------------------- cores
const SAND = "#cdbd98", SAND2 = "#a89e88", DARK = "#3a2e24", ROOF = "#8d918a", DOMEC = "#7f8e88", GOLD = "#dcb55a", SLABC = "#b8b09c";
const CLAY = "#9a8870", HARD = "#4a3a2d", STONEG = "#a7a398";

// ---------------------------------------------------------------- a catedral (fachada para +z; base em y=0, fundação até y=-1,3)
const Cathedral: React.FC<{ crack?: number; last?: boolean }> = ({ crack = 0 }) => {
  const tower = (sx: number) => (
    <G key={sx} p={[sx * 2.5, 0.2, 0.2]}>
      <Box s={[2.0, 5.2, 2.0]} p={[0, 2.6, 0]} c={SAND} />
      <Box s={[2.12, 0.22, 2.12]} p={[0, 5.3, 0]} c={SAND2} />
      <Box s={[0.5, 0.9, 0.06]} p={[0, 3.6, 1.03]} c={DARK} cast={false} /><Box s={[0.5, 0.5, 0.06]} p={[0, 1.9, 1.03]} c={DARK} cast={false} />
      <Box s={[1.7, 1.8, 1.7]} p={[0, 6.3, 0]} c={SAND} />
      <Box s={[0.62, 1.1, 0.06]} p={[0, 6.35, 0.86]} c={DARK} cast={false} /><Box s={[0.06, 1.1, 0.62]} p={[sx * 0.86, 6.35, 0]} c={DARK} cast={false} />
      <Box s={[1.95, 0.2, 1.95]} p={[0, 7.3, 0]} c={SAND2} />
      <Cyl rt={0.3} rb={0.9} h={1.3} p={[0, 8.05, 0]} c={DOMEC} seg={10} />
      <Sph rad={0.34} p={[0, 8.8, 0]} c={DOMEC} ws={10} hs={8} />
      <Box s={[0.08, 0.62, 0.08]} p={[0, 9.4, 0]} c={GOLD} cast={false} /><Box s={[0.36, 0.08, 0.08]} p={[0, 9.45, 0]} c={GOLD} cast={false} />
    </G>
  );
  const cracks: [number, number, number, number, number][] = [[1.6, 3.4, 0.55, 0.9, 0.3], [1.9, 2.8, 0.5, -0.6, 0.5], [2.2, 2.2, 0.45, 0.7, 0.75], [-0.6, 3.8, 0.5, 0.5, 0.4], [-0.9, 3.2, 0.45, -0.7, 0.6], [3.0, 4.6, 0.5, -0.8, 0.5], [3.3, 4.0, 0.5, 0.6, 0.9], [0.8, 1.6, 0.5, 0.9, 1.0]];
  return (
    <G>
      {/* fundação (aparece na frente do corte) */}
      <Box s={[SLAB_HW * 2, 1.5, 12.0]} p={[0, -0.55, -2.4]} c={SLABC} />
      <Box s={[SLAB_HW * 2 + 0.02, 0.12, 12.02]} p={[0, 0.16, -2.4]} c="#d3cbb6" cast={false} />
      {/* nave */}
      <Box s={[6.6, 3.8, 8.4]} p={[0, 2.1, -3.4]} c={SAND} />
      <Box s={[6.9, 0.25, 8.7]} p={[0, 4.12, -3.4]} c={SAND2} />
      <Box s={[5.8, 0.5, 8.2]} p={[0, 4.5, -3.4]} c={ROOF} />
      {[-0.2, -2.4, -4.6, -6.8].map((z, i) => [-1, 1].map((sx) => <Box key={`${i}${sx}`} s={[0.55, 3.0, 1.0]} p={[sx * 3.55, 1.7, z]} c={SAND2} />))}
      {[-0.2, -2.4, -4.6, -6.8].map((z, i) => [-1, 1].map((sx) => <Box key={`w${i}${sx}`} s={[0.06, 1.1, 0.6]} p={[sx * 3.35, 2.4, z - 1.1]} c={DARK} cast={false} />))}
      {/* fachada, portal, frontão */}
      <Box s={[6.6, 5.0, 0.8]} p={[0, 2.7, 0.6]} c={SAND} />
      <Box s={[1.9, 2.7, 0.3]} p={[0, 1.55, 1.05]} c={DARK} cast={false} /><Box s={[1.3, 0.6, 0.3]} p={[0, 3.1, 1.05]} c={DARK} cast={false} />
      <Box s={[2.9, 1.7, 0.5]} p={[0, 4.4, 0.95]} c={SAND2} /><Box s={[3.2, 0.2, 0.6]} p={[0, 5.3, 0.95]} c={SAND2} />
      <Cone rad={1.6} h={0.9} seg={4} p={[0, 5.9, 0.95]} r={[0, PI / 4, 0]} sc={[1, 1, 0.25]} c={SAND2} />
      {[-1.6, 1.6].map((x) => <Box key={x} s={[0.5, 1.0, 0.06]} p={[x, 2.8, 1.03]} c={DARK} cast={false} />)}
      {/* torres de sinos (calotas de sino) */}
      {tower(-1)}{tower(1)}
      {/* cúpula com lanterna */}
      <Cyl rt={1.6} h={1.5} p={[0, 5.5, -3.8]} c={SAND} seg={14} />
      {Array.from({ length: 8 }, (_, i) => <Box key={i} s={[0.3, 0.7, 0.06]} p={[Math.sin((i / 8) * PI * 2) * 1.62, 5.5, -3.8 + Math.cos((i / 8) * PI * 2) * 1.62]} r={[0, (i / 8) * PI * 2, 0]} c={DARK} cast={false} />)}
      <Sph rad={1.65} p={[0, 6.25, -3.8]} ps={0} pl={PI / 2} c={DOMEC} ws={14} hs={7} />
      <Cyl rt={0.4} h={1.0} p={[0, 8.35, -3.8]} c={SAND} seg={10} /><Sph rad={0.42} p={[0, 8.85, -3.8]} ps={0} pl={PI / 2} c={DOMEC} ws={10} hs={5} />
      <Box s={[0.07, 0.6, 0.07]} p={[0, 9.4, -3.8]} c={GOLD} cast={false} /><Box s={[0.34, 0.07, 0.07]} p={[0, 9.45, -3.8]} c={GOLD} cast={false} />
      {/* rachaduras do terremoto: aparecem uma a uma */}
      {crack > 0 ? cracks.map((c, i) => {
        const g = clamp((crack - c[4] * 0.55) / 0.45); if (g <= 0) return null;
        return <Box key={i} s={[c[2] * g, 0.1, 0.06]} p={[c[0], c[1], 1.07]} r={[0, 0, c[3]]} c="#2a1c12" cast={false} />;
      }) : null}
    </G>
  );
};

// ---------------------------------------------------------------- peças comuns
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
/** morros baixos e um vulcão de topo cortado, longe (azulados): nada de triângulo-pirâmide no fundo */
const Far: React.FC<{ p?: V3; ry?: number }> = ({ p = [0, 0, -95], ry = 0 }) => (
  <G p={p} r={[0, ry, 0]}>
    <Cyl rt={9} rb={46} h={17} seg={20} p={[-70, 7, 0]} c="#8aa8c8" o={{ flat: true }} cast={false} /><Cyl rt={9.2} rb={9.4} h={1.0} seg={20} p={[-70, 15.6, 0]} c="#f3f7fb" cast={false} />
    {[[-110, 20, 8], [-12, 28, 4], [50, 24, 6], [100, 30, 8]].map((q, i) => <Sph key={i} rad={q[1]} p={[q[0], -q[1] * 0.45 + q[2], 0]} sc={[1.7, 0.6, 0.8]} c={["#8fb09f", "#a2bbd4", "#9bb6a0", "#8aa8c8"][i]} cast={false} ws={14} hs={8} />)}
  </G>
);
const Ring: React.FC<{ p: V3; k: number; r0?: number; r1?: number; c?: string }> = ({ p, k, r0 = 0.15, r1 = 1.1, c = "#ffffff" }) =>
  k > 0 && k < 1 ? <Cyl rt={lerp(r0, r1, k)} h={0.03} p={p} c={c} o={{ opacity: 0.75 * (1 - k), emissive: c, ei: 0.5, depthWrite: false }} cast={false} seg={20} /> : null;
const Arrow3: React.FC<{ a: V3; b: V3; c: string; k?: number; w?: number }> = ({ a, b, c, k = 1, w = 0.07 }) => {
  if (k <= 0.01) return null;
  const e: V3 = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
  const hs: V3 = [e[0] - d.x * 0.18 * (w / 0.07), e[1] - d.y * 0.18 * (w / 0.07), e[2] - d.z * 0.18 * (w / 0.07)];
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), ee = new THREE.Euler().setFromQuaternion(q);
  return (
    <G>
      <Pipe a={a} b={hs} rad={w} c={c} o={{ emissive: c, ei: 0.8 }} seg={6} cast={false} />
      <Cone rad={w * 2.6} h={0.36 * (w / 0.07)} seg={6} p={e} r={[ee.x, ee.y, ee.z]} c={c} o={{ emissive: c, ei: 0.8 }} cast={false} />
    </G>
  );
};
const WORKER = COSTUMES.worker;

// ================================================================ S — a maquete em corte
// ---- o poço do quadro zero: operário enfia o tubo na parede, tira argila cinza, joga no balde; dois baldes numa corda com polia
const CYC = 2.0, X0 = 0.45;                              // ciclo do tubo (s) e fase no quadro zero (já puxando)
const SEG = (w: number) => { const n = Math.floor(w - 0.92), p = clamp((w - 0.92 - n) / 0.8); return { n, p: sstep(p), par: ((n % 2) + 2) % 2 }; };
const pushK = (v: number) => (v < 0.25 ? sstep(v / 0.25) : v < 0.4 ? 1 : v < 0.7 ? 1 - sstep((v - 0.4) / 0.3) : 0);
const WORK_Y = -S1.d + 0.1;
const BX: [number, number] = [6.2, 6.62];                 // x das duas pontas da corda
const GRAY = "#9aa0a6";
const Pit: React.FC<{ t: number; tl: number }> = ({ t, tl }) => {
  void t;
  const w = tl / CYC + X0, v = fract(w), pk = pushK(v);
  const wx = lerp(5.6, 5.1, pk), yaw = -1.1;
  const pose: Pose = { l: A_(-1.3, -0.12, -0.15), r: A_(-1.3, 0.12, -0.15), hx: 0.12, hy: 0.15, hz: 0, lean: 0.1 + 0.14 * pk, hop: 0.03 * Math.abs(Math.sin(tl * 9)) * (v > 0.25 && v < 0.4 ? 1 : 0) };
  const wp: V3 = [wx, WORK_Y, ZF + 0.5];
  const hl = handOf(wp, yaw, 1.0, pose, -1), hr = handOf(wp, yaw, 1.0, pose, 1), hm: V3 = [(hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2, (hl[2] + hr[2]) / 2];
  const tip: V3 = [hm[0] - 0.62, hm[1] - 0.02, hm[2]], rear: V3 = [hm[0] + 0.5, hm[1] + 0.02, hm[2]];
  const plugK = v < 0.4 ? 0 : v < 0.62 ? sstep((v - 0.4) / 0.22) : v < 0.78 ? 1 : 0;
  // o bocado é jogado no balde que está embaixo
  const sg = SEG(w), bottomIsA = sg.par === 0 ? false : true;   // par 0: A sobe (B embaixo); par 1: A desce (A embaixo)
  const tossU = prog(v, 0.78, 0.9);
  const bxB = bottomIsA ? BX[0] : BX[1];
  const toss = tossU > 0 && tossU < 1 ? <Sph rad={0.2} p={[lerp(tip[0], bxB, tossU), lerp(tip[1], WORK_Y + 0.55, tossU) + 1.4 * Math.sin(tossU * PI), ZF + 0.5]} sc={[1.2, 0.8, 1]} c={GRAY} ws={8} hs={6} /> : null;
  const yLow = WORK_Y + 0.38, yTop = 1.35;
  const yA = sg.par === 0 ? lerp(yLow, yTop, sg.p) : lerp(yTop, yLow, sg.p), yB = sg.par === 0 ? lerp(yTop, yLow, sg.p) : lerp(yLow, yTop, sg.p);
  const fullA = sg.par === 0 || fract(w) > 0.9, fullB = sg.par === 1 || fract(w) > 0.9;
  const bucket = (x: number, y: number, full: boolean, key: string) => (
    <G key={key} p={[x, y, ZF + 0.5]}>
      <Pipe a={[0, 0.25, 0]} b={[0, 4.0 - y, 0]} rad={0.025} c="#5a4630" seg={4} cast={false} />
      <Cyl rt={0.3} rb={0.22} h={0.45} c="#6f7a84" seg={10} o={{ metal: 0.3 }} />
      {full ? <Sph rad={0.27} p={[0, 0.25, 0]} sc={[1, 0.6, 1]} c={GRAY} ws={8} hs={6} /> : null}
    </G>
  );
  return (
    <G>
      {/* piso do poço */}
      <Box s={[S1.w - 0.1, 0.12, 0.9]} p={[S1.x, -S1.d + 0.02, ZF + 0.5]} c="#5b4630" />
      <Worker p={wp} yaw={yaw} pose={pose} t={tl} scale={1.0} c={WORKER} />
      <Pipe a={rear} b={tip} rad={0.07} c="#c9ced3" o={{ metal: 0.4, rough: 0.4 }} seg={8} />
      <Cyl rt={0.09} h={0.06} p={[rear[0], rear[1], rear[2]]} r={[0, 0, PI / 2]} c="#7d868e" seg={8} cast={false} />
      {plugK > 0 ? <Sph rad={0.19} p={[tip[0] - 0.03, tip[1], tip[2]]} sc={[1.5 * plugK, plugK, plugK]} c={GRAY} ws={8} hs={6} /> : null}
      {toss}
      {bucket(BX[0], yA, fullA, "A")}{bucket(BX[1], yB, fullB, "B")}
      {/* polia no alto, em tripé de madeira */}
      <Cyl rt={0.28} h={0.12} p={[(BX[0] + BX[1]) / 2, 4.0, ZF + 0.5]} r={[PI / 2, 0, 0]} c="#6b4a2a" seg={12} />
      <Pipe a={[S1.x + 0.5, 0.0, ZF + 0.95]} b={[(BX[0] + BX[1]) / 2, 4.0, ZF + 0.5]} rad={0.07} c="#7a5230" seg={5} />
      <Pipe a={[S1.x + 2.3, 0.0, ZF + 0.95]} b={[(BX[0] + BX[1]) / 2, 4.0, ZF + 0.5]} rad={0.07} c="#7a5230" seg={5} />
      <Pipe a={[S1.x + 1.4, 0.0, ZF - 0.5]} b={[(BX[0] + BX[1]) / 2, 4.0, ZF + 0.5]} rad={0.07} c="#7a5230" seg={5} />
      {/* poeira leve na boca do poço (periódica: emenda no último plano) */}
      <Puffs t={tl} p={[S1.x - 0.6, 0.15, ZF + 0.9]} n={4} period={1.7} rise={1.2} size={0.28} c="#cdbfa6" drift={[-0.3, 0, 0.2]} on={0.9} />
    </G>
  );
};
/** janela do poço no corte: fundo escuro, esteios, travessas */
const Shaft: React.FC<{ x: number; w: number; d: number }> = ({ x, w, d }) => d < 0.05 ? null : (
  <G>
    <Box s={[w, d, 0.1]} p={[x, -d / 2, ZF + 0.08]} c="#21190f" cast={false} />
    <Box s={[w - 0.3, d - 0.2, 0.06]} p={[x, -d / 2 - 0.02, ZF + 0.14]} c="#33271a" cast={false} />
    {[-1, 1].map((sg) => <Box key={sg} s={[0.14, d, 0.18]} p={[x + sg * (w / 2 + 0.03), -d / 2, ZF + 0.12]} c="#7a5230" />)}
    {Array.from({ length: Math.floor(d / 1.4) }, (_, i) => <Box key={i} s={[w + 0.2, 0.12, 0.2]} p={[x, -0.9 - i * 1.4, ZF + 0.14]} c="#8a6038" cast={false} />)}
    <Box s={[w + 0.5, 0.18, 0.9]} p={[x, 0.1, ZF + 0.35]} c="#7a5230" />
  </G>
);
const Building: React.FC<{ t: number }> = ({ t }) => (
  <G p={[BLD_X, 0, ZF + 0.3]}>
    {Array.from({ length: 8 }, (_, i) => {
      const g = grow(t, T.edificio + 0.05 + i * 0.075, 0.18); if (g <= 0) return null;
      return (
        <G key={i} p={[0, i * FLOOR_H + FLOOR_H / 2, 0]} sc={[1, g, 1]}>
          <Box s={[1.5, FLOOR_H - 0.03, 1.2]} c={i % 2 ? "#e6d3b0" : "#f0e0c0"} />
          <Box s={[0.3, 0.32, 0.06]} p={[-0.38, 0.0, 0.62]} c="#2f6fb0" cast={false} /><Box s={[0.3, 0.32, 0.06]} p={[0.38, 0.0, 0.62]} c="#2f6fb0" cast={false} />
        </G>
      );
    })}
    <Box s={[1.6, 0.14, 1.3]} p={[0, 8 * FLOOR_H + 0.07, 0]} c="#a85a3c" vis={t > T.ocho - 0.1} />
  </G>
);
/** a face cortada do chão: argila mole (esquerda, treme), pedras e muros velhos + chão escuro e duro (direita) */
const Face: React.FC<{ t: number }> = ({ t }) => {
  const wob = ease(t, T.otro - 0.1, T.otro + 0.4) * (1 - ease(t, T.hundiendo - 0.35, T.hundiendo));
  const bands = Array.from({ length: 7 }, (_, i) => {
    const y = -0.8 - i * 1.3, sw = wob * 0.14 * Math.sin(t * 15 + i * 1.7);
    return <Box key={i} s={[9.4, 0.14, 0.05]} p={[-4.3 + sw, y + wob * 0.05 * Math.sin(t * 11 + i), ZF + 0.07]} c={i % 2 ? "#7c6b55" : "#b6a48a"} cast={false} />;
  });
  const drops = Array.from({ length: 9 }, (_, i) => <Sph key={i} rad={0.1} p={[-8 + i * 1.0 + 0.3 * rnd(i), -0.9 - 1.1 * rnd(i + 4) - 0.8 * (i % 3), ZF + 0.1]} sc={[1, 1, 0.4]} c="#6aa6d8" cast={false} ws={6} hs={4} />);
  const stones = Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, k) => {
    const x = 0.9 + k * 1.2 + (r % 2 ? 0.6 : 0); return x > 13.0 ? null : <Box key={`${r}${k}`} s={[1.12, 0.58, 0.08]} p={[x, -0.35 - r * 0.65, ZF + 0.08]} c={(r + k) % 3 === 0 ? "#b9b4a8" : (r + k) % 3 === 1 ? "#8e8a82" : "#a39f93"} cast={false} />;
  }));
  const ruins: [number, number, number, number][] = [[1.4, -3.4, 1.3, 0.2], [2.9, -4.4, 1.0, -0.3], [4.0, -6.2, 1.4, 0.15], [7.6, -4.9, 1.1, 0.4], [9.7, -7.6, 1.5, -0.2], [11.6, -3.7, 1.0, 0.25], [6.6, -8.4, 1.2, 0.0], [12.4, -6.2, 1.1, -0.35]];
  const ruinOn = t < T.hecha || t >= T.pozo ? 1 : grow(t, T.restos - 0.15, 0.3);   // no quadro zero e no último plano os restos já estão lá
  return (
    <G>
      <Box s={[9.7, 10, 0.06]} p={[-4.15, -5, ZF + 0.03]} c={CLAY} cast={false} />
      {bands}{drops}
      <Box s={[13.9, 2.7, 0.06]} p={[7.45, -1.35, ZF + 0.03]} c={STONEG} cast={false} />
      <Box s={[13.9, 7.3, 0.06]} p={[7.45, -6.35, ZF + 0.03]} c={HARD} cast={false} />
      {stones}
      {ruins.map((r, i) => <Box key={i} s={[r[2], r[2] * 0.62, 0.12]} p={[r[0], r[1], ZF + 0.1]} r={[0, 0, r[3]]} sc={ruinOn} c={i % 2 ? "#9a968b" : "#bdb8ab"} cast={false} />)}
      <Cyl rt={0.4} h={1.5} p={[3.3, -2.9, ZF + 0.14]} r={[0, 0, PI / 2 - 0.2]} sc={ruinOn} c="#c4bfb2" seg={10} cast={false} />
    </G>
  );
};
/** o macaco: base no fundo do corte, êmbolo que empurra a ponta baixa da fundação, range e não levanta */
const Jack: React.FC<{ t: number; top: number }> = ({ t, top }) => {
  const k = grow(t, T.como - 0.2, 0.35); if (k <= 0) return null;
  const shake = t > T.levantas + 0.1 && t < T.levantas + 1.2 ? 0.035 * Math.sin(t * 40) : 0, JX = -3.2, base = -6.0, bodyTop = base + 1.9;
  const piston = Math.max(0.3, top - bodyTop);
  return (
    <G p={[JX + shake, 0, ZF + 0.9]} sc={[k, k, k]}>
      <Box s={[2.0, 0.5, 1.2]} p={[0, base + 0.25, 0]} c="#c8352a" />
      <Cyl rt={0.55} h={1.4} p={[0, base + 1.2, 0]} c="#e0a020" seg={12} />
      <Cyl rt={0.34} h={piston} p={[0, bodyTop + piston / 2 - 0.2, 0]} c="#c9ced3" seg={10} o={{ metal: 0.5, rough: 0.3 }} />
      <Box s={[1.5, 0.3, 1.2]} p={[0, top - 0.15, 0]} c="#c8352a" />
      <Pipe a={[0.7, base + 1.0, 0]} b={[1.6, base + 1.0, 0]} rad={0.08} c="#333333" seg={5} />
      <Box s={[0.5, 0.8, 0.5]} p={[1.9, base + 1.0, 0]} c="#2f6fb0" />
    </G>
  );
};
export const jackTop = (t: number) => { const { L, R } = sinks(t), lf = lift(t), th = Math.atan2(L - R - lf, SLAB_HW * 2); return -(L + R - lf) / 2 + -3.2 * Math.sin(th) - 1.3 * Math.cos(th); };

const Section: React.FC<{ t: number; last: boolean }> = ({ t, last }) => {
  const tl = last ? t - LAST_T - DT : t;
  const { L, R } = sinks(t, last);
  const lf = last ? 0 : lift(t);
  const diff = L - R - lf, th = Math.atan2(diff, SLAB_HW * 2);
  const q = last ? 0 : shakeAmp(t), crack = last ? 0 : prog(t, T.terremoto + 0.15, T.terremoto + 1.4) * (1 - ease(t, T.como + 0.4, T.como + 0.9));
  const sh: V3 = [q * 0.07 * Math.sin(t * 38), q * 0.05 * Math.sin(t * 47 + 1), 0];
  const yc = -(L + R - lf) / 2;
  const d2 = last || t < T.cavaron ? 0 : S2.d * ease(t, T.cavaron + 0.05, T.pozos + 0.5), d3 = last || t < T.pozos ? 0 : S3.d * ease(t, T.pozos + 0.35, T.edificio + 0.35);
  const d1 = last || t < T.hecha ? S1.d : t < T.cavaron ? 0 : S1.d * ease(t, T.cavaron, T.cavaron + 0.5), histClear = d1 < S1.d - 0.01;   // «antes»: nada de poços nem de trabalho (a história até aqui)
  const voidW = last || t < T.sacaban ? 0 : 3.4 * ease(t, T.sacaban, T.veces);
  const jolt = !last && t >= T.hundieron && t < T.hundieron + 0.9 ? 1 : 0;
  const dig = (x: number, tt: number, a: number, b: number) => (!last && t > a && t < b ? <Puffs key={x} t={tt} p={[x, 0.3, ZF + 0.6]} n={5} period={0.8} rise={1.6} size={0.4} c="#cdbfa6" drift={[0.2, 0, 0.3]} on={1} /> : null);
  return (
    <G>
      <Box s={[22.4, 9.94, 15]} p={[2.2, -5.03, -4.5]} c="#7d6c57" />
      <Box s={[22.4, 0.14, 15]} p={[2.2, -0.01, -4.5]} c="#b9ae98" />
      <Box s={[60, 12, 40]} p={[2.2, -16, -4.5]} c="#6d4e33" />
      <Face t={t} />
      {/* vãos sob o lado alto: a argila que saiu; fecham quando o lado alto desce */}
      {voidW > 0 ? <Box s={[voidW, 0.95, 0.12]} p={[4.3 - voidW / 2, -1.3, ZF + 0.1]} c="#1c130c" cast={false} /> : null}
      <Shaft x={S1.x} w={S1.w} d={d1} />
      <Shaft x={S2.x} w={S2.w} d={d2} /><Shaft x={S3.x} w={S3.w} d={d3} />
      {dig(S2.x, t, T.cavaron, T.pozos + 0.7)}{dig(S3.x, t, T.pozos + 0.3, T.edificio + 0.5)}
      {!last && t >= T.edificio ? <Building t={t} /> : null}
      {!histClear ? <Pit t={t} tl={tl} /> : null}
      <G p={[sh[0], yc + sh[1], 0]} r={[0, 0, th]}><Cathedral crack={crack} /></G>
      {jolt > 0 ? <Puffs t={t - T.hundieron} p={[3.4, 0.3, ZF + 0.8]} n={7} period={0.9} rise={2.2} size={0.7} c="#d8cdb8" on={jolt} drift={[1.0, 0, 0.4]} /> : null}
      {!last && t >= T.como - 0.3 && t < T.contrario + 0.8 ? <Jack t={t} top={jackTop(t)} /> : null}
      {/* o muro de pedra do fundo e a faixa de céu: fundo diferente de cada lado */}
      <G p={[-14, 0, -2]}>{[0, 1, 2].map((i) => <Box key={i} s={[3, 4 + 2.5 * i, 6]} p={[-2 * i, (4 + 2.5 * i) / 2 - 1, i * 5 - 3]} c={["#d9a98a", "#e6c98c", "#9fc4b4"][i]} />)}</G>
      <G p={[17, 0, -3]}>{[0, 1, 2].map((i) => <Box key={i} s={[3, 3.5 + 2 * i, 6]} p={[2 * i, (3.5 + 2 * i) / 2 - 1, -i * 4]} c={["#e6c98c", "#d9a98a", "#c9d6e0"][i]} />)}</G>
      <Far p={[0, 0, -95]} />
    </G>
  );
};

// ---- a seta ⬇ do lado alto e o rótulo LADO ALTO vive no HUD; aqui a seta 3D
const BigArrow: React.FC<{ t: number; a: number; b: number; x: number; y: number; z?: number; len?: number; w?: number }> = ({ t, a, b, x, y, z = 1.5, len = 2.6, w = 0.2 }) => {
  if (t < a || t > b) return null;
  const k = Math.min(1, prog(t, a, a + 0.25)), bob = 0.35 * Math.abs(Math.sin((t - a) * 6)), fade = 1 - prog(t, b - 0.2, b);
  const yy = y + bob;
  return <G sc={[k * fade + 0.001, k * fade + 0.001, k * fade + 0.001]} p={[x, 0, z]}><Arrow3 a={[0, yy + len, 0]} b={[0, yy, 0]} c="#ffd400" w={w} /></G>;
};
/** régua do desnível: entre o nível da ponta alta e o da ponta baixa; laranja = quanto o lado alto já desceu */
const Rulers: React.FC<{ t: number }> = ({ t }) => {
  const { L, R } = sinks(t);
  const a = T.dos + 0.1, b = T.terremoto - 0.4, k1 = grow(t, a, 0.3) * (1 - prog(t, b, b + 0.25));
  const a2 = T.casi - 0.2, k2 = grow(t, a2, 0.3) * (1 - prog(t, C7 - 0.3, C7 - 0.1));
  const X1 = -6.3, X2 = -5.5, Z = ZF + 0.9;
  return (
    <G>
      {k1 > 0.01 ? <G sc={[1, k1, 1]}>
        <Box s={[0.16, L - R, 0.16]} p={[X1, -(L + R) / 2, Z]} c="#ffd400" o={{ emissive: "#ffd400", ei: 0.6 }} cast={false} />
        <Box s={[0.9, 0.12, 0.12]} p={[X1 + 0.35, -R, Z]} c="#ffd400" cast={false} /><Box s={[0.9, 0.12, 0.12]} p={[X1 + 0.35, -L, Z]} c="#ffd400" cast={false} />
        <Box s={[7.0, 0.05, 0.05]} p={[X1 + 3.5, -R, Z - 0.3]} c="#ffffff" o={{ opacity: 0.8 }} cast={false} />
      </G> : null}
      {k2 > 0.01 ? <G sc={[1, k2, 1]}>
        <Box s={[0.16, L - R, 0.16]} p={[X1, -(L + R) / 2, Z]} c="#ffd400" cast={false} />
        <Box s={[0.9, 0.12, 0.12]} p={[X1 + 0.35, -L, Z]} c="#ffd400" cast={false} />
        <Box s={[0.18, R, 0.18]} p={[X2, -R / 2, Z]} c="#ff8a2a" o={{ emissive: "#ff8a2a", ei: 0.6 }} cast={false} />
        <Box s={[0.9, 0.12, 0.12]} p={[X2 + 0.35, 0, Z]} c="#ff8a2a" cast={false} /><Box s={[0.9, 0.12, 0.12]} p={[X2 + 0.35, -R, Z]} c="#ff8a2a" cast={false} />
        <Box s={[7.0, 0.05, 0.05]} p={[X1 + 3.5, 0, Z - 0.3]} c="#ffffff" o={{ opacity: 0.8 }} cast={false} />
      </G> : null}
    </G>
  );
};
export const WorldS: React.FC<{ t: number }> = ({ t }) => {
  const last = t >= T.pozo;
  return (
    <G>
      <Section t={t} last={last} />
      {!last ? <><Rulers t={t} />
        <BigArrow t={t} a={T.pero + 0.1} b={T.ladoAlto + 1.25} x={1.6} y={9.9} len={1.9} />
        <BigArrow t={t} a={T.bajar - 0.05} b={T.cavaron + 0.2} x={2.7} y={10.8} len={2.4} w={0.26} />
        {t >= T.desde && t < T.masDe ? <Arrow3 a={[3.7, -2.9, ZF + 0.9]} b={[3.2, -2.9, ZF + 0.9]} c="#ffd400" w={0.07} /> : null}
      </> : null}
    </G>
  );
};

// ================================================================ W — água → barro, esponja, a montanha de pedra
const MUD = "#6b563f";
const SPY = 2.6;                                   // altura da esponja
export const spongeSy = (t: number) => {
  const pat = t < T.esponja + 0.05 || t > T.mojada + 0.35 ? 0 : 0.16 * Math.abs(Math.sin((t - T.esponja) * 9));
  const land = t < T.piedraW + 0.12 ? 0 : 0.42 * Math.min(1.15, outBack(prog(t, T.piedraW + 0.12, T.piedraW + 0.42)));
  return 1 - pat - land;
};
const Wet: React.FC<{ t: number }> = ({ t }) => {
  const sy = spongeSy(t);
  const mud = ease(t, T.barro - 0.05, T.barro + 0.55);
  const k = grow(t, C1 + 0.0, 0.35);
  const drops = Array.from({ length: 12 }, (_, i) => {
    const ts = T.blando + 0.35 + i * 0.1, tt = t - ts; if (tt < 0 || t > T.encima + 0.3) return null;
    const side = i % 2 ? 1 : -1, x = side * (2.3 + 0.35 * rnd(i)), y = 1.7 - 4.9 * tt * tt; return y < 0.12 ? null : <Sph key={i} rad={0.11} p={[x, y, 1.5 * (rnd(i + 2) - 0.5) * 2]} c="#3aa6ff" o={{ emissive: "#3aa6ff", ei: 0.4 }} cast={false} ws={6} hs={4} />;
  });
  const burst = Array.from({ length: 26 }, (_, i) => {
    const tt = t - (T.piedraW + 0.15); if (tt < 0 || tt > 1.0) return null;
    const a = (i / 26) * PI * 2 + rnd(i), sp = 2.2 + 3 * rnd(i + 8), y = SPY * 0.5 + (3.0 + 2 * rnd(i + 3)) * tt - 6 * tt * tt;
    return y < 0.1 ? null : <Sph key={i} rad={0.13} p={[Math.cos(a) * (1.4 + sp * tt), y, Math.sin(a) * (1.4 + sp * tt) * 0.9]} c="#3aa6ff" o={{ emissive: "#3aa6ff", ei: 0.4 }} cast={false} ws={6} hs={4} />;
  });
  const puddle = clamp((t - (T.blando + 0.35)) / 2.2) * 0.55 + (t > T.piedraW + 0.1 ? 0.45 * ease(t, T.piedraW + 0.1, T.piedraW + 1.0) : 0);
  // o mini da catedral cai na esponja e a aperta
  const MS = 0.42, yStop = SPY * sy, u = prog(t, T.encima + 0.15, T.piedraW + 0.12), my = yStop + 8 * (1 - u * u) * (t < T.piedraW + 0.12 ? 1 : 0);
  const worker: Pose = { l: A_(-1.2, -0.2, -0.3), r: A_(-1.1 + 0.3 * Math.abs(Math.sin((t - T.esponja) * 9)), 0.2, -0.3), hx: 0.3, hy: 0, hz: 0, lean: 0.2, hop: 0 };
  return (
    <G>
      <Box s={[22, 1.2, 16]} p={[0, -0.6, 0]} c={MUD} o={{ rough: 1 }} />
      <Quad w={22} h={16} p={[0, 0.03, 0]} r={[-PI / 2, 0, 0]} c="#2f8fd8" o={{ emissive: "#2f8fd8", ei: 0.4, rough: 0.35, opacity: 1 - mud, depthWrite: false }} cast={false} />
      {mud < 0.9 ? [0, 1, 2].map((i) => <Ring key={i} p={[(i - 1) * 4, 0.05, (i % 2 ? 1 : -1) * 2]} k={fract(t * 0.7 + i * 0.33)} r0={0.3} r1={2.2} />) : null}
      {puddle > 0 ? <Cyl rt={2.0 + 2.8 * puddle} h={0.04} p={[0, 0.03, 0.2]} c="#3aa6ff" o={{ opacity: 0.55, emissive: "#3aa6ff", ei: 0.3, depthWrite: false }} cast={false} seg={24} /> : null}
      {k > 0 ? (
        <G sc={[k, k, k]}>
          <G sc={[1 + (1 - sy) * 0.35, sy, 1 + (1 - sy) * 0.35]}>
            <Box s={[4.4, SPY, 5.0]} p={[0, SPY / 2, 0]} c={qcol("#f2cf3a", "#d9b01f", ease(t, T.esponja, T.mojada))} o={{ rough: 1 }} />
            <Box s={[4.5, 0.5, 5.1]} p={[0, SPY - 0.05, 0]} c="#2fa050" o={{ rough: 1 }} />
            {Array.from({ length: 22 }, (_, i) => <Sph key={i} rad={0.2 + 0.1 * rnd(i)} p={[(rnd(i + 1) - 0.5) * 4.0, 0.3 + rnd(i + 5) * (SPY - 0.6), 2.5 * (rnd(i + 9) > 0.5 ? 1 : -1) * 1.0]} sc={[1, 1, 0.3]} c="#b88f12" cast={false} ws={6} hs={5} />)}
            {Array.from({ length: 10 }, (_, i) => <Sph key={`s${i}`} rad={0.2 + 0.08 * rnd(i)} p={[2.2 * (i % 2 ? 1 : -1), 0.4 + rnd(i + 4) * (SPY - 0.8), (rnd(i + 6) - 0.5) * 4.4]} sc={[0.3, 1, 1]} c="#b88f12" cast={false} ws={6} hs={5} />)}
          </G>
          {drops}{burst}
        </G>
      ) : null}
      {t > T.esponja - 0.4 && t < T.piedra - 0.2 ? <Worker p={[-3.5, 0, 0.8]} yaw={PI / 2 - 0.3} pose={worker} t={t} scale={1.25} c={WORKER} /> : null}
      {t >= T.encima + 0.1 ? <G p={[0, my, 0]} sc={MS}><Cathedral /></G> : null}
    </G>
  );
};
export const WorldW: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <Wet t={t} />
    <Far p={[0, 0, -75]} /><Far p={[-75, 0, 0]} ry={PI / 2} /><Far p={[75, 0, 0]} ry={-PI / 2} />
  </G>
);

// ================================================================ K — a cidade de blocos e o Zócalo
const BLOCKS: { p: V3; s: V3; c: string }[] = [];
(() => {
  const cols = ["#e6c98c", "#d9a98a", "#e9d9b4", "#b9d3c4", "#d8b0a0", "#f0dcc0"];
  let n = 0;
  for (const z of [-26, -16, 16, 26, 36]) for (const x of [-34, -24, -14, 14, 24, 34]) BLOCKS.push({ p: [x + 2 * (rnd(n) - 0.5), 0, z + 2 * (rnd(n + 3) - 0.5)], s: [7 + 2 * rnd(n + 1), 3 + 3.5 * rnd(n + 2), 7 + 1.5 * rnd(n + 4)], c: cols[n++ % cols.length] });
  for (const x of [-30, -20, 20, 30]) for (const z of [-2, 6]) BLOCKS.push({ p: [x, 0, z], s: [7, 3.4 + 2 * rnd(n), 6.5], c: cols[n++ % cols.length] });
})();
export const cityDy = (t: number) => -1.7 * ease(t, T.todavia, T.parejoEnd + 0.4) - 0.14 * prog(t, T.si, T.pozo);
const Flag: React.FC<{ t: number }> = ({ t }) => (
  <G p={[5.0, 0, 11]}>
    <Cyl rt={0.1} h={9} p={[0, 4.5, 0]} c="#c9ced3" seg={6} />
    {Array.from({ length: 8 }, (_, i) => [0, 1, 2].map((r) => <Box key={`${i}${r}`} s={[0.5, 0.62, 0.06]} p={[0.35 + i * 0.5, 8.0 - r * 0.62, 0.22 * Math.sin(t * 3.4 - i * 0.7) * (i / 7)]} c={["#1f9a4a", "#ffffff", "#d02a2a"][r]} cast={false} />))}
  </G>
);
export const WorldK: React.FC<{ t: number }> = ({ t }) => {
  const dy = cityDy(t);
  const { L, R } = sinks(T.casi + 1.0);                  // depois do endireitamento: ~1,5 m de desnível (fixo)
  const th = Math.atan2(L - R, SLAB_HW * 2);
  const marks = Array.from({ length: 26 }, (_, i) => <Box key={i} s={[0.8, 0.07, 0.07]} p={[-22 + i * 1.7, 0.05, 11]} c={i % 2 ? "#ff3b30" : "#ffffff"} o={{ emissive: "#ffffff", ei: 0.3 }} cast={false} />);
  return (
    <G>
      <G p={[0, dy, 0]}>
        <Box s={[130, 1.0, 130]} p={[0, -0.5, 0]} c="#b9ae98" />
        <Box s={[22, 0.04, 14]} p={[0, 0.03, 12]} c="#d3cbb6" cast={false} />
        {BLOCKS.map((b, i) => (
          <G key={i} p={b.p}>
            <Box s={b.s} p={[0, b.s[1] / 2, 0]} c={b.c} />
            <Box s={[b.s[0] + 0.3, 0.3, b.s[2] + 0.3]} p={[0, b.s[1] + 0.1, 0]} c="#a89e88" />
            {[-1, 0, 1].map((k) => <Box key={k} s={[0.7, 0.9, 0.06]} p={[k * 2.1, b.s[1] * 0.55, b.s[2] / 2 + 0.01]} c="#3a4a5a" cast={false} />)}
          </G>
        ))}
        <G r={[0, 0, th]} p={[0, -(L + R) / 2 + 1.3 * 0, 0]}><Cathedral /></G>
        <Flag t={t} />
      </G>
      {/* o nível de antes (fixo): tudo desce em relação a ele */}
      {marks}
      <Far p={[0, 0, -120]} /><Far p={[-120, 0, 0]} ry={PI / 2} /><Far p={[120, 0, 0]} ry={-PI / 2} />
      <Clouds t={t} y={30} n={6} />
    </G>
  );
};

const VIS = {
  S: (t: number) => t < T.hecha - 0.05 || (t >= C2 - 0.05 && t < C7 - 0.05) || t >= T.pozo - 0.05,
  W: (t: number) => t >= T.hecha - 0.1 && t < C2 + 0.05,
  K: (t: number) => t >= C7 - 0.1 && t < T.pozo + 0.05,
};
const Island = (id: string, v: V3, vis: boolean, children: React.ReactNode) => vis ? <G key={id} p={v}>{children}</G> : null;
export const World: React.FC<{ t: number }> = ({ t }) => (
  <G>
    <Sky850 />
    {Island("S", ISL.S, VIS.S(t), <WorldS t={t} />)}
    {Island("W", ISL.W, VIS.W(t), <WorldW t={t} />)}
    {Island("K", ISL.K, VIS.K(t), <WorldK t={t} />)}
  </G>
);
export { C1, C2, C3, C4, C5, C6, C7, add };
